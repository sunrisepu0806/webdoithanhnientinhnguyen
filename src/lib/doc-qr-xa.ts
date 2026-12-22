// Đọc QR nhỏ, ở xa ngay từ khung hình gốc của camera.
// html5-qrcode thu vùng quét về đúng cỡ hiện trên màn hình (điện thoại chỉ khoảng 240 px) rồi mới đọc,
// nên mã chiếu ở xa bị mất nét dù camera chụp rõ. Ở đây cắt thẳng từ video, giữ nguyên độ phân giải.

/* eslint-disable @typescript-eslint/no-explicit-any -- ZXing đi kèm html5-qrcode không có kiểu */
type ZXing = any;

/** Vùng vuông ở giữa khung hình, tính theo cạnh ngắn: vùng rộng cho mã gần, vùng hẹp phóng to cho mã xa. */
export const VUNG_DOC = [0.8, 0.4, 1, 0.25];
const CANH_TOI_DA = 960;

/** Cạnh vùng cắt trên video và cạnh ảnh đem đọc. Vùng hẹp được phóng tối đa 2 lần. */
export function coVung(rong: number, cao: number, tiLe: number) {
  const cat = Math.floor(Math.min(rong, cao) * tiLe);
  return { cat, doc: Math.min(CANH_TOI_DA, cat * 2) };
}

/** Đọc một ảnh vuông RGBA bằng ZXing. Trả về nội dung QR hoặc rỗng. */
export function docAnh(ZX: ZXing, rgba: Uint8ClampedArray, canh: number): string {
  const xam = new Uint8ClampedArray(canh * canh);
  for (let i = 0; i < xam.length; i++) xam[i] = (rgba[i * 4] * 306 + rgba[i * 4 + 1] * 601 + rgba[i * 4 + 2] * 117) >> 10;
  const goiY = new Map<unknown, unknown>([[ZX.DecodeHintType.POSSIBLE_FORMATS, [ZX.BarcodeFormat.QR_CODE]], [ZX.DecodeHintType.TRY_HARDER, true]]);
  try {
    const anh = new ZX.BinaryBitmap(new ZX.HybridBinarizer(new ZX.RGBLuminanceSource(xam, canh, canh)));
    return new ZX.MultiFormatReader().decode(anh, goiY).getText();
  } catch { return ''; }
}

type BoDoc = { detect: (nguon: HTMLVideoElement) => Promise<{ rawValue: string }[]> };
/** Bộ đọc mã có sẵn trong trình duyệt (Chrome trên Android): nhanh và đọc xa tốt nhất. iPhone chưa có. */
async function boDocCoSan(): Promise<BoDoc | null> {
  try {
    const Lop = (window as any).BarcodeDetector;
    if (!Lop || !(await Lop.getSupportedFormats()).includes('qr_code')) return null;
    return new Lop({ formats: ['qr_code'] });
  } catch { return null; }
}

/** Đọc liên tục từ video đang phát. Trả về hàm dừng. */
export function docLienTuc(video: HTMLVideoElement, docDuoc: (noiDung: string) => void): () => void {
  let dung = false, hen: ReturnType<typeof setTimeout> | undefined;
  void (async () => {
    let coSan = await boDocCoSan();
    let ZX: ZXing = null, luot = 0;
    const canvas = document.createElement('canvas');
    const ve = canvas.getContext('2d', { willReadFrequently: true });
    const nhip = async () => {
      if (dung) return;
      try {
        if (video.readyState >= 2 && video.videoWidth) {
          let chu = '';
          if (coSan) {
            try { chu = (await coSan.detect(video))[0]?.rawValue ?? ''; } catch { coSan = null; }
          } else if (ve) {
            ZX ??= await import('html5-qrcode/third_party/zxing-js.umd');
            const { cat, doc } = coVung(video.videoWidth, video.videoHeight, VUNG_DOC[luot++ % VUNG_DOC.length]);
            canvas.width = canvas.height = doc;
            ve.drawImage(video, (video.videoWidth - cat) / 2, (video.videoHeight - cat) / 2, cat, cat, 0, 0, doc, doc);
            chu = docAnh(ZX, ve.getImageData(0, 0, doc, doc).data, doc);
          }
          if (chu && !dung) docDuoc(chu);
        }
      } catch { /* khung hình chưa sẵn sàng, đọc lại ở nhịp sau */ }
      if (!dung) hen = setTimeout(() => void nhip(), 150);
    };
    await nhip();
  })();
  return () => { dung = true; clearTimeout(hen); };
}

/** Mức phóng to camera hỗ trợ (1 đến tối đa 5 lần), hoặc null nếu máy không cho chỉnh. */
export function mucZoom(track: MediaStreamTrack | undefined) {
  const z = (track?.getCapabilities?.() as { zoom?: { min: number; max: number; step?: number } } | undefined)?.zoom;
  if (!z || !(z.max > z.min)) return null;
  const min = Math.max(1, z.min), max = Math.min(5, z.max);
  return max > min ? { min, max, step: z.step || 0.1 } : null;
}
