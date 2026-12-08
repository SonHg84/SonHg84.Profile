const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const mobileLayout = window.matchMedia("(max-width: 640px)");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobileLayout.matches && !open;
}

function syncMenuLayout() {
  menuToggle.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileLayout.matches) setMenuOpen(false);
  });
});

mobileLayout.addEventListener("change", syncMenuLayout);
syncMenuLayout();

const contribution = document.querySelector("#vietfresh-details");

document.querySelector("[data-open-details]").addEventListener("click", () => {
  contribution.open = true;
});

const imageDialog = document.querySelector("#image-dialog");
const previewImage = document.querySelector("#preview-image");
const imageTitle = document.querySelector("#image-title");

if (typeof imageDialog.showModal === "function") {
  document.querySelectorAll("[data-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const thumbnail = link.querySelector("img");
      imageTitle.textContent = thumbnail.alt;
      previewImage.src = link.href;
      previewImage.alt = thumbnail.alt;
      imageDialog.showModal();
    });
  });

  imageDialog.addEventListener("click", (event) => {
    if (event.target === imageDialog) imageDialog.close();
  });
}

const emailAddress = document.querySelector("#email-address");
const copyEmail = document.querySelector("#copy-email");
const feedback = document.querySelector("#copy-feedback");

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener("click", async () => {
    feedback.textContent = "";

    try {
      await navigator.clipboard.writeText(emailAddress.textContent.trim());
      feedback.textContent = "Đã sao chép email.";
    } catch {
      feedback.textContent = "Bạn có thể sao chép địa chỉ email ở bên cạnh.";
    }
  });
}

