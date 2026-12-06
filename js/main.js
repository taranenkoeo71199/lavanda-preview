const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Открыть меню");
    });
  });
}

const mobileBookingBar = document.querySelector('.mobile-booking-bar');
if (mobileBookingBar && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.hero');
  if (hero) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      mobileBookingBar.hidden = entry.boundingClientRect.bottom > 0;
    });
    heroObserver.observe(hero);
  }
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    const category = button.dataset.filter;
    document.querySelectorAll(".work-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category && card.dataset.media !== category;
      if (card.hidden) card.querySelector("video")?.pause();
    });
  });
});

const workVideos = document.querySelectorAll('.work-card video');
workVideos.forEach((video) => {
  video.addEventListener('play', () => {
    workVideos.forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
  });
});

const workDialog = document.querySelector('.work-dialog');
if (workDialog) {
  let opener;
  const dialogImage = workDialog.querySelector('img');
  const dialogCaption = workDialog.querySelector('.preview-caption');
  document.querySelectorAll('.work-preview').forEach((button) => {
    button.addEventListener('click', () => {
      opener = button;
      const image = button.querySelector('img');
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.alt = image.alt;
      dialogCaption.textContent = image.alt;
      workDialog.showModal();
    });
  });
  workDialog.querySelector('.close-preview').addEventListener('click', () => workDialog.close());
  workDialog.addEventListener('close', () => opener?.focus());
}
