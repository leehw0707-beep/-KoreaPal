/* KoreaPal v8.3.1 — Generative UI situation matrix (45 items, en / zh / vi / ko / th, verified 2026-12-25).
   Loaded before app.js. UI strings + 72h plan templates live here so the v4 i18n stays untouched.
   v8.2: people wording (apps you can use now / apps you can't use yet / what to use instead) + sol.* solution cards.
   v8.2.1: phone-number + roaming-esim carry HelloUSIM (KakaoTalk chat / website) links first, with a 5-language transparency note.
   v8.2.2: link audit fixes — E-Gen emergency room / pharmacy / hospital maps (Korean, 1330 interpreter), Medical Korea EN,
   NHIS Guidance for foreigners, Seoul housing deep links + i-ros + Gov24, VisitKorea Shopping (Alipay+ / WeChat Pay / UnionPay),
   k.ride + Kakao T download / service links.
   v8.2.3: Google Search Console ownership meta tag added in index.html (no UI or data change).
   v8.2.4: Naver Search Advisor ownership meta tag added in index.html (no UI or data change).
   v8.3.1: desktop-only wide layout (nav rail · hero · floating cards · larger type) (≥960px) in styles.css + index.html sidebar wrapper + app.js paintSide(); phone layout/data untouched. */
window.KP_GENUI = {
 "meta": {
  "app": "KoreaPal",
  "version": "8.3.1",
  "verified": "2026-12-25",
  "languages": [
   "en",
   "zh",
   "vi",
   "ko",
   "th"
  ],
  "note": "Generative UI situation matrix — verified 2026-12-25. 5 languages (en/zh/vi/ko/th). v8.2: human wording (apps you can use now / apps you can't use yet / what to use instead) + sol.* solution cards. v8.2.1: phone-number and roaming-esim link to the HelloUSIM prepaid-SIM help channel (KakaoTalk chat / website) with a transparency note. No personal data stored. v8.2.2: link audit fixes — E-Gen emergency room / pharmacy maps (Korean, 1330 interpreter), Medical Korea English, NHIS Guidance for foreigners, Seoul housing deep links (Find Housing, Rental Contract Guide) + i-ros + Gov24, VisitKorea Shopping (Alipay+ / WeChat Pay / UnionPay), k.ride + Kakao T download / service links."
 },
 "ui": {
  "eyebrow": {
   "en": "LIVE · MY STATUS",
   "zh": "实时 · 我的状态",
   "vi": "TRỰC TIẾP · TRẠNG THÁI",
   "ko": "실시간 · 내 상태",
   "th": "เรียลไทม์ · สถานะของฉัน"
  },
  "title": {
   "en": "Your Korea, right now",
   "zh": "你现在的韩国，一看就懂",
   "vi": "Hàn Quốc của bạn, ngay lúc này",
   "ko": "지금 내 상태, 바로 보기",
   "th": "เกาหลีของคุณ ตอนนี้เลย"
  },
  "sub": {
   "en": "Tap your status, type one word — apps you can use now, apps you can't use yet and what to do instead reshuffle live.",
   "zh": "点选状态，输入一个词：现在能用的 App、暂时不能用的 App、替代做法马上重排。",
   "vi": "Chọn trạng thái, nhập một từ — ứng dụng dùng được ngay, ứng dụng chưa dùng được và cách thay thế tự sắp xếp lại.",
   "ko": "상태 칩을 누르고 한 단어만 입력하세요. 지금 쓸 수 있는 앱·아직 못 쓰는 앱·대신 할 방법이 바로 바뀝니다.",
   "th": "แตะสถานะของคุณ พิมพ์หนึ่งคำ — แอปที่ใช้ได้ตอนนี้ แอปที่ยังใช้ไม่ได้ และทางเลือกแทนจะจัดใหม่ทันที"
  },
  "openSheet": {
   "en": "Open full screen",
   "zh": "全屏打开",
   "vi": "Mở toàn màn hình",
   "ko": "전체 화면으로 열기",
   "th": "เปิดเต็มจอ"
  },
  "sheetTitle": {
   "en": "My Status",
   "zh": "我的状态",
   "vi": "Trạng thái của tôi",
   "ko": "내 상태",
   "th": "สถานะของฉัน"
  },
  "lbl.visa": {
   "en": "Purpose / visa",
   "zh": "目的 / 签证",
   "vi": "Mục đích / visa",
   "ko": "목적 · 비자",
   "th": "วัตถุประสงค์ / วีซ่า"
  },
  "lbl.day": {
   "en": "Time since arrival",
   "zh": "入境阶段",
   "vi": "Đã đến Hàn",
   "ko": "도착 단계",
   "th": "เวลาตั้งแต่เข้าประเทศ"
  },
  "lbl.have": {
   "en": "What you have now",
   "zh": "目前持有",
   "vi": "Bạn đang có",
   "ko": "지금 가진 것",
   "th": "สิ่งที่คุณมีตอนนี้"
  },
  "v.d4": {
   "en": "D-2/D-4 student",
   "zh": "D-2/D-4 留学生",
   "vi": "Du học D-2/D-4",
   "ko": "D-2/D-4 유학생",
   "th": "นักเรียน D-2/D-4"
  },
  "v.e9": {
   "en": "E-9/E-7 worker",
   "zh": "E-9/E-7 上班族",
   "vi": "Lao động E-9/E-7",
   "ko": "E-9/E-7 직장인",
   "th": "พนักงาน E-9/E-7"
  },
  "v.h1": {
   "en": "H-1 working holiday",
   "zh": "H-1 打工度假",
   "vi": "H-1 kỳ nghỉ làm việc",
   "ko": "H-1 워킹홀리데이",
   "th": "H-1 ทำงานท่องเที่ยว"
  },
  "v.tour": {
   "en": "Visa-free / tourist",
   "zh": "免签 / 旅游",
   "vi": "Miễn visa / du lịch",
   "ko": "무비자 · 여행",
   "th": "ไม่ต้องวีซ่า / ท่องเที่ยว"
  },
  "v.other": {
   "en": "Other long stay",
   "zh": "其他长期居留",
   "vi": "Lưu trú dài hạn khác",
   "ko": "기타 장기체류",
   "th": "พำนักระยะยาวอื่น ๆ"
  },
  "vs.d4": {
   "en": "D-2/D-4",
   "zh": "D-2/D-4",
   "vi": "D-2/D-4",
   "ko": "D-2/D-4",
   "th": "D-2/D-4"
  },
  "vs.e9": {
   "en": "E-9/E-7",
   "zh": "E-9/E-7",
   "vi": "E-9/E-7",
   "ko": "E-9/E-7",
   "th": "E-9/E-7"
  },
  "vs.h1": {
   "en": "H-1",
   "zh": "H-1",
   "vi": "H-1",
   "ko": "H-1",
   "th": "H-1"
  },
  "vs.tour": {
   "en": "Tourist",
   "zh": "旅游",
   "vi": "Du lịch",
   "ko": "여행",
   "th": "ท่องเที่ยว"
  },
  "vs.other": {
   "en": "Long stay",
   "zh": "长期居留",
   "vi": "Dài hạn",
   "ko": "장기체류",
   "th": "พำนักยาว"
  },
  "d.0": {
   "en": "Day 0–3",
   "zh": "入境 0–3 天",
   "vi": "Ngày 0–3",
   "ko": "입국 0~3일",
   "th": "วันที่ 0–3"
  },
  "d.1": {
   "en": "Day 4–14",
   "zh": "4–14 天",
   "vi": "Ngày 4–14",
   "ko": "4~14일",
   "th": "วันที่ 4–14"
  },
  "d.2": {
   "en": "Day 15–90",
   "zh": "15–90 天",
   "vi": "Ngày 15–90",
   "ko": "15~90일",
   "th": "วันที่ 15–90"
  },
  "d.3": {
   "en": "90+ days",
   "zh": "90 天以上",
   "vi": "Trên 90 ngày",
   "ko": "90일+",
   "th": "90 วันขึ้นไป"
  },
  "h.phone": {
   "en": "Korean number",
   "zh": "韩国手机号",
   "vi": "Số Hàn Quốc",
   "ko": "한국 번호",
   "th": "เบอร์เกาหลี"
  },
  "h.arc": {
   "en": "ARC",
   "zh": "ARC 登录证",
   "vi": "Thẻ ARC",
   "ko": "ARC",
   "th": "ARC"
  },
  "h.bank": {
   "en": "Korean bank",
   "zh": "韩国账户",
   "vi": "Tài khoản Hàn",
   "ko": "한국 계좌",
   "th": "บัญชีเกาหลี"
  },
  "on": {
   "en": "Yes",
   "zh": "有",
   "vi": "Có",
   "ko": "있음",
   "th": "มี"
  },
  "off": {
   "en": "No",
   "zh": "没有",
   "vi": "Không",
   "ko": "없음",
   "th": "ไม่มี"
  },
  "searchPh": {
   "en": "One word — bank, delivery, hospital…",
   "zh": "一个词 — 银行、外卖、医院…",
   "vi": "Một từ — ngân hàng, giao hàng, bệnh viện…",
   "ko": "한 단어로 — 은행, 배달, 병원…",
   "th": "หนึ่งคำ — ธนาคาร, ส่งอาหาร, โรงพยาบาล…"
  },
  "searchLabel": {
   "en": "Search your situation",
   "zh": "搜索情况",
   "vi": "Tìm tình huống",
   "ko": "상황 검색",
   "th": "ค้นหาสถานการณ์ของคุณ"
  },
  "clear": {
   "en": "Clear",
   "zh": "清除",
   "vi": "Xóa",
   "ko": "지우기",
   "th": "ล้าง"
  },
  "quickLabel": {
   "en": "Quick asks",
   "zh": "快捷提问",
   "vi": "Hỏi nhanh",
   "ko": "빠른 질문",
   "th": "ถามด่วน"
  },
  "sec.works": {
   "en": "Apps you can use now",
   "zh": "现在能用的 App",
   "vi": "App dùng được ngay",
   "ko": "지금 쓸 수 있는 앱",
   "th": "แอปที่ใช้ได้ตอนนี้"
  },
  "sec.needs": {
   "en": "Apps you can't use yet",
   "zh": "暂时不能用的 App",
   "vi": "App chưa dùng được",
   "ko": "아직 못 쓰는 앱",
   "th": "แอปที่ยังใช้ไม่ได้"
  },
  "sec.work": {
   "en": "What to use instead",
   "zh": "可以先用这些",
   "vi": "Dùng tạm cách này",
   "ko": "대신 이렇게 하세요",
   "th": "ใช้ตัวนี้แทน"
  },
  "sec.plan": {
   "en": "Next 72 hours",
   "zh": "未来 72 小时优先级",
   "vi": "Ưu tiên 72 giờ tới",
   "ko": "다음 72시간 우선순위",
   "th": "72 ชั่วโมงข้างหน้า"
  },
  "share": {
   "en": "Share this screen",
   "zh": "分享此画面",
   "vi": "Chia sẻ màn hình này",
   "ko": "이 화면 공유하기",
   "th": "แชร์หน้าจอนี้"
  },
  "shareSub": {
   "en": "Nothing is saved on a server — your state rides in the link",
   "zh": "不存服务器 — 状态都在链接里",
   "vi": "Không lưu máy chủ — trạng thái nằm trong link",
   "ko": "서버 저장 없음 — 상태가 링크에 담겨요",
   "th": "ไม่มีการบันทึกบนเซิร์ฟเวอร์ — สถานะของคุณอยู่ในลิงก์"
  },
  "shareDone": {
   "en": "Share link copied",
   "zh": "已复制分享链接",
   "vi": "Đã sao chép link chia sẻ",
   "ko": "공유 링크를 복사했어요",
   "th": "คัดลอกลิงก์แชร์แล้ว"
  },
  "shareFail": {
   "en": "Couldn't copy — copy the link in the address bar",
   "zh": "复制失败 — 请复制地址栏链接",
   "vi": "Không sao chép được — hãy chép link trên thanh địa chỉ",
   "ko": "복사가 안 됐어요 — 주소창의 링크를 복사해 주세요",
   "th": "คัดลอกไม่ได้ — คัดลอกลิงก์จากแถบที่อยู่"
  },
  "reset": {
   "en": "Reset",
   "zh": "重置",
   "vi": "Đặt lại",
   "ko": "초기화",
   "th": "รีเซ็ต"
  },
  "count": {
   "en": "{n}",
   "zh": "{n} 项",
   "vi": "{n} mục",
   "ko": "{n}개",
   "th": "{n}"
  },
  "open": {
   "en": "Open",
   "zh": "打开",
   "vi": "Mở",
   "ko": "열기",
   "th": "เปิด"
  },
  "details": {
   "en": "Details",
   "zh": "详情",
   "vi": "Chi tiết",
   "ko": "자세히",
   "th": "รายละเอียด"
  },
  "cardBtn": {
   "en": "Korean card",
   "zh": "韩语卡片",
   "vi": "Thẻ tiếng Hàn",
   "ko": "한국어 카드",
   "th": "การ์ดภาษาเกาหลี"
  },
  "when": {
   "en": "When it works",
   "zh": "什么时候能用",
   "vi": "Khi nào dùng được",
   "ko": "언제 열려요",
   "th": "เมื่อไหร่จะใช้ได้"
  },
  "why": {
   "en": "Why it's not ready yet",
   "zh": "为什么还不能用",
   "vi": "Vì sao chưa dùng được",
   "ko": "왜 아직 안 되나요",
   "th": "ทำไมยังใช้ไม่ได้"
  },
  "seeNote": {
   "en": "Check note",
   "zh": "确认备注",
   "vi": "Ghi chú kiểm tra",
   "ko": "확인 메모",
   "th": "ดูบันทึก"
  },
  "waTitle": {
   "en": "Use instead",
   "zh": "可以先这样",
   "vi": "Dùng thay thế",
   "ko": "대신 쓸 수 있는 방법",
   "th": "ใช้ตัวนี้แทน"
  },
  "usedFor": {
   "en": "You asked about",
   "zh": "你问的是",
   "vi": "Bạn hỏi về",
   "ko": "찾은 항목",
   "th": "คุณถามถึง"
  },
  "waNone": {
   "en": "Works as-is — no workaround needed.",
   "zh": "现在的状态就能用 — 不需要绕行。",
   "vi": "Dùng được ngay — không cần cách vòng.",
   "ko": "지금 상태로는 바로 됩니다 — 우회가 필요 없어요.",
   "th": "ใช้ได้เลย — ไม่ต้องมีทางเลี่ยง"
  },
  "noMatch": {
   "en": "No match for “{q}”.",
   "zh": "没有找到“{q}”相关的项目。",
   "vi": "Không tìm thấy mục nào cho “{q}”.",
   "ko": "‘{q}’에 맞는 항목을 찾지 못했어요.",
   "th": "ไม่พบ “{q}”"
  },
  "noMatchSub": {
   "en": "Try another word — e.g. bank, delivery, hospital — or tap a quick ask above.",
   "zh": "换个词试试 — 例如银行、外卖、医院，或点上方快捷提问。",
   "vi": "Thử từ khác — ví dụ ngân hàng, giao hàng, bệnh viện — hoặc chọn câu hỏi nhanh ở trên.",
   "ko": "다른 단어로 해 보세요 — 예: 은행, 배달, 병원. 위의 빠른 질문을 눌러도 돼요.",
   "th": "ลองคำอื่น — เช่น ธนาคาร, ส่งอาหาร, โรงพยาบาล — หรือแตะคำถามด่วนด้านบน"
  },
  "overview": {
   "en": "Your situation at a glance",
   "zh": "你的情况总览",
   "vi": "Tổng quan tình huống",
   "ko": "내 상황 기본 정리",
   "th": "สถานการณ์ของคุณโดยย่อ"
  },
  "forQuery": {
   "en": "Assembled for “{q}”",
   "zh": "“{q}”的定制结果",
   "vi": "Ghép cho “{q}”",
   "ko": "‘{q}’ 맞춤 결과",
   "th": "จัดให้สำหรับ “{q}”"
  },
  "matched": {
   "en": "{n} matches",
   "zh": "{n} 项匹配",
   "vi": "{n} mục khớp",
   "ko": "항목 {n}개",
   "th": "{n} รายการที่ตรง"
  },
  "itemsN": {
   "en": "{n} items",
   "zh": "{n} 项",
   "vi": "{n} mục",
   "ko": "{n}개 항목",
   "th": "{n} รายการ"
  },
  "sumLabel": {
   "en": "Your state",
   "zh": "当前状态",
   "vi": "Trạng thái",
   "ko": "지금 상태",
   "th": "สถานะของคุณ"
  },
  "need.phone": {
   "en": "Korean number",
   "zh": "韩国手机号",
   "vi": "Số Hàn Quốc",
   "ko": "한국 번호",
   "th": "เบอร์เกาหลี"
  },
  "need.arc": {
   "en": "ARC",
   "zh": "ARC",
   "vi": "ARC",
   "ko": "ARC",
   "th": "ARC"
  },
  "need.bank": {
   "en": "Korean bank card",
   "zh": "韩国账户·卡",
   "vi": "Tài khoản/thẻ Hàn",
   "ko": "한국 계좌·카드",
   "th": "บัตรธนาคารเกาหลี"
  },
  "needJoin": {
   "en": " + ",
   "zh": " + ",
   "vi": " + ",
   "ko": " + ",
   "th": " + "
  },
  "need.visa": {
   "en": "Not allowed on this visa",
   "zh": "此签证不允许",
   "vi": "Visa này không được phép",
   "ko": "이 비자(체류자격)로는 할 수 없어요",
   "th": "วีซ่านี้ไม่อนุญาต"
  },
  "hs.phone": {
   "en": "Phone",
   "zh": "号码",
   "vi": "Số ĐT",
   "ko": "번호",
   "th": "เบอร์"
  },
  "hs.arc": {
   "en": "ARC",
   "zh": "ARC",
   "vi": "ARC",
   "ko": "ARC",
   "th": "ARC"
  },
  "hs.bank": {
   "en": "Bank",
   "zh": "账户",
   "vi": "TK",
   "ko": "계좌",
   "th": "บัญชี"
  },
  "need.permit": {
   "en": "work permission",
   "zh": "许可",
   "vi": "giấy phép",
   "ko": "허가",
   "th": "ใบอนุญาตทำงาน"
  },
  "st.open": {
   "en": "You can use it now",
   "zh": "现在就能用",
   "vi": "Dùng được ngay",
   "ko": "지금 쓸 수 있어요",
   "th": "ใช้ได้ตอนนี้เลย"
  },
  "st.needs_phone": {
   "en": "Needs a Korean number",
   "zh": "需要韩国手机号",
   "vi": "Cần số Hàn Quốc",
   "ko": "한국 번호 필요",
   "th": "ต้องมีเบอร์เกาหลี"
  },
  "st.needs_arc": {
   "en": "Needs an ARC",
   "zh": "需要 ARC",
   "vi": "Cần ARC",
   "ko": "ARC 필요",
   "th": "ต้องมี ARC"
  },
  "st.needs_bank": {
   "en": "Needs a Korean card or account",
   "zh": "需要韩国卡或账户",
   "vi": "Cần thẻ hoặc tài khoản Hàn",
   "ko": "한국 카드·계좌 필요",
   "th": "ต้องมีบัตรหรือบัญชีเกาหลี"
  },
  "st.needs_arc_phone": {
   "en": "Needs ARC + Korean number",
   "zh": "需要 ARC + 韩国号码",
   "vi": "Cần ARC + số Hàn",
   "ko": "ARC + 한국 번호 필요",
   "th": "ต้องมี ARC + เบอร์เกาหลี"
  },
  "st.needs_arc_phone_bank": {
   "en": "Needs ARC + number + account",
   "zh": "需要 ARC + 号码 + 账户",
   "vi": "Cần ARC + số + tài khoản",
   "ko": "ARC + 번호 + 계좌 필요",
   "th": "ต้องมี ARC + เบอร์ + บัญชี"
  },
  "st.needs_phone_bank": {
   "en": "Needs number + Korean card",
   "zh": "需要号码 + 韩国卡",
   "vi": "Cần số + thẻ Hàn",
   "ko": "번호 + 한국 카드 필요",
   "th": "ต้องมีเบอร์ + บัตรเกาหลี"
  },
  "st.needs_arc_bank": {
   "en": "Needs ARC + account",
   "zh": "需要 ARC + 账户",
   "vi": "Cần ARC + tài khoản",
   "ko": "ARC + 계좌 필요",
   "th": "ต้องมี ARC + บัญชี"
  },
  "st.permit": {
   "en": "Needs permission first",
   "zh": "需先获许可",
   "vi": "Cần giấy phép trước",
   "ko": "먼저 허가 필요",
   "th": "ต้องขออนุญาตก่อน"
  },
  "st.varies": {
   "en": "Varies by case",
   "zh": "视情况而定",
   "vi": "Tùy trường hợp",
   "ko": "조건별 상이",
   "th": "แล้วแต่กรณี"
  },
  "when.visa": {
   "en": "Stays closed unless your visa status changes",
   "zh": "签证身份不变的话不会开放",
   "vi": "Không mở trừ khi đổi tư cách lưu trú",
   "ko": "체류자격이 바뀌지 않으면 열리지 않아요",
   "th": "จะยังใช้ไม่ได้จนกว่าสถานะวีซ่าจะเปลี่ยน"
  },
  "when.arc": {
   "en": "After your ARC — apply within 90 days of arrival, usually 2–4 weeks",
   "zh": "拿到 ARC 后 — 入境 90 天内申请，通常 2–4 周",
   "vi": "Sau khi có ARC — đăng ký trong 90 ngày từ khi nhập cảnh, thường 2–4 tuần",
   "ko": "ARC를 받으면 열려요 — 입국 90일 이내 신청, 보통 2~4주",
   "th": "หลังได้ ARC — ยื่นภายใน 90 วันหลังเข้าประเทศ ปกติใช้เวลา 2–4 สัปดาห์"
  },
  "when.phone": {
   "en": "When you have a Korean number in your name",
   "zh": "有了本人名义的韩国号码后",
   "vi": "Khi có số Hàn Quốc đứng tên bạn",
   "ko": "본인 명의 한국 번호가 생기면 열려요",
   "th": "เมื่อมีเบอร์เกาหลีในชื่อของคุณ"
  },
  "when.bank": {
   "en": "When you have a Korean account or card",
   "zh": "有了韩国账户或卡后",
   "vi": "Khi có tài khoản hoặc thẻ Hàn Quốc",
   "ko": "한국 계좌·카드가 생기면 열려요",
   "th": "เมื่อมีบัญชีหรือบัตรเกาหลี"
  },
  "tool.title": {
   "en": "My Status",
   "zh": "我的状态",
   "vi": "Trạng thái của tôi",
   "ko": "내 상태",
   "th": "สถานะของฉัน"
  },
  "tool.sub": {
   "en": "Apps you can use now, what's blocking the rest and how to fix it",
   "zh": "现在能用的 App、还不能用的原因和解决办法，一眼看懂",
   "vi": "App dùng được ngay, lý do chưa dùng được và cách khắc phục",
   "ko": "지금 쓸 수 있는 앱·못 쓰는 이유·해결 방법 한눈에",
   "th": "แอปที่ใช้ได้ตอนนี้ ติดอะไร และแก้ยังไง"
  },
  "aria.live": {
   "en": "Live result for your status",
   "zh": "根据你的状态实时显示的结果",
   "vi": "Kết quả trực tiếp theo trạng thái của bạn",
   "ko": "내 상태에 맞춘 실시간 결과",
   "th": "ผลลัพธ์สดตามสถานะของคุณ"
  },
  "quick": {
   "en": [
    "delivery",
    "bank",
    "hospital",
    "taxi",
    "part-time"
   ],
   "zh": [
    "外卖",
    "银行",
    "医院",
    "出租车",
    "兼职"
   ],
   "vi": [
    "giao hàng",
    "ngân hàng",
    "bệnh viện",
    "taxi",
    "làm thêm"
   ],
   "ko": [
    "배달",
    "은행",
    "병원",
    "택시",
    "알바"
   ],
   "th": [
    "ส่งอาหาร",
    "ธนาคาร",
    "โรงพยาบาล",
    "แท็กซี่",
    "พาร์ทไทม์"
   ]
  },
  "moreN": {
   "en": "Show {n} more",
   "zh": "再看 {n} 个",
   "vi": "Xem thêm {n}",
   "ko": "더 보기 · {n}개 더",
   "th": "ดูเพิ่มอีก {n}"
  },
  "less": {
   "en": "Show less",
   "zh": "收起",
   "vi": "Thu gọn",
   "ko": "접기",
   "th": "ย่อ"
  },
  "sol.eyebrow": {
   "ko": "지금 딱 1개만 하면 돼요",
   "en": "Just one thing to do now",
   "zh": "现在只要办 1 件事",
   "vi": "Chỉ cần làm 1 việc ngay bây giờ",
   "th": "ตอนนี้ทำแค่เรื่องเดียวพอ"
  },
  "sol.phone.title": {
   "ko": "한국 휴대폰 번호 먼저 만들기",
   "en": "Get a Korean phone number first",
   "zh": "先办一个韩国手机号",
   "vi": "Làm số điện thoại Hàn Quốc trước tiên",
   "th": "ทำเบอร์มือถือเกาหลีก่อน"
  },
  "sol.arc.title": {
   "ko": "외국인등록증(ARC) 신청하기",
   "en": "Apply for your ARC",
   "zh": "申请外国人登录证（ARC）",
   "vi": "Nộp đơn xin Thẻ cư trú (ARC)",
   "th": "ยื่นขอ ARC (บัตรต่างด้าว)"
  },
  "sol.bank.title": {
   "ko": "은행 계좌 만들기",
   "en": "Open a bank account",
   "zh": "开一个银行账户",
   "vi": "Mở tài khoản ngân hàng",
   "th": "เปิดบัญชีธนาคาร"
  },
  "sol.ea.title": {
   "ko": "전자입국신고 3분 완료하기",
   "en": "Finish your e-Arrival Card (3 min)",
   "zh": "3 分钟完成电子入境申报",
   "vi": "Hoàn tất khai báo nhập cảnh điện tử (3 phút)",
   "th": "กรอก e-Arrival Card ให้เสร็จใน 3 นาที"
  },
  "sol.arrive.title": {
   "ko": "입국 직후 필수(교통·결제·유심) 바로 준비하기",
   "en": "Set up transport, payment & SIM right after arrival",
   "zh": "入境后马上备齐交通、支付和手机卡",
   "vi": "Chuẩn bị ngay giao thông · thanh toán · SIM sau khi nhập cảnh",
   "th": "เตรียมการเดินทาง การจ่ายเงิน และซิมทันทีหลังเข้าประเทศ"
  },
  "sol.unlock": {
   "ko": "이것만 있으면 지금 못 쓰는 {n}개 앱이 열려요",
   "en": "With just this, {n} apps you can't use yet will work",
   "zh": "只要办好这个，现在还打不开的 {n} 个 App 就能用",
   "vi": "Chỉ cần điều này, {n} ứng dụng chưa dùng được sẽ dùng được",
   "th": "แค่มีสิ่งนี้ แอปที่ยังใช้ไม่ได้ {n} แอปจะใช้งานได้"
  },
  "sol.nextStep": {
   "ko": "다음 필수 단계예요",
   "en": "This is the next required step",
   "zh": "这是下一步必办的事",
   "vi": "Đây là bước bắt buộc tiếp theo",
   "th": "นี่คือขั้นตอนจำเป็นถัดไป"
  },
  "sol.go": {
   "ko": "지금 해결하기",
   "en": "Do this now",
   "zh": "现在去办",
   "vi": "Làm ngay",
   "th": "ไปทำเลย"
  },
  "sol.arrive.sub": {
   "ko": "지금 쓸 수 있는 앱 {n}개 — 1순위 {title}부터",
   "en": "{n} apps work right now — start with {title}",
   "zh": "现在能用的 App {n} 个 — 先看 {title}",
   "vi": "{n} ứng dụng dùng được ngay — bắt đầu với {title}",
   "th": "มี {n} แอปที่ใช้ได้ตอนนี้ — เริ่มที่ {title}"
  },
  "sol.check.sub": {
   "ko": "내 할 일 {done}/{total} — 다음 1순위예요",
   "en": "My to-do {done}/{total} — next up",
   "zh": "我的待办 {done}/{total} — 下一个优先事项",
   "vi": "Việc cần làm {done}/{total} — ưu tiên tiếp theo",
   "th": "สิ่งที่ต้องทำ {done}/{total} — สิ่งถัดไปที่ต้องทำ"
  },
  "sol.done.title": {
   "ko": "입국 초기 필수 세팅 완료!",
   "en": "All set for your first days in Korea!",
   "zh": "入境初期必办事项全部完成！",
   "vi": "Đã hoàn tất mọi thiết lập cần thiết khi mới nhập cảnh!",
   "th": "ตั้งค่าจำเป็นช่วงแรกเข้าประเทศครบแล้ว!"
  },
  "sol.done.sub": {
   "ko": "번호·ARC·계좌와 내 할 일 {total}/{total}까지 다 끝났어요.",
   "en": "Phone, ARC, bank account and all {total} to-dos are done.",
   "zh": "手机号、ARC、银行账户和 {total} 项待办全部完成。",
   "vi": "Số điện thoại, ARC, tài khoản ngân hàng và cả {total} việc cần làm đều đã xong.",
   "th": "เบอร์โทร ARC บัญชีธนาคาร และสิ่งที่ต้องทำครบทั้ง {total} ข้อแล้ว"
  },
  "sol.tools": {
   "ko": "자주 쓰는 도구",
   "en": "Quick tools",
   "zh": "常用工具",
   "vi": "Công cụ hay dùng",
   "th": "เครื่องมือที่ใช้บ่อย"
  },
  "sol.tool.subway": {
   "ko": "지하철",
   "en": "Subway",
   "zh": "地铁",
   "vi": "Tàu điện",
   "th": "รถไฟใต้ดิน"
  },
  "sol.links.works": {
   "ko": "지금 쓸 수 있는 앱 {n}",
   "en": "Apps you can use {n}",
   "zh": "现在能用的 App {n}",
   "vi": "App dùng được ngay {n}",
   "th": "แอปที่ใช้ได้ตอนนี้ {n}"
  },
  "sol.links.needs": {
   "ko": "아직 못 쓰는 앱 {n}",
   "en": "Apps you can't use yet {n}",
   "zh": "暂时不能用的 App {n}",
   "vi": "App chưa dùng được {n}",
   "th": "แอปที่ยังใช้ไม่ได้ {n}"
  },
  "sol.links.todo": {
   "ko": "내 할 일 {done}/{total}",
   "en": "My to-do {done}/{total}",
   "zh": "我的待办 {done}/{total}",
   "vi": "Việc cần làm {done}/{total}",
   "th": "สิ่งที่ต้องทำ {done}/{total}"
  },
  "sol.plan.unlock": {
   "ko": "{things}만 챙기면 {n}개 앱이 더 열려요",
   "en": "Get {things} and {n} more apps will work",
   "zh": "只要搞定{things}，就能多用 {n} 个 App",
   "vi": "Chỉ cần có {things} là mở thêm {n} ứng dụng",
   "th": "แค่ได้{things} ก็ใช้แอปเพิ่มได้อีก {n} แอป"
  },
  "sol.plan.check": {
   "ko": "다음 할 일 1순위 — {item}",
   "en": "Next to-do — {item}",
   "zh": "待办第一优先 — {item}",
   "vi": "Việc cần làm ưu tiên — {item}",
   "th": "สิ่งที่ต้องทำก่อน — {item}"
  },
  "sol.have.phone": {
   "ko": "번호",
   "en": "a Korean number",
   "zh": "手机号",
   "vi": "số Hàn Quốc",
   "th": "เบอร์เกาหลี"
  },
  "sol.have.arc": {
   "ko": "ARC",
   "en": "ARC",
   "zh": "ARC",
   "vi": "ARC",
   "th": "ARC"
  },
  "sol.have.bank": {
   "ko": "계좌",
   "en": "a bank account",
   "zh": "银行账户",
   "vi": "tài khoản ngân hàng",
   "th": "บัญชีธนาคาร"
  },
  "sol.join": {
   "ko": "·",
   "en": " + ",
   "zh": " + ",
   "vi": " + ",
   "th": " + "
  }
 },
 "plan": {
  "q-works": {
   "en": "Right now: {title} — tap Open on its card.",
   "zh": "现在就能做：{title} — 点卡片上的“打开”。",
   "vi": "Làm ngay: {title} — bấm Mở trên thẻ.",
   "ko": "지금 바로: {title} — 카드의 ‘열기’부터",
   "th": "ตอนนี้: {title} — แตะ เปิด บนการ์ด"
  },
  "q-blocked": {
   "en": "“{title}” isn't ready yet — use what works instead first, then unlock it.",
   "zh": "“{title}”暂时还不能用 — 先用替代办法，等能用了再做。",
   "vi": "“{title}” chưa dùng được — dùng cách thay thế trước, mở rồi hãy làm.",
   "ko": "‘{title}’은 아직 못 쓰는 앱이에요 — 대신 할 방법으로 먼저 해결하고, 열리면 그때 하세요.",
   "th": "“{title}” ยังใช้ไม่ได้ — ใช้ทางเลือกแทนก่อน แล้วค่อยปลดล็อก"
  },
  "arc-book": {
   "en": "Join HiKorea and book an immigration visit — ARC within 90 days of arrival.",
   "zh": "注册 HiKorea 并预约出入境 — 入境 90 天内办 ARC。",
   "vi": "Đăng ký HiKorea và đặt lịch xuất nhập cảnh — làm ARC trong 90 ngày từ khi nhập cảnh.",
   "ko": "HiKorea 회원가입 후 출입국 방문예약 — 외국인등록(ARC)은 입국 90일 이내.",
   "th": "สมัคร HiKorea และจองคิวตรวจคนเข้าเมือง — ARC ภายใน 90 วันหลังเข้าประเทศ"
  },
  "arc-urgent": {
   "en": "Past day 15 without an ARC — book the earliest HiKorea slot today; call 1345 if none shows.",
   "zh": "入境已过 15 天还没有 ARC — 今天就在 HiKorea 抢最早预约，没位子就打 1345。",
   "vi": "Đã quá ngày 15 mà chưa có ARC — đặt lịch HiKorea sớm nhất hôm nay, không có slot thì gọi 1345.",
   "ko": "입국 15일이 지났는데 ARC가 없어요 — 오늘 HiKorea에서 가장 빠른 예약을 잡고, 자리가 없으면 1345에 전화하세요.",
   "th": "เลยวันที่ 15 แล้วยังไม่มี ARC — จองคิว HiKorea ที่เร็วที่สุดวันนี้ ถ้าไม่มีคิวโทร 1345"
  },
  "arc-late": {
   "en": "Over 90 days without an ARC? Call 1345 now — late registration can mean a fine.",
   "zh": "入境超过 90 天还没有 ARC？马上打 1345 — 逾期登记可能被罚款。",
   "vi": "Quá 90 ngày chưa có ARC? Gọi 1345 ngay — đăng ký muộn có thể bị phạt.",
   "ko": "입국 90일이 지났는데 ARC가 없어요? 지금 1345에 전화하세요 — 늦은 등록은 과태료 대상이 될 수 있어요.",
   "th": "เกิน 90 วันยังไม่มี ARC? โทร 1345 ทันที — ลงทะเบียนช้าอาจโดนปรับ"
  },
  "wowpass": {
   "en": "Get WOWPASS at a kiosk with your passport — foreign cash or app top-up, offline payments and T-money in one card.",
   "zh": "带护照在自助机办 WOWPASS — 外币现金或 App 充值，线下支付和 T-money 一张搞定。",
   "vi": "Lấy WOWPASS ở máy bằng hộ chiếu — nạp ngoại tệ hoặc qua app, thanh toán offline và T-money trong một thẻ.",
   "ko": "여권 들고 키오스크에서 WOWPASS 발급 — 외화·현금 충전, 오프라인 결제와 T-money를 한 장으로.",
   "th": "รับ WOWPASS ที่ตู้ด้วยหนังสือเดินทาง — เติมเงินสดต่างประเทศหรือในแอป จ่ายออฟไลน์และใช้ T-money ในบัตรเดียว"
  },
  "tmoney": {
   "en": "Buy a T-money card and top up with cash at any convenience store — subway and bus work with no number or ARC.",
   "zh": "在便利店买 T-money 用现金充值 — 没号码没 ARC 也能坐地铁公交。",
   "vi": "Mua thẻ T-money, nạp tiền mặt ở cửa hàng tiện lợi — đi tàu, xe buýt không cần số hay ARC.",
   "ko": "편의점에서 T-money 카드를 사서 현금 충전 — 번호·ARC 없이 지하철·버스 이용.",
   "th": "ซื้อบัตร T-money แล้วเติมเงินสดที่ร้านสะดวกซื้อ — ขึ้นรถไฟใต้ดินและรถบัสได้โดยไม่ต้องมีเบอร์หรือ ARC"
  },
  "save-numbers": {
   "en": "Save 119 · 1330 (free interpretation) · 1345 (immigration) in your phone now.",
   "zh": "现在就把 119 · 1330（免费翻译）· 1345（出入境）存进手机。",
   "vi": "Lưu ngay 119 · 1330 (phiên dịch miễn phí) · 1345 (xuất nhập cảnh) vào điện thoại.",
   "ko": "119 · 1330(무료 통역) · 1345(출입국)를 지금 휴대폰에 저장하세요.",
   "th": "บันทึก 119 · 1330 (ล่ามฟรี) · 1345 (ตรวจคนเข้าเมือง) ในโทรศัพท์ตอนนี้"
  },
  "arc-gap": {
   "en": "While you wait for the ARC: pay by WOWPASS or cash, order by Baemin guest or Shuttle, pay clinics in full and keep receipts.",
   "zh": "等 ARC 期间：付款用 WOWPASS·现金，外卖用 Baemin 游客单·Shuttle，看病自费并留收据。",
   "vi": "Trong lúc chờ ARC: trả bằng WOWPASS · tiền mặt, đặt đồ ăn bằng Baemin khách · Shuttle, khám thì trả đủ và giữ hóa đơn.",
   "ko": "ARC를 기다리는 동안: 결제는 WOWPASS·현금, 배달은 배달의민족 비회원·Shuttle, 진료는 전액 결제 후 영수증 보관.",
   "th": "ระหว่างรอ ARC: จ่ายด้วย WOWPASS หรือเงินสด สั่งอาหารแบบผู้เยี่ยมชมบน Baemin หรือ Shuttle จ่ายคลินิกเต็มจำนวนและเก็บใบเสร็จ"
  },
  "phone-open": {
   "en": "With the ARC in hand, get a Korean number in your own name — then most Korean apps open.",
   "zh": "ARC 到手后办本人名义的韩国号码 — 多数韩国 App 就能用了。",
   "vi": "Có ARC rồi, mở số Hàn Quốc đứng tên bạn — hầu hết app Hàn sẽ mở.",
   "ko": "ARC가 나왔으니 본인 명의 한국 번호를 개통하세요 — 대부분의 한국 앱이 열립니다.",
   "th": "เมื่อได้ ARC แล้ว เปิดเบอร์เกาหลีในชื่อของคุณ — แอปเกาหลีส่วนใหญ่จะเปิดใช้ได้"
  },
  "bank-open": {
   "en": "Visit a bank branch with your ARC and passport — open the account, then apply for a debit card (papers differ by branch).",
   "zh": "带 ARC 和护照去银行柜台 — 开好账户后顺便申请借记卡（网点材料不同）。",
   "vi": "Đến chi nhánh ngân hàng với ARC và hộ chiếu — mở tài khoản rồi xin thẻ ghi nợ (giấy tờ tùy chi nhánh).",
   "ko": "ARC·여권 들고 은행 창구 방문 — 계좌를 열고 체크카드까지 신청하세요(지점별 서류 상이).",
   "th": "ไปสาขาธนาคารพร้อม ARC และหนังสือเดินทาง — เปิดบัญชี แล้วยื่นขอบัตรเดบิต (เอกสารต่างกันตามสาขา)"
  },
  "debit": {
   "en": "Apply for a debit card in your bank app — then Korean apps, kiosks and delivery payments get easier.",
   "zh": "在银行 App 申请借记卡 — 韩国 App、自助机和外卖支付都会变容易。",
   "vi": "Đăng ký thẻ ghi nợ trên app ngân hàng — app Hàn, máy tự phục vụ và giao đồ ăn sẽ dễ hơn.",
   "ko": "은행 앱에서 체크카드를 신청하세요 — 한국 앱·키오스크·배달 결제가 쉬워집니다.",
   "th": "ยื่นขอบัตรเดบิตในแอปธนาคาร — แอปเกาหลี ตู้บริการ และการจ่ายค่าส่งอาหารจะง่ายขึ้น"
  },
  "work-d2": {
   "en": "Ask your school's international office for the part-time work confirmation, then get immigration permission before your first shift (2027 minimum ₩10,700/h).",
   "zh": "先找学校国际处开兼职确认书，第一次上班前拿到出入境许可（2027 最低时薪 10,700 韩元）。",
   "vi": "Xin phòng quốc tế của trường giấy xác nhận làm thêm, rồi xin phép xuất nhập cảnh trước buổi làm đầu tiên (lương tối thiểu 2027: 10.700 ₩/giờ).",
   "ko": "학교 국제처에서 시간제취업 확인서를 받고, 첫 출근 전에 출입국 허가를 받으세요 (2027 최저시급 10,700원).",
   "th": "ขอหนังสือยืนยันทำงานพาร์ทไทม์จากสำนักงานนานาชาติของสถานศึกษา แล้วขออนุญาตตรวจคนเข้าเมืองก่อนกะแรก (ค่าแรงขั้นต่ำ 2027 ₩10,700/ชม.)"
  },
  "work-e9": {
   "en": "Ask your employer and 1350 / 1577-0071 before any side work — E-9/E-7 activity outside your status needs permission.",
   "zh": "做副业前先问雇主和 1350·1577-0071 — E-9·E-7 从事资格外活动需要许可。",
   "vi": "Hỏi chủ lao động và 1350 · 1577-0071 trước khi làm thêm — E-9/E-7 làm ngoài tư cách cần được phép.",
   "ko": "부업 전에 고용주와 1350·1577-0071에 먼저 확인하세요 — E-9·E-7은 체류자격 밖 활동에 허가가 필요합니다.",
   "th": "ถามนายจ้างและ 1350 / 1577-0071 ก่อนทำงานเสริม — กิจกรรม E-9/E-7 นอกสถานะต้องได้รับอนุญาต"
  },
  "work-tour": {
   "en": "On a visa-free or tourist stay you can't work — skip job offers and use 1330 for free interpretation while you travel.",
   "zh": "免签/旅游期间不能工作 — 别接兼职，旅行时用 1330 免费翻译。",
   "vi": "Đang miễn visa hoặc du lịch thì không được làm — đừng nhận việc làm thêm, hãy dùng 1330 phiên dịch miễn phí khi đi chơi.",
   "ko": "무비자·관광 체류 중에는 일할 수 없어요 — 알바 구인은 건너뛰고, 1330 무료 통역을 여행에 활용하세요.",
   "th": "วีซ่าปลอดวีซ่าหรือท่องเที่ยวทำงานไม่ได้ — ข้ามข้อเสนองาน แล้วใช้ 1330 ล่ามฟรีระหว่างเที่ยว"
  },
  "work-other": {
   "en": "Check what your status allows with 1345 — work rules differ by visa.",
   "zh": "打 1345 问清你的居留身份能做什么 — 各签证的工作规定不同。",
   "vi": "Gọi 1345 hỏi tư cách của bạn được phép làm gì — quy định làm việc khác nhau theo visa.",
   "ko": "내 체류자격으로 무엇이 가능한지 1345에 확인하세요 — 비자별 취업 규정이 다릅니다.",
   "th": "ตรวจสอบว่าสถานะของคุณทำอะไรได้กับ 1345 — กฎการทำงานต่างกันตามวีซ่า"
  },
  "nhis-check": {
   "en": "Check your NHIS enrolment (033-811-2000) — once enrolled, show your ARC at the clinic to pay only the co-pay.",
   "zh": "查一下 NHIS 参保状态（033-811-2000）— 参保后看病出示 ARC 只付自付额。",
   "vi": "Kiểm tra bảo hiểm NHIS (033-811-2000) — khi đã tham gia, đưa ARC ở phòng khám để chỉ trả phần đồng chi trả.",
   "ko": "NHIS 가입 여부를 확인하세요(033-811-2000) — 가입되면 병원에서 ARC를 보여 주고 본인부담금만 내면 됩니다.",
   "th": "ตรวจสอบการสมัคร NHIS (033-811-2000) — เมื่อสมัครแล้ว โชว์ ARC ที่คลินิกเพื่อจ่ายเฉพาะส่วนร่วมจ่าย"
  },
  "address-change": {
   "en": "Moving home? Report the new address within 15 days at the 주민센터 (neighborhood community center) or on HiKorea — late reports can be fined.",
   "zh": "搬家后 15 天内到居民中心或 HiKorea 申报新住址（迁入申报）— 逾期可能罚款。",
   "vi": "Chuyển nhà? Khai báo địa chỉ mới trong 15 ngày tại 주민센터 (trung tâm hành chính phường) hoặc HiKorea — muộn có thể bị phạt.",
   "ko": "이사했으면 15일 이내 주민센터·HiKorea에서 체류지 변경(전입신고) — 늦으면 과태료 대상.",
   "th": "ย้ายบ้าน? แจ้งที่อยู่ใหม่ภายใน 15 วันที่ 주민센터 (ที่ว่าการแขวง) หรือบน HiKorea — แจ้งช้าปรับได้"
  },
  "fallback-pocket": {
   "en": "Save your home address in My Pocket so a taxi driver can read it in one tap.",
   "zh": "在我的口袋里存好韩文住址，打车时一点就能给司机看。",
   "vi": "Lưu địa chỉ nhà bằng tiếng Hàn trong Ví của tôi để đưa tài xế xem chỉ một chạm.",
   "ko": "내 포켓에 집 주소를 한글로 저장해 두면 택시에서 한 번에 보여 줄 수 있어요.",
   "th": "บันทึกที่อยู่บ้านในกระเป๋าของฉันไว้ให้คนขับแท็กซี่อ่านได้ในแตะเดียว"
  },
  "fallback-wifi": {
   "en": "Save the Korean road address of your home and open a map app ahead of time — public Wi-Fi fills the data gaps.",
   "zh": "把住处的韩文道路名地址存好，提前开好地图 App — 没流量就用公共 Wi-Fi。",
   "vi": "Lưu địa chỉ đường Hàn Quốc của nhà bạn và mở sẵn app bản đồ — hết data thì dùng Wi-Fi công cộng.",
   "ko": "집 한글 도로명 주소를 저장해 두고 지도 앱을 미리 열어 두세요 — 데이터가 없으면 공공 와이파이를 쓰세요.",
   "th": "บันทึกที่อยู่ถนนภาษาเกาหลีของบ้าน และเปิดแอปแผนที่ไว้ล่วงหน้า — Wi-Fi สาธารณะช่วยเติมส่วนที่ไม่มีเน็ต"
  }
 },
 "items": [
  {
   "id": "bank-account",
   "cat": "money",
   "icon": "bank",
   "pri": 96,
   "p": true,
   "a": true,
   "b": false,
   "status": "needs_arc_phone",
   "alt": "wowpass",
   "title": {
    "en": "Bank account",
    "zh": "银行账户",
    "vi": "Tài khoản ngân hàng",
    "ko": "은행 계좌 개설",
    "th": "บัญชีธนาคาร"
   },
   "desc": {
    "en": "Open a Korean bank account at a branch with your ARC and passport; mobile banking usually needs a Korean number too.",
    "zh": "带 ARC 和护照到银行柜台开韩国账户；手机银行通常还需要韩国号码。",
    "vi": "Mở tài khoản ngân hàng Hàn tại chi nhánh với ARC và hộ chiếu; ngân hàng di động thường cần số Hàn nữa.",
    "ko": "ARC와 여권을 들고 은행 창구에서 계좌를 만들어요. 모바일 뱅킹은 한국 번호도 필요해요.",
    "th": "เปิดบัญชีธนาคารเกาหลีที่สาขาด้วย ARC และหนังสือเดินทาง; โมบายแบงก์กิ้งมักต้องมีเบอร์เกาหลีด้วย"
   },
   "wa": {
    "en": "Until then use WOWPASS / Namane prepaid cards for shops and transit; some Woori or Hana branches may open a limited passport-only account — ask first.",
    "zh": "在此之前用 WOWPASS / Namane 预付卡购物、坐车；部分友利或韩亚网点可能可用护照开限额账户，先询问。",
    "vi": "Trong lúc chờ, dùng thẻ trả trước WOWPASS / Namane để mua sắm, đi lại; một số chi nhánh Woori hoặc Hana có thể mở tài khoản hạn chế bằng hộ chiếu — hãy hỏi trước.",
    "ko": "그동안은 WOWPASS·Namane 선불카드로 결제·교통을 해결하고, 일부 우리·하나은행 지점은 여권만으로 제한 계좌가 될 수 있어요 — 먼저 문의하세요.",
    "th": "ระหว่างนี้ใช้บัตรเติมเงิน WOWPASS / Namane สำหรับร้านค้าและการเดินทาง; บางสาขาของ Woori หรือ Hana อาจเปิดบัญชีแบบจำกัดด้วยหนังสือเดินทาง — ถามก่อน"
   },
   "when": {
    "en": "When you have an ARC and a Korean number for app banking",
    "zh": "有 ARC 和手机银行用的韩国号码后",
    "vi": "Khi có ARC và số Hàn cho ngân hàng di động",
    "ko": "ARC와 모바일 뱅킹용 한국 번호가 생기면 열려요",
    "th": "เมื่อมี ARC และเบอร์เกาหลีสำหรับโมบายแบงก์กิ้ง"
   },
   "verify": {
    "en": "Banks and branches ask for different papers — check with the branch first (checked 2026-12-25).",
    "zh": "各银行·网点要求的材料不同 — 请先向网点确认（2026-12-25 核对）。",
    "vi": "Ngân hàng và chi nhánh yêu cầu giấy tờ khác nhau — hãy hỏi chi nhánh trước (kiểm tra 2026-12-25).",
    "ko": "은행·지점마다 요구 서류가 달라요 — 방문 전 확인하세요 (2026-12-25 확인).",
    "th": "ธนาคารและแต่ละสาขาขอเอกสารต่างกัน — ถามสาขาก่อน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "bank account",
    "bank",
    "account",
    "open account",
    "은행",
    "계좌",
    "은행계좌",
    "통장",
    "银行",
    "开户",
    "账户",
    "ngan hang",
    "tai khoan",
    "mo tai khoan",
    "บัญชีธนาคาร",
    "ธนาคาร",
    "เปิดบัญชี",
    "บัญชี"
   ],
   "card": {
    "ko": "은행 계좌를 만들고 싶어요. ARC와 여권이 있습니다. 어떤 서류가 필요한가요?",
    "tr": {
     "en": "I'd like to open a bank account. I have my ARC and passport. What do I need to bring?",
     "zh": "我想开一个银行账户。我有 ARC 和护照，需要带什么材料？",
     "vi": "Tôi muốn mở tài khoản ngân hàng. Tôi có ARC và hộ chiếu. Cần mang giấy tờ gì?",
     "ko": "은행 계좌를 만들고 싶어요. ARC와 여권이 있습니다. 어떤 서류가 필요한가요?",
     "th": "我想要เปิดบัญชีธนาคาร มี ARC และหนังสือเดินทาง ต้องเตรียมอะไรบ้าง"
    }
   }
  },
  {
   "id": "debit-card",
   "cat": "money",
   "icon": "card",
   "pri": 86,
   "p": true,
   "a": true,
   "b": true,
   "status": "needs_arc_phone_bank",
   "alt": "wowpass",
   "title": {
    "en": "Debit (check) card",
    "zh": "借记卡",
    "vi": "Thẻ ghi nợ",
    "ko": "체크카드",
    "th": "บัตรเดบิต (เช็คการ์ด)"
   },
   "desc": {
    "en": "A Korean debit card comes with your bank account and unlocks Korean apps, kiosks and online payments.",
    "zh": "韩国借记卡随账户发放，开通后韩国 App、自助机和网上支付都能用。",
    "vi": "Thẻ ghi nợ Hàn đi kèm tài khoản ngân hàng, mở khóa app Hàn, máy tự phục vụ và thanh toán online.",
    "ko": "은행 계좌와 함께 받는 한국 체크카드 — 한국 앱·키오스크·온라인 결제가 열려요.",
    "th": "บัตรเดบิตเกาหลีมาพร้อมบัญชีธนาคาร และปลดล็อกแอปเกาหลี ตู้บริการ และการจ่ายออนไลน์"
   },
   "wa": {
    "en": "Use WOWPASS for offline shops and kiosks; a foreign Visa or Mastercard works at most staffed counters.",
    "zh": "线下商店和自助机用 WOWPASS；海外 Visa/Mastercard 在多数有人柜台可用。",
    "vi": "Dùng WOWPASS cho cửa hàng offline và máy tự phục vụ; thẻ Visa/Mastercard nước ngoài dùng được ở hầu hết quầy có nhân viên.",
    "ko": "오프라인 매장·키오스크는 WOWPASS, 유인 카운터는 해외 Visa·Mastercard로 버티세요.",
    "th": "ใช้ WOWPASS สำหรับร้านออฟไลน์และตู้บริการ; บัตร Visa หรือ Mastercard ต่างประเทศใช้ได้ที่เคาน์เตอร์ที่มีพนักงานส่วนใหญ่"
   },
   "when": {
    "en": "When you have an ARC, a Korean number and a bank account",
    "zh": "有 ARC、韩国号码和银行账户后",
    "vi": "Khi có ARC, số Hàn và tài khoản ngân hàng",
    "ko": "ARC·한국 번호·은행 계좌가 모두 있으면 열려요",
    "th": "เมื่อมี ARC เบอร์เกาหลี และบัญชีธนาคาร"
   },
   "verify": {
    "en": "Card issue and limits differ by bank; some apps still ask for extra identity checks.",
    "zh": "发卡和额度因银行而异；部分 App 还会要求额外身份验证。",
    "vi": "Việc phát hành và hạn mức khác theo ngân hàng; vài app vẫn yêu cầu xác minh thêm.",
    "ko": "카드 발급·한도는 은행별로 다르고, 앱에 따라 추가 본인인증을 요구해요.",
    "th": "การออกบัตรและวงเงินต่างกันตามธนาคาร; บางแอปยังขอตรวจสอบตัวตนเพิ่ม"
   },
   "kw": [
    "debit card",
    "check card",
    "debit",
    "card",
    "체크카드",
    "카드",
    "체크",
    "借记卡",
    "银行卡",
    "the ghi no",
    "thẻ ngân hàng",
    "บัตรเดบิต",
    "บัตรเช็ค",
    "เช็คการ์ด",
    "บัตร"
   ]
  },
  {
   "id": "foreign-card",
   "cat": "money",
   "icon": "card",
   "pri": 88,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "card",
   "title": {
    "en": "Foreign card payments",
    "zh": "海外银行卡支付",
    "vi": "Thanh toán thẻ nước ngoài",
    "ko": "해외 카드 결제",
    "th": "จ่ายด้วยบัตรต่างประเทศ"
   },
   "desc": {
    "en": "Visa, Mastercard, JCB and Amex usually work at hotels, malls, chain cafés and staffed counters.",
    "zh": "Visa、Mastercard、JCB、Amex 在酒店、商场、连锁咖啡店和有人柜台通常可用。",
    "vi": "Visa, Mastercard, JCB, Amex thường dùng được ở khách sạn, trung tâm thương mại, quán chuỗi và quầy có nhân viên.",
    "ko": "Visa·Mastercard·JCB·Amex는 호텔·백화점·체인 카페·유인 카운터에서 대부분 됩니다.",
    "th": "Visa, Mastercard, JCB และ Amex มักใช้ได้ที่โรงแรม ห้าง คาเฟ่เชน และเคาน์เตอร์ที่มีพนักงาน"
   },
   "wa": {
    "en": "If a machine declines it, go to a staffed counter, insert the chip, or pay with WOWPASS or cash.",
    "zh": "机器拒刷就去有人柜台、插芯片，或用 WOWPASS 或现金。",
    "vi": "Nếu máy từ chối, ra quầy có nhân viên, cắm chip, hoặc trả bằng WOWPASS hay tiền mặt.",
    "ko": "단말기가 거절하면 유인 카운터에서 IC칩 꽂기, 또는 WOWPASS·현금으로.",
    "th": "ถ้าตู้ไม่รับ ให้ไปเคาน์เตอร์ที่มีพนักงาน เสียบบัตรชิป หรือจ่ายด้วย WOWPASS หรือเงินสด"
   },
   "verify": {
    "en": "Some unmanned kiosks and small shops take Korean cards only; turn on overseas payments in your card app.",
    "zh": "部分无人自助机和小店只收韩国卡；在发卡 App 里打开海外支付。",
    "vi": "Một số máy tự phục vụ và quán nhỏ chỉ nhận thẻ Hàn; hãy bật thanh toán nước ngoài trong app ngân hàng.",
    "ko": "무인 키오스크·일부 소형 매장은 한국 카드만 받기도 해요. 카드사 앱에서 해외 결제를 켜 두세요.",
    "th": "ตู้บริการไม่มีคนและร้านเล็กบางแห่งรับเฉพาะบัตรเกาหลี; เปิดการชำระเงินต่างประเทศในแอปบัตรก่อน"
   },
   "kw": [
    "foreign card",
    "credit card",
    "visa",
    "mastercard",
    "jcb",
    "amex",
    "card payment",
    "해외카드",
    "카드결제",
    "신용카드",
    "외국카드",
    "海外卡",
    "信用卡",
    "刷卡",
    "thẻ nước ngoài",
    "thẻ quốc tế",
    "thanh toán thẻ",
    "บัตรต่างประเทศ",
    "บัตรเครดิต",
    "จ่ายด้วยบัตร",
    "บัตร"
   ]
  },
  {
   "id": "atm-cash",
   "cat": "money",
   "icon": "coins",
   "pri": 84,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "ATM cash withdrawal",
    "zh": "ATM 取现",
    "vi": "Rút tiền mặt ATM",
    "ko": "ATM 현금 인출",
    "th": "ถอนเงินสดที่ ATM"
   },
   "desc": {
    "en": "Global ATMs at convenience stores, subway stations and banks accept foreign cards and give Korean won.",
    "zh": "便利店、地铁站和银行的全球 ATM 接受海外卡并取韩元。",
    "vi": "ATM quốc tế ở cửa hàng tiện lợi, ga tàu và ngân hàng nhận thẻ nước ngoài, trả bằng won.",
    "ko": "편의점·지하철역·은행의 글로벌 ATM에서 해외 카드로 원화를 뽑아요.",
    "th": "ATM โกลบอลที่ร้านสะดวกซื้อ สถานีรถไฟใต้ดิน และธนาคาร รับบัตรต่างประเทศและจ่ายเป็นเงินวอน"
   },
   "wa": {
    "en": "Use staffed exchange counters at the airport or banks, or a WOWPASS kiosk to turn cash into a card balance.",
    "zh": "可在机场或银行柜台换汇，或用 WOWPASS 自助机把现金充进卡里。",
    "vi": "Đổi ở quầy sân bay hoặc ngân hàng, hoặc dùng máy WOWPASS nạp tiền mặt vào thẻ.",
    "ko": "공항·은행 환전 창구나 WOWPASS 키오스크로 현금을 카드 잔액으로 바꿔도 돼요.",
    "th": "ใช้เคาน์เตอร์แลกเงินที่มีพนักงานที่สนามบินหรือธนาคาร หรือตู้ WOWPASS เพื่อเปลี่ยนเงินสดเป็นยอดในบัตร"
   },
   "verify": {
    "en": "Fees and limits differ by bank and ATM — look for the foreign-card logo on the screen.",
    "zh": "手续费和限额因银行、ATM 而异 — 看屏幕上的海外卡标志。",
    "vi": "Phí và hạn mức khác theo ngân hàng và ATM — tìm logo thẻ nước ngoài trên màn hình.",
    "ko": "수수료·한도는 은행·ATM별로 달라요 — 화면의 해외카드 표시를 확인하세요.",
    "th": "ค่าธรรมเนียมและวงเงินต่างกันตามธนาคารและ ATM — มองหาโลโก้บัตรต่างประเทศบนหน้าจอ"
   },
   "kw": [
    "atm",
    "cash",
    "withdraw",
    "cash machine",
    "현금",
    "현금인출",
    "출금",
    "取钱",
    "取款",
    "现金",
    "rút tiền",
    "tiền mặt",
    "cay atm",
    "เงินสด",
    "ถอนเงิน",
    "ตู้เอทีเอ็ม"
   ]
  },
  {
   "id": "wowpass",
   "cat": "money",
   "icon": "card",
   "pri": 94,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "WOWPASS prepaid card",
    "zh": "WOWPASS 预付卡",
    "vi": "Thẻ trả trước WOWPASS",
    "ko": "WOWPASS 선불카드",
    "th": "บัตรเติมเงิน WOWPASS"
   },
   "desc": {
    "en": "A prepaid card for foreign passports: top up at a kiosk with cash or in the app with a foreign card, and use it for shops plus T-money transit.",
    "zh": "外国人护照专用预付卡：自助机用现金、App 用海外卡充值，可购物也可当 T-money 坐车。",
    "vi": "Thẻ trả trước cho hộ chiếu nước ngoài: nạp tiền mặt ở máy hoặc nạp bằng thẻ nước ngoài trong app, dùng mua sắm và đi tàu như T-money.",
    "ko": "외국 여권 전용 선불카드 — 키오스크 현금·앱 해외카드로 충전하고, 매장 결제와 T-money 교통까지.",
    "th": "บัตรเติมเงินสำหรับหนังสือเดินทางต่างประเทศ: เติมเงินสดที่ตู้หรือในแอปด้วยบัตรต่างประเทศ แล้วใช้ที่ร้านค้าและรถไฟใต้ดินแบบ T-money"
   },
   "wa": {
    "en": "If kiosks are far, use cash or a foreign card at staffed counters; Namane is another prepaid option.",
    "zh": "自助机远的话，用现金或海外卡在有人柜台结账；Namane 也是预付卡选择。",
    "vi": "Nếu máy ở xa, dùng tiền mặt hoặc thẻ nước ngoài ở quầy; Namane là một lựa chọn trả trước khác.",
    "ko": "키오스크가 멀면 현금·해외카드로 유인 카운터 결제, Namane도 선불카드 대안이에요.",
    "th": "ถ้าตู้อยู่ไกล ใช้เงินสดหรือบัตรต่างประเทศที่เคาน์เตอร์ที่มีพนักงาน; Namane เป็นตัวเลือกเติมเงินอีกแบบ"
   },
   "verify": {
    "en": "Passport scan at the kiosk; join fee about ₩5,000 (promos vary); Incheon Airport kiosks take KRW cash only; separate T-money balance; no online payments (checked 2026-12-25).",
    "zh": "自助机扫描护照；开通费约 5,000 韩元（活动有异）；仁川机场机器只收韩元现金；T-money 余额分开；不能网购（2026-12-25 核对）。",
    "vi": "Quét hộ chiếu tại máy; phí mở thẻ khoảng 5.000 ₩ (khuyến mãi khác nhau); máy ở sân bay Incheon chỉ nhận tiền KRW; số dư T-money riêng; không thanh toán online (kiểm tra 2026-12-25).",
    "ko": "키오스크에서 여권 스캔 · 가입비 약 5,000원(행사 상이) · 인천공항 기기는 원화 현금만 · T-money 잔액은 별도 · 온라인 결제 불가 (2026-12-25 확인).",
    "th": "สแกนหนังสือเดินทางที่ตู้; ค่าธรรมเนียมสมัครประมาณ ₩5,000 (โปรโมชันต่างกัน); ตู้สนามบินอินชอนรับเฉพาะเงินสดวอน; ยอด T-money แยกต่างหาก; จ่ายออนไลน์ไม่ได้ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "wowpass",
    "prepaid card",
    "prepaid",
    "선불카드",
    "선불",
    "와우패스",
    "预付卡",
    "充值",
    "thẻ trả trước",
    "nap the",
    "บัตรเติมเงิน",
    "เติมเงิน",
    "บัตร"
   ],
   "links": [
    [
     "https://www.wowpass.io/en",
     "WOWPASS"
    ]
   ]
  },
  {
   "id": "tmoney",
   "cat": "money",
   "icon": "subway",
   "pri": 92,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "T-money card",
    "zh": "T-money 交通卡",
    "vi": "Thẻ T-money",
    "ko": "T-money 교통카드",
    "th": "บัตร T-money"
   },
   "desc": {
    "en": "Buy a T-money card at any convenience store and top up with cash — it works on buses, subways and many taxis nationwide.",
    "zh": "在便利店买 T-money 卡并用现金充值 — 全国公交、地铁和不少出租车都能用。",
    "vi": "Mua thẻ T-money ở cửa hàng tiện lợi và nạp tiền mặt — dùng cho xe buýt, tàu điện và nhiều taxi trên toàn quốc.",
    "ko": "편의점에서 T-money 카드를 사서 현금으로 충전 — 전국 버스·지하철과 많은 택시에서 써요.",
    "th": "ซื้อบัตร T-money ที่ร้านสะดวกซื้อไหนก็ได้แล้วเติมเงินสด — ใช้ได้บนรถบัส รถไฟใต้ดิน และแท็กซี่หลายคันทั่วประเทศ"
   },
   "wa": {
    "en": "No card yet? Buy a single-journey subway ticket from a machine with cash (deposit refunded at the exit).",
    "zh": "还没卡？在自助机用现金买单程地铁票（押金出站退还）。",
    "vi": "Chưa có thẻ? Mua vé tàu một lượt bằng tiền mặt ở máy (đặt cọc hoàn lại ở cửa ra).",
    "ko": "카드가 없으면 지하철 발매기에서 현금으로 1회권을 사세요(보증금은 출구에서 반환).",
    "th": "ยังไม่มีบัตร? ซื้อตั๋วรถไฟใต้ดินเที่ยวเดียวจากตู้ด้วยเงินสด (ได้ค่ามัดจำคืนที่ทางออก)"
   },
   "verify": {
    "en": "Top-ups at convenience stores are cash only; refund rules depend on where and how much (checked 2026-12-25).",
    "zh": "便利店充值只收现金；退款规则视购买处和余额而定（2026-12-25 核对）。",
    "vi": "Nạp ở cửa hàng tiện lợi chỉ bằng tiền mặt; hoàn tiền tùy nơi mua và số dư (kiểm tra 2026-12-25).",
    "ko": "편의점 충전은 현금만 되고, 환불 규정은 구매처·잔액별로 달라요 (2026-12-25 확인).",
    "th": "การเติมเงินที่ร้านสะดวกซื้อรับเฉพาะเงินสด; กฎการคืนเงินขึ้นกับสถานที่และจำนวนเงิน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "t-money",
    "tmoney",
    "transit card",
    "bus",
    "subway",
    "교통카드",
    "티머니",
    "버스",
    "지하철",
    "交通卡",
    "地铁",
    "公交",
    "thẻ giao thông",
    "tau dien",
    "xe buyt",
    "บัตรเดินทาง",
    "รถบัส",
    "รถไฟใต้ดิน",
    "บัตรโดยสาร"
   ],
   "links": [
    [
     "https://www.tmoney.co.kr/",
     "T-money"
    ]
   ]
  },
  {
   "id": "exchange",
   "cat": "money",
   "icon": "exchange",
   "pri": 78,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Currency exchange",
    "zh": "换汇",
    "vi": "Đổi tiền",
    "ko": "환전",
    "th": "แลกเปลี่ยนเงินตรา"
   },
   "desc": {
    "en": "Exchange cash at airport or bank counters, or load foreign cash into a WOWPASS card at a kiosk.",
    "zh": "可在机场、银行柜台换现金，或在 WOWPASS 自助机把外币现金充进卡里。",
    "vi": "Đổi tiền mặt ở quầy sân bay hoặc ngân hàng, hoặc nạp ngoại tệ vào thẻ WOWPASS tại máy.",
    "ko": "공항·은행 환전 창구에서 현금을 바꾸거나, WOWPASS 키오스크에서 외화를 카드에 충전해요.",
    "th": "แลกเงินสดที่เคาน์เตอร์สนามบินหรือธนาคาร หรือโหลดเงินสดต่างประเทศลงบัตร WOWPASS ที่ตู้"
   },
   "wa": {
    "en": "To compare rates, check the airport, bank and WOWPASS kiosk screens — or use the exchange calculator in Tools.",
    "zh": "想比对汇率，就看机场、银行和 WOWPASS 机器屏幕 — 或用 Tools 里的汇率计算器。",
    "vi": "Muốn so tỷ giá, xem màn hình sân bay, ngân hàng và máy WOWPASS — hoặc dùng máy tính tỷ giá trong Tools.",
    "ko": "환율을 비교하려면 공항·은행·WOWPASS 화면을 보거나 Tools의 환율 계산기를 쓰세요.",
    "th": "เพื่อเทียบอัตรา ดูหน้าจอของสนามบิน ธนาคาร และตู้ WOWPASS — หรือใช้เครื่องคำนวณแลกเปลี่ยนในเครื่องมือ"
   },
   "verify": {
    "en": "Rates and fees differ by counter and by time; small notes are handy for markets and buses.",
    "zh": "汇率和手续费因柜台、时段而异；逛市场、坐车备点零钱。",
    "vi": "Tỷ giá và phí khác theo quầy và thời điểm; nên có tiền lẻ cho chợ và xe buýt.",
    "ko": "환율·수수료는 환전처·시간별로 달라요. 시장·버스용 소액권을 챙기세요.",
    "th": "อัตราและค่าธรรมเนียมต่างกันตามเคาน์เตอร์และเวลา; ธนบัตรเล็ก ๆ มีประโยชน์ที่ตลาดและรถบัส"
   },
   "kw": [
    "exchange",
    "currency",
    "money exchange",
    "환전",
    "환율",
    "外币",
    "换钱",
    "doi tien",
    "ty gia",
    "ngoai te",
    "แลกเงิน",
    "อัตราแลกเปลี่ยน",
    "เงินตรา",
    "แลกเปลี่ยน"
   ]
  },
  {
   "id": "remittance",
   "cat": "money",
   "icon": "send",
   "pri": 76,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Send money home",
    "zh": "汇款回国",
    "vi": "Chuyển tiền về nước",
    "ko": "해외송금",
    "th": "ส่งเงินกลับบ้าน"
   },
   "desc": {
    "en": "Hanpass lets foreigners sign up with a passport or ARC, verify by phone or email, and send money home — no bank account needed to start.",
    "zh": "Hanpass 允许外国人用护照或 ARC 注册、手机或邮箱验证后汇款回国 — 没有银行账户也能开始。",
    "vi": "Hanpass cho người nước ngoài đăng ký bằng hộ chiếu hoặc ARC, xác minh bằng điện thoại/email và gửi tiền về nước — chưa cần tài khoản ngân hàng.",
    "ko": "Hanpass는 여권이나 ARC로 가입하고 휴대폰·이메일 인증 후 송금해요 — 처음엔 은행 계좌가 없어도 됩니다.",
    "th": "Hanpass ให้ชาวต่างชาติสมัครด้วยหนังสือเดินทางหรือ ARC ยืนยันทางโทรศัพท์หรืออีเมล แล้วส่งเงินกลับบ้าน — เริ่มต้นไม่ต้องมีบัญชีธนาคาร"
   },
   "wa": {
    "en": "No account yet? Top up a remittance with a convenience-store payment; you can also send at a bank counter with a passport.",
    "zh": "还没账户？可在便利店付款充值汇款额度；也可以用护照在银行柜台汇款。",
    "vi": "Chưa có tài khoản? Nạp tiền gửi bằng thanh toán ở cửa hàng tiện lợi; hoặc ra quầy ngân hàng với hộ chiếu.",
    "ko": "계좌가 없으면 편의점 결제로 송금 자금을 충전하고, 은행 창구에서는 여권으로도 보낼 수 있어요.",
    "th": "ยังไม่มีบัญชี? เติมเงินโอนที่ร้านสะดวกซื้อได้; หรือส่งที่เคาน์เตอร์ธนาคารด้วยหนังสือเดินทาง"
   },
   "verify": {
    "en": "Limits and documents follow your ID and status — foreign residents about US$50,000 a year without extra papers (checked 2026-12-25).",
    "zh": "限额和材料依证件、身份而定 — 外国居民无证明文件每年约 5 万美元（2026-12-25 核对）。",
    "vi": "Hạn mức và giấy tờ tùy giấy tờ tùy thân và tư cách — cư dân nước ngoài khoảng 50.000 USD/năm không cần thêm giấy tờ (kiểm tra 2026-12-25).",
    "ko": "한도·서류는 신분증·체류자격에 따라 달라요 — 외국인은 증빙 없이 연 약 5만 달러 (2026-12-25 확인).",
    "th": "วงเงินและเอกสารเป็นไปตามบัตรและสถานะของคุณ — ผู้พำนักต่างชาติประมาณ US$50,000 ต่อปีโดยไม่ต้องมีเอกสารเพิ่ม (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "remittance",
    "send money",
    "transfer money",
    "hanpass",
    "송금",
    "해외송금",
    "환전송금",
    "汇款",
    "转账",
    "gửi tiền",
    "chuyen tien",
    "โอนเงิน",
    "ส่งเงิน",
    "โอนเงินต่างประเทศ",
    "ฮันพาส"
   ],
   "links": [
    [
     "https://www.hanpass.com/en",
     "Hanpass"
    ]
   ]
  },
  {
   "id": "delivery",
   "cat": "shop",
   "icon": "scooter",
   "pri": 90,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": {
    "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요.",
    "tr": {
     "en": "Please deliver to this address. Here is the Korean road address.",
     "zh": "请送到这个地址，韩文道路名地址在这里。",
     "vi": "Xin giao đến địa chỉ này. Đây là địa chỉ đường Hàn Quốc.",
     "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요."
    }
   },
   "title": {
    "en": "Baemin delivery",
    "zh": "Baemin 外卖",
    "vi": "Baemin giao đồ ăn",
    "ko": "배달의민족 (배달 앱)",
    "th": "สั่งอาหาร Baemin"
   },
   "desc": {
    "en": "Order as a guest after a one-time SMS check of your own number and pay by foreign card, Apple Pay (foreign card), Alipay+ or WeChat Pay; app in EN · ZH · JA.",
    "zh": "用海外号码收一次短信验证码即可游客下单，支持海外卡、Apple Pay（海外卡）、Alipay+、微信支付；App 有英中日文。",
    "vi": "Đặt món dạng khách sau khi xác minh SMS bằng số của bạn, trả bằng thẻ quốc tế, Apple Pay (thẻ quốc tế), Alipay+ hoặc WeChat Pay; app có tiếng Anh · Trung · Nhật.",
    "ko": "해외 번호 SMS 인증 후 비회원 주문, 해외 카드·Apple Pay(해외카드)·Alipay+·위챗페이 결제. 앱은 영·중·일 지원.",
    "th": "สั่งแบบผู้เยี่ยมชมหลังยืนยัน SMS เบอร์ของตัวเองครั้งเดียว และจ่ายด้วยบัตรต่างประเทศ Apple Pay (บัตรต่างประเทศ) Alipay+ หรือ WeChat Pay; แอปมี EN · ZH · JA"
   },
   "wa": {
    "en": "If your number can't receive SMS, order on Shuttle Delivery (email sign-up, foreign cards) or pick up at a convenience store.",
    "zh": "号码收不到短信就用 Shuttle Delivery（邮箱注册、海外卡），或去便利店买现成餐食。",
    "vi": "Nếu số bạn không nhận được SMS, đặt trên Shuttle Delivery (đăng ký email, thẻ quốc tế) hoặc mua đồ ở cửa hàng tiện lợi.",
    "ko": "문자가 안 오면 Shuttle Delivery(이메일 가입·해외카드)로 주문하거나 편의점에서 포장하세요.",
    "th": "ถ้าเบอร์ของคุณรับ SMS ไม่ได้ สั่งผ่าน Shuttle Delivery (สมัครด้วยอีเมล รับบัตรต่างประเทศ) หรือไปรับที่ร้านสะดวกซื้อ"
   },
   "verify": {
    "en": "Reports from Jul–Aug 2026 confirm guest orders with foreign numbers; app versions change fast — check the login pop-up (checked 2026-12-25).",
    "zh": "2026 年 7–8 月报道确认可用海外号码游客下单；App 版本变化快，请留意登录弹窗（2026-12-25）。",
    "vi": "Báo chí tháng 7–8/2026 xác nhận đặt khách bằng số nước ngoài; app đổi nhanh — để ý pop-up đăng nhập (kiểm tra 2026-12-25).",
    "ko": "2026년 7~8월 보도 기준 해외 번호 비회원 주문 확인 · 앱 화면이 자주 바뀌니 로그인 팝업을 닫고 진행하세요 (2026-12-25 확인).",
    "th": "รายงานช่วง ก.ค.–ส.ค. 2026 ยืนยันการสั่งแบบผู้เยี่ยมชมด้วยเบอร์ต่างประเทศ; แอปเปลี่ยนบ่อย — ดูป๊อปอัปตอนเข้าสู่ระบบ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "delivery",
    "food delivery",
    "food",
    "baemin",
    "chicken",
    "배달",
    "배달앱",
    "배민",
    "음식",
    "치킨",
    "外卖",
    "点餐",
    "送餐",
    "giao hàng",
    "đồ ăn",
    "dat do an",
    "giao do an",
    "ส่งอาหาร",
    "สั่งอาหาร",
    "เดลิเวอรี",
    "บาเอมิน",
    "ไก่ทอด",
    "อาหาร"
   ],
   "links": [
    [
     "https://www.baemin.com",
     "Baemin"
    ]
   ],
   "alt": "shuttle-delivery"
  },
  {
   "id": "shuttle-delivery",
   "cat": "shop",
   "icon": "bag",
   "pri": 86,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": {
    "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요.",
    "tr": {
     "en": "Please deliver to this address. Here is the Korean road address.",
     "zh": "请送到这个地址，韩文道路名地址在这里。",
     "vi": "Xin giao đến địa chỉ này. Đây là địa chỉ đường Hàn Quốc.",
     "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요."
    }
   },
   "title": {
    "en": "Shuttle Delivery",
    "zh": "Shuttle Delivery 外卖",
    "vi": "Shuttle Delivery",
    "ko": "Shuttle Delivery (영어 배달)",
    "th": "Shuttle Delivery"
   },
   "desc": {
    "en": "English-first delivery: sign up with email only, pay by international card, PayPal or KakaoPay; open 10:00–22:00 daily.",
    "zh": "英语优先的外卖：只需邮箱注册，可用国际卡、PayPal、KakaoPay；每天 10:00–22:00。",
    "vi": "Giao đồ ăn ưu tiên tiếng Anh: đăng ký chỉ bằng email, trả bằng thẻ quốc tế, PayPal hoặc KakaoPay; mở 10:00–22:00 mỗi ngày.",
    "ko": "영어 우선 배달 앱: 이메일만으로 가입, 해외 카드·PayPal·KakaoPay 결제. 매일 10:00~22:00.",
    "th": "เดลิเวอรีที่ใช้ภาษาอังกฤษเป็นหลัก: สมัครด้วยอีเมลเท่านั้น จ่ายด้วยบัตรต่างประเทศ PayPal หรือ KakaoPay; เปิดทุกวัน 10:00–22:00"
   },
   "wa": {
    "en": "Coverage is limited to parts of Seoul, Busan, Daegu and Gyeonggi — check your address first; late at night, use Baemin or a convenience store.",
    "zh": "只在首尔、釜山、大邱、京畿部分地区服务 — 先查地址；深夜用 Baemin 或便利店。",
    "vi": "Chỉ phủ một phần Seoul, Busan, Daegu, Gyeonggi — kiểm tra địa chỉ trước; khuya thì dùng Baemin hoặc cửa hàng tiện lợi.",
    "ko": "서울·부산·대구·경기 일부만 서비스 — 주소를 먼저 확인하고, 밤늦게는 배달의민족·편의점을 이용하세요.",
    "th": "ให้บริการเฉพาะบางส่วนของโซล ปูซาน แทกู และคยองกี — ตรวจที่อยู่ก่อน; ดึก ๆ ใช้ Baemin หรือร้านสะดวกซื้อ"
   },
   "verify": {
    "en": "Menu text is English and Korean only; phone verification is optional for an account (checked 2026-12-25).",
    "zh": "菜单只有英文和韩文；注册时手机验证可选（2026-12-25 核对）。",
    "vi": "Thực đơn chỉ có tiếng Anh và Hàn; xác minh điện thoại khi tạo tài khoản là tùy chọn (kiểm tra 2026-12-25).",
    "ko": "메뉴는 영·한글만 제공, 계정 가입 시 휴대폰 인증은 선택 (2026-12-25 확인).",
    "th": "เมนูมีเพียงภาษาอังกฤษและเกาหลี; การยืนยันเบอร์โทรเป็นทางเลือกสำหรับบัญชี (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "shuttle",
    "shuttle delivery",
    "delivery",
    "english delivery",
    "배달",
    "배달앱",
    "外送",
    "外卖",
    "giao hàng",
    "đặt đồ ăn",
    "giao đồ ăn",
    "ส่งอาหาร",
    "เดลิเวอรี",
    "อาหาร"
   ],
   "links": [
    [
     "https://www.shuttledelivery.co.kr/en",
     "Shuttle"
    ]
   ]
  },
  {
   "id": "coupang-eats",
   "cat": "shop",
   "icon": "scooter",
   "pri": 74,
   "p": true,
   "a": false,
   "b": false,
   "status": "needs_phone",
   "alt": "shuttle-delivery",
   "card": {
    "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요.",
    "tr": {
     "en": "Please deliver to this address. Here is the Korean road address.",
     "zh": "请送到这个地址，韩文道路名地址在这里。",
     "vi": "Xin giao đến địa chỉ này. Đây là địa chỉ đường Hàn Quốc.",
     "ko": "이 주소로 배달해 주세요. 도로명 주소는 여기 있어요."
    }
   },
   "title": {
    "en": "Coupang Eats",
    "zh": "Coupang Eats 外卖",
    "vi": "Coupang Eats",
    "ko": "쿠팡이츠",
    "th": "Coupang Eats"
   },
   "desc": {
    "en": "Korea's second big delivery app — foreign Visa/Mastercard can be used, but full accounts need Korean mobile verification.",
    "zh": "韩国第二大外卖 App — 可用海外 Visa/Mastercard，但完整体验需要韩国手机验证。",
    "vi": "Ứng dụng giao đồ ăn lớn thứ hai — nhận Visa/Mastercard nước ngoài, nhưng tài khoản đầy đủ cần xác minh số Hàn.",
    "ko": "한국 2위 배달 앱 — 해외 Visa·Mastercard를 받지만, 정식 계정은 한국 휴대폰 인증이 필요해요.",
    "th": "แอปส่งอาหารใหญ่เป็นอันดับสองของเกาหลี — ใช้บัตร Visa/Mastercard ต่างประเทศได้ แต่บัญชีเต็มต้องยืนยันเบอร์เกาหลี"
   },
   "wa": {
    "en": "Order on Baemin as a guest (home-number SMS) or on Shuttle Delivery with email — both take foreign cards.",
    "zh": "用 Baemin 游客单（海外号码短信）或 Shuttle Delivery（邮箱）下单 — 都收海外卡。",
    "vi": "Đặt trên Baemin dạng khách (SMS số nước ngoài) hoặc Shuttle Delivery bằng email — cả hai nhận thẻ nước ngoài.",
    "ko": "배달의민족 비회원 주문(해외 번호 SMS)이나 Shuttle Delivery(이메일)를 쓰세요 — 둘 다 해외 카드를 받아요.",
    "th": "สั่งแบบผู้เยี่ยมชมบน Baemin (SMS เบอร์ต่างประเทศ) หรือบน Shuttle Delivery ด้วยอีเมล — ทั้งคู่รับบัตรต่างประเทศ"
   },
   "when": {
    "en": "When you have a Korean number in your name and pass mobile verification",
    "zh": "有了本人名义韩国号码并通过手机验证后",
    "vi": "Khi có số Hàn đứng tên bạn và qua xác minh điện thoại",
    "ko": "본인 명의 한국 번호로 휴대폰 인증을 통과하면 열려요",
    "th": "เมื่อมีเบอร์เกาหลีในชื่อของคุณและผ่านการยืนยันทางโทรศัพท์"
   },
   "verify": {
    "en": "Visitor rules have not been clearly published — check inside the app (checked 2026-12-25).",
    "zh": "面向游客的规则尚未明确公布 — 请在 App 内确认（2026-12-25）。",
    "vi": "Quy định cho khách du lịch chưa rõ ràng — kiểm tra trong app (kiểm tra 2026-12-25).",
    "ko": "방문객용 규정은 아직 명확히 안내되지 않았어요 — 앱에서 확인하세요 (2026-12-25 확인).",
    "th": "ยังไม่ประกาศกฎสำหรับผู้เยี่ยมชมชัดเจน — ตรวจในแอป (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "coupang eats",
    "coupang",
    "delivery",
    "배달",
    "쿠팡이츠",
    "外卖",
    "giao hàng",
    "đặt đồ ăn",
    "คูปังอีทส์",
    "คูปัง",
    "ส่งอาหาร",
    "เดลิเวอรี"
   ],
   "links": [
    [
     "https://www.coupangeats.com/",
     "Coupang Eats"
    ]
   ]
  },
  {
   "id": "coupang",
   "cat": "shop",
   "icon": "bag",
   "pri": 72,
   "p": true,
   "a": false,
   "b": false,
   "status": "needs_phone",
   "alt": "daiso",
   "title": {
    "en": "Coupang / Kurly",
    "zh": "Coupang / Kurly 购物",
    "vi": "Coupang / Kurly",
    "ko": "쿠팡 · 마켓컬리",
    "th": "Coupang / Kurly"
   },
   "desc": {
    "en": "Big online stores with next-day delivery — overseas Visa/Mastercard/JCB can pay in Coupay, but identity checks want a Korean phone and ARC.",
    "zh": "大型网店次日达 — 海外 Visa/Mastercard/JCB 可在 Coupay 支付，但身份验证需要韩国号码和 ARC。",
    "vi": "Sàn online giao nhanh — Visa/Mastercard/JCB nước ngoài trả được qua Coupay, nhưng xác minh cần số Hàn và ARC.",
    "ko": "빠른 배송 온라인몰 — 해외 Visa·Mastercard·JCB는 쿠페이로 되지만, 본인인증은 한국 번호와 ARC가 필요해요.",
    "th": "ร้านออนไลน์ใหญ่ที่ส่งวันถัดไป — บัตร Visa/Mastercard/JCB ต่างประเทศจ่ายผ่าน Coupay ได้ แต่การยืนยันตัวตนต้องใช้เบอร์เกาหลีและ ARC"
   },
   "wa": {
    "en": "Shop offline at Daiso, convenience stores and marts with WOWPASS or a foreign card; visitors can try a Coupang account with an overseas number and card.",
    "zh": "线下用 WOWPASS 或海外卡在 Daiso、便利店、超市买；短期访客可试用海外号码和海外卡注册 Coupang。",
    "vi": "Mua offline ở Daiso, cửa hàng tiện lợi, siêu thị bằng WOWPASS hoặc thẻ nước ngoài; khách ngắn ngày có thể thử tạo tài khoản Coupang bằng số và thẻ nước ngoài.",
    "ko": "오프라인은 Daiso·편의점·마트에서 WOWPASS·해외카드로, 단기 체류자는 해외 번호·해외 카드로 쿠팡 가입을 시도해 볼 수 있어요.",
    "th": "ช้อปออฟไลน์ที่ Daiso ร้านสะดวกซื้อ และซูเปอร์มาร์เก็ตด้วย WOWPASS หรือบัตรต่างประเทศ; ผู้เยี่ยมชมลองเปิดบัญชี Coupang ด้วยเบอร์และบัตรต่างประเทศได้"
   },
   "when": {
    "en": "When you have a Korean number and an ARC for full Coupay checks",
    "zh": "有了韩国号码和 ARC、通过 Coupay 验证后",
    "vi": "Khi có số Hàn và ARC để qua kiểm tra Coupay đầy đủ",
    "ko": "한국 번호와 ARC로 쿠페이 본인인증까지 통과하면 열려요",
    "th": "เมื่อมีเบอร์เกาหลีและ ARC สำหรับการตรวจสอบ Coupay แบบเต็ม"
   },
   "verify": {
    "en": "Coupang says short-stay visitors without a Korean number or ARC can join and order with an overseas card (Aug 2026 reports), but Coupay registration needs an ARC and an own-name phone — check in the app.",
    "zh": "Coupang 表示无韩国号码/ARC 的短期访客可用海外卡注册下单（2026-08 报道），但 Coupay 注册需要 ARC 和本人名义号码 — 在 App 内确认。",
    "vi": "Coupang cho biết khách ngắn ngày không có số Hàn/ARC vẫn có thể đăng ký và đặt bằng thẻ nước ngoài (báo chí 8/2026), nhưng đăng ký Coupay cần ARC và số đứng tên — kiểm tra trong app.",
    "ko": "쿠팡은 한국 번호·ARC 없는 단기 체류자도 해외 카드로 가입·주문할 수 있다고 안내(2026-08 보도), 다만 쿠페이 등록은 ARC·본인 명의 번호 필요 — 앱에서 확인하세요.",
    "th": "Coupang ระบุว่าผู้มาเที่ยวระยะสั้นที่ไม่มีเบอร์เกาหลีหรือ ARC สมัครและสั่งด้วยบัตรต่างประเทศได้ (รายงาน ส.ค. 2026) แต่การสมัคร Coupay ต้องมี ARC และเบอร์ในชื่อตัวเอง — ตรวจในแอป"
   },
   "kw": [
    "coupang",
    "kurly",
    "market kurly",
    "online shopping",
    "shopping",
    "쿠팡",
    "마켓컬리",
    "컬리",
    "쇼핑",
    "购物",
    "网购",
    "mua sắm",
    "คูปัง",
    "เคอร์ลี",
    "ช้อปปิ้งออนไลน์",
    "ช้อปปิ้ง"
   ],
   "links": [
    [
     "https://www.coupang.com",
     "Coupang"
    ]
   ]
  },
  {
   "id": "cvs",
   "cat": "shop",
   "icon": "store",
   "pri": 90,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": {
    "ko": "이거 하나 주세요. 얼마예요?",
    "tr": {
     "en": "One of these, please. How much is it?",
     "zh": "请给我这个，多少钱？",
     "vi": "Cho tôi một cái này. Bao nhiêu tiền?",
     "ko": "이거 하나 주세요. 얼마예요?"
    }
   },
   "title": {
    "en": "Convenience store",
    "zh": "便利店",
    "vi": "Cửa hàng tiện lợi",
    "ko": "편의점",
    "th": "ร้านสะดวกซื้อ"
   },
   "desc": {
    "en": "Open 24 hours for water, meals, T-money top-up, parcel pickup, ATM and hot water — pay by cash or card.",
    "zh": "24 小时营业：买水、便当、充值 T-money、取快递、ATM、热水 — 现金或刷卡都行。",
    "vi": "Mở 24 giờ: nước, cơm hộp, nạp T-money, nhận hàng, ATM, nước nóng — trả tiền mặt hoặc thẻ.",
    "ko": "24시간: 생수·도시락·T-money 충전·택배 수령·ATM·온수까지 — 현금·카드 결제.",
    "th": "เปิด 24 ชม. มีน้ำ ข้าว เติม T-money รับพัสดุ ATM และน้ำร้อน — จ่ายด้วยเงินสดหรือบัตร"
   },
   "wa": {
    "en": "If a card is refused at the counter, pay cash; for a hot meal without a phone, pick up ready meals and use the microwave.",
    "zh": "柜台拒刷就付现金；没号码想吃热饭，买便当用微波炉热。",
    "vi": "Nếu quầy từ chối thẻ, trả tiền mặt; muốn ăn nóng mà không có số, mua cơm hộp và quay microwave.",
    "ko": "카운터에서 카드가 거절되면 현금으로, 번호 없이 따뜻한 한 끼는 도시락·전자레인지로 해결하세요.",
    "th": "ถ้าเคาน์เตอร์ไม่รับบัตร ให้จ่ายเงินสด; จะกินมื้อร้อน ๆ โดยไม่มีโทรศัพท์ ให้เลือกอาหารพร้อมทานแล้วใช้ไมโครเวฟ"
   },
   "verify": {
    "en": "Hot food, parcel services and hot-water kettles differ by chain and by store.",
    "zh": "热食、快递服务和热水因连锁、门店而异。",
    "vi": "Đồ nóng, dịch vụ gửi hàng và phích nước nóng khác theo chuỗi và cửa hàng.",
    "ko": "즉석식품·택배·온수기 유무는 체인·매장별로 달라요.",
    "th": "อาหารร้อน บริการพัสดุ และกาต้มน้ำร้อนต่างกันตามเชนและสาขา"
   },
   "kw": [
    "convenience store",
    "cvs",
    "store",
    "cu",
    "gs25",
    "7-eleven",
    "seven eleven",
    "emart24",
    "편의점",
    "便利店",
    "超市",
    "cửa hàng tiện lợi",
    "tap hoa",
    "cua hang tien loi",
    "ร้านสะดวกซื้อ",
    "เซเว่น",
    "ของชำ",
    "เครื่องดื่ม"
   ]
  },
  {
   "id": "cvs-parcel",
   "cat": "shop",
   "icon": "bag",
   "pri": 70,
   "p": true,
   "a": false,
   "b": false,
   "status": "needs_phone",
   "alt": "cvs",
   "card": {
    "ko": "이 물건을 편의점 택배로 보내고 싶어요.",
    "tr": {
     "en": "I'd like to send this parcel by convenience-store delivery.",
     "zh": "我想用便利店快递寄这个。",
     "vi": "Tôi muốn gửi bưu kiện này bằng dịch vụ của cửa hàng tiện lợi.",
     "ko": "이 물건을 편의점 택배로 보내고 싶어요."
    }
   },
   "title": {
    "en": "Convenience-store parcel",
    "zh": "便利店寄件",
    "vi": "Gửi bưu kiện ở cửa hàng tiện lợi",
    "ko": "편의점 택배",
    "th": "ส่งพัสดุที่ร้านสะดวกซื้อ"
   },
   "desc": {
    "en": "CU and GS25 let you send parcels from store to store or to a home address — cheap, with QR pickup codes sent to a phone.",
    "zh": "CU、GS25 可以店到店或寄到家 — 便宜，取件二维码会发到手机。",
    "vi": "CU và GS25 cho gửi bưu kiện từ cửa hàng đến cửa hàng hoặc tận nhà — rẻ, mã QR nhận hàng gửi vào điện thoại.",
    "ko": "CU·GS25에서 점포 수령(반값택배)·집 배송 택배를 보내요 — 저렴하고, 수령 QR코드가 휴대폰으로 와요.",
    "th": "CU และ GS25 ให้ส่งพัสดุจากสาขาไปสาขาหรือถึงบ้าน — ราคาถูก มีรหัส QR รับของส่งไปที่โทรศัพท์"
   },
   "wa": {
    "en": "Ask a Korean friend to receive it, or use Korea Post EMS with your passport for international parcels; keep the recipient's Korean phone ready.",
    "zh": "请韩国朋友代收，或国际件用护照去邮局 EMS；先准备好收件人的韩国号码。",
    "vi": "Nhờ bạn người Hàn nhận giúp, hoặc gửi EMS ở bưu điện bằng hộ chiếu cho hàng quốc tế; chuẩn bị số Hàn của người nhận.",
    "ko": "한국 친구에게 부탁하거나, 국제 소포는 여권으로 우체국 EMS를 쓰세요. 받는 분의 한국 번호를 먼저 준비하세요.",
    "th": "ให้เพื่อนคนเกาหลีรับแทน หรือใช้ Korea Post EMS ด้วยหนังสือเดินทางสำหรับพัสดุระหว่างประเทศ; เตรียมเบอร์เกาหลีของผู้รับไว้"
   },
   "when": {
    "en": "When you or the recipient have a Korean number that receives KakaoTalk alerts",
    "zh": "你或收件人有了能收 KakaoTalk 的韩国号码后",
    "vi": "Khi bạn hoặc người nhận có số Hàn nhận được KakaoTalk",
    "ko": "나 또는 받는 사람에게 카카오톡 알림을 받을 한국 번호가 생기면 열려요",
    "th": "เมื่อคุณหรือผู้รับมีเบอร์เกาหลีที่รับแจ้งเตือน KakaoTalk ได้"
   },
   "verify": {
    "en": "Pickup QR codes go by KakaoTalk to the recipient's number; sender and recipient numbers are both required (checked 2026-12-25).",
    "zh": "取件二维码通过 KakaoTalk 发到收件人号码；寄件人和收件人号码都要（2026-12-25 核对）。",
    "vi": "Mã QR nhận hàng gửi qua KakaoTalk cho số người nhận; cần cả số người gửi và người nhận (kiểm tra 2026-12-25).",
    "ko": "수령 QR코드는 받는 분 번호로 카카오톡 알림이 가고, 보내는 사람·받는 사람 번호가 모두 필요해요 (2026-12-25 확인).",
    "th": "รหัส QR รับของส่งทาง KakaoTalk ไปที่เบอร์ผู้รับ ต้องมีทั้งเบอร์ผู้ส่งและผู้รับ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "parcel",
    "package",
    "post",
    "shipping",
    "send package",
    "택배",
    "편의점 택배",
    "소포",
    "寄件",
    "快递",
    "gửi hàng",
    "bưu kiện",
    "gui buu kien",
    "พัสดุ",
    "ส่งของ",
    "ไปรษณีย์",
    "ส่งพัสดุ",
    "กล่อง"
   ],
   "links": [
    [
     "https://www.gspostbox.com/",
     "GS Postbox"
    ],
    [
     "https://www.epost.go.kr",
     "Korea Post"
    ]
   ]
  },
  {
   "id": "daiso",
   "cat": "shop",
   "icon": "bag",
   "pri": 82,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Daiso",
    "zh": "大创 Daiso",
    "vi": "Daiso",
    "ko": "다이소",
    "th": "Daiso"
   },
   "desc": {
    "en": "Fixed-price household, kitchen, stationery and travel goods — most items ₩1,000–5,000; pay at a staffed counter.",
    "zh": "平价家居、厨房、文具、旅行用品 — 多数 1,000–5,000 韩元；在柜台结账。",
    "vi": "Đồ gia dụng, nhà bếp, văn phòng phẩm, du lịch giá cố định — phần lớn 1.000–5.000 ₩; trả ở quầy.",
    "ko": "생활용품·주방·문구·여행용품을 정가로 — 대부분 1,000~5,000원, 유인 카운터 결제.",
    "th": "ของใช้ในบ้าน เครื่องครัว เครื่องเขียน และของเดินทางราคาคงที่ — ส่วนใหญ่ ₩1,000–5,000; จ่ายที่เคาน์เตอร์ที่มีพนักงาน"
   },
   "wa": {
    "en": "Some Daiso stores take cash only or decline foreign cards — bring cash or WOWPASS if your card fails.",
    "zh": "部分 Daiso 只收现金或不收海外卡 — 刷卡失败就备现金或 WOWPASS。",
    "vi": "Một số cửa hàng Daiso chỉ nhận tiền mặt hoặc từ chối thẻ nước ngoài — mang tiền mặt hoặc WOWPASS dự phòng.",
    "ko": "일부 지점은 현금만 받거나 해외 카드를 거절해요 — 카드가 안 되면 현금·WOWPASS를 준비하세요.",
    "th": "Daiso บางสาขารับเฉพาะเงินสดหรือไม่รับบัตรต่างประเทศ — พกเงินสดหรือ WOWPASS ไปเผื่อบัตรไม่ผ่าน"
   },
   "verify": {
    "en": "Card acceptance differs by store; prices and tax rules may vary (checked 2026-12-25).",
    "zh": "是否受理刷卡因门店而异；价格和税费规定可能不同（2026-12-25 核对）。",
    "vi": "Việc nhận thẻ khác theo cửa hàng; giá và thuế có thể khác (kiểm tra 2026-12-25).",
    "ko": "카드 결제 가능 여부는 매장별로 다르고, 가격·부가세 규정이 다를 수 있어요 (2026-12-25 확인).",
    "th": "การรับบัตรต่างกันตามสาขา; ราคาและกฎภาษีอาจต่างกัน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "daiso",
    "shopping",
    "household",
    "living goods",
    "다이소",
    "생활용품",
    "쇼핑",
    "大创",
    "生活用品",
    "mua sắm",
    "do gia dung",
    "ไดโซ",
    "ช้อปปิ้ง",
    "ของใช้ในบ้าน",
    "ของใช้"
   ]
  },
  {
   "id": "unmanned-cafe",
   "cat": "shop",
   "icon": "dining",
   "pri": 64,
   "p": false,
   "a": false,
   "b": true,
   "status": "needs_bank",
   "alt": "cvs",
   "title": {
    "en": "Unmanned café / kiosk",
    "zh": "无人咖啡店 / 自助点单机",
    "vi": "Quán cà phê tự phục vụ / kiosk",
    "ko": "무인 카페 · 키오스크",
    "th": "คาเฟ่ / ตู้บริการไม่มีคน"
   },
   "desc": {
    "en": "Self-order kiosks in cafés and unmanned shops often take Korean-issued cards only — and may ask for a 010 phone number.",
    "zh": "咖啡店自助点单机和无人店常只收韩国发卡 — 还可能要求 010 手机号。",
    "vi": "Máy tự gọi món ở quán và cửa hàng không người thường chỉ nhận thẻ do Hàn phát hành — có thể hỏi số 010.",
    "ko": "카페·무인 매장 키오스크는 한국 발급 카드만 받는 경우가 많고, 010 번호를 요구하기도 해요.",
    "th": "ตู้สั่งเองในคาเฟ่และร้านไม่มีคนมักรับเฉพาะบัตรที่ออกในเกาหลี — และอาจขอเบอร์ 010"
   },
   "wa": {
    "en": "Order at a staffed counter, or pay with WOWPASS or cash at a convenience store or a manned café.",
    "zh": "去有人柜台点单，或在便利店、有人咖啡店用 WOWPASS 或现金。",
    "vi": "Gọi ở quầy có nhân viên, hoặc trả bằng WOWPASS hay tiền mặt ở cửa hàng tiện lợi, quán có người.",
    "ko": "유인 카운터에서 주문하거나, 편의점·유인 카페에서 WOWPASS·현금으로 결제하세요.",
    "th": "สั่งที่เคาน์เตอร์ที่มีพนักงาน หรือจ่ายด้วย WOWPASS หรือเงินสดที่ร้านสะดวกซื้อหรือคาเฟ่ที่มีพนักงาน"
   },
   "when": {
    "en": "When you have a Korean bank card (issued after ARC and a bank account)",
    "zh": "有了韩国银行卡（ARC 和账户开通后）",
    "vi": "Khi có thẻ ngân hàng Hàn (sau ARC và tài khoản)",
    "ko": "ARC와 계좌로 한국 카드를 만들면 열려요",
    "th": "เมื่อมีบัตรธนาคารเกาหลี (ออกหลังได้ ARC และบัญชีธนาคาร)"
   },
   "verify": {
    "en": "Kiosks and unmanned shops differ by machine — look for a 해외카드 (foreign card) option on screen (checked 2026-12-25).",
    "zh": "自助机和无人店因机器而异 — 看屏幕有没有 해외카드（海外卡）选项（2026-12-25）。",
    "vi": "Máy và cửa hàng tự phục vụ khác nhau — tìm mục 해외카드 (thẻ nước ngoài) trên màn hình (kiểm tra 2026-12-25).",
    "ko": "키오스크·무인 매장은 기기마다 달라요 — 화면의 ‘해외카드’ 옵션을 찾아보세요 (2026-12-25 확인).",
    "th": "ตู้และร้านไม่มีคนต่างกันตามเครื่อง — มองหาตัวเลือก 해외카드 (บัตรต่างประเทศ) บนหน้าจอ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "kiosk",
    "unmanned",
    "unmanned cafe",
    "robot cafe",
    "키오스크",
    "무인카페",
    "무인매장",
    "自助",
    "无人",
    "点单机",
    "máy tự phục vụ",
    "quán tự phục vụ",
    "คีออสก์",
    "ตู้บริการ",
    "ไม่มีคน",
    "คาเฟ่",
    "สั่งเอง"
   ]
  },
  {
   "id": "subway-bus",
   "cat": "transport",
   "icon": "subway",
   "pri": 82,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Subway & bus",
    "zh": "地铁 · 公交",
    "vi": "Tàu điện · xe buýt",
    "ko": "지하철 · 버스",
    "th": "รถไฟใต้ดินและรถบัส"
   },
   "desc": {
    "en": "Tap T-money on every subway and bus; route maps are on the station walls and in map apps, with station numbers too.",
    "zh": "坐地铁、公交刷 T-money；线路图在站内和地图 App，站名还带编号。",
    "vi": "Chạm T-money trên mọi tàu điện và xe buýt; bản đồ tuyến có ở ga và app bản đồ, tên ga có số nữa.",
    "ko": "지하철·버스는 T-money 태그 — 노선도는 역 안내와 지도 앱에, 역 번호도 붙어 있어요.",
    "th": "แตะ T-money ทุกครั้งขึ้นรถไฟใต้ดินและรถบัส; แผนที่เส้นทางอยู่บนผนังสถานีและในแอปแผนที่ พร้อมหมายเลขสถานี"
   },
   "wa": {
    "en": "Buy a single-ride ticket from a machine with cash if you have no card — the deposit is returned at your destination.",
    "zh": "没卡就在自助机用现金买单程票 — 到站可退押金。",
    "vi": "Chưa có thẻ thì mua vé một lượt bằng tiền mặt ở máy — tiền đặt cọc được trả lại ở ga đến.",
    "ko": "카드가 없으면 발매기에서 현금으로 1회권을 사세요 — 보증금은 도착역에서 돌려받아요.",
    "th": "ถ้าไม่มีบัตร ซื้อตั๋วเที่ยวเดียวจากตู้ด้วยเงินสด — ได้ค่ามัดจำคืนที่ปลายทาง"
   },
   "verify": {
    "en": "Fares, last-train times and card rules differ by city; first and last trains are roughly 05:30–24:00 (checked 2026-12-25).",
    "zh": "票价、末班车和刷卡规则因城市而异；首末班约 05:30–24:00（2026-12-25 核对）。",
    "vi": "Giá vé, chuyến cuối và quy định thẻ khác theo thành phố; tàu đầu/cuối khoảng 05:30–24:00 (kiểm tra 2026-12-25).",
    "ko": "요금·막차·카드 규정은 도시별로 달라요. 첫차·막차는 대략 05:30~24:00 (2026-12-25 확인).",
    "th": "ค่าโดยสาร เวลารถเที่ยวสุดท้าย และกฎบัตรต่างกันตามเมือง; เที่ยวแรกและสุดท้ายประมาณ 05:30–24:00 (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "subway",
    "bus",
    "metro",
    "transit",
    "지하철",
    "버스",
    "전철",
    "대중교통",
    "地铁",
    "公交",
    "公交车",
    "tàu điện",
    "xe buýt",
    "tau dien",
    "xe buyt",
    "รถไฟใต้ดิน",
    "รถบัส",
    "เมโทร",
    "ขนส่งสาธารณะ",
    "รถไฟฟ้า"
   ],
   "links": [
    [
     "https://www.seoulmetro.co.kr/en/",
     "Seoul Metro"
    ]
   ]
  },
  {
   "id": "kakaot",
   "cat": "transport",
   "icon": "taxi",
   "pri": 80,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "taxi",
   "title": {
    "en": "Kakao T taxi",
    "zh": "Kakao T 打车",
    "vi": "Taxi Kakao T",
    "ko": "카카오T 택시",
    "th": "แท็กซี่ Kakao T"
   },
   "desc": {
    "en": "Korea's biggest taxi app — sign up with a Kakao account and an SMS check to your usual number (foreign numbers often work); pay by card or directly to the driver.",
    "zh": "韩国最大的打车 App — 用 Kakao 账号和手机短信验证注册（海外号码常能用）；可绑卡或直接付司机。",
    "vi": "Ứng dụng taxi lớn nhất Hàn — đăng ký bằng tài khoản Kakao và SMS tới số của bạn (số nước ngoài thường được); trả bằng thẻ hoặc trực tiếp cho tài xế.",
    "ko": "한국 최대 택시 앱 — 카카오 계정과 내 번호 SMS 인증으로 가입(해외 번호도 되는 경우 많음), 카드 또는 기사님께 직접 결제.",
    "th": "แอปแท็กซี่ที่ใหญ่ที่สุดในเกาหลี — สมัครด้วยบัญชี Kakao และยืนยัน SMS ที่เบอร์ของคุณ (เบอร์ต่างประเทศมักใช้ได้); จ่ายด้วยบัตรหรือจ่ายตรงคนขับ"
   },
   "wa": {
    "en": "If the SMS doesn't arrive, use k.ride or Uber — or hail a street taxi and show the Korean address card.",
    "zh": "短信收不到就用 k.ride、Uber，或在路边拦车出示韩语地址卡。",
    "vi": "Nếu không nhận được SMS, dùng k.ride hoặc Uber — hoặc vẫy taxi và đưa thẻ địa chỉ tiếng Hàn.",
    "ko": "문자가 안 오면 k.ride·Uber를 쓰거나, 길에서 잡은 택시에 한국어 주소 카드를 보여 주세요.",
    "th": "ถ้า SMS ไม่มา ใช้ k.ride หรือ Uber — หรือโบกแท็กซี่ข้างทางแล้วโชว์การ์ดที่อยู่ภาษาเกาหลี"
   },
   "verify": {
    "en": "A Kakao account and a one-off SMS are needed; foreign Visa/MC/JCB/Amex and pay-to-driver are supported (checked 2026-12-25). Kakao T's own pages are in Korean — k.ride is Kakao's English taxi app for visitors (checked 2026-12-27).",
    "zh": "需要 Kakao 账号和一次短信验证；支持海外 Visa/MC/JCB/Amex 和直接付司机（2026-12-25 核对）。Kakao T 自己的页面只有韩语 — 面向访客的英文打车 App 是 k.ride（2026-12-27 核对）。",
    "vi": "Cần tài khoản Kakao và một lần SMS; hỗ trợ Visa/MC/JCB/Amex nước ngoài và trả trực tiếp cho tài xế (kiểm tra 2026-12-25). Trang của Kakao T chỉ có tiếng Hàn — ứng dụng taxi tiếng Anh cho khách là k.ride (kiểm tra 2026-12-27).",
    "ko": "카카오 계정과 1회 SMS 인증 필요 · 해외 Visa·MC·JCB·Amex 및 기사님 직접 결제 지원 (2026-12-25 확인). 카카오T 안내 페이지는 한국어만 있고, 외국인용 영문 택시 앱은 k.ride예요 (2026-12-27 확인).",
    "th": "ต้องมีบัญชี Kakao และ SMS ครั้งเดียว; รองรับ Visa/MC/JCB/Amex ต่างประเทศและการจ่ายตรงคนขับ (ตรวจสอบ 2026-12-25) หน้าเว็บของ Kakao T มีเฉพาะภาษาเกาหลี — แอปแท็กซี่ภาษาอังกฤษสำหรับผู้เยี่ยมชมคือ k.ride (ตรวจสอบ 2026-12-27)"
   },
   "kw": [
    "taxi",
    "kakao t",
    "kakao taxi",
    "카카오t",
    "카카오택시",
    "택시",
    "打车",
    "出租车",
    "bat taxi",
    "แท็กซี่",
    "เรียกรถ",
    "รถรับจ้าง"
   ],
   "links": [
    [
     "https://kride.kakaomobility.com/",
     {
      "en": "k.ride — Kakao's visitor taxi app (English)",
      "zh": "k.ride — Kakao 面向访客的打车 App（英文）",
      "vi": "k.ride — ứng dụng taxi cho khách của Kakao (tiếng Anh)",
      "ko": "k.ride — 카카오 외국인 택시 앱 (영문)",
      "th": "k.ride — แอปแท็กซี่สำหรับผู้เยี่ยมชมของ Kakao (ภาษาอังกฤษ)"
     }
    ],
    [
     "https://play.google.com/store/apps/details?id=com.kakao.taxi&hl=en",
     {
      "en": "Kakao T — app download (Google Play)",
      "zh": "Kakao T — 官方 App 下载（Google Play）",
      "vi": "Kakao T — tải ứng dụng chính thức (Google Play)",
      "ko": "카카오T — 앱 다운로드 (Google Play)",
      "th": "Kakao T — ดาวน์โหลดแอปทางการ (Google Play)"
     }
    ],
    [
     "https://www.kakaomobility.com/service-kakaot",
     {
      "en": "Kakao Mobility — Kakao T service guide (Korean)",
      "zh": "Kakao Mobility — Kakao T 服务介绍（韩语）",
      "vi": "Kakao Mobility — trang dịch vụ Kakao T (tiếng Hàn)",
      "ko": "카카오모빌리티 — 카카오 T 서비스 안내 (한국어)",
      "th": "Kakao Mobility — หน้าบริการ Kakao T (ภาษาเกาหลี)"
     }
    ]
   ]
  },
  {
   "id": "kride",
   "cat": "transport",
   "icon": "taxi",
   "pri": 82,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "taxi",
   "title": {
    "en": "k.ride taxi",
    "zh": "k.ride 打车",
    "vi": "Taxi k.ride",
    "ko": "k.ride 택시",
    "th": "แท็กซี่ k.ride"
   },
   "desc": {
    "en": "Kakao Mobility's visitor taxi app: sign up with phone, email, Google or Apple, pay by foreign card, Alipay+ or WeChat Pay; chat translates.",
    "zh": "Kakao 出行面向访客的打车 App：手机、邮箱、Google 或 Apple 注册，海外卡、Alipay+、微信支付；聊天自动翻译。",
    "vi": "App taxi dành cho khách của Kakao Mobility: đăng ký bằng điện thoại, email, Google hoặc Apple, trả bằng thẻ nước ngoài, Alipay+, WeChat Pay; chat tự dịch.",
    "ko": "카카오모빌리티의 외국인용 택시 앱: 휴대폰·이메일·구글·애플 가입, 해외 카드·Alipay+·위챗페이, 채팅 번역.",
    "th": "แอปแท็กซี่สำหรับผู้เยี่ยมชมของ Kakao Mobility: สมัครด้วยโทรศัพท์ อีเมล Google หรือ Apple จ่ายด้วยบัตรต่างประเทศ Alipay+ หรือ WeChat Pay; แชตแปลภาษาได้"
   },
   "wa": {
    "en": "Every ride adds a 10% service fee; if the app is slow, hail a taxi or use Uber.",
    "zh": "每单加收 10% 服务费；App 叫不到车就路边拦车或用 Uber。",
    "vi": "Mỗi chuyến cộng 10% phí dịch vụ; nếu app khó gọi, vẫy taxi hoặc dùng Uber.",
    "ko": "모든 택시에 10% 서비스 수수료가 붙어요. 앱이 느리면 길에서 잡거나 Uber를 쓰세요.",
    "th": "ทุกเที่ยวมีค่าบริการเพิ่ม 10%; ถ้าแอปช้า ให้โบกแท็กซี่หรือใช้ Uber"
   },
   "verify": {
    "en": "Metre fare plus 10% (2024 reports); English, Japanese and Chinese app (checked 2026-12-25).",
    "zh": "打表价加 10%（2024 报道）；App 支持英日中文（2026-12-25 核对）。",
    "vi": "Giá đồng hồ cộng 10% (báo cáo 2024); app có tiếng Anh, Nhật, Trung (kiểm tra 2026-12-25).",
    "ko": "미터 요금 + 10% (2024 보도) · 영·일·중문 앱 (2026-12-25 확인).",
    "th": "ค่าโดยสารตามมิเตอร์บวก 10% (รายงานปี 2024); แอปภาษาอังกฤษ ญี่ปุ่น และจีน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "taxi",
    "k.ride",
    "kride",
    "kakao taxi",
    "택시",
    "카카오 택시",
    "打车",
    "出租车",
    "bat taxi",
    "แท็กซี่",
    "เรียกรถ",
    "รถรับจ้าง"
   ],
   "links": [
    [
     "https://kride.kakaomobility.com/",
     "k.ride"
    ]
   ]
  },
  {
   "id": "uber",
   "cat": "transport",
   "icon": "taxi",
   "pri": 78,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "taxi",
   "title": {
    "en": "Uber Taxi",
    "zh": "Uber Taxi",
    "vi": "Uber Taxi",
    "ko": "우버 택시",
    "th": "Uber Taxi"
   },
   "desc": {
    "en": "Use the Uber account you already have — it calls licensed local taxis in Seoul, Busan, Incheon, Daegu, Daejeon, Ulsan and more; pay in app or in person.",
    "zh": "直接用你已有的 Uber 账号 — 在首尔、釜山、仁川、大邱、大田、蔚山等地叫正规出租车；App 支付或现场付。",
    "vi": "Dùng tài khoản Uber sẵn có — gọi taxi bản địa có giấy phép ở Seoul, Busan, Incheon, Daegu, Daejeon, Ulsan...; trả qua app hoặc trực tiếp.",
    "ko": "쓰던 Uber 계정 그대로 — 서울·부산·인천·대구·대전·울산 등에서 정식 택시를 호출, 앱 결제 또는 현장 결제.",
    "th": "ใช้บัญชี Uber ที่คุณมีอยู่แล้ว — เรียกแท็กซี่ท้องถิ่นที่มีใบอนุญาตในโซล ปูซาน อินชอน แทกู แดจอน อุลซาน และอื่น ๆ; จ่ายในแอปหรือจ่ายกับคนขับ"
   },
   "wa": {
    "en": "If your foreign card isn't accepted in the app, choose in-person payment (cash or card to the driver) — or use k.ride.",
    "zh": "App 不收海外卡就选现场支付（现金或刷卡给司机），或用 k.ride。",
    "vi": "Nếu app không nhận thẻ nước ngoài, chọn trả trực tiếp (tiền mặt hoặc thẻ cho tài xế) — hoặc dùng k.ride.",
    "ko": "앱에서 해외 카드가 안 되면 ‘현장 결제’(기사님께 현금·카드)를 고르거나 k.ride를 쓰세요.",
    "th": "ถ้าแอปไม่รับบัตรต่างประเทศ ให้เลือกจ่ายกับคนขับ (เงินสดหรือบัตร) — หรือใช้ k.ride"
   },
   "verify": {
    "en": "SMS verification may be needed; Speed Call adds ₩3,000 and Green ₩1,000; availability varies by area (checked 2026-12-25).",
    "zh": "可能需要短信验证；Speed Call 加 3,000 韩元、Green 加 1,000 韩元；各区域可用性不同（2026-12-25）。",
    "vi": "Có thể cần xác minh SMS; Speed Call cộng 3.000 ₩, Green 1.000 ₩; khu vực có thể khác nhau (kiểm tra 2026-12-25).",
    "ko": "SMS 인증이 필요할 수 있고, Speed Call 3,000원·Green 1,000원 추가, 지역별 이용 가능 여부 상이 (2026-12-25 확인).",
    "th": "อาจต้องยืนยัน SMS; Speed Call เพิ่ม ₩3,000 และ Green ₩1,000; ความพร้อมให้บริการต่างกันตามพื้นที่ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "uber",
    "uber taxi",
    "taxi",
    "택시",
    "우버",
    "打车",
    "出租车",
    "bat taxi",
    "แท็กซี่",
    "เรียกรถ",
    "รถรับจ้าง"
   ],
   "links": [
    [
     "https://www.uber.com/kr/en/",
     "Uber"
    ]
   ]
  },
  {
   "id": "naver-map",
   "cat": "transport",
   "icon": "map",
   "pri": 84,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "NAVER Map",
    "zh": "NAVER 地图",
    "vi": "NAVER Map",
    "ko": "네이버지도",
    "th": "NAVER Map"
   },
   "desc": {
    "en": "Search places in English, Chinese or Korean and get subway and bus directions with live arrival times.",
    "zh": "用英、中、韩文搜地点，查地铁、公交路线和实时到站。",
    "vi": "Tìm địa điểm bằng tiếng Anh, Trung hoặc Hàn và xem chỉ đường tàu, xe buýt kèm giờ đến thực tế.",
    "ko": "영어·중국어·한국어로 장소를 검색하고 지하철·버스 길찾기와 실시간 도착 정보를 봐요.",
    "th": "ค้นหาสถานที่ด้วยภาษาอังกฤษ จีน หรือเกาหลี และดูเส้นทางรถไฟใต้ดินและรถบัสพร้อมเวลาถึงเรียลไทม์"
   },
   "wa": {
    "en": "Save your home address in Korean from the map — then show it to taxi drivers even if the app is in Korean.",
    "zh": "在地图里把住址存成韩文 — 就算 App 是韩文，也能给司机看。",
    "vi": "Lưu địa chỉ nhà bằng tiếng Hàn từ bản đồ — rồi đưa tài xế xem dù app toàn tiếng Hàn.",
    "ko": "지도에서 집 주소를 한글로 저장해 두면 앱이 한국어여도 택시기사님께 보여 줄 수 있어요.",
    "th": "บันทึกที่อยู่บ้านเป็นภาษาเกาหลีจากแผนที่ — แล้วโชว์คนขับแท็กซี่ได้แม้แอปเป็นภาษาเกาหลี"
   },
   "verify": {
    "en": "Some menus and reviews are Korean only; addresses copy best in Korean road-name format (checked 2026-12-25).",
    "zh": "部分菜单和评价只有韩文；地址最好复制韩文道路名格式（2026-12-25 核对）。",
    "vi": "Một số menu và đánh giá chỉ có tiếng Hàn; nên sao chép địa chỉ theo dạng tên đường tiếng Hàn (kiểm tra 2026-12-25).",
    "ko": "일부 메뉴·리뷰는 한국어만 있고, 주소는 한글 도로명 형식으로 복사하는 게 정확해요 (2026-12-25 확인).",
    "th": "บางเมนูและรีวิวมีเฉพาะภาษาเกาหลี; คัดลอกที่อยู่ได้ดีที่สุดในรูปแบบชื่อถนนเกาหลี (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "map",
    "naver map",
    "naver",
    "directions",
    "지도",
    "네이버지도",
    "길찾기",
    "地图",
    "导航",
    "bản đồ",
    "chi duong",
    "ban do",
    "แผนที่",
    "เส้นทาง",
    "นำทาง",
    "เนเวอร์"
   ],
   "links": [
    [
     "https://map.naver.com",
     "NAVER Map"
    ]
   ]
  },
  {
   "id": "kakao-map",
   "cat": "transport",
   "icon": "pin",
   "pri": 70,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "KakaoMap",
    "zh": "KakaoMap 地图",
    "vi": "KakaoMap",
    "ko": "카카오맵",
    "th": "KakaoMap"
   },
   "desc": {
    "en": "Detailed road, driving and local-business maps — mostly Korean, good for walking routes and store hours.",
    "zh": "详细的道路、驾车和本地店铺地图 — 多为韩文，适合看步行路线和营业时间。",
    "vi": "Bản đồ đường bộ, lái xe và quán địa phương chi tiết — chủ yếu tiếng Hàn, tốt cho đi bộ và giờ mở cửa.",
    "ko": "자세한 도로·운전·주변 업체 지도 — 주로 한국어, 도보 경로와 영업시간 확인에 좋아요.",
    "th": "แผนที่ถนน การขับขี่ และร้านค้าในพื้นที่อย่างละเอียด — ส่วนใหญ่เป็นภาษาเกาหลี ดีสำหรับเส้นทางเดินและเวลาเปิดร้าน"
   },
   "wa": {
    "en": "Pair it with Papago screen translation, or use NAVER Map for English place names.",
    "zh": "配合 Papago 屏幕翻译，或用 NAVER 地图查英文地名。",
    "vi": "Dùng kèm dịch màn hình Papago, hoặc dùng NAVER Map cho tên địa điểm tiếng Anh.",
    "ko": "Papago 화면 번역과 함께 쓰거나, 영문 장소명은 NAVER 지도를 쓰세요.",
    "th": "ใช้คู่กับแปลหน้าจอ Papago หรือใช้ NAVER Map สำหรับชื่อสถานที่ภาษาอังกฤษ"
   },
   "verify": {
    "en": "Interface is mostly Korean (checked 2026-12-25).",
    "zh": "界面以韩文为主（2026-12-25 核对）。",
    "vi": "Giao diện chủ yếu tiếng Hàn (kiểm tra 2026-12-25).",
    "ko": "화면이 대부분 한국어예요 (2026-12-25 확인).",
    "th": "อินเทอร์เฟซส่วนใหญ่เป็นภาษาเกาหลี (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "map",
    "kakao map",
    "kakao",
    "directions",
    "지도",
    "카카오맵",
    "길찾기",
    "地图",
    "导航",
    "bản đồ",
    "chi duong",
    "ban do",
    "แผนที่",
    "เส้นทาง",
    "นำทาง",
    "คาเกา"
   ],
   "links": [
    [
     "https://map.kakao.com",
     "KakaoMap"
    ]
   ]
  },
  {
   "id": "call-119",
   "cat": "health",
   "icon": "ambulance",
   "pri": 90,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "119 ambulance & fire",
    "zh": "119 急救 · 火警",
    "vi": "119 cấp cứu · cứu hỏa",
    "ko": "119 구급 · 화재",
    "th": "119 รถพยาบาลและดับเพลิง"
   },
   "desc": {
    "en": "Free, 24 hours: fire, rescue and ambulance. Say your address and what happened — 1330 can interpret on a three-way call.",
    "zh": "免费 24 小时：火警、救援、救护车。说清地址和情况 — 可让 1330 三方通话翻译。",
    "vi": "Miễn phí 24 giờ: cháy, cứu hộ, xe cứu thương. Nói địa chỉ và chuyện gì — 1330 có thể phiên dịch ba bên.",
    "ko": "무료 24시간: 화재·구조·구급. 주소와 상황을 말하고, 1330으로 3자 통역을 연결할 수 있어요.",
    "th": "ฟรี 24 ชั่วโมง: ไฟไหม้ ช่วยเหลือ และรถพยาบาล บอกที่อยู่และสิ่งที่เกิดขึ้น — 1330 ช่วยล่ามแบบสามสายได้"
   },
   "wa": {
    "en": "No Korean? Say \"interpretation\" and ask for 1330, or show a translation app to a nearby person.",
    "zh": "不会韩语？说要 1330 翻译，或把翻译 App 给旁边的人看。",
    "vi": "Không biết tiếng Hàn? Nói \"interpretation\" và xin gọi 1330, hoặc đưa app dịch cho người bên cạnh.",
    "ko": "한국어가 안 되면 1330 통역을 요청하거나, 옆 사람에게 번역 앱을 보여 주세요.",
    "th": "ไม่เกาหลี? พูดว่า \"ล่าม\" (interpretation) แล้วขอ 1330 หรือโชว์แอปแปลภาษาให้คนใกล้เคียงดู"
   },
   "verify": {
    "en": "Emergency calls are free; ambulance fees may apply in non-emergency cases (checked 2026-12-25).",
    "zh": "紧急呼叫免费；非紧急情况救护车可能收费（2026-12-25 核对）。",
    "vi": "Gọi khẩn cấp miễn phí; xe cứu thương có thể tính phí nếu không khẩn cấp (kiểm tra 2026-12-25).",
    "ko": "긴급 신고는 무료, 비응급 이송은 요금이 붙을 수 있어요 (2026-12-25 확인).",
    "th": "การโทรฉุกเฉินฟรี; กรณีไม่ฉุกเฉินอาจมีค่ารถพยาบาล (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "119",
    "ambulance",
    "fire",
    "emergency",
    "구급",
    "구급차",
    "화재",
    "응급",
    "急救",
    "救护车",
    "火警",
    "cấp cứu",
    "xe cứu thương",
    "cháy",
    "รถพยาบาล",
    "ดับเพลิง",
    "ฉุกเฉิน",
    "ไฟไหม้"
   ],
   "links": [
    [
     "tel:119",
     "119"
    ]
   ]
  },
  {
   "id": "er",
   "cat": "health",
   "icon": "hospital",
   "pri": 86,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "hospital",
   "title": {
    "en": "Emergency room",
    "zh": "急诊室",
    "vi": "Phòng cấp cứu",
    "ko": "응급실",
    "th": "ห้องฉุกเฉิน"
   },
   "desc": {
    "en": "24-hour emergency rooms treat you first and sort payment later — bring your passport and ask for interpretation if needed. The E-Gen map is in Korean only — call 1330 for a free interpreter, or 119 for an ambulance.",
    "zh": "24 小时急诊先救治后结账 — 带护照，需要时要求翻译。E-Gen 地图只有韩语 — 免费电话翻译打 1330，叫救护车打 119。",
    "vi": "Phòng cấp cứu 24 giờ cứu trước, thanh toán sau — mang hộ chiếu và hỏi phiên dịch nếu cần. Bản đồ E-Gen chỉ có tiếng Hàn — gọi 1330 để có phiên dịch miễn phí, hoặc 119 để gọi xe cứu thương.",
    "ko": "24시간 응급실은 먼저 진료하고 결제는 나중에 — 여권을 챙기고 필요하면 통역을 요청하세요. E-Gen 지도는 한국어만 되니 무료 통역은 1330, 구급차는 119로 전화하세요.",
    "th": "ห้องฉุกเฉิน 24 ชม. รักษาก่อนแล้วค่อยจัดการค่าใช้จ่าย — พกหนังสือเดินทางและขอล่ามถ้าจำเป็น แผนที่ E-Gen มีเฉพาะภาษาเกาหลี — โทร 1330 เพื่อล่ามฟรี หรือ 119 สำหรับรถพยาบาล"
   },
   "wa": {
    "en": "Open the E-Gen emergency room map (Korean) to find a nearby ER, or call 1330 for free interpretation and 119 for an ambulance.",
    "zh": "在 E-Gen 急诊室地图（韩语）找附近的急诊室，或打 1330 免费翻译、119 叫救护车。",
    "vi": "Mở bản đồ phòng cấp cứu E-Gen (tiếng Hàn) để tìm phòng cấp cứu gần bạn, hoặc gọi 1330 để phiên dịch miễn phí và 119 để gọi xe cứu thương.",
    "ko": "E-Gen 응급실 지도(한국어)에서 가까운 응급실을 찾거나, 무료 통역 1330·구급차 119로 전화하세요.",
    "th": "เปิดแผนที่ห้องฉุกเฉิน E-Gen (ภาษาเกาหลี) เพื่อหาห้องฉุกเฉินใกล้คุณ หรือโทร 1330 เพื่อล่ามฟรี และ 119 สำหรับรถพยาบาล"
   },
   "verify": {
    "en": "Whether a hospital treats foreign patients and what languages it supports differs by hospital (checked 2026-12-25).",
    "zh": "各医院是否接诊外国患者、能提供哪些语言服务各不相同（2026-12-25）。",
    "vi": "Việc bệnh viện tiếp nhận bệnh nhân nước ngoài và hỗ trợ ngôn ngữ nào khác theo bệnh viện (kiểm tra 2026-12-25).",
    "ko": "외국인 진료 가능 여부·통역 언어는 병원별로 달라요 (2026-12-25 확인).",
    "th": "การรับผู้ป่วยต่างชาติและภาษาที่รองรับต่างกันตามโรงพยาบาล (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "emergency",
    "er",
    "emergency room",
    "hospital",
    "응급실",
    "응급",
    "병원",
    "急诊",
    "急救",
    "医院",
    "cấp cứu",
    "phong cap cuu",
    "benh vien",
    "ฉุกเฉิน",
    "ห้องฉุกเฉิน",
    "โรงพยาบาล"
   ],
   "links": [
    [
     "https://www.e-gen.or.kr/egen/search_emergency_room.do",
     {
      "en": "E-Gen — Emergency room map (Korean) · 1330 interpreter",
      "zh": "E-Gen 急诊室地图（韩语）· 1330 翻译",
      "vi": "E-Gen — Bản đồ phòng cấp cứu (tiếng Hàn) · phiên dịch 1330",
      "ko": "E-Gen 응급실 찾기 지도 (한국어) · 1330 통역",
      "th": "E-Gen — แผนที่ห้องฉุกเฉิน (ภาษาเกาหลี) · ล่าม 1330"
     }
    ],
    [
     "tel:119",
     {
      "en": "119 — ambulance",
      "zh": "119 — 救护车",
      "vi": "119 — xe cấp cứu",
      "ko": "119 — 구급차",
      "th": "119 — รถพยาบาล"
     }
    ],
    [
     "tel:1330",
     {
      "en": "1330 — free interpretation",
      "zh": "1330 — 免费翻译",
      "vi": "1330 — phiên dịch miễn phí",
      "ko": "1330 — 무료 통역",
      "th": "1330 — ล่ามฟรี"
     }
    ]
   ]
  },
  {
   "id": "clinic",
   "cat": "health",
   "icon": "stethoscope",
   "pri": 84,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "hospital",
   "title": {
    "en": "Local clinic",
    "zh": "附近诊所",
    "vi": "Phòng khám gần đây",
    "ko": "동네 의원",
    "th": "คลินิกใกล้บ้าน"
   },
   "desc": {
    "en": "Walk in to a neighbourhood clinic with your passport; say your symptoms with the Korean show card or Papago. For large hospitals that treat international patients, see Medical Korea (English); the E-Gen hospital map is in Korean — call 1330 for free interpretation.",
    "zh": "带护照直接去附近诊所；用韩语卡片或 Papago 说症状。接诊外国患者的大医院请查 Medical Korea（英文）；E-Gen 医院地图只有韩语 — 免费电话翻译打 1330。",
    "vi": "Vào phòng khám gần nhà với hộ chiếu; nói triệu chứng bằng thẻ tiếng Hàn hoặc Papago. Bệnh viện lớn tiếp nhận bệnh nhân nước ngoài xem trên Medical Korea (tiếng Anh); bản đồ bệnh viện E-Gen chỉ có tiếng Hàn — gọi 1330 để có phiên dịch miễn phí.",
    "ko": "여권을 들고 동네 의원에 방문해, 한국어 카드나 Papago로 증상을 말해요. 외국인 환자를 받는 큰 병원은 Medical Korea(영문)에서 찾고, E-Gen 병원 지도는 한국어만 되니 무료 통역은 1330으로 전화하세요.",
    "th": "เดินเข้าคลินิกในละแวกพร้อมหนังสือเดินทาง; บอกอาการด้วยการ์ดภาษาเกาหลีหรือ Papago โรงพยาบาลใหญ่ที่รับผู้ป่วยต่างชาติดูที่ Medical Korea (ภาษาอังกฤษ); แผนที่โรงพยาบาล E-Gen มีเฉพาะภาษาเกาหลี — โทร 1330 เพื่อล่ามฟรี"
   },
   "wa": {
    "en": "No insurance yet? You pay the full fee — keep the receipt; 1330 interprets while you see the doctor.",
    "zh": "还没保险？先自费 — 保存收据；看诊时 1330 可以电话翻译。",
    "vi": "Chưa có bảo hiểm? Trả toàn bộ phí — giữ hóa đơn; 1330 phiên dịch khi bạn khám.",
    "ko": "보험이 없으면 전액 결제 후 영수증을 보관하고, 진료 중 1330 통역을 연결하세요.",
    "th": "ยังไม่มีประกัน? จ่ายเต็มจำนวน — เก็บใบเสร็จ; 1330 ช่วยล่ามขณะพบแพทย์"
   },
   "verify": {
    "en": "Languages and interpretation support differ by clinic; bring your ARC once you have it (checked 2026-12-25).",
    "zh": "各诊所的语言、翻译支持不同；拿到 ARC 后带上（2026-12-25）。",
    "vi": "Ngôn ngữ và hỗ trợ phiên dịch khác theo phòng khám; có ARC thì mang theo (kiểm tra 2026-12-25).",
    "ko": "진료 언어·통역 지원은 의원별로 다르고, ARC가 나오면 챙겨 가세요 (2026-12-25 확인).",
    "th": "ภาษาและการสนับสนุนล่ามต่างกันตามคลินิก; พก ARC ไปด้วยเมื่อได้แล้ว (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "hospital",
    "clinic",
    "doctor",
    "sick",
    "병원",
    "의원",
    "진료",
    "아파요",
    "医院",
    "看病",
    "诊所",
    "bệnh viện",
    "phòng khám",
    "đi khám",
    "benh vien",
    "โรงพยาบาล",
    "คลินิก",
    "หมอ",
    "ไม่สบาย",
    "พบแพทย์"
   ],
   "links": [
    [
     "https://www.medicalkorea.or.kr/en/index",
     {
      "en": "Medical Korea (English) — hospitals for international patients",
      "zh": "Medical Korea（英文）— 外国患者接诊医院指南",
      "vi": "Medical Korea (tiếng Anh) — bệnh viện cho bệnh nhân quốc tế",
      "ko": "Medical Korea (영문) — 외국인 환자 유치 병원",
      "th": "Medical Korea (ภาษาอังกฤษ) — โรงพยาบาลสำหรับผู้ป่วยต่างชาติ"
     }
    ],
    [
     "tel:1330",
     {
      "en": "1330 — free interpretation",
      "zh": "1330 — 免费翻译",
      "vi": "1330 — phiên dịch miễn phí",
      "ko": "1330 — 무료 통역",
      "th": "1330 — ล่ามฟรี"
     }
    ],
    [
     "https://www.e-gen.or.kr/egen/search_hospital.do",
     {
      "en": "E-Gen — Hospital map (Korean)",
      "zh": "E-Gen 医院地图（韩语）",
      "vi": "E-Gen — Bản đồ bệnh viện (tiếng Hàn)",
      "ko": "E-Gen 병원 찾기 지도 (한국어)",
      "th": "E-Gen — แผนที่โรงพยาบาล (ภาษาเกาหลี)"
     }
    ]
   ]
  },
  {
   "id": "pharmacy",
   "cat": "health",
   "icon": "pill",
   "pri": 85,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "pharmacy",
   "title": {
    "en": "Pharmacy",
    "zh": "药店",
    "vi": "Nhà thuốc",
    "ko": "약국",
    "th": "ร้านขายยา"
   },
   "desc": {
    "en": "Show your symptoms in Korean and the pharmacist picks a medicine; no appointment needed. The pharmacy maps are in Korean only — call 1330 for free interpretation.",
    "zh": "用韩语说明症状，药师帮你选药；不用预约。药店地图只有韩语 — 免费电话翻译打 1330。",
    "vi": "Đưa triệu chứng bằng tiếng Hàn, dược sĩ sẽ chọn thuốc; không cần hẹn. Bản đồ nhà thuốc chỉ có tiếng Hàn — gọi 1330 để có phiên dịch miễn phí.",
    "ko": "증상을 한국어로 보여 주면 약사가 약을 골라 줘요. 예약은 필요 없어요. 약국 지도는 한국어만 되니 무료 통역은 1330으로 전화하세요.",
    "th": "โชว์อาการเป็นภาษาเกาหลีแล้วเภสัชกรจะเลือกยาให้; ไม่ต้องนัดหมาย แผนที่ร้านขายยามีเฉพาะภาษาเกาหลี — โทร 1330 เพื่อล่ามฟรี"
   },
   "wa": {
    "en": "Use the symptom cards (cold, fever, stomach, allergy…) or Papago — and ask the pharmacist about interactions with medicine you already take. For a pharmacy open at night or on a holiday, use pharm114 (Korean).",
    "zh": "用症状卡（感冒、发烧、肚子痛、过敏…）或 Papago，并告诉药师你在吃的其他药。夜间或节假日找药店可用 pharm114（韩语）。",
    "vi": "Dùng thẻ triệu chứng (cảm, sốt, đau bụng, dị ứng…) hoặc Papago — hỏi dược sĩ về tương tác với thuốc bạn đang uống. Nhà thuốc mở ban đêm hoặc ngày lễ: dùng pharm114 (tiếng Hàn).",
    "ko": "증상 카드(감기·열·복통·알레르기…)나 Papago를 쓰고, 먹던 약과의 상호작용을 꼭 물어보세요. 밤이나 휴일에 여는 약국은 pharm114(한국어)에서 찾으세요.",
    "th": "ใช้การ์ดอาการ (หวัด ไข้ ปวดท้อง แพ้…) หรือ Papago — และถามเภสัชกรเรื่องยาที่คุณทานอยู่ หาร้านขายยาที่เปิดกลางคืนหรือวันหยุดได้ที่ pharm114 (ภาษาเกาหลี)"
   },
   "verify": {
    "en": "A pharmacist decides what can be sold without a prescription; pharmacies keep different hours (checked 2026-12-25).",
    "zh": "哪些药不需要处方由药师判断；药店营业时间各不相同（2026-12-25）。",
    "vi": "Dược sĩ quyết định thuốc nào bán không cần toa; giờ mở cửa khác nhau (kiểm tra 2026-12-25).",
    "ko": "처방전 없이 살 수 있는 약은 약사가 판단하고, 약국 영업시간은 곳마다 달라요 (2026-12-25 확인).",
    "th": "เภสัชกรเป็นผู้ตัดสินว่าขายได้โดยไม่ต้องมีใบสั่งแพทย์หรือไม่; ร้านขายยาแต่ละแห่งเวลาเปิดต่างกัน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "pharmacy",
    "drugstore",
    "medicine",
    "pill",
    "약국",
    "약",
    "감기약",
    "药店",
    "药",
    "药房",
    "nhà thuốc",
    "mua thuốc",
    "nha thuoc",
    "ร้านขายยา",
    "ยา",
    "ยาแก้หวัด",
    "เภสัชกร",
    "ซื้อยา"
   ],
   "links": [
    [
     "https://www.e-gen.or.kr/egen/search_pharmacy.do",
     {
      "en": "E-Gen — Pharmacy map (Korean) · 1330 interpreter",
      "zh": "E-Gen 药店地图（韩语）· 1330 翻译",
      "vi": "E-Gen — Bản đồ nhà thuốc (tiếng Hàn) · phiên dịch 1330",
      "ko": "E-Gen 약국 찾기 지도 (한국어) · 1330 통역",
      "th": "E-Gen — แผนที่ร้านขายยา (ภาษาเกาหลี) · ล่าม 1330"
     }
    ],
    [
     "https://www.pharm114.or.kr/",
     {
      "en": "Holiday & night pharmacies — pharm114 (Korean)",
      "zh": "节假日·深夜药店 — pharm114（韩语）",
      "vi": "Nhà thuốc ngày lễ & ban đêm — pharm114 (tiếng Hàn)",
      "ko": "휴일지킴이약국 — 휴일·심야 약국 (한국어)",
      "th": "ร้านขายยาวันหยุดและดึก — pharm114 (ภาษาเกาหลี)"
     }
    ],
    [
     "tel:1330",
     {
      "en": "1330 — free interpretation",
      "zh": "1330 — 免费翻译",
      "vi": "1330 — phiên dịch miễn phí",
      "ko": "1330 — 무료 통역",
      "th": "1330 — ล่ามฟรี"
     }
    ]
   ]
  },
  {
   "id": "nhis",
   "cat": "health",
   "icon": "stethoscope",
   "pri": 72,
   "p": false,
   "a": true,
   "b": false,
   "status": "needs_arc",
   "alt": "clinic",
   "title": {
    "en": "National Health Insurance (NHIS)",
    "zh": "国民健康保险 (NHIS)",
    "vi": "Bảo hiểm y tế quốc gia (NHIS)",
    "ko": "국민건강보험 (NHIS)",
    "th": "ประกันสุขภาพแห่งชาติ (NHIS)"
   },
   "desc": {
    "en": "Foreign residents are enrolled as regional members; D-2, D-4-3, E-9 and some others from registration, most others after 6 months.",
    "zh": "外国居民自动加入地区参保人；D-2、D-4-3、E-9 等从登记日起，其他多为 6 个月后。",
    "vi": "Cư dân nước ngoài được tham gia tự động; D-2, D-4-3, E-9 và một số diện từ ngày đăng ký, phần lớn sau 6 tháng.",
    "ko": "외국인 거주자는 지역가입자로 자동 가입 — D-2·D-4-3·E-9 등은 등록일부터, 대부분은 6개월 후.",
    "th": "ผู้พำนักต่างชาติสมัครเป็นสมาชิกแบบภูมิภาค; D-2, D-4-3, E-9 และบางประเภทสมัครตั้งแต่วันลงทะเบียน ส่วนใหญ่ที่เหลือหลัง 6 เดือน"
   },
   "wa": {
    "en": "Before the ARC, pay the full clinic fee and keep receipts; once enrolled, show your ARC to pay only the co-pay.",
    "zh": "拿到 ARC 前先自费并留收据；参保后出示 ARC 只付自付额。",
    "vi": "Trước khi có ARC, trả đủ phí và giữ hóa đơn; khi đã tham gia, đưa ARC để chỉ trả phần đồng chi trả.",
    "ko": "ARC 전에는 전액 결제 후 영수증 보관, 가입 후에는 ARC를 보여 주고 본인부담금만 내세요.",
    "th": "ก่อนได้ ARC จ่ายค่ารักษาเต็มจำนวนและเก็บใบเสร็จ; เมื่อสมัครแล้ว โชว์ ARC เพื่อจ่ายเฉพาะส่วนร่วมจ่าย"
   },
   "when": {
    "en": "After your ARC is registered — D-2 students are enrolled from the registration date",
    "zh": "ARC 登记后 — D-2 留学生从登记日起参保",
    "vi": "Sau khi đăng ký ARC — du học sinh D-2 tham gia từ ngày đăng ký",
    "ko": "ARC 등록 후 열려요 — D-2 유학생은 등록일부터 가입",
    "th": "หลังลงทะเบียน ARC — นักเรียน D-2 สมัครตั้งแต่วันลงทะเบียน"
   },
   "verify": {
    "en": "Average 2026 premium is about ₩158,630 a month; D-2/D-4-3 students get 50% off; English line 033-811-2000 (checked 2026-12-25).",
    "zh": "2026 年月均保费约 158,630 韩元；D-2/D-4-3 留学生减半；英语咨询 033-811-2000（2026-12-25）。",
    "vi": "Phí bình quân 2026 khoảng 158.630 ₩/tháng; sinh viên D-2/D-4-3 giảm 50%; tiếng Anh 033-811-2000 (kiểm tra 2026-12-25).",
    "ko": "2026년 월 평균보험료 약 158,630원 · D-2·D-4-3 유학생 50% 경감 · 영어 상담 033-811-2000 (2026-12-25 확인).",
    "th": "เบี้ยเฉลี่ยปี 2026 ประมาณ ₩158,630 ต่อเดือน; นักเรียน D-2/D-4-3 ลด 50%; สายภาษาอังกฤษ 033-811-2000 (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "health insurance",
    "insurance",
    "nhis",
    "건강보험",
    "국민건강보험",
    "보험",
    "医保",
    "健康保险",
    "保险",
    "bảo hiểm y tế",
    "bao hiem",
    "bhyt",
    "ประกันสุขภาพ",
    "ประกัน",
    "เบี้ยประกัน",
    "โรงพยาบาล"
   ],
   "links": [
    [
     "https://www.nhis.or.kr/english/wbheaa02900m01.do",
     {
      "en": "NHIS — Guidance for foreigners (English)",
      "zh": "NHIS — 外国人指南（英文）",
      "vi": "NHIS — Hướng dẫn cho người nước ngoài (tiếng Anh)",
      "ko": "NHIS — 외국인 안내 (영문)",
      "th": "NHIS — คู่มือสำหรับชาวต่างชาติ (ภาษาอังกฤษ)"
     }
    ]
   ]
  },
  {
   "id": "call-1330",
   "cat": "health",
   "icon": "headset",
   "pri": 76,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "1330 tourist hotline",
    "zh": "1330 旅游热线",
    "vi": "Tổng đài 1330",
    "ko": "1330 관광 통역안내",
    "th": "สายด่วนนักท่องเที่ยว 1330"
   },
   "desc": {
    "en": "Free 24-hour phone interpretation and travel help — talk to a doctor, taxi driver or police through 1330.",
    "zh": "免费 24 小时电话翻译和旅游帮助 — 通过 1330 和医生、司机、警察沟通。",
    "vi": "Phiên dịch điện thoại và hỗ trợ du lịch miễn phí 24 giờ — nói chuyện với bác sĩ, tài xế hay cảnh sát qua 1330.",
    "ko": "무료 24시간 전화 통역·관광 안내 — 1330을 통해 의사·택시기사·경찰과 대화해요.",
    "th": "ล่ามทางโทรศัพท์และช่วยเรื่องท่องเที่ยวฟรี 24 ชั่วโมง — คุยกับหมอ คนขับแท็กซี่ หรือตำรวจผ่าน 1330"
   },
   "wa": {
    "en": "Hours differ by language: Korean, English, Chinese and Japanese 24h; Russian, Vietnamese, Thai and Indonesian 08:00–19:00.",
    "zh": "各语言时间不同：韩英中日 24 小时；俄语、越南语、泰语、印尼语 08:00–19:00。",
    "vi": "Giờ khác theo ngôn ngữ: Hàn, Anh, Trung, Nhật 24h; Nga, Việt, Thái, Indonesia 08:00–19:00.",
    "ko": "언어별 시간이 달라요: 한국어·영어·중국어·일본어 24시간, 러시아어·베트남어·태국어·인도네시아어 08:00~19:00.",
    "th": "เวลาต่างกันตามภาษา: เกาหลี อังกฤษ จีน ญี่ปุ่น 24 ชม.; รัสเซีย เวียดนาม ไทย อินโดนีเซีย 08:00–19:00"
   },
   "verify": {
    "en": "From abroad dial +82-2-1330; free of charge (checked 2026-12-25).",
    "zh": "从海外拨 +82-2-1330；免费（2026-12-25 核对）。",
    "vi": "Từ nước ngoài gọi +82-2-1330; miễn phí (kiểm tra 2026-12-25).",
    "ko": "해외에서는 +82-2-1330, 무료 (2026-12-25 확인).",
    "th": "จากต่างประเทศโทร +82-2-1330; ฟรี (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "1330",
    "interpretation",
    "interpreter",
    "hotline",
    "translator",
    "통역",
    "관광안내",
    "翻译",
    "旅游热线",
    "phiên dịch",
    "tong dai 1330",
    "ล่าม",
    "แปลภาษา",
    "สายด่วน",
    "ท่องเที่ยว"
   ],
   "links": [
    [
     "tel:1330",
     "1330"
    ],
    [
     "https://english.visitkorea.or.kr",
     "VisitKorea"
    ]
   ]
  },
  {
   "id": "arc",
   "cat": "admin",
   "icon": "idCard",
   "pri": 98,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "card": "arc",
   "title": {
    "en": "Alien Registration Card (ARC)",
    "zh": "外国人登录证 (ARC)",
    "vi": "Thẻ cư trú ARC",
    "ko": "외국인등록증 (ARC)",
    "th": "บัตรต่างด้าว (ARC)"
   },
   "desc": {
    "en": "Staying over 90 days? Register at immigration within 90 days of arrival — this card unlocks banking, phone plans and most apps.",
    "zh": "停留超过 90 天？入境 90 天内到出入境登记 — 有了它才能开户、办后付费号码和多数 App。",
    "vi": "Lưu trú trên 90 ngày? Đăng ký với xuất nhập cảnh trong 90 ngày từ khi nhập cảnh — thẻ này mở khóa ngân hàng, gói điện thoại và hầu hết app.",
    "ko": "90일 초과 체류라면 입국 90일 이내 출입국 등록 — 계좌·후불 요금제·대부분의 앱이 이 카드로 열려요.",
    "th": "พำนักเกิน 90 วัน? ลงทะเบียนกับตรวจคนเข้าเมืองภายใน 90 วันหลังเข้าประเทศ — บัตรนี้ปลดล็อกธนาคาร แผนโทรศัพท์ และแอปส่วนใหญ่"
   },
   "wa": {
    "en": "Book on HiKorea first. No Korean number for the sign-up? Ask your school, employer or a friend to receive the verification SMS, or call 1345 for help before the deadline.",
    "zh": "先在 HiKorea 预约。没有韩国号码注册？请学校、雇主或朋友代收验证短信，或期限前打 1345。",
    "vi": "Đặt lịch trên HiKorea trước. Chưa có số Hàn để đăng ký? Nhờ trường, công ty hoặc bạn nhận SMS xác minh, hoặc gọi 1345 trước hạn.",
    "ko": "HiKorea에서 먼저 방문예약. 가입용 한국 번호가 없으면 학교·고용주·지인 번호로 인증하거나, 기한 전에 1345에 전화해 도움을 받으세요.",
    "th": "จองคิบบน HiKorea ก่อน ถ้าไม่มีเบอร์เกาหลีสำหรับสมัคร ให้ขอให้สถานศึกษา นายจ้าง หรือเพื่อนรับ SMS ยืนยัน หรือโทร 1345 ก่อนครบกำหนด"
   },
   "verify": {
    "en": "Bring a passport, application form, one 3.5×4.5 cm photo, ₩35,000 and proof of address; HiKorea non-member booking ended 2026-12-15, so sign up as a member (checked 2026-12-25).",
    "zh": "带护照、申请表、3.5×4.5cm 照片 1 张、35,000 韩元和住址证明；HiKorea 非会员预约已于 2026-12-15 结束，需注册会员（2026-12-25）。",
    "vi": "Mang hộ chiếu, đơn, 1 ảnh 3,5×4,5 cm, 35.000 ₩ và giấy chứng minh địa chỉ; HiKorea đã ngừng đặt lịch cho khách vãng lai từ 15/12/2026 nên cần đăng ký thành viên (kiểm tra 2026-12-25).",
    "ko": "여권·통합신청서·3.5×4.5cm 사진 1장·수수료 35,000원·체류지 입증서류. HiKorea 비회원 예약은 2026-12-15부터 종료되어 회원가입 후 예약 (2026-12-25 확인).",
    "th": "เตรียมหนังสือเดินทาง ใบคำขอ รูป 3.5×4.5 ซม. 1 รูป ₩35,000 และหลักฐานที่อยู่; การจองแบบไม่เป็นสมาชิกบน HiKorea สิ้นสุด 15 ธ.ค. 2026 จึงต้องสมัครเป็นสมาชิก (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "arc",
    "alien registration",
    "alien card",
    "resident card",
    "foreigner registration",
    "외국인등록",
    "외국인등록증",
    "登录证",
    "外国人登录",
    "居住证",
    "thẻ cư trú",
    "dang ky nguoi nuoc ngoai",
    "บัตรต่างด้าว",
    "ลงทะเบียนคนต่างด้าว",
    "บัตรพำนัก",
    "ถิ่นที่อยู่"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ],
    [
     "tel:1345",
     "1345"
    ]
   ]
  },
  {
   "id": "hikorea-booking",
   "cat": "admin",
   "icon": "calendar",
   "pri": 80,
   "p": true,
   "a": false,
   "b": false,
   "status": "needs_phone",
   "alt": "arc",
   "title": {
    "en": "HiKorea visit booking",
    "zh": "HiKorea 到访预约",
    "vi": "Đặt lịch HiKorea",
    "ko": "하이코리아 방문예약",
    "th": "จองคิวตรวจคนเข้าเมือง HiKorea"
   },
   "desc": {
    "en": "Since 15 Dec 2026 only members can book an immigration visit — sign up with your passport number after arrival, then pick an office, date and time.",
    "zh": "2026-12-15 起只有会员能预约出入境到访 — 入境后用护照号注册，然后选机关、日期和时间。",
    "vi": "Từ 15/12/2026 chỉ thành viên mới đặt lịch xuất nhập cảnh — sau khi nhập cảnh đăng ký bằng số hộ chiếu rồi chọn cơ quan, ngày, giờ.",
    "ko": "2026-12-15부터 회원만 출입국 방문예약 가능 — 입국 후 여권번호로 가입하고 관할·날짜·시간을 골라요.",
    "th": "ตั้งแต่ 15 ธ.ค. 2026 เฉพาะสมาชิกเท่านั้นที่จองคิวตรวจคนเข้าเมืองได้ — สมัครด้วยเลขหนังสือเดินทางหลังเข้าประเทศ แล้วเลือกสำนักงาน วันที่ และเวลา"
   },
   "wa": {
    "en": "No Korean number? Use your employer's, school's or a friend's number for the verification SMS, or call 1345 — booking the same day is not possible.",
    "zh": "没有韩国号码？用雇主、学校或朋友的号码收验证短信，或打 1345 — 当天不能预约当天。",
    "vi": "Không có số Hàn? Dùng số của công ty, trường hoặc bạn để nhận SMS xác minh, hoặc gọi 1345 — không đặt được cho cùng ngày.",
    "ko": "한국 번호가 없으면 고용주·학교·지인 번호로 인증하거나 1345에 전화하세요. 당일 예약은 안 돼요.",
    "th": "ไม่มีเบอร์เกาหลี? ใช้เบอร์ของนายจ้าง สถานศึกษา หรือเพื่อนรับ SMS ยืนยัน หรือโทร 1345 — จองวันเดียวกันไม่ได้"
   },
   "when": {
    "en": "When you have a phone number that receives the sign-up SMS (your own or your school's, employer's or a friend's)",
    "zh": "有一个能收注册短信的号码后（本人、学校、雇主或朋友的都行）",
    "vi": "Khi có số nhận được SMS đăng ký (của bạn hoặc của trường, công ty, bạn bè)",
    "ko": "가입 인증 문자를 받을 번호가 생기면 열려요 (본인·학교·고용주·지인 번호)",
    "th": "เมื่อมีเบอร์โทรที่รับ SMS สมัครสมาชิกได้ (ของตัวเอง หรือของสถานศึกษา นายจ้าง หรือเพื่อน)"
   },
   "verify": {
    "en": "After arrival you can join as a short-stay member with your passport; the verification number can be any contactable Korean number (1345, Dec 2026).",
    "zh": "入境后可用护照注册‘短期停留者’会员；验证号码可以是能联系上的韩国号码（1345，2026-12）。",
    "vi": "Sau khi nhập cảnh có thể đăng ký thành viên 'lưu trú ngắn' bằng hộ chiếu; số xác minh có thể là số Hàn liên hệ được (1345, 12/2026).",
    "ko": "입국 후 여권으로 단기체류자 회원가입 가능, 인증 번호는 연락 가능한 한국 번호면 됨 (1345, 2026-12 안내).",
    "th": "หลังเข้าประเทศสมัครเป็นสมาชิกประเภทพำนักระยะสั้นด้วยหนังสือเดินทางได้; เบอร์ยืนยันใช้เบอร์เกาหลีใดก็ได้ที่ติดต่อได้ (1345, ธ.ค. 2026)"
   },
   "kw": [
    "hikorea",
    "booking",
    "reservation",
    "immigration visit",
    "appointment",
    "하이코리아",
    "방문예약",
    "예약",
    "预约",
    "出入境",
    "đặt lịch",
    "hi korea",
    "dat lich",
    "จองคิว",
    "ตรวจคนเข้าเมือง",
    "นัดหมาย",
    "จอง"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ],
    [
     "tel:1345",
     "1345"
    ]
   ]
  },
  {
   "id": "address-change",
   "cat": "admin",
   "icon": "house",
   "pri": 70,
   "p": false,
   "a": true,
   "b": false,
   "status": "needs_arc",
   "title": {
    "en": "Moving-in report (address change)",
    "zh": "迁入申报（住址变更）",
    "vi": "Khai báo đổi địa chỉ",
    "ko": "전입신고 (체류지 변경)",
    "th": "แจ้งย้ายเข้า (เปลี่ยนที่อยู่)"
   },
   "desc": {
    "en": "If you move, report the new address within 15 days at the 주민센터 (neighborhood community center), immigration office or on HiKorea — free.",
    "zh": "搬家后 15 天内到居民中心、出入境或 HiKorea 申报新地址 — 免费。",
    "vi": "Nếu chuyển nhà, khai báo địa chỉ mới trong 15 ngày tại 주민센터 (trung tâm hành chính phường), cơ quan xuất nhập cảnh hoặc HiKorea — miễn phí.",
    "ko": "이사하면 15일 이내 주민센터·출입국·HiKorea에서 새 주소를 신고해요 — 무료.",
    "th": "ถ้าย้ายบ้าน ให้แจ้งที่อยู่ใหม่ภายใน 15 วันที่ 주민센터 (ที่ว่าการแขวง) สำนักงานตรวจคนเข้าเมือง หรือบน HiKorea — ฟรี"
   },
   "wa": {
    "en": "Not registered yet? Tell immigration your new address when you apply for the ARC; after moving, walk in without a booking (address changes are exempt from visit booking).",
    "zh": "还没登记？办 ARC 时把新地址告诉出入境；搬家后可直接到访，无需预约。",
    "vi": "Chưa đăng ký? Báo địa chỉ mới khi làm ARC; sau khi chuyển nhà có thể đến trực tiếp, không cần đặt lịch.",
    "ko": "아직 등록 전이면 ARC 신청 때 새 주소를 말하세요. 이사 후에는 예약 없이 방문 가능해요.",
    "th": "ยังไม่ลงทะเบียน? บอกที่อยู่ใหม่กับตรวจคนเข้าเมืองตอนยื่นขอ ARC; หลังย้าย เดินเข้าไปได้โดยไม่ต้องจอง (เปลี่ยนที่อยู่ได้รับการยกเว้นจากการจองคิว)"
   },
   "when": {
    "en": "After you have an ARC and move home — within 15 days of moving in",
    "zh": "拿到 ARC 并搬家后 — 入住 15 天内",
    "vi": "Sau khi có ARC và chuyển nhà — trong 15 ngày kể từ ngày vào ở",
    "ko": "ARC가 있고 이사하면 — 전입한 날부터 15일 이내",
    "th": "เมื่อมี ARC และย้ายบ้าน — ภายใน 15 วันหลังย้ายเข้า"
   },
   "verify": {
    "en": "Bring your ARC and proof of the new address (lease, dorm receipt); late reports can be fined (checked 2026-12-25).",
    "zh": "带 ARC 和新住址证明（租约、宿舍收据）；逾期申报可能罚款（2026-12-25）。",
    "vi": "Mang ARC và giấy chứng minh địa chỉ mới (hợp đồng thuê, biên lai ký túc xá); khai muộn có thể bị phạt (kiểm tra 2026-12-25).",
    "ko": "ARC와 새 주소 증빙(임대차계약서·기숙사비 영수증)을 챙기세요. 늦으면 과태료 대상 (2026-12-25 확인).",
    "th": "เตรียม ARC และหลักฐานที่อยู่ใหม่ (สัญญาเช่า ใบเสร็จหอพัก); แจ้งช้าอาจโดนปรับ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "address",
    "move",
    "moving",
    "moving-in report",
    "address change",
    "이사",
    "전입신고",
    "체류지 변경",
    "주소 변경",
    "搬家",
    "地址变更",
    "迁入申报",
    "chuyen nha",
    "doi dia chi",
    "khai bao dia chi",
    "ที่อยู่",
    "ย้ายบ้าน",
    "เปลี่ยนที่อยู่",
    "แจ้งย้ายเข้า"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ],
    [
     "tel:1345",
     "1345"
    ]
   ]
  },
  {
   "id": "lease",
   "cat": "admin",
   "icon": "house",
   "pri": 76,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Renting a room / officetel",
    "zh": "租房 · 单间",
    "vi": "Thuê phòng / officetel",
    "ko": "방 구하기 · 원룸 계약",
    "th": "เช่าห้อง / ออฟฟิศเทล"
   },
   "desc": {
    "en": "You can sign with a passport; agents usually ask for a deposit (보증금), monthly rent (월세) and sometimes an ARC or a Korean contact.",
    "zh": "用护照就能签约；中介通常要押金和月租，有时会要 ARC 或韩国联系人。",
    "vi": "Bạn có thể ký bằng hộ chiếu; môi giới thường hỏi tiền đặt cọc, tiền thuê tháng và đôi khi ARC hoặc người liên hệ Hàn.",
    "ko": "여권으로 계약할 수 있고, 부동산은 보증금·월세와 함께 ARC나 한국 연락처를 요구하기도 해요.",
    "th": "เซ็นด้วยหนังสือเดินทางได้; ตัวแทนมักขอเงินมัดจำ (보증금) ค่าเช่ารายเดือน (월세) และบางครั้งขอ ARC หรือคนติดต่อชาวเกาหลี"
   },
   "wa": {
    "en": "No ARC yet? Try gosiwon, share houses or dormitories that take passports; ask the Global Seoul Center for free housing counselling.",
    "zh": "还没 ARC？试试可凭护照入住的考试院、合租房或宿舍；可向 Global Seoul Center 免费咨询住房。",
    "vi": "Chưa có ARC? Thử gosiwon, nhà ở ghép hoặc ký túc xá nhận hộ chiếu; hỏi Global Seoul Center tư vấn nhà ở miễn phí.",
    "ko": "ARC가 없으면 여권으로 되는 고시원·셰어하우스·기숙사를 알아보고, Global Seoul Center 무료 주거 상담을 받아 보세요.",
    "th": "ยังไม่มี ARC? ลองโกชิวอน แชร์เฮาส์ หรือหอพักที่รับหนังสือเดินทาง; ขอคำปรึกษาเรื่องที่พักฟรีจาก Global Seoul Center"
   },
   "verify": {
    "en": "Documents differ by agent and landlord — always read the contract and never pay cash without a receipt (checked 2026-12-25).",
    "zh": "中介和房东要求不同 — 先看合同，没有收据别付现金（2026-12-25）。",
    "vi": "Giấy tờ khác theo môi giới và chủ nhà — đọc hợp đồng trước, đừng trả tiền mặt không có biên nhận (kiểm tra 2026-12-25).",
    "ko": "부동산·임대인별 요구 서류가 달라요. 계약서를 꼭 읽고 영수증 없는 현금 지급은 피하세요 (2026-12-25 확인).",
    "th": "เอกสารต่างกันตามตัวแทนและเจ้าของ — อ่านสัญญาทุกครั้งและอย่าจ่ายเงินสดโดยไม่มีใบเสร็จ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "house",
    "room",
    "rent",
    "housing",
    "apartment",
    "officetel",
    "gosiwon",
    "monthly rent",
    "집",
    "방",
    "월세",
    "전세",
    "보증금",
    "부동산",
    "임대",
    "租房",
    "房子",
    "thuê nhà",
    "phòng trọ",
    "nhà ở",
    "tiền cọc",
    "บ้าน",
    "ห้อง",
    "เช่าบ้าน",
    "ที่พัก",
    "อพาร์ตเมนต์",
    "ห้องเช่า",
    "โกชิวอน"
   ],
   "links": [
    [
     "https://global.seoul.go.kr/hmpg/finf/hous/hsng/contPageDetail.do?conts_no=A31928864816496CAA57EE52AFB31DC1&lang=en",
     {
      "en": "Seoul — Find Housing (English)",
      "zh": "首尔市 — 找房指南（英文）",
      "vi": "Seoul — Tìm nhà ở (tiếng Anh)",
      "ko": "서울시 — 집 구하기 (영문)",
      "th": "โซล — ค้นหาที่พัก (ภาษาอังกฤษ)"
     }
    ],
    [
     "https://global.seoul.go.kr/hmpg/finf/hous/cont/contPageDetail.do?conts_no=E47ADDB612974551956F131D7B041A89&lang=en",
     {
      "en": "Seoul — Rental Contract Guide (English)",
      "zh": "首尔市 — 租赁合同指南（英文）",
      "vi": "Seoul — Hướng dẫn hợp đồng thuê nhà (tiếng Anh)",
      "ko": "서울시 — 임대차 계약 안내 (영문)",
      "th": "โซล — คู่มือสัญญาเช่า (ภาษาอังกฤษ)"
     }
    ]
   ]
  },
  {
   "id": "deposit",
   "cat": "admin",
   "icon": "clipboard",
   "pri": 78,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Deposit safety check",
    "zh": "押金安全要点",
    "vi": "Cẩn trọng tiền đặt cọc",
    "ko": "보증금 주의사항",
    "th": "ตรวจความปลอดภัยเงินมัดจำ"
   },
   "desc": {
    "en": "Before you pay: check who owns the building, compare the deposit with nearby prices, get receipts for every payment and keep the contract. The property-register (Internet Registry Office) and Gov24 pages are in Korean only — ask 1345 or the Seoul Global Center for help.",
    "zh": "付款前：查房东是谁、对比周边押金价格、每笔都拿收据并保留合同。登记簿（互联网登记所）和政府24页面只有韩语 — 不懂就问 1345 或 Seoul Global Center。",
    "vi": "Trước khi trả: kiểm tra ai là chủ nhà, so tiền cọc với giá quanh khu, lấy biên nhận mọi lần trả và giữ hợp đồng. Trang sổ đăng ký (Internet Registry Office) và Gov24 chỉ có tiếng Hàn — hỏi 1345 hoặc Seoul Global Center nếu chưa rõ.",
    "ko": "돈을 내기 전에: 건물주 확인, 주변 시세와 보증금 비교, 모든 결제 영수증 받기, 계약서 보관. 등기부등본(인터넷등기소)과 정부24 페이지는 한국어만 되니, 모르겠으면 1345·Global Seoul Center에 문의하세요.",
    "th": "ก่อนจ่าย: ตรวจว่าใครเป็นเจ้าของอาคาร เทียบเงินมัดจำกับราคาใกล้เคียง เก็บใบเสร็จทุกครั้ง และเก็บสัญญาไว้ หน้าทะเบียนทรัพย์สิน (Internet Registry Office) และ Gov24 มีเฉพาะภาษาเกาหลี — ถ้าไม่แน่ใจถาม 1345 หรือ Seoul Global Center"
   },
   "wa": {
    "en": "After moving in with an ARC, go to the 주민센터 (neighborhood community center) for the address report and date-stamp so the deposit is protected — ask 1345 or the Global Seoul Center if unsure.",
    "zh": "拿到 ARC 入住后，去居民中心办住址申报和日期确认以保护押金 — 不懂就问 1345 或 Global Seoul Center。",
    "vi": "Sau khi vào ở với ARC, làm thủ tục tại 주민센터 (trung tâm hành chính phường) — khai báo địa chỉ, đóng dấu ngày — để bảo vệ tiền cọc; hỏi 1345 hoặc Global Seoul Center nếu chưa rõ.",
    "ko": "ARC가 있는 상태로 입주하면 주민센터에서 전입신고·확정일자를 챙겨 보증금을 보호하세요. 모르겠으면 1345·Global Seoul Center에 문의.",
    "th": "หลังย้ายเข้าและมี ARC ให้ไปที่ 주민센터 (ที่ว่าการแขวง) เพื่อแจ้งที่อยู่และประทับวันที่เพื่อคุ้มครองเงินมัดจำ — ถ้าไม่แน่ใจถาม 1345 หรือ Global Seoul Center"
   },
   "verify": {
    "en": "Housing fraud (deposit scams) exists — visit the home in person, check the registry and use free housing counselling (checked 2026-12-25).",
    "zh": "存在押金诈骗 — 实地看房、查登记簿，并利用免费住房咨询（2026-12-25）。",
    "vi": "Có lừa đảo tiền cọc — đến xem nhà trực tiếp, kiểm tra sổ đăng ký và dùng tư vấn nhà ở miễn phí (kiểm tra 2026-12-25).",
    "ko": "보증금 사기(깡통전세)가 있어요 — 집을 직접 보고 등기부 확인, 무료 주거 상담을 이용하세요 (2026-12-25 확인).",
    "th": "มีการฉ้อโกงที่พัก (หลอกเงินมัดจำ) — ไปดูบ้านด้วยตัวเอง ตรวจทะเบียน และใช้คำปรึกษาที่พักฟรี (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "deposit",
    "jeonse",
    "fraud",
    "contract",
    "집",
    "방",
    "보증금",
    "전세",
    "월세",
    "계약",
    "사기",
    "押金",
    "合同",
    "诈骗",
    "tiền cọc",
    "hợp đồng",
    "lừa đảo",
    "มัดจำ",
    "เช่าบ้าน",
    "สัญญา",
    "ฉ้อโกง",
    "ที่พัก"
   ],
   "links": [
    [
     "https://global.seoul.go.kr/hmpg/finf/hous/cont/contPageDetail.do?conts_no=E47ADDB612974551956F131D7B041A89&lang=en",
     {
      "en": "Seoul — Rental Contract Guide (English)",
      "zh": "首尔市 — 租赁合同指南（英文）",
      "vi": "Seoul — Hướng dẫn hợp đồng thuê nhà (tiếng Anh)",
      "ko": "서울시 — 임대차 계약 안내 (영문)",
      "th": "โซล — คู่มือสัญญาเช่า (ภาษาอังกฤษ)"
     }
    ],
    [
     "https://www.iros.go.kr/",
     {
      "en": "Internet Registry Office — property register (Korean)",
      "zh": "互联网登记所 — 登记簿誊本（韩语）",
      "vi": "Internet Registry Office — sổ đăng ký tài sản (tiếng Hàn)",
      "ko": "인터넷등기소 — 등기부등본 (한국어)",
      "th": "Internet Registry Office — ทะเบียนทรัพย์สิน (ภาษาเกาหลี)"
     }
    ],
    [
     "https://www.gov.kr",
     {
      "en": "Gov24 — move-in report & date stamp (Korean)",
      "zh": "政府24 — 迁入申报·确定日期（韩语）",
      "vi": "Gov24 — khai báo chuyển đến & đóng dấu ngày (tiếng Hàn)",
      "ko": "정부24 — 전입신고·확정일자 (한국어)",
      "th": "Gov24 — แจ้งย้ายเข้าและประทับวันที่ (ภาษาเกาหลี)"
     }
    ]
   ]
  },
  {
   "id": "garbage",
   "cat": "admin",
   "icon": "leaf",
   "pri": 68,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Waste sorting",
    "zh": "垃圾分类",
    "vi": "Phân loại rác",
    "ko": "쓰레기 분리배출",
    "th": "แยกขยะ"
   },
   "desc": {
    "en": "Use the district's pay-as-you-throw bag (종량제 봉투) for general waste; separate cans, bottles, paper and plastics by day.",
    "zh": "一般垃圾用辖区计量垃圾袋；按日分好易拉罐、玻璃瓶、纸类、塑料。",
    "vi": "Dùng túi trả phí của quận cho rác thường; tách lon, chai, giấy và nhựa theo ngày.",
    "ko": "일반 쓰레기는 구청 종량제 봉투에 담고, 캔·병·종이·플라스틱을 요일별로 분리해요.",
    "th": "ใช้ถุงขยะแบบซื้อตามปริมาณ (종량제 봉투) ของเขตสำหรับขยะทั่วไป; แยกกระป๋อง ขวด กระดาษ และพลาสติกตามวัน"
   },
   "wa": {
    "en": "Buy the bag at a convenience store; ask your landlord or 관리실 (building management office) for the pickup days and spot — rules and fines differ by district.",
    "zh": "在便利店买垃圾袋；向房东或管理处问清投放日和地点 — 规定和罚款各区不同。",
    "vi": "Mua túi ở cửa hàng tiện lợi; hỏi chủ nhà hoặc ban quản lý tòa nhà về ngày và nơi bỏ — quy định và phạt khác theo quận.",
    "ko": "편의점에서 봉투를 사고, 배출 요일·장소는 집주인·관리실에 물어보세요. 규정·과태료는 지자체별로 다릅니다.",
    "th": "ซื้อถุงที่ร้านสะดวกซื้อ; ถามเจ้าของหรือ 관리실 (สำนักงานอาคาร) เรื่องวันและจุดทิ้ง — กฎและค่าปรับต่างกันตามเขต"
   },
   "verify": {
    "en": "Recycling days, bag prices and fines differ by district and building (checked 2026-12-25).",
    "zh": "回收日、垃圾袋价格和罚款因区、楼栋而异（2026-12-25）。",
    "vi": "Ngày thu gom, giá túi và mức phạt khác theo quận và tòa nhà (kiểm tra 2026-12-25).",
    "ko": "분리배출 요일·봉투 가격·과태료는 지자체·건물별로 달라요 (2026-12-25 확인).",
    "th": "วันรีไซเคิล ราคาถุง และค่าปรับต่างกันตามเขตและอาคาร (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "trash",
    "garbage",
    "waste",
    "recycling",
    "rubbish",
    "쓰레기",
    "분리배출",
    "재활용",
    "垃圾",
    "分类",
    "回收",
    "rác",
    "phân loại rác",
    "xả rác",
    "ขยะ",
    "ทิ้งขยะ",
    "รีไซเคิล",
    "แยกขยะ"
   ]
  },
  {
   "id": "part-time",
   "cat": "work",
   "icon": "briefcase",
   "pri": 82,
   "p": false,
   "a": true,
   "b": false,
   "status": "permit",
   "alt": "time-work-permit",
   "visa": [
    "d2d4",
    "e9e7",
    "other"
   ],
   "title": {
    "en": "Part-time job",
    "zh": "兼职",
    "vi": "Việc làm thêm",
    "ko": "아르바이트 (알바)",
    "th": "งานพาร์ทไทม์"
   },
   "desc": {
    "en": "Minimum wage is ₩10,700 an hour from 1 Jan 2027; you must have the right permission before your first shift.",
    "zh": "2027 年 1 月 1 日起最低时薪 10,700 韩元；第一次上班前必须拿到许可。",
    "vi": "Từ 1/1/2027 lương tối thiểu 10.700 ₩/giờ; phải có giấy phép trước buổi làm đầu tiên.",
    "ko": "2027년 1월 1일부터 최저시급 10,700원 — 첫 출근 전에 꼭 허가를 받아야 해요.",
    "th": "ค่าแรงขั้นต่ำ ₩10,700 ต่อชั่วโมงตั้งแต่ 1 ม.ค. 2027; ต้องมีใบอนุญาตที่ถูกต้องก่อนกะแรก"
   },
   "wa": {
    "en": "D-2/D-4 students need a school confirmation and time-work permit; E-9/E-7 must ask about activity-outside-status permission; tourists cannot work.",
    "zh": "D-2/D-4 学生需学校确认书和兼职许可；E-9/E-7 要先问资格外活动许可；旅游签证不能工作。",
    "vi": "Du học sinh D-2/D-4 cần giấy xác nhận của trường và giấy phép làm thêm; E-9/E-7 phải hỏi về phép hoạt động ngoài tư cách; khách du lịch không được làm.",
    "ko": "D-2·D-4는 학교 확인서와 시간제취업 허가, E-9·E-7은 체류자격외활동 허가를 먼저 확인하고, 무비자·관광은 일할 수 없어요.",
    "th": "นักเรียน D-2/D-4 ต้องมีหนังสือยืนยันจากสถานศึกษาและใบอนุญาตทำงานชั่วโมง; E-9/E-7 ต้องถามเรื่องใบอนุญาตกิจกรรมนอกสถานะ; นักท่องเที่ยวทำงานไม่ได้"
   },
   "waVisa": {
    "en": "A visa-free or tourist stay does not allow any work — enjoy the trip; 1330 gives free travel interpretation.",
    "zh": "免签/旅游身份不能做任何工作 — 好好旅行，1330 提供免费旅游翻译。",
    "vi": "Diện miễn visa hoặc du lịch không được làm bất kỳ việc gì — cứ đi chơi; 1330 phiên dịch du lịch miễn phí.",
    "ko": "무비자·관광 체류 중에는 어떤 일도 할 수 없어요 — 여행을 즐기고, 1330 무료 관광 통역을 이용하세요.",
    "th": "วีซ่าปลอดวีซ่าหรือท่องเที่ยวทำงานไม่ได้เลย — เที่ยวให้สนุก; 1330 ให้ล่ามท่องเที่ยวฟรี"
   },
   "when": {
    "en": "After your ARC, school confirmation and immigration permission (get permission BEFORE your first shift)",
    "zh": "拿到 ARC、学校确认书和出入境许可后（上班前先拿许可）",
    "vi": "Sau khi có ARC, xác nhận của trường và giấy phép xuất nhập cảnh (xin phép TRƯỚC buổi làm đầu)",
    "ko": "ARC + 학교 확인서 + 출입국 허가 후에 열려요 (첫 출근 전에 허가부터)",
    "th": "หลังได้ ARC หนังสือยืนยันจากสถานศึกษา และใบอนุญาตจากตรวจคนเข้าเมือง (ขออนุญาตก่อนกะแรก)"
   },
   "verify": {
    "en": "2027 minimum ₩10,700/h, ₩2,236,300/month (209 h); 15 h+ a week earns weekly holiday pay; working without a permit can lead to deportation (checked 2026-12-25).",
    "zh": "2027 最低时薪 10,700 韩元、月 2,236,300 韩元（209 小时）；周 15 小时以上有周休津贴；无许可工作可能被遣返（2026-12-25）。",
    "vi": "Tối thiểu 2027: 10.700 ₩/giờ, 2.236.300 ₩/tháng (209 giờ); từ 15 giờ/tuần có phụ cấp nghỉ tuần; làm không phép có thể bị trục xuất (kiểm tra 2026-12-25).",
    "ko": "2027 최저시급 10,700원·월 2,236,300원(209시간) · 주 15시간 이상 주휴수당 · 무허가 취업은 강제퇴거 대상 (2026-12-25 확인).",
    "th": "ค่าแรงขั้นต่ำ 2027 ₩10,700/ชม. ₩2,236,300/เดือน (209 ชม.); ทำงาน 15 ชม.ขึ้นไปต่อสัปดาห์ได้เงินวันหยุด; ทำงานไม่มีใบอนุญาตอาจถูกเนรเทศ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "part-time",
    "part time",
    "parttime",
    "job",
    "work",
    "alba",
    "알바",
    "아르바이트",
    "시간제",
    "兼职",
    "打工",
    "工作",
    "làm thêm",
    "việc làm thêm",
    "พาร์ทไทม์",
    "งานพิเศษ",
    "ทำงาน",
    "อัลบา",
    "งาน"
   ],
   "links": [
    [
     "https://www.work24.go.kr/cm/main.do",
     "Work24"
    ],
    [
     "https://www.minimumwage.go.kr",
     "Minimum Wage"
    ]
   ]
  },
  {
   "id": "time-work-permit",
   "cat": "work",
   "icon": "graduation",
   "pri": 84,
   "p": false,
   "a": true,
   "b": false,
   "status": "permit",
   "alt": "activity-permit",
   "visa": [
    "d2d4"
   ],
   "title": {
    "en": "Time-work permit (D-2 / D-4)",
    "zh": "兼职许可（D-2 / D-4）",
    "vi": "Giấy phép làm thêm (D-2 / D-4)",
    "ko": "시간제취업 허가 (D-2·D-4)",
    "th": "ใบอนุญาตทำงานชั่วโมง (D-2 / D-4)"
   },
   "desc": {
    "en": "Students get permission before working: school confirmation → contract → application on HiKorea or at immigration (fee free, usually a few days).",
    "zh": "学生要先拿许可：学校确认书 → 劳动合同 → HiKorea 或出入境申请（免费，通常几天）。",
    "vi": "Sinh viên xin phép trước khi làm: xác nhận của trường → hợp đồng → nộp trên HiKorea hoặc xuất nhập cảnh (miễn phí, thường vài ngày).",
    "ko": "유학생은 근무 전 허가: 학교 확인서 → 표준근로계약서 → HiKorea·출입국 신청 (수수료 무료, 보통 며칠).",
    "th": "นักเรียนขออนุญาตก่อนทำงาน: ยืนยันจากสถานศึกษา → สัญญาจ้าง → ยื่นบน HiKorea หรือที่ตรวจคนเข้าเมือง (ไม่มีค่าธรรมเนียม ปกติไม่กี่วัน)"
   },
   "wa": {
    "en": "Degree students can apply right after arrival; D-4 language trainees and visiting students must wait 6 months; weekly hours depend on Korean level (e.g. 10 h → 25 h → 30 h).",
    "zh": "学位课程入境后即可申请；D-4 语言生和访问学生要等 6 个月；每周时数依韩语能力（如 10→25→30 小时）。",
    "vi": "Sinh viên hệ bằng được nộp ngay sau khi nhập cảnh; du học D-4 và sinh viên trao đổi phải chờ 6 tháng; số giờ/tuần tùy trình độ tiếng Hàn (vd 10 → 25 → 30 giờ).",
    "ko": "학위과정은 입국 직후 신청 가능, D-4 어학연수·방문학생은 6개월 후 — 주당 시간은 한국어 능력에 따라 달라요(예: 10→25→30시간).",
    "th": "นักศึกษาระดับปริญญายื่นได้ทันทีหลังเข้าประเทศ; นักเรียนภาษา D-4 และนักศึกษาแลกเปลี่ยนต้องรอ 6 เดือน; ชั่วโมงต่อสัปดาห์ขึ้นกับระดับภาษาเกาหลี (เช่น 10 ชม. → 25 ชม. → 30 ชม.)"
   },
   "waVisa": {
    "en": "This permit is for D-2/D-4 students — E-9/E-7 check activity-outside-status permission; tourists cannot work.",
    "zh": "这是 D-2/D-4 留学生的许可 — E-9/E-7 看资格外活动许可；旅游身份不能工作。",
    "vi": "Giấy phép này dành cho du học sinh D-2/D-4 — E-9/E-7 xem giấy phép hoạt động ngoài tư cách; khách du lịch không được làm.",
    "ko": "D-2·D-4 유학생용 제도예요 — E-9·E-7은 체류자격외활동 허가를 확인하고, 무비자·관광은 일할 수 없어요.",
    "th": "ใบอนุญาตนี้สำหรับนักเรียน D-2/D-4 — E-9/E-7 ดูใบอนุญาตกิจกรรมนอกสถานะ; นักท่องเที่ยวทำงานไม่ได้"
   },
   "when": {
    "en": "After your ARC and the school's confirmation — D-4 trainees and visiting students also need 6 months",
    "zh": "拿到 ARC 和学校确认书后 — D-4 语言生和访问学生还需满 6 个月",
    "vi": "Sau khi có ARC và xác nhận của trường — D-4 và sinh viên trao đổi còn cần 6 tháng",
    "ko": "ARC와 학교 확인서 후에 열려요 — D-4 어학연수·방문학생은 6개월 경과도 필요",
    "th": "หลังได้ ARC และหนังสือยืนยันจากสถานศึกษา — นักเรียน D-4 และแลกเปลี่ยนต้องรอ 6 เดือนด้วย"
   },
   "verify": {
    "en": "Apply before your first shift; permission is tied to the workplace, job and hours; delivery and construction are not allowed (checked 2026-12-25).",
    "zh": "第一次上班前申请；许可绑定工作地、工种、时数；送外卖和建筑工地不允许（2026-12-25）。",
    "vi": "Nộp trước buổi làm đầu; giấy phép gắn với nơi làm, công việc và số giờ; không được giao hàng và xây dựng (kiểm tra 2026-12-25).",
    "ko": "첫 출근 전 신청 · 허가는 사업장·업무·시간에 묶임 · 배달·건설업 불가 (2026-12-25 확인).",
    "th": "ยื่นก่อนกะแรก; ใบอนุญาตผูกกับสถานที่ทำงาน งาน และชั่วโมง; ส่งอาหารและก่อสร้างไม่ได้รับอนุญาต (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "work permit",
    "time-work permit",
    "part-time permit",
    "student job",
    "시간제취업",
    "시간제취업허가",
    "유학생 알바",
    "兼职许可",
    "留学生打工",
    "giay phep lam them",
    "sinh vien lam them",
    "ใบอนุญาตทำงาน",
    "ทำงานชั่วโมง",
    "นักเรียนทำงาน",
    "พาร์ทไทม์",
    "นักเรียน"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ]
   ]
  },
  {
   "id": "activity-permit",
   "cat": "work",
   "icon": "briefcase",
   "pri": 68,
   "p": false,
   "a": true,
   "b": false,
   "status": "permit",
   "visa": [
    "d2d4",
    "e9e7",
    "other"
   ],
   "title": {
    "en": "Activity outside your status",
    "zh": "资格外活动许可",
    "vi": "Hoạt động ngoài tư cách cư trú",
    "ko": "체류자격외활동 허가",
    "th": "กิจกรรมนอกสถานะ (체류자격외활동)"
   },
   "desc": {
    "en": "To do work that is not covered by your visa (side job, other part-time or a second workplace), apply for permission first.",
    "zh": "要做签证范围外的工作（副业、其他兼职或第二个工作地），先申请许可。",
    "vi": "Muốn làm việc ngoài phạm vi visa (làm thêm, làm thêm chỗ khác hay nơi làm thứ hai), hãy xin phép trước.",
    "ko": "비자 범위 밖 활동(부업·다른 알바·두 번째 사업장)은 먼저 허가를 신청해야 해요.",
    "th": "จะทำงานที่วีซ่าไม่ครอบคลุม (งานเสริม งานพาร์ทไทม์อื่น หรือที่ทำงานแห่งที่สอง) ให้ขออนุญาตก่อน"
   },
   "wa": {
    "en": "Ask 1345 whether your exact case is covered by a time-work permit instead; never start before the permission comes through.",
    "zh": "打 1345 问我这种情况是否走时间制就业许可；许可出来前不要上岗。",
    "vi": "Gọi 1345 hỏi trường hợp của bạn có thuộc giấy phép làm thêm không; chưa có phép thì đừng bắt đầu.",
    "ko": "내 경우가 시간제취업 허가 대상인지 1345에 확인하고, 허가 전에는 절대 시작하지 마세요.",
    "th": "ถาม 1345 ว่ากรณีของคุณใช้ใบอนุญาตทำงานชั่วโมงแทนได้ไหม; อย่าเริ่มงานก่อนได้รับอนุญาต"
   },
   "waVisa": {
    "en": "A visa-free or tourist stay does not allow any work — 1330 gives free travel interpretation instead.",
    "zh": "免签/旅游身份不能做任何工作 — 旅行时可用 1330 免费翻译。",
    "vi": "Diện miễn visa hoặc du lịch không được làm bất kỳ việc gì — hãy dùng 1330 phiên dịch du lịch miễn phí.",
    "ko": "무비자·관광 체류 중에는 어떤 일도 할 수 없어요 — 대신 1330 무료 관광 통역을 이용하세요.",
    "th": "วีซ่าปลอดวีซ่าหรือท่องเที่ยวทำงานไม่ได้ — ใช้ 1330 ล่ามท่องเที่ยวฟรีแทน"
   },
   "when": {
    "en": "After your ARC and before any activity outside your status",
    "zh": "拿到 ARC 后、开始资格外活动之前",
    "vi": "Sau khi có ARC và trước khi làm việc ngoài tư cách",
    "ko": "ARC를 받은 뒤 체류자격 밖 활동을 시작하기 전에",
    "th": "หลังได้ ARC และก่อนทำกิจกรรมนอกสถานะใด ๆ"
   },
   "verify": {
    "en": "Processing is usually about 14 days; permission is limited to the stated workplace and job (checked 2026-12-25).",
    "zh": "处理约 14 天；许可限于写明的工作地和工种（2026-12-25）。",
    "vi": "Xử lý khoảng 14 ngày; giấy phép giới hạn ở nơi làm và công việc ghi trên đơn (kiểm tra 2026-12-25).",
    "ko": "처리 기간 보통 14일 이내 · 허가서에 적힌 사업장·업무에만 유효 (2026-12-25 확인).",
    "th": "ปกติใช้เวลาประมาณ 14 วัน; ใบอนุญาตจำกัดเฉพาะสถานที่ทำงานและงานที่ระบุ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "activity permit",
    "work permit",
    "outside status",
    "side job",
    "체류자격외활동",
    "활동허가",
    "부업",
    "资格外活动",
    "许可",
    "giay phep hoat dong",
    "lam ngoai tu cach",
    "ใบอนุญาตทำงาน",
    "กิจกรรมนอกสถานะ",
    "งานเสริม",
    "อนุญาต"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ]
   ]
  },
  {
   "id": "minwage",
   "cat": "work",
   "icon": "coins",
   "pri": 74,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "2027 minimum wage ₩10,700",
    "zh": "2027 最低时薪 10,700 韩元",
    "vi": "Lương tối thiểu 2027: 10.700 ₩",
    "ko": "2027 최저임금 10,700원",
    "th": "ค่าแรงขั้นต่ำปี 2027 ₩10,700"
   },
   "desc": {
    "en": "From 1 Jan to 31 Dec 2027 the minimum hourly wage is ₩10,700 — ₩2,236,300 a month for 40 h a week with weekly holiday pay.",
    "zh": "2027 年 1 月 1 日至 12 月 31 日最低时薪 10,700 韩元 — 周 40 小时含周休月薪 2,236,300 韩元。",
    "vi": "Từ 1/1 đến 31/12/2027 lương tối thiểu 10.700 ₩/giờ — 2.236.300 ₩/tháng cho 40 giờ/tuần có phụ cấp nghỉ tuần.",
    "ko": "2027년 1월 1일~12월 31일 최저시급 10,700원 — 주 40시간(주휴 포함) 월 2,236,300원.",
    "th": "ตั้งแต่ 1 ม.ค. ถึง 31 ธ.ค. 2027 ค่าแรงขั้นต่ำต่อชั่วโมงคือ ₩10,700 — ₩2,236,300 ต่อเดือนสำหรับ 40 ชม./สัปดาห์ รวมเงินวันหยุดประจำสัปดาห์"
   },
   "wa": {
    "en": "Check your contract and payslip against the calculator in Tools (Part-time pay); a lower hourly rate is not allowed.",
    "zh": "用 Tools 里的‘兼职薪资’计算器核对合同和工资单；低于此数不行。",
    "vi": "Đối chiếu hợp đồng và phiếu lương với máy tính trong Tools (Lương làm thêm); trả thấp hơn là không được.",
    "ko": "Tools의 ‘알바 급여’ 계산기로 계약서·급여명세서를 대조하세요. 이보다 낮은 시급은 안 돼요.",
    "th": "ตรวจสัญญาและสลิปเงินเดือนกับเครื่องคิดในเครื่องมือ (ค่าจ้างพาร์ทไทม์); ค่าจ้างต่อชั่วโมงต่ำกว่านี้ไม่ได้"
   },
   "verify": {
    "en": "Applies to every workplace and job, foreign workers included (Ministry of Employment and Labor, fixed 5 Aug 2026).",
    "zh": "适用所有工作场所和工种，包括外国劳动者（雇佣劳动部，2026-08-05 确定）。",
    "vi": "Áp dụng cho mọi nơi làm việc và mọi ngành, kể cả lao động nước ngoài (Bộ Việc làm và Lao động, ấn định 5/8/2026).",
    "ko": "모든 사업장·업종에 적용, 외국인 근로자 포함 (고용노동부, 2026-08-05 고시).",
    "th": "ใช้กับทุกสถานที่ทำงานและทุกอาชีพ รวมคนงานต่างชาติ (กระทรวงการจ้างงานและแรงงาน กำหนด 5 ส.ค. 2026)"
   },
   "kw": [
    "minimum wage",
    "wage",
    "salary",
    "pay",
    "minwage",
    "최저임금",
    "시급",
    "월급",
    "알바비",
    "最低工资",
    "时薪",
    "工资",
    "lương tối thiểu",
    "luong",
    "tien luong",
    "ค่าแรงขั้นต่ำ",
    "ค่าจ้าง",
    "เงินเดือน",
    "รายได้",
    "ค่าแรง"
   ],
   "links": [
    [
     "https://www.minimumwage.go.kr",
     "Minimum Wage"
    ]
   ]
  },
  {
   "id": "weekly-allowance",
   "cat": "work",
   "icon": "receipt",
   "pri": 72,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Weekly holiday pay",
    "zh": "周休津贴",
    "vi": "Phụ cấp nghỉ tuần",
    "ko": "주휴수당",
    "th": "เงินวันหยุดประจำสัปดาห์"
   },
   "desc": {
    "en": "Work 15 hours or more a week on your scheduled days and you earn an extra paid holiday allowance — (weekly hours ÷ 40) × 8 × hourly wage.",
    "zh": "每周按排班工作 15 小时以上并全勤，就能多拿周休津贴 — (周工时 ÷ 40) × 8 × 时薪。",
    "vi": "Làm từ 15 giờ/tuần theo lịch và đủ ngày sẽ được phụ cấp nghỉ tuần — (giờ/tuần ÷ 40) × 8 × lương giờ.",
    "ko": "주 소정근로 15시간 이상 + 소정근로일 개근이면 주휴수당을 받아요 — (주간 근로시간 ÷ 40) × 8 × 시급.",
    "th": "ทำงานตั้งแต่ 15 ชั่วโมงต่อสัปดาห์ในวันที่กำหนดไว้ และได้เงินวันหยุดเพิ่มแบบจ่ายด้วย — (ชั่วโมงต่อสัปดาห์ ÷ 40) × 8 × ค่าจ้างต่อชั่วโมง"
   },
   "wa": {
    "en": "Under 15 hours a week there is no weekly holiday pay; calculate yours with the Part-time pay tool in Tools.",
    "zh": "周工时不足 15 小时没有周休津贴；用 Tools 里的‘兼职薪资’算你的。",
    "vi": "Dưới 15 giờ/tuần thì không có phụ cấp nghỉ tuần; tính bằng công cụ Lương làm thêm trong Tools.",
    "ko": "주 15시간 미만은 주휴수당이 없어요. Tools의 ‘알바 급여’로 계산해 보세요.",
    "th": "ต่ำกว่า 15 ชั่วโมงต่อสัปดาห์ไม่มีเงินวันหยุด; คำนวณของคุณด้วยเครื่องมือ ค่าจ้างพาร์ทไทม์ ในเครื่องมือ"
   },
   "verify": {
    "en": "Based on the Labour Standards Act; some small workplaces may have special rules — keep your schedule and payslips (checked 2026-12-25).",
    "zh": "依据劳动基准法；个别小规模工作场所可能有特别规定 — 保存排班表和工资单（2026-12-25）。",
    "vi": "Theo Luật Tiêu chuẩn lao động; vài nơi làm việc nhỏ có thể có quy định riêng — giữ lịch làm và phiếu lương (kiểm tra 2026-12-25).",
    "ko": "근로기준법 기준이며 일부 소규모 사업장은 특례가 있을 수 있어요 — 근무표·급여명세서를 보관하세요 (2026-12-25 확인).",
    "th": "ตามพระราชบัญญัติมาตรฐานแรงงาน; สถานที่ทำงานเล็กบางแห่งอาจมีกฎพิเศษ — เก็บตารางงานและสลิปเงินเดือน (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "weekly holiday",
    "weekly allowance",
    "holiday pay",
    "주휴수당",
    "주휴",
    "수당",
    "周休",
    "津贴",
    "周休津贴",
    "phụ cấp nghỉ tuần",
    "phu cap nghi tuan",
    "วันหยุดประจำสัปดาห์",
    "เงินวันหยุด",
    "ค่าจ้าง",
    "สัปดาห์"
   ],
   "links": [
    [
     "https://www.minimumwage.go.kr",
     "Minimum Wage"
    ]
   ]
  },
  {
   "id": "labor-counsel",
   "cat": "work",
   "icon": "headset",
   "pri": 76,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Foreign worker helplines",
    "zh": "外国劳动者咨询热线",
    "vi": "Đường dây hỗ trợ lao động nước ngoài",
    "ko": "외국인 근로 상담 1350 · 1577-0071",
    "th": "สายด่วนช่วยคนงานต่างชาติ"
   },
   "desc": {
    "en": "1350 (Ministry of Employment and Labor, weekdays 09:00–18:00) and 1577-0071 (Foreign Workforce Support Center, daily 09:00–18:00, 16 languages) help with pay, unfair treatment and workplace changes.",
    "zh": "1350（雇佣劳动部，工作日 09:00–18:00）和 1577-0071（外国人力咨询中心，每日 09:00–18:00，16 种语言）咨询工资、不公平待遇和换工作。",
    "vi": "1350 (Bộ Việc làm và Lao động, ngày thường 09:00–18:00) và 1577-0071 (Trung tâm hỗ trợ lao động nước ngoài, hằng ngày 09:00–18:00, 16 ngôn ngữ) tư vấn lương, đối xử bất công, đổi nơi làm.",
    "ko": "1350(고용노동부, 평일 09:00~18:00)과 1577-0071(외국인력상담센터, 매일 09:00~18:00, 16개 언어)은 임금·부당 대우·사업장 변경을 상담해요.",
    "th": "1350 (กระทรวงการจ้างงานและแรงงาน วันธรรมดา 09:00–18:00) และ 1577-0071 (ศูนย์สนับสนุนแรงงานต่างชาติ ทุกวัน 09:00–18:00 16 ภาษา) ช่วยเรื่องค่าจ้าง การปฏิบัติอย่างไม่เป็นธรรม และการเปลี่ยนที่ทำงาน"
   },
   "wa": {
    "en": "Keep your contract, payslips and work schedule; if you are owed wages, call before you leave or change jobs.",
    "zh": "保存合同、工资单和排班表；被欠薪时，离职或换工作前先打电话。",
    "vi": "Giữ hợp đồng, phiếu lương và lịch làm; nếu bị nợ lương, hãy gọi trước khi nghỉ hoặc đổi việc.",
    "ko": "계약서·급여명세서·근무표를 보관하고, 임금 체불이 있으면 그만두기 전에 먼저 전화하세요.",
    "th": "เก็บสัญญา สลิปเงินเดือน และตารางงานไว้; ถ้าค้างจ่ายค่าจ้าง ให้โทรก่อนออกจากงานหรือเปลี่ยนงาน"
   },
   "verify": {
    "en": "1350 is a paid call, weekdays 09:00–18:00 with English and Chinese support; 1577-0071 runs 365 days 09:00–18:00 (checked 2026-12-25).",
    "zh": "1350 是付费电话，工作日 09:00–18:00，有英中文；1577-0071 全年 365 天 09:00–18:00（2026-12-25）。",
    "vi": "1350 là cuộc gọi tính phí, ngày thường 09:00–18:00, có tiếng Anh/Trung; 1577-0071 hoạt động 365 ngày 09:00–18:00 (kiểm tra 2026-12-25).",
    "ko": "1350은 유료, 평일 09:00~18:00, 영어·중국어 상담 가능 · 1577-0071은 365일 09:00~18:00 (2026-12-25 확인).",
    "th": "1350 เสียค่าโทร วันธรรมดา 09:00–18:00 รองรับอังกฤษและจีน; 1577-0071 เปิด 365 วัน 09:00–18:00 (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "1350",
    "1577-0071",
    "worker",
    "labor",
    "labour",
    "wage problem",
    "helpline",
    "근로",
    "노동",
    "상담",
    "임금체불",
    "劳动者",
    "咨询",
    "热线",
    "lao động",
    "tư vấn",
    "no luong",
    "แรงงาน",
    "ค่าจ้าง",
    "ปรึกษา",
    "สายด่วน"
   ],
   "links": [
    [
     "tel:1350",
     "1350"
    ],
    [
     "tel:1577-0071",
     "1577-0071"
    ],
    [
     "https://1350.moel.go.kr/home/hp/main/main.do",
     "1350"
    ]
   ]
  },
  {
   "id": "public-wifi",
   "cat": "life",
   "icon": "wifi",
   "pri": 70,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Public Wi-Fi",
    "zh": "公共 Wi-Fi",
    "vi": "Wi-Fi công cộng",
    "ko": "공공 와이파이",
    "th": "Wi-Fi สาธารณะ"
   },
   "desc": {
    "en": "Free public Wi-Fi fills the data gap in district offices, libraries, parks, bus stops and many streets — look for Public WiFi Free or SEOUL_Secure.",
    "zh": "在区厅、图书馆、公园、公交站和很多街道有免费公共 Wi-Fi — 找 Public WiFi Free 或 SEOUL_Secure。",
    "vi": "Wi-Fi công cộng miễn phí ở trụ sở quận, thư viện, công viên, trạm xe buýt và nhiều tuyến phố — tìm Public WiFi Free hoặc SEOUL_Secure.",
    "ko": "주민센터·도서관·공원·버스정류장·많은 거리에서 무료 공공 와이파이를 써요 — Public WiFi Free 또는 SEOUL_Secure.",
    "th": "Wi-Fi สาธารณะฟรีช่วยเติมข้อมูลในสำนักงานเขต ห้องสมุด สวนสาธารณะ ป้ายรถบัส และหลายถนน — มองหา Public WiFi Free หรือ SEOUL_Secure"
   },
   "wa": {
    "en": "SEOUL_Secure login is seoul / seoul; avoid banking or payments on public Wi-Fi and use a data eSIM for maps.",
    "zh": "SEOUL_Secure 账号密码是 seoul / seoul；公共 Wi-Fi 上别网银、别付款，地图用流量 eSIM。",
    "vi": "SEOUL_Secure đăng nhập seoul / seoul; đừng ngân hàng hay thanh toán trên Wi-Fi công cộng, hãy dùng eSIM data cho bản đồ.",
    "ko": "SEOUL_Secure는 아이디·비밀번호 모두 seoul — 공공 와이파이에서 은행·결제는 피하고, 지도는 데이터 eSIM으로 쓰세요.",
    "th": "ล็อกอิน SEOUL_Secure คือ seoul / seoul; เลี่ยงการทำธุรกรรมธนาคารหรือจ่ายเงินบน Wi-Fi สาธารณะ และใช้ eSIM ข้อมูลสำหรับแผนที่"
   },
   "verify": {
    "en": "Coverage and SSIDs differ by city and district; signal is weak inside some buildings (checked 2026-12-25).",
    "zh": "覆盖和网络名因城市、区而异；部分建筑内信号弱（2026-12-25）。",
    "vi": "Độ phủ và tên mạng khác theo thành phố, quận; trong một số tòa nhà sóng yếu (kiểm tra 2026-12-25).",
    "ko": "설치 장소·네트워크 이름은 도시·구청별로 다르고, 일부 건물 안은 신호가 약해요 (2026-12-25 확인).",
    "th": "พื้นที่ครอบคลุมและชื่อเครือข่ายต่างกันตามเมืองและเขต; สัญญาณอ่อนในอาคารบางแห่ง (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "wifi",
    "wi-fi",
    "public wifi",
    "internet",
    "와이파이",
    "공공와이파이",
    "인터넷",
    "无线网络",
    "WiFi",
    "mạng wifi",
    "wifi công cộng",
    "wifi สาธารณะ",
    "อินเทอร์เน็ต",
    "เน็ตฟรี"
   ]
  },
  {
   "id": "roaming-esim",
   "cat": "life",
   "icon": "globe",
   "pri": 72,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Roaming / eSIM",
    "zh": "漫游 / eSIM",
    "vi": "Chuyển vùng / eSIM",
    "ko": "로밍 · eSIM",
    "th": "โรมมิ่ง / eSIM"
   },
   "desc": {
    "en": "Buy a data eSIM before you fly or add roaming from home — you keep your own number for SMS and can open maps the moment you land.",
    "zh": "出发前买流量 eSIM 或开通漫游 — 保留本号收短信，落地就能开地图。",
    "vi": "Mua eSIM data trước khi bay hoặc bật chuyển vùng từ nhà — giữ số riêng để nhận SMS và mở bản đồ ngay khi hạ cánh.",
    "ko": "출국 전 데이터 eSIM을 사거나 로밍을 켜 두세요 — 본국 번호로 SMS를 받고, 도착 즉시 지도를 열 수 있어요.",
    "th": "ซื้อ eSIM ข้อมูลก่อนขึ้นเครื่องหรือเพิ่มโรมมิ่งจากบ้านเกิด — เก็บเบอร์เดิมไว้รับ SMS และเปิดแผนที่ได้ทันทีที่ลงเครื่อง"
   },
   "wa": {
    "en": "A data-only eSIM cannot receive SMS — keep your home SIM active for bank and app verification codes.",
    "zh": "纯流量 eSIM 收不到短信 — 留好本卡接收银行和 App 验证码。",
    "vi": "eSIM chỉ data không nhận được SMS — giữ SIM gốc để nhận mã xác minh ngân hàng và app.",
    "ko": "데이터 전용 eSIM은 문자를 못 받아요 — 은행·앱 인증 문자용으로 본국 유심을 살려 두세요.",
    "th": "eSIM แบบข้อมูลอย่างเดียวรับ SMS ไม่ได้ — เปิด SIM บ้านเกิดไว้สำหรับรหัสยืนยันของธนาคารและแอป"
   },
   "verify": {
    "en": "eSIM support depends on your phone model and carrier; airport SIM counters also sell travel SIMs with a passport (checked 2026-12-25).",
    "zh": "eSIM 支持看手机型号和运营商；机场 SIM 柜台也可用护照买旅行卡（2026-12-25）。",
    "vi": "Hỗ trợ eSIM tùy mẫu điện thoại và nhà mạng; quầy SIM sân bay cũng bán SIM du lịch bằng hộ chiếu (kiểm tra 2026-12-25).",
    "ko": "eSIM 지원 여부는 휴대폰 기종·통신사별로 다르고, 공항 SIM 부스에서 여권으로 여행용 유심을 살 수 있어요 (2026-12-25 확인).",
    "th": "การรองรับ eSIM ขึ้นกับรุ่นโทรศัพท์และค่าย; เคาน์เตอร์ SIM ที่สนามบินก็ขาย SIM ท่องเที่ยวด้วยหนังสือเดินทาง (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "esim",
    "roaming",
    "sim",
    "data",
    "internet",
    "이심",
    "로밍",
    "유심",
    "데이터",
    "流量",
    "电话卡",
    "漫游",
    "chuyển vùng",
    "sim du lịch",
    "โรมมิ่ง",
    "ข้อมูล",
    "อินเทอร์เน็ต",
    "ซิมท่องเที่ยว"
   ],
   "links": [
    [
     "https://pf.kakao.com/_ZgTDX/chat",
     {
      "ko": "헬로유심 카톡 상담",
      "en": "HelloUSIM KakaoTalk Chat",
      "zh": "HelloUSIM KakaoTalk 咨询",
      "vi": "Chat KakaoTalk HelloUSIM",
      "th": "แชท KakaoTalk HelloUSIM"
     }
    ],
    [
     "https://hello-usim.pages.dev/",
     {
      "ko": "헬로유심 홈페이지 (10개국어·요금제)",
      "en": "HelloUSIM Website (Plans · 10 Languages)",
      "zh": "HelloUSIM 官网 (套餐 · 10种语言)",
      "vi": "Trang web HelloUSIM (Gói · 10 ngôn ngữ)",
      "th": "เว็บไซต์ HelloUSIM (แพ็กเกจ · 10 ภาษา)"
     }
    ]
   ],
   "note": {
    "ko": "HelloUSIM은 이 앱과 함께 운영하는 외국인 선불폰 안내 채널이에요. 여권만으로 선불 유심을 쓸 수 있고, 본인인증·후불 요금제는 ARC 발급 후에 가능해요.",
    "en": "HelloUSIM is a prepaid-phone help channel for foreigners run alongside this app. A prepaid SIM works with your passport alone; identity verification and postpaid plans come after you get your ARC.",
    "zh": "HelloUSIM 是与本 App 共同运营的外国人预付费手机咨询渠道。仅凭护照即可使用预付费 SIM；身份验证和后付费套餐需在领取 ARC 后办理。",
    "vi": "HelloUSIM là kênh tư vấn SIM trả trước cho người nước ngoài, cùng vận hành với ứng dụng này. SIM trả trước chỉ cần hộ chiếu; xác minh danh tính và gói trả sau cần sau khi có ARC.",
    "th": "HelloUSIM คือช่องทางให้คำปรึกษาเรื่องซิมเติมเงินสำหรับชาวต่างชาติที่ดำเนินการร่วมกับแอปนี้ ซิมเติมเงินใช้แค่หนังสือเดินทางก็ได้ ส่วนการยืนยันตัวตนและแพ็กเกจรายเดือนต้องทำหลังได้รับ ARC"
   }
  },
  {
   "id": "phone-number",
   "cat": "life",
   "icon": "phone",
   "pri": 78,
   "p": false,
   "a": false,
   "b": false,
   "status": "open",
   "title": {
    "en": "Korean phone number",
    "zh": "韩国手机号",
    "vi": "Số điện thoại Hàn Quốc",
    "ko": "한국 번호 개통",
    "th": "เบอร์โทรศัพท์เกาหลี"
   },
   "desc": {
    "en": "A passport is enough for some prepaid plans; an own-name postpaid plan and most identity checks come after your ARC.",
    "zh": "部分预付费套餐用护照就能办；本人名义的后付费套餐和多数身份验证要等 ARC。",
    "vi": "Có hộ chiếu là làm được một số gói trả trước; gói trả sau đứng tên bạn và hầu hết xác minh cần ARC.",
    "ko": "여권만으로 되는 선불 요금제도 있고, 본인 명의 후불 요금제·대부분의 본인인증은 ARC가 필요해요.",
    "th": "หนังสือเดินทางพอสำหรับแผนเติมเงินบางแบบ; แผนรายเดือนในชื่อตัวเองและการยืนยันตัวตนส่วนใหญ่ต้องรอหลัง ARC"
   },
   "wa": {
    "en": "Not ready to sign up? Keep your home SIM for SMS, use a data eSIM, and call 1330 or 1345 by phone without a Korean number.",
    "zh": "还不想办卡？留好本卡收短信、用流量 eSIM，没韩国号码也能打 1330/1345。",
    "vi": "Chưa muốn mở số? Giữ SIM gốc để nhận SMS, dùng eSIM data, và gọi 1330/1345 không cần số Hàn.",
    "ko": "아직 개통이 부담되면 본국 유심으로 문자를 받고 데이터 eSIM을 쓰세요. 1330·1345는 한국 번호 없이도 전화됩니다.",
    "th": "ยังไม่พร้อมสมัคร? เก็บ SIM บ้านเกิดไว้รับ SMS ใช้ eSIM ข้อมูล และโทร 1330 หรือ 1345 ได้โดยไม่ต้องมีเบอร์เกาหลี"
   },
   "verify": {
    "en": "Carriers and shops differ; prepaid plans registered with a passport usually cannot pass Korean identity checks (checked 2026-12-25).",
    "zh": "各运营商、门店要求不同；用护照登记的预付费号码通常无法通过韩国身份验证（2026-12-25）。",
    "vi": "Nhà mạng và cửa hàng khác nhau; số trả trước đăng ký bằng hộ chiếu thường không qua được xác minh danh tính Hàn (kiểm tra 2026-12-25).",
    "ko": "통신사·대리점별로 달라요. 여권으로 등록한 선불 번호는 한국 본인인증을 통과하지 못하는 경우가 많아요 (2026-12-25 확인).",
    "th": "ค่ายและร้านต่างกัน; แผนเติมเงินที่สมัครด้วยหนังสือเดินทางมักผ่านการยืนยันตัวตนเกาหลีไม่ได้ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "phone",
    "phone number",
    "sim",
    "korean number",
    "mobile",
    "휴대폰",
    "전화",
    "번호",
    "개통",
    "유심",
    "手机号",
    "电话",
    "号码",
    "số điện thoại",
    "dang ky sim",
    "โทรศัพท์",
    "เบอร์โทร",
    "เบอร์เกาหลี",
    "มือถือ",
    "เปิดเบอร์"
   ],
   "links": [
    [
     "https://pf.kakao.com/_ZgTDX/chat",
     {
      "ko": "헬로유심 카톡 상담",
      "en": "HelloUSIM KakaoTalk Chat",
      "zh": "HelloUSIM KakaoTalk 咨询",
      "vi": "Chat KakaoTalk HelloUSIM",
      "th": "แชท KakaoTalk HelloUSIM"
     }
    ],
    [
     "https://hello-usim.pages.dev/",
     {
      "ko": "헬로유심 홈페이지 (10개국어·요금제)",
      "en": "HelloUSIM Website (Plans · 10 Languages)",
      "zh": "HelloUSIM 官网 (套餐 · 10种语言)",
      "vi": "Trang web HelloUSIM (Gói · 10 ngôn ngữ)",
      "th": "เว็บไซต์ HelloUSIM (แพ็กเกจ · 10 ภาษา)"
     }
    ],
    [
     "tel:1345",
     "1345"
    ],
    [
     "tel:1330",
     "1330"
    ]
   ],
   "note": {
    "ko": "HelloUSIM은 이 앱과 함께 운영하는 외국인 선불폰 안내 채널이에요. 여권만으로 선불 유심을 쓸 수 있고, 본인인증·후불 요금제는 ARC 발급 후에 가능해요.",
    "en": "HelloUSIM is a prepaid-phone help channel for foreigners run alongside this app. A prepaid SIM works with your passport alone; identity verification and postpaid plans come after you get your ARC.",
    "zh": "HelloUSIM 是与本 App 共同运营的外国人预付费手机咨询渠道。仅凭护照即可使用预付费 SIM；身份验证和后付费套餐需在领取 ARC 后办理。",
    "vi": "HelloUSIM là kênh tư vấn SIM trả trước cho người nước ngoài, cùng vận hành với ứng dụng này. SIM trả trước chỉ cần hộ chiếu; xác minh danh tính và gói trả sau cần sau khi có ARC.",
    "th": "HelloUSIM คือช่องทางให้คำปรึกษาเรื่องซิมเติมเงินสำหรับชาวต่างชาติที่ดำเนินการร่วมกับแอปนี้ ซิมเติมเงินใช้แค่หนังสือเดินทางก็ได้ ส่วนการยืนยันตัวตนและแพ็กเกจรายเดือนต้องทำหลังได้รับ ARC"
   },
   "card": {
    "ko": "선불 유심으로 번호를 만들고 싶어요. 여권만 있는데 가능할까요?",
    "tr": {
     "en": "I'd like to get a prepaid SIM number. I only have my passport — is that possible?",
     "zh": "我想办一张预付费 SIM 卡号码。我只有护照，可以办吗？",
     "vi": "Tôi muốn làm số SIM trả trước. Tôi chỉ có hộ chiếu — có làm được không?",
     "ko": "선불 유심으로 번호를 만들고 싶어요. 여권만 있는데 가능할까요?",
     "th": "ขอทำเบอร์ซิมแบบเติมเงินครับ/ค่ะ มีแค่หนังสือเดินทาง ใช้ได้ไหม"
    }
   }
  },
  {
   "id": "pass-identity",
   "cat": "life",
   "icon": "lock",
   "pri": 66,
   "p": true,
   "a": true,
   "b": false,
   "status": "needs_arc_phone",
   "alt": "kride",
   "title": {
    "en": "PASS / Korean identity check",
    "zh": "PASS / 韩国身份验证",
    "vi": "PASS / xác minh danh tính Hàn",
    "ko": "PASS · 본인인증",
    "th": "PASS / การยืนยันตัวตนเกาหลี"
   },
   "desc": {
    "en": "Many Korean websites and apps verify you with a Korean phone in your name plus your ARC or resident number — a foreign passport alone usually fails.",
    "zh": "很多韩国网站和 App 要用本人名义韩国号码加 ARC 或登录证号验证 — 单靠外国护照通常不行。",
    "vi": "Nhiều website và app Hàn xác minh bằng số Hàn đứng tên bạn cộng ARC hoặc số cư trú — chỉ hộ chiếu nước ngoài thường không qua.",
    "ko": "많은 한국 사이트·앱이 본인 명의 한국 번호 + ARC(외국인등록번호)로 본인인증을 해요 — 외국 여권만으로는 보통 안 돼요.",
    "th": "เว็บและแอปเกาหลีหลายแห่งยืนยันตัวตนด้วยเบอร์เกาหลีในชื่อคุณบวก ARC หรือเลขประจำตัว — หนังสือเดินทางต่างประเทศอย่างเดียวมักไม่ผ่าน"
   },
   "wa": {
    "en": "Until then, pick apps that skip Korean verification: k.ride, Shuttle Delivery, Baemin guest order, CatchTable Global and Papago — and ask staff at a counter with your passport.",
    "zh": "在此之前用不要求韩式验证的 App：k.ride、Shuttle Delivery、Baemin 游客单、CatchTable Global、Papago — 在柜台用护照请工作人员帮忙。",
    "vi": "Trong lúc chờ, dùng app không cần xác minh Hàn: k.ride, Shuttle Delivery, Baemin dạng khách, CatchTable Global, Papago — và nhờ nhân viên quầy với hộ chiếu.",
    "ko": "그동안은 본인인증 없는 앱(k.ride·Shuttle Delivery·배달의민족 비회원·CatchTable Global·Papago)을 쓰고, 카운터에서는 여권으로 직원에게 도움을 요청하세요.",
    "th": "ระหว่างนี้เลือกแอปที่ไม่ต้องยืนยันแบบเกาหลี: k.ride, Shuttle Delivery, Baemin แบบผู้เยี่ยมชม, CatchTable Global และ Papago — และขอความช่วยเหลือที่เคาน์เตอร์ด้วยหนังสือเดินทาง"
   },
   "when": {
    "en": "When you have both an ARC and a Korean number in your name",
    "zh": "同时有 ARC 和本人名义的韩国号码后",
    "vi": "Khi có cả ARC và số Hàn đứng tên bạn",
    "ko": "ARC와 본인 명의 한국 번호가 모두 있으면 열려요",
    "th": "เมื่อมีทั้ง ARC และเบอร์เกาหลีในชื่อของคุณ"
   },
   "verify": {
    "en": "Each app and carrier supports different verification methods — try the alternative route the app offers (checked 2026-12-25).",
    "zh": "各 App、运营商支持的验证方式不同 — 先试 App 提供的替代验证（2026-12-25）。",
    "vi": "Mỗi app và nhà mạng hỗ trợ cách xác minh khác nhau — thử phương án thay thế app đưa ra (kiểm tra 2026-12-25).",
    "ko": "앱·통신사별로 지원 방식이 달라요 — 앱이 제공하는 대체 인증을 먼저 시도해 보세요 (2026-12-25 확인).",
    "th": "แต่ละแอปและค่ายรองรับวิธียืนยันต่างกัน — ลองเส้นทางทางเลือกที่แอปเสนอ (ตรวจสอบ 2026-12-25)"
   },
   "kw": [
    "pass",
    "identity",
    "verification",
    "verify",
    "auth",
    "본인인증",
    "인증",
    "실명인증",
    "身份验证",
    "认证",
    "实名",
    "xác minh",
    "danh tính",
    "ยืนยันตัวตน",
    "ตรวจสอบ",
    "ยืนยัน"
   ]
  },
  {
   "id": "re-entry-permit",
   "cat": "admin",
   "icon": "passport",
   "pri": 68,
   "p": false,
   "a": true,
   "b": false,
   "status": "needs_arc",
   "title": {
    "en": "Re-entry permit",
    "zh": "再入境许可",
    "vi": "Giấy phép nhập cảnh lại",
    "ko": "재입국허가",
    "th": "ใบอนุญาตเข้าประเทศซ้ำ"
   },
   "desc": {
    "en": "Leaving Korea and coming back? Most ARC holders don't need a permit to return within 1 year — or before the stay expiry date, whichever is sooner.",
    "zh": "要出境再回来？大多数 ARC 持有者 1 年内（或居留到期前，以较早者为准）回来不需要再入境许可。",
    "vi": "Rời Hàn Quốc rồi quay lại? Phần lớn người có ARC không cần giấy phép nếu trở về trong vòng 1 năm — hoặc trước ngày hết hạn cư trú, tùy mốc nào sớm hơn.",
    "ko": "출국했다 돌아오나요? 대부분의 ARC 소지자는 1년 안에(또는 체류 만료일 전, 더 빠른 날까지) 돌아오면 재입국허가가 필요 없어요.",
    "th": "จะออกจากเกาหลีแล้วกลับมา? ผู้ถือ ARC ส่วนใหญ่ไม่ต้องมีใบอนุญาตหากกลับภายใน 1 ปี — หรือก่อนวันหมดอายุการพำนัก แล้วแต่ว่าอันไหนถึงก่อน"
   },
   "wa": {
    "en": "Returning within 1 year (or before your stay ends)? Show your ARC and passport at the border — no permit needed. Longer trip: apply online on HiKorea first.",
    "zh": "1 年内回来（或居留到期前）？在边检出示 ARC 和护照即可，无需许可。出境更久：先在 HiKorea 网上申请。",
    "vi": "Về trong vòng 1 năm (hoặc trước khi hết hạn cư trú)? Đưa ARC và hộ chiếu tại cửa khẩu — không cần giấy phép. Đi lâu hơn: nộp trực tuyến trên HiKorea trước.",
    "ko": "1년 안에(또는 체류 만료 전) 돌아오면? 국경에서 ARC와 여권을 보여 주세요 — 허가 불필요. 더 오래 나가려면 HiKorea 온라인으로 먼저 신청하세요.",
    "th": "กลับภายใน 1 ปี (หรือก่อนการพำนักสิ้นสุด)? โชว์ ARC และหนังสือเดินทางที่ด่าน — ไม่ต้องมีใบอนุญาต ทริปยาว: ยื่นออนไลน์บน HiKorea ก่อน"
   },
   "when": {
    "en": "After your ARC — check the expiry date printed on the card before you book flights",
    "zh": "拿到 ARC 后 — 订机票前先看卡上的到期日",
    "vi": "Sau khi có ARC — xem ngày hết hạn trên thẻ trước khi đặt vé",
    "ko": "ARC를 받은 뒤 — 항공권 예매 전에 카드에 적힌 만료일 확인",
    "th": "หลังได้ ARC — ตรวจวันหมดอายุที่พิมพ์บนบัตรก่อนจองตั๋วเครื่องบิน"
   },
   "verify": {
    "en": "Single ₩30,000 · multiple ₩50,000 · 20% off online · exemption: return within 1 year for most ARC holders (F-5: 2 years), never past stay expiry. Checked 2026-12-25.",
    "zh": "单次 30,000 韩元 · 多次 50,000 韩元 · 网上 8 折 · 免许可：大多数 ARC 持有者 1 年内回来（F-5：2 年），绝不超过居留到期日。核对 2026-12-25。",
    "vi": "Một lần 30.000 ₩ · nhiều lần 50.000 ₩ · giảm 20% trực tuyến · miễn: phần lớn người có ARC về trong 1 năm (F-5: 2 năm), không quá ngày hết hạn cư trú. Kiểm tra 2026-12-25.",
    "ko": "단수 30,000원 · 복수 50,000원 · 온라인 20% 할인 · 면제: 대부분 ARC 소지자 1년 내 재입국 (F-5 2년), 체류 만료일은 넘지 못함. 2026-12-25 확인.",
    "th": "เที่ยวเดียว ₩30,000 · หลายครั้ง ₩50,000 · ออนไลน์ลด 20% · ยกเว้น: ผู้ถือ ARC ส่วนใหญ่กลับภายใน 1 ปี (F-5: 2 ปี) ห้ามเกินวันหมดอายุการพำนัก ตรวจสอบ 2026-12-25"
   },
   "kw": [
    "re-entry",
    "reentry",
    "re entry",
    "re-entry permit",
    "재입국",
    "재입국허가",
    "再入境",
    "giấy phép nhập cảnh lại",
    "nhap canh lai",
    "travel",
    "출국",
    "เข้าประเทศซ้ำ",
    "ใบอนุญาตเข้าประเทศซ้ำ",
    "เดินทาง",
    "ออกประเทศ"
   ],
   "links": [
    [
     "https://www.hikorea.go.kr/Main.pt",
     "HiKorea"
    ],
    [
     "tel:1345",
     "1345"
    ]
   ],
   "pd": "reentry"
  }
 ]
};