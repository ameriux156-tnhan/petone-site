/* =========================================================
   PETONE - INTERACTIVE SPA ENGINE (FULL & ORGANIZED)
   ========================================================= */
   /* =========================================================
   BỘ ICON SVG ĐỒNG BỘ CHO PETONE (NÉT 2PX BO TRÒN)
   ========================================================= */
const PETONE_ICONS = {
  bag: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  cart: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  heart: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  heartFill: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  paw: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,
  calendar: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  clock: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  pin: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  search: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  shield: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  phone: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  lock: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  user: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  home: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  sparkle: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  star: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  check: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  close: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowRight: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  bulb: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
  cash: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>`,
  bank: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  package: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  truck: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  refresh: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  bowl: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a1 1 0 0 1 1 1v.5a7.5 7.5 0 0 1-7.5 7.5h-3A7.5 7.5 0 0 1 3 12.5V12a1 1 0 0 1 1-1Z"/><path d="M8 7c0-1 .5-2 1.5-2S11 6 11 7"/><path d="M13 7c0-1 .5-2 1.5-2S16 6 16 7"/></svg>`,
  note: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,
  building: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
  logout: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  headset: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/></svg>`
};

function svgIcon(name, extraStyle = "") {
  const svg = PETONE_ICONS[name] || "";
  return `<span class="pt-ico" style="display:inline-flex;align-items:center;justify-content:center;vertical-align:-0.14em;line-height:1;${extraStyle}">${svg}</span>`;
}
// --- RÀNG BUỘC SỐ ĐIỆN THOẠI VIỆT NAM DÙNG CHUNG ---
function sanitizeVnPhoneInput(raw) {
  return String(raw || "").replace(/\D/g, "").slice(0, 10);
}

function validateVnPhone(raw) {
  const digits = sanitizeVnPhoneInput(raw);
  if (!digits) {
    return { valid: false, digits, message: "Vui lòng nhập số điện thoại." };
  }
  if (!digits.startsWith("0")) {
    return { valid: false, digits, message: "Số điện thoại phải bắt đầu bằng số 0." };
  }
  if (digits.length < 10) {
    return { valid: false, digits, message: `Số điện thoại phải đủ 10 chữ số (hiện tại ${digits.length}/10).` };
  }
  if (!/^0[35789]\d{8}$/.test(digits)) {
    return { valid: false, digits, message: "Đầu số điện thoại chưa hợp lệ (chỉ hỗ trợ 03, 05, 07, 08, 09)." };
  }
  return { valid: true, digits, message: "" };
}

function showInlinePhoneError(inputEl, message) {
  if (!inputEl || !inputEl.parentElement) return;
  let errEl = inputEl.parentElement.querySelector(".phone-error-msg");
  if (!errEl) {
    errEl = document.createElement("div");
    errEl.className = "phone-error-msg";
    errEl.style.cssText = "color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;";
    inputEl.parentElement.appendChild(errEl);
  }
  errEl.textContent = message;
}

function bindGlobalPhoneInputs() {
  document.querySelectorAll('input[type="tel"], input[data-phone-input="true"]').forEach(inp => {
    if (inp.dataset.vnPhoneBound === "1") return;
    inp.dataset.vnPhoneBound = "1";
    inp.setAttribute("inputmode", "numeric");
    inp.setAttribute("maxlength", "10");

    inp.addEventListener("input", () => {
      const cleaned = sanitizeVnPhoneInput(inp.value);
      if (inp.value !== cleaned) inp.value = cleaned;
      inp.classList.remove("input-error");
      const errBox = inp.parentElement?.querySelector(".phone-error-msg");
      if (errBox) errBox.remove();
    });
  });
}

const DEFAULT_MEMBER_DATA = typeof PETONE_DATA !== "undefined" && PETONE_DATA.sampleMember
  ? PETONE_DATA.sampleMember
  : {
      name: "Nguyễn Minh Anh",
      shortName: "Anh",
      phone: "0900 000 000",
      email: "minhanh@example.com",
      joined: "Thành viên từ 2025",
      addresses: [],
      pets: [],
      orders: [],
      bookings: []
    };

const state = {
  page: "home",
  params: {},
  role: "guest", // guest | member-saved | member-empty | member-new
  cart: [],
  wishlist: [],
  homeCat: "Thức ăn",
  shopSearch: "",
  shopCats: [],
  shopSort: "popular",
  shopPage: 1,
  selectedVariants: {},
  pdImg: "",
  pdQty: 1,
  pdTab: "desc",
  serviceDetailSlot: "08:30",
  serviceFaqOpen: -1,
  supportFaqOpen: 0,
  homeStepOpen: 0,
  kb: { search: "", cat: "Tất cả", pet: "Tất cả", page: 1 },
  checkout: {
    step: 1,
    shipping: 25000,
    shippingLabel: "Tiêu chuẩn",
    payment: "Thanh toán trực tiếp",
    useSavedAddr: true,
    selectedAddrId: null,
    customerName: "",
    phone: "",
    city: "TP. Hồ Chí Minh",
    district: "",
    ward: "",
    street: "",
    note: "",
    step1Errors: {},
    otpModalOpen: false,
    otpCode: "123456",
    otpInput: "",
    otpVerified: false,
    otpError: "",
    promoInput: "",
    promoCode: "",
    promoMessage: "",
    lastSubtotal: 0,
    lastShipFee: 0,
    lastTotal: 0,
    lastOrderId: "PO-882104",
    lastOrder: null
  },
  booking: {
    hasPresetService: false,
    step: 1,
    serviceId: null,
    petName: "",
    branchId: "cn-tan-binh",
    date: "Thứ Bảy, 24/08",
    time: "09:30",
    customerName: "",
    phone: "",
    note: "",
    errors: {}
  },
  lookup: { tab: "order", verified: false, phone: "", code: "", error: "" },
  accountTab: "overview",
  orderFilter: "Tất cả",
  authMode: "otp", // otp | password
  authPhone: "0901234567",
  authError: "",
  profileSavedMsg: "",
  cancelOrderId: null,
  cancelReason: "",
  orders: JSON.parse(JSON.stringify(DEFAULT_MEMBER_DATA.orders || [])),
  pets: JSON.parse(JSON.stringify(DEFAULT_MEMBER_DATA.pets || [])),
  addresses: JSON.parse(JSON.stringify(DEFAULT_MEMBER_DATA.addresses || []))
};

const FLOATING_VISIBLE_PAGES = [
  "home", "shop", "product-detail", "services", "knowledge", "support", "about"
];

/* =========================================================
   1. TIỆN ÍCH CHUNG & CHUẨN HÓA DỮ LIỆU
   ========================================================= */
const fmtVND = (n) => (typeof n === "number" && !Number.isNaN(n) ? n.toLocaleString("vi-VN") + "đ" : "Liên hệ");
const isMember = () => state.role !== "guest";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeViText(str = "") {
  return String(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function getAddressText(addr) {
  if (!addr) return "";
  return addr.detail || addr.full || "";
}

function toggleAccordion(key, idx) {
  const current = state[key] ?? -1;
  state[key] = current === idx ? -1 : idx;
  render();
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getBranchMapUrl(branch) {
  if (!branch || !branch.address) return "https://maps.google.com";
  return `https://maps.google.com/?q=${encodeURIComponent(branch.address)}`;
}

/* =========================================================
   2. ĐIỀU HƯỚNG & TÌM KIẾM (HEADER / MUA SẮM / KIẾN THỨC)
   ========================================================= */
function navigate(page, params = {}) {
  state.page = page;
  state.params = params;
  if (page === "product-detail") {
    const prod = PETONE_DATA.products.find(x => x.id === params.id) || PETONE_DATA.products[0];
    state.pdImg = prod ? prod.image : "";
    state.pdQty = 1;
    state.pdTab = "desc";
  }
  if (page === "lookup" && params.tab) {
    state.lookup.tab = params.tab;
    state.lookup.error = "";
  }
  closeHeaderSearch();
  window.scrollTo({ top: 0, behavior: "smooth" });
  updateActiveNav();
  updateFloatingActions();
  render();
}

function updateActiveNav() {
  const mainMap = {
    "product-detail": "shop", "checkout": "shop", "order-success": "shop", "order-tracking": "shop",
    "booking": "services", "booking-success": "services", "booking-detail": "services", "service-detail": "services",
    "article-detail": "knowledge"
  };
  const activeKey = mainMap[state.page] || state.page;
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(el => {
    el.classList.toggle("active", el.dataset.page === activeKey);
  });
}

function updateFloatingActions() {
  const box = document.getElementById("floating-actions");
  if (box) box.classList.toggle("hidden", !FLOATING_VISIBLE_PAGES.includes(state.page));
}

function toggleMobileNav(show) {
  document.getElementById("mobile-nav")?.classList.toggle("hidden", !show);
}

const SITE_PAGES_INDEX = [
  {
    title: "Mua sắm cho bé",
    subtitle: "Thức ăn, bánh thưởng, đồ chơi, phụ kiện, vệ sinh & chăm sóc",
    page: "shop",
    keywords: ["san pham", "mua sam", "cua hang", "gio hang", "thanh toan", "dat hang"]
  },
  {
    title: "Dịch vụ chăm sóc thú cưng",
    subtitle: "Tắm spa, cắt tỉa, vệ sinh móng tai, khách sạn thú cưng",
    page: "services",
    keywords: ["dich vu", "cham soc", "dat lich", "spa", "cat tia", "khach san"]
  },
  {
    title: "Trung tâm Kiến thức thú cưng",
    subtitle: "Dinh dưỡng, hành vi huấn luyện, sức khỏe, an toàn trong nhà",
    page: "knowledge",
    keywords: ["kien thuc", "bai viet", "cam nang", "dinh duong", "huan luyen", "suc khoe"]
  },
  {
    title: "Hướng dẫn đặt hàng, thanh toán & đổi trả",
    subtitle: "Cách đặt hàng, giao nhận 2–3 ngày hoặc hoả tốc, đổi trả trong 7 ngày, hoàn tiền, bảo mật",
    page: "support",
    keywords: [
      "ho tro", "cach dat hang", "dat hang", "thanh toan", "qr", "cod",
      "giao nhan", "giao hang", "hoa toc", "doi tra", "hoan tien", "bao mat", "faq", "hotline"
    ]
  },
  {
    title: "Về chúng tôi & Hệ thống chi nhánh PetOne",
    subtitle: "Tân Bình, Quận 1, Gò Vấp · Hệ sinh thái All-in-One",
    page: "about",
    keywords: ["ve chung toi", "chi nhanh", "tan binh", "quan 1", "go vap", "dia chi", "ban do"]
  },
  {
    title: "Tra cứu đơn hàng & lịch chăm sóc",
    subtitle: "Theo dõi trạng thái đơn hàng hoặc lịch hẹn bằng số điện thoại / mã",
    page: "lookup",
    keywords: ["tra cuu", "theo doi don", "ma don hang", "lich hen"]
  }
];

function getDirectPageMatch(rawQuery) {
  const q = normalizeViText(rawQuery);
  if (!q) return null;
  if (["san pham", "mua sam", "cua hang"].includes(q)) return { page: "shop", label: "Mua sắm" };
  if (["dich vu", "dat lich"].includes(q)) return { page: "services", label: "Dịch vụ" };
  if (["kien thuc", "bai viet"].includes(q)) return { page: "knowledge", label: "Kiến thức" };
  return null;
}

function matchesAllTokens(haystack, tokens) {
  const norm = normalizeViText(haystack || "");
  return tokens.every(tk => norm.includes(tk));
}

function searchAllScopes(rawQuery) {
  const trimmed = String(rawQuery || "").trim();
  const q = normalizeViText(trimmed);
  if (!q) {
    return { directPage: null, products: [], services: [], articles: [], pages: [], total: 0 };
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const directPage = getDirectPageMatch(trimmed);

  const allProducts = Array.isArray(PETONE_DATA?.products) ? PETONE_DATA.products : [];
  const allServices = Array.isArray(PETONE_DATA?.services) ? PETONE_DATA.services : [];
  const allArticles = Array.isArray(PETONE_DATA?.articles) ? PETONE_DATA.articles : [];
  const allFaqs = Array.isArray(PETONE_DATA?.faqs) ? PETONE_DATA.faqs : [];
  const allBranches = Array.isArray(PETONE_DATA?.branches) ? PETONE_DATA.branches : [];

  const products = allProducts.filter(p =>
    matchesAllTokens(`${p.name} ${p.category} ${p.petType} ${p.desc}`, tokens)
  );
  const services = allServices.filter(s =>
    matchesAllTokens(`${s.name} ${s.desc} ${s.duration} ${s.priceText}`, tokens)
  );
  const articles = allArticles.filter(a =>
    matchesAllTokens(`${a.title} ${a.excerpt} ${a.category} ${a.pet}`, tokens)
  );

  const faqText = allFaqs.map(f => `${f.q} ${f.a}`).join(" ");
  const branchText = allBranches.map(b => `${b.name} ${b.address} ${b.hours}`).join(" ");

  const pages = SITE_PAGES_INDEX.filter(item => {
    const combined = `${item.title} ${item.subtitle} ${item.keywords.join(" ")} ${
      item.page === "support" ? faqText : ""
    } ${item.page === "about" ? branchText : ""}`;
    return matchesAllTokens(combined, tokens);
  });

  const finalProducts = directPage?.page === "shop" && !products.length ? allProducts.slice(0, 4) : products;
  const finalServices = directPage?.page === "services" && !services.length ? allServices.slice(0, 4) : services;
  const finalArticles = directPage?.page === "knowledge" && !articles.length ? allArticles.slice(0, 4) : articles;

  const total = finalProducts.length + finalServices.length + finalArticles.length + pages.length;
  return { directPage, products: finalProducts, services: finalServices, articles: finalArticles, pages, total };
}

function renderSearchSectionHTML(title, items, renderItemFn, limit = 4) {
  if (!items.length) return "";
  return `<div class="hs-group-title">${title} (${items.length})</div>` +
    items.slice(0, limit).map(renderItemFn).join("");
}

function handleHeaderSearchInput(val) {
  const dropdown = document.getElementById("header-search-dropdown");
  if (!dropdown) return;

  const trimmed = String(val || "").trim();
  if (!trimmed) {
    dropdown.innerHTML = "";
    dropdown.classList.add("hidden");
    return;
  }

  const res = searchAllScopes(trimmed);
  if (!res || !res.total) {
    dropdown.innerHTML = `<div class="hs-empty">Không có kết quả khớp với "<strong>${escapeHtml(trimmed)}</strong>" trên toàn trang.</div>`;
    dropdown.classList.remove("hidden");
    return;
  }

  let html = "";
  if (res.directPage) {
    html += `
      <div class="hs-group-title">Trang tương ứng</div>
      <button type="button" class="hs-item" onclick="closeHeaderSearch();navigate('${res.directPage.page}')">
        <span><strong>Mở trang ${res.directPage.label}</strong></span>
        <span class="text-blue" style="font-size:12px;font-weight:800;">Đi tới ${svgIcon("arrowRight")}</span>
      </button>`;
  }

  html += renderSearchSectionHTML("Sản phẩm", res.products, p => `
    <button type="button" class="hs-item" onclick="closeHeaderSearch();navigate('product-detail',{id:'${p.id}'})">
      <span><strong>${escapeHtml(p.name)}</strong> <span class="muted" style="font-size:12px;">· ${escapeHtml(p.category)}</span></span>
      <strong class="text-blue">${fmtVND(p.price)}</strong>
    </button>`);

  html += renderSearchSectionHTML("Dịch vụ", res.services, s => `
    <button type="button" class="hs-item" onclick="closeHeaderSearch();navigate('service-detail',{id:'${s.id}'})">
      <span><strong>${escapeHtml(s.name)}</strong> <span class="muted" style="font-size:12px;">· ${escapeHtml(s.duration)}</span></span>
      <strong class="text-blue">${escapeHtml(s.priceText)}</strong>
    </button>`);

  html += renderSearchSectionHTML("Kiến thức", res.articles, a => `
    <button type="button" class="hs-item" onclick="closeHeaderSearch();navigate('article-detail',{id:'${a.id}'})">
      <span><strong>${escapeHtml(a.title)}</strong> <span class="muted" style="font-size:12px;">· ${escapeHtml(a.category)}</span></span>
      <span class="text-blue" style="font-size:12px;font-weight:800;">Đọc ${svgIcon("arrowRight")}</span>
    </button>`);

  html += renderSearchSectionHTML("Trang & Hướng dẫn", res.pages, pg => `
    <button type="button" class="hs-item" onclick="closeHeaderSearch();navigate('${pg.page}')">
      <span><strong>${escapeHtml(pg.title)}</strong> <span class="muted" style="font-size:12px;">· ${escapeHtml(pg.subtitle)}</span></span>
      <span class="text-blue" style="font-size:12px;font-weight:800;">Mở ${svgIcon("arrowRight")}</span>
    </button>`);

  dropdown.innerHTML = html;
  dropdown.classList.remove("hidden");
}

function clearHeaderSearchInput() {
  const input = document.getElementById("global-search-input");
  if (input) input.value = "";
}

function closeHeaderSearch() {
  const dropdown = document.getElementById("header-search-dropdown");
  if (dropdown) {
    dropdown.innerHTML = "";
    dropdown.classList.add("hidden");
  }
  clearHeaderSearchInput();
}

function handleHeaderSearch(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById("global-search-input");
  const raw = (input ? input.value : "").trim();
  if (!raw) {
    closeHeaderSearch();
    return;
  }
  const res = searchAllScopes(raw);
  if (res?.directPage) {
    closeHeaderSearch();
    navigate(res.directPage.page);
    return;
  }
  handleHeaderSearchInput(raw);
}

document.addEventListener("click", (ev) => {
  const wrap = document.getElementById("header-search-wrap");
  if (wrap && !wrap.contains(ev.target)) closeHeaderSearch();
});

function handleShopSearchInput(val) {
  state.shopSearch = val;
  state.shopPage = 1;
  render();
  const el = document.getElementById("shop-search-input");
  if (el) {
    el.focus();
    const len = el.value.length;
    el.setSelectionRange(len, len);
  }
}

function matchesKnowledgeCategory(articleCat, selectedCat) {
  if (!selectedCat || selectedCat === "Tất cả") return true;
  const a = normalizeViText(articleCat);
  const s = normalizeViText(selectedCat);
  if (a.includes(s) || s.includes(a)) return true;

  const aliases = {
    "hanh vi & huan luyen": ["huan luyen", "hanh vi"],
    "ve sinh & lam dep": ["ve sinh", "lam dep", "tam"],
    "suc khoe & phong benh": ["suc khoe", "phong benh", "vac-xin", "dau hieu"],
    "an toan trong nha": ["an toan", "trong nha"],
    "meo nuoi be nhan hon": ["meo", "nhan", "thoi quen"]
  };
  const keys = aliases[s] || s.split("&").map(part => part.trim()).filter(Boolean);
  return keys.some(k => a.includes(k));
}

function handleKnowledgeSearch(val) {
  state.kb.search = val;
  state.kb.page = 1;
  render();
  const inputEl = document.getElementById("kb-search-input");
  if (inputEl) {
    inputEl.focus();
    const len = inputEl.value.length;
    inputEl.setSelectionRange(len, len);
  }
}

function changeKnowledgePage(page) {
  state.kb.page = page;
  render();
  const el = document.getElementById("kb-results-layout");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   3. GIỎ HÀNG, BIẾN THỂ, TÀI KHOẢN & MODAL
   ========================================================= */
function handleAccountClick() {
  if (!isMember()) openAuthModal("otp");
  else navigate("account");
}

function switchDemoRole(role) {
  state.role = role;
  const sel = document.getElementById("demo-role-select");
  if (sel) sel.value = role;
  render();
}

function isColorVariant(variantName = "") {
  const v = String(variantName).trim().toLowerCase();
  const colorKeywords = [
    "trắng", "kem", "xanh", "pastel", "đỏ", "xám", "cam", "hồng", "vàng",
    "đen", "nâu", "tím", "bạc", "nhạt", "đậm", "tay phải", "cả đôi"
  ];
  return colorKeywords.some(k => v.includes(k));
}

function getVariantPrice(product, variantName = null) {
  const chosen = variantName || state.selectedVariants[product.id] || product.variants[0] || "";
  const idx = Math.max(0, product.variants.indexOf(chosen));
  if (idx === 0 || isColorVariant(chosen)) return product.price;

  const vLower = chosen.toLowerCase();
  if (vLower.includes("3kg")) return Math.round(product.price * 1.85);
  if (vLower.includes("12l")) return Math.round(product.price * 1.8);
  if (vLower.includes("600ml")) return Math.round(product.price * 1.75);
  if (vLower.includes("140g")) return Math.round(product.price * 1.8);
  if (vLower.includes("12 thanh")) return Math.round(product.price * 2.6);
  if (vLower.includes("20 thanh")) return Math.round(product.price * 4.1);
  if (vLower.includes("150g") || vLower.includes("200g")) return Math.round(product.price * 1.75);
  if (vLower.includes("5m")) return Math.round(product.price * 1.25);
  if (vLower.includes("size l") || vLower === "l") return Math.round(product.price * 1.2);
  if (vLower === "m") return Math.round(product.price * 1.1);
  if (vLower === "s") return Math.round(product.price * 1.05);

  return Math.round(product.price * (1 + idx * 0.35));
}

function addToCart(productId, qty = 1, buyNow = false, chosenVariant = null) {
  const prod = PETONE_DATA.products.find(p => p.id === productId);
  if (!prod || prod.outOfStock) return;
  const safeQty = Math.max(1, Number(qty) || 1);
  const variant = chosenVariant || state.selectedVariants[productId] || prod.variants[0];
  const unitPrice = getVariantPrice(prod, variant);

  const exist = state.cart.find(c => c.id === productId && c.selectedVariant === variant);
  if (exist) {
    exist.qty += safeQty;
    exist.price = unitPrice;
  } else {
    state.cart.push({
      id: prod.id,
      name: prod.name,
      category: prod.category,
      petType: prod.petType,
      image: prod.image,
      price: unitPrice,
      qty: safeQty,
      selectedVariant: variant
    });
  }
  updateCartBadge();
  if (buyNow) navigate("checkout");
  else toggleCart(true);
}

function updateCartQty(indexOrId, delta) {
  const idx = typeof indexOrId === "number"
    ? indexOrId
    : state.cart.findIndex(c => c.id === indexOrId);
  if (idx < 0 || !state.cart[idx]) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  updateCartBadge();
  renderCartDrawer();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  badge.textContent = state.cart.reduce((s, i) => s + i.qty, 0);
}

function toggleCart(show) {
  const overlay = document.getElementById("cart-overlay");
  if (!overlay) return;
  overlay.classList.toggle("hidden", !show);
  if (show) renderCartDrawer();
}

function renderCartDrawer() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const titleEl = document.getElementById("cart-drawer-title");
  if (titleEl) titleEl.textContent = `Giỏ hàng của bạn (${count})`;
  const body = document.getElementById("cart-drawer-body");
  const foot = document.getElementById("cart-drawer-foot");
  if (!body || !foot) return;

  if (!state.cart.length) {
    foot.classList.add("hidden");
    body.innerHTML = `
      <div style="text-align:center;padding:80px 16px;">
        <div style="width:64px;height:64px;border-radius:50%;background:var(--blue-soft);color:var(--blue);display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 18px;">${svgIcon("bag")}</div>
        <h3 style="margin-bottom:8px;">Giỏ hàng đang trống</h3>
        <p class="muted" style="font-size:14px;margin-bottom:22px;">Khám phá những món đồ bé sẽ thích nhé.</p>
        <button class="btn btn-orange" onclick="toggleCart(false);navigate('shop')">Tiếp tục mua sắm</button>
      </div>`;
    return;
  }

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  body.innerHTML = state.cart.map((i, idx) => `
    <div style="display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--border);align-items:center;">
      <img src="${i.image}" alt="${escapeHtml(i.name)}" style="width:68px;height:68px;border-radius:12px;object-fit:cover;background:#f3f4f6;" />
      <div style="flex:1;">
        <div style="font-weight:800;font-size:14px;">${escapeHtml(i.name)}</div>
        <div class="muted" style="font-size:12px;margin:2px 0 8px;">${escapeHtml(i.selectedVariant || "")} · <strong class="text-blue">${fmtVND(i.price)}</strong></div>
        <div class="qty-box">
          <button onclick="updateCartQty(${idx},-1)">-</button>
          <span>${i.qty}</span>
          <button onclick="updateCartQty(${idx},1)">+</button>
        </div>
      </div>
    </div>`).join("");

  foot.classList.remove("hidden");
  foot.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;font-weight:800;font-size:16px;">
      <span>Tạm tính</span><span class="text-blue">${fmtVND(subtotal)}</span>
    </div>
    <button class="btn btn-orange btn-full" onclick="toggleCart(false);navigate('checkout')">Thanh toán ngay ${svgIcon("arrowRight")}</button>`;
}

function toggleWish(productId) {
  if (!isMember()) { openAuthModal("otp"); return; }
  if (state.wishlist.includes(productId)) state.wishlist = state.wishlist.filter(id => id !== productId);
  else state.wishlist.push(productId);
  render();
}

function openAuthModal(mode = "otp") {
  state.authMode = mode;
  state.authError = "";
  const digits = sanitizeVnPhoneInput(DEFAULT_MEMBER_DATA.phone || "0901234567");
  state.authPhone = digits.length === 10 ? digits : "0901234567";
  document.getElementById("auth-overlay")?.classList.remove("hidden");
  renderAuthModal();
  bindGlobalPhoneInputs();
}

function closeAuthModal() {
  state.authError = "";
  document.getElementById("auth-overlay")?.classList.add("hidden");
}

function renderAuthModal() {
  const box = document.getElementById("auth-modal-content");
  if (!box) return;
  const isPwd = state.authMode === "password";
  const isOtpStep = !isPwd && state.authStep === "otp";

  box.innerHTML = `
    <div class="auth-modal-grid">
      <div class="auth-visual">
        <img src="images/auth-pet.jpg" alt="PetOne" onerror="this.style.display='none'" />
        <div class="auth-visual-content">
          <div style="width:40px;height:40px;border-radius:12px;background:var(--orange);display:flex;align-items:center;justify-content:center;margin-bottom:14px;">${svgIcon("paw")}</div>
          <span class="eyebrow" style="color:var(--lime);">MỘT TÀI KHOẢN, MỌI HÀNH TRÌNH</span>
          <h2 style="font-size:28px;line-height:1.15;margin-bottom:10px;">Chăm bé nhẹ nhàng hơn mỗi ngày</h2>
          <p style="font-size:13px;opacity:0.9;">Theo dõi đơn hàng, lưu địa chỉ và quản lý hồ sơ thú cưng tại một nơi an toàn.</p>
        </div>
      </div>
      <div class="auth-form">
        <button type="button" class="modal-close" onclick="closeAuthModal()">${svgIcon("close")}</button>
        <span class="eyebrow">TÀI KHOẢN PETONE</span>
        <h2 style="font-size:28px;font-weight:900;margin-bottom:8px;">${isPwd ? "Đăng nhập bằng mật khẩu" : isOtpStep ? "Nhập mã xác minh OTP" : "Tiếp tục với số điện thoại"}</h2>
        <p class="muted" style="font-size:14px;margin-bottom:22px;">
          ${isPwd ? "Dành cho thành viên đã tạo mật khẩu trong tài khoản." : isOtpStep ? `Đã gửi mã xác minh 6 số tới ${escapeHtml(state.authPhone || "")}.` : "PetOne sẽ gửi mã xác minh 6 chữ số. Số mới sẽ được hướng dẫn tạo tài khoản sau khi xác minh."}
        </p>
        <form onsubmit="submitAuth(event)">
          ${
            isOtpStep
              ? `
                <div class="field">
                  <label>Mã OTP (6 chữ số — dùng 123456 để thử)</label>
                  <input id="auth-otp-input" type="text" maxlength="6" inputmode="numeric"
                         class="${state.authError ? "input-error" : ""}"
                         placeholder="123456"
                         value="${escapeHtml(state.authOtp || "")}"
                         oninput="state.authOtp=this.value.replace(/\\D/g,'').slice(0,6);this.value=state.authOtp;state.authError='';this.classList.remove('input-error')" />
                  ${state.authError ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(state.authError)}</div>` : ""}
                </div>
                <button type="submit" class="btn btn-orange btn-full" style="margin-top:8px;">Xác nhận OTP</button>
                <div style="text-align:center;margin-top:12px;">
                  <button type="button" class="btn btn-ghost" onclick="state.authStep='phone';state.authError='';state.authOtp='';renderAuthModal()">Đổi số điện thoại</button>
                </div>
              `
              : `
                <div class="field">
                  <label>Số điện thoại (10 số, bắt đầu bằng 0)</label>
                  <input id="auth-phone-input" type="tel" maxlength="10" inputmode="numeric"
                         class="${state.authError ? "input-error" : ""}"
                         placeholder="0901234567"
                         value="${escapeHtml(state.authPhone || "")}"
                         oninput="state.authPhone=sanitizeVnPhoneInput(this.value);this.value=state.authPhone;state.authError='';this.classList.remove('input-error')" />
                  ${state.authError ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(state.authError)}</div>` : ""}
                </div>
                ${isPwd ? `<div class="field"><label>Mật khẩu</label><input type="password" required placeholder="Nhập mật khẩu" value="12345678" /></div>` : ""}
                <button type="submit" class="btn btn-orange btn-full" style="margin-top:8px;">${isPwd ? "Đăng nhập" : "Tiếp tục"}</button>
              `
          }
        </form>
        <div style="text-align:center;margin-top:16px;">
          <button type="button" class="btn btn-ghost" onclick="state.authStep='phone';state.authError='';openAuthModal('${isPwd ? "otp" : "password"}')">
            ${isPwd ? `${svgIcon("phone")} Đăng nhập bằng OTP` : `${svgIcon("lock")} Đăng nhập bằng mật khẩu`}
          </button>
        </div>
        <hr style="border:none;border-top:1px solid var(--border);margin:18px 0 12px;">
        <p class="muted" style="font-size:12px;text-align:center;">${svgIcon("shield")} OTP 123456 chỉ dùng để thử nghiệm prototype, không phải SMS thật.</p>
      </div>
    </div>`;
  bindGlobalPhoneInputs();
}

function submitAuth(e) {
  if (e && e.preventDefault) e.preventDefault();
  const isPwd = state.authMode === "password";

  // Đang ở bước xác minh mã OTP (chỉ áp dụng khi đăng nhập bằng OTP)
  if (!isPwd && state.authStep === "otp") {
    const otpEl = document.getElementById("auth-otp-input");
    const otpCode = (otpEl ? otpEl.value : (state.authOtp || "")).replace(/\D/g, "").slice(0, 6);
    state.authOtp = otpCode;

    if (otpCode !== "123456") {
      state.authError = "Mã OTP không đúng (thử nghiệm dùng 123456).";
      renderAuthModal();
      document.getElementById("auth-otp-input")?.focus();
      return;
    }

    state.authError = "";
    state.authStep = "phone";
    state.authOtp = "";
    switchDemoRole("member-saved");
    closeAuthModal();
    if (state.page === "home") navigate("account");
    return;
  }

  // Bước nhập số điện thoại (hoặc đăng nhập mật khẩu)
  const phoneEl = document.getElementById("auth-phone-input");
  const rawPhone = phoneEl ? phoneEl.value : state.authPhone;
  const check = validateVnPhone(rawPhone);
  if (!check.valid) {
    state.authPhone = check.digits;
    state.authError = check.message;
    renderAuthModal();
    document.getElementById("auth-phone-input")?.focus();
    return;
  }

  state.authPhone = check.digits;
  state.authError = "";

  // Nếu ở chế độ OTP: chuyển sang bước nhập mã 6 số thay vì đóng modal ngay
  if (!isPwd) {
    state.authStep = "otp";
    state.authOtp = "";
    renderAuthModal();
    document.getElementById("auth-otp-input")?.focus();
    return;
  }

  // Chế độ đăng nhập mật khẩu giữ nguyên luồng vào thẳng tài khoản
  switchDemoRole("member-saved");
  closeAuthModal();
  if (state.page === "home") navigate("account");
}

function openCancelModal(orderId) {
  state.cancelOrderId = orderId;
  state.cancelReason = (PETONE_DATA.cancelReasons && PETONE_DATA.cancelReasons[2]) || "Tôi muốn thay đổi sản phẩm hoặc số lượng";
  document.getElementById("cancel-overlay")?.classList.remove("hidden");
  renderCancelReasonModal();
}

function closeCancelModal() {
  document.getElementById("cancel-overlay")?.classList.add("hidden");
}

function renderCancelReasonModal() {
  const box = document.getElementById("cancel-modal-content");
  if (!box) return;
  box.innerHTML = `
    <div class="drawer-head">
      <div>
        <div class="muted" style="font-size:12px;font-weight:800;">#${escapeHtml(state.cancelOrderId || "")}</div>
        <h3>Yêu cầu huỷ đơn hàng</h3>
      </div>
      <button onclick="closeCancelModal()" style="font-size:20px;">${svgIcon("close")}</button>
    </div>
    <div style="padding:24px;">
      <p style="font-weight:700;margin-bottom:14px;">Bạn muốn huỷ đơn hàng này vì lý do gì?</p>
      <div class="grid-2" style="gap:10px;margin-bottom:22px;">
        ${(PETONE_DATA.cancelReasons || []).map((r, i) => `
          <label class="option-card ${state.cancelReason === r ? "selected" : ""}" style="display:flex;gap:10px;align-items:flex-start;padding:12px;font-size:13px;font-weight:700;">
            <input type="radio" name="cancelReason" data-idx="${i}" ${state.cancelReason === r ? "checked" : ""} onchange="state.cancelReason=PETONE_DATA.cancelReasons[this.dataset.idx];renderCancelReasonModal()" />
            <span>${escapeHtml(r)}</span>
          </label>`).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--border);padding-top:16px;">
        <button class="btn btn-outline" onclick="closeCancelModal()">Quay lại</button>
        <button class="btn btn-orange" onclick="confirmCancelOrder()">Xác nhận yêu cầu huỷ</button>
      </div>
    </div>`;
}

function confirmCancelOrder() {
  const ord = state.orders.find(o => o.id === state.cancelOrderId);
  if (ord) { ord.status = "Đã huỷ"; ord.statusClass = "danger"; }
  const box = document.getElementById("cancel-modal-content");
  if (!box) return;
  box.innerHTML = `
    <div class="drawer-head">
      <div>
        <div class="muted" style="font-size:12px;font-weight:800;">#${escapeHtml(state.cancelOrderId || "")}</div>
        <h3>Đã gửi yêu cầu huỷ đơn</h3>
      </div>
      <button onclick="closeCancelModal();render()" style="font-size:20px;">${svgIcon("close")}</button>
    </div>
    <div style="padding:36px 24px;text-align:center;">
      <div style="width:54px;height:54px;border-radius:50%;background:var(--lime);display:flex;align-items:center;justify-content:center;font-size:22px;margin:0 auto 14px;">${svgIcon("check")}</div>
      <h3 style="margin-bottom:8px;">PetOne đã tiếp nhận yêu cầu</h3>
      <p class="muted" style="font-size:14px;max-width:380px;margin:0 auto 10px;">PetOne đã tiếp nhận yêu cầu của bạn. Chúng tôi sẽ kiểm tra và cập nhật trạng thái đơn hàng.</p>
      <p class="muted" style="font-size:12px;">Lý do: ${escapeHtml(state.cancelReason)}</p>
    </div>
    <div style="padding:16px 24px;border-top:1px solid var(--border);">
      <button class="btn btn-outline" onclick="closeCancelModal();render()">Đóng</button>
    </div>`;
}

function initBookingStateDefaults() {
  if (!state.booking.errors) state.booking.errors = {};
  if (typeof state.booking.serviceId !== "string") state.booking.serviceId = "";
  if (typeof state.booking.petSpecies !== "string") state.booking.petSpecies = "";
  if (state.booking.petSpecies === "Thú nhỏ") state.booking.petSpecies = "";
  if (typeof state.booking.petBreed !== "string") state.booking.petBreed = "";
  if (typeof state.booking.petAge !== "string") state.booking.petAge = "";
  if (typeof state.booking.calendarMonthOffset !== "number") state.booking.calendarMonthOffset = 0;
  if (typeof state.booking.selectedDateIso !== "string") state.booking.selectedDateIso = "";
  if (typeof state.booking.otpModalOpen !== "boolean") state.booking.otpModalOpen = false;
  if (typeof state.booking.otpVerified !== "boolean") state.booking.otpVerified = false;
  if (typeof state.booking.otpInput !== "string") state.booking.otpInput = "";
  if (typeof state.booking.otpError !== "string") state.booking.otpError = "";
  if (typeof state.booking.memberPrefilled !== "boolean") state.booking.memberPrefilled = false;
}

function isBookingDateFullyBooked(iso, branchId = "cn-tan-binh") {
  const key = `${branchId || "cn-tan-binh"}:${iso}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  // Khoảng ~18% các ngày trong kỳ có lịch kín hoàn toàn
  return hash % 11 < 2;
}

