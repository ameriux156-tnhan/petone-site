/* =========================================================
   PETONE - DỮ LIỆU TRUNG TÂM (ĐÃ CHUẨN HÓA TÊN FILE ẢNH)
   ========================================================= */

const PETONE_DATA = {
  // 1. DANH SÁCH SẢN PHẨM (sp-01 -> sp-27)
  products: [
    {
      id: "sp-1",
      name: "Pate cá ngừ mềm mịn cho mèo",
      category: "Thức ăn",
      petType: "Mèo",
      price: 42000,
      oldPrice: null,
      rating: 4.8,
      reviews: 214,
      badge: "BÁN CHẠY",
      stockNote: "Sắp hết · còn 6",
      variants: ["70g", "140g"],
      image: "images/sp-01-pate-ca-ngu-meo.jpg",
      desc: "Pate cá ngừ mềm mịn cho mèo được tuyển chọn với nguyên liệu thân thiện, thông tin quy cách rõ ràng và thiết kế phù hợp cho nhu cầu sử dụng hằng ngày."
    },
    {
      id: "sp-2",
      name: "Bát ăn gốm sứ chống gù",
      category: "Phụ kiện",
      petType: "Chó & Mèo",
      price: 195000,
      oldPrice: 225000,
      rating: 4.7,
      reviews: 32,
      badge: "-13%",
      stockNote: "Sắp hết · còn 7",
      variants: ["Trắng kem", "Xanh pastel"],
      image: "images/sp-02-bat-an-gom-su-chong-gu.jpg",
      desc: "Thiết kế chân đế nâng góc 15 độ giúp bảo vệ đốt sống cổ, chất liệu gốm sứ tráng men dễ vệ sinh và hạn chế đen cằm ở mèo."
    },
    {
      id: "sp-3",
      name: "Dây dắt kèm yếm thoáng khí",
      category: "Phụ kiện",
      petType: "Chó",
      price: 165000,
      oldPrice: null,
      rating: 4.9,
      reviews: 51,
      badge: "MỚI",
      stockNote: "Còn hàng",
      variants: ["S", "M", "L"],
      image: "images/sp-03-day-dat-yem-thoang-khi.jpg",
      desc: "Chất liệu lưới 3D thoáng khí, ôm sát êm ái không gây siết cổ, có dải phản quang an toàn khi dắt bé đi dạo buổi tối."
    },
    {
      id: "sp-4",
      name: "Sữa tắm yến mạch dịu nhẹ",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 219000,
      oldPrice: null,
      rating: 4.8,
      reviews: 188,
      badge: "DỊU NHẸ",
      stockNote: "Còn hàng",
      variants: ["300ml", "600ml"],
      image: "images/sp-04-sua-tam-yen-mach.jpg",
      desc: "Chiết xuất yến mạch và nha đam tự nhiên giúp làm sạch nhẹ nhàng, dưỡng ẩm da nhạy cảm và lưu hương thơm mát dịu."
    },
    {
      id: "sp-5",
      name: "CIAO Hairball Control vị cá ngừ",
      category: "Bánh thưởng",
      petType: "Mèo",
      price: 78000,
      oldPrice: null,
      rating: 4.9,
      reviews: 141,
      badge: "NHẬP KHẨU",
      stockNote: "Còn hàng",
      variants: ["4 thanh", "12 thanh"],
      image: "images/sp-05-ciao-hairball-ca-ngu.jpg",
      desc: "Súp thưởng thơm ngon hỗ trợ giảm búi lông và bổ sung nước cho mèo cưng."
    },
    {
      id: "sp-6",
      name: "MKB hạt dinh dưỡng cho chó trưởng thành",
      category: "Thức ăn",
      petType: "Chó",
      price: 289000,
      oldPrice: 329000,
      rating: 4.9,
      reviews: 129,
      badge: "-12%",
      stockNote: "Còn hàng",
      variants: ["1.5kg", "3kg"],
      image: "images/sp-06-hat-cho-truong-thanh.jpg",
      desc: "Công thức cân bằng đạm và omega giúp chó trưởng thành giữ vóc dáng săn chắc, lông bóng mượt."
    },
    {
      id: "sp-7",
      name: "Lược chải lông nút bấm",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 149000,
      oldPrice: 169000,
      rating: 4.8,
      reviews: 115,
      badge: "-12%",
      stockNote: "Còn hàng",
      variants: ["Xanh", "Xám"],
      image: "images/sp-07-luoc-chai-nut-bam.jpg",
      desc: "Răng lược bọc đầu tròn êm ái, nút bấm đẩy lông rụng chỉ với một chạm tiện lợi."
    },
    {
      id: "sp-8",
      name: "Bánh thưởng gà sấy giòn",
      category: "Bánh thưởng",
      petType: "Chó & Mèo",
      price: 95000,
      oldPrice: null,
      rating: 4.8,
      reviews: 102,
      badge: "YÊU THÍCH",
      stockNote: "Sắp hết · còn 8",
      variants: ["80g", "150g"],
      image: "images/sp-08-banh-thuong-ga-say.jpg",
      desc: "100% ức gà sấy lạnh giữ trọn hương vị tự nhiên, thích hợp làm phần thưởng huấn luyện."
    },
    {
      id: "sp-9",
      name: "PAW bóng dây thừng kéo co",
      category: "Đồ chơi",
      petType: "Chó",
      price: 129000,
      oldPrice: null,
      rating: 4.8,
      reviews: 84,
      badge: "BÁN CHẠY",
      stockNote: "Còn hàng",
      variants: ["Đỏ", "Xanh"],
      image: "images/sp-09-bong-day-thung-keo-co.jpg",
      desc: "Chất liệu bền chắc hỗ trợ làm sạch răng và giải tỏa năng lượng cho bé mỗi ngày."
    },

    // --- TRANG 2 (9 SẢN PHẨM) ---
    {
      id: "sp-10",
      name: "Cát vệ sinh đậu nành dịu nhẹ",
      category: "Vệ sinh",
      petType: "Mèo",
      price: 169000,
      oldPrice: 190000,
      rating: 4.9,
      reviews: 168,
      badge: "-11%",
      stockNote: "Còn hàng",
      variants: ["6L", "12L"],
      image: "images/sp-10-cat-ve-sinh-dau-nanh.jpg",
      desc: "Vón cục nhanh, ít bụi, khử mùi tốt và an toàn khi xả bồn cầu."
    },
    {
      id: "sp-11",
      name: "Pate cá hồi & bí đỏ dưỡng lông",
      category: "Thức ăn",
      petType: "Mèo",
      price: 46000,
      oldPrice: null,
      rating: 4.8,
      reviews: 97,
      badge: "MỚI",
      stockNote: "Còn hàng",
      variants: ["70g", "140g"],
      image: "images/sp-11-pate-ca-hoi-bi-do.jpg",
      desc: "Bổ sung Omega-3 từ cá hồi và chất xơ tự nhiên từ bí đỏ giúp tiêu hóa khỏe."
    },
    {
      id: "sp-12",
      name: "Bát đôi gốm sứ kèm đế gỗ",
      category: "Phụ kiện",
      petType: "Chó & Mèo",
      price: 235000,
      oldPrice: null,
      rating: 4.7,
      reviews: 44,
      badge: "TIỆN LỢI",
      stockNote: "Còn hàng",
      variants: ["Kem", "Xanh nhạt"],
      image: "images/sp-12-bat-doi-gom-su-de-go.jpg",
      desc: "Gồm 1 ngăn thức ăn và 1 ngăn nước uống tách rời dễ vệ sinh."
    },
    {
      id: "sp-13",
      name: "Dây dắt tự cuốn phản quang 5m",
      category: "Phụ kiện",
      petType: "Chó",
      price: 210000,
      oldPrice: 245000,
      rating: 4.8,
      reviews: 63,
      badge: "-14%",
      stockNote: "Còn hàng",
      variants: ["3m", "5m"],
      image: "images/sp-13-day-dat-tu-cuon-5m.jpg",
      desc: "Nút khoá dây mượt mà một tay, tay cầm chống trượt khi đi dạo công viên."
    },
    {
      id: "sp-14",
      name: "Xịt khử mùi & dưỡng lông hoa cúc",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 155000,
      oldPrice: null,
      rating: 4.7,
      reviews: 79,
      badge: "DỊU NHẸ",
      stockNote: "Còn hàng",
      variants: ["250ml"],
      image: "images/sp-14-xit-khu-mui-hoa-cuc.jpg",
      desc: "Làm thơm dịu tức thì giữa các lần tắm, không chứa cồn gây khô da."
    },
    {
      id: "sp-15",
      name: "CIAO vị gà & sò điệp gói tiết kiệm",
      category: "Bánh thưởng",
      petType: "Mèo",
      price: 185000,
      oldPrice: 210000,
      rating: 4.9,
      reviews: 152,
      badge: "-12%",
      stockNote: "Còn hàng",
      variants: ["12 thanh", "20 thanh"],
      image: "images/sp-15-ciao-ga-so-diep.jpg",
      desc: "Hương vị đậm đà kích thích vị giác cho mèo kén ăn."
    },
    {
      id: "sp-16",
      name: "MKB hạt dinh dưỡng cho chó con",
      category: "Thức ăn",
      petType: "Chó",
      price: 299000,
      oldPrice: null,
      rating: 4.9,
      reviews: 112,
      badge: "BÁN CHẠY",
      stockNote: "Còn hàng",
      variants: ["1.5kg", "3kg"],
      image: "images/sp-16-hat-cho-con.jpg",
      desc: "Hạt nhỏ dễ nhai, giàu DHA và canxi hỗ trợ phát triển xương răng."
    },
    {
      id: "sp-17",
      name: "Găng tay vuốt ve gom lông rụng",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 89000,
      oldPrice: null,
      rating: 4.6,
      reviews: 68,
      badge: "TIẾT KIỆM",
      stockNote: "Còn hàng",
      variants: ["Tay phải", "Cả đôi"],
      image: "images/sp-17-gang-tay-gom-long.jpg",
      desc: "Đầu gai silicon mềm như bàn tay vuốt ve, gom sạch lông rụng nhẹ nhàng."
    },
    {
      id: "sp-18",
      name: "Thịt vịt sấy mềm huấn luyện",
      category: "Bánh thưởng",
      petType: "Chó",
      price: 105000,
      oldPrice: null,
      rating: 4.8,
      reviews: 89,
      badge: "YÊU THÍCH",
      stockNote: "Sắp hết · còn 5",
      variants: ["100g", "200g"],
      image: "images/sp-18-thit-vit-say-mem.jpg",
      desc: "Miếng nhỏ mềm dễ nhai, phù hợp cho cả chó con và chó lớn tuổi."
    },

    // --- TRANG 3 (6 SẢN PHẨM CÒN HÀNG + 3 SẢN PHẨM HẾT HÀNG Ở CUỐI) ---
    {
      id: "sp-19",
      name: "Dây thừng bông 2 nút làm sạch răng",
      category: "Đồ chơi",
      petType: "Chó",
      price: 98000,
      oldPrice: null,
      rating: 4.7,
      reviews: 57,
      badge: "MỚI",
      stockNote: "Còn hàng",
      variants: ["Size M", "Size L"],
      image: "images/sp-19-day-thung-bong-2-nut.jpg",
      desc: "Sợi cotton bện chắc giúp mát-xa nướu và giảm mảng bám khi bé gặm."
    },
    {
      id: "sp-20",
      name: "Khăn ướt vệ sinh tai mắt dịu nhẹ",
      category: "Vệ sinh",
      petType: "Chó & Mèo",
      price: 65000,
      oldPrice: null,
      rating: 4.8,
      reviews: 134,
      badge: "BÁN CHẠY",
      stockNote: "Còn hàng",
      variants: ["80 tờ"],
      image: "images/sp-20-khan-uot-tai-mat.jpg",
      desc: "Không mùi, không paraben, tiện lau vết ố nước mắt và bàn chân sau khi dạo chơi."
    },
    {
      id: "sp-21",
      name: "Bát ăn chậm chống sặc cho chó",
      category: "Phụ kiện",
      petType: "Chó",
      price: 159000,
      oldPrice: 185000,
      rating: 4.8,
      reviews: 71,
      badge: "-14%",
      stockNote: "Còn hàng",
      variants: ["Kem", "Xanh"],
      image: "images/sp-21-bat-an-cham-chong-sac.jpg",
      desc: "Rãnh nổi khoa học giúp bé ăn chậm lại, hạn chế đầy hơi và nôn trớ."
    },
    {
      id: "sp-22",
      name: "Yếm lưới thoáng khí cho mèo đi dạo",
      category: "Phụ kiện",
      petType: "Mèo",
      price: 145000,
      oldPrice: null,
      rating: 4.7,
      reviews: 49,
      badge: "MỚI",
      stockNote: "Sắp hết · còn 4",
      variants: ["XS", "S"],
      image: "images/sp-22-yem-luoi-cho-meo.jpg",
      desc: "Thiết kế chống tuột ôm gọn phần ngực, nhẹ tênh không làm mèo khó chịu."
    },
    {
      id: "sp-23",
      name: "Dầu tắm dưỡng ẩm da nhạy cảm",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 239000,
      oldPrice: null,
      rating: 4.9,
      reviews: 92,
      badge: "DỊU NHẸ",
      stockNote: "Còn hàng",
      variants: ["300ml"],
      image: "images/sp-23-dau-tam-da-nhay-cam.jpg",
      desc: "Cân bằng độ pH tự nhiên cho da thú cưng, giảm ngứa và bong tróc."
    },
    {
      id: "sp-24",
      name: "Lược gỡ rối 2 mặt chuyên dụng",
      category: "Chăm sóc",
      petType: "Chó & Mèo",
      price: 162000,
      oldPrice: null,
      rating: 4.8,
      reviews: 64,
      badge: "CHUYÊN DỤNG",
      stockNote: "Còn hàng",
      variants: ["Tiêu chuẩn"],
      image: "images/sp-24-luoc-go-roi-2-mat.jpg",
      desc: "Lưỡi thép bo tròn an toàn, gỡ nhanh các búi lông xơ ở giống lông dài."
    },

    // --- 3 SẢN PHẨM HẾT HÀNG ĐẶT Ở CUỐI TRANG 3 ---
    {
      id: "sp-25",
      name: "Bánh thưởng phô mai sấy thăng hoa",
      category: "Bánh thưởng",
      petType: "Chó & Mèo",
      price: 118000,
      oldPrice: null,
      rating: 4.9,
      reviews: 176,
      badge: "HẾT HÀNG",
      outOfStock: true,
      stockNote: "Tạm hết hàng",
      variants: ["60g"],
      image: "images/sp-25-banh-thuong-pho-mai.jpg",
      desc: "Viên phô mai giòn tan giàu canxi, dự kiến nhập lại hàng vào tuần tới."
    },
    {
      id: "sp-26",
      name: "Bóng cao su nhồi bánh thưởng trí tuệ",
      category: "Đồ chơi",
      petType: "Chó",
      price: 139000,
      oldPrice: null,
      rating: 4.8,
      reviews: 95,
      badge: "HẾT HÀNG",
      outOfStock: true,
      stockNote: "Tạm hết hàng",
      variants: ["Cam", "Xanh"],
      image: "images/sp-26-bong-cao-su-tri-tue.jpg",
      desc: "Đồ chơi tương tác giúp bé vận động trí não và giảm buồn chán khi ở nhà."
    },
    {
      id: "sp-27",
      name: "Combo 6 lon Pate cá ngừ & gà xé",
      category: "Thức ăn",
      petType: "Mèo",
      price: 235000,
      oldPrice: 252000,
      rating: 4.9,
      reviews: 203,
      badge: "HẾT HÀNG",
      outOfStock: true,
      stockNote: "Tạm hết hàng",
      variants: ["Set 6 lon"],
      image: "images/sp-27-combo-6-lon-pate.jpg",
      desc: "Bộ tiết kiệm 6 lon đa vị cho mèo cưng, hiện đang tạm hết kho."
    }
  ],

  // 2. DANH SÁCH DỊCH VỤ CHĂM SÓC (dv-...)
  services: [
    {
      id: "dv-tam-spa",
      name: "Tắm spa thư giãn",
      priceText: "Từ 180.000đ",
      priceNum: 180000,
      duration: "60–90 phút",
      desc: "Làm sạch dịu nhẹ, sấy khô và chải lông kỹ lưỡng.",
      image: "images/dv-tam-spa.jpg"
    },
    {
      id: "dv-cat-tia",
      name: "Cắt tỉa & tạo kiểu",
      priceText: "Từ 250.000đ",
      priceNum: 250000,
      duration: "90–120 phút",
      desc: "Tạo kiểu phù hợp với giống và tình trạng bộ lông.",
      image: "images/dv-cat-tia.jpg"
    },
    {
      id: "dv-mong-tai",
      name: "Chăm sóc móng, tai",
      priceText: "Từ 90.000đ",
      priceNum: 90000,
      duration: "30–45 phút",
      desc: "Vệ sinh tai, cắt móng và làm sạch vùng nhạy cảm.",
      image: "images/dv-mong-tai.jpg"
    },
    {
      id: "dv-khach-san",
      name: "Khách sạn thú cưng",
      priceText: "Từ 220.000đ/đêm",
      priceNum: 220000,
      duration: "Theo ngày",
      desc: "Không gian lưu trú sạch, thoáng và được quan tâm mỗi ngày.",
      image: "images/dv-khach-san.jpg"
    },
    {
      id: "dv-don-tra",
      name: "Đón trả thú cưng",
      priceText: "Từ 50.000đ",
      priceNum: 50000,
      duration: "Theo khu vực",
      desc: "Lịch trình linh hoạt trong phạm vi hỗ trợ của chi nhánh.",
      image: "images/dv-don-tra.jpg"
    },
    {
      id: "dv-tu-van",
      name: "Tư vấn chăm sóc",
      priceText: "Liên hệ",
      priceNum: 0,
      duration: "20–30 phút",
      desc: "Trao đổi nhu cầu chăm sóc và lựa chọn dịch vụ phù hợp.",
      image: "images/dv-tu-van.jpg"
    }
  ],

  // 3. DANH SÁCH CHI NHÁNH
  branches: [
    {
      id: "cn-tan-binh",
      name: "PetOne Tân Bình",
      address: "18 Cộng Hòa, Phường 4, Tân Bình, TP. Hồ Chí Minh",
      hours: "08:00–20:00 · Thứ Hai–Chủ Nhật",
      hotline: "Hotline PetOne · 1900 6868"
    },
    {
      id: "cn-quan-1",
      name: "PetOne Quận 1",
      address: "128 Nguyễn Thị Minh Khai, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh",
      hours: "08:00–20:00 · Thứ Hai–Chủ Nhật",
      hotline: "Hotline PetOne · 1900 6868"
    },
    {
      id: "cn-go-vap",
      name: "PetOne Gò Vấp",
      address: "245 Phan Văn Trị, Phường 10, Gò Vấp, TP. Hồ Chí Minh",
      hours: "08:30–20:30 · Thứ Hai–Chủ Nhật",
      hotline: "Hotline PetOne · 1900 6868"
    }
  ],

  // 4. DANH SÁCH BÀI VIẾT KIẾN THỨC (bv-01 -> bv-12)
  articles: [
    {
      id: "bv-1",
      category: "DINH DƯỠNG",
      pet: "CHÓ",
      title: "Cách xây dựng chế độ dinh dưỡng phù hợp cho chó",
      excerpt: "Khung hướng dẫn thực tế giúp cân nhắc độ tuổi, thể trạng, khẩu phần và cách chuyển đổi thức ăn an toàn.",
      readTime: "4 phút đọc",
      date: "14/03/2026",
      image: "images/bv-01-dinh-duong-cho-cho.jpg",
      sections: [
        {
          heading: "1. Cân nhắc độ tuổi và mức độ vận động",
          body: "Chó con cần mật độ năng lượng và đạm cao hơn để phát triển cơ bắp và xương khớp, trong khi chó trưởng thành ít vận động cần kiểm soát calo để tránh thừa cân."
        },
        {
          heading: "2. Chuyển đổi thức ăn trong 5–7 ngày",
          body: "Trộn dần thức ăn mới vào thức ăn cũ theo tỷ lệ tăng dần (25% -> 50% -> 75% -> 100%) để hệ tiêu hóa thích nghi, hạn chế rối loạn tiêu hóa."
        },
        {
          heading: "3. Chia bữa cố định và luôn có nước sạch",
          body: "Duy trì 2–3 bữa cố định mỗi ngày thay vì để thức ăn tự do cả ngày, đồng thời rửa sạch bát và thay nước mới mỗi sáng tối."
        }
      ]
    },
    {
      id: "bv-2",
      category: "HUẤN LUYỆN VÀ HÀNH VI",
      pet: "MÈO",
      title: "Giải mã ngôn ngữ cơ thể của mèo",
      excerpt: "Tìm hiểu cách tai, đuôi, ánh mắt và dáng nằm giúp bạn hiểu tâm trạng của bé mèo mỗi ngày.",
      readTime: "3 phút đọc",
      date: "08/03/2026",
      image: "images/bv-02-ngon-ngu-co-the-meo.jpg",
      sections: [
        {
          heading: "1. Dáng đuôi và vị trí tai",
          body: "Đuôi dựng thẳng hoặc hơi cong ở đầu thường thể hiện sự thân thiện và tò mò. Khi đuôi xù hoặc tai áp ngang, bé có thể đang căng thẳng hoặc phòng thủ."
        },
        {
          heading: "2. Nháy mắt chậm và tư thế thư giãn",
          body: "Nháy mắt chậm là tín hiệu bình yên của mèo. Tôn trọng không gian riêng khi bé chưa sẵn sàng giúp xây dựng sự tin tưởng bền vững."
        },
        {
          heading: "3. Tiếng gừ (purr) và hành vi cọ má",
          body: "Mèo dùng tuyến mùi ở hai bên má cọ vào đồ vật hoặc chân bạn để đánh dấu sự quen thuộc và cảm giác an toàn."
        }
      ]
    },
    {
      id: "bv-3",
      category: "VỆ SINH VÀ LÀM ĐẸP",
      pet: "CHÓ",
      title: "Bao lâu nên tắm cho chó một lần?",
      excerpt: "Những yếu tố cần cân nhắc khi xác định tần suất tắm phù hợp với loại lông, da và môi trường sống của bé.",
      readTime: "3 phút đọc",
      date: "01/03/2026",
      image: "images/bv-03-bao-lau-tam-cho-cho.jpg",
      sections: [
        {
          heading: "1. Tần suất phù hợp với da và lông",
          body: "Với đa số chó nuôi trong nhà, tần suất 1–2 tuần/lần là hợp lý. Tắm quá dày có thể làm mất lớp dầu tự nhiên bảo vệ da, gây khô và ngứa."
        },
        {
          heading: "2. Sấy khô kỹ sau khi tắm",
          body: "Làm khô hoàn toàn lớp lông sát da giúp hạn chế ẩm ướt kéo dài, đặc biệt ở các bé lông dày, lông xoăn hoặc có nếp gấp."
        },
        {
          heading: "3. Dùng sữa tắm chuyên biệt cho thú cưng",
          body: "Tránh dùng sữa tắm của người vì độ pH khác biệt; hãy ưu tiên dòng dịu nhẹ chiết xuất yến mạch hoặc lô hội cho da nhạy cảm."
        }
      ]
    },
    {
      id: "bv-4",
      category: "CHĂM SÓC CHÓ MÈO CON",
      pet: "CHÓ & MÈO",
      title: "Những mũi vắc-xin cần thiết cho chó con và mèo con",
      excerpt: "Tổng quan lịch tiêm phòng cơ bản và những lưu ý theo dõi sức khỏe sau tiêm trong năm đầu đời.",
      readTime: "4 phút đọc",
      date: "22/02/2026",
      image: "images/bv-04-tiem-vac-xin-cho-meo-con.jpg",
      sections: [
        {
          heading: "1. Lập sổ theo dõi tiêm phòng sớm",
          body: "Trao đổi với bác sĩ thú y từ mốc 6–8 tuần tuổi để lên lịch tiêm các mũi cơ bản, mũi nhắc lại và tẩy giun định kỳ."
        },
        {
          heading: "2. Giữ an toàn trước khi đủ miễn dịch",
          body: "Hạn chế cho bé tiếp xúc với thú cưng lạ hoặc khu vực công cộng ngoài trời cho đến khi hoàn tất phác đồ tiêm năm đầu."
        },
        {
          heading: "3. Theo dõi phản ứng trong 24–48 giờ sau tiêm",
          body: "Bé có thể hơi mệt hoặc ngủ nhiều hơn một ngày đầu. Nếu thấy sưng kéo dài, nôn ói hoặc bỏ ăn liên tục, hãy liên hệ bác sĩ thú y ngay."
        }
      ]
    },
    {
      id: "bv-5",
      category: "SỨC KHỎE",
      pet: "CHÓ & MÈO",
      title: "Các loại thực phẩm trong gia đình có thể gây hại cho thú cưng",
      excerpt: "Danh sách thực phẩm cần tránh như sô-cô-la, hành tỏi, nho và cách xử lý ban đầu khi bé ăn nhầm.",
      readTime: "4 phút đọc",
      date: "15/02/2026",
      image: "images/bv-05-thuc-pham-gay-hai-thu-cung.jpg",
      sections: [
        {
          heading: "1. Nhóm thực phẩm tuyệt đối tránh xa tầm với",
          body: "Sô-cô-la, hành, tỏi, hẹ, nho/nho khô, cồn, cà phê, chất tạo ngọt xylitol và xương gà nấu chín dễ vỡ sắc đều nguy hiểm với chó mèo."
        },
        {
          heading: "2. Hạn chế thức ăn nêm gia vị của người",
          body: "Đồ ăn chiên xào nhiều dầu mỡ hoặc mặn dễ gây rối loạn tiêu hóa, viêm tụy và ảnh hưởng thận của thú cưng về lâu dài."
        },
        {
          heading: "3. Khi nghi ngờ bé ăn nhầm",
          body: "Giữ bình tĩnh, ghi nhận loại thực phẩm, thời điểm và lượng ước tính, đồng thời gọi ngay cho phòng khám thú y để được hướng dẫn xử lý đúng cách."
        }
      ]
    },
    {
      id: "bv-6",
      category: "CHĂM SÓC HẰNG NGÀY",
      pet: "MÈO",
      title: "Cách giúp mèo bổ sung đủ nước mỗi ngày",
      excerpt: "Mẹo bố trí bát nước, kết hợp thức ăn ướt và tạo thói quen uống nước tốt cho hệ tiết niệu của mèo.",
      readTime: "3 phút đọc",
      date: "05/02/2026",
      image: "images/bv-06-giup-meo-uong-du-nuoc.jpg",
      sections: [
        {
          heading: "1. Đặt nước tách xa khay cát và bát thức ăn",
          body: "Mèo thường thích uống nước ở nơi yên tĩnh, sạch sẽ và cách xa khu vực đi vệ sinh. Hãy đặt thêm 1–2 bát nước ở các góc bé hay đi qua."
        },
        {
          heading: "2. Kết hợp thêm độ ẩm trong khẩu phần",
          body: "Xen kẽ pate, súp thưởng hoặc thức ăn ướt trong ngày giúp tăng lượng nước nạp vào tự nhiên, hỗ trợ tốt cho đường tiết niệu."
        },
        {
          heading: "3. Ưu tiên bát miệng rộng hoặc đài phun nước",
          body: "Bát gốm sứ miệng rộng tránh chạm râu mèo (whisker fatigue) và đài nước chảy nhẹ thường kích thích mèo uống nhiều hơn."
        }
      ]
    },
    {
      id: "bv-7",
      category: "AN TOÀN TRONG NHÀ",
      pet: "CHÓ & MÈO",
      title: "Checklist dọn dẹp không gian an toàn trước khi đón bé về nhà",
      excerpt: "Rà soát dây điện, ban công, hóa chất tẩy rửa và cây cảnh để tạo môi trường sống an toàn cho thú cưng.",
      readTime: "4 phút đọc",
      date: "20/03/2026",
      image: "images/bv-07-khong-gian-an-toan-trong-nha.jpg",
      sections: [
        {
          heading: "1. Dây điện, vật nhỏ và khu vực ban công",
          body: "Luồn gọn dây sạc/dây điện bằng ống bảo vệ, cất các vật nhỏ dễ nuốt (dây chun, nút áo) và lắp lưới an toàn cho ban công, cửa sổ."
        },
        {
          heading: "2. Hóa chất tẩy rửa và cây trồng trong nhà",
          body: "Cất cao nước lau sàn, thuốc diệt côn trùng và kiểm tra kỹ các loại cây cảnh (như hoa ly, trầu bà) trước khi đặt trong tầm với của bé."
        },
        {
          heading: "3. Chuẩn bị góc nghỉ ngơi riêng yên tĩnh",
          body: "Bố trí sẵn ổ nằm, bát ăn và khay vệ sinh cố định từ ngày đầu để bé nhanh chóng định hình ranh giới sinh hoạt trong nhà mới."
        }
      ]
    },
    {
      id: "bv-8",
      category: "MẸO NUÔI BÉ NHÀN HƠN",
      pet: "CHÓ & MÈO",
      title: "7 thói quen nhỏ giúp nuôi thú cưng nhẹ nhàng và tiết kiệm thời gian",
      excerpt: "Thiết lập khung giờ cố định, chuẩn bị dụng cụ gọn gàng và duy trì lịch chăm sóc định kỳ để cả bạn và bé đều thoải mái.",
      readTime: "4 phút đọc",
      date: "25/03/2026",
      image: "images/bv-08-thoi-quen-nuoi-be-nhan-hon.jpg",
      sections: [
        {
          heading: "1. Cố định nhịp sinh hoạt hằng ngày",
          body: "Giờ ăn, giờ chơi và giờ nghỉ ngơi đều đặn giúp thú cưng bớt bồn chồn, dễ vào nếp và giảm các hành vi phá phách do buồn chán."
        },
        {
          heading: "2. Gom nhóm việc chăm sóc định kỳ",
          body: "Đặt lịch spa, cắt tỉa móng hoặc mua bổ sung hạt, cát vệ sinh theo chu kỳ mỗi tháng giúp bạn chủ động thời gian và tránh hết đồ đột ngột."
        },
        {
          heading: "3. Để sẵn bộ vệ sinh nhanh ở cửa ra vào",
          body: "Một hộp khăn ướt chuyên dụng và lược chải đặt gần cửa giúp lau chân, chải bụi chỉ trong 1 phút sau mỗi lần dắt bé đi dạo."
        }
      ]
    },
    {
      id: "bv-9",
      category: "HUẤN LUYỆN VÀ HÀNH VI",
      pet: "CHÓ",
      title: "Cách huấn luyện chó đi vệ sinh đúng chỗ và bớt sủa vặt",
      excerpt: "Áp dụng nguyên tắc khen thưởng đúng lúc và tạo khu vực sinh hoạt rõ ràng để hình thành thói quen tích cực.",
      readTime: "4 phút đọc",
      date: "28/03/2026",
      image: "images/bv-09-huan-luyen-cho-ve-sinh.jpg",
      sections: [
        {
          heading: "1. Khen thưởng ngay tại thời điểm bé làm đúng",
          body: "Phản hồi tích cực bằng lời khen hoặc bánh thưởng hạt nhỏ ngay sau khi bé đi đúng khay/đúng chỗ giúp liên kết hành vi nhanh hơn."
        },
        {
          heading: "2. Giảm kích thích gây sủa không cần thiết",
          body: "Hạn chế để bé nhìn ra cửa kính quá lâu khi có người qua lại và tăng thời gian vận động thể chất + trò chơi đánh hơi giải phóng năng lượng."
        },
        {
          heading: "3. Khử mùi kỹ chỗ đi sai trước đó",
          body: "Dùng dung dịch khử mùi enzyme chuyên dụng thay vì nước lau sàn thông thường để xóa hoàn toàn dấu mùi cũ."
        }
      ]
    },
    {
      id: "bv-10",
      category: "DINH DƯỠNG",
      pet: "MÈO",
      title: "Đọc nhãn dinh dưỡng thức ăn cho mèo sao cho dễ hiểu?",
      excerpt: "Hướng dẫn xem nhanh thành phần chính, hàm lượng đạm - béo và chọn khẩu phần phù hợp từng giai đoạn của mèo.",
      readTime: "3 phút đọc",
      date: "02/04/2026",
      image: "images/bv-10-doc-nhan-dinh-duong-meo.jpg",
      sections: [
        {
          heading: "1. Nhìn vào thành phần đứng đầu và mục đích sử dụng",
          body: "Ưu tiên sản phẩm có nguồn đạm động vật rõ ràng ở đầu bảng và kiểm tra xem đó là bữa ăn hoàn chỉnh (Complete) hay chỉ là súp/bánh thưởng bổ sung."
        },
        {
          heading: "2. Chọn đúng độ tuổi và tình trạng triệt sản",
          body: "Mèo con, mèo trưởng thành và mèo đã triệt sản có nhu cầu năng lượng khác nhau; chọn đúng dòng giúp duy trì cân nặng lý tưởng."
        },
        {
          heading: "3. Theo dõi cân nặng định kỳ",
          body: "Cân bé mỗi 2–4 tuần và điều chỉnh khẩu phần nhẹ nhàng dựa trên mức độ vận động thực tế."
        }
      ]
    },
    {
      id: "bv-11",
      category: "CHĂM SÓC HẰNG NGÀY",
      pet: "CHÓ & MÈO",
      title: "Chải lông, cắt móng và vệ sinh tai tại nhà không bị giật mình",
      excerpt: "Từng bước làm quen nhẹ nhàng giúp bé hợp tác hơn khi chải lông, cắt móng và kiểm tra tai định kỳ.",
      readTime: "4 phút đọc",
      date: "06/04/2026",
      image: "images/bv-11-chai-long-cat-mong-tai-nha.jpg",
      sections: [
        {
          heading: "1. Chia nhỏ từng thao tác ngắn",
          body: "Chỉ thực hiện 3–5 phút mỗi lần khi bé đang thư giãn, chạm nhẹ vào bàn chân hoặc vành tai trước rồi mới thao tác chính."
        },
        {
          heading: "2. Chỉ bấm phần đầu móng trắng đục",
          body: "Quan sát phần tủy hồng bên trong móng dưới ánh sáng đủ và bấm dứt khoát phần đầu nhọn bên ngoài để tránh chạm vào tủy."
        },
        {
          heading: "3. Dừng lại đúng lúc và thưởng nhẹ",
          body: "Nếu bé tỏ ra căng thẳng rõ rệt, hãy kết thúc nhẹ nhàng và thử lại vào hôm sau thay vì cố giữ chặt kéo dài."
        }
      ]
    },
    {
      id: "bv-12",
      category: "SỨC KHỎE",
      pet: "CHÓ & MÈO",
      title: "Dấu hiệu nhỏ cần chú ý để chăm sóc sức khỏe thú cưng chủ động",
      excerpt: "Quan sát sự thay đổi về ăn uống, mức độ lanh lợi, lông da và thói quen đi vệ sinh để phát hiện sớm bất thường.",
      readTime: "4 phút đọc",
      date: "10/04/2026",
      image: "images/bv-12-dau-hieu-suc-khoe-thu-cung.jpg",
      sections: [
        {
          heading: "1. Theo dõi thay đổi so với thói quen thường ngày",
          body: "Bỏ bữa quá 24 giờ, uống nước nhiều bất thường, lờ đờ hoặc thay đổi tần suất đi vệ sinh là những tín hiệu nên được lưu tâm sớm."
        },
        {
          heading: "2. Kiểm tra da, lông, tai và nướu mỗi tuần",
          body: "Quan sát vùng da dưới lớp lông xem có mẩn đỏ, vảy gàu hay ve rận không, đồng thời kiểm tra mùi tai và độ hồng hào của nướu."
        },
        {
          heading: "3. Chủ động đưa bé đi khám khi có dấu hiệu kéo dài",
          body: "Ghi chú lại thời điểm xuất hiện triệu chứng giúp bác sĩ thú y chẩn đoán nhanh và chính xác hơn khi bạn đưa bé tới phòng khám."
        }
      ]
    }
  ],

  // 5. CÂU HỎI THƯỜNG GẶP (TRANG HỖ TRỢ)
  faqs: [
    {
      q: "Tôi có thể theo dõi đơn hàng ở đâu?",
      a: "Sau khi hoàn tất thanh toán, chọn “Theo dõi đơn hàng” hoặc bấm biểu tượng hộp tra cứu trên thanh tiêu đề để xem bốn mốc trạng thái giao hàng."
    },
    {
      q: "PetOne hỗ trợ phương thức thanh toán nào?",
      a: "PetOne hỗ trợ thanh toán trực tiếp khi nhận hàng (COD) và chuyển khoản ngân hàng qua mã QR. Với dịch vụ chăm sóc, bạn có thể thanh toán trực tiếp tại chi nhánh."
    },
    {
      q: "Khi nào có thể chọn giao hoả tốc?",
      a: "Giao hoả tốc trong ngày áp dụng cho các đơn hàng đặt tại khu vực TP. Hồ Chí Minh trong khung giờ làm việc 08:00–18:00."
    },
    {
      q: "Làm sao lưu sản phẩm yêu thích?",
      a: "Bạn chỉ cần đăng nhập tài khoản PetOne và nhấn biểu tượng trái tim trên thẻ sản phẩm để lưu vào mục Yêu thích trong trang cá nhân."
    },
    {
      q: "Tôi nhập mã ưu đãi ở đâu?",
      a: "Ô nhập mã ưu đãi nằm ngay trong cột Tóm tắt đơn hàng ở bước Địa chỉ giao hàng & Thanh toán."
    }
  ],

  // 6. LÝ DO HUỶ ĐƠN HÀNG
  cancelReasons: [
    "Tôi đã thay đổi ý định",
    "Tôi đặt nhầm sản phẩm",
    "Tôi muốn thay đổi sản phẩm hoặc số lượng",
    "Tôi muốn thay đổi địa chỉ giao hàng",
    "Tôi muốn thay đổi phương thức thanh toán",
    "Tôi không còn nhu cầu mua hàng",
    "Lý do khác"
  ],

  // 7. DỮ LIỆU MẪU THÀNH VIÊN (MEMBER)
  sampleMember: {
    name: "Nguyễn Minh Anh",
    shortName: "Anh",
    phone: "0908 412 639",
    email: "minhanh.nguyen@gmail.com",
    joined: "Thành viên từ 2025",
    addresses: [
      {
        id: "addr-1",
        label: "Nhà riêng",
        isDefault: true,
        receiver: "Nguyễn Minh Anh",
        phone: "0908 412 639",
        full: "45 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh"
      },
      {
        id: "addr-2",
        label: "Văn phòng",
        isDefault: false,
        receiver: "Nguyễn Minh Anh",
        phone: "0908 412 639",
        full: "56 Nguyễn Đức Cảnh, Phường Tân Phong, Quận 7, TP. Hồ Chí Minh"
      }
    ],
    pets: [
      {
        id: "pet-may",
        name: "Mây",
        species: "Chó",
        breed: "Poodle",
        age: "2 tuổi",
        weight: "4,2 kg",
        note: "Lông hơi khô · Bé hơi sợ tiếng máy sấy lớn. Vui lòng cho bé làm quen từ từ.",
        lastCare: "12/07",
        image: "images/pet-may.jpg"
      }
    ],
    orders: [
      {
        id: "PO-882109",
        code: "PO-882109",
        date: "25/08/2026",
        status: "Đang giao",
        statusClass: "info",
        item: "Pate cá ngừ mềm mịn cho mèo",
        qty: 1,
        total: 67000,
        shipping: "Giao hàng tiêu chuẩn",
        image: "images/sp-01-pate-ca-ngu-meo.jpg",
        customerName: "Nguyễn Minh Anh",
        address: "45 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh"
      },
      {
        id: "PO-882104",
        date: "24/08/2026",
        status: "Đang giao",
        statusClass: "info",
        item: "MKB hạt dinh dưỡng cho chó trưởng thành",
        qty: 1,
        shipping: "Giao hàng tiêu chuẩn",
        total: 314000,
        image: "images/sp-06-hat-cho-truong-thanh.jpg"
      },
      {
        id: "PO-801245",
        date: "23/08/2026",
        status: "Chờ xử lý",
        statusClass: "warn",
        item: "Bóng cao su nhồi bánh thưởng trí tuệ",
        qty: 1,
        shipping: "Giao hàng tiêu chuẩn",
        total: 164000,
        image: "images/sp-26-bong-cao-su-tri-tue.jpg"
      },
      {
        id: "PO-771932",
        date: "12/07/2026",
        status: "Đã giao",
        statusClass: "success",
        item: "PAW bóng dây thừng kéo co",
        qty: 1,
        shipping: "Giao hàng tiêu chuẩn",
        total: 154000,
        image: "images/sp-09-bong-day-thung-keo-co.jpg"
      },
      {
        id: "PO-669821",
        date: "26/05/2026",
        status: "Đã huỷ",
        statusClass: "danger",
        item: "Cát vệ sinh đậu nành dịu nhẹ",
        qty: 1,
        shipping: "Giao hàng tiêu chuẩn",
        total: 194000,
        image: "images/sp-10-cat-ve-sinh-dau-nanh.jpg"
      }
    ],
    bookings: [
      {
        id: "PC-2408-0930",
        service: "Tắm spa thư giãn",
        petName: "Mây",
        petInfo: "Chó · Poodle · 2 tuổi · 4,2 kg",
        day: "24",
        month: "THG 08",
        dateText: "Thứ Bảy, 24/08",
        time: "09:30",
        duration: "60–90 phút",
        branch: "PetOne Tân Bình",
        priceText: "Từ 180.000đ",
        status: "Đã xác nhận",
        note: "Bé hơi sợ tiếng máy sấy lớn. Vui lòng cho bé làm quen từ từ."
      }
    ]
  }
};