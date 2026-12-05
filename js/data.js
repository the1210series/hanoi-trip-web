/* ============================================================
   DỮ LIỆU CHUYẾN ĐI — sửa lịch trình ở đây
   P: địa điểm  { n: tên, q: từ khoá Google Maps, ll: [vĩ độ, kinh độ], img: [khoá ảnh trong photos.js], d: giới thiệu }
   D: các ngày  { date, name, theme, items: [ giờ, tiêu đề, chi phí, ghi chú, nếu mưa, khoá địa điểm, loại, từ ] }
      loại: 'meal' = bữa ăn, 'move' = di chuyển (chỉ đường từ "từ" → địa điểm)
   ============================================================ */
const HOME = 'home';
const P = {
  home: { n: "Lilo's Homestay", q: "4 Liễu Giai, Ba Đình, Hà Nội", ll: [21.0316, 105.8156], img: ['pholo'], d: 'Chỗ ở cả chuyến, đầu phố Liễu Giai, gần Kim Mã. Đi bộ được tới Lăng Bác và khu Ba Đình.' },
  noibai: { n: 'Sân bay quốc tế Nội Bài', q: 'Sân bay quốc tế Nội Bài', ll: [21.2187, 105.8042], img: ['noibai'], d: 'Sân bay lớn nhất miền Bắc, cách trung tâm khoảng 28 km. Từ nhà ga T1 có xe buýt 07, 90 và 86 vào nội thành.' },

  nguxa: { n: 'Phở cuốn Hưng Bền', q: 'Phở cuốn Hưng Bền, 33 Ngũ Xã, Ba Đình', ll: [21.0457, 105.8412], img: ['pho'], d: 'Quán phở cuốn, phở chiên phồng nổi tiếng ở 33 Ngũ Xã, làng sinh ra phở cuốn. Gần đó có Phở cuốn Chinh Thắng (7 Mạc Đĩnh Chi, Michelin giới thiệu).' },
  hoguom: { n: 'Hồ Gươm, cầu Thê Húc, đền Ngọc Sơn', q: 'Cầu Thê Húc, Hoàn Kiếm, Hà Nội', ll: [21.0306, 105.8527], img: ['hoguom', 'pholo'], d: 'Trái tim Hà Nội: Tháp Rùa giữa hồ, cầu Thê Húc đỏ dẫn vào đền Ngọc Sơn. Buổi tối dạo một vòng hồ khoảng 40 phút.' },
  lang: { n: 'Lăng Chủ tịch Hồ Chí Minh', q: 'Lăng Chủ tịch Hồ Chí Minh, Hà Nội', ll: [21.0368, 105.8347], img: ['lang'], d: 'Mở sáng thứ Ba, Tư, Năm, Bảy, Chủ nhật (khoảng 7h30–10h30 mùa đông). Đóng thứ Hai và thứ Sáu. Ăn mặc kín đáo, không mang máy ảnh vào trong.' },
  motcot: { n: 'Phủ Chủ tịch, Nhà sàn, Chùa Một Cột', q: 'Chùa Một Cột, Ba Đình, Hà Nội', ll: [21.0359, 105.8336], img: ['motcot', 'phuct', 'btHCM'], d: 'Cụm di tích liền kề Lăng: Phủ Chủ tịch vàng kiểu Pháp, Nhà sàn Bác Hồ bên ao cá, Chùa Một Cột hình bông sen và Bảo tàng Hồ Chí Minh.' },
  dbp: { n: 'Bún cá Văn · Bún chả Hàng Than', q: 'Bún cá Văn, 174 Quán Thánh, Ba Đình', ll: [21.0425, 105.8400], img: ['buncha'], d: 'Bún cá Văn ở 174 Quán Thánh từng được CNN giới thiệu. Nếu muốn bún chả thì có bún chả 34 Hàng Than cách đó vài trăm mét.' },
  hoangthanh: { n: 'Hoàng thành Thăng Long', q: 'Hoàng thành Thăng Long, 19C Hoàng Diệu, Hà Nội', ll: [21.0353, 105.8403], img: ['hoangthanh'], d: 'Di sản thế giới UNESCO, trung tâm quyền lực suốt 13 thế kỷ. Đoan Môn, điện Kính Thiên, Hậu Lâu và khu khảo cổ 18 Hoàng Diệu.' },
  vanmieu: { n: 'Văn Miếu – Quốc Tử Giám', q: 'Văn Miếu Quốc Tử Giám, Hà Nội', ll: [21.0284, 105.8355], img: ['vanmieu'], d: 'Trường đại học đầu tiên của Việt Nam (1076). Khuê Văn Các là biểu tượng Thủ đô, 82 bia tiến sĩ là di sản tư liệu thế giới.' },
  giang: { n: 'Bún đậu Cô Tuyến + Cà phê Giảng', q: 'Cafe Giảng, 39 Nguyễn Hữu Huân, Hà Nội', ll: [21.0336, 105.8546], img: ['bundau', 'caphetrung'], d: 'Bún đậu Cô Tuyến trong ngõ 31 Hàng Khay (có nguồn ghi số 29). Cà phê trứng ở Giảng (39 Nguyễn Hữu Huân) hoặc Đinh (gác 2, 13 Đinh Tiên Hoàng, do con gái cụ Giảng mở).' },
  badinh: { n: 'Quảng trường Ba Đình', q: 'Quảng trường Ba Đình, Hà Nội', ll: [21.0367, 105.8358], img: ['badinh'], d: 'Nơi đọc Tuyên ngôn Độc lập 2/9/1945. Lễ hạ cờ diễn ra lúc 21h hằng ngày, đội tiêu binh duyệt bước rất trang nghiêm.' },
  gahn: { n: 'Ga Hà Nội', q: 'Ga Hà Nội, 120 Lê Duẩn', ll: [21.0245, 105.8412], img: ['gahn'], d: 'Ga chính của đường sắt Bắc – Nam. Tàu đi Ninh Bình mất khoảng 2–2,5 giờ. Có thể đi xe khách từ bến Giáp Bát.' },
  ninhbinh: { n: 'Ga / thành phố Ninh Bình', q: 'Ga Ninh Bình', ll: [20.2563, 105.9750], img: ['trangan'], d: 'Quanh ga có nhiều chỗ thuê xe máy (~150k/ngày) và xe đạp. Tràng An cách khoảng 7 km, Hang Múa khoảng 6 km.' },
  thuexe: { n: 'Thuê xe máy chị Trang – ga Ninh Bình', q: 'Cho thuê xe máy chị Trang, 454 Ngô Gia Tự, Ninh Bình', ll: [20.2556, 105.9760], img: ['trangan'], d: 'Hai chỗ thuê xe hay được giới thiệu gần ga Ninh Bình: chị Trang (454 Ngô Gia Tự, đối diện ga) và Khánh Chi (80 Lương Văn Tụy, giao xe tận ga).' },
  trangan: { n: 'Tràng An', q: 'Bến thuyền Tràng An, Ninh Bình', ll: [20.2537, 105.9130], img: ['trangan', 'hoalu'], d: 'Di sản kép UNESCO: đò nan len qua các hang xuyên núi đá vôi, đền, phủ giữa núi. Tuyến đò khoảng 2,5–3 giờ.' },
  comchay: { n: 'Nhà hàng Thăng Long (dê núi, cơm cháy)', q: 'Nhà hàng Thăng Long dê núi cơm cháy, Chi Phong, Trường Yên, Ninh Bình', ll: [20.2590, 105.9160], img: ['comchay'], d: 'Nhà hàng đặc sản ở thôn Chi Phong, gần bến thuyền Tràng An: cơm cháy, dê núi tái chanh, dê nướng. Mở 9h–23h.' },
  hangmua: { n: 'Hang Múa', q: 'Hang Múa, Ninh Bình', ll: [20.2297, 105.9358], img: ['hangmua'], d: 'Leo khoảng 500 bậc đá lên đỉnh Ngọa Long, nhìn trọn cánh đồng Tam Cốc và sông Ngô Đồng. Chiều muộn ánh sáng đẹp nhất.' },
  dantoc: { n: 'Bảo tàng Dân tộc học Việt Nam', q: 'Bảo tàng Dân tộc học Việt Nam, Nguyễn Văn Huyên', ll: [21.0405, 105.7987], img: ['dantoc'], d: 'Giới thiệu 54 dân tộc. Vườn kiến trúc ngoài trời có nhà Rông Ba Na, nhà dài Ê Đê, nhà mồ Gia Rai. Đóng thứ Hai.' },
  caugiay: { n: 'Phở Khải, phố Ngọc Lâm', q: 'Phở Khải, 56 Ngọc Lâm, Long Biên, Hà Nội', ll: [21.0455, 105.8691], img: ['pho', 'comBinhDan'], d: 'Quán phở lâu năm ở 56 Ngọc Lâm, có phở xào được khen; mở 6h30–21h. Từ đây ra cổng sân bay Gia Lâm vài phút xe.' },
  gialam: { n: 'Triển lãm Quốc phòng quốc tế 2026', q: 'Sân bay Gia Lâm, Long Biên, Hà Nội', ll: [21.0409, 105.8859], img: ['gialam'], d: 'Tổ chức tại sân bay Gia Lâm. Người dân vào thứ Bảy 12/12 (13h–17h) và Chủ nhật 13/12 (9h–15h). Đăng ký trước, mang CCCD.' },
  hangca: { n: 'Bánh mì 25 · Bún riêu 11 Hàng Bạc', q: 'Bánh mì 25, 25 Hàng Cá, Hoàn Kiếm', ll: [21.0362, 105.8493], img: ['banhmi', 'bunrieu'], d: 'Bánh mì 25 (25 Hàng Cá) được khách nước ngoài biết nhiều nhất. Bún riêu cua 11 Hàng Bạc nước dùng trong, ít béo.' },
  nhatho: { n: 'Phố đi bộ, Nhà thờ Lớn, kem Tràng Tiền', q: 'Nhà thờ Lớn Hà Nội', ll: [21.0287, 105.8490], img: ['nhatho', 'hoguom'], d: 'Phố đi bộ quanh Hồ Gươm mở tối thứ Sáu đến Chủ nhật. Nhà thờ Lớn kiểu Gothic (1886), kem Tràng Tiền ăn cả mùa đông.' },
  quansu: { n: 'Bảo tàng Lịch sử Quân sự Việt Nam', q: 'Bảo tàng Lịch sử Quân sự Việt Nam, Đại lộ Thăng Long', ll: [21.0064, 105.7521], img: ['quansu'], d: 'Bảo tàng mới trên Đại lộ Thăng Long, trưng bày máy bay, xe tăng, hiện vật các cuộc kháng chiến. Mở 8h–11h30, 13h–16h30; đóng thứ Hai, thứ Sáu.' },
  hoankiem: { n: 'Bún thang Bà Đức · Miến lươn Đông Thịnh', q: 'Bún thang Bà Đức, 48 Cầu Gỗ, Hoàn Kiếm', ll: [21.0320, 105.8521], img: ['bunthang'], d: 'Bún thang Bà Đức ở 48 Cầu Gỗ; miến lươn Đông Thịnh ở 87 Hàng Điếu, đối diện chợ Hàng Da, mở mấy chục năm.' },
  pholo: { n: 'Phố cổ, mua quà', q: 'Phố Hàng Đường, Hoàn Kiếm', ll: [21.0362, 105.8509], img: ['pholo'], d: '36 phố phường: Hàng Đường bán ô mai, Hàng Than có bánh cốm, chợ Đồng Xuân đầu phố. Mặc cả nhẹ nhàng.' },
  duongtau: { n: 'Cà phê đường tàu', q: 'Phố cà phê đường tàu Phùng Hưng, Hà Nội', ll: [21.0318, 105.8448], img: ['duongtau'], d: 'Dãy quán cà phê sát đường ray đoạn Phùng Hưng – Trần Phú. Ngồi uống cà phê, tàu chạy qua cách vài gang tay. Hỏi quán giờ tàu chạy.' },
  bathanh: { n: 'Bún chả Bà Thành', q: 'Bún chả Bà Thành, 6 ngõ 12 Đào Tấn, Ba Đình, Hà Nội', ll: [21.0328, 105.8083], img: ['buncha'], d: 'Quán bún chả quen của dân Ba Đình ở 6 ngõ 12 Đào Tấn, cách chỗ ở chừng 1 km. Mở 9h–15h và 17h–22h.' },
  phonho: { n: 'Phở Nhớ', q: 'Phở Nhớ, 27 Huỳnh Thúc Kháng, Hà Nội', ll: [21.0164, 105.8148], img: ['pho'], d: 'Quán phở bò vị Hà Nội xưa ở 27 Huỳnh Thúc Kháng, mở 7h–21h, hợp bữa tối muộn.' },
  thanhvan: { n: 'Bánh cuốn Gia truyền Thanh Vân', q: 'Bánh cuốn Gia truyền Thanh Vân, 14 Hàng Gà, Hoàn Kiếm', ll: [21.0354, 105.8470], img: ['banhcuon'], d: 'Quán bánh cuốn bốn đời ở 14 Hàng Gà, ngay trong phố cổ. Bánh tráng mỏng tại chỗ, ăn cùng chả quế. Đông nhất buổi sáng.' },
  xoibasu: { n: 'Xôi Bà Sử', q: 'Xôi Bà Sử, 50 Đội Cấn, Ba Đình', ll: [21.0345, 105.8294], img: ['xoi'], d: 'Hàng xôi lâu năm trên phố Đội Cấn: xôi chả, xôi pate, xôi thịt kho. Mở 6h–12h.' },
  gocgao: { n: 'Phở bò Gốc Gạo', q: 'Phở bò Gốc Gạo, 158 Ngọc Hà, Ba Đình', ll: [21.0386, 105.8279], img: ['pho'], d: 'Quán phở bò ở 158 Ngọc Hà, đi bộ khoảng 10 phút tới Lăng Bác.' },
  chaca: { n: 'Chả cá Thăng Long', q: 'Chả cá Thăng Long, 6B Đường Thành, Hoàn Kiếm', ll: [21.0322, 105.8471], img: ['chaca'], d: 'Quán chả cá ở 6B Đường Thành, được Michelin Guide 2026 xếp Bib Gourmand (ngon, giá hợp lý). Nhiều quán gần đó dùng tên giống, nhìn đúng số nhà.' },
};