function getBookingMonthData(monthOffset = 0, maxMonths = 2) {
  const safeOffset = Math.max(0, Math.min(maxMonths - 1, monthOffset));
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const maxAllowedDate = new Date(today.getFullYear(), today.getMonth() + maxMonths, today.getDate());
  const branchId = (state.booking && state.booking.branchId) || "cn-tan-binh";

  const targetFirst = new Date(today.getFullYear(), today.getMonth() + safeOffset, 1);
  const year = targetFirst.getFullYear();
  const month = targetFirst.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const firstWeekdayMon0 = (targetFirst.getDay() + 6) % 7;
  const dayNamesVi = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const monthTitle = `Tháng ${month + 1}/${year}`;

  const cells = [];
  for (let i = 0; i < firstWeekdayMon0; i++) {
    cells.push({ empty: true });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    const dd = String(day).padStart(2, "0");
    const mm = String(month + 1).padStart(2, "0");
    const iso = `${year}-${mm}-${dd}`;
    const shortLabel = `${dayNamesVi[d.getDay()]}, ${dd}/${mm}`;
    const outOfRange = d < today || d > maxAllowedDate;
    const isToday = d.getTime() === today.getTime();
    const isFull = !outOfRange && isBookingDateFullyBooked(iso, branchId);
    const disabled = outOfRange || isFull;

    cells.push({
      empty: false,
      day,
      iso,
      shortLabel,
      disabled,
      isFull,
      isToday
    });
  }

  return {
    monthOffset: safeOffset,
    maxMonths,
    monthTitle,
    cells
  };
}

function getBookingTimeSlots() {
  return [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00",
    "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30", "19:00"
  ];
}

function getBookingTimeSlotItems(iso = "", branchId = "cn-tan-binh") {
  const slots = getBookingTimeSlots();
  const baseKey = `${branchId || "cn-tan-binh"}:${iso || "default"}`;
  let seed = 0;
  for (let i = 0; i < baseKey.length; i++) {
    seed = (seed * 37 + baseKey.charCodeAt(i)) >>> 0;
  }

  // Đánh dấu 4–5 khung giờ đã được đặt trước cho ngày & chi nhánh này
  const bookedIndices = new Set();
  const bookedCount = 4 + (seed % 2);
  for (let k = 0; k < bookedCount; k++) {
    bookedIndices.add((seed + k * 5) % slots.length);
  }

  return slots.map((time, idx) => ({
    time,
    booked: bookedIndices.has(idx)
  }));
}

function selectBookingCalendarDay(iso, shortLabel) {
  state.booking.selectedDateIso = iso;
  state.booking.date = shortLabel;
  render();
}
function startBooking(serviceId = null, petId = null) {
  initBookingStateDefaults();
  const m0 = getBookingMonthData(0, 2);
  const firstAvailable = m0.cells.find(c => !c.empty && !c.disabled);
  const slots = getBookingTimeSlots();
  const memberPhone = sanitizeVnPhoneInput(DEFAULT_MEMBER_DATA.phone || "");

  const petsList = Array.isArray(state.pets) ? state.pets : [];
  const selectedPet =
    (petId && petsList.find(pt => String(pt.id) === String(petId))) ||
    (isMember() && petsList.length ? petsList[0] : null);

  state.booking.hasPresetService = Boolean(serviceId);
  state.booking.serviceId = serviceId || "";
  state.booking.step = 1;
  state.booking.calendarMonthOffset = 0;
  state.booking.petId = selectedPet ? selectedPet.id : "";
  state.booking.petName = selectedPet ? (selectedPet.name || "") : "";
  state.booking.petSpecies = selectedPet ? (selectedPet.species || "") : "";
  state.booking.petBreed = selectedPet ? (selectedPet.breed || "") : "";
  state.booking.petAge = selectedPet ? (selectedPet.age || "") : "";
  state.booking.branchId = state.booking.branchId || "cn-tan-binh";
  state.booking.selectedDateIso = firstAvailable ? firstAvailable.iso : "";
  state.booking.date = firstAvailable ? firstAvailable.shortLabel : "";
  state.booking.time = slots.includes(state.booking.time) ? state.booking.time : "09:30";
  state.booking.customerName = isMember() ? (DEFAULT_MEMBER_DATA.name || "") : "";
  state.booking.phone = isMember() ? (memberPhone.length === 10 ? memberPhone : "") : "";
  state.booking.memberPrefilled = isMember();
  state.booking.note = "";
  state.booking.errors = {};
  state.booking.otpVerified = false;
  state.booking.otpInput = "";
  state.booking.otpError = "";
  navigate("booking");
}
function syncMemberBookingInfoIfNeeded() {
  initBookingStateDefaults();
  if (isMember()) {
    if (!state.booking.customerName && DEFAULT_MEMBER_DATA.name) {
      state.booking.customerName = DEFAULT_MEMBER_DATA.name;
    }
    const memberPhone = sanitizeVnPhoneInput(DEFAULT_MEMBER_DATA.phone || "");
    if (!state.booking.phone && memberPhone.length === 10) {
      state.booking.phone = memberPhone;
    }
    state.booking.memberPrefilled = true;
  }
}

function saveCurrentBookingInputs(logicalStep) {
  initBookingStateDefaults();
  if (logicalStep === 2) {
    const petNameEl = document.getElementById("bk-pet-name");
    const petSpeciesEl = document.getElementById("bk-pet-species");
    const petBreedEl = document.getElementById("bk-pet-breed");
    const petAgeEl = document.getElementById("bk-pet-age");
    const petNoteEl = document.getElementById("bk-pet-note");

    if (petNameEl) state.booking.petName = petNameEl.value.trim();
    if (petSpeciesEl) state.booking.petSpecies = petSpeciesEl.value.trim();
    if (petBreedEl) state.booking.petBreed = petBreedEl.value.trim();
    if (petAgeEl) state.booking.petAge = petAgeEl.value.trim();
    if (petNoteEl) state.booking.note = petNoteEl.value.trim();
  } else if (logicalStep === 5) {
    const cusNameEl = document.getElementById("bk-cus-name");
    const cusPhoneEl = document.getElementById("bk-cus-phone");
    const cusNoteEl = document.getElementById("bk-cus-note");

    if (cusNameEl) state.booking.customerName = cusNameEl.value.trim();
    if (cusPhoneEl) state.booking.phone = sanitizeVnPhoneInput(cusPhoneEl.value);
    if (cusNoteEl) state.booking.note = cusNoteEl.value.trim();
  }
}

function validateBookingStep(logicalStep) {
  saveCurrentBookingInputs(logicalStep);
  const errors = {};
  const usingSavedPetCard = isMember() && state.role === "member-saved" && state.booking.petName === "Mây";

  if (logicalStep === 1 && !state.booking.serviceId) {
    errors.serviceId = true;
  }

  if (logicalStep === 2 && !usingSavedPetCard) {
    if (!state.booking.petName) errors.petName = true;
    if (!state.booking.petSpecies || !["Chó", "Mèo"].includes(state.booking.petSpecies)) {
      errors.petSpecies = true;
    }
  }

  if (logicalStep === 5) {
    if (!state.booking.customerName) errors.customerName = true;
    const phoneCheck = validateVnPhone(state.booking.phone);
    if (!phoneCheck.valid) {
      errors.phone = phoneCheck.message;
    } else {
      state.booking.phone = phoneCheck.digits;
    }
  }

  state.booking.errors = errors;
  return Object.keys(errors).length === 0;
}

function productCardHTML(p) {
  const wished = state.wishlist.includes(p.id);
  const soldOut = Boolean(p.outOfStock);
  const activeVar = state.selectedVariants[p.id] || p.variants[0];
  const activePrice = getVariantPrice(p, activeVar);
  return `
    <div class="product-card ${soldOut ? "out-of-stock" : ""}">
      <div class="product-thumb" onclick="navigate('product-detail',{id:'${p.id}'})">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" />
        <div class="product-badges">
          <span class="p-badge ${soldOut ? "sold-out" : ""}">${soldOut ? "HẾT HÀNG" : escapeHtml(p.badge)}</span>
          ${!soldOut && p.stockNote !== "Còn hàng" ? `<span class="p-stock">${escapeHtml(p.stockNote)}</span>` : ""}
        </div>
        <button class="wish-btn ${wished ? "active" : ""}" onclick="event.stopPropagation();toggleWish('${p.id}')" title="Yêu thích">${wished ? svgIcon("heartFill") : svgIcon("heart")}</button>
      </div>
      <div class="product-body">
        <div class="product-name" onclick="navigate('product-detail',{id:'${p.id}'})">${escapeHtml(p.name)}</div>
        <div style="font-size:13px;color:var(--orange);font-weight:800;">${svgIcon("star")} ${p.rating} <span class="muted">(${p.reviews})</span></div>
        <div class="variant-row">
          ${p.variants.map((v, i) => `
            <button type="button" class="variant-chip ${activeVar === v ? "active" : ""}" data-pid="${p.id}" data-vidx="${i}" onclick="event.stopPropagation();state.selectedVariants[this.dataset.pid]=PETONE_DATA.products.find(x=>x.id===this.dataset.pid).variants[Number(this.dataset.vidx)];render()">${escapeHtml(v)}</button>
          `).join("")}
        </div>
        <div class="price-text">${fmtVND(activePrice)}</div>
        <div class="product-actions">
          ${soldOut
            ? `<button class="btn btn-sm btn-disabled" style="flex:1;" disabled>Tạm hết hàng</button>`
            : `<button class="btn btn-orange btn-sm" style="flex:1;" onclick="addToCart('${p.id}',1,true)">Mua ngay</button>
               <button class="btn btn-outline btn-sm" onclick="addToCart('${p.id}',1,false)" title="Thêm vào giỏ">${svgIcon("cart")}</button>`}
        </div>
      </div>
    </div>`;
}

/* =========================================================
   4. RENDER CÁC TRANG
   ========================================================= */
function render() {
  const view = document.getElementById("app-view");
  if (!view) return;
  const pages = {
    home: renderHome,
    shop: renderShop,
    "product-detail": renderProductDetail,
    checkout: renderCheckout,
    "order-success": renderOrderSuccess,
    "order-tracking": renderOrderTracking,
    services: renderServices,
    booking: renderBooking,
    "booking-success": renderBookingSuccess,
    "booking-detail": renderBookingDetail,
    "service-detail": renderServiceDetail,
    knowledge: renderKnowledge,
    "article-detail": renderArticleDetail,
    support: renderSupport,
    about: renderAbout,
    lookup: renderLookup,
    account: renderAccount,
  };
  view.innerHTML = (pages[state.page] || renderHome)();
  bindGlobalPhoneInputs();
}

function renderHome() {
  const homeCats = ["Thức ăn", "Bánh thưởng", "Đồ chơi", "Phụ kiện", "Chăm sóc"];
  const filtered = PETONE_DATA.products
    .filter(p => (state.homeCat === "Thức ăn" ? true : p.category === state.homeCat))
    .slice(0, 4);

  return `
    <section class="hero-wrap">
      <div class="container hero-grid">
        <div>
          <span class="pill-tag">${svgIcon("sparkle")} NGƯỜI BẠN ĐỒNG HÀNH CỦA THÚ CƯNG</span>
          <h1 class="hero-title">Yêu thương trọn vẹn.<br>Chăm sóc mỗi ngày.</h1>
          <p class="hero-desc">Từ những món đồ yêu thích đến dịch vụ chăm sóc tận tâm, PetOne đồng hành cùng bạn trong từng khoảnh khắc bên thú cưng.</p>
          <div class="hero-btns">
            <button class="btn btn-orange" onclick="navigate('shop')">Mua sắm ngay ${svgIcon("arrowRight")}</button>
            <button class="btn btn-outline" onclick="startBooking(null)">Đặt lịch chăm sóc</button>
          </div>
          <div class="hero-rating">
            <span>${svgIcon("paw")}</span>
            <div><strong>4.9/5</strong><div class="muted" style="font-size:12px;">từ khách hàng yêu thú cưng</div></div>
          </div>
        </div>
        <div class="hero-media">
          <img src="images/hero-dog.jpg" alt="Thú cưng PetOne" class="hero-img" />
          <div class="hero-float-card hero-float-top"><span>${svgIcon("heartFill", "color:var(--blue);")}</span><div><strong>Chăm sóc bằng yêu thương</strong><div class="muted" style="font-size:11px;">Nhẹ nhàng & tận tâm</div></div></div>
          <div class="hero-float-card hero-float-bottom">
            <span style="width:32px;height:32px;border-radius:10px;background:var(--lime);display:flex;align-items:center;justify-content:center;">${svgIcon("calendar")}</span>
            <div><strong>Lịch hẹn của Mây</strong><div class="muted" style="font-size:11px;">09:30 · Thứ Bảy</div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <span class="eyebrow">MỌI ĐIỀU BÉ CẦN</span>
        <h2 class="section-title" style="margin-bottom:8px;">Một PetOne, trọn vẹn yêu thương</h2>
        <p class="muted" style="margin-bottom:28px;">Mua sắm tiện lợi, chăm sóc chuyên nghiệp và kiến thức đáng tin cậy trong một trải nghiệm liền mạch.</p>
        <div class="grid-3">
          <div class="pillar-card pillar-orange" onclick="navigate('shop')" style="cursor:pointer;">
            <div><div class="pillar-icon">${svgIcon("bag")}</div><h3>Mua sắm</h3><p style="font-size:14px;margin-top:6px;">Mọi món đồ cần thiết cho người bạn nhỏ.</p></div>
            <strong>KHÁM PHÁ SẢN PHẨM ${svgIcon("arrowRight")}</strong>
          </div>
          <div class="pillar-card pillar-blue" onclick="navigate('services')" style="cursor:pointer;">
            <div><div class="pillar-icon" style="color:var(--blue);">${svgIcon("heart")}</div><h3>Dịch vụ</h3><p style="font-size:14px;margin-top:6px;opacity:0.9;">Chăm sóc tận tâm, bé luôn khỏe và vui.</p></div>
            <strong>ĐẶT LỊCH NGAY ${svgIcon("arrowRight")}</strong>
          </div>
          <div class="pillar-card pillar-lime" onclick="navigate('knowledge')" style="cursor:pointer;">
            <div><div class="pillar-icon">${svgIcon("sparkle")}</div><h3>Kiến thức</h3><p style="font-size:14px;margin-top:6px;">Hướng dẫn thực tế để hiểu và chăm bé tốt hơn.</p></div>
            <strong>KHÁM PHÁ KIẾN THỨC ${svgIcon("arrowRight")}</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-cream">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">GỢI Ý CHO BÉ</span>
            <h2 class="section-title">Bé cưng thích gì hôm nay?</h2>
            <p class="muted">Những món đồ nhỏ, niềm vui lớn.</p>
          </div>
          <button class="btn btn-ghost" onclick="navigate('shop')">Xem tất cả ${svgIcon("arrowRight")}</button>
        </div>
        <div class="tabs-row">
          ${homeCats.map(c => `<button class="tab-pill ${state.homeCat === c ? "active" : ""}" onclick="state.homeCat='${c}';render()">${c}</button>`).join("")}
        </div>
        <div class="grid-4">${filtered.map(productCardHTML).join("")}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">CHĂM SÓC MỖI NGÀY</span>
            <h2 class="section-title">Yêu thương trọn vẹn, chăm sóc mỗi ngày</h2>
            <p class="muted">Dịch vụ rõ ràng, lịch hẹn chủ động và trải nghiệm được thiết kế riêng cho từng bé.</p>
          </div>
          <button class="btn btn-orange" onclick="startBooking(null)">Đặt lịch chăm sóc</button>
        </div>
        <div class="grid-3">
          ${PETONE_DATA.services.slice(0, 3).map(s => `
            <div class="service-card">
              <img src="${s.image}" alt="${escapeHtml(s.name)}" />
              <div class="service-body">
                <div class="service-meta"><span class="text-blue">${escapeHtml(s.priceText)}</span><span class="muted">${svgIcon("clock")} ${escapeHtml(s.duration)}</span></div>
                <h3>${escapeHtml(s.name)}</h3>
                <p class="muted" style="font-size:14px;">${escapeHtml(s.desc)}</p>
                <button class="btn btn-outline btn-full" style="margin-top:auto;" onclick="navigate('service-detail',{id:'${s.id}'})">Xem dịch vụ & Đặt lịch</button>
              </div>
            </div>`).join("")}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:18px;border-top:1px solid var(--border);flex-wrap:wrap;gap:10px;">
          <span class="muted" style="font-size:14px;">${svgIcon("pin")} 3 chi nhánh PetOne tại TP. Hồ Chí Minh</span>
          <button class="btn btn-ghost" onclick="navigate('about')">Xem tất cả chi nhánh ${svgIcon("arrowRight")}</button>
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container grid-2" style="align-items:center;">
        <div>
          <span class="pill-tag">ĐƠN GIẢN TRONG 5 BƯỚC</span>
          <h2 style="font-size:42px;font-weight:900;line-height:1.12;margin:16px 0;">Lịch hẹn phù hợp, chỉ vài chạm là xong</h2>
          <p style="color:#9ca3af;margin-bottom:24px;">Chủ động chọn dịch vụ, chi nhánh và khung giờ phù hợp với lịch của bạn.</p>
          <button class="btn btn-orange" onclick="startBooking(null)">Đặt lịch ngay ${svgIcon("arrowRight")}</button>
        </div>
        <div>
          ${[
            ["01", "Chọn dịch vụ", "Chọn gói spa, vệ sinh hoặc lưu trú phù hợp với nhu cầu của bé."],
            ["02", "Chọn thú cưng", "Dùng hồ sơ đã lưu hoặc nhập nhanh thông tin bé nếu là khách vãng lai."],
            ["03", "Chọn chi nhánh", "Chọn cơ sở PetOne gần bạn nhất tại TP. Hồ Chí Minh."],
            ["04", "Chọn ngày & giờ", "Chủ động khung giờ rảnh, giảm thời gian chờ đợi."],
            ["05", "Xác nhận lịch hẹn", "Nhận mã lịch hẹn rõ ràng để theo dõi tiến trình chăm sóc."]
          ].map((st, idx) => {
            const isOpen = state.homeStepOpen === idx;
            return `
              <div class="step-item ${isOpen ? "open" : ""}" onclick="toggleAccordion('homeStepOpen', ${idx})">
                <div class="step-head">
                  <div style="display:flex;gap:16px;"><span class="step-num">${st[0]}</span><span>${st[1]}</span></div>
                  <span>${isOpen ? "↑" : "↓"}</span>
                </div>
                <div class="step-desc">${st[2]}</div>
              </div>`;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">KIẾN THỨC THÚ CƯNG</span>
            <h2 class="section-title">Kiến thức cho thú cưng khỏe mạnh, hạnh phúc hơn</h2>
            <p class="muted">Các chủ đề được biên tập rõ ràng, có ngày cập nhật và nguồn tham khảo minh bạch.</p>
          </div>
          <button class="btn btn-ghost" onclick="navigate('knowledge')">Khám phá tất cả kiến thức ${svgIcon("arrowRight")}</button>
        </div>
        <div class="grid-3">
          ${PETONE_DATA.articles.slice(0, 3).map(a => `
            <div class="card" style="padding:0;overflow:hidden;cursor:pointer;display:flex;" onclick="navigate('article-detail',{id:'${a.id}'})">
              <img src="${a.image}" alt="${escapeHtml(a.title)}" style="width:120px;object-fit:cover;flex-shrink:0;" />
              <div style="padding:16px;">
                <span style="font-size:11px;font-weight:800;color:var(--blue);">${escapeHtml(a.category)} · ${escapeHtml(a.pet)}</span>
                <h4 style="margin:6px 0 8px;font-size:15px;">${escapeHtml(a.title)}</h4>
                <span class="muted" style="font-size:12px;">${escapeHtml(a.readTime)} ${svgIcon("arrowRight")}</span>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="lime-strip">
      <div class="container lime-grid">
        <div class="lime-item"><div class="lime-ico">${svgIcon("bag")}</div><div><strong>Sản phẩm chọn lọc</strong><div style="font-size:13px;">Thông tin rõ ràng, dễ lựa chọn.</div></div></div>
        <div class="lime-item"><div class="lime-ico">${svgIcon("heart")}</div><div><strong>Chăm sóc tận tâm</strong><div style="font-size:13px;">Quy trình minh bạch từng dịch vụ.</div></div></div>
        <div class="lime-item"><div class="lime-ico">${svgIcon("calendar")}</div><div><strong>Đặt lịch thuận tiện</strong><div style="font-size:13px;">Chủ động thời gian vài bước.</div></div></div>
        <div class="lime-item"><div class="lime-ico">${svgIcon("paw")}</div><div><strong>Hồ sơ riêng từng bé</strong><div style="font-size:13px;">Lưu thông tin chăm sóc phù hợp.</div></div></div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div class="cta-banner-text">
            <span class="eyebrow">HAPPY PETS, HAPPY PEOPLE</span>
            <h2 class="section-title">Hành trình yêu thương bắt đầu từ những điều nhỏ nhất</h2>
            <p class="muted">PetOne ở đây để mỗi ngày bên bé trở nên nhẹ nhàng và nhiều niềm vui hơn.</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn btn-orange" onclick="navigate('about')">Khám phá PetOne</button>
              <button class="btn btn-blue" onclick="startBooking(null)">Đặt lịch ngay</button>
            </div>
          </div>
          <img src="images/cta-pets.jpg" alt="PetOne CTA" />
        </div>
      </div>
    </section>`;
}

function renderShop() {
  const cats = ["Thức ăn", "Bánh thưởng", "Đồ chơi", "Phụ kiện", "Vệ sinh", "Chăm sóc"];
  const perPage = 9;
  const q = normalizeViText(state.shopSearch);

  let list = PETONE_DATA.products.filter(p => {
    const okSearch = !q || normalizeViText(`${p.name} ${p.category} ${p.petType}`).includes(q);
    const okCat = !state.shopCats.length || state.shopCats.includes(p.category);
    return okSearch && okCat;
  });

  if (state.shopSort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.shopSort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  list = [...list].sort((a, b) => (a.outOfStock ? 1 : 0) - (b.outOfStock ? 1 : 0));

  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (!state.shopPage || state.shopPage > totalPages) state.shopPage = 1;
  const startIdx = (state.shopPage - 1) * perPage;
  const pagedList = list.slice(startIdx, startIdx + perPage);

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#home" onclick="navigate('home');return false;">Trang chủ</a> / <span>Mua sắm</span></div>
      <div class="section-head">
        <div>
          <span class="eyebrow">PETONE SHOP</span>
          <h1 class="page-hero-title">Mua sắm cho bé</h1>
          <p class="muted">Danh mục toàn diện từ dinh dưỡng, đồ chơi đến phụ kiện và sản phẩm chăm sóc hằng ngày.</p>
        </div>
        <span class="pill-tag" style="padding:10px 18px;font-size:15px;">${list.length} Sản phẩm chọn lọc</span>
      </div>

      <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap;">
        <div style="flex:1;min-width:240px;position:relative;display:flex;align-items:center;">
          <span style="position:absolute;left:14px;color:var(--muted);pointer-events:none;">${svgIcon("search")}</span>
          <input id="shop-search-input" type="text" value="${escapeHtml(state.shopSearch)}"
                 placeholder="Tìm thức ăn, đồ chơi, phụ kiện..."
                 oninput="handleShopSearchInput(this.value)"
                 style="width:100%;padding:12px 16px 12px 40px;border:1px solid var(--border);border-radius:12px;background:#fff;" />
        </div>
        <select onchange="state.shopCats=this.value?[this.value]:[];state.shopPage=1;render()" style="padding:12px 16px;border:1px solid var(--border);border-radius:12px;background:#fff;font-weight:700;">
          <option value="" ${!state.shopCats.length ? "selected" : ""}>Tất cả danh mục</option>
          ${cats.map(c => `<option value="${c}" ${state.shopCats.length === 1 && state.shopCats[0] === c ? "selected" : ""}>${c}</option>`).join("")}
        </select>
        <select onchange="state.shopSort=this.value;state.shopPage=1;render()" style="padding:12px 16px;border:1px solid var(--border);border-radius:12px;background:#fff;font-weight:700;">
          <option value="popular" ${state.shopSort === "popular" ? "selected" : ""}>Phổ biến</option>
          <option value="price-asc" ${state.shopSort === "price-asc" ? "selected" : ""}>Giá tăng dần</option>
          <option value="price-desc" ${state.shopSort === "price-desc" ? "selected" : ""}>Giá giảm dần</option>
        </select>
      </div>

      <div class="shop-layout">
        <aside class="filter-box">
          <h3 style="margin-bottom:8px;">Bộ lọc</h3>
          <div class="filter-group">
            <strong style="font-size:13px;">Danh mục sản phẩm</strong>
            ${cats.map(c => `
              <label class="filter-check">
                <input type="checkbox" ${state.shopCats.includes(c) ? "checked" : ""} onchange="toggleShopCat('${c}')" />
                <span>${c}</span>
              </label>`).join("")}
          </div>
          <button class="btn btn-outline btn-full btn-sm" style="margin-top:14px;" onclick="state.shopCats=[];state.shopSearch='';state.shopPage=1;render()">Xoá tất cả bộ lọc</button>
        </aside>

        <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;padding-right:52px;">
            <p class="muted" style="font-size:12.5px;margin:0;">Hiển thị ${pagedList.length} / ${list.length} sản phẩm</p>
            <span class="muted" style="font-size:12.5px;font-weight:700;">Trang ${state.shopPage}/${totalPages}</span>
          </div>

          <div class="grid-3">${pagedList.map(productCardHTML).join("")}</div>

          ${totalPages > 1 ? `
            <div class="pagination-row">
              <button class="page-btn" ${state.shopPage === 1 ? "disabled" : ""} onclick="changeShopPage(${state.shopPage - 1})">${svgIcon("arrowLeft")} Trước</button>
              ${Array.from({ length: totalPages }, (_, idx) => idx + 1).map(num => `
                <button class="page-btn ${state.shopPage === num ? "active" : ""}" onclick="changeShopPage(${num})">${num}</button>
              `).join("")}
              <button class="page-btn" ${state.shopPage === totalPages ? "disabled" : ""} onclick="changeShopPage(${state.shopPage + 1})">Sau ${svgIcon("arrowRight")}</button>
            </div>` : ""}
        </div>
      </div>
    </div>`;
}
function changeShopPage(page) {
  state.shopPage = page;
  render();
  window.scrollTo({ top: 180, behavior: "smooth" });
}

function toggleShopCat(cat) {
  if (state.shopCats.includes(cat)) state.shopCats = state.shopCats.filter(c => c !== cat);
  else state.shopCats.push(cat);
  state.shopPage = 1;
  render();
}

