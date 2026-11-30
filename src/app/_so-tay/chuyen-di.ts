// Nội dung dài của từng điểm đến, dùng trong trang /diemden/[so].
// Viết lại từ bài công khai trên fanpage Đội (điểm 4: từ web cũ của Đội), chỉ giữ chi tiết có trong nguồn.
// Khi sửa hoặc thêm: không tự thêm số liệu, tên người hay sự việc chưa có trong bài gốc.
const BAI = 'https://www.facebook.com/DTNTNQNU/posts/';

export type DoanChuyen = { tieuDe: string; ke: string; link?: string }; // link: bài gốc của riêng đoạn này
export type ChuyenDi = { viec: string[]; chuyen: DoanChuyen[] };

export const chuyenDi: Record<number, ChuyenDi> = {
  1: {
    viec: ['Dọn dẹp, phát quang khu ở', 'Nấu ăn', 'Xây dựng sân bóng chuyền tại làng M8'],
    chuyen: [
      {
        tieuDe: 'Lên đường về M8',
        ke: 'Sáng sớm ngày 8/7/2024, Đội lên đường về thôn M8, xã Vĩnh Hoà, huyện Vĩnh Thạnh. Các thành viên đã chuẩn bị chu đáo cho chuyến đi, ai cũng háo hức và sẵn sàng góp sức cho chiến dịch Mùa hè xanh của năm.',
      },
      {
        tieuDe: 'Hai ngày đầu dưới nắng gắt',
        ke: 'Trời nắng gắt nhưng cả Đội vẫn làm việc tích cực dưới sự hướng dẫn của ban chỉ huy, phối hợp cùng Đoàn xã Vĩnh Hoà và làng M8. Mọi người dọn dẹp, phát quang khu ở, nấu ăn và xây dựng sân bóng chuyền tại làng.',
        link: BAI + 'pfbid02ZkuZ2JG4s2xsHnKRr8PcGGiBS5HyWvoTYV7PepqshWW3nLxuM5EgLavom1AbHhvvl',
      },
      {
        tieuDe: 'Chia tay sau 5 ngày 4 đêm',
        ke: 'Các công trình hoàn thành cũng là lúc phải nói lời chia tay những người bạn mới và mảnh đất đã gắn bó. Hành trình ngắn nhưng để lại nhiều bài học về tinh thần đoàn kết, trách nhiệm và lòng yêu thương. Đội gửi lời cảm ơn đến nhà trường, các nhà tài trợ, chính quyền và bà con địa phương, cùng lời hẹn gặp lại ở những mùa hè sau.',
        link: BAI + 'pfbid0yU5gmWnLKfvrSq8zjjhuzfP6UcDdBiKroHiNqXZMThudtGNk38t9ysaz3yo37yuVl',
      },
    ],
  },
  2: {
    viec: [
      'Phát quang, làm sạch và “phủ đỏ” tuyến đường lên Cột cờ Thanh niên',
      'Tổ chức sinh hoạt hè cho thiếu nhi',
      'Trao quà cho gia đình chính sách, người dân khó khăn và học sinh nghèo hiếu học',
      'Chỉnh trang, dâng hương tại Nghĩa trang liệt sĩ xã Nhơn Châu',
      'Giao lưu văn hoá, văn nghệ và thể thao',
    ],
    chuyen: [
      {
        tieuDe: 'Cùng các đơn vị làm việc trên đảo',
        ke: 'Trong 5 ngày 4 đêm ở Nhơn Châu – Cù Lao Xanh, Đội phối hợp với Đại đội hỗn hợp Cù Lao Xanh, Đồn biên phòng Nhơn Châu, Đại đội 7 (Tiểu đoàn 3, Lữ đoàn Công binh 270) và Đoàn xã Nhơn Châu. Những buổi giao lưu văn hoá, văn nghệ, thể thao giúp tình quân dân thêm gắn bó.',
      },
      {
        tieuDe: 'Đường lên Cột cờ Thanh niên',
        ke: 'Dấu ấn lớn nhất của mùa hè này là công trình “Phủ đỏ tuyến đường lên Cột cờ Thanh niên”. Giữa nắng gắt và gió biển, các thành viên phát quang, làm sạch, mang lại diện mạo mới với sắc đỏ rực rỡ cho con đường.',
      },
      {
        tieuDe: 'Dành cho người dân và các em nhỏ',
        ke: 'Đội tổ chức sinh hoạt hè cho thiếu nhi, trao quà cho các gia đình chính sách, người dân khó khăn và học sinh nghèo hiếu học. Các thành viên cũng chỉnh trang và dâng hương tại Nghĩa trang liệt sĩ xã Nhơn Châu để bày tỏ lòng biết ơn.',
      },
      {
        tieuDe: 'Điều mang về từ đảo xa',
        ke: 'Chuyến đi là dịp để mỗi thành viên trưởng thành hơn, học cách sống chậm lại để lắng nghe, sẻ chia và trân trọng những điều giản dị. Đội biết ơn chính quyền, các đơn vị phối hợp và đặc biệt là bà con Nhơn Châu đã luôn yêu thương, hỗ trợ và đồng hành trong suốt hành trình.',
      },
    ],
  },
  3: {
    viec: ['Phá cỗ cùng các em', 'Rước đèn ông sao', 'Múa lân và văn nghệ', 'Trao quà Trung thu'],
    chuyen: [
      {
        tieuDe: 'Cùng thôn An Giang Đông đón trăng',
        ke: 'Ngày 5/10/2025, Đội phối hợp với Chi đoàn thôn An Giang Đông tổ chức chương trình “Trung thu cho em 2025” tại Nhà văn hoá thôn, xã Phù Mỹ Bắc. Chương trình có sự đồng hành của các nhà tài trợ và bà con địa phương.',
      },
      {
        tieuDe: 'Một tối phá cỗ, rước đèn',
        ke: 'Tối hôm ấy, các em cùng phá cỗ, rước đèn ông sao, xem múa lân, thưởng thức văn nghệ và nhận quà Trung thu. Những nụ cười hồn nhiên và ánh mắt vui của các em trở thành nguồn động viên cho mọi người.',
      },
      {
        tieuDe: 'Khi mùa trăng khép lại',
        ke: 'Đội gửi lời cảm ơn đến các nhà tài trợ, bà con và tình nguyện viên đã giúp chương trình diễn ra trọn vẹn. Đêm hội đã khép lại, Đội mong những mùa trăng sau sẽ tiếp tục mang tiếng cười và niềm vui giản dị đến nhiều nơi hơn.',
      },
    ],
  },
  4: {
    viec: ['Chơi các trò chơi đồng đội', 'Cùng nhau vượt qua thử thách'],
    chuyen: [
      {
        tieuDe: 'Làm quen qua từng trò chơi',
        ke: 'Ngày 19/10/2025, sân Trường Đại học Quy Nhơn là nơi diễn ra buổi teambuilding của Đội. Các trò chơi đồng đội, thử thách và tiếng cười giúp mọi người làm quen, phối hợp và có thêm những người bạn đồng hành.',
      },
      {
        tieuDe: 'Kỷ niệm ngoài giảng đường',
        ke: 'Ngoài các hoạt động cộng đồng, Đội còn có sinh hoạt hằng tháng và teambuilding. Đây là dịp để thành viên làm quen, học cách phối hợp và lưu giữ những kỷ niệm ngoài giảng đường.',
      },
    ],
  },
  5: {
    viec: ['Gia cố nhà cửa', 'Chằng chống mái tôn', 'Dọn dẹp cây cối', 'Di chuyển đồ đạc đến nơi an toàn'],
    chuyen: [
      {
        tieuDe: 'Có mặt trước khi bão đến',
        ke: 'Chiều 5/11/2025, khi bão Kalmaegi đang đến gần, Đội có mặt tại làng chài Nhơn Lý để cùng bà con chuẩn bị ứng phó. Mọi người gia cố nhà cửa, chằng chống mái tôn, dọn dẹp cây cối và đưa đồ đạc đến nơi an toàn, với mong muốn giảm bớt thiệt hại khi bão đổ bộ.',
      },
      {
        tieuDe: 'Cùng nhau vượt bão',
        ke: 'Thời tiết bắt đầu xấu đi nhưng ai cũng cố gắng hết sức. Đội tin rằng sự đoàn kết và lòng nhân ái là “tấm lá chắn” vững chắc trong những ngày mưa bão. Đội cũng nhắn bà con giữ vững tinh thần, chủ động phòng tránh và làm theo hướng dẫn của cơ quan chức năng.',
      },
    ],
  },
  6: {
    viec: ['Dọn cây ngã đổ để thông đường', 'Dựng lại hàng rào', 'Hỗ trợ di chuyển đồ đạc', 'Cùng nhà trường khắc phục khuôn viên'],
    chuyen: [
      {
        tieuDe: 'Ba ngày sau bão',
        ke: 'Bão Kalmaegi đi qua, để lại nhiều thiệt hại ở các khu dân cư và khu vực Trường Đại học Quy Nhơn. Trong ba ngày 7, 8 và 9/11/2025, Đội đến các điểm bị ảnh hưởng, cùng mọi người dọn cây ngã đổ, thông đường, dựng lại hàng rào và di chuyển đồ đạc.',
      },
      {
        tieuDe: 'Để sinh viên kịp trở lại học',
        ke: 'Đội phối hợp với nhà trường khắc phục các khu vực bị ảnh hưởng trong khuôn viên, để sinh viên kịp trở lại học tập sau bão.',
      },
      {
        tieuDe: 'Nụ cười trên con đường lầy lội',
        ke: 'Đường còn lầy lội, thời tiết chưa thuận lợi, nhưng các tình nguyện viên vẫn giữ nụ cười lạc quan và tinh thần sẻ chia. Đội cảm ơn các bạn đã không ngại khó khăn, cùng góp sức để những ngày sau bão thêm ấm áp.',
      },
    ],
  },
  7: {
    viec: ['Thu gom rác thải trên bãi biển', 'Nhặt chai nhựa', 'Dọn dẹp từng khu vực'],
    chuyen: [
      {
        tieuDe: 'Bãi biển sau cơn bão số 13',
        ke: 'Sau bão số 13 (Kalmaegi), nhiều đoạn bờ biển Quy Nhơn phủ đầy rác và cây cối bị sóng đánh dạt vào. Cảnh đẹp vốn có không còn, hệ sinh thái biển cũng bị ảnh hưởng. Đội nhanh chóng tổ chức dọn dẹp bãi biển.',
      },
      {
        tieuDe: 'Bắt đầu từ sáng sớm',
        ke: 'Từ sáng sớm, các tình nguyện viên chia nhau thu gom rác, nhặt chai nhựa và dọn từng khu vực. Tay lấm lem, mồ hôi ướt đẫm nhưng ai cũng giữ nụ cười. Rác được gom dần, những khoảng cát sạch cũng dần hiện ra.',
      },
      {
        tieuDe: 'Bà con cùng góp tay',
        ke: 'Hoạt động càng ý nghĩa hơn khi bà con địa phương cùng thu gom rác và động viên các bạn trẻ. Sự chung tay ấy xua tan mệt mỏi, để mọi người cùng vui và tự hào khi thấy bãi biển dần trở lại trong lành.',
      },
    ],
  },
  8: {
    viec: ['Bưng bê, vận chuyển nhu yếu phẩm', 'Bốc xếp hàng hoá', 'Chia quà và trực tiếp trao quà cho bà con'],
    chuyen: [
      {
        tieuDe: 'Góp sức ở Chùa Sơn Long',
        ke: 'Những ngày cuối năm 2025, các thành viên tham gia hoạt động thiện nguyện tại Chùa Sơn Long (Chùa Hang), Tuy Phước. Mọi người cùng bưng bê, vận chuyển nhu yếu phẩm, bốc xếp hàng hoá, chia quà và trực tiếp trao quà cho bà con.',
      },
      {
        tieuDe: 'Thêm một chút ấm áp cuối năm',
        ke: 'Công việc khá vất vả, nhưng ai cũng giữ nụ cười và tinh thần sẻ chia. Với các thành viên, mỗi phần quà trao đi là thêm một chút ấm áp trong những ngày cuối năm. Đội cảm ơn Chùa Sơn Long, các mạnh thường quân và tình nguyện viên đã cùng góp công sức cho hoạt động.',
      },
    ],
  },
  9: {
    viec: ['Thu gom rác thải', 'Làm sạch vỉa hè', 'Dọn vệ sinh tuyến đường phía sau trường'],
    chuyen: [
      {
        tieuDe: 'Hưởng ứng Chủ nhật xanh',
        ke: 'Đội hưởng ứng hoạt động Chủ nhật xanh do Đoàn phường Quy Nhơn Nam tổ chức, cùng ra quân dọn vệ sinh tuyến đường phía sau Trường Đại học Quy Nhơn.',
      },
      {
        tieuDe: 'Con đường quen thuộc sạch hơn',
        ke: 'Các tình nguyện viên thu gom rác và làm sạch vỉa hè trên con đường quen thuộc với sinh viên và người dân trong khu vực. Đội mong những việc nhỏ này góp phần nâng cao ý thức bảo vệ môi trường, để Quy Nhơn thêm văn minh.',
      },
      {
        tieuDe: 'Tiếp nối tinh thần xanh',
        ke: 'Đội cảm ơn Đoàn phường Quy Nhơn Nam đã tạo điều kiện để cùng tham gia, và mong tinh thần Chủ nhật xanh tiếp tục lan toả trong thời gian tới.',
      },
    ],
  },
  10: {
    viec: ['Thăm hỏi các cô chú có hoàn cảnh khó khăn', 'Chúc Tết', 'Trao quà tận tay'],
    chuyen: [
      {
        tieuDe: 'Một buổi tối gần Tết',
        ke: 'Tối 5/2/2026, Đội đến thăm hỏi, chúc Tết và trao quà cho các cô chú có hoàn cảnh khó khăn ở Quy Nhơn. Đi cùng những phần quà nhỏ là lời hỏi thăm chân thành, với mong muốn mang đến một mùa xuân đủ đầy và ấm lòng hơn.',
      },
      {
        tieuDe: 'Không chỉ là trao quà',
        ke: 'Buổi tối ấy còn là những khoảnh khắc sẻ chia, lắng nghe và thấu hiểu. Qua từng nụ cười và ánh mắt, các thành viên cảm nhận rõ hơn giá trị của sự yêu thương. Đội biết ơn các cô chú đã đón nhận thân tình và các tình nguyện viên đã hết mình.',
      },
      {
        tieuDe: 'Không khí Tết giữa lòng Quy Nhơn',
        ke: 'Hoạt động là dịp để các thành viên lan toả tinh thần “lá lành đùm lá rách” và góp thêm không khí Tết nghĩa tình giữa lòng Quy Nhơn.',
      },
    ],
  },
  11: {
    viec: [
      'Dọn khuôn viên nhà văn hoá và trường mầm non, trồng cây xanh',
      'Tổ chức sinh hoạt hè cho thiếu nhi',
      'Tặng cây xanh cho trường mầm non, tặng lưới bóng chuyền cho người dân',
      'Dọn dẹp, dâng hương tại nghĩa trang liệt sĩ',
      'Khơi thông mương rãnh, lắp đèn năng lượng mặt trời',
      'Trao 30 suất quà trong đêm giao lưu',
    ],
    chuyen: [
      {
        tieuDe: 'Ngày 1: Trồng mầm xanh đầu tiên',
        ke: 'Đội dọn dẹp khuôn viên và trồng cây phía sau nhà văn hoá. Buổi chiều, các em thiếu nhi tham gia sinh hoạt hè với nhiều trò chơi sôi động và được tặng bánh, kẹo, sữa.',
        link: BAI + 'pfbid0RWEpnksqZzMo86Wc8oeCZyQWAFpUrQLscXz81wDHmeEcwxqbucwhrrA7RodCKevjl',
      },
      {
        tieuDe: 'Ngày 2 (8/7): Cây xanh và lưới bóng chuyền',
        ke: 'Buổi sáng, Đội tặng cây xanh và cùng dọn vệ sinh khuôn viên Trường Mầm non Bình Tân. Buổi chiều là sinh hoạt hè với các em thiếu nhi và trao tặng lưới bóng chuyền cho người dân.',
        link: BAI + 'pfbid02mCo3f5evaiGprN1vnRzDpVRZJcUrLZ38nhUqpvwc63PuDH3HQzRCed3tC5ZFVXHWl',
      },
      {
        tieuDe: 'Ngày 3 (9/7): Uống nước nhớ nguồn',
        ke: 'Buổi sáng, các thành viên dọn khuôn viên Đài tưởng niệm ở nghĩa trang liệt sĩ và dâng hương tưởng nhớ các anh hùng liệt sĩ. Buổi chiều, Đội tiếp tục sinh hoạt hè với các em nhỏ. Mọi người còn cùng nhau chuẩn bị củi cho đêm lửa trại.',
        link: BAI + 'pfbid021ndNwxyaEZqse5GoNck6BMe6Kx4Ja4dDXKb3yGwDVZmQE86oHdpEXbK9nXQLQWosl',
      },
      {
        tieuDe: 'Ngày 4 (10/7): Thắp sáng đường quê',
        ke: 'Buổi sáng, Đội khơi thông mương rãnh và lắp hệ thống đèn năng lượng mặt trời để bà con đi lại an toàn hơn khi trời tối. Buổi chiều, cả Đội chuẩn bị quần áo đã quyên góp cho các em nhỏ và gia đình khó khăn. Buổi tối là đêm giao lưu văn nghệ với bà con, trao 30 suất quà cho các hộ khó khăn và quây quần bên lửa trại.',
        link: BAI + 'pfbid0EzX7TjUJAMfxkkufMA212xEo6jYb4bKALEghUN3qdgeUzcgurJKqaE1pJacccqNnl',
      },
      {
        tieuDe: 'Bếp củi và chuyện trưởng thành',
        ke: 'Trong 5 ngày 4 đêm, có những bữa cơm đầu còn thiếu thịt thiếu cá, có nồi cơm lúc khê, lúc sống, lúc nhão, nhưng không ai nản lòng. Mọi người tự nhóm bếp, học nấu ăn và chăm sóc nhau. Đến từ nhiều vùng quê, mỗi người một tính cách, các thành viên đã cùng hướng về một mục tiêu chung, hoàn thành chiến dịch và trở về bình an.',
        link: BAI + 'pfbid0yKLuGq8ANkVNW5GRe4Zerv38Cf4TPZCxVpaqwGyGQnW4iQwaU39rVk1R5H2ESckTl',
      },
    ],
  },
};
