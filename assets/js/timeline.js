(function () {
  "use strict";

  var UI = {
    vi: {
      eyebrow: "Chủ Nhật · 20.12.2026",
      title: "Lịch Trình Ngày Cưới",
      lede: "Lịch trình chi tiết trong ngày cưới của Phong & Như, từ nghi lễ buổi sáng đến khi kết thúc tiệc cưới tại Canton House.",
      part: "Phần",
      directions: "Chỉ đường"
    },
    en: {
      eyebrow: "Sunday · December 20, 2026",
      title: "Wedding Day Timeline",
      lede: "The full schedule for Phong & Như's wedding day, from the morning ceremonies to the end of the reception at Canton House.",
      part: "Part",
      directions: "Directions"
    }
  };

  var R = {
    makeup: { vi: "Makeup artist", en: "Makeup artist" },
    media: { vi: "Media team", en: "Media team" },
    bridesmaids: { vi: "Phụ dâu", en: "Bridesmaids" },
    groomTeam: { vi: "Groom team", en: "Groom's team" },
    groomFamily: { vi: "Nhà trai", en: "Groom's family" },
    groomMedia: { vi: "Nhà trai / Media team", en: "Groom's family / Media team" },
    procession: { vi: "Đoàn rước dâu", en: "Bridal procession" },
    bothFamilies: { vi: "Hai gia đình", en: "Both families" },
    groomRep: { vi: "Đại diện nhà trai", en: "Groom's family representative" },
    couple: { vi: "Phong & Như", en: "Phong & Như" },
    weddingTeam: { vi: "Wedding team", en: "Wedding team" },
    bridalParty: { vi: "Bridal party", en: "Bridal party" },
    mcdj: { vi: "MC / DJ", en: "MC / DJ" },
    mc: { vi: "MC", en: "MC" },
    mcFamilies: { vi: "MC / hai gia đình", en: "MC / both families" },
    mcFamily: { vi: "MC / gia đình", en: "MC / family" },
    lamAll: { vi: "Anh Lâm / mọi người", en: "Anh Lâm / everyone" },
    lamCouple: { vi: "Anh Lâm / Phong & Như", en: "Anh Lâm / Phong & Như" },
    decor: { vi: "Decor team", en: "Decor team" },
    reception: { vi: "Reception team", en: "Reception team" },
    coordinator: { vi: "Coordinator", en: "Coordinator" },
    restaurant: { vi: "Nhà hàng", en: "Restaurant" }
  };

  function e(time, vi, en, role) { return { time: time, vi: vi, en: en, role: role }; }

  var PARTS = [
    {
      vi: "Buổi Sáng", en: "Morning",
      groups: [
        {
          vi: "Chuẩn Bị", en: "Getting Ready",
          items: [
            e("3:30 AM", "Makeup artist đến, chuẩn bị makeup và làm tóc cô dâu", "Makeup artist arrives for the bride's makeup and hair", R.makeup),
            e("5:45 AM", "Chú rể và phụ rể chuẩn bị", "Groom and groomsmen get ready", R.groomTeam),
            e("6:15 AM", "Nhà trai tập trung, kiểm tra xe", "Groom's family gathers; vehicle check", R.groomFamily),
            e("6:30 AM", "Nhà trai xuất phát đến nhà gái", "Groom's family leaves for the bride's home", R.procession),
            e("6:30 AM", "Cô dâu mặc áo dài, đeo trang sức", "Bride puts on her áo dài and jewelry", R.bridesmaids),
            e("6:45 AM", "Photographer & videographer đến nhà gái", "Photographer and videographer arrive at the bride's home", R.media),
            e("6:50 AM", "Chụp ảnh cô dâu cùng gia đình", "Photos of the bride with her family", R.media)
          ]
        },
        {
          vi: "Lễ Vu Quy · Nhà Gái", en: "Bride's Ceremony (Lễ Vu Quy) · Bride's Home",
          place: "Bride Tea Ceremony",
          items: [
            e("7:00 AM", "Nhà trai đến, xếp hàng chụp ảnh trước cổng nhà gái", "Groom's family arrives and lines up for photos at the bride's gate", R.groomMedia),
            e("7:15 AM", "Đoàn nhà trai chuẩn bị vào nhà gái", "Groom's party prepares to enter the bride's home", R.groomFamily),
            e("7:20 AM", "Đại diện nhà trai xin phép đón dâu", "Groom's family representative asks to receive the bride", R.groomRep),
            e("7:25 AM", "Đại diện hai gia đình phát biểu", "Speeches from both families' representatives", R.bothFamilies),
            e("7:30 AM", "Chú rể đón cô dâu", "Groom receives the bride", R.couple),
            e("7:35 AM", "Làm lễ gia tiên", "Ancestral altar ceremony", R.couple),
            e("7:45 AM", "Dâng trà ông bà, ba mẹ", "Tea offering to grandparents and parents", R.couple),
            e("7:55 AM", "Trao quà cưới, chúc phúc", "Wedding gifts and blessings", R.bothFamilies),
            e("8:05 – 8:35 AM", "Chụp ảnh cùng hai gia đình", "Photos with both families", R.media),
            e("8:35 – 8:45 AM", "Thời gian dự phòng, chuẩn bị rước dâu", "Buffer time; get ready for the bridal procession", R.weddingTeam),
            e("8:45 AM", "Cô dâu chào ba mẹ, lên xe", "Bride says goodbye to her parents and gets in the car", R.weddingTeam),
            e("8:50 AM", "Xuất phát về nhà trai", "Leave for the groom's home", R.procession)
          ],
          note: {
            vi: "Rước dâu: 8:50 AM → 9:20 AM (30 phút). Hạn chót 9:30 AM. Không có lễ hỏi. Media team đến thẳng nhà gái lúc 6:45 AM. Nhà trai xuất phát 6:30 AM, đến nhà gái lúc 7:00 AM để xếp hàng chụp ảnh trước cổng.",
            en: "Bridal procession: 8:50 AM → 9:20 AM (30 minutes). Must arrive by 9:30 AM. There is no engagement ceremony (lễ hỏi). The media team goes straight to the bride's home at 6:45 AM. The groom's family leaves at 6:30 AM and arrives at 7:00 AM to line up for photos at the gate."
          }
        }
      ]
    },
    {
      vi: "Nhà Trai & Buổi Chiều", en: "Groom's Home & Afternoon",
      groups: [
        {
          vi: "Lễ Tân Hôn · Nhà Trai", en: "Groom's Ceremony (Lễ Tân Hôn) · Groom's Home",
          place: "Groom Tea Ceremony",
          items: [
            e("9:20 AM", "Cô dâu về đến nhà trai", "Bride arrives at the groom's home", R.procession),
            e("9:25 – 9:30 AM", "MC mở lễ, đón dâu; nhà trai phát biểu, nhà gái đáp từ", "MC opens the ceremony and welcomes the bride; groom's family speaks and bride's family responds", R.mcFamilies),
            e("9:30 – 9:38 AM", "Tạ ơn Thiên Chúa: thắp nến, làm Dấu Thánh Giá, hát Đâu Có Tình Yêu Thương, Kinh Lạy Cha", "Thanksgiving to God: lighting candles, Sign of the Cross, singing \"Đâu Có Tình Yêu Thương\", and the Our Father (Kinh Lạy Cha)", R.lamAll),
            e("9:38 – 9:42 AM", "Kính nhớ tổ tiên: thắp hương, vái 3 vái và cắm hương", "Honoring ancestors: lighting incense, three bows, and placing the incense", R.lamCouple),
            e("9:42 – 9:46 AM", "Hát Cầu Cho Cha Mẹ 7", "Singing \"Cầu Cho Cha Mẹ 7\"", R.lamAll),
            e("9:46 – 9:50 AM", "Hiệp hỷ / trao quà: MC mời từng người trao quà, kết lễ và cảm ơn hai họ", "Hiệp hỷ and gifts: the MC invites each person to present gifts, closes the ceremony, and thanks both families", R.mcFamily),
            e("10:00 AM", "Chụp ảnh gia đình nhà trai", "Photos with the groom's family", R.media),
            e("10:20 AM", "Chụp ảnh với phụ dâu, phụ rể", "Photos with bridesmaids and groomsmen", R.bridalParty),
            e("10:40 AM", "Ăn nhẹ, nghỉ ngơi", "Light snacks and rest", R.couple),
            e("11:00 AM", "Kết thúc nghi lễ buổi sáng", "Morning ceremonies end", R.weddingTeam)
          ],
          note: {
            vi: "Lễ Tân Hôn: mọi người đứng từ 9:25 đến 9:50 AM.",
            en: "Tân Hôn ceremony: everyone stands from 9:25 to 9:50 AM."
          }
        },
        {
          vi: "Chuẩn Bị Tiệc Tối", en: "Getting Ready for the Reception",
          items: [
            e("11 AM – 12 PM", "Ăn trưa, nghỉ ngơi", "Lunch and rest", R.couple),
            e("12:00 – 1:45 PM", "Nghỉ ngơi, ăn nhẹ trước khi makeup", "Rest and a light snack before makeup", R.couple),
            e("1:00 PM", "Phụ dâu, phụ rể chuẩn bị trang phục", "Bridesmaids and groomsmen get dressed", R.bridalParty),
            e("1:45 PM", "Xuất phát đến Canton House", "Leave for Canton House", R.weddingTeam),
            e("2:15 PM", "Có mặt tại nhà hàng, chuẩn bị makeup", "Arrive at the restaurant; get ready for makeup", R.weddingTeam),
            e("2:30 – 3:45 PM", "Makeup và làm tóc cô dâu tại Canton House", "Bride's makeup and hair at Canton House", R.makeup),
            e("3:45 PM", "Cô dâu mặc váy cưới, chú rể mặc vest", "Bride puts on her gown; groom puts on his suit", R.bridalParty),
            e("4:00 PM", "Nghỉ ngơi, chuẩn bị cho First Look", "Rest and prepare for the First Look", R.couple),
            e("4:30 PM", "Kiểm tra âm thanh, ánh sáng", "Sound and lighting check", R.mcdj),
            e("4:40 PM", "Tổng duyệt Grand Entrance", "Grand Entrance rehearsal", R.bridalParty),
            e("4:45 PM", "Đội photo và video tập trung tại Canton House", "Photo and video team gathers at Canton House", R.media),
            e("5:00 PM", "Hoàn tất decor, sẵn sàng chụp ảnh", "Decor finished and ready for photos", R.decor),
            e("5:00 PM", "First Look tại nhà hàng", "First Look at the restaurant", R.media)
          ],
          note: {
            vi: "Makeup buổi chiều tại Canton House. Dự kiến 75 phút makeup và 30 phút di chuyển; xác nhận thời lượng với makeup artist.",
            en: "Afternoon makeup is at Canton House. Estimated 75 minutes of makeup plus 30 minutes of travel; the timing will be confirmed with the makeup artist."
          }
        }
      ]
    },
    {
      vi: "Tiệc Cưới · Canton House", en: "Reception · Canton House",
      groups: [
        {
          vi: "Đón Khách & Chuẩn Bị", en: "Welcoming Guests",
          items: [
            e("5:10 PM", "Chụp ảnh riêng cô dâu chú rể", "Bride and groom portraits", R.media),
            e("5:25 PM", "Chụp ảnh cùng phụ dâu, phụ rể", "Photos with bridesmaids and groomsmen", R.bridalParty),
            e("5:40 PM", "Chụp ảnh gia đình hai bên", "Photos with both families", R.media),
            e("5:50 PM", "Chỉnh trang, chuẩn bị đón khách", "Final touches; get ready to greet guests", R.weddingTeam),
            e("6:00 PM", "Bắt đầu đón khách", "Guests begin arriving", R.reception),
            e("6:00 – 7:10 PM", "Chụp ảnh với khách tại backdrop", "Photos with guests at the backdrop", R.couple),
            e("7:10 PM", "Thông báo khách vào bàn", "Guests asked to go to their tables", R.mc),
            e("7:15 PM", "Cô dâu chú rể nghỉ và chuẩn bị khai mạc", "Bride and groom rest and prepare for the opening", R.couple),
            e("7:20 PM", "Ba mẹ, phụ dâu, phụ rể tập trung", "Parents and bridal party line up", R.coordinator),
            e("7:25 PM", "Mời khách ổn định chỗ ngồi", "Guests take their seats", R.mc)
          ]
        },
        {
          vi: "Wedding Reception", en: "Wedding Reception",
          items: [
            e("7:30 PM", "MC chính thức khai mạc", "MC opens the reception", R.mc),
            e("7:35 PM", "Grand Entrance: bridal party, chú rể, cô dâu & ba; sau đó mời ba mẹ hai bên lên sân khấu", "Grand Entrance: bridal party, groom, and bride with her father; then both sets of parents are invited on stage", R.mcdj),
            e("7:45 PM", "Phát biểu, cảm ơn quan khách", "Speeches and thanks to guests", R.bothFamilies),
            e("7:55 PM", "Rót champagne và nâng ly", "Champagne pour and toast", R.couple),
            e("8:00 – 8:50 PM", "Khai tiệc - 10 món, khoảng 5 phút/món", "Dinner service: 10 courses, about 5 minutes per course", R.restaurant),
            e("8:15 PM", "Cô dâu thay váy tiệc", "Bride changes into her reception dress", R.bridesmaids),
            e("8:25 – 9:00 PM", "Đi từng bàn cảm ơn, chụp ảnh cùng khách", "Table visits to thank guests and take photos", R.couple),
            e("9:05 PM", "Cắt bánh cưới trên sân khấu", "Cake cutting on stage", R.couple),
            e("9:10 PM", "Đưa bánh vào bếp, chia phần cho từng bàn", "Cake goes to the kitchen to be portioned for each table", R.restaurant),
            e("9:10 – 9:30 PM", "Tiếp tục đi từng bàn và chụp ảnh nếu cần", "Table visits and photos continue as needed", R.couple),
            e("9:20 PM", "Phục vụ bánh cưới và dessert", "Cake and dessert are served", R.restaurant),
            e("9:30 PM", "Wedding Games", "Wedding games", R.mc),
            e("9:40 PM", "After Party: văn nghệ, karaoke, dancing", "After party: performances, karaoke, and dancing", R.mcdj),
            e("10:20 PM", "Chụp ảnh cuối, cảm ơn và tiễn khách", "Final photos, thank-yous, and farewell to guests", R.weddingTeam),
            e("10:30 PM", "Kết thúc tiệc cưới", "Reception ends", R.weddingTeam)
          ],
          note: {
            vi: "Không có First Dance hoặc tung hoa cưới. Thống nhất với nhà hàng lên món cách nhau khoảng 5 phút; cắt bánh trên sân khấu lúc 9:05 PM, sau đó bếp chia phần và phục vụ từng bàn.",
            en: "There is no first dance or bouquet toss. Courses will be served about 5 minutes apart, as agreed with the restaurant. The cake is cut on stage at 9:05 PM, then the kitchen portions it and serves each table."
          }
        }
      ]
    }
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render(lang) {
    var host = document.getElementById("day-timeline");
    if (!host) return;
    var ui = UI[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (n) {
      n.textContent = ui[n.getAttribute("data-t")];
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    host.textContent = "";
    PARTS.forEach(function (part, i) {
      var sec = el("div", "dt-part");
      var head = el("div", "dt-part-head");
      head.appendChild(el("span", "dt-part-num", ui.part + " " + String(i + 1).padStart(2, "0")));
      head.appendChild(el("h2", "dt-part-title", part[lang]));
      sec.appendChild(head);

      part.groups.forEach(function (g) {
        var card = el("div", "dt-group");
        card.appendChild(el("h3", "dt-group-title", g[lang]));
        // Address and map link come from the schedule in config.js
        var place = ((window.WEDDING || {}).schedule || []).filter(function (s) { return s.title === g.place; })[0];
        if (place) {
          var where = el("p", "dt-place", place.address + " · ");
          var map = el("a", "maplink", ui.directions + " →");
          map.href = place.maps;
          map.target = "_blank";
          map.rel = "noopener";
          where.appendChild(map);
          card.appendChild(where);
        }
        var list = el("ol", "dt-list");
        g.items.forEach(function (it) {
          var li = el("li", "dt-row");
          li.appendChild(el("span", "dt-time", it.time));
          li.appendChild(el("span", "dt-what", it[lang]));
          li.appendChild(el("span", "dt-who", it.role[lang]));
          list.appendChild(li);
        });
        card.appendChild(list);
        if (g.note) card.appendChild(el("p", "dt-note", g.note[lang]));
        sec.appendChild(card);
      });
      host.appendChild(sec);
    });
  }

  var KEY = "timelineLang";
  var saved = new URLSearchParams(location.search).get("lang");
  if (!saved) { try { saved = localStorage.getItem(KEY); } catch (_) {} }
  var lang = saved === "vi" || saved === "en" ? saved
    : ((navigator.language || "").toLowerCase().indexOf("vi") === 0 ? "vi" : "en");

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem(KEY, lang); } catch (_) {}
      render(lang);
    });
  });
  render(lang);
})();
