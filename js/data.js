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
  kimma: { n: 'Khu ăn uống Kim Mã – Liễu Giai', q: 'Bún chả Kim Mã, Ba Đình, Hà Nội', ll: [21.0322, 105.8186], img: ['buncha', 'comBinhDan'], d: 'Quanh ngã tư Kim Mã – Liễu Giai có nhiều quán bún chả, phở, cơm bình dân giá mềm, phục vụ dân văn phòng.' },
  nguxa: { n: 'Phở cuốn Ngũ Xã', q: 'Phở cuốn Ngũ Xã, Trúc Bạch, Hà Nội', ll: [21.0457, 105.8412], img: ['pho'], d: 'Làng Ngũ Xã bên hồ Trúc Bạch là nơi sinh ra phở cuốn, phở chiên phồng. Cả dãy phố toàn quán phở cuốn.' },
  hoguom: { n: 'Hồ Gươm, cầu Thê Húc, đền Ngọc Sơn', q: 'Cầu Thê Húc, Hoàn Kiếm, Hà Nội', ll: [21.0306, 105.8527], img: ['hoguom', 'pholo'], d: 'Trái tim Hà Nội: Tháp Rùa giữa hồ, cầu Thê Húc đỏ dẫn vào đền Ngọc Sơn. Buổi tối dạo một vòng hồ khoảng 40 phút.' },
  lang: { n: 'Lăng Chủ tịch Hồ Chí Minh', q: 'Lăng Chủ tịch Hồ Chí Minh, Hà Nội', ll: [21.0368, 105.8347], img: ['lang'], d: 'Mở sáng thứ Ba, Tư, Năm, Bảy, Chủ nhật (khoảng 7h30–10h30 mùa đông). Đóng thứ Hai và thứ Sáu. Ăn mặc kín đáo, không mang máy ảnh vào trong.' },
  motcot: { n: 'Phủ Chủ tịch, Nhà sàn, Chùa Một Cột', q: 'Chùa Một Cột, Ba Đình, Hà Nội', ll: [21.0359, 105.8336], img: ['motcot', 'phuct', 'btHCM'], d: 'Cụm di tích liền kề Lăng: Phủ Chủ tịch vàng kiểu Pháp, Nhà sàn Bác Hồ bên ao cá, Chùa Một Cột hình bông sen và Bảo tàng Hồ Chí Minh.' },
  dbp: { n: 'Bún chả Điện Biên Phủ – Hoàng Diệu', q: 'Bún chả Điện Biên Phủ, Ba Đình, Hà Nội', ll: [21.0333, 105.8397], img: ['buncha'], d: 'Khu phố cây xanh quanh Cột cờ Hà Nội, nhiều quán bún chả, bún đậu cho bữa trưa nhanh trước khi vào Hoàng thành.' },
  hoangthanh: { n: 'Hoàng thành Thăng Long', q: 'Hoàng thành Thăng Long, 19C Hoàng Diệu, Hà Nội', ll: [21.0353, 105.8403], img: ['hoangthanh'], d: 'Di sản thế giới UNESCO, trung tâm quyền lực suốt 13 thế kỷ. Đoan Môn, điện Kính Thiên, Hậu Lâu và khu khảo cổ 18 Hoàng Diệu.' },
  vanmieu: { n: 'Văn Miếu – Quốc Tử Giám', q: 'Văn Miếu Quốc Tử Giám, Hà Nội', ll: [21.0284, 105.8355], img: ['vanmieu'], d: 'Trường đại học đầu tiên của Việt Nam (1076). Khuê Văn Các là biểu tượng Thủ đô, 82 bia tiến sĩ là di sản tư liệu thế giới.' },
  giang: { n: 'Bún đậu + Cà phê Giảng', q: 'Cafe Giảng, 39 Nguyễn Hữu Huân, Hà Nội', ll: [21.0336, 105.8546], img: ['caphetrung', 'bundau'], d: 'Cà phê Giảng là nơi “khai sinh” cà phê trứng từ 1946. Bún đậu mắm tôm ăn ở các ngõ phố cổ gần đó.' },
  badinh: { n: 'Quảng trường Ba Đình', q: 'Quảng trường Ba Đình, Hà Nội', ll: [21.0367, 105.8358], img: ['badinh'], d: 'Nơi đọc Tuyên ngôn Độc lập 2/9/1945. Lễ hạ cờ diễn ra lúc 21h hằng ngày, đội tiêu binh duyệt bước rất trang nghiêm.' },
  gahn: { n: 'Ga Hà Nội', q: 'Ga Hà Nội, 120 Lê Duẩn', ll: [21.0245, 105.8412], img: ['gahn'], d: 'Ga chính của đường sắt Bắc – Nam. Tàu đi Ninh Bình mất khoảng 2–2,5 giờ. Có thể đi xe khách từ bến Giáp Bát.' },
  ninhbinh: { n: 'Ga / thành phố Ninh Bình', q: 'Ga Ninh Bình', ll: [20.2563, 105.9750], img: ['trangan'], d: 'Quanh ga có nhiều chỗ thuê xe máy (~150k/ngày) và xe đạp. Tràng An cách khoảng 7 km, Hang Múa khoảng 6 km.' },
  trangan: { n: 'Tràng An', q: 'Bến thuyền Tràng An, Ninh Bình', ll: [20.2537, 105.9130], img: ['trangan', 'hoalu'], d: 'Di sản kép UNESCO: đò nan len qua các hang xuyên núi đá vôi, đền, phủ giữa núi. Tuyến đò khoảng 2,5–3 giờ.' },
  comchay: { n: 'Cơm cháy, dê núi Ninh Bình', q: 'Nhà hàng dê núi Tràng An Ninh Bình', ll: [20.2585, 105.9210], img: ['comchay'], d: 'Đặc sản Ninh Bình: cơm cháy giòn rưới nước sốt, thịt dê núi tái chanh, nướng hoặc hấp.' },
  hangmua: { n: 'Hang Múa', q: 'Hang Múa, Ninh Bình', ll: [20.2297, 105.9358], img: ['hangmua'], d: 'Leo khoảng 500 bậc đá lên đỉnh Ngọa Long, nhìn trọn cánh đồng Tam Cốc và sông Ngô Đồng. Chiều muộn ánh sáng đẹp nhất.' },
  dantoc: { n: 'Bảo tàng Dân tộc học Việt Nam', q: 'Bảo tàng Dân tộc học Việt Nam, Nguyễn Văn Huyên', ll: [21.0405, 105.7987], img: ['dantoc'], d: 'Giới thiệu 54 dân tộc. Vườn kiến trúc ngoài trời có nhà Rông Ba Na, nhà dài Ê Đê, nhà mồ Gia Rai. Đóng thứ Hai.' },
  caugiay: { n: 'Quán cơm, bún gần Bảo tàng Quân sự', q: 'Quán cơm gần Bảo tàng Lịch sử Quân sự Việt Nam, Đại lộ Thăng Long', ll: [21.0098, 105.7585], img: ['comBinhDan'], d: 'Quán cơm văn phòng, bún, phở quanh khu Mễ Trì – Đại lộ Thăng Long. Ăn no trước khi đi triển lãm (không mang đồ ăn vào).' },
  gialam: { n: 'Triển lãm Quốc phòng quốc tế 2026', q: 'Sân bay Gia Lâm, Long Biên, Hà Nội', ll: [21.0409, 105.8859], img: ['gialam'], d: 'Tổ chức tại sân bay Gia Lâm. Người dân vào thứ Bảy 12/12 (13h–17h) và Chủ nhật 13/12 (9h–15h). Đăng ký trước, mang CCCD.' },
  hangca: { n: 'Bánh mì Hàng Cá, bún riêu phố cổ', q: 'Bánh mì Hàng Cá, Hoàn Kiếm', ll: [21.0362, 105.8494], img: ['banhmi', 'bunrieu'], d: 'Bánh mì pate chả nóng giòn kiểu Hà Nội. Bún riêu cua có nhiều ở Hàng Bạc, Hàng Bè.' },
  nhatho: { n: 'Phố đi bộ, Nhà thờ Lớn, kem Tràng Tiền', q: 'Nhà thờ Lớn Hà Nội', ll: [21.0287, 105.8490], img: ['nhatho', 'hoguom'], d: 'Phố đi bộ quanh Hồ Gươm mở tối thứ Sáu đến Chủ nhật. Nhà thờ Lớn kiểu Gothic (1886), kem Tràng Tiền ăn cả mùa đông.' },
  quansu: { n: 'Bảo tàng Lịch sử Quân sự Việt Nam', q: 'Bảo tàng Lịch sử Quân sự Việt Nam, Đại lộ Thăng Long', ll: [21.0064, 105.7521], img: ['quansu'], d: 'Bảo tàng mới trên Đại lộ Thăng Long, trưng bày máy bay, xe tăng, hiện vật các cuộc kháng chiến. Mở 8h–11h30, 13h–16h30; đóng thứ Hai, thứ Sáu.' },
  pholo: { n: 'Phố cổ, mua quà', q: 'Phố Hàng Đường, Hoàn Kiếm', ll: [21.0362, 105.8509], img: ['pholo'], d: '36 phố phường: Hàng Đường bán ô mai, Hàng Than có bánh cốm, chợ Đồng Xuân đầu phố. Mặc cả nhẹ nhàng.' },
  duongtau: { n: 'Cà phê đường tàu', q: 'Phố cà phê đường tàu Phùng Hưng, Hà Nội', ll: [21.0318, 105.8448], img: ['duongtau'], d: 'Dãy quán cà phê sát đường ray đoạn Phùng Hưng – Trần Phú. Ngồi uống cà phê, tàu chạy qua cách vài gang tay. Hỏi quán giờ tàu chạy.' },
  mydinh: { n: 'Bến xe Mỹ Đình', q: 'Bến xe Mỹ Đình, 20 Phạm Hùng', ll: [21.0283, 105.7779], img: ['mydinh'], d: 'Bến xe lớn phía tây Hà Nội, có xe khách và limousine đi Hòa Bình liên tục từ sáng sớm.' },
  thacbo: { n: 'Hồ Hòa Bình: Động Thác Bờ, đền Chúa Thác Bờ', q: 'Cảng Thung Nai, Cao Phong, Hòa Bình', ll: [20.7420, 105.2580], img: ['thacbo'], d: 'Đi thuyền từ cảng Thung Nai trên lòng hồ thủy điện Hòa Bình, giữa núi đá vôi xanh thẫm, ghé động Thác Bờ và đền Chúa Thác Bờ.' },
  cahoabinh: { n: 'Cá sông Đà, cơm lam, gà đồi', q: 'Nhà hàng cảng Thung Nai, Hòa Bình', ll: [20.7445, 105.2610], img: ['thacbo'], d: 'Bữa trưa ven hồ: cá sông Đà nướng hoặc chiên, cơm lam ống tre, gà đồi luộc, rau rừng.' },
  hoabinh: { n: 'Thủy điện Hòa Bình, tượng đài Bác Hồ', q: 'Tượng đài Bác Hồ, đồi Ông Tượng, Hòa Bình', ll: [20.8083, 105.3269], img: ['hoabinh', 'thacbo'], d: 'Đập thủy điện trên sông Đà, xây 1979–1994. Tượng đài Bác Hồ trên đồi Ông Tượng nhìn xuống đập và thành phố Hòa Bình.' },
  chaca: { n: 'Bún ốc, chả cá phố cổ', q: 'Chả cá Lã Vọng, Hoàn Kiếm', ll: [21.0345, 105.8478], img: ['chaca'], d: 'Chả cá Lã Vọng: cá lăng nướng nghệ, xào thì là ngay trên bàn. Bún ốc nguội, ốc nóng có nhiều ở ngõ Hàng Chai, Hòe Nhai.' },
};

