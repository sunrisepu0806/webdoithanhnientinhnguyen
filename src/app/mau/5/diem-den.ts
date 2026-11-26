// Các điểm Đội đã đến, theo thông tin công khai trên dtntnqnu.io.vn và fanpage Đội.
// Toạ độ: các điểm ở Quy Nhơn lấy gần đúng theo địa danh; điểm ở huyện khác chỉ chính xác tới mức huyện (ganDung = true).
export type DiemDen = {
  so: number; lat: number; lon: number; trongQuyNhon: boolean; ganDung?: boolean;
  ten: string; ngay: string; noi: string; moTa: string; anh?: string; chuThichAnh?: string; baiViet?: string;
};

export const diemDen: DiemDen[] = [
  {
    so: 1, lat: 13.62, lon: 109.352, trongQuyNhon: true,
    ten: 'Mùa hè xanh 2025', ngay: '07.2025', noi: 'Đảo Cù Lao Xanh (xã Nhơn Châu), Quy Nhơn',
    moTa: 'Chiến dịch Mùa hè xanh 2025: Đội ra đảo Cù Lao Xanh để thắp sáng yêu thương nơi đảo xa.',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02d5LPXQ6xeeNzp7gpwAyeuuc33ZN7ZLvVreY5XbbD3tHGUMWRLKoNDwT7XqYaoFBEl',
  },
  {
    so: 2, lat: 14.3, lon: 109.07, trongQuyNhon: false, ganDung: true,
    ten: 'Trung thu cho em 2025', ngay: '05.10.2025', noi: 'An Giang Đông, Phù Mỹ Bắc (huyện Phù Mỹ cũ)',
    moTa: 'Đêm hội Trung thu cùng thiếu nhi: múa lân, giao lưu cùng các em trên sân khấu Trung thu cho em tại An Giang Đông.',
    anh: '/hoat-dong/trung-thu-mua-lan.jpg', chuThichAnh: 'Múa lân trong chương trình Trung thu cho em 2025',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0mkmMZqYEsVY9dyxeGJcLdhqb7XwiE9jNEyeWTaNU1QDTGKbifWBk57LS94W9UMNl',
  },
  {
    so: 3, lat: 13.7593, lon: 109.218, trongQuyNhon: true,
    ten: 'Vui chơi & gắn kết', ngay: '19.10.2025', noi: 'Trường Đại học Quy Nhơn',
    moTa: 'Buổi teambuilding trên sân trường: trò chơi đồng đội, thử thách và tiếng cười để người mới quen thành bạn đồng hành.',
    anh: '/hoat-dong/teambuilding-2025.jpg', chuThichAnh: 'Các thành viên chụp ảnh cùng bóng bay trong buổi teambuilding tại trường',
  },
  {
    so: 4, lat: 13.886, lon: 109.286, trongQuyNhon: true,
    ten: 'Cùng bà con Nhơn Lý chống bão', ngay: '05.11.2025', noi: 'Nhơn Lý, Quy Nhơn',
    moTa: 'Đội có mặt hỗ trợ bà con Nhơn Lý chống bão Kalmaegi.',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0Bz7PgqX7iWSRKqhBPVMhu8JsnhVEviUQX5a8BCz8uoivngrdkU5EcEk2yDh22Zbtl',
  },
  {
    so: 5, lat: 13.882, lon: 109.282, trongQuyNhon: true,
    ten: 'Khắc phục hậu quả bão Kalmaegi', ngay: '07–09.11.2025', noi: 'Nhơn Lý, Quy Nhơn',
    moTa: 'Cùng người dân dọn cây ngã đổ, thông đường, dựng lại hàng rào và di chuyển đồ đạc sau bão.',
    anh: '/hoat-dong/ho-tro-sau-bao.jpg', chuThichAnh: 'Thành viên Đội cùng người dân xử lý cây ngã đổ sau bão Kalmaegi',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02RtQc2gBvbYwgeaFABAUdx4PG3D7Qz4FGdXqk9fuTqUzxADYkh5EiYS6GCaVucxQDl',
  },
  {
    so: 6, lat: 13.752, lon: 109.212, trongQuyNhon: true,
    ten: 'Chủ nhật xanh 2026', ngay: '25.01.2026', noi: 'Phường Quy Nhơn Nam',
    moTa: 'Cùng Đoàn phường Quy Nhơn Nam thu gom rác, làm sạch vỉa hè và tuyến đường phía sau trường.',
    anh: '/hoat-dong/chu-nhat-xanh.jpg', chuThichAnh: 'Tình nguyện viên dọn vệ sinh tuyến đường phía sau Trường Đại học Quy Nhơn',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02Q83q4AVPV6LSj2t3n8mJrxbsGkZ5ga8dJfYuG7peentTSnq8gMYMo8o8cSQsVo6l',
  },
  {
    so: 7, lat: 13.78, lon: 109.236, trongQuyNhon: true,
    ten: 'Xuân yêu thương', ngay: 'Tối 05.02.2026', noi: 'Quy Nhơn',
    moTa: 'Thăm hỏi, chúc Tết và trao quà trên những tuyến phố Quy Nhơn.',
    anh: '/hoat-dong/xuan-yeu-thuong.jpg', chuThichAnh: 'Đội cùng các phần quà trước chuyến thăm hỏi dịp Xuân',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid023dKrWjiHQzeZZk7YPAbK8foJ1ZqvDvauqwMZCR8nvkmFm7WxxX85SuNodhKHSu2rl',
  },
  {
    so: 8, lat: 13.98, lon: 108.93, trongQuyNhon: false, ganDung: true,
    ten: 'Mùa hè xanh 2026', ngay: '07–11.07.2026', noi: 'Thôn M6, xã Bình Hiệp (huyện Tây Sơn cũ)',
    moTa: 'Khơi thông mương rãnh, lắp đèn năng lượng mặt trời, gửi quần áo quyên góp, giao lưu văn nghệ, trao 30 suất quà và đốt lửa trại cùng bà con.',
    anh: '/hoat-dong/m6-trao-qua.jpg', chuThichAnh: 'Trao quà đến bà con trong Mùa hè xanh 2026',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0yKLuGq8ANkVNW5GRe4Zerv38Cf4TPZCxVpaqwGyGQnW4iQwaU39rVk1R5H2ESckTl',
  },
];
