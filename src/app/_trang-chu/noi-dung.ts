// Nội dung của trang chủ. Số liệu, mốc thời gian và tên hoạt động lấy theo thông tin công khai của Đội.

export const FANPAGE = 'https://www.facebook.com/DTNTNQNU/';
export const EMAIL = 'doitntnqnu2023@gmail.com';

export const mucLuc = [
  { id: 'bando', ten: 'Bản đồ' },
  { id: 'nhatky', ten: 'Nhật ký' },
  { id: 'vechungto', ten: 'Về chúng tớ' },
  { id: 'hochieu', ten: 'Hộ chiếu' },
  { id: 'gcn', ten: 'GCN' },
  { id: 'bangvang', ten: 'Bảng vàng' },
] as const;

export const thongTinDoi = [
  { nhan: 'Thành lập', giaTri: '27/04/2023' },
  { nhan: 'Trực thuộc', giaTri: 'Hội Sinh viên Trường ĐH Quy Nhơn' },
  { nhan: 'Tiền thân', giaTri: 'Đội Phản ứng nhanh' },
  { nhan: 'Nơi kết nối', giaTri: '170 An Dương Vương, Quy Nhơn' },
];

export const huongHoatDong = [
  { ten: 'Đồng hành cùng Hội Sinh viên', moTa: 'Hội thao, Chủ nhật xanh, Honda Uni-Tour và các chương trình chào tân sinh viên.' },
  { ten: 'Góp sức cho cộng đồng', moTa: 'Trao quà, vui chơi cùng thiếu nhi, làm sạch môi trường và hỗ trợ sau bão.' },
  { ten: 'Gắn kết qua từng tháng', moTa: 'Sinh hoạt hằng tháng và teambuilding để làm quen, phối hợp cùng nhau.' },
];

export const cacBan = [
  {
    ten: 'Ban Truyền thông',
    khauHieu: 'Giữ lại khoảnh khắc, kể tiếp câu chuyện',
    moTa: 'Ảnh, bài viết và poster đưa câu chuyện của Đội đến gần mọi người hơn.',
    mau: 'sky',
    mang: [
      { ten: 'Chụp ảnh', moTa: 'Ghi lại nụ cười và những bàn tay đang cùng làm việc.' },
      { ten: 'Content', moTa: 'Lên ý tưởng, viết thông báo và kể lại từng chuyến đi.' },
      { ten: 'Kỹ thuật', moTa: 'Hỗ trợ công cụ, xử lý tư liệu trước khi chia sẻ.' },
      { ten: 'Thiết kế', moTa: 'Biến ý tưởng thành poster mang màu sắc riêng của Đội.' },
    ],
  },
  {
    ten: 'Ban Sự kiện',
    khauHieu: 'Cùng chuẩn bị, cùng làm nên ngày vui',
    moTa: 'Từ hậu trường đến sân khấu, mỗi phần việc góp vào một chương trình chu đáo.',
    mau: 'rose',
    mang: [
      { ten: 'Hậu cần', moTa: 'Chuẩn bị vật dụng, sắp xếp không gian trước giờ bắt đầu.' },
      { ten: 'MC & hoạt náo', moTa: 'Dẫn dắt chương trình, kéo mọi người cùng hòa vào trò chơi.' },
      { ten: 'Văn nghệ', moTa: 'Tập luyện tiết mục để buổi gặp gỡ thêm rộn ràng.' },
    ],
  },
] as const;

export const muaHeXanh = {
  thoiGian: '07–11.07.2026',
  diaDiem: 'Thôn M6, Bình Hiệp',
  viecDaLam: [
    'Khơi thông mương rãnh cùng bà con',
    'Lắp đặt đèn năng lượng mặt trời',
    'Gửi quần áo quyên góp đến các em nhỏ và gia đình khó khăn',
    'Giao lưu văn nghệ, trao 30 suất quà và đốt lửa trại',
  ],
};

export const hoatDongKhac = [
  { nhan: 'Hỗ trợ bão lũ', ngay: '07–09.11.2025', noi: 'Các khu dân cư và Trường Đại học Quy Nhơn', ten: 'Cùng bà con vượt qua sau bão', moTa: 'Sau bão Kalmaegi, Đội cùng người dân dọn cây ngã đổ, thông đường, dựng lại hàng rào và di chuyển đồ đạc.', mau: 'bg-sky-100 text-brand-strong' },
  { nhan: 'Chủ nhật xanh', ngay: '25.01.2026', noi: 'Quy Nhơn Nam', ten: 'Góp sức cho một nơi xanh hơn', moTa: 'Cùng Đoàn phường Quy Nhơn Nam thu gom rác, làm sạch vỉa hè và tuyến đường phía sau trường.', mau: 'bg-emerald-100 text-emerald-700' },
  { nhan: 'Vui chơi & gắn kết', ngay: '19.10.2025', noi: 'Trường ĐH Quy Nhơn', ten: 'Cùng chơi, cùng hiểu nhau hơn', moTa: 'Trò chơi đồng đội và thử thách trên sân trường, nơi người mới quen thành bạn đồng hành.', mau: 'bg-amber-100 text-amber-700' },
];

export const chuongTrinhThuongNien = ['Mùa hè xanh', 'Trung thu cho em', 'Xuân yêu thương', 'Chủ nhật xanh', 'Hội thao', 'Honda Uni-Tour', 'Chào tân sinh viên'];

export const lyDoDongHanh = [
  { ten: 'Góp điều bạn có', moTa: 'Bắt đầu từ điều bạn thích và thời gian bạn có, rồi học thêm trong lúc làm.' },
  { ten: 'Gặp người cùng nhiệt huyết', moTa: 'Cùng xếp quà, tập tiết mục, dọn sân sau chương trình — người lạ thành người quen.' },
  { ten: 'Mang về hơn một kỷ niệm', moTa: 'Học cách phối hợp, lắng nghe và làm đến nơi đến chốn phần việc đã nhận.' },
];

export const cauHoi = [
  { hoi: 'Làm thế nào để trở thành thành viên?', dap: 'Theo dõi fanpage của Đội. Lịch phỏng vấn, địa điểm và hướng dẫn tham gia được thông báo theo từng đợt.' },
  { hoi: 'Chưa có kinh nghiệm thì bắt đầu thế nào?', dap: 'Cứ bắt đầu từ điều bạn thích. Trao đổi với ban phụ trách để chọn phần việc vừa sức, Đội sẽ hướng dẫn trong lúc làm.' },
  { hoi: 'Mình nên tìm hiểu ban nào?', dap: 'Thích hình ảnh, viết lách hay công nghệ thì xem Ban Truyền thông. Thích sân khấu hoặc lo chu đáo phía sau thì xem Ban Sự kiện.' },
  { hoi: 'Đội có những hoạt động nào?', dap: 'Đồng hành cùng Hội Sinh viên trong các chương trình lớn, các hoạt động vì cộng đồng như Mùa hè xanh, Trung thu cho em, hỗ trợ sau bão, và sinh hoạt gắn kết hằng tháng.' },
  { hoi: 'Muốn đồng hành hoặc tài trợ một chương trình?', dap: 'Đội luôn trân trọng lời ngỏ đồng hành. Hãy liên hệ qua email hoặc fanpage để cùng trao đổi.' },
];
