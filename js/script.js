// 1. 스크롤하면 상단 메뉴에 그림자
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// 2. 화면에 들어온 요소를 서서히 나타내기
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// 3. 지금 보고 있는 구역의 메뉴 링크 강조
const navLinks = document.querySelectorAll("nav a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((sec) => sectionObserver.observe(sec));

// 4. 영업시간 기준으로 지금 영업 중인지 표시 (평일 08–21시, 주말 10–22시)
function updateOpenStatus() {
  const now = new Date();
  const day = now.getDay(); // 0=일, 6=토
  const hour = now.getHours() + now.getMinutes() / 60;
  const weekend = day === 0 || day === 6;
  const [open, close] = weekend ? [10, 22] : [8, 21];
  const isOpen = hour >= open && hour < close;

  const el = document.getElementById("open-status");
  el.textContent = isOpen ? "● 지금 영업 중" : "● 지금은 영업 준비 중";
  el.className = "status " + (isOpen ? "open" : "closed");
}
updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);

// 5. 푸터 연도 자동 표시
document.getElementById("year").textContent = new Date().getFullYear();
