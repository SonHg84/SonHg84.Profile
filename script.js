// Ngôn ngữ: giữ nội dung tiếng Việt trong HTML, đổi sang bản tiếng Anh khi chọn EN.
const translatedElements = [...document.querySelectorAll("[data-en]")];
translatedElements.forEach((element) => { element.dataset.vi = element.textContent; });
let language = "en";

// Dữ liệu 5 kỳ chuyên ngành, theo bảng môn học đã cung cấp.
const stages = [
  {
    "vi": [
      "Kỳ 1 · Spring 2025",
      "PRF192: Cơ sở lập trình",
      "CSI106 / CEA201: Nền tảng máy tính",
      "MAE101 / SSL101c: Toán, kỹ năng học"
    ],
    "en": [
      "Semester 1 · Spring 2025",
      "PRF192: Programming Fundamentals",
      "CSI106 / CEA201: Computer foundations",
      "MAE101 / SSL101c: Maths, study skills"
    ]
  },
  {
    "vi": [
      "Kỳ 2 · Summer 2025",
      "PRO192: Lập trình hướng đối tượng",
      "WED201c: Thiết kế Web",
      "NWC204 / OSG202: Mạng, hệ điều hành"
    ],
    "en": [
      "Semester 2 · Summer 2025",
      "PRO192: Object-Oriented Programming",
      "WED201c: Web Design",
      "NWC204 / OSG202: Networks, OS"
    ]
  },
  {
    "vi": [
      "Kỳ 3 · Fall 2025",
      "CSD201: Cấu trúc dữ liệu, giải thuật",
      "DBI202: Nhập môn cơ sở dữ liệu",
      "LAB211: Thực hành OOP với Java"
    ],
    "en": [
      "Semester 3 · Fall 2025",
      "CSD201: Data Structures, Algorithms",
      "DBI202: Introduction to Databases",
      "LAB211: OOP with Java Lab"
    ]
  },
  {
    "vi": [
      "Kỳ 4 · Spring 2026",
      "PRJ301: Phát triển ứng dụng Java Web",
      "SWE202c: Kỹ thuật phần mềm",
      "SSG104: Giao tiếp, làm việc nhóm"
    ],
    "en": [
      "Semester 4 · Spring 2026",
      "PRJ301: Java Web Development",
      "SWE202c: Software Engineering",
      "SSG104: Communication, teamwork"
    ]
  },
  {
    "vi": [
      "SWP391 · Dự án phát triển phần mềm (VietFreshHub)",
      "SWR302 · Phân tích yêu cầu phần mềm",
      "SWT301 · Kiểm thử phần mềm",
      "FER202 · Phát triển frontend với React"
    ],
    "en": [
      "SWP391 · Software Development Project (VietFreshHub)",
      "SWR302 · Software Requirements",
      "SWT301 · Software Testing",
      "FER202 · Front-End Development with React"
    ]
  }
];
const milestones = [...document.querySelectorAll(".milestone")];
const terminalOutput = document.querySelector("#terminal-output");
let currentStage = 0;
let storyTimer = null;

function activateStage(index) {
  currentStage = index;
  milestones.forEach((milestone, position) => {
    milestone.classList.toggle("active", position === index);
    milestone.querySelector("button").setAttribute("aria-pressed", String(position === index));
  });
  const stage = stages[index];
  const lines = stage[language].map((text) => {
    const line = document.createElement("p");
    line.className = "terminal-line";
    line.textContent = text;
    return line;
  });
  terminalOutput.replaceChildren(...lines);
  document.querySelector("#stage-counter").textContent = `${String(index + 1).padStart(2, "0")} / ${String(stages.length).padStart(2, "0")}`;
}

function stopStory() {
  clearTimeout(storyTimer);
  storyTimer = null;
  terminalOutput.setAttribute("aria-live", "polite");
}

milestones.forEach((milestone, index) => {
  const button = milestone.querySelector("button");
  button.addEventListener("click", () => { stopStory(); activateStage(index); });
  button.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % milestones.length;
    if (event.key === "ArrowLeft") nextIndex = (index + milestones.length - 1) % milestones.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = milestones.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    stopStory();
    activateStage(nextIndex);
    milestones[nextIndex].querySelector("button").focus();
  });
});

function advanceStory() {
  activateStage(currentStage + 1);
  if (currentStage < stages.length - 1) {
    storyTimer = setTimeout(advanceStory, 3500);
  } else {
    stopStory();
  }
}

if (!document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  terminalOutput.setAttribute("aria-live", "off");
  storyTimer = setTimeout(advanceStory, 2000);
}
document.addEventListener("visibilitychange", () => { if (document.hidden) stopStory(); });

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  translatedElements.forEach((element) => { element.textContent = element.dataset[language]; });
  document.querySelectorAll("[data-language]").forEach((element) => { element.classList.toggle("selected", element.dataset.language === language); });
  document.querySelector("#language-switch").setAttribute("aria-label", language === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt");
  document.querySelector("#copy-feedback").textContent = "";
  document.title = language === "vi" ? "Hoàng Văn Sơn | Portfolio" : "Hoang Van Son | Portfolio";
  activateStage(currentStage);
}
document.querySelector("#language-switch").addEventListener("click", () => { setLanguage(language === "vi" ? "en" : "vi"); });
setLanguage(language);

// Mở phần đóng góp và ảnh dự án ngay trên trang.
const contribution = document.querySelector("#vietfresh-details");
document.querySelector("[data-open-details]").addEventListener("click", () => { contribution.open = true; });
const imageDialog = document.querySelector("#image-dialog");
const previewImage = document.querySelector("#preview-image");
const imageTitle = document.querySelector("#image-title");
const imageTitles = { "vietfreshhub.jpg": "VietFreshHub / Home", "ve-binh-so.jpg": "Ve Binh So / Home", "dien-lanh-bach-khoa.jpg": "Bach Khoa K3 / Home" };
if (typeof imageDialog.showModal === "function") {
  document.querySelectorAll("[data-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumbnail = link.querySelector("img");
      imageTitle.textContent = language === "vi" ? thumbnail.alt : imageTitles[link.getAttribute("href").split("/").pop()];
      previewImage.src = link.href;
      previewImage.alt = imageTitle.textContent;
      imageDialog.showModal();
      document.body.style.overflow = "hidden";
    });
  });
  imageDialog.addEventListener("click", (event) => { if (event.target === imageDialog) imageDialog.close(); });
  imageDialog.addEventListener("close", () => { document.body.style.overflow = ""; });
}

// Sao chép địa chỉ email, kèm thông báo kết quả.
const copyEmail = document.querySelector("#copy-email");
const feedback = document.querySelector("#copy-feedback");
if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("sonhv2k5@gmail.com");
      feedback.textContent = language === "vi" ? "Đã sao chép email." : "Email copied.";
    } catch {
      feedback.textContent = language === "vi" ? "Bạn có thể sao chép email ở bên cạnh." : "Please copy the email address beside this button.";
    }
  });
}

// Đánh dấu mục đang xem trong thanh điều hướng.
const navLinks = [...document.querySelectorAll(".site-nav a")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => { link.classList.toggle("active", link.hash === `#${entry.target.id}`); });
    });
  }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
  navLinks.forEach((link) => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
}
