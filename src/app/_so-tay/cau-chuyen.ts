// Câu chuyện của Đội, kể theo từng chương (dùng trong tab "Câu chuyện của Đội" và trang /cauchuyen).
// Muốn sửa lời kể hoặc đổi ảnh: sửa trực tiếp ở đây. Ảnh nằm trong public/hoat-dong/.

export type ChuongTruyen = {
  moc: string; // mốc thời gian
  tieuDe: string;
  ke: string; // lời kể
  anh: string;
  chuThich: string;
  hinh: 'sao' | 'tim' | 'tiaSang' | 'xoan';
  // Kiểu cảnh trên trang /cauchuyen (mỗi chương một bố cục và hình vẽ riêng)
  kieu: 'mo-dau' | 'hanh-trinh' | 'bien' | 'den-long' | 'bao' | 'cuon-phim' | 'bao-chi' | 'ket';
  anhPhu?: { src: string; chu: string }[];
  thuVien?: { src: string; chu: string }[]; // ảnh dán thêm bên dưới cảnh (lấy từ fanpage của Đội)
};

export const cauChuyen: ChuongTruyen[] = [
  {
    moc: '27.04.2023',
    tieuDe: 'Hạt mầm đầu tiên',
    ke: 'Mùa xuân năm 2023, từ những bạn trẻ của Đội Phản ứng nhanh Trường Đại học Quy Nhơn, một hạt mầm được gieo xuống: Đội Thanh Niên Tình Nguyện ra đời, nép mình dưới mái nhà Hội Sinh viên Trường. Ngày ấy tụi mình chưa có gì nhiều, chỉ có vài chiếc áo xanh, đôi bàn tay muốn làm điều có ích và một lời hẹn giản dị mà đến giờ vẫn giữ: “Kết nối sức trẻ – Lan tỏa yêu thương”.',
    anh: '/hoat-dong/team.jpg',
    chuThich: 'Từ vài người, nay đã thành một mái nhà',
    hinh: 'tiaSang',
    kieu: 'mo-dau',
    thuVien: [{ src: '/cauchuyen/ch1-0.jpg', chu: 'Chủ nhật xanh đầu tiên' }, { src: '/cauchuyen/ch1-1.jpg', chu: 'Dọn cỏ ven đường' }, { src: '/cauchuyen/ch1-2.jpg', chu: 'Những bao rác đầu tiên' }],
  },
  {
    moc: 'Hè 2024',
    tieuDe: 'Mùa hè xanh đầu tiên',
    ke: 'Bình minh ngày 8/7/2024, những chiếc áo xanh lần đầu rời phố, ngược đường lên thôn M8, xã Vĩnh Hoà. Chung mái nhà, chung mâm cơm, chung những buổi chiều lấm lem bùn đất cùng bà con. Có hôm mệt rã rời, nhưng chỉ cần một câu hỏi han, một nụ cười móm mém là bao nhiêu mỏi mệt tan đi. Để rồi tụi mình hiểu: tình nguyện không phải là đi ngang qua, mà là ở lại đủ lâu để thương một miền quê.',
    anh: '/hoat-dong/mhx-2024-xuat-quan.jpg',
    chuThich: 'Ngày xuất quân, Mùa hè xanh 2024',
    hinh: 'sao',
    kieu: 'hanh-trinh',
    thuVien: [{ src: '/cauchuyen/ch2-1.jpg', chu: 'Giao lưu cùng các em' }, { src: '/cauchuyen/ch2-2.jpg', chu: 'Trước nhà văn hoá thôn' }],
  },
  {
    moc: 'Hè 2025',
    tieuDe: 'Vượt sóng ra khơi',
    ke: 'Năm ngày bốn đêm nơi xã đảo Nhơn Châu – Cù Lao Xanh. Có những chuyến tàu chòng chành giữa sóng, những trưa nắng rát da và những đêm ngủ chen chúc nghe gió biển rì rào. Nhưng cũng có tiếng cười trong veo của các em nhỏ, những bữa cơm đậm vị biển và cái nắm tay thật chặt của bà con lúc chia tay. Biển rộng thật, mà lòng người nơi đảo xa còn rộng hơn.',
    anh: '/hoat-dong/mhx-2025-nhon-chau.jpg',
    chuThich: 'Mùa hè xanh Nhơn Châu 2025',
    hinh: 'xoan',
    kieu: 'bien',
    thuVien: [{ src: '/cauchuyen/ch3-1.jpg', chu: 'Cùng các chú bộ đội trên đảo' }, { src: '/cauchuyen/ch3-2.jpg', chu: 'Phát quang đường đảo' }],
  },
  {
    moc: 'Thu 2025',
    tieuDe: 'Một mùa trăng khác',
    ke: 'Đêm hội ở An Giang Đông, Phù Mỹ rộn ràng tiếng trống lân, lung linh đèn ông sao và lấp lánh những đôi mắt tròn xoe chờ quà. Tụi mình tập lân suốt mấy tuần, gói từng phần bánh, kéo từng sợi dây đèn, chỉ mong các em có một đêm Trung thu thật trọn vẹn. Và rồi chính tụi mình lại là người nhận về nhiều nhất: một mùa trăng không bao giờ quên.',
    anh: '/hoat-dong/trung-thu-mua-lan.jpg',
    chuThich: 'Đêm hội lân cùng các em nhỏ',
    hinh: 'sao',
    kieu: 'den-long',
    thuVien: [{ src: '/cauchuyen/ch4-1.jpg', chu: 'MC nhí của đêm hội' }, { src: '/cauchuyen/ch4-2.jpg', chu: 'Cả hội trường cùng đón Trung thu' }],
  },
  {
    moc: '11.2025',
    tieuDe: 'Đi qua giông bão',
    ke: 'Khi bão Kalmaegi còn ngoài khơi, áo xanh đã có mặt ở làng chài Nhơn Lý, cùng bà con chằng từng mái tôn, chèn từng cánh cửa, đưa đồ đạc lên chỗ cao ráo. Gió vừa lặng, tụi mình lại trở về dọn cây ngã, thông lối đi, dựng lại hàng rào. Rồi những buổi sáng sớm ra bãi biển Quy Nhơn nhặt từng chai nhựa, từng mảnh rác dạt vào bờ — để biển lại xanh như chưa từng có bão.',
    anh: '/hoat-dong/nhon-ly-chong-bao.jpg',
    chuThich: 'Chằng chống nhà cửa cùng bà con Nhơn Lý',
    hinh: 'tim',
    kieu: 'bao',
    thuVien: [{ src: '/cauchuyen/ch5-0.jpg', chu: 'Trước giờ bão vào' }],
    anhPhu: [{ src: '/hoat-dong/ho-tro-sau-bao.jpg', chu: 'Gió lặng, cùng nhau dọn dẹp' }, { src: '/hoat-dong/khoi-phuc-bien-xanh.jpg', chu: 'Trả lại màu xanh cho biển' }],
  },
  {
    moc: 'Xuân 2026',
    tieuDe: 'Gói Tết vào yêu thương',
    ke: 'Những ngày cuối năm, tụi mình xắn tay bưng bê, chia từng phần quà ở Chùa Sơn Long; sáng chủ nhật lại cùng phường Quy Nhơn Nam nhặt rác cho phố sạch đón xuân. Tối 05/02/2026, cả Đội rong ruổi khắp các con phố trao quà, gửi lời chúc Tết trong chương trình Xuân yêu thương. Hóa ra Tết đến sớm hơn ở những nơi có người nhớ đến nhau.',
    anh: '/hoat-dong/xuan-yeu-thuong.jpg',
    chuThich: 'Xuân yêu thương, tối 05.02.2026',
    hinh: 'tiaSang',
    kieu: 'cuon-phim',
    thuVien: [{ src: '/cauchuyen/ch6-1.jpg', chu: 'Bốc xếp nhu yếu phẩm' }],
    anhPhu: [{ src: '/hoat-dong/chua-son-long.jpg', chu: 'Chia quà ở Chùa Sơn Long' }, { src: '/hoat-dong/chu-nhat-xanh.jpg', chu: 'Phố sạch đón xuân' }],
  },
  {
    moc: 'Hè 2026',
    tieuDe: 'Thắp sáng làng M6',
    ke: 'Hè 2026, tụi mình về thôn M6, xã Bình Hiệp. Những ngày ấy là tiếng cuốc xẻng khơi lại con mương, là những ngọn đèn năng lượng mặt trời lần đầu sáng lên trên đường làng, là 30 phần quà trao tận tay và đêm lửa trại bập bùng cùng bà con. Chuyến đi ấy còn được Báo Gia Lai kể lại trên số ra ngày 15/7/2026 — một niềm tự hào nho nhỏ của cả Đội.',
    anh: '/hoat-dong/m6-trao-qua.jpg',
    chuThich: 'Trao quà cho bà con làng M6',
    hinh: 'sao',
    kieu: 'bao-chi',
    thuVien: [{ src: '/cauchuyen/ch7-0.jpg', chu: 'Đêm lửa trại bập bùng' }, { src: '/cauchuyen/ch7-2.jpg', chu: 'Các em nhỏ làng M6' }, { src: '/cauchuyen/ch7-3.jpg', chu: 'Nụ cười trên bãi cát' }],
    anhPhu: [{ src: '/hoat-dong/m6-khoi-thong.jpg', chu: 'Khơi lại những con mương' }],
  },
  {
    moc: 'Hôm nay',
    tieuDe: 'Trang tiếp theo, có bạn',
    ke: 'Câu chuyện chưa dừng ở đây. Mỗi tháng tụi mình vẫn gặp nhau, vẫn chơi những trò chơi khiến người lạ hóa thân quen, vẫn âm thầm chuẩn bị cho những chuyến đi kế tiếp. Có người đến bằng đam mê chụp ảnh, có người đến chỉ vì muốn bớt một mùa hè vô vị. Trang sau vẫn còn để trống — biết đâu người viết tiếp lại chính là bạn.',
    anh: '/hoat-dong/teambuilding-2025.jpg',
    chuThich: 'Vui chơi, gắn kết',
    hinh: 'tim',
    kieu: 'ket',
    thuVien: [{ src: '/cauchuyen/ch8-0.jpg', chu: 'Những bàn tay trẻ' }, { src: '/cauchuyen/ch8-1.jpg', chu: 'Góp sức lan tỏa yêu thương' }],
    anhPhu: [{ src: '/anh1.jpg', chu: 'Sân chơi của cả Đội' }],
  },
];