const D = [
  { date: '2026-12-09', name: 'Thứ Tư 9/12', theme: 'Đến nơi, Dân tộc học, Hồ Gươm', items: [
    ['13h', 'Sân bay Nội Bài → chỗ ở', '~10k', 'Xe buýt 07 hoặc 90 về Cầu Giấy/Kim Mã, kiểm tra trên BusMap', '', HOME, 'move', 'noibai'],
    ['14h30', 'Bún chả hoặc cơm bình dân khu Kim Mã – Liễu Giai', '~50k', 'Ăn rồi về nhận phòng', '', 'kimma', 'meal'],
    ['15h45', 'Bảo tàng Dân tộc học Việt Nam', '40k (SV 20k)', 'Mở đến 17h30. Khu nhà Rông ngoài trời chụp đẹp', 'Vẫn đi, xem phần nhà trưng bày trong nhà', 'dantoc'],
    ['18h30', 'Phở cuốn Ngũ Xã', '~80k', 'Ven hồ Trúc Bạch', '', 'nguxa', 'meal'],
    ['20h', 'Hồ Gươm, cầu Thê Húc, đền Ngọc Sơn', '~30k', 'Cầu Thê Húc lên đèn; dạo một vòng hồ', 'Múa rối nước Thăng Long (~100–150k), đặt vé trước', 'hoguom'],
  ]},
  { date: '2026-12-10', name: 'Thứ Năm 10/12', theme: 'Ninh Bình: Tràng An, Hang Múa', items: [
    ['5h30', 'Bánh mì mua mang theo', '~25k', 'Mua từ tối 9/12 hoặc ở ga/bến xe', '', HOME, 'meal'],
    ['6h', 'Ga Hà Nội → Ninh Bình', '100–150k', 'Đi tàu, hoặc xe khách từ bến Giáp Bát', 'Mưa to: đổi ngày (xem ghi chú)', 'ninhbinh', 'move', 'gahn'],
    ['8h30', 'Thuê xe máy', '~150k', 'Xe đạp 50–100k nếu không chạy xe máy', 'Mặc áo mưa bộ', 'ninhbinh'],
    ['9h', 'Tràng An', '250k', 'Đi đò khoảng 2,5–3 giờ', 'Mưa nhỏ vẫn đi, đò có áo mưa', 'trangan'],
    ['12h30', 'Cơm cháy, dê núi', '~150k', 'Đặc sản Ninh Bình', '', 'comchay', 'meal'],
    ['15h', 'Hang Múa', '150k', 'Lên đỉnh lúc chiều muộn chụp đẹp nhất', 'Bỏ vì bậc đá trơn; thay bằng Cố đô Hoa Lư (~20k)', 'hangmua'],
    ['17h30', 'Ninh Bình → Hà Nội', '100–150k', '', '', HOME, 'move', 'ninhbinh'],
    ['20h', 'Phở bò gần chỗ ở', '~50k', 'Ăn nhẹ sau ngày dài', '', 'kimma', 'meal'],
  ], note: 'Mưa to cả ngày 10/12: ở lại Hà Nội, sáng đi Bảo tàng Lịch sử Quốc gia, chiều đi phố cổ và cà phê đường tàu (lịch tối 11/12); Ninh Bình dời sang 11/12 thay cho Hòa Bình.' },
  { date: '2026-12-11', name: 'Thứ Sáu 11/12', theme: 'Hòa Bình, cà phê đường tàu, phố cổ', items: [
    ['6h', 'Bánh cuốn nóng gần chỗ ở', '~40k', 'Ăn sớm trước khi ra bến xe', '', 'kimma', 'meal'],
    ['6h30', 'Chỗ ở → Bến xe Mỹ Đình', '~40k', 'Grab bike khoảng 15–20 phút', '', 'mydinh', 'move', HOME],
    ['7h', 'Bến xe Mỹ Đình → Hòa Bình', '~80–120k', 'Xe khách hoặc limousine, khoảng 1,5–2 giờ theo cao tốc Hòa Lạc – Hòa Bình', 'Mưa to: bỏ Hòa Bình, ở lại Hà Nội', 'hoabinh', 'move', 'mydinh'],
    ['9h30', 'Đi thuyền hồ Hòa Bình: Động Thác Bờ, đền Chúa Thác Bờ', '~200–300k', 'Thuê xe máy ở TP Hòa Bình (~150k) ra cảng Thung Nai; đi thuyền ghép, cả tuyến khoảng 3 giờ. Gọi trước cho cảng vì ngày thường mùa đông ít thuyền', 'Mưa nhỏ vẫn đi, thuyền có mái; mưa to thì chỉ đi thủy điện và tượng đài', 'thacbo'],
    ['12h30', 'Cá sông Đà, cơm lam, gà đồi', '~150k', 'Quán ven hồ gần cảng', '', 'cahoabinh', 'meal'],
    ['14h30', 'Thủy điện Hòa Bình, tượng đài Bác Hồ', 'Miễn phí', 'Lên đồi Ông Tượng nhìn toàn cảnh đập và thành phố', 'Ngắm từ xe, không leo bậc khi trơn', 'hoabinh'],
    ['16h', 'Hòa Bình → Hà Nội', '~80–120k', 'Trả xe máy, bắt xe khách về Mỹ Đình rồi Grab về chỗ ở', '', HOME, 'move', 'hoabinh'],
    ['18h30', 'Bún ốc hoặc chả cá phố cổ', '~60–100k', '', '', 'chaca', 'meal'],
    ['19h45', 'Cà phê đường tàu', '~50k', 'Hỏi quán giờ tàu chạy, thường có chuyến khoảng 19h–20h30. Ngồi đúng chỗ quán chỉ, lùi sát vào khi tàu tới. Có lúc chính quyền tạm dừng đón khách: nếu bị chặn thì sang ngõ 224 Lê Duẩn', 'Ngồi trong quán có mái', 'duongtau'],
    ['21h', 'Phố cổ, mua quà', 'Tùy', 'Ô mai Hàng Đường, bánh cốm Hàng Than; nhiều cửa hàng mở đến 22h', '', 'pholo'],
  ]},
  { date: '2026-12-12', name: 'Thứ Bảy 12/12', theme: 'Bảo tàng Quân sự, Triển lãm Quốc phòng', items: [
    ['7h', 'Xôi hoặc bánh mì gần chỗ ở', '~30k', 'Ăn sớm vì bảo tàng xa trung tâm', '', 'kimma', 'meal'],
    ['8h', 'Bảo tàng Lịch sử Quân sự Việt Nam', '40–50k', 'Đại lộ Thăng Long. Mở 8h–11h30, 13h–16h30', 'Vẫn đi, chủ yếu trong nhà', 'quansu'],
    ['11h15', 'Cơm hoặc bún gần bảo tàng, ăn no', '~50k', 'Triển lãm cấm mang đồ ăn, nước', '', 'caugiay', 'meal'],
    ['12h', 'Grab → sân bay Gia Lâm', '~120k bike / ~250k ô tô', 'Khoảng 20 km, 45–60 phút; đi sớm vì đông', 'Đặt Grab ô tô nếu mưa', 'gialam', 'move', 'caugiay'],
    ['13h–17h', 'Triển lãm Quốc phòng quốc tế', 'Miễn phí', 'Cần đăng ký trước tại vietnamdefence.vdi.org.vn, mang CCCD. Không mang đồ ăn, nước; không mặc quần đùi, dép lê', 'Áo mưa mỏng, giày chống trơn, ưu tiên gian trong nhà; mưa to thì chiều nay đi Hoàng thành và Văn Miếu, sáng 13/12 viếng Lăng xong ra triển lãm (9h–15h)', 'gialam'],
    ['18h30', 'Bánh mì Hàng Cá hoặc bún riêu phố cổ', '~50k', '', '', 'hangca', 'meal'],
    ['19h30', 'Phố đi bộ Hồ Gươm, Nhà thờ Lớn, kem Tràng Tiền', '~50k', '', 'Tràng Tiền Plaza hoặc quán ăn phố cổ có mái', 'nhatho'],
  ]},
  { date: '2026-12-13', name: 'Chủ nhật 13/12', theme: 'Ba Đình, Hoàng thành, Văn Miếu', items: [
    ['6h45', 'Phở bò hoặc bánh cuốn gần chỗ ở', '~40k', 'Ăn sớm để kịp xếp hàng vào Lăng', '', 'kimma', 'meal'],
    ['7h30', 'Lăng Bác', 'Miễn phí', 'Chủ nhật đông, đến sớm. Mặc lịch sự, đi bộ từ chỗ ở', 'Vẫn đi, mang áo mưa', 'lang'],
    ['9h30', 'Phủ Chủ tịch, Nhà sàn, Chùa Một Cột, Bảo tàng Hồ Chí Minh', '~25k/điểm', 'Cùng một cụm, đi bộ', 'Ưu tiên Bảo tàng Hồ Chí Minh (trong nhà)', 'motcot'],
    ['12h', 'Bún chả khu Điện Biên Phủ – Hoàng Diệu', '~50k', 'Gần Hoàng thành', '', 'dbp', 'meal'],
    ['13h30', 'Hoàng thành Thăng Long', '100k', 'Chụp ở Đoan Môn', 'Bảo tàng Lịch sử Quốc gia, Tràng Tiền (~40k)', 'hoangthanh'],
    ['15h30', 'Văn Miếu – Quốc Tử Giám', '70k', 'Chụp Khuê Văn Các', 'Vẫn đi, nhiều mái che', 'vanmieu'],
    ['18h30', 'Bún đậu mắm tôm + cà phê trứng (Giảng hoặc Đinh)', '~100k', 'Bữa cuối ở Hà Nội; mua sẵn bánh mì cho sáng mai', '', 'giang', 'meal'],
    ['21h', 'Lễ hạ cờ, Quảng trường Ba Đình', 'Miễn phí', 'Không bắt buộc; về ngủ sớm vì 4h30 ra sân bay', 'Bỏ', 'badinh'],
  ]},
  { date: '2026-12-14', name: 'Thứ Hai 14/12', theme: 'Về TP.HCM', items: [
    ['4h30', 'Chỗ ở → sân bay Nội Bài', '~250k', 'Grab/Xanh SM, giờ này chưa có xe buýt', 'Đặt ô tô, đi sớm hơn 15 phút', 'noibai', 'move', HOME],
    ['5h30', 'Bánh mì mua từ tối 13/12', '~25k', 'Ăn ở sân bay; đồ ăn sân bay đắt gấp 2–3 lần', '', 'noibai', 'meal'],
  ]},
];

const BUDGET = [['Ăn uống, 3 bữa × 5 ngày', '1–1,2 tr', 1100], ['Ngày đi Ninh Bình', '700–800k', 750], ['Ngày đi Hòa Bình', '600–800k', 700], ['Vé tham quan Hà Nội', '~300k', 300], ['Đi lại trong Hà Nội', '~350k', 350], ['Xe ra sân bay 14/12', '~250k', 250]];