function renderProductDetail() {
  const p = PETONE_DATA.products.find(x => x.id === state.params.id) || PETONE_DATA.products[0];
  const activeVar = state.selectedVariants[p.id] || p.variants[0];
  const activePrice = getVariantPrice(p, activeVar);
  const soldOut = Boolean(p.outOfStock);
  const qty = state.pdQty || 1;
  const activeTab = state.pdTab || "desc";
  const galleryImgs = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.image];
  const mainImg = state.pdImg && galleryImgs.includes(state.pdImg) ? state.pdImg : galleryImgs[0];

  const usageByCat = {
    "Thức ăn": [
      "Chia khẩu phần theo cân nặng, độ tuổi và mức độ vận động của bé.",
      "Luôn chuẩn bị sẵn nước sạch bên cạnh khay ăn.",
      "Bảo quản nơi khô ráo, đậy kín sau khi mở bao bì hoặc lon."
    ],
    "Bánh thưởng": [
      "Dùng làm phần thưởng khi huấn luyện hoặc tương tác hằng ngày (không thay thế bữa chính).",
      "Điều chỉnh lượng thức ăn chính tương ứng để giữ cân nặng ổn định cho bé."
    ],
    "Đồ chơi": [
      "Chọn kích thước phù hợp với lực cắn và vóc dáng thú cưng.",
      "Kiểm tra độ bền định kỳ và theo dõi bé trong những lần chơi đầu."
    ],
    "Phụ kiện": [
      "Ướm thử và điều chỉnh độ vừa vặn để bé thoải mái khi di chuyển hoặc ăn uống.",
      "Vệ sinh thường xuyên để giữ không gian ăn ở sạch sẽ."
    ],
    "Vệ sinh": [
      "Dùng lượng vừa đủ theo hướng dẫn từng loại, giữ khu vực sử dụng thông thoáng.",
      "Thay mới định kỳ để đảm bảo vệ sinh và hạn chế mùi."
    ],
    "Chăm sóc": [
      "Làm ướt lông bằng nước ấm phù hợp, thoa lượng vừa đủ và massage nhẹ nhàng.",
      "Xả sạch hoàn toàn và sấy khô kỹ trước khi cho bé ra ngoài."
    ]
  };

  const guides = usageByCat[p.category] || [
    "Chọn đúng kích thước hoặc quy cách phù hợp với bé trước khi sử dụng.",
    "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.",
    "Theo dõi phản ứng của bé trong quá trình sử dụng."
  ];

  const sampleReviewsByCat = {
    "Thức ăn": [
      { author: "Linh Nguyễn", meta: "Đã mua · Quy cách " + (p.variants[0] || "Tiêu chuẩn"), text: "Mùi thơm dễ chịu, bé nhà mình ăn hết khẩu phần nhanh và không bị kén như trước." },
      { author: "Khoa Trần", meta: "Đã mua hàng", text: "Đóng gói chắc chắn, thông tin quy cách rõ ràng, giao hàng nhanh." }
    ],
    "Bánh thưởng": [
      { author: "Thuỳ Dương", meta: "Đã mua hàng", text: "Viên/thanh vừa miệng, dùng làm phần thưởng tập lệnh rất hiệu quả." },
      { author: "Minh Quân", meta: "Đã mua hàng", text: "Bé rất thích, mình chỉ chia lượng vừa phải mỗi ngày để giữ dáng cho bé." }
    ],
    "Phụ kiện": [
      { author: "Linh Nguyễn", meta: "Đã mua hàng", text: "Kiểu dáng gọn gàng, chất liệu dễ vệ sinh và dùng bền." },
      { author: "Khoa Trần", meta: "Đã mua hàng", text: "Kích thước đúng mô tả, bé làm quen nhanh không bị vướng víu." }
    ]
  };

  const reviewsList = sampleReviewsByCat[p.category] || [
    { author: "Linh Nguyễn", meta: "Đã mua hàng", text: "Sản phẩm đúng mô tả, đóng gói gọn gàng và bé nhà mình làm quen rất nhanh." },
    { author: "Khoa Trần", meta: "Đã mua hàng", text: "Chất lượng ổn định, tư vấn quy cách rõ ràng, mình sẽ cân nhắc mua thêm." }
  ];

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#shop" onclick="navigate('shop');return false;">Mua sắm</a> / <span>${escapeHtml(p.category)}</span> / <span>${escapeHtml(p.name)}</span></div>
      <div class="pd-top-grid">
        <div class="pd-gallery">
          <div class="pd-thumbs">
            ${galleryImgs.map((img, i) => `
              <button type="button" class="pd-thumb-btn ${mainImg === img ? "active" : ""}" data-idx="${i}" onclick="state.pdImg=this.dataset.img;render()" data-img="${img}">
                <img src="${img}" alt="${escapeHtml(p.name)}" />
              </button>`).join("")}
          </div>
          <div class="pd-main-img-wrap">
            <img src="${mainImg}" alt="${escapeHtml(p.name)}" />
            <div class="product-badges" style="top:22px;left:22px;">
              <span class="p-badge ${soldOut ? "sold-out" : ""}">${soldOut ? "HẾT HÀNG" : escapeHtml(p.badge)}</span>
            </div>
          </div>
        </div>

        <div>
          <span class="eyebrow">${escapeHtml(p.category.toUpperCase())} · DÀNH CHO ${escapeHtml(p.petType.toUpperCase())}</span>
          <h1 class="page-hero-title" style="font-size:34px;">${escapeHtml(p.name)}</h1>
          <div style="display:flex;align-items:baseline;gap:12px;margin:10px 0 6px;flex-wrap:wrap;">
            <span class="price-text" style="font-size:30px;">${fmtVND(activePrice)}</span>
            ${p.oldPrice ? `<span class="muted" style="text-decoration:line-through;font-size:14px;">${fmtVND(p.oldPrice)}</span>` : ""}
            <span class="muted" style="font-size:12px;">· Giá theo quy cách đã chọn</span>
          </div>
          <p class="muted" style="font-size:14px;margin-bottom:20px;">${escapeHtml(p.desc)}</p>

          <div style="margin-bottom:18px;">
            <strong style="font-size:13px;display:block;margin-bottom:8px;">Kích thước / Quy cách</strong>
            <div class="variant-row">
              ${p.variants.map((v, i) => `
                <button type="button" class="variant-chip ${activeVar === v ? "active" : ""}" style="padding:8px 16px;"
                        data-pid="${p.id}" data-vidx="${i}"
                        onclick="state.selectedVariants[this.dataset.pid]=PETONE_DATA.products.find(x=>x.id===this.dataset.pid).variants[Number(this.dataset.vidx)];render()">${escapeHtml(v)}</button>`).join("")}
            </div>
          </div>

          <div class="pd-qty-row">
            <strong style="font-size:13px;">Số lượng</strong>
            <div class="qty-box">
              <button type="button" onclick="state.pdQty=Math.max(1,(state.pdQty||1)-1);render()">-</button>
              <span>${qty}</span>
              <button type="button" onclick="state.pdQty=(state.pdQty||1)+1;render()">+</button>
            </div>
          </div>

          <div style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
            ${soldOut
              ? `<button type="button" class="btn btn-disabled" style="flex:1;" disabled>Tạm hết hàng</button>`
              : `<button type="button" class="btn btn-orange" style="flex:1;" onclick="addToCart('${p.id}',${qty},true,state.selectedVariants['${p.id}']||null)">Mua ngay</button>
                 <button type="button" class="btn btn-outline" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;" onclick="addToCart('${p.id}',${qty},false,state.selectedVariants['${p.id}']||null)">${svgIcon("bag", 16)} Thêm vào giỏ</button>`}
          </div>

          <div style="background:var(--cream);padding:16px 18px;border-radius:16px;font-size:13.5px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">${svgIcon("check", 15)} <span>Quy cách đang chọn: <strong>${escapeHtml(activeVar)}</strong></span></div>
            <div style="display:flex;align-items:center;gap:8px;">${svgIcon("cart", 15)} <span>Miễn phí giao hàng tiêu chuẩn cho đơn từ 499.000đ</span></div>
            <div style="display:flex;align-items:center;gap:8px;">${svgIcon("heart", 15)} <span>Hỗ trợ tư vấn chọn sản phẩm phù hợp từng bé</span></div>
          </div>
        </div>
      </div>

      <div class="pd-tab-bar">
        <button type="button" class="pd-tab-btn ${activeTab === "desc" ? "active" : ""}" onclick="state.pdTab='desc';render()">Mô tả</button>
        <button type="button" class="pd-tab-btn ${activeTab === "specs" ? "active" : ""}" onclick="state.pdTab='specs';render()">Thông số</button>
        <button type="button" class="pd-tab-btn ${activeTab === "guide" ? "active" : ""}" onclick="state.pdTab='guide';render()">Hướng dẫn sử dụng</button>
      </div>

      <div class="pd-detail-grid">
        <div class="card">
          ${activeTab === "desc" ? `
            <h3 style="margin-bottom:10px;">Điểm nổi bật của sản phẩm</h3>
            <p class="muted" style="font-size:14px;margin-bottom:14px;">${escapeHtml(p.desc)}</p>
            <p class="muted" style="font-size:13.5px;">Phù hợp cho <strong>${escapeHtml(p.petType)}</strong> với các quy cách <strong>${escapeHtml(p.variants.join(", "))}</strong>, dễ dàng lựa chọn theo nhu cầu thực tế của thú cưng.</p>
          ` : activeTab === "specs" ? `
            <h3 style="margin-bottom:12px;">Thông tin chi tiết sản phẩm</h3>
            <p class="muted" style="font-size:14px;margin-bottom:12px;">Mã sản phẩm <strong>${escapeHtml(p.id.toUpperCase())}</strong> thuộc nhóm <strong>${escapeHtml(p.category)}</strong>, dành cho <strong>${escapeHtml(p.petType)}</strong> với các quy cách ${escapeHtml(p.variants.join(", "))}.</p>
            <p class="muted" style="font-size:13.5px;">Giá hiển thị cập nhật theo quy cách/kích thước bạn lựa chọn trước khi thêm vào giỏ hàng.</p>
          ` : `
            <h3 style="margin-bottom:12px;">Hướng dẫn sử dụng & bảo quản</h3>
            <ul class="muted" style="padding-left:18px;font-size:14px;display:flex;flex-direction:column;gap:10px;">
              ${guides.map(g => `<li>${escapeHtml(g)}</li>`).join("")}
            </ul>`}
        </div>

        <aside class="pd-spec-table">
          <div class="pd-spec-row"><span class="muted">Danh mục</span><strong>${escapeHtml(p.category)}</strong></div>
          <div class="pd-spec-row"><span class="muted">Phù hợp</span><strong>${escapeHtml(p.petType)}</strong></div>
          <div class="pd-spec-row"><span class="muted">Tình trạng kho</span><strong>${soldOut ? "Hết hàng" : escapeHtml(p.stockNote || "Còn hàng")}</strong></div>
          <div class="pd-spec-row"><span class="muted">Quy cách</span><strong>${escapeHtml(p.variants.join(", "))}</strong></div>
        </aside>
      </div>

      <div class="card">
        <div class="grid-2" style="align-items:center;">
          <div>
            <span class="eyebrow">ĐÁNH GIÁ KHÁCH HÀNG</span>
            <div style="font-size:40px;font-weight:900;">${p.rating} <span class="muted" style="font-size:20px;">/5</span></div>
            <div style="color:var(--orange);display:flex;gap:2px;margin:4px 0;">${Array(5).fill(svgIcon("star", 16)).join("")}</div>
            <p class="muted" style="font-size:13px;">Dựa trên ${p.reviews} đánh giá từ khách hàng</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${reviewsList.map(r => `
              <div><strong>${escapeHtml(r.author)}</strong> <span class="muted" style="font-size:12px;">· ${escapeHtml(r.meta)}</span><p class="muted" style="font-size:14px;">${escapeHtml(r.text)}</p></div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>`;
}

/* --- THANH TOÁN (CHECKOUT) --- */
const CHECKOUT_LOCATIONS = {
  "TP. Hồ Chí Minh": [
    "Quận 1", "Quận 3", "Quận 4", "Quận 5", "Quận 6", "Quận 7", "Quận 8",
    "Quận 10", "Quận 11", "Quận 12", "Bình Thạnh", "Phú Nhuận", "Tân Bình",
    "Tân Phú", "Gò Vấp", "Bình Tân", "TP. Thủ Đức", "Bình Chánh", "Hóc Môn", "Nhà Bè"
  ],
  "Hà Nội": [
    "Ba Đình", "Hoàn Kiếm", "Đống Đa", "Cầu Giấy", "Hai Bà Trưng",
    "Thanh Xuân", "Tây Hồ", "Hoàng Mai", "Long Biên", "Hà Đông", "Nam Từ Liêm", "Bắc Từ Liêm"
  ],
  "Đà Nẵng": [
    "Hải Châu", "Thanh Khê", "Sơn Trà", "Ngũ Hành Sơn", "Liên Chiểu", "Cẩm Lệ", "Hòa Vang"
  ],
  "Cần Thơ": [
    "Ninh Kiều", "Bình Thủy", "Cái Răng", "Ô Môn", "Thốt Nốt", "Phong Điền"
  ],
  "Hải Phòng": [
    "Hồng Bàng", "Ngô Quyền", "Lê Chân", "Hải An", "Kiến An", "Đồ Sơn", "Dương Kinh"
  ],
  "Bình Dương": [
    "TP. Thủ Dầu Một", "TP. Dĩ An", "TP. Thuận An", "TP. Bến Cát", "TP. Tân Uyên", "Bàu Bàng"
  ],
  "Đồng Nai": [
    "TP. Biên Hòa", "TP. Long Khánh", "Nhơn Trạch", "Trảng Bom", "Long Thành", "Vĩnh Cửu"
  ],
  "Khánh Hòa": [
    "TP. Nha Trang", "TP. Cam Ranh", "TX. Ninh Hòa", "Diên Khánh", "Cam Lâm"
  ],
  "Lâm Đồng": [
    "TP. Đà Lạt", "TP. Bảo Lộc", "Đức Trọng", "Di Linh", "Lâm Hà"
  ],
  "Tỉnh / Thành khác": [
    "Trung tâm Thành phố / Thị xã", "Khu vực Huyện / Xã"
  ]
};

function isCheckoutHCM() {
  const hasSavedAddrs = isMember() && state.addresses.length > 0;
  if (hasSavedAddrs && state.checkout.useSavedAddr) {
    const addr = state.addresses.find(a => a.id === state.checkout.selectedAddrId) || state.addresses[0];
    const norm = normalizeViText(getAddressText(addr));
    return norm.includes("ho chi minh") || norm.includes("hcm") || norm.includes("thu duc");
  }
  return normalizeViText(state.checkout.city) === normalizeViText("TP. Hồ Chí Minh");
}

function getCheckoutShippingOptions(isHCM) {
  if (isHCM) {
    return [
      { id: "Tiết kiệm", label: "Tiết kiệm", fee: 18000, eta: "2–3 ngày (HCM)", disabled: false },
      { id: "Tiêu chuẩn", label: "Tiêu chuẩn", fee: 25000, eta: "1–2 ngày (HCM)", disabled: false },
      { id: "Hoả tốc", label: "Hoả tốc", fee: 40000, eta: "Trong 2–4h (HCM)", disabled: false }
    ];
  }
  return [
    { id: "Tiết kiệm", label: "Tiết kiệm", fee: 25000, eta: "3–5 ngày (Tỉnh)", disabled: false },
    { id: "Tiêu chuẩn", label: "Tiêu chuẩn", fee: 35000, eta: "2–4 ngày (Tỉnh)", disabled: false },
    { id: "Hoả tốc", label: "Hoả tốc", fee: 40000, eta: "Chỉ áp dụng tại TP.HCM", disabled: true }
  ];
}

function syncCheckoutShippingWithLocation() {
  const options = getCheckoutShippingOptions(isCheckoutHCM());
  const current = options.find(o => o.id === state.checkout.shippingLabel && !o.disabled);
  const chosen = current || options[1] || options[0];
  state.checkout.shippingLabel = chosen.id;
  state.checkout.shipping = chosen.fee;
}

function handleCheckoutCityChange(newCity) {
  saveCheckoutStep1Fields();
  state.checkout.city = newCity;
  const districts = CHECKOUT_LOCATIONS[newCity] || [];
  state.checkout.district = districts[0] || "";
  if (state.checkout.step1Errors) delete state.checkout.step1Errors.district;
  syncCheckoutShippingWithLocation();
  render();
}

function saveCheckoutStep1Fields() {
  const nameEl = document.getElementById("co-name");
  const phoneEl = document.getElementById("co-phone");
  const cityEl = document.getElementById("co-city");
  const districtEl = document.getElementById("co-district");
  const wardEl = document.getElementById("co-ward");
  const streetEl = document.getElementById("co-street");
  const noteEl = document.getElementById("co-note");

  if (nameEl) state.checkout.customerName = nameEl.value.trim();
  if (phoneEl) state.checkout.phone = sanitizeVnPhoneInput(phoneEl.value);
  if (cityEl) state.checkout.city = cityEl.value;
  if (districtEl) state.checkout.district = districtEl.value;
  if (wardEl) state.checkout.ward = wardEl.value.trim();
  if (streetEl) state.checkout.street = streetEl.value.trim();
  if (noteEl) state.checkout.note = noteEl.value.trim();
}

function validateCheckoutStep1() {
  saveCheckoutStep1Fields();
  const hasSavedAddrs = isMember() && state.addresses.length > 0;
  const errors = {};

  if (hasSavedAddrs && state.checkout.useSavedAddr) {
    const addr = state.addresses.find(a => a.id === state.checkout.selectedAddrId) || state.addresses[0];
    if (!addr || !addr.receiver || !addr.phone || !getAddressText(addr)) {
      errors.savedAddr = true;
    }
    state.checkout.step1Errors = errors;
    return Object.keys(errors).length === 0;
  }

  if (!state.checkout.customerName) errors.customerName = true;
  const phoneCheck = validateVnPhone(state.checkout.phone);
  if (!phoneCheck.valid) {
    errors.phone = phoneCheck.message;
  } else {
    state.checkout.phone = phoneCheck.digits;
  }
  if (!state.checkout.district) errors.district = true;
  if (!state.checkout.ward) errors.ward = true;
  if (!state.checkout.street) errors.street = true;

  state.checkout.step1Errors = errors;
  return Object.keys(errors).length === 0;
}

function setCheckoutStep(targetStep) {
  if (state.checkout.step === 1 && targetStep > 1) {
    if (!validateCheckoutStep1()) {
      render();
      return;
    }
  } else if (state.checkout.step === 1) {
    saveCheckoutStep1Fields();
  }
  syncCheckoutShippingWithLocation();
  state.checkout.step = Math.max(1, Math.min(3, targetStep));
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextCheckoutStep() {
  if (state.checkout.step === 1 && !validateCheckoutStep1()) {
    render();
    return;
  }
  syncCheckoutShippingWithLocation();
  if (state.checkout.step < 3) {
    state.checkout.step += 1;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function prevCheckoutStep() {
  if (state.checkout.step === 1) saveCheckoutStep1Fields();
  if (state.checkout.step > 1) {
    state.checkout.step -= 1;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function applyCheckoutPromo() {
  const inputEl = document.getElementById("co-promo-input");
  const raw = (inputEl ? inputEl.value : state.checkout.promoInput || "").trim().toUpperCase();
  state.checkout.promoInput = raw;

  if (raw === "PETONEVN") {
    state.checkout.promoCode = "PETONEVN";
    state.checkout.promoMessage = "Đã áp dụng mã giảm giá (giảm 10% tiền hàng).";
  } else {
    state.checkout.promoCode = "";
    state.checkout.promoMessage = "Mã giảm giá không hợp lệ, vui lòng nhập lại.";
  }

  render();
  const nextInput = document.getElementById("co-promo-input");
  if (nextInput) {
    nextInput.focus();
    const len = nextInput.value.length;
    nextInput.setSelectionRange(len, len);
  }
}

function clearCheckoutPromo() {
  state.checkout.promoInput = "";
  state.checkout.promoCode = "";
  state.checkout.promoMessage = "";
  render();
}

function openCheckoutOtpPopup() {
  state.checkout.otpModalOpen = true;
  state.checkout.otpCode = "123456";
  state.checkout.otpError = "";

  let overlay = document.getElementById("petone-otp-popup-box");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "petone-otp-popup-box";
    document.body.appendChild(overlay);
  }

  overlay.style.cssText = [
    "position:fixed", "inset:0", "background:rgba(15,23,42,0.6)",
    "display:flex", "align-items:center", "justify-content:center",
    "z-index:2147483647", "padding:16px"
  ].join(";");

  overlay.onclick = (e) => {
    if (e.target === overlay) closeCheckoutOtpPopup();
  };

  renderCheckoutOtpPopupContent();
  setTimeout(() => document.getElementById("co-modal-otp-input")?.focus(), 20);
}

function closeCheckoutOtpPopup() {
  state.checkout.otpModalOpen = false;
  state.checkout.otpError = "";
  document.getElementById("petone-otp-popup-box")?.remove();
}

function submitCheckoutOtpPopup() {
  const inp = document.getElementById("co-modal-otp-input");
  const code = (inp ? inp.value : state.checkout.otpInput || "").trim();
  state.checkout.otpInput = code;

  if (code === (state.checkout.otpCode || "123456")) {
    state.checkout.otpVerified = true;
    state.checkout.otpError = "";
    closeCheckoutOtpPopup();
    render();
  } else {
    state.checkout.otpVerified = false;
    state.checkout.otpError = "Mã OTP không đúng, vui lòng nhập 123456.";
    renderCheckoutOtpPopupContent();
  }
}

function renderCheckoutOtpPopupContent() {
  const overlay = document.getElementById("petone-otp-popup-box");
  if (!overlay) return;

  const hasSavedAddrs = isMember() && state.addresses.length > 0;
  const activeAddr = hasSavedAddrs && state.checkout.useSavedAddr
    ? (state.addresses.find(a => a.id === state.checkout.selectedAddrId) || state.addresses[0])
    : null;
  const phoneDisplay = escapeHtml((activeAddr ? activeAddr.phone : state.checkout.phone) || "0901234567");

  overlay.innerHTML = `
    <div style="width:100%;max-width:720px;background:#fff;overflow:hidden;border-radius:20px;display:grid;grid-template-columns:0.9fr 1.1fr;box-shadow:0 24px 60px rgba(15,23,42,0.3);position:relative;">
      <div style="background:linear-gradient(160deg,#ff9a52,#f47b7b);padding:24px 20px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;">
        <img src="images/cta-pets.jpg" alt="PetOne"
             style="width:100%;height:185px;object-fit:cover;border-radius:16px;margin-bottom:14px;"
             onerror="this.style.display='none'" />
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.6px;opacity:0.92;margin-bottom:6px;">MỘT TÀI KHOẢN, MỌI HÀNH TRÌNH</div>
          <div style="font-size:20px;font-weight:900;line-height:1.25;margin-bottom:6px;">Chăm bé nhẹ nhàng hơn mỗi ngày</div>
          <div style="font-size:12.5px;opacity:0.95;">Xác thực nhanh số điện thoại để hoàn tất đơn hàng PetOne an toàn.</div>
        </div>
      </div>

      <div style="padding:26px 28px;background:#fff;position:relative;display:flex;flex-direction:column;justify-content:center;">
        <button type="button" onclick="closeCheckoutOtpPopup()" aria-label="Đóng"
                style="position:absolute;top:14px;right:16px;background:transparent;border:none;font-size:18px;cursor:pointer;color:#6b7280;">${svgIcon("close", 18)}</button>

        <div style="font-size:11px;font-weight:800;letter-spacing:0.7px;color:#2864f0;margin-bottom:6px;">XÁC THỰC ĐƠN HÀNG</div>
        <h3 style="font-size:24px;font-weight:900;margin-bottom:8px;color:#111827;">Nhập mã xác thực OTP</h3>
        <p style="font-size:13px;color:#6b7280;margin-bottom:16px;">
          Mã OTP đã được gửi tới <strong>${phoneDisplay}</strong>. Nhập mã để mở khóa nút Đặt hàng ngay.
        </p>

        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
          <label for="co-modal-otp-input" style="font-size:13px;font-weight:800;color:#111827;">Mã OTP (6 chữ số)</label>
          <input id="co-modal-otp-input"
                 type="text"
                 maxlength="6"
                 value="${escapeHtml(state.checkout.otpInput || "")}"
                 placeholder="Nhập mã OTP"
                 oninput="state.checkout.otpInput=this.value.trim();state.checkout.otpError=''"
                 style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:12px;font-size:14px;" />
        </div>

        ${state.checkout.otpError ? `
          <div style="font-size:12.5px;font-weight:700;color:#dc2626;margin-bottom:10px;">${escapeHtml(state.checkout.otpError)}</div>` : ""}

        <button type="button" onclick="submitCheckoutOtpPopup()"
                style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#ff8a24;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">
          Xác nhận mã OTP
        </button>

        <div style="font-size:11.5px;color:#6b7280;margin-top:14px;text-align:center;">
          OTP 123456 chỉ dùng để thử nghiệm prototype, không phải SMS thật
        </div>
      </div>
    </div>`;
}

function handleStep3PrimaryAction(subtotal, shipFee, total) {
  if (!validateCheckoutStep1()) {
    state.checkout.step = 1;
    render();
    return;
  }
  if (!isMember() && !state.checkout.otpVerified) {
    openCheckoutOtpPopup();
    return;
  }
  state.checkout.lastSubtotal = subtotal;
  state.checkout.lastShipFee = shipFee;
  state.checkout.lastTotal = total;
  submitCheckout({ preventDefault() {} });
}

function renderCheckout() {
  const step = state.checkout.step || 1;
  const fallbackProduct = PETONE_DATA.products[0];
  const fallbackVariant = fallbackProduct.variants ? fallbackProduct.variants[0] : "";
  const items = state.cart.length ? state.cart : [
    {
      id: fallbackProduct.id,
      name: fallbackProduct.name,
      image: fallbackProduct.image,
      selectedVariant: fallbackVariant,
      price: fallbackProduct.price,
      qty: 1
    }
  ];

  const isHCM = isCheckoutHCM();
  const shipOptions = getCheckoutShippingOptions(isHCM);
  const activeShipOpt = shipOptions.find(o => o.id === state.checkout.shippingLabel && !o.disabled) || shipOptions[1] || shipOptions[0];
  const currentShipFeeBase = activeShipOpt ? activeShipOpt.fee : (state.checkout.shipping || 25000);

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const discount = state.checkout.promoCode === "PETONEVN" ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipFee = discountedSubtotal >= 499000 ? 0 : currentShipFeeBase;
  const total = discountedSubtotal + shipFee;
  const hasSavedAddrs = isMember() && state.addresses.length > 0;
  const errs = state.checkout.step1Errors || {};

  const cities = Object.keys(CHECKOUT_LOCATIONS);
  const districts = CHECKOUT_LOCATIONS[state.checkout.city] || [];
  const activeAddr = hasSavedAddrs
    ? (state.addresses.find(a => a.id === state.checkout.selectedAddrId) || state.addresses[0])
    : null;

  const stepBarItems = [
    { n: 1, label: "1. Địa chỉ giao hàng" },
    { n: 2, label: "2. Vận chuyển" },
    { n: 3, label: "3. Thanh toán" }
  ];

  const mainActionText = step < 3
    ? "Tiếp tục"
    : (!isMember() && !state.checkout.otpVerified ? "Xác thực OTP" : "Đặt hàng ngay");

  const mainActionClick = step < 3
    ? "nextCheckoutStep()"
    : `handleStep3PrimaryAction(${subtotal}, ${shipFee}, ${total})`;

  return `
    <div class="container">
      <div class="breadcrumb">
        <a href="#shop" onclick="navigate('shop');return false;">Mua sắm</a> /
        <span>Thanh toán</span>
      </div>

      <div class="page-hero-compact" style="margin-bottom:14px;">
        <span class="eyebrow">THANH TOÁN AN TOÀN</span>
        <h1 class="page-hero-title" style="font-size:32px;">Thanh toán đơn hàng</h1>
        <p class="muted" style="font-size:14px;">Hoàn tất lần lượt từng bước để đặt hàng nhanh chóng.</p>
      </div>

      ${!isMember() ? `
        <div class="info-banner" style="margin-bottom:18px;">
          <span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon("bulb", 16)} Bạn đang đặt hàng với tư cách khách mới. Đăng nhập nếu đã có tài khoản PetOne.</span>
          <button type="button" class="btn btn-outline btn-sm" onclick="openAuthModal('otp')">Đăng nhập</button>
        </div>` : ""}

      <div class="card" style="padding:12px 14px;margin-bottom:18px;">
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;align-items:center;">
          ${stepBarItems.map((st) => {
            const isCurrent = step === st.n;
            const isDone = step > st.n;
            return `
              <button type="button"
                      onclick="setCheckoutStep(${st.n})"
                      style="width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;background:${isCurrent ? "var(--cream, #fff2d8)" : "#f9fafb"};border:1px solid ${isCurrent ? "var(--orange, #ff8a24)" : "#e5e7eb"};border-radius:12px;padding:8px 6px;font-weight:800;font-size:11.5px;line-height:1.25;color:${isCurrent || isDone ? "var(--dark, #111827)" : "var(--muted, #6b7280)"};cursor:pointer;">
                <span style="width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;background:${isCurrent ? "var(--orange, #ff8a24)" : isDone ? "var(--blue, #2864f0)" : "#e5e7eb"};color:${isCurrent || isDone ? "#fff" : "#374151"};">
                  ${isDone ? svgIcon("check", 12) : st.n}
                </span>
                <span>${st.label.replace(/^\d+\.\s*/, "")}</span>
              </button>`;
          }).join("")}
        </div>
      </div>

      <div class="checkout-layout">
        <div>
          ${step === 1 ? `
            <div class="card">
              <h3 style="margin-bottom:14px;">1. Chọn địa chỉ nhận hàng</h3>

              ${hasSavedAddrs ? `
                <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
                  <button type="button" class="tab-pill ${state.checkout.useSavedAddr ? "active" : ""}"
                          onclick="state.checkout.useSavedAddr=true;state.checkout.step1Errors={};syncCheckoutShippingWithLocation();render()">Địa chỉ đã lưu</button>
                  <button type="button" class="tab-pill ${!state.checkout.useSavedAddr ? "active" : ""}"
                          onclick="state.checkout.useSavedAddr=false;state.checkout.step1Errors={};syncCheckoutShippingWithLocation();render()">Nhập địa chỉ mới</button>
                </div>

                ${state.checkout.useSavedAddr ? `
                  <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
                    ${state.addresses.map(addr => {
                      const checked = activeAddr && activeAddr.id === addr.id;
                      return `
                        <label class="card" style="padding:14px;cursor:pointer;border-color:${errs.savedAddr ? "#dc2626" : checked ? "var(--blue)" : "var(--border)"};background:${checked ? "#f4f8ff" : "#fff"};">
                          <div style="display:flex;align-items:flex-start;gap:10px;">
                            <input type="radio" name="savedAddr" ${checked ? "checked" : ""}
                                   onchange="state.checkout.selectedAddrId='${addr.id}';state.checkout.step1Errors={};syncCheckoutShippingWithLocation();render()" />
                            <div>
                              <strong>${escapeHtml(addr.label)}</strong> · ${escapeHtml(addr.receiver)} (${escapeHtml(addr.phone)})
                              <div class="muted" style="font-size:13px;margin-top:4px;">${escapeHtml(getAddressText(addr))}</div>
                            </div>
                          </div>
                        </label>`;
                    }).join("")}
                  </div>` : ""}
              ` : ""}

              ${(!hasSavedAddrs || !state.checkout.useSavedAddr) ? `
                <div class="form-grid-2">
                  <div class="form-group">
                    <label>Họ và tên *</label>
                    <input id="co-name" type="text"
                           class="${errs.customerName ? "input-error" : ""}"
                           value="${escapeHtml(state.checkout.customerName || "")}"
                           placeholder="Họ và tên người nhận"
                           oninput="delete state.checkout.step1Errors.customerName;this.classList.remove('input-error')" />
                  </div>
                  <div class="form-group">
                    <label>Số điện thoại * (10 số, bắt đầu bằng 0)</label>
                    <input id="co-phone" type="tel" maxlength="10" inputmode="numeric"
                           class="${errs.phone ? "input-error" : ""}"
                           value="${escapeHtml(state.checkout.phone || "")}"
                           placeholder="0901234567"
                           oninput="state.checkout.phone=sanitizeVnPhoneInput(this.value);this.value=state.checkout.phone;delete state.checkout.step1Errors.phone;this.classList.remove('input-error')" />
                    ${typeof errs.phone === "string" && errs.phone ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(errs.phone)}</div>` : ""}
                  </div>
                  <div class="form-group">
                    <label>Tỉnh / Thành phố *</label>
                    <select id="co-city" onchange="handleCheckoutCityChange(this.value)">
                      ${cities.map(c => `<option value="${c}" ${state.checkout.city === c ? "selected" : ""}>${c}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Quận / Huyện *</label>
                    <select id="co-district"
                            class="${errs.district ? "input-error" : ""}"
                            onchange="state.checkout.district=this.value;delete state.checkout.step1Errors.district;this.classList.remove('input-error')">
                      <option value="">-- Chọn Quận / Huyện --</option>
                      ${districts.map(d => `<option value="${d}" ${state.checkout.district === d ? "selected" : ""}>${d}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Phường / Xã *</label>
                    <input id="co-ward" type="text"
                           class="${errs.ward ? "input-error" : ""}"
                           value="${escapeHtml(state.checkout.ward || "")}"
                           placeholder="Nhập phường / xã"
                           oninput="delete state.checkout.step1Errors.ward;this.classList.remove('input-error')" />
                  </div>
                  <div class="form-group">
                    <label>Đường, số nhà *</label>
                    <input id="co-street" type="text"
                           class="${errs.street ? "input-error" : ""}"
                           value="${escapeHtml(state.checkout.street || "")}"
                           placeholder="Ví dụ: 120 Nguyễn Văn Trỗi"
                           oninput="delete state.checkout.step1Errors.street;this.classList.remove('input-error')" />
                  </div>
                </div>` : ""}

              <div class="form-group" style="margin-top:10px;">
                <label>Ghi chú giao hàng (nếu có)</label>
                <textarea id="co-note" rows="2" placeholder="Lời nhắn cho shipper hoặc lưu ý giao hàng...">${escapeHtml(state.checkout.note || "")}</textarea>
              </div>

              <div style="display:flex;justify-content:flex-start;margin-top:16px;">
                <button type="button" class="btn btn-outline" style="display:inline-flex;align-items:center;gap:6px;" onclick="navigate('shop')">${svgIcon("arrowLeft", 15)} Quay lại mua sắm</button>
              </div>
            </div>` : ""}

          ${step === 2 ? `
            <div class="card">
              <h3 style="margin-bottom:6px;">2. Phương thức vận chuyển</h3>
              <p class="muted" style="font-size:13px;margin-bottom:14px;">
                Khu vực giao: <strong>${isHCM ? "TP. Hồ Chí Minh" : escapeHtml(state.checkout.city || "Tỉnh / Thành khác")}</strong>
              </p>
              <div class="grid-3">
                ${shipOptions.map(opt => {
                  const active = !opt.disabled && activeShipOpt.id === opt.id;
                  return `
                    <div class="option-tile ${active ? "active" : ""}"
                         style="${opt.disabled ? "opacity:0.45;cursor:not-allowed;pointer-events:none;" : ""}"
                         ${opt.disabled ? 'aria-disabled="true"' : `onclick="state.checkout.shipping=${opt.fee};state.checkout.shippingLabel='${opt.id}';render()"`}>
                      <strong>${opt.label}</strong>
                      <div class="muted" style="font-size:12px;margin:4px 0;">${opt.eta}</div>
                      <strong class="text-blue">${opt.disabled ? "Không khả dụng" : discountedSubtotal >= 499000 ? "Miễn phí" : fmtVND(opt.fee)}</strong>
                    </div>`;
                }).join("")}
              </div>

              <div style="display:flex;justify-content:flex-start;margin-top:18px;">
                <button type="button" class="btn btn-outline" style="display:inline-flex;align-items:center;gap:6px;" onclick="prevCheckoutStep()">${svgIcon("arrowLeft", 15)} Quay lại</button>
              </div>
            </div>` : ""}

          ${step === 3 ? `
            <div class="card">
              <h3 style="margin-bottom:14px;">3. Phương thức thanh toán</h3>
              <div class="grid-2">
                ${[
                  { id: "Thanh toán trực tiếp", ico: "cash", desc: "Thanh toán tiền mặt khi nhận hàng" },
                  { id: "Chuyển khoản mã ngân hàng", ico: "bank", desc: "Quét mã QR chuyển khoản ngân hàng" }
                ].map(pm => {
                  const active = state.checkout.payment === pm.id;
                  return `
                    <div class="option-tile ${active ? "active" : ""}"
                         onclick="state.checkout.payment='${pm.id}';render()">
                      <div style="margin-bottom:6px;color:var(--blue);">${svgIcon(pm.ico, 22)}</div>
                      <strong>${pm.id}</strong>
                      <div class="muted" style="font-size:12px;margin-top:4px;">${pm.desc}</div>
                    </div>`;
                }).join("")}
              </div>

              ${state.checkout.payment === "Chuyển khoản mã ngân hàng" ? `
                <div class="card" style="background:var(--cream-soft, #fff9ec);margin-top:16px;padding:16px;">
                  <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
                    <div style="width:136px;height:136px;border-radius:14px;background:#fff;border:1px solid var(--border, #e5e7eb);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:6px;">
                      <img src="images/qr-bank.png" alt="Mã QR chuyển khoản ngân hàng PetOne"
                           style="width:100%;height:100%;object-fit:contain;"
                           onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
                      <div style="display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:11.5px;color:#6b7280;padding:6px;">
                        <strong>Mã QR ngân hàng</strong>
                        <span>images/qr-bank.png</span>
                      </div>
                    </div>
                    <div style="flex:1;min-width:190px;line-height:1.65;font-size:13.5px;">
                      <div><strong>Chủ tài khoản:</strong> CÔNG TY TNHH PETONE</div>
                      <div><strong>Số tài khoản:</strong> 24515062004</div>
                      <div><strong>Ngân hàng:</strong> TP Bank</div>
                    </div>
                  </div>
                </div>` : ""}

              ${!isMember() && state.checkout.otpVerified ? `
                <div style="margin-top:14px;font-size:12.5px;font-weight:700;color:#15803d;display:flex;align-items:center;gap:6px;">
                  ${svgIcon("check", 15)} <span>Đã xác thực OTP thành công, bấm Đặt hàng ngay để hoàn tất.</span>
                </div>` : ""}

              <div style="display:flex;justify-content:flex-start;margin-top:18px;">
                <button type="button" class="btn btn-outline" style="display:inline-flex;align-items:center;gap:6px;" onclick="prevCheckoutStep()">${svgIcon("arrowLeft", 15)} Quay lại</button>
              </div>
            </div>` : ""}
        </div>

        <aside class="card summary-box">
          <h3 style="margin-bottom:12px;">Đơn hàng của bạn</h3>
          ${items.map(it => {
            const p = PETONE_DATA.products.find(x => x.id === (it.id || it.productId)) || PETONE_DATA.products[0];
            const name = it.name || p.name;
            const img = it.image || p.image;
            const variantText = it.selectedVariant || it.variantLabel || it.variant || "";
            return `
              <div class="summary-item">
                <img src="${img}" alt="${escapeHtml(name)}" />
                <div style="flex:1;">
                  <div style="font-size:13px;font-weight:800;">${escapeHtml(name)}</div>
                  <div class="muted" style="font-size:12px;">${variantText ? `${escapeHtml(variantText)} · ` : ""}× ${it.qty}</div>
                </div>
                <strong style="font-size:13px;">${fmtVND(it.price * it.qty)}</strong>
              </div>`;
          }).join("")}

          <div style="margin:12px 0;padding-top:10px;border-top:1px solid #f1f5f9;">
            <label for="co-promo-input" style="display:block;font-size:12.5px;font-weight:800;margin-bottom:6px;">
              Mã giảm giá
            </label>
            <div style="display:flex;gap:8px;">
              <input id="co-promo-input"
                     type="text"
                     value="${escapeHtml(state.checkout.promoInput || "")}"
                     placeholder="Nhập mã giảm giá"
                     oninput="state.checkout.promoInput=this.value.toUpperCase()"
                     style="flex:1;padding:8px 10px;border:1px solid var(--border, #d1d5db);border-radius:10px;font-size:13px;" />
              <button type="button" class="btn btn-outline btn-sm" onclick="applyCheckoutPromo()">Xác nhận</button>
            </div>
            ${state.checkout.promoCode ? `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:12px;color:#15803d;font-weight:700;">
                <span>${escapeHtml(state.checkout.promoMessage)}</span>
                <button type="button" class="btn-ghost btn-sm" style="padding:2px 6px;font-size:11.5px;" onclick="clearCheckoutPromo()">Gỡ</button>
              </div>` : state.checkout.promoMessage ? `
              <div style="font-size:12px;margin-top:6px;color:#dc2626;font-weight:600;">${escapeHtml(state.checkout.promoMessage)}</div>` : ""}
          </div>

          <div class="summary-row"><span>Tạm tính</span><strong>${fmtVND(subtotal)}</strong></div>
          ${discount > 0 ? `
            <div class="summary-row" style="color:#15803d;">
              <span>Giảm giá (10% tiền hàng)</span>
              <strong>-${fmtVND(discount)}</strong>
            </div>` : ""}
          <div class="summary-row"><span>Phí vận chuyển</span><strong>${shipFee === 0 ? "Miễn phí" : fmtVND(shipFee)}</strong></div>
          <div class="summary-row summary-total"><span>Tổng cộng</span><span class="text-blue">${fmtVND(total)}</span></div>

          <button type="button" class="btn btn-orange btn-full" style="margin-top:14px;"
                  onclick="${mainActionClick}">
            ${mainActionText}
          </button>
        </aside>
      </div>
    </div>`;
}

function submitCheckout(e) {
  if (e && e.preventDefault) e.preventDefault();

  const itemsSnapshot = (state.cart || []).map(it => {
    const p = PETONE_DATA.products.find(x => x.id === (it.id || it.productId)) || PETONE_DATA.products[0];
    return {
      productId: it.id || it.productId || p.id,
      name: it.name || p.name,
      image: it.image || p.image,
      variant: it.selectedVariant || it.variantLabel || it.variant || "",
      price: it.price,
      qty: it.qty
    };
  });

  const hasSavedAddrs = isMember() && Array.isArray(state.addresses) && state.addresses.length > 0;
  const activeAddr = hasSavedAddrs && state.checkout.useSavedAddr
    ? (state.addresses.find(a => a.id === state.checkout.selectedAddrId) || state.addresses[0])
    : null;

  const customerName = activeAddr ? activeAddr.receiver : (state.checkout.customerName || "Khách hàng");
  const phone = activeAddr ? sanitizeVnPhoneInput(activeAddr.phone) : sanitizeVnPhoneInput(state.checkout.phone || "");
  const address = activeAddr
    ? getAddressText(activeAddr)
    : [state.checkout.street, state.checkout.ward, state.checkout.district, state.checkout.city].filter(Boolean).join(", ");

  const newOrderId = "PO-" + Math.floor(100000 + Math.random() * 900000);
  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
  const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const rawSub = itemsSnapshot.reduce((s, x) => s + x.price * x.qty, 0);
  const subtotal = state.checkout.lastSubtotal || rawSub;
  const shipFee = state.checkout.lastShipFee ?? (state.checkout.shipping || 0);
  const total = state.checkout.lastTotal || (subtotal + shipFee);
  const firstItem = itemsSnapshot[0] || { name: "Đơn hàng PetOne", qty: 1, image: "images/sp-01-pate-ca-ngu-meo.jpg" };

  const newOrder = {
    id: newOrderId,
    code: newOrderId,
    date: dateStr,
    createdAt: dateStr,
    createdTime: timeStr,
    status: "Đã xác nhận",
    statusClass: "info",
    item: itemsSnapshot.length > 1 ? `${firstItem.name} (+${itemsSnapshot.length - 1} món)` : firstItem.name,
    qty: itemsSnapshot.reduce((s, x) => s + x.qty, 0),
    image: firstItem.image,
    customerName,
    receiver: customerName,
    phone,
    address,
    note: state.checkout.note || "",
    shipping: state.checkout.shippingLabel || "Tiêu chuẩn",
    shippingFee: shipFee,
    payment: state.checkout.payment || "Thanh toán trực tiếp",
    subtotal,
    total,
    items: itemsSnapshot
  };

  state.checkout.lastOrderId = newOrderId;
  state.checkout.lastOrder = newOrder;
  state.selectedOrder = newOrder;
  state.selectedOrderId = newOrder.id;
  state.trackingOrderId = newOrder.id;
  if (state.checkout) {
    state.checkout.lastOrder = newOrder;
    state.checkout.lastOrderId = newOrder.id;
    state.checkout.trackingOrderId = newOrder.id;
    state.checkout.viewOrderId = newOrder.id;
    state.checkout._fromNewOrder = true;
  }

  if (!Array.isArray(state.orders)) state.orders = [];
  state.orders.unshift(newOrder);

  state.checkout.step = 1;
  state.checkout.otpVerified = false;
  state.checkout.otpInput = "";
  state.checkout.promoCode = "";
  state.checkout.promoInput = "";
  state.checkout.promoMessage = "";

  state.cart = [];
  updateCartBadge();
  navigate("order-success");
  launchFireworks();
}

function renderOrderSuccess() {
  return `
    <div class="container" style="max-width:760px;padding-top:36px;">
      <div class="card" style="text-align:center;padding:40px 28px;">
        <div style="width:56px;height:56px;border-radius:50%;background:var(--success-bg);color:var(--success-text);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">${svgIcon("check", 26)}</div>
        <span class="eyebrow">ĐẶT HÀNG THÀNH CÔNG</span>
        <h1 class="page-hero-title">Đơn hàng đã được xác nhận</h1>
        <p class="muted" style="margin-bottom:24px;">Mã đơn hàng #${escapeHtml(state.checkout.lastOrderId)}</p>
        <div style="background:#f8f9fb;border-radius:16px;padding:18px;text-align:left;max-width:520px;margin:0 auto 24px;font-size:14px;">
          <div style="display:flex;justify-content:space-between;padding:6px 0;"><span class="muted">Giao hàng</span><strong>${escapeHtml(state.checkout.shippingLabel)}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:6px 0;"><span class="muted">Thanh toán</span><strong>${escapeHtml(state.checkout.payment)}</strong></div>
        </div>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-orange" onclick="navigate('order-tracking')">Theo dõi đơn hàng</button>
          <button class="btn btn-outline" onclick="navigate('shop')">Tiếp tục mua sắm</button>
        </div>
        ${!isMember() ? `
          <div class="member-upsell">
            <span class="eyebrow">DÀNH CHO BẠN</span>
            <h3 style="margin-bottom:10px;">Trở thành thành viên PetOne ngay hôm nay!</h3>
            <div class="grid-2" style="gap:8px;font-size:13px;margin-bottom:16px;">
              <div>• Theo dõi đơn hàng và lịch chăm sóc dễ dàng.</div>
              <div>• Lưu địa chỉ giao hàng.</div>
              <div>• Lưu hồ sơ thú cưng.</div>
              <div>• Mua sắm và đặt lịch nhanh chóng hơn.</div>
            </div>
            <div style="display:flex;gap:12px;align-items:center;">
              <button class="btn btn-orange btn-sm" onclick="openAuthModal('otp')">Tạo tài khoản ngay</button>
              <button class="btn btn-ghost btn-sm" onclick="navigate('home')">Để sau</button>
            </div>
          </div>` : ""}
      </div>
    </div>`;
}
function extractDeliveryAreaHint(addressText) {
  const raw = String(addressText || "").trim();
  if (!raw) return "khu vực giao nhận của bạn";

  // Tìm cụm Quận / Huyện / TP. Thủ Đức nếu có trong địa chỉ
  const districtMatch = raw.match(/(Quận\s+[^,]+|Huyện\s+[^,]+|TP\.?\s*Thủ Đức|Thành phố Thủ Đức)/i);
  if (districtMatch) {
    return districtMatch[1].trim();
  }

  // Fallback: lấy vế gần cuối địa chỉ (trước tỉnh/thành nếu có dấu phẩy)
  const parts = raw.split(",").map(p => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 2];
  }
  return parts[0] || "khu vực giao nhận của bạn";
}

function getTransitLocationDetail(ord, currentStepIdx) {
  const areaHint = extractDeliveryAreaHint(ord.address);

  if (currentStepIdx < 2) {
    return {
      currentHub: "Kho PetOne & Trung tâm điều phối",
      nearAreaText: `Đang chuẩn bị tuyến giao về ${areaHint}`,
      stepDesc: `Đang chờ bàn giao cho đơn vị vận chuyển tuyến ${areaHint}.`
    };
  }

  if (currentStepIdx === 2) {
    return {
      currentHub: `Bưu cục trung chuyển gần ${areaHint}`,
      nearAreaText: `Xe giao hàng đang di chuyển gần khu vực ${areaHint}`,
      stepDesc: `Đang trên đường tới ${areaHint} — shipper sắp liên hệ trước khi giao.`
    };
  }

  return {
    currentHub: `Đã tới điểm giao tại ${areaHint}`,
    nearAreaText: `Đã giao thành công tại ${areaHint}`,
    stepDesc: `Đơn hàng đã được giao thành công đến địa chỉ tại ${areaHint}.`
  };
}
function resolveTrackingOrder() {
  if (state.checkout && state.checkout._fromNewOrder && state.checkout.lastOrder && typeof state.checkout.lastOrder === "object") {
    return state.checkout.lastOrder;
  }

  const allOrders = [
    ...(Array.isArray(state.orders) ? state.orders : []),
    ...(Array.isArray(DEFAULT_MEMBER_DATA?.orders) ? DEFAULT_MEMBER_DATA.orders : []),
    ...(Array.isArray(state.guestOrders) ? state.guestOrders : [])
  ];

  const hashStr = String(window.location.hash || "");
  const hashOrderMatch = hashStr.match(/(PO-\d+)/i);
  const candidateId =
    state.trackingOrderId ||
    state.selectedOrderId ||
    state.viewOrderId ||
    (state.checkout && (state.checkout.trackingOrderId || state.checkout.viewOrderId || state.checkout.lastOrderId)) ||
    (hashOrderMatch ? hashOrderMatch[1].toUpperCase() : "");

  if (state.selectedOrder && typeof state.selectedOrder === "object") {
    const selId = String(state.selectedOrder.id || state.selectedOrder.code || "");
    if (!candidateId || selId === String(candidateId)) {
      return state.selectedOrder;
    }
  }

  if (candidateId) {
    const found = allOrders.find(o => String(o.id || o.code || "").toUpperCase() === String(candidateId).toUpperCase());
    if (found) return found;
  }

  if (state.checkout && state.checkout.lastOrder && typeof state.checkout.lastOrder === "object") {
    return state.checkout.lastOrder;
  }

  if (allOrders.length > 0) {
    return allOrders[0];
  }

  return {
    id: "PO-882104",
    status: "Đã xác nhận",
    statusClass: "info",
    item: "MKB hạt dinh dưỡng cho chó trưởng thành",
    qty: 1,
    customerName: state.memberProfile?.name || DEFAULT_MEMBER_DATA?.name || "Nguyễn Minh Anh",
    address: state.addresses?.[0]?.address || "128 Nguyễn Thị Minh Khai, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh"
  };
}

function extractDeliveryAreaHint(addressText) {
  const raw = String(addressText || "").trim();
  if (!raw || raw.toLowerCase().includes("địa chỉ giao nhận đã xác nhận")) {
    return "";
  }

  const districtMatch = raw.match(/(Quận\s+[^,]+|Huyện\s+[^,]+|TP\.?\s*Thủ Đức|Thành phố Thủ Đức)/i);
  if (districtMatch) {
    return districtMatch[1].trim();
  }

  const parts = raw.split(",").map(p => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 2];
  }
  return parts[0] || "";
}

function getTransitLocationDetail(ord, currentStepIdx) {
  const areaHint = extractDeliveryAreaHint(ord.address);
  const destinationLabel = areaHint || "địa chỉ của bạn";

  if (currentStepIdx < 2) {
    return {
      currentHub: "Kho PetOne & Trung tâm điều phối",
      nearAreaText: areaHint ? `Đang chuẩn bị tuyến giao về ${areaHint}` : "Đang chuẩn bị tuyến giao hàng",
      stepDesc: `Đang chờ bàn giao cho đơn vị vận chuyển tuyến ${destinationLabel}.`
    };
  }

  if (currentStepIdx === 2) {
    return {
      currentHub: areaHint ? `Bưu cục trung chuyển gần ${areaHint}` : "Bưu cục trung chuyển khu vực",
      nearAreaText: areaHint ? `Xe giao hàng đang di chuyển gần ${areaHint}` : "Xe giao hàng đang di chuyển tới khu vực của bạn",
      stepDesc: `Đang trên đường tới ${destinationLabel} — shipper sắp liên hệ trước khi giao.`
    };
  }

  return {
    currentHub: areaHint ? `Đã tới điểm giao tại ${areaHint}` : "Đã giao tại địa chỉ nhận",
    nearAreaText: areaHint ? `Đã giao thành công tại ${areaHint}` : "Đã giao thành công",
    stepDesc: `Đơn hàng đã được giao thành công đến ${destinationLabel}.`
  };
}

function resolveTrackingOrder() {
  const allOrders = [
    ...(Array.isArray(state.orders) ? state.orders : []),
    ...(Array.isArray(state.memberOrders) ? state.memberOrders : []),
    ...(Array.isArray(state.guestOrders) ? state.guestOrders : [])
  ];

  // Tìm ID đơn nếu được truyền qua state hoặc route/hash
  const hashStr = String(window.location.hash || "");
  const hashOrderMatch = hashStr.match(/(PO-\d+)/i);
  const candidateId =
    state.selectedOrderId ||
    state.trackingOrderId ||
    state.viewOrderId ||
    (state.checkout && (state.checkout.trackingOrderId || state.checkout.viewOrderId || state.checkout.lastOrderId)) ||
    (hashOrderMatch ? hashOrderMatch[1].toUpperCase() : "");

  if (state.selectedOrder && typeof state.selectedOrder === "object") {
    const selId = String(state.selectedOrder.id || state.selectedOrder.code || "");
    if (!candidateId || selId === String(candidateId)) {
      return state.selectedOrder;
    }
  }

  if (candidateId) {
    const found = allOrders.find(o => String(o.id || o.code || "").toUpperCase() === String(candidateId).toUpperCase());
    if (found) return found;
  }

  if (state.checkout && state.checkout.lastOrder && typeof state.checkout.lastOrder === "object") {
    return state.checkout.lastOrder;
  }

  if (allOrders.length > 0) {
    return allOrders[0];
  }

  return {
    id: "PO-882104",
    status: "Đã xác nhận",
    statusClass: "info",
    item: "Pate cá ngừ mềm mịn cho mèo",
    qty: 1,
    customerName: state.memberProfile?.name || DEFAULT_MEMBER_DATA?.name || "Khách hàng",
    address: state.addresses?.[0]?.address || "Địa chỉ giao nhận đã xác nhận"
  };
}
function openOrderDetailById(orderId) {
  if (state.checkout) {
    state.checkout._fromNewOrder = false;
  }
  const allOrders = [
    ...(Array.isArray(state.orders) ? state.orders : []),
    ...(Array.isArray(DEFAULT_MEMBER_DATA?.orders) ? DEFAULT_MEMBER_DATA.orders : []),
    ...(Array.isArray(state.guestOrders) ? state.guestOrders : [])
  ];
  const found = allOrders.find(item => String(item.id || item.code || "") === String(orderId));

  state.trackingOrderId = orderId || "";
  state.selectedOrderId = orderId || "";
  state.selectedOrder = found || null;

  if (state.checkout) {
    state.checkout.trackingOrderId = orderId || "";
    if (found) {
      state.checkout.lastOrder = found;
      state.checkout.lastOrderId = found.id;
    }
  }
  navigate("order-tracking");
}
function renderOrderTracking() {
  const ord = resolveTrackingOrder();
  const statusNorm = normalizeViText(ord.status || "");
  const isCancelled = statusNorm.includes("huy");

  let currentStepIdx = 0;
  if (statusNorm.includes("da giao")) {
    currentStepIdx = 3;
  } else if (statusNorm.includes("dang giao") || statusNorm.includes("van chuyen")) {
    currentStepIdx = 2;
  } else if (statusNorm.includes("dong goi")) {
    currentStepIdx = 1;
  }

  const transit = getTransitLocationDetail(ord, currentStepIdx);
  const orderDateLabel = ord.date ? `Ngày ${ord.date}` : "Hôm nay";
  const confirmedTime = ord.createdTime ? `${ord.createdTime} · ${orderDateLabel}` : orderDateLabel;
  const displayReceiver = ord.customerName || ord.receiver || state.memberProfile?.name || DEFAULT_MEMBER_DATA?.name || "Nguyễn Minh Anh";
  const displayAddress = ord.address || state.addresses?.[0]?.address || "128 Nguyễn Thị Minh Khai, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh";
  const totalFormatted = typeof formatVND === "function" && ord.total ? formatVND(ord.total) : (ord.total ? `${Number(ord.total).toLocaleString("vi-VN")}đ` : "");

  const trackingSteps = isCancelled
    ? [
        {
          title: "Đã tiếp nhận đơn hàng",
          desc: `Đơn hàng #${ord.id} được tạo vào ${orderDateLabel}.`,
          time: orderDateLabel,
          stateType: "done"
        },
        {
          title: "Đã huỷ đơn hàng",
          desc: ord.cancelReason || "Đơn hàng đã được huỷ theo yêu cầu. Không phát sinh phí giao hàng.",
          time: orderDateLabel,
          stateType: "cancelled"
        }
      ]
    : [
        {
          title: "Đã xác nhận",
          desc: `Đơn hàng #${ord.id} đã được tiếp nhận.`,
          time: currentStepIdx === 3 ? `08:35 · ${orderDateLabel}` : confirmedTime,
          stateType: currentStepIdx >= 0 ? "done" : "pending"
        },
        {
          title: "Đã đóng gói",
          desc: currentStepIdx >= 1
            ? "Sản phẩm đã được kiểm tra và đóng gói tại kho PetOne."
            : "Cửa hàng đang kiểm tra tồn kho và chuẩn bị đóng gói.",
          time: currentStepIdx >= 1 ? (currentStepIdx === 3 ? `10:20 · ${orderDateLabel}` : "Đã hoàn tất") : "Đang chờ xử lý",
          stateType: currentStepIdx >= 1 ? "done" : "pending"
        },
        {
          title: "Đang vận chuyển",
          desc: transit.stepDesc,
          time: currentStepIdx >= 2 ? (currentStepIdx === 3 ? `14:10 · ${orderDateLabel}` : transit.nearAreaText) : "Chờ bàn giao",
          stateType: currentStepIdx >= 2 ? "done" : "pending"
        },
        {
          title: "Đã giao",
          desc: currentStepIdx >= 3
            ? "Đơn hàng đã được giao thành công đến người nhận."
            : "Đơn hàng sẽ được giao tới địa chỉ của bạn.",
          time: currentStepIdx >= 3 ? `16:25 · ${orderDateLabel}` : "Chưa giao",
          stateType: currentStepIdx >= 3 ? "done" : "pending"
        }
      ];

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#account" onclick="navigate('account');return false;">Tài khoản</a> / <span>Đơn hàng</span> / <span>#${escapeHtml(ord.id)}</span></div>
      <div class="section-head">
        <div>
          <span class="eyebrow">CHI TIẾT & THEO DÕI ĐƠN HÀNG</span>
          <h1 class="page-hero-title">Đơn hàng #${escapeHtml(ord.id)}</h1>
          <p class="muted">Trạng thái: ${escapeHtml(ord.status)}${!isCancelled ? ` · ${escapeHtml(transit.currentHub)}` : ""}</p>
        </div>
        <span class="status-badge ${escapeHtml(ord.statusClass || (isCancelled ? "danger" : "info"))}">${escapeHtml(ord.status)}</span>
      </div>
      <div class="flow-grid">
        <div class="card">
          <div class="timeline">
            ${trackingSteps.map((s, idx) => {
              const isDone = s.stateType === "done";
              const isCancelStep = s.stateType === "cancelled";
              const isCurrent = !isCancelled && idx === currentStepIdx;
              const dotStyle = isCancelStep
                ? "background:#fee2e2;color:#dc2626;border-color:#fca5a5;"
                : !isDone
                  ? "background:#e5e7eb;color:#6b7280;border-color:#d1d5db;"
                  : isCurrent
                    ? "box-shadow:0 0 0 4px rgba(34,197,94,0.18);"
                    : "";
              return `
                <div class="timeline-step ${isDone ? "done" : ""}" style="${isDone || isCancelStep ? "" : "opacity:0.45;"}">
                  <div class="tl-dot" style="${dotStyle}">
                    ${isCancelStep ? "✕" : isDone ? svgIcon("check", 13) : idx + 1}
                  </div>
                  <div>
                    <strong>${s.title}</strong>
                    <div class="muted" style="font-size:14px;">${escapeHtml(s.desc)}</div>
                    <div class="${isCancelStep ? "" : isCurrent && currentStepIdx === 2 ? "text-blue" : "muted"}" style="font-size:12px;${isCancelStep ? "color:#dc2626;font-weight:700;" : isCurrent && currentStepIdx === 2 ? "font-weight:700;" : ""}">${escapeHtml(s.time)}</div>
                  </div>
                </div>`;
            }).join("")}
          </div>
        </div>
        <aside class="card">
          <h3 style="margin-bottom:14px;">Thông tin đơn hàng</h3>
          <p style="font-size:14px;margin-bottom:14px;">
            <strong>${escapeHtml(ord.item || "Sản phẩm PetOne")}</strong><br>
            <span class="muted">Số lượng: ${ord.qty || 1}${totalFormatted ? ` · Tổng tiền: <strong style="color:var(--orange);">${escapeHtml(totalFormatted)}</strong>` : ""}</span>
          </p>
          <div class="muted" style="font-size:13px;border-top:1px solid var(--border);padding:12px 0;display:flex;flex-direction:column;gap:8px;">
            ${!isCancelled ? `<div style="display:flex;align-items:flex-start;gap:6px;">${svgIcon("pin", 14)} <span><strong>Điểm hiện tại:</strong> ${escapeHtml(transit.currentHub)}</span></div>` : ""}
            <div style="display:flex;align-items:flex-start;gap:6px;">${svgIcon("pin", 14)} <span><strong>Giao tới:</strong> ${escapeHtml(displayAddress)}</span></div>
            <div style="display:flex;align-items:center;gap:6px;">${svgIcon("phone", 14)} <span>Người nhận: ${escapeHtml(displayReceiver)}</span></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn btn-outline btn-full" onclick="navigate('account')">Quay lại lịch sử đơn</button>
            <button type="button" class="btn btn-ghost btn-full" onclick="navigate('shop')">Tiếp tục mua sắm</button>
          </div>
        </aside>
      </div>
    </div>`;
}

function renderServices() {
  return `
    <div class="container">
      <div class="breadcrumb"><a href="#home" onclick="navigate('home');return false;">Trang chủ</a> / <span>Dịch vụ</span></div>
      <div style="background:var(--blue);color:#fff;border-radius:28px;padding:40px;margin-bottom:36px;" class="grid-2">
        <div style="display:flex;flex-direction:column;justify-content:center;gap:14px;">
          <span class="pill-tag" style="width:fit-content;">DỊCH VỤ CHĂM SÓC THÚ CƯNG</span>
          <h1 class="page-hero-title" style="color:#fff;">Mỗi bé một nhu cầu, mỗi lần chăm một niềm vui</h1>
          <p style="opacity:0.9;">Quy trình rõ ràng, lịch hẹn chủ động và đội ngũ luôn lắng nghe tình trạng riêng của từng bé.</p>
          <div><button class="btn btn-orange" onclick="startBooking(null)">Đặt lịch chăm sóc</button></div>
        </div>
        <img src="images/dv-cat-tia.jpg" alt="Dịch vụ PetOne" style="width:100%;height:280px;object-fit:cover;border-radius:20px;" />
      </div>

      <h2 class="section-title" style="margin-bottom:6px;">Dịch vụ dành cho bé</h2>
      <p class="muted" style="margin-bottom:24px;">Giá dưới đây là mức tham khảo và có thể thay đổi theo kích thước, tình trạng lông của bé.</p>
      <div class="grid-3" style="margin-bottom:36px;">
        ${PETONE_DATA.services.map(s => `
          <div class="service-card">
            <img src="${s.image}" alt="${escapeHtml(s.name)}" />
            <div class="service-body">
              <div class="service-meta"><span class="text-blue">${escapeHtml(s.priceText)}</span><span class="muted" style="display:inline-flex;align-items:center;gap:4px;">${svgIcon("clock", 13)} ${escapeHtml(s.duration)}</span></div>
              <h3>${escapeHtml(s.name)}</h3>
              <p class="muted" style="font-size:14px;">${escapeHtml(s.desc)}</p>
              <div style="display:flex;gap:10px;margin-top:auto;">
                <button class="btn btn-outline btn-sm" style="flex:1;" onclick="navigate('service-detail',{id:'${s.id}'})">Chi tiết</button>
                <button class="btn btn-orange btn-sm" style="flex:1;" onclick="startBooking('${s.id}')">Đặt lịch</button>
              </div>
            </div>
          </div>`).join("")}
      </div>

      <div style="background:var(--orange);border-radius:22px;padding:28px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
        <div>
          <span class="eyebrow" style="color:var(--dark);">CHI NHÁNH GẦN BẠN</span>
          <h3>PetOne Tân Bình</h3>
          <div style="font-size:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${svgIcon("pin", 14)} <span>18 Cộng Hòa, Tân Bình, TP. Hồ Chí Minh</span> · ${svgIcon("clock", 14)} <span>08:00–20:00</span></div>
        </div>
        <button class="btn btn-outline" onclick="navigate('about')">Xem tất cả chi nhánh</button>
      </div>
    </div>`;
}

function renderServiceDetail() {
  const s = PETONE_DATA.services.find(x => x.id === state.params.id) || PETONE_DATA.services[0];
  const petFitMap = {
    "dv-tam-spa": "Chó & mèo", "dv-cat-tia": "Chó & mèo", "dv-mong-tai": "Chó & mèo",
    "dv-khach-san": "Chó & mèo", "dv-don-tra": "Chó & mèo", "dv-tu-van": "Mọi thú cưng"
  };
  const careSteps = [
    ["1", "Kiểm tra nhanh tình trạng da, lông và trao đổi lưu ý"],
    ["2", "Làm sạch bằng sản phẩm dịu nhẹ phù hợp"],
    ["3", "Sấy khô ở nhiệt độ phù hợp và chải gỡ rối"],
    ["4", "Vệ sinh cơ bản vùng tai, mắt và bàn chân"],
    ["5", "Bàn giao bé cùng hướng dẫn chăm sóc tại nhà"]
  ];
  const serviceFaqs = [
    ["Tôi cần chuẩn bị gì trước khi đưa bé đến?", "Vui lòng chia sẻ tình trạng da, lông và những điều khiến bé lo lắng. PetOne sẽ xác nhận lại trước khi bắt đầu."],
    ["Dịch vụ có phù hợp với bé nhạy cảm không?", "Nhân viên sẽ trao đổi và điều chỉnh quy trình phù hợp. Mức giá cuối cùng được thông báo trước khi thực hiện."],
    ["Giá có thay đổi theo kích thước của bé không?", "Nhân viên sẽ trao đổi và điều chỉnh quy trình phù hợp. Mức giá cuối cùng được thông báo trước khi thực hiện."]
  ];
  const slots = ["08:30", "13:30", "16:00"];
  const activeSlot = state.serviceDetailSlot || "08:30";
  const openFaqIdx = state.serviceFaqOpen ?? -1;

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#services" onclick="navigate('services');return false;">Dịch vụ</a> / <span>${escapeHtml(s.name)}</span></div>
      <div class="sd-top-grid">
        <div class="sd-media-card">
          <img src="${s.image}" alt="${escapeHtml(s.name)}" />
          <div class="sd-note-strip" style="display:flex;align-items:center;gap:6px;">${svgIcon("heart", 14)} <span>Quy trình nhẹ nhàng theo tình trạng của bé</span></div>
        </div>
        <div class="card" style="padding:28px;">
          <span class="eyebrow">SPA & GROOMING</span>
          <h1 class="page-hero-title" style="font-size:36px;">${escapeHtml(s.name)}</h1>
          <p class="muted" style="font-size:15px;">${escapeHtml(s.desc)}</p>
          <div class="sd-pills-row">
            <span class="sd-lime-pill" style="display:inline-flex;align-items:center;gap:5px;">${svgIcon("clock", 13)} ${escapeHtml(s.duration)}</span>
            <span class="sd-lime-pill" style="display:inline-flex;align-items:center;gap:5px;">${svgIcon("paw", 13)} ${petFitMap[s.id] || "Chó & mèo"}</span>
            <span class="sd-lime-pill" style="display:inline-flex;align-items:center;gap:5px;">${svgIcon("pin", 13)} ${PETONE_DATA.branches.length} địa điểm</span>
          </div>
          <div class="muted" style="font-size:12px;font-weight:700;">Giá tham khảo</div>
          <div class="price-text" style="font-size:28px;margin:4px 0 20px;">${escapeHtml(s.priceText)}</div>
          <button type="button" class="btn btn-orange btn-full" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;" onclick="state.booking.time='${activeSlot}';startBooking('${s.id}')">Đặt lịch dịch vụ này ${svgIcon("calendar", 16)}</button>
        </div>
      </div>

      <div class="sd-body-grid">
        <div class="card">
          <h2 style="font-size:24px;font-weight:900;margin-bottom:4px;">Bé sẽ được chăm sóc như thế nào?</h2>
          <p class="muted" style="font-size:14px;margin-bottom:18px;">Nhân viên sẽ trao đổi tình trạng da và lông trước khi bắt đầu.</p>
          ${careSteps.map(st => `<div class="sd-step-card"><span class="sd-step-num">${st[0]}</span><span>${st[1]}</span></div>`).join("")}
        </div>

        <aside class="sd-slot-box">
          <span class="eyebrow" style="color:var(--dark);opacity:0.85;margin-bottom:4px;">LỊCH CÒN TRỐNG</span>
          <h3 style="font-size:20px;font-weight:900;margin-bottom:6px;">Chọn khung giờ phù hợp với bạn</h3>
          <div style="font-size:12.5px;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:5px;">${svgIcon("pin", 13)} <span>PetOne Tân Bình</span></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${slots.map(t => `<button type="button" class="sd-slot-btn ${activeSlot === t ? "active" : ""}" onclick="state.serviceDetailSlot='${t}';render()">${t}</button>`).join("")}
          </div>
          <button type="button" class="btn btn-outline btn-full" style="border:none;" onclick="state.booking.time='${activeSlot}';startBooking('${s.id}')">Xem lịch đầy đủ</button>
          <p style="font-size:11.5px;margin-top:10px;opacity:0.88;text-align:center;">Khung giờ có thể thay đổi theo lịch trống tại chi nhánh.</p>
        </aside>
      </div>

      <div class="faq-card-box" style="margin-top:0;">
        <h2 style="font-size:24px;font-weight:900;margin-bottom:12px;">Câu hỏi thường gặp</h2>
        ${serviceFaqs.map((f, idx) => {
          const isOpen = openFaqIdx === idx;
          return `
            <div class="faq-row-item">
              <button type="button" class="faq-trigger" onclick="toggleAccordion('serviceFaqOpen', ${idx})">
                <span>${f[0]}</span>
                <span style="font-size:18px;color:var(--muted);flex-shrink:0;">${isOpen ? "×" : "+"}</span>
              </button>
              ${isOpen ? `<p class="faq-ans">${f[1]}</p>` : ""}
            </div>`;
        }).join("")}
      </div>
    </div>`;
}
/* =========================================================
   ĐỒNG BỘ & LƯU THÔNG TIN MEMBER TRONG ĐẶT LỊCH
   ========================================================= */
function getMemberContactInfo() {
  if (!isMember()) return { name: "", phone: "" };
  if (state.role === "member-new") {
    return {
      name: (state.booking.customerName || "ada").trim(),
      phone: sanitizeVnPhoneInput(state.booking.phone || "0901234567")
    };
  }
  const defaultAddr = (Array.isArray(state.addresses) && (state.addresses.find(a => a.isDefault) || state.addresses[0])) || null;
  const savedName = (state.memberProfile?.name || DEFAULT_MEMBER_DATA.name || (defaultAddr && defaultAddr.receiver) || "").trim();
  const savedPhone = sanitizeVnPhoneInput(
    state.memberProfile?.phone || DEFAULT_MEMBER_DATA.phone || (defaultAddr && defaultAddr.phone) || ""
  );
  return { name: savedName, phone: savedPhone };
}

function syncMemberBookingInfoIfNeeded() {
  initBookingStateDefaults();
  const b = state.booking;

  if (!isMember()) {
    b._syncedMemberRole = "";
    return;
  }

  const memberInfo = getMemberContactInfo();
  const roleChangedToMember = b._syncedMemberRole !== state.role;

  if (roleChangedToMember || !b.customerName) {
    b.customerName = memberInfo.name;
  }
  if (roleChangedToMember || !b.phone) {
    b.phone = memberInfo.phone;
  }
  b._syncedMemberRole = state.role;
}

function persistBookingContactToMember() {
  const b = state.booking;
  const cleanName = (b.customerName || "").trim();
  const cleanPhone = sanitizeVnPhoneInput(b.phone || "");

  if (isMember() && state.role !== "member-new") {
    state.memberProfile = Object.assign({}, state.memberProfile || {}, {
      name: cleanName || DEFAULT_MEMBER_DATA.name,
      phone: cleanPhone || DEFAULT_MEMBER_DATA.phone
    });
    if (cleanName) DEFAULT_MEMBER_DATA.name = cleanName;
    if (cleanPhone && cleanPhone.length === 10) DEFAULT_MEMBER_DATA.phone = cleanPhone;
  }
}

function restoreMemberContactIntoBooking() {
  const memberInfo = getMemberContactInfo();
  state.booking.customerName = memberInfo.name;
  state.booking.phone = memberInfo.phone;
  if (state.booking.errors) {
    delete state.booking.errors.customerName;
    delete state.booking.errors.phone;
  }
  persistBookingContactToMember();
  render();
}

function saveCurrentBookingInputs(logicalStep) {
  initBookingStateDefaults();
  const b = state.booking;
  const step = typeof logicalStep === "number"
    ? logicalStep
    : (b.hasPresetService ? b.step + 1 : b.step);

  if (step === 2) {
    const petNameEl = document.getElementById("bk-pet-name");
    const petSpeciesEl = document.getElementById("bk-pet-species");
    const petBreedEl = document.getElementById("bk-pet-breed");
    const petAgeEl = document.getElementById("bk-pet-age");
    const petNoteEl = document.getElementById("bk-pet-note");
    if (petNameEl) b.petName = petNameEl.value.trim();
    if (petSpeciesEl) b.petSpecies = petSpeciesEl.value;
    if (petBreedEl) b.petBreed = petBreedEl.value.trim();
    if (petAgeEl) b.petAge = petAgeEl.value.trim();
    if (petNoteEl) b.note = petNoteEl.value;
  }

  if (step === 5) {
    const cusNameEl = document.getElementById("bk-cus-name");
    const cusPhoneEl = document.getElementById("bk-cus-phone");
    const cusNoteEl = document.getElementById("bk-cus-note");
    if (cusNameEl) b.customerName = cusNameEl.value.trim();
    if (cusPhoneEl) b.phone = sanitizeVnPhoneInput(cusPhoneEl.value);
    if (cusNoteEl) b.note = cusNoteEl.value;
    persistBookingContactToMember();
  }
}
function renderBooking() {
  initBookingStateDefaults();
  syncMemberBookingInfoIfNeeded();

  const b = state.booking;
  const errs = b.errors || {};
  const steps = b.hasPresetService
    ? ["Thú cưng", "Chi nhánh", "Ngày & giờ", "Thông tin", "Xác nhận"]
    : ["Dịch vụ", "Thú cưng", "Chi nhánh", "Ngày & giờ", "Thông tin", "Xác nhận"];
  const logicalStep = b.hasPresetService ? b.step + 1 : b.step;
  const srv = b.serviceId ? PETONE_DATA.services.find(s => s.id === b.serviceId) : null;
  const br = PETONE_DATA.branches.find(x => x.id === b.branchId) || PETONE_DATA.branches[0];

  const monthData = getBookingMonthData(b.calendarMonthOffset || 0, 2);
  const timeSlots = getBookingTimeSlots();
  const weekdaysHeader = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  const confirmBtnText = !isMember() && !b.otpVerified
    ? `Gửi OTP và xác nhận ${svgIcon("check", 15)}`
    : `Xác nhận đặt lịch ${svgIcon("check", 15)}`;

  let stepHTML = "";
  if (logicalStep === 1) {
    const missingService = Boolean(errs.serviceId);
    stepHTML = `
      <h3 style="margin-bottom:14px;">1. Chọn dịch vụ *</h3>
      <div style="border:${missingService ? "1.5px solid #dc2626" : "1px solid transparent"};background:${missingService ? "#fef2f2" : "transparent"};border-radius:16px;padding:${missingService ? "12px" : "0"};">
        <div class="grid-2" style="gap:14px;">
          ${PETONE_DATA.services.map(s => `
            <div class="option-card ${b.serviceId === s.id ? "selected" : ""}"
                 onclick="state.booking.serviceId='${s.id}';delete state.booking.errors.serviceId;render()"
                 style="display:flex;gap:12px;">
              <img src="${s.image}" alt="${escapeHtml(s.name)}" style="width:74px;height:74px;border-radius:12px;object-fit:cover;" />
              <div>
                <strong>${escapeHtml(s.name)}</strong>
                <div class="muted" style="font-size:12px;display:flex;align-items:center;gap:4px;">${svgIcon("clock", 12)} ${escapeHtml(s.duration)}</div>
                <strong class="text-blue" style="font-size:13px;">${escapeHtml(s.priceText)}</strong>
              </div>
            </div>`).join("")}
        </div>
        ${missingService ? `<div style="color:#dc2626;font-size:12.5px;font-weight:700;margin-top:10px;">Vui lòng chọn một dịch vụ trước khi tiếp tục.</div>` : ""}
      </div>`;
  } else if (logicalStep === 2) {
    const memberPets = isMember() && Array.isArray(state.pets) ? state.pets : [];
    const selectedMemberPet = memberPets.find(pt =>
      (b.petId && String(pt.id) === String(b.petId)) ||
      (b.petName && pt.name === b.petName)
    );

    stepHTML = `
      <h3 style="margin-bottom:14px;">${b.step}. Chọn thú cưng</h3>
      ${memberPets.length ? `
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${memberPets.map(pt => {
            const isSel = selectedMemberPet
              ? String(selectedMemberPet.id) === String(pt.id)
              : b.petName === pt.name;
            const petMeta = [pt.species, pt.breed, pt.age, pt.weight].filter(Boolean).join(" · ");
            return `
              <div class="option-card ${isSel ? "selected" : ""}"
                   style="display:flex;gap:14px;align-items:center;"
                   data-pid="${escapeHtml(pt.id)}"
                   onclick="selectBookingMemberPet(this.dataset.pid)">
                <img src="${escapeHtml(pt.image || "images/pet-may.jpg")}" alt="${escapeHtml(pt.name)}" style="width:64px;height:64px;border-radius:14px;object-fit:cover;" />
                <div style="flex:1;">
                  <strong>${escapeHtml(pt.name)}</strong>
                  <div class="muted" style="font-size:13px;">${escapeHtml(petMeta)}</div>
                </div>
                ${isSel ? `<span class="text-blue">${svgIcon("check", 16)}</span>` : ""}
              </div>`;
          }).join("")}
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="state.accountTab='add-pet';navigate('account')">Thêm thú cưng +</button>` : `
        <div class="form-grid">
          <div class="field">
            <label>Tên thú cưng *</label>
            <input id="bk-pet-name"
                   class="${errs.petName ? "input-error" : ""}"
                   value="${escapeHtml(b.petName)}"
                   oninput="state.booking.petName=this.value.trim();delete state.booking.errors.petName;this.classList.remove('input-error')"
                   placeholder="Ví dụ: Mây" />
          </div>
          <div class="field">
            <label>Loài *</label>
            <select id="bk-pet-species"
                    class="${errs.petSpecies ? "input-error" : ""}"
                    onchange="state.booking.petSpecies=this.value;delete state.booking.errors.petSpecies;this.classList.remove('input-error')">
              <option value="" ${b.petSpecies === "" ? "selected" : ""}>none</option>
              <option value="Chó" ${b.petSpecies === "Chó" ? "selected" : ""}>Chó</option>
              <option value="Mèo" ${b.petSpecies === "Mèo" ? "selected" : ""}>Mèo</option>
            </select>
          </div>
          <div class="field">
            <label>Giống</label>
            <input id="bk-pet-breed" value="${escapeHtml(b.petBreed)}" oninput="state.booking.petBreed=this.value" placeholder="Ví dụ: Poodle" />
          </div>
          <div class="field">
            <label>Tuổi</label>
            <input id="bk-pet-age" value="${escapeHtml(b.petAge)}" oninput="state.booking.petAge=this.value" placeholder="Ví dụ: 2 tuổi" />
          </div>
        </div>
        <div class="field">
          <label>Lưu ý chăm sóc</label>
          <textarea id="bk-pet-note" rows="2" placeholder="Dị ứng, tính cách hoặc điều bé sợ..." oninput="state.booking.note=this.value">${escapeHtml(b.note)}</textarea>
        </div>`}`;
  } else if (logicalStep === 3) {
    stepHTML = `
      <h3 style="margin-bottom:14px;">${b.step}. Chọn chi nhánh</h3>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${PETONE_DATA.branches.map(c => `
          <div class="option-card ${b.branchId === c.id ? "selected" : ""}" onclick="state.booking.branchId='${c.id}';render()">
            <strong>${escapeHtml(c.name)}</strong><div class="muted" style="font-size:13px;">${escapeHtml(c.address)}</div><div class="muted" style="font-size:12px;display:flex;align-items:center;gap:4px;margin-top:2px;">${svgIcon("clock", 12)} ${escapeHtml(c.hours)}</div>
          </div>`).join("")}
      </div>`;
  } else if (logicalStep === 4) {
    stepHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <h3 style="margin:0;">${b.step}. Chọn ngày và giờ</h3>
        <span class="muted" style="font-size:12.5px;">Đặt trước tối đa 2 tháng</span>
      </div>

      <div style="border:1px solid var(--border);border-radius:16px;padding:16px;background:#fff;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:15px;">${escapeHtml(monthData.monthTitle)}</strong>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" style="display:inline-flex;align-items:center;gap:4px;"
                    ${monthData.monthOffset === 0 ? "disabled" : ""}
                    onclick="state.booking.calendarMonthOffset=0;render()">${svgIcon("arrowLeft", 13)} Tháng này</button>
            <button type="button" class="btn btn-outline btn-sm" style="display:inline-flex;align-items:center;gap:4px;"
                    ${monthData.monthOffset === 1 ? "disabled" : ""}
                    onclick="state.booking.calendarMonthOffset=1;render()">Tháng sau ${svgIcon("arrowRight", 13)}</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;margin-bottom:6px;">
          ${weekdaysHeader.map(w => `<div class="muted" style="font-size:12px;font-weight:800;padding:4px 0;">${w}</div>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;">
          ${monthData.cells.map(cell => {
            if (cell.empty) {
              return `<div style="height:38px;"></div>`;
            }
            const isSelected = b.selectedDateIso === cell.iso || b.date === cell.shortLabel;
            const bg = isSelected
              ? "var(--orange)"
              : cell.disabled
                ? "#f8fafc"
                : cell.isToday
                  ? "#eff6ff"
                  : "#fff";
            const color = isSelected
              ? "#fff"
              : cell.disabled
                ? "#cbd5e1"
                : "var(--dark)";
            const borderColor = isSelected
              ? "var(--orange)"
              : cell.isToday
                ? "#93c5fd"
                : "#e5e7eb";

            return `
              <button type="button"
                      ${cell.disabled ? "disabled" : ""}
                      data-iso="${cell.iso}"
                      data-label="${escapeHtml(cell.shortLabel)}"
                      onclick="selectBookingCalendarDay(this.dataset.iso, this.dataset.label)"
                      style="height:38px;border-radius:10px;border:1px solid ${borderColor};background:${bg};color:${color};font-weight:${isSelected || cell.isToday ? "800" : "600"};font-size:13px;cursor:${cell.disabled ? "not-allowed" : "pointer"};display:flex;align-items:center;justify-content:center;">
                ${cell.day}
              </button>`;
          }).join("")}
        </div>
      </div>

      <div class="muted" style="font-size:12.5px;font-weight:800;margin-bottom:8px;">Chọn khung giờ</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin-bottom:16px;">
        ${timeSlots.map(t => {
          const active = b.time === t;
          return `
            <button type="button"
                    onclick="state.booking.time='${t}';render()"
                    style="padding:9px 8px;border-radius:10px;border:1px solid ${active ? "var(--blue)" : "var(--border)"};background:${active ? "var(--blue)" : "#fff"};color:${active ? "#fff" : "var(--dark)"};font-weight:800;font-size:13px;cursor:pointer;">
              ${t}
            </button>`;
        }).join("")}
      </div>

      <div style="background:var(--cream);padding:13px 15px;border-radius:12px;font-size:14px;display:flex;align-items:center;gap:8px;">
        ${svgIcon("calendar", 16)} <span>Thời gian đã chọn: <strong>${escapeHtml(b.time)} · ${escapeHtml(b.date || "Chưa chọn ngày")}</strong></span>
      </div>`;
  } else if (logicalStep === 5) {
    const memberInfo = getMemberContactInfo();
    const canRestoreMember = isMember() && (
      (memberInfo.name && b.customerName !== memberInfo.name) ||
      (memberInfo.phone && b.phone !== memberInfo.phone)
    );

    stepHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <h3 style="margin:0;">${b.step}. Thông tin và ghi chú</h3>
        ${isMember() ? `
          <span class="status-badge success">Đã lưu thông tin thành viên</span>
        ` : ""}
      </div>

      ${!isMember() ? `
        <div class="guest-banner">
          <span style="display:inline-flex;align-items:center;gap:6px;">
            ${svgIcon("user", 15)} <strong>Đã có tài khoản?</strong>
            <button type="button" class="text-blue" style="font-weight:800;" onclick="openAuthModal('otp')">Đăng nhập</button>
          </span>
          <span class="muted" style="font-size:12px;">Toàn bộ lựa chọn sẽ được giữ nguyên.</span>
        </div>` : `
        <div style="background:var(--cream-soft, #fff9ec);border:1px solid #f2e4c4;border-radius:12px;padding:10px 14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:13px;">
          <span>Thông tin của bạn đang được tự động điền và lưu theo tài khoản <strong>${escapeHtml(memberInfo.name || "Thành viên")}</strong>.</span>
          ${canRestoreMember ? `
            <button type="button" class="btn btn-outline btn-sm" onclick="restoreMemberContactIntoBooking()">Dùng thông tin tài khoản</button>
          ` : ""}
        </div>`}

      <div class="form-grid">
        <div class="field">
          <label>Họ và tên *</label>
          <input id="bk-cus-name"
                 class="${errs.customerName ? "input-error" : ""}"
                 value="${escapeHtml(b.customerName)}"
                 oninput="state.booking.customerName=this.value;persistBookingContactToMember();delete state.booking.errors.customerName;this.classList.remove('input-error')"
                 placeholder="Nhập họ tên" />
        </div>
        <div class="field">
          <label>Số điện thoại * (10 số, bắt đầu bằng 0)</label>
          <input id="bk-cus-phone"
                 type="tel"
                 maxlength="10"
                 inputmode="numeric"
                 class="${errs.phone ? "input-error" : ""}"
                 value="${escapeHtml(b.phone)}"
                 oninput="state.booking.phone=sanitizeVnPhoneInput(this.value);this.value=state.booking.phone;persistBookingContactToMember();delete state.booking.errors.phone;this.classList.remove('input-error')"
                 placeholder="0901234567" />
          ${typeof errs.phone === "string" && errs.phone ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(errs.phone)}</div>` : ""}
        </div>
      </div>

      <div class="field">
        <label>Lưu ý chăm sóc</label>
        <textarea id="bk-cus-note" rows="3" oninput="state.booking.note=this.value" placeholder="Ví dụ: Bé hơi sợ tiếng máy sấy...">${escapeHtml(b.note)}</textarea>
      </div>`;
  } else {
    const activeSrv = srv || PETONE_DATA.services[0];
    stepHTML = `
      <h3 style="margin-bottom:14px;">${b.step}. Xác nhận đặt lịch</h3>
      <div style="background:var(--cream);border-radius:16px;padding:18px;margin-bottom:14px;" class="grid-2">
        <div><span class="muted" style="font-size:12px;">Dịch vụ</span><div><strong>${escapeHtml(activeSrv.name)}</strong></div></div>
        <div><span class="muted" style="font-size:12px;">Thú cưng</span><div><strong>${escapeHtml(b.petName || "Bé cưng")}${b.petSpecies ? " (" + escapeHtml(b.petSpecies) + ")" : ""}</strong></div></div>
        <div><span class="muted" style="font-size:12px;">Chi nhánh</span><div><strong>${escapeHtml(br.name)}</strong></div></div>
        <div><span class="muted" style="font-size:12px;">Thời gian</span><div><strong>${escapeHtml(b.time)} · ${escapeHtml(b.date)}</strong></div></div>
      </div>
      ${!isMember() ? `
        <div class="guest-banner">
          <span style="display:flex;align-items:flex-start;gap:8px;">
            <span style="color:var(--blue);margin-top:2px;">${svgIcon("shield", 16)}</span>
            <span><strong>Xác minh số điện thoại trước khi đặt</strong><br>
            <span class="muted" style="font-size:12px;">${b.otpVerified ? "✓ Đã xác thực OTP thành công, bấm Đặt lịch ngay để hoàn tất." : "Bấm nút xác nhận để mở khung nhập mã OTP 6 số cho khách vãng lai."}</span></span>
          </span>
        </div>` : ""}`;
  }

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#services" onclick="navigate('services');return false;">Dịch vụ</a> / <span>Đặt lịch chăm sóc</span></div>
      <span class="eyebrow">PETONE CARE</span>
      <h1 class="page-hero-title">Đặt lịch chăm sóc thú cưng</h1>
      <div class="stepper">
        ${steps.map((label, i) => `
          <div class="step-node ${b.step === i + 1 ? "active" : (b.step > i + 1 ? "done" : "")}">
            <div class="step-dot">${b.step > i + 1 ? svgIcon("check", 12) : i + 1}</div><span>${label}</span>
          </div>`).join("")}
      </div>

      <div class="flow-grid">
        <div class="card">
          ${stepHTML}
          <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:18px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-outline" onclick="${b.step === 1 ? "navigate('services')" : "saveCurrentBookingInputs(" + logicalStep + ");state.booking.step--;render()"}">${b.step === 1 ? "Huỷ" : "Quay lại"}</button>
            ${b.step < steps.length
              ? `<button type="button" class="btn btn-orange" style="display:inline-flex;align-items:center;gap:6px;" onclick="nextBookingStep(${logicalStep})">Tiếp tục ${svgIcon("arrowRight", 15)}</button>`
              : `<button type="button" class="btn btn-orange" style="display:inline-flex;align-items:center;gap:6px;" onclick="handleBookingConfirmClick()">${confirmBtnText}</button>`}
          </div>
        </div>

        <aside class="card summary-card">
          <span class="eyebrow">TÓM TẮT ĐẶT LỊCH · Bước ${b.step}/${steps.length}</span>
          <h3 style="margin-bottom:14px;">Lịch chăm sóc ${b.petName ? "của " + escapeHtml(b.petName) : ""}</h3>
          ${srv ? `<div style="display:flex;gap:10px;align-items:center;margin-bottom:14px;"><img src="${srv.image}" style="width:50px;height:50px;border-radius:10px;object-fit:cover;" /><div><strong>${escapeHtml(srv.name)}</strong><div class="muted" style="font-size:12px;">${escapeHtml(srv.duration)}</div></div></div>` : `<p class="muted" style="font-size:13px;margin-bottom:12px;">Chưa chọn dịch vụ</p>`}
          <div style="font-size:14px;display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--border);padding-top:12px;">
            <div style="display:flex;justify-content:space-between;"><span class="muted">Chi nhánh</span><strong>${escapeHtml(br.name)}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span class="muted">Ngày & giờ</span><strong>${escapeHtml(b.time)} · ${escapeHtml(b.date)}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span class="muted">Tổng dự kiến</span><strong class="text-blue">${srv ? escapeHtml(srv.priceText) : "—"}</strong></div>
          </div>
          <div style="background:var(--blue-soft);padding:12px;border-radius:12px;margin-top:16px;font-size:13px;display:flex;align-items:center;gap:6px;">${svgIcon("check", 15)} <strong>Thanh toán tại chi nhánh</strong></div>
        </aside>
      </div>
    </div>`;
}

function nextBookingStep(logicalStep) {
  initBookingStateDefaults();
  const activeLogical = typeof logicalStep === "number"
    ? logicalStep
    : (state.booking.hasPresetService ? state.booking.step + 1 : state.booking.step);

  if (!validateBookingStep(activeLogical)) {
    render();
    return;
  }
  state.booking.step++;
  syncMemberBookingInfoIfNeeded();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openBookingOtpPopup() {
  state.booking.otpModalOpen = true;
  state.booking.otpError = "";

  let overlay = document.getElementById("petone-booking-otp-box");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "petone-booking-otp-box";
    document.body.appendChild(overlay);
  }

  overlay.style.cssText = [
    "position:fixed", "inset:0", "background:rgba(15,23,42,0.6)",
    "display:flex", "align-items:center", "justify-content:center",
    "z-index:2147483647", "padding:16px"
  ].join(";");

  overlay.onclick = (e) => {
    if (e.target === overlay) closeBookingOtpPopup();
  };

  renderBookingOtpPopupContent();
  setTimeout(() => document.getElementById("bk-modal-otp-input")?.focus(), 20);
}

function closeBookingOtpPopup() {
  state.booking.otpModalOpen = false;
  state.booking.otpError = "";
  document.getElementById("petone-booking-otp-box")?.remove();
}

function submitBookingOtpPopup() {
  const inp = document.getElementById("bk-modal-otp-input");
  const code = (inp ? inp.value : state.booking.otpInput || "").trim();
  state.booking.otpInput = code;

  if (code === "123456") {
    state.booking.otpVerified = true;
    state.booking.otpError = "";
    closeBookingOtpPopup();
    confirmBookingSubmit();
  } else {
    state.booking.otpVerified = false;
    state.booking.otpError = "Mã OTP không đúng, vui lòng nhập 123456.";
    renderBookingOtpPopupContent();
  }
}

function renderBookingOtpPopupContent() {
  const overlay = document.getElementById("petone-booking-otp-box");
  if (!overlay) return;
  const phoneDisplay = escapeHtml(state.booking.phone || "0901234567");

  overlay.innerHTML = `
    <div style="width:100%;max-width:680px;background:#fff;overflow:hidden;border-radius:20px;display:grid;grid-template-columns:0.9fr 1.1fr;box-shadow:0 24px 60px rgba(15,23,42,0.3);position:relative;">
      <div style="background:linear-gradient(160deg,#ff9a52,#f47b7b);padding:24px 20px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;">
        <img src="images/cta-pets.jpg" alt="PetOne"
             style="width:100%;height:175px;object-fit:cover;border-radius:16px;margin-bottom:14px;"
             onerror="this.style.display='none'" />
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.6px;opacity:0.92;margin-bottom:6px;">XÁC MINH LỊCH HẸN</div>
          <div style="font-size:20px;font-weight:900;line-height:1.25;margin-bottom:6px;">Chăm bé nhẹ nhàng hơn mỗi ngày</div>
          <div style="font-size:12.5px;opacity:0.95;">Nhập mã OTP 6 chữ số để hoàn tất đặt lịch cho bé.</div>
        </div>
      </div>

      <div style="padding:26px 28px;background:#fff;position:relative;display:flex;flex-direction:column;justify-content:center;">
        <button type="button" onclick="closeBookingOtpPopup()" aria-label="Đóng"
                style="position:absolute;top:14px;right:16px;background:transparent;border:none;font-size:18px;cursor:pointer;color:#6b7280;">${svgIcon("close", 18)}</button>

        <div style="font-size:11px;font-weight:800;letter-spacing:0.7px;color:#2864f0;margin-bottom:6px;">XÁC THỰC LỊCH CHĂM SÓC</div>
        <h3 style="font-size:22px;font-weight:900;margin-bottom:8px;color:#111827;">Nhập mã xác thực OTP</h3>
        <p style="font-size:13px;color:#6b7280;margin-bottom:16px;">
          Mã OTP đã được gửi tới <strong>${phoneDisplay}</strong>. Nhập mã để xác nhận đặt lịch.
        </p>

        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
          <label for="bk-modal-otp-input" style="font-size:13px;font-weight:800;color:#111827;">Mã OTP (6 chữ số)</label>
          <input id="bk-modal-otp-input"
                 type="text"
                 maxlength="6"
                 value="${escapeHtml(state.booking.otpInput || "")}"
                 placeholder="Nhập mã OTP (123456)"
                 oninput="state.booking.otpInput=this.value.trim();state.booking.otpError=''"
                 style="width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:12px;font-size:14px;" />
        </div>

        ${state.booking.otpError ? `
          <div style="font-size:12.5px;font-weight:700;color:#dc2626;margin-bottom:10px;">${escapeHtml(state.booking.otpError)}</div>` : ""}

        <button type="button" onclick="submitBookingOtpPopup()"
                style="width:100%;padding:12px 16px;border:none;border-radius:12px;background:#ff8a24;color:#fff;font-weight:800;font-size:14px;cursor:pointer;">
          Xác nhận mã OTP & Đặt lịch
        </button>

        <div style="font-size:11.5px;color:#6b7280;margin-top:14px;text-align:center;">
          OTP 123456 chỉ dùng để thử nghiệm prototype, không phải SMS thật
        </div>
      </div>
    </div>`;
}

function handleBookingConfirmClick() {
  if (!state.booking.hasPresetService && !validateBookingStep(1)) {
    state.booking.step = 1;
    render();
    return;
  }
  if (!validateBookingStep(2)) {
    state.booking.step = state.booking.hasPresetService ? 1 : 2;
    render();
    return;
  }
  if (!validateBookingStep(5)) {
    state.booking.step = state.booking.hasPresetService ? 4 : 5;
    render();
    return;
  }
  if (!isMember() && !state.booking.otpVerified) {
    openBookingOtpPopup();
    return;
  }
  confirmBookingSubmit();
}

function confirmBookingSubmit() {
  const b = state.booking;
  const srv = PETONE_DATA.services.find(s => s.id === b.serviceId) || PETONE_DATA.services[0];
  const br = PETONE_DATA.branches.find(x => x.id === b.branchId) || PETONE_DATA.branches[0];
  const newBookingId = "PC-" + Math.floor(100000 + Math.random() * 900000);

  b.lastBooking = {
    id: newBookingId,
    service: srv.name,
    petName: b.petName || "Bé cưng",
    petSpecies: b.petSpecies || "Chó",
    branch: br.name,
    dateText: b.date,
    time: b.time,
    duration: srv.duration,
    payment: "Thanh toán tại chi nhánh",
    status: "Đã xác nhận"
  };

  b.otpVerified = false;
  b.otpInput = "";
  b.otpError = "";

  navigate("booking-success");
  launchFireworks();
}

function renderBookingSuccess() {
  const bk = (state.booking && state.booking.lastBooking) ||
    (DEFAULT_MEMBER_DATA.bookings && DEFAULT_MEMBER_DATA.bookings[0]) || { id: "PC-2408-0930" };
  return `
    <div class="container" style="max-width:820px;padding-top:32px;">
      <div class="card" style="text-align:center;padding:36px 28px;">
        <div style="width:54px;height:54px;border-radius:50%;background:var(--success-bg);color:var(--success-text);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;">${svgIcon("check", 26)}</div>
        <span class="eyebrow">ĐÃ XÁC NHẬN LỊCH HẸN</span>
        <h1 class="page-hero-title">Đặt lịch chăm sóc thành công!</h1>
        <p style="margin-bottom:22px;">Mã lịch hẹn <strong>${escapeHtml(bk.id)}</strong> <span class="status-badge success">Đã xác nhận</span></p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
          <button type="button" class="btn btn-orange" onclick="navigate('booking-detail',{bookingId:'${escapeHtml(bk.id)}'})">Xem chi tiết lịch hẹn</button>
          <button type="button" class="btn btn-outline" onclick="navigate('services')">Về trang Chăm sóc</button>
        </div>
        ${!isMember() ? `
          <div class="member-upsell">
            <span class="eyebrow">DÀNH CHO BẠN</span>
            <h3>Trở thành thành viên PetOne ngay hôm nay!</h3>
            <p class="muted" style="font-size:13px;margin:6px 0 14px;">Lưu hồ sơ thú cưng và theo dõi tiến trình chăm sóc dễ dàng hơn.</p>
            <button type="button" class="btn btn-orange btn-sm" onclick="openAuthModal('otp')">Tạo tài khoản ngay</button>
          </div>` : ""}
      </div>
    </div>`;
}

function openBookingPhotoModal(imgSrc, title = "Ảnh cập nhật từ nhân viên", note = "") {
  let modal = document.getElementById("petone-photo-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "petone-photo-modal";
    document.body.appendChild(modal);
  }

  modal.style.cssText = [
    "position:fixed", "inset:0", "background:rgba(15,23,42,0.72)",
    "display:flex", "align-items:center", "justify-content:center",
    "z-index:2147483647", "padding:20px"
  ].join(";");

  modal.onclick = (e) => {
    if (e.target === modal) closeBookingPhotoModal();
  };

  modal.innerHTML = `
    <div style="background:#fff;border-radius:20px;max-width:640px;width:100%;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.35);position:relative;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid var(--border);">
        <strong>${escapeHtml(title)}</strong>
        <button type="button" onclick="closeBookingPhotoModal()" style="color:var(--muted);">${svgIcon("close", 20)}</button>
      </div>
      <div style="padding:18px;background:#f8fafc;display:flex;justify-content:center;">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" style="max-height:420px;width:100%;object-fit:contain;border-radius:12px;" />
      </div>
      ${note ? `<div style="padding:12px 20px 18px;font-size:13.5px;color:var(--muted);">${escapeHtml(note)}</div>` : ""}
    </div>`;
}

function closeBookingPhotoModal() {
  document.getElementById("petone-photo-modal")?.remove();
}

function toggleBookingStepDetail(stepIndex) {
  if (!Array.isArray(state.booking.expandedSteps)) {
    state.booking.expandedSteps = [2];
  }
  const idx = state.booking.expandedSteps.indexOf(stepIndex);
  if (idx >= 0) state.booking.expandedSteps.splice(idx, 1);
  else state.booking.expandedSteps.push(stepIndex);
  render();
}

function renderBookingDetail() {
  const defaultBk = (DEFAULT_MEMBER_DATA.bookings && DEFAULT_MEMBER_DATA.bookings[0]) || {};
  const hasExplicitId = Boolean(state.params && state.params.bookingId);
  const bk = hasExplicitId
    ? ((DEFAULT_MEMBER_DATA.bookings || []).find(x => x.id === state.params.bookingId) || defaultBk)
    : defaultBk;

  const activeBooking = state.booking || {};
  const matchedPet =
    (activeBooking.petId && state.pets.find(p => String(p.id) === String(activeBooking.petId))) ||
    (activeBooking.petName && state.pets.find(p => normalizeViText(p.name) === normalizeViText(activeBooking.petName))) ||
    (!hasExplicitId && bk.petName && state.pets.find(p => normalizeViText(p.name) === normalizeViText(bk.petName))) ||
    null;

  const petName = (!hasExplicitId && activeBooking.petName) || (matchedPet && matchedPet.name) || bk.petName || "Bé cưng";
  const petObj = {
    name: petName,
    species: (matchedPet && matchedPet.species) || (!hasExplicitId && activeBooking.petSpecies) || bk.petSpecies || "Thú cưng",
    breed: (matchedPet && matchedPet.breed) || (!hasExplicitId && activeBooking.petBreed) || bk.petBreed || "Chưa rõ giống",
    age: (matchedPet && matchedPet.age) || (!hasExplicitId && activeBooking.petAge) || bk.petAge || "1 tuổi",
    weight: (matchedPet && matchedPet.weight) || bk.petWeight || "Chưa cập nhật",
    note: (!hasExplicitId && activeBooking.note) || (matchedPet && matchedPet.note) || bk.note || "Không có lưu ý đặc biệt.",
    image: (matchedPet && matchedPet.image) || bk.image || "images/pet-may.jpg"
  };

  const matchedSrv = (!hasExplicitId && activeBooking.serviceId)
    ? PETONE_DATA.services.find(s => s.id === activeBooking.serviceId)
    : null;
  const matchedBr = (!hasExplicitId && activeBooking.branchId)
    ? PETONE_DATA.branches.find(x => x.id === activeBooking.branchId)
    : null;

  const serviceName = (matchedSrv && matchedSrv.name) || bk.service || "Tắm spa thư giãn";
  const branchName = (matchedBr && matchedBr.name) || bk.branch || "PetOne Tân Bình";
  const durationText = (matchedSrv && matchedSrv.duration) || bk.duration || "60–90 phút";
  const paymentText = bk.payment || "Thanh toán tại chi nhánh";
  const rawDate = (!hasExplicitId && activeBooking.date) || bk.dateText || bk.date || "Thứ Bảy, 24/08";
  const rawTime = (!hasExplicitId && activeBooking.time) || bk.time || "09:30";
  const timeText = `${rawTime} · ${rawDate}`;
  const bookingId = (!hasExplicitId && activeBooking.lastBookingId) || bk.id || "PC-2408-0930";

  const expandedSteps = Array.isArray(state.booking.expandedSteps) ? state.booking.expandedSteps : [2];
  const progressSteps = [
    {
      num: 1,
      title: "Chờ tiếp nhận",
      state: "done",
      badge: "Đã hoàn thành",
      updatedAt: "",
      desc: "",
      staffNote: "",
      photo: null
    },
    {
      num: 2,
      title: "Tiếp nhận và kiểm tra",
      state: "active",
      badge: "Đang thực hiện",
      updatedAt: `Cập nhật lúc ${rawTime} · ${rawDate}`,
      desc: "Nhân viên đang kiểm tra nhanh da, lông và xác nhận các lưu ý trước khi bắt đầu.",
      staffNote: `Đã ghi nhận thông tin của ${petName} (${petObj.species} · ${petObj.breed}). Nhân viên sẽ chăm sóc nhẹ nhàng theo lưu ý đã gửi.`,
      photo: {
        img: petObj.image || "images/dv-tam-spa.jpg",
        title: "Ảnh cập nhật",
        time: `${rawTime} · ${rawDate}`,
        caption: `Nhân viên đang kiểm tra cho ${petName}`
      }
    },
    {
      num: 3,
      title: "Tắm và vệ sinh",
      state: "upcoming",
      badge: "Sắp diễn ra",
      updatedAt: "",
      desc: "Làm sạch bằng sản phẩm dịu nhẹ phù hợp với tình trạng da và lông của bé.",
      staffNote: "",
      photo: null
    },
    {
      num: 4,
      title: "Sấy khô và chải lông",
      state: "upcoming",
      badge: "Sắp diễn ra",
      updatedAt: "",
      desc: "Sấy ở mức nhiệt phù hợp kết hợp chải gỡ rối nhẹ nhàng.",
      staffNote: "",
      photo: null
    },
    {
      num: 5,
      title: "Hoàn tất chăm sóc",
      state: "upcoming",
      badge: "Sắp diễn ra",
      updatedAt: "",
      desc: "Bàn giao bé cùng ghi chú theo dõi và hướng dẫn chăm sóc tại nhà.",
      staffNote: "",
      photo: null
    }
  ];

  return `
    <div class="container">
      <div class="breadcrumb">
        <a href="#services" onclick="navigate('services');return false;">Dịch vụ</a> /
        <span>Lịch hẹn</span> /
        <span>#${escapeHtml(bookingId)}</span>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:18px;">
        <div>
          <span class="eyebrow">THEO DÕI LỊCH CHĂM SÓC</span>
          <h1 class="page-hero-title" style="margin-bottom:4px;">Chi tiết lịch hẹn của ${escapeHtml(petName)}</h1>
          <div class="muted" style="font-size:13px;">#${escapeHtml(bookingId)} · ${escapeHtml(timeText)}</div>
        </div>
        <span class="status-badge success">${escapeHtml(bk.status || "Đã xác nhận")}</span>
      </div>

      <div class="card" style="padding:18px 22px;margin-bottom:20px;">
        <div class="grid-4" style="gap:16px;">
          <div>
            <div class="muted" style="font-size:12px;margin-bottom:4px;">Dịch vụ</div>
            <strong style="font-size:14px;">${escapeHtml(serviceName)}</strong>
          </div>
          <div>
            <div class="muted" style="font-size:12px;margin-bottom:4px;">Chi nhánh</div>
            <strong style="font-size:14px;">${escapeHtml(branchName)}</strong>
          </div>
          <div>
            <div class="muted" style="font-size:12px;margin-bottom:4px;">Thời lượng dự kiến</div>
            <strong style="font-size:14px;">${escapeHtml(durationText)}</strong>
          </div>
          <div>
            <div class="muted" style="font-size:12px;margin-bottom:4px;">Thanh toán</div>
            <strong style="font-size:14px;">${escapeHtml(paymentText)}</strong>
          </div>
        </div>
      </div>

      <div class="grid-2" style="gap:20px;margin-bottom:22px;align-items:stretch;">
        <div class="card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
            <span style="width:28px;height:28px;border-radius:8px;background:var(--cream);color:var(--orange);display:inline-flex;align-items:center;justify-content:center;">${svgIcon("heart", 15)}</span>
            <div>
              <div class="eyebrow" style="margin-bottom:2px;">THÚ CƯNG SỬ DỤNG DỊCH VỤ</div>
              <h3 style="font-size:18px;">Thông tin của bé</h3>
            </div>
          </div>

          <div style="display:flex;gap:14px;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border);margin-bottom:14px;">
            <img src="${escapeHtml(petObj.image || "images/pet-may.jpg")}" alt="${escapeHtml(petObj.name)}"
                 style="width:58px;height:58px;border-radius:14px;object-fit:cover;flex-shrink:0;" />
            <div>
              <strong style="font-size:16px;">${escapeHtml(petObj.name)}</strong>
              <div class="muted" style="font-size:12.5px;margin-top:2px;">
                ${escapeHtml(petObj.species || "Chó")} · ${escapeHtml(petObj.breed || "Poodle")} · ${escapeHtml(petObj.age || "2 tuổi")} · ${escapeHtml(petObj.weight || "4,2 kg")}
              </div>
              <div class="muted" style="font-size:11.5px;margin-top:2px;">Lưu ý nhỏ: Nhập cân và ăn thanh nhẹ.</div>
            </div>
          </div>

          <div style="font-size:13.5px;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;gap:12px;">
              <span class="muted">Gói dịch vụ</span>
              <strong>${escapeHtml(serviceName)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:12px;">
              <span class="muted">Lưu ý chăm sóc</span>
              <span style="text-align:right;max-width:68%;">${escapeHtml(petObj.note || state.booking.note || "Bé hơi sợ tiếng máy sấy lớn. Vui lòng cho bé làm quen từ từ.")}</span>
            </div>
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
              <span style="width:28px;height:28px;border-radius:8px;background:var(--blue-soft);color:var(--blue);display:inline-flex;align-items:center;justify-content:center;">${svgIcon("calendar", 15)}</span>
              <div>
                <div class="eyebrow" style="margin-bottom:2px;">THÔNG TIN DỊCH VỤ</div>
                <h3 style="font-size:18px;">Lịch hẹn của bạn</h3>
              </div>
            </div>

            <div style="font-size:13.5px;display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid #f1f5f9;">
                <span class="muted">Địa điểm</span>
                <strong>${escapeHtml(branchName)}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid #f1f5f9;">
                <span class="muted">Thời gian</span>
                <strong>${escapeHtml(timeText)}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:8px;border-bottom:1px solid #f1f5f9;">
                <span class="muted">Dự kiến hoàn tất</span>
                <span class="muted">Sau ${escapeHtml(durationText)}</span>
              </div>
              <div style="display:flex;justify-content:space-between;gap:12px;">
                <span class="muted">Thanh toán</span>
                <strong>${escapeHtml(paymentText)}</strong>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-outline btn-full" style="margin-top:18px;display:inline-flex;align-items:center;justify-content:center;gap:6px;" onclick="navigate('support')">
            ${svgIcon("phone", 15)} Liên hệ PetOne
          </button>
        </div>
      </div>

      <div class="card" style="background:#fffdf8;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
          <div>
            <span class="eyebrow">THEO DÕI TIẾN TRÌNH</span>
            <h2 style="font-size:22px;font-weight:900;margin-bottom:2px;">${escapeHtml(petName)} đang được chăm sóc</h2>
            <p class="muted" style="font-size:13px;">Xem ngay bước hiện tại và bằng chứng của các bước đã hoàn thành khi cần.</p>
          </div>
          <span class="status-badge success">Có thể cập nhật</span>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          ${progressSteps.map(st => {
            const isExpanded = expandedSteps.includes(st.num);
            const dotBg = st.state === "done"
              ? "#dcfce7;color:#15803d;border:1px solid #86efac;"
              : st.state === "active"
                ? "var(--blue);color:#fff;"
                : "#f3f4f6;color:#6b7280;border:1px solid #e5e7eb;";

            const badgeClass = st.state === "done" ? "success" : st.state === "active" ? "warn" : "info";

            return `
              <div style="border:1px solid ${st.state === "active" ? "#93c5fd" : "var(--border)"};border-radius:16px;background:${st.state === "active" ? "#f8fbff" : "#fff"};padding:14px 16px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span style="width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;background:${dotBg}">
                      ${st.state === "done" ? svgIcon("check", 13) : st.num}
                    </span>
                    <strong style="font-size:14.5px;">${escapeHtml(st.title)}</strong>
                    <span class="status-badge ${badgeClass}">${escapeHtml(st.badge)}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;">
                    ${st.updatedAt ? `<span class="muted" style="font-size:12px;">${escapeHtml(st.updatedAt)}</span>` : ""}
                    <button type="button" class="btn btn-ghost btn-sm" style="padding:4px 8px;font-size:12px;color:var(--blue);font-weight:800;display:inline-flex;align-items:center;gap:4px;"
                            onclick="toggleBookingStepDetail(${st.num})">
                      ${isExpanded ? `Thu gọn ${svgIcon("arrowUp", 13)}` : `Xem chi tiết ${svgIcon("arrowDown", 13)}`}
                    </button>
                  </div>
                </div>

                ${isExpanded ? `
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid #e5e7eb;padding-left:40px;">
                    ${st.desc ? `<p class="muted" style="font-size:13.5px;margin-bottom:12px;">${escapeHtml(st.desc)}</p>` : ""}

                    ${st.staffNote ? `
                      <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:12px;">
                        <div style="font-size:12px;font-weight:800;margin-bottom:4px;display:flex;align-items:center;gap:5px;">${svgIcon("clipboard", 14)} <span>Ghi chú từ nhân viên</span></div>
                        <p class="muted" style="font-size:13px;">${escapeHtml(st.staffNote)}</p>
                      </div>` : ""}

                    ${st.photo ? `
                      <div style="background:#fff8eb;border:1px solid #fde68a;border-radius:14px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
                        <div style="display:flex;gap:12px;align-items:center;">
                          <img src="${escapeHtml(st.photo.img)}" alt="${escapeHtml(st.photo.title)}"
                               style="width:76px;height:56px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
                          <div>
                            <strong style="font-size:13px;">${escapeHtml(st.photo.title)}</strong>
                            <div class="muted" style="font-size:11.5px;">${escapeHtml(st.photo.time)}</div>
                            <div class="muted" style="font-size:12.5px;margin-top:2px;">${escapeHtml(st.photo.caption)}</div>
                          </div>
                        </div>
                        <button type="button" class="btn btn-outline btn-sm" style="display:inline-flex;align-items:center;gap:5px;"
                                data-img="${escapeHtml(st.photo.img)}"
                                data-title="${escapeHtml(st.photo.title)} · ${escapeHtml(petName)}"
                                data-note="${escapeHtml(st.photo.caption)}"
                                onclick="openBookingPhotoModal(this.dataset.img, this.dataset.title, this.dataset.note)">
                          ${svgIcon("search", 13)} Mở lớn
                        </button>
                      </div>` : ""}
                  </div>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <span class="eyebrow">NHẬT KÝ CHĂM SÓC</span>
        <h3 style="font-size:20px;font-weight:900;margin-bottom:2px;">Cập nhật từ nhân viên</h3>
        <p class="muted" style="font-size:13px;margin-bottom:18px;">Các ghi nhận mới nhất sẽ được hiển thị trước, kèm thời gian và media khi có.</p>

        <div style="text-align:center;padding:24px 16px;">
          <div style="width:44px;height:44px;border-radius:12px;background:#f3f4f6;color:var(--muted);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">${svgIcon("calendar", 20)}</div>
          <div style="font-weight:800;font-size:14.5px;margin-bottom:4px;">Chưa có cập nhật chăm sóc</div>
          <p class="muted" style="font-size:12.5px;">Nhật ký chăm sóc sẽ được cập nhật khi thú cưng bắt đầu sử dụng dịch vụ.</p>
        </div>
      </div>

      <div class="card" style="background:#fffdf8;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
        <div style="display:flex;gap:12px;align-items:flex-start;">
          <span style="color:var(--orange);margin-top:2px;">${svgIcon("heart", 18)}</span>
          <div>
            <strong style="font-size:14.5px;">Sau khi hoàn tất dịch vụ</strong>
            <p class="muted" style="font-size:12.5px;margin-top:2px;">Trang này sẽ hiển thị tóm tắt chăm sóc, hướng dẫn sau dịch vụ và ảnh trước–sau nếu nhân viên có cung cấp.</p>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="if(isMember()){state.accountTab='bookings';navigate('account');}else{navigate('lookup',{tab:'booking'});}">
          Xem lịch hẹn
        </button>
      </div>
    </div>`;
}

function renderKnowledge() {
  const kbCats = [
    { name: "Dinh dưỡng", ico: "bowl" },
    { name: "Sức khỏe", ico: "heart" },
    { name: "Vệ sinh và làm đẹp", ico: "sparkle" },
    { name: "Huấn luyện và hành vi", ico: "bag" },
    { name: "Chăm sóc hằng ngày", ico: "calendar" },
    { name: "Cẩm nang giống loài", ico: "search" },
    { name: "Chăm sóc chó mèo con", ico: "home" },
    { name: "Chăm sóc chó mèo lớn tuổi", ico: "check" }
  ];

  const hasFilter =
    state.kb.cat !== "Tất cả" ||
    state.kb.pet !== "Tất cả" ||
    Boolean(state.kb.search.trim());

  const q = normalizeViText(state.kb.search);
  const tokens = q.split(/\s+/).filter(Boolean);

  const filteredArticles = PETONE_DATA.articles.filter(a => {
    const matchSearch = !tokens.length || matchesAllTokens(`${a.title} ${a.excerpt} ${a.category} ${a.pet}`, tokens);
    const matchPet = state.kb.pet === "Tất cả" || normalizeViText(a.pet).includes(normalizeViText(state.kb.pet));
    const matchCat = matchesKnowledgeCategory(a.category, state.kb.cat);
    return matchSearch && matchPet && matchCat;
  });

  const perPage = 9;
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / perPage));
  if (!state.kb.page || state.kb.page > totalPages) state.kb.page = 1;
  const startIdx = (state.kb.page - 1) * perPage;
  const visibleArticles = filteredArticles.slice(startIdx, startIdx + perPage);

  return `
    <div class="container">
      <div class="breadcrumb">
        <a href="#home" onclick="navigate('home');return false;">Trang chủ</a> /
        <span>Kiến thức chăm nuôi thú cưng</span>
      </div>

      <div class="kb-hero-banner">
        <div class="kb-hero-left">
          <span class="eyebrow" style="margin-bottom:8px;">KIẾN THỨC CHĂM NUÔI THÚ CƯNG</span>
          <h1 class="kb-hero-heading">Kiến thức giúp thú cưng khỏe mạnh và hạnh phúc hơn</h1>
          <p class="muted kb-hero-desc">
            Khám phá hướng dẫn dựa trên cơ sở khoa học và lời khuyên thực tế để hiểu, chăm sóc và nuôi dưỡng thú cưng tốt hơn.
          </p>

          <div class="kb-hero-search">
            <span style="color:var(--muted);display:flex;">${svgIcon("search", 16)}</span>
            <input
              id="kb-search-input"
              type="text"
              value="${escapeHtml(state.kb.search)}"
              placeholder="Tìm hướng dẫn chăm sóc, sức khỏe, dinh dưỡng..."
              oninput="handleKnowledgeSearch(this.value)"
            />
            ${state.kb.search ? `<button type="button" class="btn-ghost btn-sm" onclick="handleKnowledgeSearch('')">Xoá</button>` : ""}
          </div>

          <div class="kb-hero-chips">
            ${["Dinh dưỡng", "Sức khỏe", "Huấn luyện và hành vi"].map(tag => `
              <button type="button" class="kb-hero-chip ${state.kb.search === tag ? "active" : ""}"
                      data-tag="${escapeHtml(tag)}"
                      onclick="handleKnowledgeSearch(this.dataset.tag)">${escapeHtml(tag)}</button>`).join("")}
          </div>
        </div>

        <div class="kb-hero-right">
          <img src="images/cta-pets.jpg" alt="Kiến thức thú cưng PetOne" />
        </div>
      </div>

      <div class="kb-split-layout" id="kb-results-layout">
        <aside class="kb-sidebar-cats" id="kb-cat-section">
          <div class="kb-sidebar-head">
            <span class="eyebrow" style="margin-bottom:4px;">DANH MỤC</span>
            <h2 style="font-size:20px;font-weight:900;margin-bottom:4px;">Chủ đề kiến thức</h2>
            <p class="muted" style="font-size:13px;">Chọn chủ đề để lọc nhanh bài viết bên cạnh.</p>
          </div>

          <div class="kb-sidebar-list">
            <button type="button" class="kb-side-cat-btn ${state.kb.cat === "Tất cả" ? "active" : ""}"
                    onclick="state.kb.cat='Tất cả';state.kb.page=1;render()">
              <span>Tất cả chủ đề</span>
              <span class="kb-cat-arrow">${svgIcon("arrowRight", 14)}</span>
            </button>
            ${kbCats.map(c => {
              const active = state.kb.cat === c.name;
              return `
                <button type="button" class="kb-side-cat-btn ${active ? "active" : ""}"
                        data-cat="${escapeHtml(c.name)}"
                        onclick="state.kb.cat = state.kb.cat === this.dataset.cat ? 'Tất cả' : this.dataset.cat;state.kb.page=1;render()">
                  <span class="kb-cat-card-left">
                    <span class="kb-cat-ico">${svgIcon(c.ico, 15)}</span>
                    <span>${escapeHtml(c.name)}</span>
                  </span>
                  <span class="kb-cat-arrow">${svgIcon("arrowRight", 14)}</span>
                </button>`;
            }).join("")}
          </div>

          ${hasFilter ? `
            <button type="button" class="btn btn-outline btn-full btn-sm" style="margin-top:14px;"
                    onclick="state.kb.search='';state.kb.cat='Tất cả';state.kb.pet='Tất cả';state.kb.page=1;render()">
              Đặt lại bộ lọc
            </button>` : ""}
        </aside>

        <div class="kb-articles-main">
          <div class="kb-main-head">
            <div>
              <span class="eyebrow">BÀI VIẾT NỔI BẬT</span>
              <h2 class="section-title" style="font-size:28px;margin-bottom:4px;">
                ${state.kb.cat !== "Tất cả" ? escapeHtml(state.kb.cat) : "Bắt đầu với những hướng dẫn thiết yếu"}
              </h2>
              <p class="muted" style="font-size:13.5px;">
                ${state.kb.search.trim()
                  ? `Kết quả tìm kiếm cho "<strong>${escapeHtml(state.kb.search.trim())}</strong>"`
                  : "Các chủ đề được tuyển chọn nhằm hỗ trợ việc chăm sóc hằng ngày an toàn và có cơ sở hơn."}
              </p>
            </div>

            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <div class="tabs-row" style="margin-bottom:0;">
                ${["Tất cả", "Chó", "Mèo"].map(pet => `
                  <button type="button" class="tab-pill ${state.kb.pet === pet ? "active" : ""}"
                          onclick="state.kb.pet='${pet}';state.kb.page=1;render()">${pet}</button>`).join("")}
              </div>
              <span class="muted" style="font-size:13px;font-weight:700;">Trang ${state.kb.page}/${totalPages} · ${filteredArticles.length} bài viết</span>
            </div>
          </div>

          ${visibleArticles.length ? `
            <div class="grid-3">
              ${visibleArticles.map(a => `
                <div class="service-card" style="cursor:pointer;" onclick="navigate('article-detail',{id:'${a.id}'})">
                  <img src="${a.image}" alt="${escapeHtml(a.title)}" />
                  <div class="service-body">
                    <span style="font-size:11px;font-weight:800;color:var(--blue);">${escapeHtml(a.category)} · ${escapeHtml(a.pet)}</span>
                    <h3>${escapeHtml(a.title)}</h3>
                    <p class="muted" style="font-size:14px;">${escapeHtml(a.excerpt)}</p>
                    <div style="display:flex;justify-content:space-between;font-size:12px;margin-top:auto;padding-top:8px;" class="muted">
                      <span>${escapeHtml(a.date)} · ${escapeHtml(a.readTime)}</span>
                      <strong class="text-blue" style="display:inline-flex;align-items:center;gap:4px;">Đọc bài viết ${svgIcon("arrowRight", 13)}</strong>
                    </div>
                  </div>
                </div>`).join("")}
            </div>` : `
            <div class="card" style="text-align:center;padding:36px;">
              <h3 style="margin-bottom:8px;">Không tìm thấy bài viết phù hợp</h3>
              <p class="muted" style="font-size:14px;margin-bottom:16px;">Thử từ khóa khác hoặc bấm đặt lại bộ lọc.</p>
              <button type="button" class="btn btn-orange btn-sm"
                      onclick="state.kb.search='';state.kb.cat='Tất cả';state.kb.pet='Tất cả';state.kb.page=1;render()">Xem tất cả bài viết</button>
            </div>`}

          ${totalPages > 1 ? `
            <div class="pagination-row">
              <button type="button" class="page-btn" ${state.kb.page === 1 ? "disabled" : ""} onclick="changeKnowledgePage(${state.kb.page - 1})">← Trước</button>
              ${Array.from({ length: totalPages }, (_, idx) => idx + 1).map(num => `
                <button type="button" class="page-btn ${state.kb.page === num ? "active" : ""}" onclick="changeKnowledgePage(${num})">${num}</button>
              `).join("")}
              <button type="button" class="page-btn" ${state.kb.page === totalPages ? "disabled" : ""} onclick="changeKnowledgePage(${state.kb.page + 1})">Sau →</button>
            </div>` : ""}
        </div>
      </div>
    </div>`;
}

function renderArticleDetail() {
  const a = PETONE_DATA.articles.find(x => x.id === state.params.id) || PETONE_DATA.articles[0];
  const others = PETONE_DATA.articles.filter(x => x.id !== a.id);
  const prioritized = others.filter(
    x => normalizeViText(x.pet) === normalizeViText(a.pet) || normalizeViText(x.category) === normalizeViText(a.category)
  );
  const related = [...prioritized, ...others.filter(x => !prioritized.includes(x))].slice(0, 2);

  const steps = [
    ["01", "Cân nhắc độ tuổi và nếp sinh hoạt", "Độ tuổi, mức vận động, thể trạng, môi trường sống và nhu cầu sức khỏe hiện tại đều có thể ảnh hưởng đến cách chăm sóc phù hợp cho bé."],
    ["02", "Chọn những hành động rõ ràng, có thể theo dõi", "Hãy sử dụng nhãn sản phẩm, lịch ghi chép, dụng cụ chia khẩu phần và nhật ký quan sát thay vì chỉ dựa vào trí nhớ."],
    ["03", "Thực hiện thay đổi từ từ", "Trừ khi bác sĩ thú y có hướng dẫn khác, thay đổi từng bước sẽ giúp bạn dễ theo dõi mức độ thoải mái, khẩu vị, tiêu hóa và hành vi của bé."],
    ["04", "Đánh giá và điều chỉnh có trách nhiệm", "Hãy xem lại kế hoạch khi cân nặng, khả năng vận động, khí hậu, môi trường sống hoặc tình trạng sức khỏe của thú cưng thay đổi."]
  ];
  const refs = [
    ["WSAVA Global Nutrition Guidelines", "Khung tham khảo dinh dưỡng toàn cầu cho chó và mèo", "https://wsava.org/global-guidelines/global-nutrition-guidelines/"],
    ["AVMA Pet Foods and Nutrition", "Tổng quan dinh dưỡng và an toàn thực phẩm thú cưng", "https://www.avma.org/resources-tools/pet-owners/petcare/nutrition-general-recommendation"],
    ["ASPCA Animal Poison Control", "Thông tin tham khảo về các chất và thực phẩm cần tránh", "https://www.aspca.org/pet-care/animal-poison-control"]
  ];

  const extraSections = Array.isArray(a.sections) ? a.sections : [];

  return `
    <div class="container">
      <div class="breadcrumb">
        <a href="#home" onclick="navigate('home');return false;">Trang chủ</a> /
        <a href="#knowledge" onclick="navigate('knowledge');return false;">Kiến thức</a> /
        <span>${escapeHtml(a.title)}</span>
      </div>

      <div class="art-hero-box">
        <div>
          <span class="eyebrow">${escapeHtml(a.category)} · ${escapeHtml(a.pet)}</span>
          <h1 class="page-hero-title" style="font-size:36px;">${escapeHtml(a.title)}</h1>
          <p class="muted" style="font-size:15px;">${escapeHtml(a.excerpt)}</p>
          <div class="art-meta-grid">
            <div><span class="muted">Ban biên tập</span><div><strong>Ban biên tập PetOne</strong></div></div>
            <div><span class="muted">Xuất bản</span><div><strong>${escapeHtml(a.date)}</strong></div></div>
            <div><span class="muted">Cập nhật kiểm duyệt</span><div><strong>${escapeHtml(a.date)}</strong></div></div>
            <div><span class="muted">Thời gian đọc</span><div><strong>${escapeHtml(a.readTime)}</strong></div></div>
          </div>
          <div class="art-editorial-note" style="display:flex;align-items:flex-start;gap:8px;">
            <span style="color:var(--blue);margin-top:2px;">${svgIcon("check", 15)}</span>
            <span><strong>Trạng thái biên tập minh bạch:</strong> Bài viết mẫu nhằm cung cấp thông tin tham khảo hữu ích, không thay thế tư vấn thú y trực tiếp.</span>
          </div>
        </div>
        <img src="${a.image}" alt="${escapeHtml(a.title)}" style="width:100%;height:300px;object-fit:cover;border-radius:22px;" />
      </div>

      <div class="art-body-layout">
        <aside class="art-toc">
          <div style="font-size:13px;font-weight:900;margin-bottom:10px;">Mục lục</div>
          <a href="#sec-overview" class="art-toc-link" onclick="event.preventDefault();scrollToSection('sec-overview')">Tổng quan</a>
          <a href="#sec-steps" class="art-toc-link" onclick="event.preventDefault();scrollToSection('sec-steps')">Các bước thực hành</a>
          <a href="#sec-vet" class="art-toc-link" onclick="event.preventDefault();scrollToSection('sec-vet')">Lưu ý chuyên môn</a>
          <a href="#sec-refs" class="art-toc-link" onclick="event.preventDefault();scrollToSection('sec-refs')">Tài liệu tham khảo</a>
        </aside>

        <div>
          <div class="card" id="sec-overview" style="margin-bottom:24px;">
            <p class="muted" style="font-size:14px;margin-bottom:18px;">Thông tin chăm sóc nên luôn được xem trong bối cảnh tuổi, giống, tình trạng cơ thể, môi trường sống và lịch sử sức khỏe của từng bé.</p>
            <h2 style="font-size:24px;font-weight:900;margin-bottom:10px;">Bắt đầu từ nhu cầu riêng của từng bé</h2>
            <p class="muted" style="font-size:15px;">${escapeHtml(a.excerpt)} Hãy xem hướng dẫn này như một điểm khởi đầu có cấu trúc: theo dõi thay đổi theo thời gian, ghi chép lại và trao đổi với người có chuyên môn phù hợp trước những quyết định quan trọng về dinh dưỡng, sức khỏe hoặc hành vi.</p>
            ${extraSections.map(sec => `
              <div style="margin-top:16px;">
                <h4 style="font-size:16px;font-weight:800;margin-bottom:4px;">${escapeHtml(sec.heading)}</h4>
                <p class="muted" style="font-size:14px;">${escapeHtml(sec.body)}</p>
              </div>`).join("")}
            <div class="art-tip-box">
              <strong style="display:inline-flex;align-items:center;gap:6px;">${svgIcon("sparkle", 15)} Mẹo thực hành</strong>
              <p class="muted" style="font-size:13px;margin-top:4px;">Chỉ nên thay đổi một yếu tố trong nếp sinh hoạt tại một thời điểm để bạn dễ quan sát phản ứng của thú cưng hơn.</p>
            </div>
          </div>

          <div class="card" id="sec-steps" style="margin-bottom:24px;">
            <h2 style="font-size:24px;font-weight:900;margin-bottom:6px;">Khung thực hành đơn giản theo từng bước</h2>
            <p class="muted" style="font-size:14px;margin-bottom:10px;">Áp dụng lần lượt từng bước giúp bạn giữ nhịp chăm sóc ổn định mà không bị quá tải.</p>
            ${steps.map(s => `
              <div class="art-step-row">
                <div class="art-step-badge">${s[0]}</div>
                <div><h4 style="font-size:16px;font-weight:800;margin-bottom:4px;">${s[1]}</h4><p class="muted" style="font-size:14px;">${s[2]}</p></div>
              </div>`).join("")}
          </div>

          <div class="art-care-alert" id="sec-vet">
            <strong style="display:inline-flex;align-items:center;gap:6px;">${svgIcon("heart", 16)} Khi nào cần hỗ trợ chuyên môn</strong>
            <p class="muted" style="margin-top:6px;">Hãy liên hệ bác sĩ thú y khi triệu chứng kéo dài hoặc trở nặng, nghi ngờ ngộ độc hoặc có thắc mắc về thuốc, thú cưng khó thở, ngất xỉu, co giật, đau dữ dội hoặc xuất hiện tình trạng khẩn cấp khác. Không tự gây nôn hoặc cho thú cưng dùng thuốc của người nếu chưa có hướng dẫn cụ thể từ người có chuyên môn thú y.</p>
          </div>

          <div class="card" id="sec-refs">
            <h2 style="font-size:22px;font-weight:900;margin-bottom:6px;">Tài liệu tham khảo đáng tin cậy</h2>
            <p class="muted" style="font-size:13px;margin-bottom:16px;">Các tổ chức uy tín dưới đây cung cấp thêm tài liệu giáo dục. Việc liệt kê nguồn nhằm mục đích dẫn chiếu, không đồng nghĩa với việc các tổ chức này chứng thực bài viết mẫu.</p>
            ${refs.map(r => `
              <a href="${r[2]}" target="_blank" rel="noopener" class="art-ref-item">
                <div><strong>${r[0]}</strong><div class="muted" style="font-size:12px;">${r[1]}</div></div>
                <span class="text-blue" style="font-weight:800;">${svgIcon("arrowRight", 15)}</span>
              </a>`).join("")}
          </div>
        </div>
      </div>

      <div style="margin-top:16px;">
        <span class="eyebrow">TIẾP TỤC TÌM HIỂU</span>
        <h2 class="section-title" style="font-size:28px;margin-bottom:20px;">Bài viết liên quan</h2>
        <div class="grid-2">
          ${related.map(r => `
            <div class="service-card" style="cursor:pointer;" onclick="navigate('article-detail',{id:'${r.id}'})">
              <img src="${r.image}" alt="${escapeHtml(r.title)}" />
              <div class="service-body">
                <span style="font-size:11px;font-weight:800;color:var(--blue);">${escapeHtml(r.category)} · ${escapeHtml(r.pet)}</span>
                <h3>${escapeHtml(r.title)}</h3>
                <p class="muted" style="font-size:14px;">${escapeHtml(r.excerpt)}</p>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-top:auto;" class="muted">
                  <span>${escapeHtml(r.date)} · ${escapeHtml(r.readTime)}</span>
                  <strong class="text-blue" style="display:inline-flex;align-items:center;gap:4px;">Đọc bài viết ${svgIcon("arrowRight", 13)}</strong>
                </div>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </div>`;
}

function renderSupport() {
  const openFaq = state.supportFaqOpen ?? 0;
  const guides = [
    ["bag", "Đặt hàng", "Chọn quy cách, số lượng và kiểm tra thông tin giao nhận trước khi xác nhận.", "var(--cream)"],
    ["check", "Thanh toán", "Thanh toán khi nhận hàng hoặc chuyển khoản QR an toàn. PetOne không yêu cầu mật khẩu hay OTP.", "var(--blue-soft)"],
    ["cart", "Giao nhận", "Giao tiêu chuẩn 2–3 ngày; giao hoả tốc áp dụng tại TP. Hồ Chí Minh.", "#f1fbd0"],
    ["refresh", "Đổi trả", "Liên hệ trong 7 ngày nếu sản phẩm sai, thiếu hoặc hư hỏng khi vận chuyển.", "var(--cream)"],
    ["cash", "Hoàn tiền", "Khoản hoàn dự kiến được xử lý trong 3–7 ngày làm việc sau xác nhận.", "var(--blue-soft)"],
    ["user", "Bảo mật", "Thông tin của bạn chỉ được dùng để xử lý đơn và hỗ trợ khách hàng.", "#f1fbd0"]
  ];

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#home" onclick="navigate('home');return false;">Trang chủ</a> / <span>Hỗ trợ</span></div>
      <div class="sup-hero-box">
        <div>
          <span class="eyebrow" style="color:var(--lime);">HỖ TRỢ</span>
          <h1 class="page-hero-title" style="color:#fff;">Chúng tôi có thể<br>giúp gì cho bạn?</h1>
          <p style="opacity:0.92;max-width:520px;">Tìm hướng dẫn mua hàng, thanh toán, giao nhận, đổi trả và thông tin bảo mật được trình bày rõ ràng tại một nơi.</p>
        </div>
        <div class="sup-hero-paw" aria-hidden="true">${svgIcon("paw", 64)}</div>
      </div>

      <div class="sup-main-grid">
        <aside class="sup-side-card">
          <h3 style="font-size:16px;font-weight:900;margin-bottom:6px;">Chăm sóc khách hàng</h3>
<div class="sup-side-row"><span>${svgIcon("clock", 15)}</span><span>Tư vấn đơn hàng · 08:00–20:00</span></div>          <div class="sup-side-row"><span>${svgIcon("phone", 15)}</span><span>Hotline · 1900 6868</span></div>
          <div class="sup-side-row"><span>${svgIcon("pin", 15)}</span><span>Hỗ trợ tại ba chi nhánh</span></div>
        </aside>

        <div>
          <div class="grid-3" style="gap:16px;">
            ${guides.map(c => `
              <div class="sup-guide-card" style="background:${c[3]};">
                <div class="sup-guide-ico">${svgIcon(c[0], 18)}</div>
                <h4 style="font-size:15px;font-weight:800;">${c[1]}</h4>
                <p class="muted" style="font-size:12.5px;line-height:1.5;">${c[2]}</p>
              </div>`).join("")}
          </div>

          <div class="faq-card-box">
            <span class="eyebrow" style="margin-bottom:4px;">FAQ</span>
            <h2 style="font-size:24px;font-weight:900;margin-bottom:12px;">Câu hỏi thường gặp</h2>
            ${(PETONE_DATA.faqs || []).map((f, i) => {
              const isExpanded = openFaq === i;
              return `
                <div class="faq-row-item">
                  <button type="button" class="faq-trigger" onclick="toggleAccordion('supportFaqOpen', ${i})">
                    <span>${escapeHtml(f.q)}</span>
                    <span style="font-size:18px;color:var(--muted);flex-shrink:0;">${isExpanded ? "×" : "+"}</span>
                  </button>
                  ${isExpanded ? `<p class="faq-ans">${escapeHtml(f.a)}</p>` : ""}
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    </div>`;
}

function renderAbout() {
  const stories = [
    {
      num: "01", eyebrow: "01 · VỀ CHÚNG TÔI", title: "Mọi điều bé cần, trong một hành trình liền mạch",
      desc: "PetOne được xây dựng như một hệ sinh thái thân thiện dành cho người nuôi thú cưng hiện đại — từ sản phẩm thiết yếu đến dịch vụ chăm sóc tận tâm và kiến thức rõ ràng, dễ áp dụng.",
      img: "images/about-1.jpg", frameBg: "#FFF2D8", reverse: false
    },
    {
      num: "02", eyebrow: "02 · ĐỒNG HÀNH MỖI NGÀY", title: "Chăm sóc bắt đầu từ sự thấu hiểu",
      desc: "Mỗi thú cưng đều có thói quen, mức năng lượng và nhịp thích nghi riêng. PetOne ưu tiên sự nhẹ nhàng, minh bạch trong từng bước để bạn yên tâm đồng hành cùng bé mỗi ngày.",
      img: "images/hero-dog.jpg", frameBg: "#EEF4FF", reverse: true
    },
    {
      num: "03", eyebrow: "03 · TẦM NHÌN CỦA CHÚNG TÔI", title: "Trở thành người bạn đáng tin cậy của mọi gia đình có thú cưng",
      desc: "PetOne hướng đến một nền tảng dễ dùng, gần gũi và chủ động hơn, kết nối mua sắm, đặt lịch chăm sóc và thông tin đáng tin cậy trong một trải nghiệm thống nhất.",
      img: "images/cta-pets.jpg", frameBg: "#F1FBD0", reverse: false
    }
  ];

  const ecoItems = [
    { ico: "bag", title: "Khám phá cửa hàng", sub: "Sản phẩm thiết yếu cho bé mỗi ngày", bg: "var(--cream-soft)", border: "#f2e4c4", action: "navigate('shop')" },
    { ico: "heart", title: "Đặt lịch chăm sóc", sub: "Dịch vụ rõ ràng, lịch hẹn chủ động", bg: "var(--blue-soft)", border: "#d5e4ff", action: "startBooking(null)" },
    { ico: "sparkle", title: "Khám phá kiến thức", sub: "Thông tin đáng tin cậy cho người nuôi bé", bg: "#f4fbe0", border: "#d9ef9d", action: "navigate('knowledge')" }
  ];

  return `
    <div class="container">
      <div class="breadcrumb"><a href="#home" onclick="navigate('home');return false;">Trang chủ</a> / <span>Về chúng tôi</span></div>

      ${stories.map(st => `
        <div class="ab-story-row ${st.reverse ? "reverse" : ""}">
          <div class="ab-story-content">
            <span class="ab-ghost-num">${st.num}</span>
            <span class="eyebrow">${st.eyebrow}</span>
            <h1 class="${st.num === "01" ? "page-hero-title" : "section-title"}" style="margin-bottom:12px;">${st.title}</h1>
            <p class="muted" style="font-size:15px;">${st.desc}</p>
          </div>
          <div class="ab-story-media">
            <div class="ab-story-frame" style="background:${st.frameBg};"></div>
            <img src="${st.img}" alt="${escapeHtml(st.title)}" />
          </div>
        </div>`).join("")}

      <div style="margin-bottom:44px;">
        <span class="eyebrow">KẾT NỐI TRẢI NGHIỆM</span>
        <h2 class="section-title" style="margin-bottom:6px;">Hệ sinh thái All-in-One cho bạn và bé</h2>
        <p class="muted" style="margin-bottom:22px;">Ba mảng chạm nhau mượt mà, nhất quán, liền mạch.</p>
        <div class="grid-3" style="gap:16px;">
          ${ecoItems.map(item => `
            <div class="ab-eco-card" style="background:${item.bg};border:1px solid ${item.border};" onclick="${item.action}">
              <div style="display:flex;align-items:center;gap:14px;">
                <span class="ab-eco-ico">${svgIcon(item.ico, 18)}</span>
                <div><div style="font-weight:800;font-size:15px;">${item.title}</div><div class="muted" style="font-size:12.5px;">${item.sub}</div></div>
              </div>
              <span class="muted">${svgIcon("arrowRight", 16)}</span>
            </div>`).join("")}
        </div>
      </div>

      <div style="margin-bottom:44px;">
        <span class="eyebrow">GIÁ TRỊ CỐT LÕI</span>
        <h2 class="section-title" style="margin-bottom:6px;">Những điều PetOne luôn giữ vững</h2>
        <p class="muted" style="margin-bottom:22px;">Mọi ngày bên bé đều xứng đáng được chăm sóc với sự tận tâm và minh bạch.</p>
        <div class="grid-3">
          <div class="pillar-card pillar-orange" style="min-height:175px;"><div><span class="eyebrow" style="color:var(--dark);opacity:0.75;">01 · MINH BẠCH</span><h3>Chăm sóc dễ hiểu</h3></div><p style="font-size:14px;">Mọi quy trình, thông tin sản phẩm và mức giá đều rõ ràng để bạn dễ lựa chọn.</p></div>
          <div class="pillar-card pillar-blue" style="min-height:175px;"><div><span class="eyebrow" style="color:var(--lime);">02 · ĐỒNG HÀNH</span><h3>Đồng hành dài lâu</h3></div><p style="font-size:14px;opacity:0.92;">Lưu địa chỉ, lịch sử đơn và hồ sơ thú cưng giúp mỗi lần chăm sóc thuận tiện hơn.</p></div>
          <div class="pillar-card pillar-lime" style="min-height:175px;"><div><span class="eyebrow" style="color:var(--dark);opacity:0.75;">03 · CÁ NHÂN HÓA</span><h3>Tôn trọng từng bé</h3></div><p style="font-size:14px;">Lắng nghe thể trạng, độ tuổi và tính cách riêng của từng bé trong mọi dịch vụ.</p></div>
        </div>
      </div>

      <div class="ab-info-box">
        <span class="eyebrow">THÔNG TIN ĐƠN VỊ VẬN HÀNH</span>
        <h2 style="font-size:24px;font-weight:900;margin-bottom:4px;">PetOne Việt Nam</h2>
        <p class="muted" style="font-size:14px;margin-bottom:20px;">Nền tảng kết nối mua sắm, chăm sóc và kiến thức thú cưng đáng tin cậy.</p>
        <div class="grid-3" style="gap:14px;">
          <div class="ab-info-item"><span style="color:var(--blue);">${svgIcon("building", 20)}</span><div><div class="muted" style="font-size:11.5px;font-weight:700;">ĐƠN VỊ CHỦ QUẢN</div><strong style="font-size:13.5px;">Đơn vị TNHH PetOne Việt Nam</strong></div></div>
          <div class="ab-info-item"><span style="color:var(--blue);">${svgIcon("refresh", 20)}</span><div><div class="muted" style="font-size:11.5px;font-weight:700;">MÔ HÌNH HOẠT ĐỘNG</div><strong style="font-size:13.5px;">Mua sắm · Chăm sóc · Kiến thức</strong></div></div>
          <div class="ab-info-item"><span style="color:var(--blue);">${svgIcon("pin", 20)}</span><div><div class="muted" style="font-size:11.5px;font-weight:700;">KHU VỰC PHỤC VỤ</div><strong style="font-size:13.5px;">TP. Hồ Chí Minh · 3 chi nhánh</strong></div></div>
        </div>
      </div>

      <div>
        <span class="eyebrow">HỆ THỐNG CHI NHÁNH</span>
        <h2 class="section-title" style="margin-bottom:6px;">Hệ thống PetOne, chi nhánh dịch vụ</h2>
        <p class="muted" style="margin-bottom:24px;">Không gian được thiết kế sạch sẽ, thoải mái và thuận tiện cho cả bạn và thú cưng.</p>
        <div class="grid-3">
          ${PETONE_DATA.branches.map(b => `
            <div class="card" style="padding:16px;">
              <div class="ab-map-preview"><span class="ab-map-pin">${svgIcon("paw", 20)}</span></div>
              <span class="eyebrow text-orange" style="margin-bottom:4px;">CHI NHÁNH</span>
              <h3 style="font-size:18px;">${escapeHtml(b.name)}</h3>
              <p class="muted" style="font-size:13.5px;margin:6px 0 10px;">${escapeHtml(b.address)}</p>
              <div class="muted" style="font-size:12.5px;margin-bottom:14px;display:flex;align-items:center;gap:5px;">${svgIcon("clock", 13)} ${escapeHtml(b.hours)}</div>
              <a href="${getBranchMapUrl(b)}" target="_blank" rel="noopener" class="text-blue" style="font-size:13px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">Xem bản đồ ${svgIcon("arrowRight", 13)}</a>
            </div>`).join("")}
        </div>
      </div>
    </div>`;
}
function openLookupSampleOrder() {
  const pateProduct = (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS))
    ? PRODUCTS.find(p => normalizeViText(p.name || "").includes("pate"))
    : null;

  const sampleOrder = {
    id: "PO-882109",
    code: "PO-882109",
    date: "25/08/2026",
    status: "Đang giao",
    statusClass: "info",
    item: pateProduct ? pateProduct.name : "Pate cá ngừ mềm mịn cho mèo",
    image: pateProduct ? pateProduct.image : "images/sp-01-pate-ca-ngu-meo.jpg",
    qty: 1,
    total: 145000,
    shipping: "Giao hàng tiêu chuẩn",
    customerName: state.memberProfile?.name || DEFAULT_MEMBER_DATA?.name || "Nguyễn Minh Anh",
    address: state.addresses?.[0]?.address || "128 Nguyễn Thị Minh Khai, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh"
  };

  if (Array.isArray(state.orders) && !state.orders.some(o => o.id === sampleOrder.id)) {
    state.orders.unshift(sampleOrder);
  }
  if (DEFAULT_MEMBER_DATA && Array.isArray(DEFAULT_MEMBER_DATA.orders) && !DEFAULT_MEMBER_DATA.orders.some(o => o.id === sampleOrder.id)) {
    DEFAULT_MEMBER_DATA.orders.unshift(sampleOrder);
  }

  openOrderDetailById(sampleOrder.id);
}
function renderLookup() {
  const lk = state.lookup;
  const isOrder = lk.tab === "order";
  const isOtpStep = lk.step === "otp" && !lk.verified;
  const hasMatch = lk.verified && (lk.phone.startsWith("0900") || lk.code.includes("882104"));

  return `
    <div class="container" style="padding-top:12px;">
      <div class="breadcrumb"><a href="#home" onclick="navigate('home');return false;">Trang chủ</a> / <span>Tra cứu</span></div>
      <div class="split-card">
        <div class="split-left">
          <span class="eyebrow">KHÔNG CẦN TÀI KHOẢN</span>
          <h1 class="page-hero-title">Theo dõi hành trình cùng PetOne</h1>
          <p class="muted" style="margin-bottom:20px;">Nhập số điện thoại (10 số, bắt đầu bằng 0) đã sử dụng khi mua hàng hoặc đặt lịch để tra cứu thông tin của bạn.</p>
          <div class="tabs-row">
            <button type="button" class="tab-pill ${isOrder ? "active" : ""}" style="display:inline-flex;align-items:center;gap:6px;" onclick="state.lookup.tab='order';state.lookup.error='';state.lookup.step='phone';render()">${svgIcon("package", 14)} Tra cứu đơn hàng</button>
            <button type="button" class="tab-pill ${!isOrder ? "active" : ""}" style="display:inline-flex;align-items:center;gap:6px;" onclick="state.lookup.tab='booking';state.lookup.error='';state.lookup.step='phone';render()">${svgIcon("heart", 14)} Tra cứu lịch chăm sóc</button>
          </div>

          <form onsubmit="submitLookup(event)">
            ${
              isOtpStep
                ? `
                  <div class="field">
                    <label>Mã xác minh OTP 6 chữ số (đã gửi tới ${escapeHtml(lk.phone)} — thử nghiệm dùng 123456)</label>
                    <input id="lookup-otp-input" type="text" maxlength="6" inputmode="numeric"
                           class="${lk.error ? "input-error" : ""}"
                           value="${escapeHtml(lk.otp || "")}"
                           oninput="state.lookup.otp=this.value.replace(/\\D/g,'').slice(0,6);this.value=state.lookup.otp;state.lookup.error='';this.classList.remove('input-error')"
                           placeholder="123456" />
                    ${lk.error ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(lk.error)}</div>` : ""}
                  </div>
                  <button type="submit" class="btn btn-orange btn-full">Xác nhận OTP & tra cứu</button>
                  <div style="text-align:center;margin-top:10px;">
                    <button type="button" class="btn btn-ghost" onclick="state.lookup.step='phone';state.lookup.error='';state.lookup.otp='';render()">← Đổi số điện thoại</button>
                  </div>
                `
                : `
                  <div class="field">
                    <label>${isOrder ? "Mã đơn hàng" : "Mã lịch hẹn"} (Không bắt buộc)</label>
                    <input value="${escapeHtml(lk.code)}" oninput="state.lookup.code=this.value;if(state.lookup.verified){state.lookup.verified=false;state.lookup.step='phone';}" placeholder="Ví dụ: PO-882104" />
                  </div>
                  <div class="field">
                    <label>Số điện thoại đã dùng * (10 số, bắt đầu bằng 0)</label>
                    <input id="lookup-phone-input" type="tel" maxlength="10" inputmode="numeric"
                           class="${lk.error ? "input-error" : ""}"
                           value="${escapeHtml(lk.phone)}"
                           oninput="const prev=state.lookup.phone;state.lookup.phone=sanitizeVnPhoneInput(this.value);this.value=state.lookup.phone;if(state.lookup.phone!==prev){state.lookup.verified=false;state.lookup.step='phone';}state.lookup.error='';this.classList.remove('input-error')"
                           placeholder="0900000000 (nhập 0900000000 để xem đơn mẫu)" />
                    ${lk.error ? `<div style="color:#dc2626;font-size:12px;font-weight:700;margin-top:5px;">${escapeHtml(lk.error)}</div>` : ""}
                  </div>
                  <button type="submit" class="btn btn-orange btn-full">${lk.verified ? "Tra cứu theo mã" : "Gửi mã xác minh"}</button>
                `
            }
          </form>

          ${lk.verified ? `
            <div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--border);">
              <span class="eyebrow">ĐÃ XÁC MINH AN TOÀN</span>
              <h3 style="margin-bottom:12px;">${isOrder ? "Đơn hàng của bạn" : "Lịch chăm sóc của bạn"}</h3>
              ${hasMatch ? `
                <div class="option-card selected" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                  <div><strong>${isOrder ? "#PO-882104 · Pate cá ngừ mềm mịn" : "#PC-2408-0930 · Tắm spa thư giãn"}</strong><div class="muted" style="font-size:13px;">${isOrder ? "Trạng thái: Đang giao" : "09:30 · Thứ Bảy, 24/08"}</div></div>
                  <button class="btn btn-blue btn-sm" onclick="${isOrder ? "openLookupSampleOrder()" : "navigate('booking-detail')"}">Xem chi tiết</button>
                </div>` : `
                <div style="text-align:center;padding:24px;border:1px dashed var(--border);border-radius:16px;">
                  <h4>Chưa tìm thấy giao dịch phù hợp</h4>
                  <p class="muted" style="font-size:13px;margin:6px 0 14px;">Kiểm tra lại số điện thoại hoặc liên hệ PetOne để được hỗ trợ tra cứu.</p>
                  <button class="btn btn-outline btn-sm" onclick="navigate('support')">Liên hệ hỗ trợ</button>
                </div>`}
            </div>` : ""}
        </div>
        <div class="split-right-dark">
          <div style="width:48px;height:48px;border-radius:14px;background:var(--lime);color:var(--dark);display:flex;align-items:center;justify-content:center;">${svgIcon("shield", 22)}</div>
          <h2>Thông tin của bạn được bảo vệ</h2>
          <p style="color:#d1d5db;font-size:14px;">PetOne chỉ hiển thị các giao dịch Guest gắn với số điện thoại vừa được xác minh.</p>
          <ul style="color:#d1d5db;font-size:14px;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
            <li>Không cần tạo tài khoản.</li>
            <li>Giữ nguyên tiến trình và bằng chứng chăm sóc.</li>
            <li>Vẫn có thể liên hệ hỗ trợ theo từng giao dịch.</li>
          </ul>
        </div>
      </div>
    </div>`;
}

function submitLookup(e) {
  if (e && e.preventDefault) e.preventDefault();
  const lk = state.lookup;

  // Đang ở bước xác nhận mã OTP
  if (lk.step === "otp" && !lk.verified) {
    const otpEl = document.getElementById("lookup-otp-input");
    const otpCode = (otpEl ? otpEl.value : (lk.otp || "")).replace(/\D/g, "").slice(0, 6);
    lk.otp = otpCode;

    if (otpCode !== "123456") {
      lk.error = "Mã OTP không đúng (thử nghiệm dùng 123456).";
      render();
      document.getElementById("lookup-otp-input")?.focus();
      return;
    }

    lk.error = "";
    lk.step = "phone";
    lk.otp = "";
    lk.verified = true;
    render();
    return;
  }

  // Bước kiểm tra số điện thoại
  const phoneEl = document.getElementById("lookup-phone-input");
  const rawPhone = phoneEl ? phoneEl.value : lk.phone;
  const check = validateVnPhone(rawPhone);
  lk.phone = check.digits;
  if (!check.valid) {
    lk.verified = false;
    lk.step = "phone";
    lk.error = check.message;
    render();
    document.getElementById("lookup-phone-input")?.focus();
    return;
  }

  lk.error = "";
  if (lk.verified) {
    // Đã xác minh số này rồi thì tra cứu trực tiếp theo mã/SĐT mới nhập
    render();
    return;
  }

  lk.step = "otp";
  lk.otp = "";
  render();
  document.getElementById("lookup-otp-input")?.focus();
}

function saveAccountProfile() {
  const nameEl = document.getElementById("acc-profile-name");
  const phoneEl = document.getElementById("acc-profile-phone");
  const emailEl = document.getElementById("acc-profile-email");
  const check = validateVnPhone(phoneEl ? phoneEl.value : DEFAULT_MEMBER_DATA.phone);
  if (!check.valid) {
    state.profileSavedMsg = "";
    if (phoneEl) {
      phoneEl.value = check.digits;
      phoneEl.classList.add("input-error");
      showInlinePhoneError(phoneEl, check.message);
      phoneEl.focus();
    }
    return;
  }
  if (nameEl && nameEl.value.trim()) {
    DEFAULT_MEMBER_DATA.name = nameEl.value.trim();
  }
  DEFAULT_MEMBER_DATA.phone = check.digits;
  if (emailEl) {
    DEFAULT_MEMBER_DATA.email = emailEl.value.trim();
  }
  state.profileSavedMsg = "✓ Đã cập nhật hồ sơ cá nhân thành công.";
  render();
}
function getLatestAccountOrder() {
  if (state.checkout && state.checkout.lastOrder && typeof state.checkout.lastOrder === "object") {
    const lastId = String(state.checkout.lastOrder.id || state.checkout.lastOrder.code || "");
    const inOrders = Array.isArray(state.orders)
      ? state.orders.find(o => String(o.id || o.code || "") === lastId)
      : null;
    if (inOrders) return inOrders;
    if (Array.isArray(state.orders) && state.orders.length > 0 && state.orders[0] === state.checkout.lastOrder) {
      return state.orders[0];
    }
  }

  if (Array.isArray(state.orders) && state.orders.length > 0) {
    return state.orders[0];
  }

  return null;
}

function getLatestOrderBannerInfo(latestOrd) {
  if (!latestOrd) {
    return {
      id: "",
      headline: "Chưa có đơn hàng nào",
      subtext: "Khám phá các sản phẩm chăm sóc thú cưng tại cửa hàng PetOne.",
      btnLabel: "Mua sắm ngay",
      btnAction: "navigate('shop')"
    };
  }

  const ordId = String(latestOrd.id || latestOrd.code || "");
  const statusNorm = normalizeViText(latestOrd.status || "");
  const itemText = latestOrd.item ? ` · ${latestOrd.item}` : "";

  let headline = "Đơn hàng đã được tiếp nhận";
  let subtext = `Đặt ngày ${latestOrd.date || "hôm nay"}${itemText} · Trạng thái: ${latestOrd.status || "Chờ xử lý"}`;

  if (statusNorm.includes("dang giao") || statusNorm.includes("van chuyen")) {
    headline = "Đơn hàng đang trên đường đến bạn";
    subtext = `Đặt ngày ${latestOrd.date || "hôm nay"}${itemText} · Dự kiến giao hôm nay, trước 20:00`;
  } else if (statusNorm.includes("da giao")) {
    headline = "Đơn hàng đã giao thành công";
    subtext = `Đặt ngày ${latestOrd.date || "hôm nay"}${itemText} · Đã giao tới địa chỉ nhận`;
  } else if (statusNorm.includes("huy")) {
    headline = "Đơn hàng đã được huỷ";
    subtext = `Đặt ngày ${latestOrd.date || "hôm nay"}${itemText}`;
  }

  return {
    id: ordId,
    headline,
    subtext,
    btnLabel: "Theo dõi đơn hàng",
    btnAction: `openOrderDetailById('${escapeHtml(ordId)}')`
  };
}
function renderAccount() {
  if (!isMember()) { openAuthModal("otp"); return renderHome(); }
  const isNew = state.role === "member-new";
  const userName = isNew ? "ada" : DEFAULT_MEMBER_DATA.name;
  const tab = state.accountTab;

  const menu = [
    ["overview", "home", "Tổng quan"],
    ["profile", "user", "Hồ sơ cá nhân"],
    ["addresses", "pin", "Sổ địa chỉ"],
    ["orders", "bag", "Đơn hàng"],
    ["settings", "sparkle", "Cài đặt"],
    ["pets", "paw", "Thú cưng của tôi"],
    ["wishlist", "heart", "Yêu thích"],
    ["bookings", "calendar", "Lịch hẹn"]
  ];

  let body = "";
  if (tab === "overview") {
    const latestOrd = !isNew ? getLatestAccountOrder() : null;
    const bannerInfo = getLatestOrderBannerInfo(latestOrd);

    body = `
      <span class="eyebrow">TÀI KHOẢN PETONE</span>
      <h1 class="page-hero-title">Chào ${isNew ? "ada" : escapeHtml(DEFAULT_MEMBER_DATA.shortName)}, hôm nay của bạn thế nào?</h1>
      <div class="grid-3" style="margin:20px 0;">
        <div class="card" style="cursor:pointer;" onclick="state.accountTab='orders';render()"><span class="muted">Đơn hàng</span><div style="font-size:28px;font-weight:900;">${isNew ? 0 : state.orders.length}</div></div>
        <div class="card" style="cursor:pointer;" onclick="state.accountTab='wishlist';render()"><span class="muted">Yêu thích</span><div style="font-size:28px;font-weight:900;">${state.wishlist.length}</div></div>
        <div class="card" style="cursor:pointer;" onclick="state.accountTab='pets';render()"><span class="muted">Thú cưng</span><div style="font-size:28px;font-weight:900;">${isNew ? 0 : state.pets.length}</div></div>
      </div>
      ${isNew ? `
        <div class="card" style="text-align:center;padding:40px;">
          <h3>Tài khoản mới đã sẵn sàng</h3>
          <p class="muted" style="margin:8px 0 18px;">Địa chỉ, hồ sơ thú cưng, đơn hàng và lịch chăm sóc mới sẽ xuất hiện tại đây.</p>
          <button class="btn btn-orange" onclick="startBooking(null)">Đặt lịch đầu tiên</button>
        </div>` : `
       <div style="background:var(--blue);color:#fff;border-radius:20px;padding:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
          <div>
            <span class="eyebrow" style="color:var(--lime);">ĐƠN HÀNG GẦN NHẤT${bannerInfo.id ? ` · #${escapeHtml(bannerInfo.id)}` : ""}</span>
            <h3 style="font-size:18px;margin-top:4px;">${escapeHtml(bannerInfo.headline)}</h3>
            <div style="font-size:13px;opacity:0.9;">${escapeHtml(bannerInfo.subtext)}</div>
          </div>
          <button type="button" class="btn btn-lime btn-sm" onclick="${bannerInfo.btnAction}">${escapeHtml(bannerInfo.btnLabel)}</button>
        </div>
        <div class="grid-2">
          <div class="card">
            <span class="eyebrow">LỊCH SẮP TỚI</span>
            <h3>Chăm sóc của Mây</h3>
            <p class="muted" style="margin:8px 0 14px;">Tắm spa thư giãn · 09:30 · PetOne Tân Bình</p>
            <button class="btn btn-ghost btn-sm" style="display:inline-flex;align-items:center;gap:4px;" onclick="navigate('booking-detail')">Xem chi tiết ${svgIcon("arrowRight", 13)}</button>
          </div>
          <div class="card" style="display:flex;gap:14px;align-items:center;">
            <img src="images/pet-may.jpg" alt="Mây" style="width:84px;height:84px;border-radius:16px;object-fit:cover;" />
            <div><span class="eyebrow">BÉ CỦA BẠN</span><h3>Mây</h3><p class="muted" style="font-size:13px;">Poodle · 2 tuổi · 4,2 kg</p></div>
          </div>
        </div>`}`;
  } else if (tab === "orders") {
    const filtered = state.orderFilter === "Tất cả" ? state.orders : state.orders.filter(o => o.status === state.orderFilter);
    body = `
      <h1 class="page-hero-title">Lịch sử đơn hàng</h1>
      <div class="tabs-row">
        ${["Tất cả", "Chờ xử lý", "Đang giao", "Đã giao", "Đã huỷ"].map(st => `<button class="tab-pill ${state.orderFilter === st ? "active" : ""}" onclick="state.orderFilter='${st}';render()">${st}</button>`).join("")}
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${filtered.map(o => `
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:18px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);">
              <div><strong>#${escapeHtml(o.id)}</strong> <span class="muted" style="font-size:12px;">· Đặt ngày ${escapeHtml(o.date)}</span></div>
              <span class="status-badge ${escapeHtml(o.statusClass || "info")}">${escapeHtml(o.status)}</span>
            </div>
            <div style="padding:18px;display:flex;justify-content:space-between;align-items:center;gap:14px;">
              <div style="display:flex;gap:14px;align-items:center;">
                <img src="${escapeHtml(o.image || "")}" alt="${escapeHtml(o.item || "")}" style="width:60px;height:60px;border-radius:12px;object-fit:cover;" />
                <div><strong>${escapeHtml(o.item)}</strong><div class="muted" style="font-size:12px;">Số lượng: ${o.qty} · ${escapeHtml(o.shipping)}</div></div>
              </div>
              <strong class="text-orange">${fmtVND(o.total)}</strong>
            </div>
            <div class="order-bar">
              <button type="button" class="btn btn-outline btn-sm" onclick="openOrderDetailById('${escapeHtml(o.id)}')">Xem chi tiết</button>
              ${o.status === "Chờ xử lý" ? `<button type="button" class="btn btn-outline btn-sm" onclick="openCancelModal('${escapeHtml(o.id)}')">Huỷ đơn</button>` : ""}
              ${o.status === "Đang giao" ? `<button type="button" class="btn btn-orange btn-sm" onclick="openOrderDetailById('${escapeHtml(o.id)}')">Theo dõi đơn</button>` : ""}
              ${o.status === "Đã giao" ? `<button type="button" class="btn btn-lime btn-sm" onclick="navigate('shop')">Mua lại</button>` : ""}
            </div>
          </div>`).join("")}
      </div>`;
  } else if (tab === "addresses") {
    body = `
      <div class="section-head"><h1 class="page-hero-title">Sổ địa chỉ</h1><button class="btn btn-orange btn-sm" onclick="alert('Chức năng thêm địa chỉ mới trong prototype')">Thêm địa chỉ +</button></div>
      <div class="grid-2">${state.addresses.map(a => `<div class="card"><h4>${escapeHtml(a.label)} ${a.isDefault ? '<span class="status-badge warn">MẶC ĐỊNH</span>' : ""}</h4><p style="font-size:14px;margin:8px 0;">${escapeHtml(a.receiver)} · ${escapeHtml(a.phone)}</p><p class="muted" style="font-size:13px;">${escapeHtml(getAddressText(a))}</p></div>`).join("")}</div>`;
  } else if (tab === "pets") {
    body = `
      <div class="section-head">
        <h1 class="page-hero-title">Thú cưng của tôi</h1>
        <button class="btn btn-orange btn-sm" onclick="state.accountTab='add-pet';render()">Thêm thú cưng +</button>
      </div>
      ${state.pets.length ? `
        <div class="grid-2">
          ${state.pets.map(pt => `
            <div class="card" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
              <img src="${pt.image}" alt="${escapeHtml(pt.name)}" style="width:74px;height:74px;border-radius:14px;object-fit:cover;" />
              <div style="flex:1;min-width:140px;">
                <h3>${escapeHtml(pt.name)}</h3>
                <p class="muted" style="font-size:13px;">${escapeHtml(pt.breed)} · ${escapeHtml(pt.age)} · ${escapeHtml(pt.weight)}</p>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
<button type="button" class="btn btn-outline btn-sm" onclick="startBooking(null, '${escapeHtml(pt.id)}')">Đặt dịch vụ</button>                <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger-text);border-color:#fecaca;" onclick="deletePetById('${escapeHtml(pt.id)}')">Xoá</button>
              </div>
            </div>
          `).join("")}
        </div>
      ` : `
        <div class="card" style="text-align:center;padding:40px;">
          <p class="muted" style="margin-bottom:14px;">Bạn chưa lưu hồ sơ thú cưng nào.</p>
          <button type="button" class="btn btn-orange btn-sm" onclick="state.accountTab='add-pet';render()">Thêm thú cưng đầu tiên</button>
        </div>
      `}`;
 } else if (tab === "add-pet") {
    const previewSrc = state.newPetPreview || "images/pet-may.jpg";
    body = `
      <h1 class="page-hero-title">Chào thành viên mới!</h1>
      <form class="card" onsubmit="handleAddPetSubmit(event)">
        <div class="form-grid">
          <div class="field"><label>Tên của bé *</label><input id="new-pet-name" required placeholder="Ví dụ: Mây" /></div>
          <div class="field"><label>Loài *</label><select id="new-pet-species"><option>Chó</option><option>Mèo</option><option>Thú nhỏ</option></select></div>
          <div class="field"><label>Giống</label><input id="new-pet-breed" placeholder="Ví dụ: Poodle" /></div>
          <div class="field"><label>Cân nặng (kg)</label><input id="new-pet-weight" placeholder="4.2 kg" /></div>
        </div>
        <div class="field">
          <label>Ảnh của bé</label>
          <div class="pet-upload-row">
            <img id="new-pet-preview-img" src="${escapeHtml(previewSrc)}" alt="Xem trước ảnh thú cưng" class="pet-upload-preview" />
            <div class="pet-upload-actions">
              <input id="new-pet-image-input" type="file" accept="image/*" onchange="handleNewPetImageChange(event)" />
              <span class="muted" style="font-size:12px;">Chọn ảnh JPG/PNG từ máy; nếu không chọn sẽ dùng ảnh mặc định.</span>
            </div>
          </div>
        </div>
        <div class="field"><label>Sức khỏe & lưu ý chăm sóc</label><textarea id="new-pet-note" rows="3" placeholder="Ví dụ: Bé sợ âm thanh lớn..."></textarea></div>
        <div style="display:flex;gap:12px;"><button type="button" class="btn btn-outline" onclick="state.newPetPreview='';state.accountTab='pets';render()">Huỷ</button><button type="submit" class="btn btn-orange">Lưu thú cưng</button></div>
      </form>`;
  } else if (tab === "bookings") {
    const bk = (DEFAULT_MEMBER_DATA.bookings && DEFAULT_MEMBER_DATA.bookings[0]) || {
      status: "Đã xác nhận", service: "Tắm spa thư giãn", petName: "Mây", time: "09:30", dateText: "Thứ Bảy, 24/08", branch: "PetOne Tân Bình"
    };
    body = `
      <div class="section-head"><h1 class="page-hero-title">Lịch hẹn chăm sóc</h1><button class="btn btn-orange btn-sm" onclick="startBooking(null)">Đặt lịch mới</button></div>
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
        <div><span class="status-badge success">${escapeHtml(bk.status)}</span><h3 style="margin:6px 0;">${escapeHtml(bk.service)} · ${escapeHtml(bk.petName)}</h3><div class="muted" style="font-size:13px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${svgIcon("clock", 13)} <span>${escapeHtml(bk.time)} · ${escapeHtml(bk.dateText)}</span> · ${svgIcon("pin", 13)} <span>${escapeHtml(bk.branch)}</span></div></div>
        <button class="btn btn-outline" onclick="navigate('booking-detail')">Xem chi tiết</button>
      </div>`;
  } else if (tab === "wishlist") {
    const wishedProds = PETONE_DATA.products.filter(p => state.wishlist.includes(p.id));
    body = `<h1 class="page-hero-title">Sản phẩm yêu thích</h1>${wishedProds.length ? `<div class="grid-3">${wishedProds.map(productCardHTML).join("")}</div>` : `<div class="card" style="text-align:center;padding:40px;display:flex;align-items:center;justify-content:center;gap:6px;" class="muted">${svgIcon("heart", 15)} Nhấn biểu tượng trái tim trên sản phẩm để lưu vào đây.</div>`}`;
  } else if (tab === "profile") {
    body = `
      <h1 class="page-hero-title">Hồ sơ cá nhân</h1>
      <div class="card">
        <div class="form-grid">
          <div class="field"><label>Họ và tên</label><input id="acc-profile-name" value="${escapeHtml(userName)}" /></div>
          <div class="field"><label>Số điện thoại (10 số, bắt đầu bằng 0)</label><input id="acc-profile-phone" type="tel" maxlength="10" inputmode="numeric" value="${escapeHtml(sanitizeVnPhoneInput(DEFAULT_MEMBER_DATA.phone))}" oninput="state.profileSavedMsg=''" /></div>
          <div class="field"><label>Email</label><input id="acc-profile-email" value="${escapeHtml(DEFAULT_MEMBER_DATA.email)}" /></div>
          <div class="field"><label>Ngày sinh</label><input type="date" /></div>
        </div>
        ${state.profileSavedMsg ? `<div style="color:#15803d;font-size:13px;font-weight:700;margin-top:8px;">${escapeHtml(state.profileSavedMsg)}</div>` : ""}
        <div style="margin-top:16px;"><button type="button" class="btn btn-orange btn-sm" onclick="saveAccountProfile()">Lưu hồ sơ</button></div>
      </div>`;
  } else {
    body = `<h1 class="page-hero-title">Cài đặt tài khoản</h1><div class="grid-2"><div class="card"><h3>Thay đổi mật khẩu</h3><div class="field" style="margin-top:12px;"><label>Mật khẩu mới</label><input type="password" placeholder="Tối thiểu 8 ký tự" /></div><button class="btn btn-orange btn-sm">Cập nhật mật khẩu</button></div><div class="card"><h3>Lựa chọn thông báo</h3><label class="filter-check"><input type="checkbox" checked /> Cập nhật đơn hàng</label><label class="filter-check"><input type="checkbox" checked /> Nhắc lịch chăm sóc</label><label class="filter-check"><input type="checkbox" checked /> Ưu đãi PetOne</label></div></div>`;
  }
  const isMobileMenu = Boolean(state.mobileAccountMenuOpen ?? true);

  const mobileMenuView = `
    <div class="mobile-acc-page">
      <span class="eyebrow">TÀI KHOẢN PETONE</span>
      <h1 class="page-hero-title" style="margin-bottom:6px;">Tài khoản của bạn</h1>
      <p class="muted" style="margin-bottom:18px;">Chọn một mục để xem và quản lý thông tin.</p>

      <div class="card mobile-acc-header-card">
        <div class="mobile-acc-avatar">${escapeHtml(userName[0].toUpperCase())}</div>
        <div>
          <strong style="font-size:16px;">${escapeHtml(userName)}</strong>
          <div class="muted" style="font-size:12.5px;">Thành viên từ 2025</div>
        </div>
      </div>

      <div class="card mobile-acc-list">
        ${menu.map(m => `
          <button type="button" class="mobile-acc-item ${tab === m[0] ? "active" : ""}"
                  onclick="state.accountTab='${m[0]}';state.profileSavedMsg='';state.mobileAccountMenuOpen=false;render()">
            <span class="mobile-acc-item-left">
              <span class="mobile-acc-icon">${svgIcon(m[1], 16)}</span>
              <span>${m[2]}</span>
            </span>
            <span class="muted">${svgIcon("arrowRight", 14)}</span>
          </button>
        `).join("")}
      </div>

      <div class="mobile-acc-extra-cards">
        <button type="button" class="card mobile-acc-subcard mobile-acc-help"
                onclick="navigate('support')">
          <div style="display:flex;align-items:center;gap:12px;">
            <span class="mobile-acc-icon-plain">${svgIcon("info", 17)}</span>
            <div style="text-align:left;">
              <strong>Cần hỗ trợ?</strong>
              <div class="muted" style="font-size:12.5px;">PetOne luôn sẵn sàng hỗ trợ bạn</div>
            </div>
          </div>
          <span>${svgIcon("arrowRight", 15)}</span>
        </button>

        <button type="button" class="card mobile-acc-subcard mobile-acc-logout"
                onclick="state.mobileAccountMenuOpen=true;switchDemoRole('guest');navigate('home')">
          <div style="display:flex;align-items:center;gap:12px;">
            <span>${svgIcon("logout", 17)}</span>
            <div style="text-align:left;">
              <strong>Đăng xuất</strong>
              <div style="font-size:12.5px;opacity:0.85;">Thoát khỏi tài khoản trên thiết bị này</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  `;

  const mobileDetailView = `
    <div class="mobile-acc-detail">
      <button type="button" class="mobile-acc-back-btn"
              onclick="state.mobileAccountMenuOpen=true;render()">
        ${svgIcon("arrowLeft", 15)}
        <span>Quay lại tài khoản</span>
      </button>
      <div>${body}</div>
    </div>
  `;

  return `
    <div class="container" style="padding-top:28px;">
      <div class="account-layout desktop-account-layout">
        <aside class="account-sidebar">
          <div style="display:flex;gap:12px;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border);">
            <div style="width:44px;height:44px;border-radius:12px;background:var(--blue);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;">${escapeHtml(userName[0].toUpperCase())}</div>
            <div><strong>${escapeHtml(userName)}</strong><div class="muted" style="font-size:12px;">Thành viên từ 2025</div></div>
          </div>
          <div class="account-nav">
            ${menu.map(m => `<button class="acc-nav-btn ${tab === m[0] ? "active" : ""}" onclick="state.accountTab='${m[0]}';state.profileSavedMsg='';render()"><span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon(m[1], 15)} ${m[2]}</span><span>${svgIcon("arrowRight", 13)}</span></button>`).join("")}
            <button class="acc-nav-btn" style="color:var(--danger-text);margin-top:8px;" onclick="switchDemoRole('guest');navigate('home')"><span style="display:inline-flex;align-items:center;gap:8px;">${svgIcon("logout", 15)} Đăng xuất</span></button>
          </div>
        </aside>
        <div>${body}</div>
      </div>

      <div class="mobile-account-layout">
        ${isMobileMenu ? mobileMenuView : mobileDetailView}
      </div>
    </div>`;
}
function handleAddPetSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const name = (document.getElementById("new-pet-name")?.value || "").trim();
  const species = document.getElementById("new-pet-species")?.value || "Chó";
  const breed = (document.getElementById("new-pet-breed")?.value || "").trim() || species;
  const weight = (document.getElementById("new-pet-weight")?.value || "").trim() || "—";
  const note = (document.getElementById("new-pet-note")?.value || "").trim();
  if (!name) return;

  const previewImg = document.getElementById("new-pet-preview-img")?.getAttribute("src");
  const chosenImage =
    state.newPetPreview ||
    (previewImg && previewImg.startsWith("data:image/") ? previewImg : "") ||
    "images/pet-may.jpg";

  state.pets.push({
    id: "pet-" + Date.now(),
    name,
    species,
    breed,
    age: "1 tuổi",
    weight,
    note,
    lastCare: "Mới thêm",
    image: chosenImage
  });

  state.newPetPreview = "";
  if (typeof saveState === "function") saveState();
  state.accountTab = "pets";
  render();
}
function deletePetById(petId) {
  if (!Array.isArray(state.pets)) return;
  const target = state.pets.find(pt => pt.id === petId);
  const label = target ? target.name : "thú cưng này";

  if (!confirm(`Bạn có chắc muốn xoá hồ sơ của ${label} không?`)) return;

  state.pets = state.pets.filter(pt => pt.id !== petId);
  if (typeof saveState === "function") saveState();
  render();
}
function handleNewPetImageChange(event) {
  const file = event && event.target && event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    state.newPetPreview = e.target.result || "";
    const imgEl = document.getElementById("new-pet-preview-img");
    if (imgEl && state.newPetPreview) {
      imgEl.src = state.newPetPreview;
      
    }
  };
  reader.readAsDataURL(file);
}
/* =========================================================
   5. HIỆU ỨNG PHÁO HOA & KHỞI CHẠY
   ========================================================= */
function launchFireworks() {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#FF8A24", "#2864F0", "#D7F36A", "#FF4D6D", "#FFD166", "#FFFFFF"];
  const particles = [];
  const origins = [
    { x: canvas.width * 0.5, y: canvas.height * 0.45 },
    { x: canvas.width * 0.25, y: canvas.height * 0.55 },
    { x: canvas.width * 0.75, y: canvas.height * 0.55 }
  ];

  origins.forEach((origin) => {
    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7 + 3;
      particles.push({
        x: origin.x,
        y: origin.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        alpha: 1
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.985;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.012;

      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    });

    if (alive) requestAnimationFrame(animate);
    else canvas.remove();
  }

  animate();
}

updateCartBadge();
updateFloatingActions();
render();
/* =========================================================
   NÚT VỀ ĐẦU TRANG NẰM CUỐI CỤM NÚT NỔI GÓC PHẢI
   ========================================================= */
(function initBackToTopInFloatStack() {
  const findFloatStack = () => {
    // Ưu tiên tìm các selector cụm nút nổi phổ biến; nếu không có thì dò phần tử fixed chứa nút gọi/zalo ở góc phải
    const direct =
      document.querySelector(".petone-float-stack, .float-btns, .floating-buttons, .contact-float, .quick-contact");
    if (direct) return direct;

    const candidates = Array.from(document.querySelectorAll("body *")).filter((el) => {
      const style = window.getComputedStyle(el);
      if (style.position !== "fixed") return false;
      const rect = el.getBoundingClientRect();
      const onRightBottom = rect.right > window.innerWidth - 120 && rect.bottom > window.innerHeight - 360;
      const hasTelOrZalo = Boolean(el.querySelector('a[href^="tel:"], a[href*="zalo"]')) || /z/i.test(el.textContent || "");
      return onRightBottom && hasTelOrZalo && rect.width < 140;
    });

    // Chọn phần tử bao ngoài nhỏ nhất phù hợp
    candidates.sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height);
    return candidates[0] || null;
  };

  const mount = () => {
    const stack = findFloatStack();
    if (!stack) return false;

    if (!document.getElementById("petoneBackToTop")) {
      const btn = document.createElement("button");
      btn.id = "petoneBackToTop";
      btn.type = "button";
      btn.className = "petone-back-to-top";
      btn.setAttribute("aria-label", "Về đầu trang");
      btn.title = "Về đầu trang";
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      `;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth"
        });
      });

      stack.appendChild(btn);
    }

    const toggleVisibility = () => {
      stack.classList.toggle("is-back-top-visible", window.scrollY > 320);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    return true;
  };

  if (!mount()) {
    window.addEventListener("DOMContentLoaded", mount, { once: true });
    setTimeout(mount, 500);
  }
})();
/* =========================================================
   THAY ẢNH BẢN ĐỒ VÀO ĐẦU MỖI .card CHI NHÁNH
   ========================================================= */
(function mountBranchMapsIntoCards() {
  const MAP_BY_TITLE = {
    "petone tân bình": {
      src: "images/map-tan-binh.jpg",
      alt: "Bản đồ PetOne Tân Bình - 18 Cộng Hòa"
    },
    "petone quận 1": {
      src: "images/map-quan-1.jpg",
      alt: "Bản đồ PetOne Quận 1 - 128 Nguyễn Thị Minh Khai"
    },
    "petone gò vấp": {
      src: "images/map-go-vap.jpg",
      alt: "Bản đồ PetOne Gò Vấp - 245 Phan Văn Trị"
    }
  };

  function applyBranchMaps() {
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
      const h3 = card.querySelector("h3");
      if (!h3) return;

      const key = h3.textContent.trim().toLowerCase();
      const cfg = MAP_BY_TITLE[key];
      if (!cfg) return;

      // Tìm phần tử đầu tiên nằm trước h3 (chính là khối placeholder/banner của card)
      const topBlock = Array.from(card.children).find((el) => el !== h3 && !el.contains(h3));
      if (!topBlock) return;

      const existingImg = topBlock.querySelector("img.petone-branch-map-photo");
      if (existingImg) {
        if (existingImg.getAttribute("src") !== cfg.src) {
          existingImg.setAttribute("src", cfg.src);
          existingImg.alt = cfg.alt;
        }
        return;
      }

      topBlock.style.overflow = "hidden";
      topBlock.style.borderRadius = "12px";
      topBlock.style.position = "relative";
      topBlock.style.background = "#eef2f6";

      topBlock.innerHTML = `
        <img
          class="petone-branch-map-photo"
          src="${cfg.src}"
          alt="${cfg.alt}"
          style="display:block;width:100%;height:175px;object-fit:cover;border-radius:0;position:relative;z-index:2;"
        />
      `;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyBranchMaps, { once: true });
  } else {
    applyBranchMaps();
  }

  let timer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(applyBranchMaps, 60);
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
/* =========================================================
   BẤM "XEM TẤT CẢ CHI NHÁNH" -> CHUYỂN VỀ CHÚNG TÔI & CUỘN TỚI MỤC CHI NHÁNH
   ========================================================= */
(function initJumpToBranchesSection() {
  let jumpDeadline = 0;

  const findBranchesTarget = () => {
    // Ưu tiên tìm phần tử chứa đúng cụm "Hệ thống PetOne, chi nhánh dịch vụ" hoặc tên cả 3 chi nhánh
    const all = Array.from(document.querySelectorAll("section, div, h1, h2, h3, h4"));

    const byHeading = all.find((el) => {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      return /hệ thống petone.*chi nhánh dịch vụ/i.test(txt) && txt.length < 120;
    });
    if (byHeading) {
      return byHeading.closest("section") || byHeading.parentElement || byHeading;
    }

    const byThreeBranches = all.find((el) => {
      const txt = (el.textContent || "").toLowerCase();
      return (
        txt.includes("petone tân bình") &&
        txt.includes("petone quận 1") &&
        txt.includes("petone gò vấp") &&
        el.offsetParent !== null
      );
    });
    return byThreeBranches || null;
  };

  const scrollToTargetWithOffset = (el) => {
    if (!el || el.offsetParent === null) return false;
    const headerOffset = 92; // Trừ chiều cao thanh header phía trên
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth"
    });
    return true;
  };

  const pumpJump = () => {
    if (Date.now() > jumpDeadline) return;
    const target = findBranchesTarget();
    if (target && scrollToTargetWithOffset(target)) {
      // Dừng sớm sau khi đã cuộn gần tới nơi
      const rect = target.getBoundingClientRect();
      if (Math.abs(rect.top - 92) < 24) {
        jumpDeadline = 0;
        return;
      }
    }
    requestAnimationFrame(() => setTimeout(pumpJump, 50));
  };

  document.addEventListener(
    "click",
    (e) => {
      const trigger = e.target.closest("a, button, [role='button'], span, div");
      if (!trigger) return;

      const label = (trigger.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!label.includes("xem tất cả chi nhánh")) return;

      jumpDeadline = Date.now() + 700;
      setTimeout(pumpJump, 40);
    },
    true
  );
})();
/* =========================================================
   TÍNH TỔNG ĐƠN HÀNG (FREESHIP >= 499.000Đ) & MÃ GIẢM GIÁ
   ========================================================= */
const PETONE_SHIP_CONFIG = {
  freeThreshold: 499000,
  standardFee: 25000,
  expressFee: 45000
};

// Danh sách mã ví dụ — bạn có thể sửa/thêm mã thực tế của shop
const PETONE_PROMO_CODES = {
  PETONE10: { type: "percent", value: 10, label: "Giảm 10% đơn hàng" },
  GIAM30K: { type: "fixed", value: 30000, label: "Giảm 30.000đ" }
};

let petoneAppliedPromo = null; // Lưu mã hiện tại: { code, discountAmount, label }

function formatVnd(amount) {
  return `${Math.max(0, Math.round(amount)).toLocaleString("vi-VN")}đ`;
}

function calcShippingFee(subtotal, shippingMethod = "standard") {
  if (subtotal <= 0) return 0;
  if (shippingMethod === "express") {
    return PETONE_SHIP_CONFIG.expressFee;
  }
  return subtotal >= PETONE_SHIP_CONFIG.freeThreshold ? 0 : PETONE_SHIP_CONFIG.standardFee;
}

function calcDiscountAmount(subtotal, promo) {
  if (!promo || subtotal <= 0) return 0;
  if (promo.type === "percent") {
    return Math.min(subtotal, Math.round((subtotal * promo.value) / 100));
  }
  return Math.min(subtotal, promo.value);
}

function computeCheckoutTotals(subtotal, shippingMethod = "standard") {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const shippingFee = calcShippingFee(safeSubtotal, shippingMethod);
  const discountAmount = petoneAppliedPromo
    ? calcDiscountAmount(safeSubtotal, petoneAppliedPromo)
    : 0;
  const total = Math.max(0, safeSubtotal + shippingFee - discountAmount);
  const remainingForFreeShip = Math.max(0, PETONE_SHIP_CONFIG.freeThreshold - safeSubtotal);

  return {
    subtotal: safeSubtotal,
    shippingFee,
    discountAmount,
    total,
    isFreeStandardShip: shippingMethod !== "express" && safeSubtotal >= PETONE_SHIP_CONFIG.freeThreshold,
    remainingForFreeShip
  };
}

function applyPromoCode(rawCode, subtotal) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) {
    petoneAppliedPromo = null;
    return { ok: false, message: "Vui lòng nhập mã giảm giá." };
  }

  const found = PETONE_PROMO_CODES[code];
  if (!found) {
    return { ok: false, message: "Mã giảm giá không hợp lệ hoặc chưa áp dụng." };
  }

  petoneAppliedPromo = {
    code,
    type: found.type,
    value: found.value,
    label: found.label
  };

  const saved = calcDiscountAmount(subtotal, petoneAppliedPromo);
  return {
    ok: true,
    message: `Đã áp dụng mã ${code} (${found.label}, giảm ${formatVnd(saved)}).`
  };
}
/* =========================================================
   ÂM THANH BÁO THÀNH CÔNG KHI ĐẶT HÀNG / ĐẶT LỊCH
   ========================================================= */
function playPetoneSuccessSound() {
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    // Hai nốt dịu nhẹ (C6 -> G6) tạo cảm giác xác nhận hoàn tất thân thiện
    const notes = [
      { freq: 1046.5, start: 0, duration: 0.14, gain: 0.08 },
      { freq: 1567.98, start: 0.11, duration: 0.24, gain: 0.09 }
    ];

    notes.forEach(({ freq, start, duration, gain }) => {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + start);

      amp.gain.setValueAtTime(0.0001, now + start);
      amp.gain.exponentialRampToValueAtTime(gain, now + start + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);

      osc.connect(amp);
      amp.connect(ctx.destination);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.02);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 600);
  } catch (_) {
    // Bỏ qua nếu trình duyệt chặn âm thanh
  }
}
/* =========================================================
   TỰ ĐỘNG PHÁT ÂM THANH KHI ĐẶT HÀNG / ĐẶT LỊCH THÀNH CÔNG
   ========================================================= */
(function initPetoneOrderAndBookingSound() {
  let pendingSuccessTone = false;
  let clearTimer = null;

  const armTone = () => {
    pendingSuccessTone = true;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => {
      pendingSuccessTone = false;
    }, 1200);
  };

  // 1. Khi người dùng bấm các nút xác nhận đặt hàng hoặc đặt lịch
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("button, [role='button'], a");
      if (!btn) return;
      const text = (btn.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();

      const isSubmitAction =
        /đặt hàng|hoàn tất đơn|xác nhận đơn|xác nhận đặt lịch|hoàn tất đặt lịch|đặt lịch ngay/i.test(text) &&
        !/xem dịch vụ|chọn dịch vụ/i.test(text);

      if (isSubmitAction) {
        armTone();
      }
    },
    true
  );

  // 2. Khi màn hình chuyển sang trạng thái thành công (render thông báo thành công / mã đơn / mã lịch)
  const observer = new MutationObserver(() => {
    if (!pendingSuccessTone) return;
    const bodyText = (document.body.textContent || "").toLowerCase();
    const hasSuccessScreen =
      bodyText.includes("đặt hàng thành công") ||
      bodyText.includes("đặt lịch thành công") ||
      bodyText.includes("cảm ơn bạn đã đặt") ||
      bodyText.includes("mã đơn hàng") ||
      bodyText.includes("mã lịch hẹn");

    if (hasSuccessScreen) {
      pendingSuccessTone = false;
      clearTimeout(clearTimer);
      if (typeof playPetoneSuccessSound === "function") {
        playPetoneSuccessSound();
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();