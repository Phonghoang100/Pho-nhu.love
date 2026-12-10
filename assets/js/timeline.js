(function () {
  "use strict";

  var UI = {
    vi: {
      eyebrow: "Chủ Nhật · 20.12.2026",
      title: "Lịch Trình Ngày Cưới",
      lede: "Lịch trình chi tiết trong ngày cưới của Phong & Như, từ lúc chuẩn bị buổi sáng đến khi kết thúc tiệc cưới tại Canton House.",
      part: "Phần"
    },
    en: {
      eyebrow: "Sunday · December 20, 2026",
      title: "Wedding Day Timeline",
      lede: "The full schedule for Phong & Như's wedding day, from getting ready in the morning to the end of the reception at Canton House.",
      part: "Part"
    }
  };

  var R = {
    makeup: { vi: "Makeup artist", en: "Makeup artist" },
    groomTeam: { vi: "Groom team", en: "Groom team" },
    media: { vi: "Media team", en: "Media team" },
    bridesmaids: { vi: "Phụ dâu", en: "Bridesmaids" },
    groomFamily: { vi: "Nhà trai", en: "Groom's family" },
    procession: { vi: "Đoàn rước dâu", en: "Bridal procession" },
    bothFamilies: { vi: "Hai gia đình", en: "Both families" },
    groomRep: { vi: "Đại diện nhà trai", en: "Groom's family representative" },
    couple: { vi: "Phong & Như", en: "Phong & Như" },
    weddingTeam: { vi: "Wedding team", en: "Wedding team" },
    family: { vi: "Gia đình", en: "Family" },
    bridalParty: { vi: "Bridal party", en: "Bridal party" },
    mcdj: { vi: "MC / DJ", en: "MC / DJ" },
    mc: { vi: "MC", en: "MC" },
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
            e("4:00 AM", "Makeup và làm tóc cô dâu", "Bride's hair and makeup", R.makeup),
            e("6:00 AM", "Chú rể và phụ rể chuẩn bị", "Groom and groomsmen get ready", R.groomTeam),
            e("6:30 AM", "Photographer & videographer có mặt", "Photographer and videographer arrive", R.media),
            e("6:45 AM", "Cô dâu mặc áo dài, đeo trang sức", "Bride puts on her áo dài and jewelry", R.bridesmaids),
            e("6:50 AM", "Tập trung nhà trai, kiểm tra xe", "Groom's family gathers; cars checked", R.groomFamily),
            e("7:00 AM", "Chụp ảnh cô dâu cùng gia đình", "Photos of the bride with her family", R.media),
            e("7:00 – 7:15 AM", "Nhà trai xuất phát đến nhà gái", "Groom's family leaves for the bride's home", R.procession)
          ]
        },
        {
          vi: "Lễ Vu Quy · Nhà Gái", en: "Bride's Ceremony (Lễ Vu Quy) · Bride's Home",
          items: [
            e("7:30 – 7:45 AM", "Nhà trai đến, tập trung trước cổng", "Groom's family arrives and gathers at the gate", R.bothFamilies),
            e("8:00 AM", "Đại diện nhà trai xin phép đón dâu", "Groom's family representative asks to receive the bride", R.groomRep),
            e("8:05 AM", "Đại diện hai gia đình phát biểu", "Speeches from both families' representatives", R.bothFamilies),
            e("8:10 AM", "Chú rể đón cô dâu", "Groom receives the bride", R.couple),
            e("8:15 AM", "Làm lễ gia tiên", "Ancestral altar ceremony", R.couple),
            e("8:25 AM", "Dâng trà ông bà, ba mẹ", "Tea offering to grandparents and parents", R.couple),
            e("8:30 AM", "Trao quà cưới, chúc phúc", "Wedding gifts and blessings", R.bothFamilies),
            e("8:35 AM", "Chụp ảnh cùng hai gia đình", "Photos with both families", R.media),
            e("8:45 AM", "Chào ba mẹ, chuẩn bị lên xe", "Goodbye to parents; get in the cars", R.weddingTeam),
            e("8:50 AM", "Xuất phát về nhà trai", "Leave for the groom's home", R.procession)
          ],
          note: {
            vi: "Rước dâu: 8:50 AM → 9:20 AM (30 phút). Hạn chót 9:30 AM; ưu tiên đúng giờ, rút ngắn phần chụp ảnh nếu cần. Không có lễ hỏi.",
            en: "Bridal procession: 8:50 AM → 9:20 AM (30 minutes). Must arrive by 9:30 AM; staying on time comes first, so photos will be cut short if needed. There is no engagement ceremony (lễ hỏi)."
          }
        }
      ]
    },
    {
      vi: "Nhà Trai & Buổi Chiều", en: "Groom's Home & Afternoon",
      groups: [
        {
          vi: "Lễ Tân Hôn · Nhà Trai", en: "Groom's Ceremony (Lễ Tân Hôn) · Groom's Home",
          items: [
            e("9:20 AM", "Cô dâu về đến nhà trai", "Bride arrives at the groom's home", R.procession),
            e("9:25 AM", "Gia đình nhà trai đón cô dâu", "Groom's family welcomes the bride", R.groomFamily),
            e("9:30 AM", "Làm lễ gia tiên", "Ancestral altar ceremony", R.couple),
            e("9:40 AM", "Dâng trà ông bà, ba mẹ", "Tea offering to grandparents and parents", R.couple),
            e("9:50 AM", "Trao quà cưới, chúc phúc", "Wedding gifts and blessings", R.family),
            e("10:00 AM", "Chụp ảnh gia đình nhà trai", "Photos with the groom's family", R.media),
            e("10:20 AM", "Chụp ảnh với phụ dâu, phụ rể", "Photos with bridesmaids and groomsmen", R.bridalParty),
            e("10:40 AM", "Ăn nhẹ, nghỉ ngơi", "Light snacks and rest", R.couple),
            e("11:00 AM", "Kết thúc nghi lễ buổi sáng", "Morning ceremonies end", R.weddingTeam)
          ]
        },
        {
          vi: "Chuẩn Bị Tiệc Tối", en: "Getting Ready for the Reception",
          items: [
            e("11 AM – 12 PM", "Ăn trưa, nghỉ ngơi", "Lunch and rest", R.couple),
            e("12:00 PM", "Makeup và làm tóc cô dâu", "Bride's hair and makeup", R.makeup),
            e("1:00 PM", "Phụ dâu, phụ rể chuẩn bị trang phục", "Bridesmaids and groomsmen get dressed", R.bridalParty),
            e("2:00 PM", "Cô dâu mặc váy cưới, chú rể mặc vest", "Bride puts on her gown; groom puts on his suit", R.bridalParty),
            e("2:15 PM", "Xuất phát đến Canton House", "Leave for Canton House", R.weddingTeam),
            e("2:45 PM", "Có mặt tại nhà hàng", "Arrive at the restaurant", R.weddingTeam),
            e("3:00 PM", "First Look tại nhà hàng", "First look at the restaurant", R.media),
            e("3:15 PM", "Chụp ảnh riêng cô dâu chú rể", "Bride and groom portraits", R.media),
            e("3:45 PM", "Chụp ảnh phụ dâu, phụ rể", "Bridal party photos", R.bridalParty),
            e("4:15 PM", "Chụp ảnh gia đình hai bên", "Photos with both families", R.media),
            e("4:45 PM", "Nghỉ, ăn nhẹ, chỉnh makeup", "Rest, snacks, and makeup touch-up", R.couple)
          ],
          note: {
            vi: "Thời gian di chuyển đến nhà hàng đang tạm tính 30 phút; cần xác nhận trước ngày cưới.",
            en: "Travel time to the restaurant is estimated at 30 minutes and will be confirmed before the wedding."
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
            e("5:15 PM", "Kiểm tra sân khấu, âm thanh, ánh sáng", "Stage, sound, and lighting check", R.mcdj),
            e("5:30 PM", "Tổng duyệt Grand Entrance", "Grand Entrance rehearsal", R.bridalParty),
            e("5:45 PM", "Chỉnh trang, chuẩn bị đón khách", "Final touches; ready to greet guests", R.weddingTeam),
            e("6:00 PM", "Bắt đầu đón khách", "Guests begin arriving", R.reception),
            e("6:00 – 7:10 PM", "Chụp ảnh với khách tại backdrop", "Photos with guests at the backdrop", R.couple),
            e("7:10 PM", "Thông báo khách vào bàn", "Guests asked to go to their tables", R.mc),
            e("7:15 PM", "Cô dâu touch-up makeup", "Bride's makeup touch-up", R.makeup),
            e("7:20 PM", "Ba mẹ, phụ dâu, phụ rể tập trung", "Parents and bridal party line up", R.coordinator),
            e("7:25 PM", "Mời khách ổn định chỗ ngồi", "Guests take their seats", R.mc)
          ]
        },
        {
          vi: "Wedding Reception", en: "Wedding Reception",
          items: [
            e("7:30 PM", "MC chính thức khai mạc", "MC opens the reception", R.mc),
            e("7:35 PM", "Grand Entrance: ba mẹ, bridal party, cô dâu chú rể", "Grand Entrance: parents, bridal party, bride and groom", R.mcdj),
            e("7:45 PM", "Phát biểu, cảm ơn quan khách", "Speeches and thanks to guests", R.bothFamilies),
            e("7:50 PM", "Cắt bánh cưới", "Cake cutting", R.couple),
            e("7:55 PM", "Rót champagne và nâng ly", "Champagne pour and toast", R.couple),
            e("8:00 PM", "Khai tiệc", "Dinner is served", R.restaurant),
            e("8:15 PM", "Cô dâu thay váy tiệc", "Bride changes into her reception dress", R.bridesmaids),
            e("8:25 – 9:15 PM", "Đi từng bàn cảm ơn, chụp ảnh cùng khách", "Table visits to thank guests and take photos", R.couple),
            e("9:15 PM", "Wedding Games", "Wedding games", R.mc),
            e("9:35 PM", "Tung hoa cưới", "Bouquet toss", R.couple),
            e("9:45 PM", "After Party: văn nghệ, karaoke, dancing", "After party: performances, karaoke, and dancing", R.mcdj),
            e("10:20 PM", "Chụp ảnh cuối, cảm ơn và tiễn khách", "Final photos, thank-yous, and farewell to guests", R.weddingTeam),
            e("10:30 PM", "Kết thúc tiệc cưới", "Reception ends", R.weddingTeam)
          ],
          note: {
            vi: "Không có First Dance. Các tiết mục và mốc giờ ngoài những giờ đã thống nhất là lịch đề xuất để wedding team xác nhận.",
            en: "There is no first dance. Apart from the times already agreed, the program and times are a proposal for the wedding team to confirm."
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
