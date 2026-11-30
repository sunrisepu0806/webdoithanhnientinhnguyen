// Ban Chấp hành (BCH) của Đội — MẪU, chờ thông tin thật.
// Cách cập nhật:
//   1. Chép ảnh vào thư mục public/bch/ (ví dụ public/bch/doi-truong.jpg), ảnh dọc tỉ lệ 4:5 là đẹp nhất.
//   2. Sửa `ten`, `lop`, `loiNhan` và đặt `anh: '/bch/doi-truong.jpg'`.
//   3. Thêm/bớt người bằng cách thêm/xoá một dòng trong đúng nhóm.

export type ThanhVienBch = {
  chucVu: string;
  ten: string;
  lop?: string;
  loiNhan?: string;
  anh?: string;
};

export const NHIEM_KY = '2026 – 2027';

// Ban điều hành: 1 Đội trưởng, 2 Đội phó, 2 Trưởng ban
// Thêm `loiNhan: '...'` để hiện khung lời nhắn bên cạnh ảnh Đội trưởng
export const doiTruong: ThanhVienBch = { chucVu: 'Đội trưởng', ten: 'Lê Thu Ngân', anh: '/bch/doi-truong.jpg' };

export const doiPho: ThanhVienBch[] = [
  { chucVu: 'Đội phó Nhân sự', ten: 'Nguyễn Văn Phú', anh: '/bch/doi-pho-nhan-su.jpg' },
  { chucVu: 'Đội phó Phong trào', ten: 'Trần Nguyễn Thảo Nhi', anh: '/bch/doi-pho-phong-trao.jpg' },
];

export const truongBan: ThanhVienBch[] = [
  { chucVu: 'Trưởng ban Sự kiện', ten: 'Lê Phương Thùy', anh: '/bch/truong-ban-su-kien.jpg' },
  { chucVu: 'Trưởng ban Truyền thông', ten: 'Nguyễn Ngọc Hoài An', anh: '/bch/truong-ban-truyen-thong.jpg' },
];

// Số thành viên Ban Chấp hành (chỉ hiện con số, không liệt kê từng người)
export const SO_THANH_VIEN_BCH = 17;
