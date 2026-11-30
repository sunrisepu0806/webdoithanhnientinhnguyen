// Các điểm Đội đã đến, theo thông tin công khai trên dtntnqnu.io.vn và fanpage Đội.
// Toạ độ: các điểm ở Quy Nhơn lấy gần đúng theo địa danh; điểm ở huyện khác chỉ chính xác tới mức huyện (ganDung = true).
export type DiemDen = {
  so: number; lat: number; lon: number; trongQuyNhon: boolean; ganDung?: boolean;
  ten: string; ngay: string; noi: string; moTa: string; anh?: string; chuThichAnh?: string; baiViet?: string; the?: string[];
  anhThem?: string[]; // ảnh khác của chuyến đi, không kèm chú thích vì chưa kiểm chứng từng ảnh
  lenBao?: { bao: string; ngay: string; link: string }; // bài báo viết về hoạt động này
};

export const diemDen: DiemDen[] = [
  {
    so: 1, lat: 14.13, lon: 108.83, trongQuyNhon: false, ganDung: true,
    the: ['Mùa hè xanh', 'Vĩnh Thạnh', '2024'],
    ten: 'Mùa hè xanh 2024', ngay: 'Từ 08.07.2024', noi: 'Thôn M8, xã Vĩnh Hoà (huyện Vĩnh Thạnh cũ)',
    moTa: 'Sáng sớm 8/7/2024, Đội lên đường về thôn M8, xã Vĩnh Hoà, huyện Vĩnh Thạnh để thực hiện chiến dịch Mùa hè xanh của năm.',
    anhThem: ['/cauchuyen/ch2-1.jpg', '/cauchuyen/ch2-2.jpg'],
    anh: '/hoat-dong/mhx-2024-xuat-quan.jpg', chuThichAnh: 'Đội xuất quân Mùa hè xanh 2024 tại Trường Đại học Quy Nhơn',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0U1AKCw3sMjzpo4zSB1tNTWUdUdtD8Xnkv8c2pWcMsXUc3cW9hUL37p8S23dKWBokl',
  },
  {
    so: 2, lat: 13.62, lon: 109.352, trongQuyNhon: true,
    the: ['Mùa hè xanh', 'Xã đảo', 'Cù Lao Xanh'],
    ten: 'Mùa hè xanh Nhơn Châu 2025', ngay: '07.2025', noi: 'Xã đảo Nhơn Châu – Cù Lao Xanh, Quy Nhơn',
    moTa: '5 ngày 4 đêm vượt sóng ra xã đảo Nhơn Châu, mang theo sức trẻ, tinh thần đoàn kết và sẻ chia đến với bà con nơi đảo xa.',
    anhThem: ['/cauchuyen/ch3-1.jpg', '/cauchuyen/ch3-2.jpg'],
    anh: '/hoat-dong/mhx-2025-nhon-chau.jpg', chuThichAnh: 'Đội Thanh Niên Tình Nguyện QNU trên đảo Cù Lao Xanh, Mùa hè xanh Nhơn Châu 2025',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02d5LPXQ6xeeNzp7gpwAyeuuc33ZN7ZLvVreY5XbbD3tHGUMWRLKoNDwT7XqYaoFBEl',
  },
  {
    so: 3, lat: 14.3, lon: 109.07, trongQuyNhon: false, ganDung: true,
    the: ['Trung thu cho em', 'Thiếu nhi', 'Múa lân'],
    ten: 'Trung thu cho em 2025', ngay: '05.10.2025', noi: 'An Giang Đông, Phù Mỹ Bắc (huyện Phù Mỹ cũ)',
    moTa: 'Đêm hội Trung thu cùng thiếu nhi: múa lân, giao lưu cùng các em trên sân khấu Trung thu cho em tại An Giang Đông.',
    anhThem: ['/cauchuyen/ch4-1.jpg', '/cauchuyen/ch4-2.jpg'],
    anh: '/hoat-dong/trung-thu-mua-lan.jpg', chuThichAnh: 'Múa lân trong chương trình Trung thu cho em 2025',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0mkmMZqYEsVY9dyxeGJcLdhqb7XwiE9jNEyeWTaNU1QDTGKbifWBk57LS94W9UMNl',
  },
  {
    so: 4, lat: 13.7593, lon: 109.218, trongQuyNhon: true,
    the: ['Gắn kết', 'Teambuilding', 'Sân trường'],
    ten: 'Vui chơi & gắn kết', ngay: '19.10.2025', noi: 'Trường Đại học Quy Nhơn',
    moTa: 'Buổi teambuilding trên sân trường: trò chơi đồng đội, thử thách và tiếng cười để người mới quen thành bạn đồng hành.',
    anh: '/hoat-dong/teambuilding-2025.jpg', chuThichAnh: 'Các thành viên chụp ảnh cùng bóng bay trong buổi teambuilding tại trường',
  },
  {
    so: 5, lat: 13.886, lon: 109.286, trongQuyNhon: true,
    the: ['Phòng chống bão', 'Kalmaegi', 'Làng chài'],
    ten: 'Cùng bà con Nhơn Lý chống bão', ngay: '05.11.2025', noi: 'Làng chài Nhơn Lý (phường Quy Nhơn Đông)',
    moTa: 'Cùng người dân gia cố nhà cửa, chằng chống mái tôn, dọn dẹp cây cối và di chuyển đồ đạc đến nơi an toàn trước khi bão Kalmaegi đổ bộ.',
    anhThem: ['/cauchuyen/ch5-0.jpg'],
    anh: '/hoat-dong/nhon-ly-chong-bao.jpg', chuThichAnh: 'Thành viên Đội cùng bà con Nhơn Lý chằng chống nhà cửa trước bão Kalmaegi',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0Bz7PgqX7iWSRKqhBPVMhu8JsnhVEviUQX5a8BCz8uoivngrdkU5EcEk2yDh22Zbtl',
  },
  {
    so: 6, lat: 13.7605, lon: 109.2125, trongQuyNhon: true,
    the: ['Sau bão', 'Kalmaegi', 'Chung tay'],
    ten: 'Khắc phục hậu quả bão Kalmaegi', ngay: '07–09.11.2025', noi: 'Các khu dân cư và Trường Đại học Quy Nhơn',
    moTa: 'Cùng người dân dọn cây ngã đổ, thông đường, dựng lại hàng rào và di chuyển đồ đạc sau bão.',
    anh: '/hoat-dong/ho-tro-sau-bao.jpg', chuThichAnh: 'Thành viên Đội cùng người dân xử lý cây ngã đổ sau bão Kalmaegi',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02RtQc2gBvbYwgeaFABAUdx4PG3D7Qz4FGdXqk9fuTqUzxADYkh5EiYS6GCaVucxQDl',
  },
  {
    so: 7, lat: 13.766, lon: 109.229, trongQuyNhon: true,
    the: ['Môi trường', 'Biển xanh', 'Sau bão'],
    ten: 'Khôi phục biển xanh', ngay: '11.2025', noi: 'Bãi biển Quy Nhơn',
    moTa: 'Sau bão Kalmaegi, các tình nguyện viên có mặt từ sáng sớm để thu gom rác, nhặt chai nhựa và dọn dẹp từng khu vực bãi biển Quy Nhơn.',
    anh: '/hoat-dong/khoi-phuc-bien-xanh.jpg', chuThichAnh: 'Tình nguyện viên dọn rác trên bãi biển Quy Nhơn sau bão Kalmaegi',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02kyacLZLCFGXjMuq2EvWQLUL17eNmTjyxXCEf5ukpiXsEoVaponPN1AMhpbuFh26nl',
  },
  {
    so: 8, lat: 13.845, lon: 109.135, trongQuyNhon: false, ganDung: true,
    the: ['Thiện nguyện', 'Cuối năm', 'Trao quà'],
    ten: 'Thiện nguyện cuối năm', ngay: '12.2025', noi: 'Chùa Sơn Long (Chùa Hang), Tuy Phước',
    moTa: 'Hỗ trợ bưng bê, vận chuyển nhu yếu phẩm, bốc xếp hàng hóa, chia quà và trực tiếp trao quà đến bà con.',
    anh: '/hoat-dong/chua-son-long.jpg', chuThichAnh: 'Thành viên Đội chuyền hàng hỗ trợ bà con tại Chùa Sơn Long',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02iJcRaD16jPdrYYwE18Ti9xyWrgCcnugxpXc7KSVWAqojud2sR5qsesdqP5rq8kMEl',
  },
  {
    so: 9, lat: 13.752, lon: 109.212, trongQuyNhon: true,
    the: ['Chủ nhật xanh', 'Môi trường', 'Quy Nhơn Nam'],
    ten: 'Chủ nhật xanh 2026', ngay: '25.01.2026', noi: 'Phường Quy Nhơn Nam',
    moTa: 'Cùng Đoàn phường Quy Nhơn Nam thu gom rác, làm sạch vỉa hè và tuyến đường phía sau trường.',
    anh: '/hoat-dong/chu-nhat-xanh.jpg', chuThichAnh: 'Tình nguyện viên dọn vệ sinh tuyến đường phía sau Trường Đại học Quy Nhơn',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid02Q83q4AVPV6LSj2t3n8mJrxbsGkZ5ga8dJfYuG7peentTSnq8gMYMo8o8cSQsVo6l',
  },
  {
    so: 10, lat: 13.78, lon: 109.236, trongQuyNhon: true,
    the: ['Xuân yêu thương', 'Chúc Tết', 'Trao quà'],
    ten: 'Xuân yêu thương', ngay: 'Tối 05.02.2026', noi: 'Quy Nhơn',
    moTa: 'Thăm hỏi, chúc Tết và trao quà trên những tuyến phố Quy Nhơn.',
    anh: '/hoat-dong/xuan-yeu-thuong.jpg', chuThichAnh: 'Đội cùng các phần quà trước chuyến thăm hỏi dịp Xuân',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid023dKrWjiHQzeZZk7YPAbK8foJ1ZqvDvauqwMZCR8nvkmFm7WxxX85SuNodhKHSu2rl',
  },
  {
    so: 11, lat: 13.98, lon: 108.93, trongQuyNhon: false, ganDung: true,
    the: ['Mùa hè xanh', 'Làng M6', 'Lửa trại'],
    ten: 'Mùa hè xanh 2026', ngay: '07–11.07.2026', noi: 'Thôn M6, xã Bình Hiệp (huyện Tây Sơn cũ)',
    moTa: 'Khơi thông mương rãnh, lắp đèn năng lượng mặt trời, gửi quần áo quyên góp, giao lưu văn nghệ, trao 30 suất quà và đốt lửa trại cùng bà con.',
    anhThem: ['/cauchuyen/mo-dau.webp', '/hoat-dong/m6-khoi-thong.jpg', '/cauchuyen/ch7-0.jpg', '/cauchuyen/ch7-2.jpg', '/cauchuyen/ch7-3.jpg'],
    anh: '/hoat-dong/m6-trao-qua.jpg', chuThichAnh: 'Trao quà đến bà con trong Mùa hè xanh 2026',
    baiViet: 'https://www.facebook.com/DTNTNQNU/posts/pfbid0yKLuGq8ANkVNW5GRe4Zerv38Cf4TPZCxVpaqwGyGQnW4iQwaU39rVk1R5H2ESckTl',
    lenBao: { bao: 'Báo Gia Lai', ngay: 'Thứ Tư, 15.7.2026', link: 'https://baogialai.com.vn/bao-gia-lai-so-thu-tu-ngay-15-7-2026-post592442.html' },
  },
];