const D = [
  { date: '2026-12-09', name: 'Thứ Tư 9/12', theme: 'Đến nơi, Dân tộc học, Hồ Gươm', items: [
    ['13h', 'Sân bay Nội Bài → chỗ ở', '~10k', 'Xe buýt 07 hoặc 90 về Cầu Giấy/Kim Mã, kiểm tra trên BusMap', '', HOME, 'move', 'noibai'],
    ['14h30', 'Bún chả Bà Thành (6 ngõ 12 Đào Tấn)', '~50k', 'Mở đến 15h. Gần đó có Bún chả Hương Thủy, 19E Kim Mã Thượng', '', 'bathanh', 'meal'],
    ['15h45', 'Bảo tàng Dân tộc học Việt Nam', '40k (SV 20k)', 'Mở đến 17h30. Khu nhà Rông ngoài trời chụp đẹp', 'Vẫn đi, xem phần nhà trưng bày trong nhà', 'dantoc'],
    ['18h30', 'Phở cuốn Hưng Bền (33 Ngũ Xã)', '~80k', 'Gọi phở cuốn + phở chiên phồng. Hoặc Phở cuốn Chinh Thắng, 7 Mạc Đĩnh Chi', '', 'nguxa', 'meal'],
    ['20h', 'Hồ Gươm, cầu Thê Húc, đền Ngọc Sơn', '~30k', 'Cầu Thê Húc lên đèn; dạo một vòng hồ', 'Múa rối nước Thăng Long (~100–150k), đặt vé trước', 'hoguom'],
  ]},
  { date: '2026-12-10', name: 'Thứ Năm 10/12', theme: 'Ninh Bình: Tràng An, Hang Múa', items: [
    ['5h30', 'Bánh mì mua mang theo', '~25k', 'Mua từ tối 9/12 hoặc ở ga/bến xe', '', HOME, 'meal'],
    ['6h', 'Ga Hà Nội → Ninh Bình', '100–150k', 'Đi tàu, hoặc xe khách từ bến Giáp Bát', 'Mưa to: đổi ngày (xem ghi chú)', 'ninhbinh', 'move', 'gahn'],
    ['8h30', 'Thuê xe máy: chị Trang (đối diện ga) hoặc Khánh Chi', '80–150k', 'Chị Trang 0976 499 223, 454 Ngô Gia Tự: xe số ~80k, xe ga ~120k. Khánh Chi 094 286 20 99, 80 Lương Văn Tụy: giao xe miễn phí tại ga. Gọi đặt trước từ tối 9/12; mang CCCD + bằng lái', 'Mặc áo mưa bộ; hỏi mượn áo mưa khi thuê', 'thuexe'],
    ['9h', 'Tràng An', '250k', 'Đi đò khoảng 2,5–3 giờ', 'Mưa nhỏ vẫn đi, đò có áo mưa', 'trangan'],
    ['12h30', 'Nhà hàng Thăng Long: cơm cháy, dê núi', '~150k', 'Thôn Chi Phong, gần bến Tràng An. Hotline 0975 155 458', '', 'comchay', 'meal'],
    ['15h', 'Hang Múa', '150k', 'Lên đỉnh lúc chiều muộn chụp đẹp nhất', 'Bỏ vì bậc đá trơn; thay bằng Cố đô Hoa Lư (~20k)', 'hangmua'],
    ['17h30', 'Ninh Bình → Hà Nội', '100–150k', '', '', HOME, 'move', 'ninhbinh'],
    ['20h', 'Phở Nhớ (27 Huỳnh Thúc Kháng)', '~60k', 'Mở đến 21h, đi Grab ~10 phút', '', 'phonho', 'meal'],
  ], note: 'Mưa to cả ngày 10/12: đổi chỗ với ngày 11/12 (phố cổ, cà phê đường tàu), đi Ninh Bình hôm 11/12.' },
  { date: '2026-12-11', name: 'Thứ Sáu 11/12', theme: 'Phố cổ, cà phê đường tàu', items: [
    ['8h30', 'Bánh cuốn Thanh Vân (14 Hàng Gà)', '~40k', 'Ngủ bù rồi ra phố cổ ăn sáng; quán đông buổi sáng', '', 'thanhvan', 'meal'],
    ['10h', 'Phố cổ, mua quà', 'Tùy', 'Ô mai Hàng Đường, bánh cốm Hàng Than, chợ Đồng Xuân', 'Chợ Đồng Xuân có mái', 'pholo'],
    ['12h', 'Bún thang Bà Đức (48 Cầu Gỗ) hoặc miến lươn Đông Thịnh (87 Hàng Điếu)', '~50k', 'Thích bún ốc thì đi trưa nay: Bún ốc Cô Béo, 2 Hòe Nhai (thường hết sau 13h)', '', 'hoankiem', 'meal'],
    ['18h30', 'Chả cá Thăng Long (6B Đường Thành)', '~100–150k', 'Michelin Bib Gourmand; nhìn đúng số 6B vì nhiều quán trùng tên', '', 'chaca', 'meal'],
    ['19h45', 'Cà phê đường tàu', '~50k', 'Hỏi quán giờ tàu chạy, thường có chuyến khoảng 19h–20h30. Ngồi đúng chỗ quán chỉ, lùi sát vào khi tàu tới. Có lúc chính quyền tạm dừng đón khách: nếu bị chặn thì sang ngõ 224 Lê Duẩn', 'Ngồi trong quán có mái', 'duongtau'],
  ], note: 'Chiều 11/12 để trống: nghỉ ngơi sau ngày Ninh Bình, hoặc đi Bảo tàng Lịch sử Quốc gia (~40k). Bảo tàng Lịch sử Quân sự đóng cửa thứ Sáu nên đã dời sang sáng 12/12.' },
  { date: '2026-12-12', name: 'Thứ Bảy 12/12', theme: 'Bảo tàng Quân sự, Triển lãm Quốc phòng', items: [
    ['6h45', 'Xôi Bà Sử (50 Đội Cấn)', '~30k', 'Mở từ 6h; gọi xôi chả hoặc xôi pate. Ăn sớm vì bảo tàng xa trung tâm', '', 'xoibasu', 'meal'],
    ['7h30', 'Bảo tàng Lịch sử Quân sự Việt Nam', '40–50k', 'Mở cửa 8h, đến sớm xếp hàng. Xem khoảng 2 giờ, ưu tiên khu máy bay, xe tăng ngoài trời', 'Vẫn đi, chủ yếu trong nhà', 'quansu'],
    ['10h15', 'Grab → khu Ngọc Lâm, gần sân bay Gia Lâm', '~120k bike / ~250k ô tô', 'Khoảng 20 km, 45–60 phút', 'Đặt Grab ô tô nếu mưa', 'caugiay', 'move', 'quansu'],
    ['11h15', 'Phở Khải (56 Ngọc Lâm), ăn no', '~50k', 'Gọi phở xào hoặc phở bò. Triển lãm cấm mang đồ ăn, nước; đi vệ sinh trước khi vào', '', 'caugiay', 'meal'],
    ['12h', 'Triển lãm Quốc phòng quốc tế (mở cửa 13h–17h)', 'Miễn phí', 'Có mặt 12h để xếp hàng qua cổng kiểm tra sớm. Cần đăng ký trước tại vietnamdefence.vdi.org.vn, mang CCCD. Không mang đồ ăn, nước; không mặc quần đùi, dép lê', 'Áo mưa mỏng, giày chống trơn, ưu tiên gian trong nhà; mưa to thì chiều nay đi Hoàng thành và Văn Miếu, sáng 13/12 viếng Lăng xong ra triển lãm (9h–15h)', 'gialam'],
    ['18h30', 'Bánh mì 25 (25 Hàng Cá) hoặc bún riêu cua 11 Hàng Bạc', '~50k', 'Bún riêu 11 Hàng Bạc mở đến khoảng 20h', '', 'hangca', 'meal'],
    ['19h30', 'Phố đi bộ Hồ Gươm, Nhà thờ Lớn, kem Tràng Tiền', '~50k', '', 'Tràng Tiền Plaza hoặc quán ăn phố cổ có mái', 'nhatho'],
  ]},
  { date: '2026-12-13', name: 'Chủ nhật 13/12', theme: 'Ba Đình, Hoàng thành, Văn Miếu', items: [
    ['6h45', 'Phở bò Gốc Gạo (158 Ngọc Hà)', '~50k', 'Đi bộ 10 phút tới Lăng. Hoặc bánh cuốn Đội Cấn (64C Đội Cấn), hết hàng sớm', '', 'gocgao', 'meal'],
    ['7h30', 'Lăng Bác', 'Miễn phí', 'Chủ nhật đông, đến sớm. Mặc lịch sự, đi bộ từ chỗ ở', 'Vẫn đi, mang áo mưa', 'lang'],
    ['9h30', 'Phủ Chủ tịch, Nhà sàn, Chùa Một Cột, Bảo tàng Hồ Chí Minh', '~25k/điểm', 'Cùng một cụm, đi bộ', 'Ưu tiên Bảo tàng Hồ Chí Minh (trong nhà)', 'motcot'],
    ['12h', 'Bún cá Văn (174 Quán Thánh) hoặc bún chả 34 Hàng Than', '~50k', 'Cách Hoàng thành khoảng 1 km, đi Grab bike vài phút', '', 'dbp', 'meal'],
    ['13h30', 'Hoàng thành Thăng Long', '100k', 'Chụp ở Đoan Môn', 'Bảo tàng Lịch sử Quốc gia, Tràng Tiền (~40k)', 'hoangthanh'],
    ['15h30', 'Văn Miếu – Quốc Tử Giám', '70k', 'Chụp Khuê Văn Các', 'Vẫn đi, nhiều mái che', 'vanmieu'],
    ['18h30', 'Bún đậu Cô Tuyến (ngõ 31 Hàng Khay) + cà phê trứng Giảng hoặc Đinh', '~100k', 'Bữa cuối ở Hà Nội; mua sẵn bánh mì cho sáng mai', '', 'giang', 'meal'],
    ['21h', 'Lễ hạ cờ, Quảng trường Ba Đình', 'Miễn phí', 'Không bắt buộc; về ngủ sớm vì 4h30 ra sân bay', 'Bỏ', 'badinh'],
  ]},
  { date: '2026-12-14', name: 'Thứ Hai 14/12', theme: 'Về TP.HCM', items: [
    ['4h30', 'Chỗ ở → sân bay Nội Bài', '~250k', 'Grab/Xanh SM, giờ này chưa có xe buýt', 'Đặt ô tô, đi sớm hơn 15 phút', 'noibai', 'move', HOME],
    ['5h30', 'Bánh mì mua từ tối 13/12', '~25k', 'Ăn ở sân bay; đồ ăn sân bay đắt gấp 2–3 lần', '', 'noibai', 'meal'],
  ]},
];

const BUDGET = [['Ăn uống, 3 bữa × 5 ngày', '1–1,2 tr', 1100], ['Ngày đi Ninh Bình', '700–800k', 750], ['Vé tham quan Hà Nội', '300–400k', 350], ['Đi lại trong Hà Nội', '~300k', 300], ['Xe ra sân bay 14/12', '~250k', 250]];
