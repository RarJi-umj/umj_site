const slides = [
  {
    image: "images/top_5th.jpg",
    title: "UMJapan 5th Aniversary",
    date: "開催期間：2026年2月28日（土）〜2027年2月20日（火）",
    desc: "知らないジブンが、飛び出す。",
    link: "event.html"
  },
  {
    image: "images/top_nlt.jpg",
    title: "NOLIMIT! タイム",
    date: "開催期間：未定",
    desc: "無制限の時間で、自分を発見しよう。",
    link: "event2.html"
  },
  {
    image: "images/top_bttf_grt.jpg",
    title: "ドク・グリーティング",
    date: "開催期間：未定",
    desc: "ドクのグリーティングイベント。",
    link: "event3.html"
  }
];

let autoSlideTimer = null;

function startAutoSlide() {
  autoSlideTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide();
  }, 7000); // 7秒
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}
//ボタン操作時にリセット（差し替え）
document.getElementById("nextBtn").onclick = () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
  resetAutoSlide();
};

document.getElementById("prevBtn").onclick = () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide();
  resetAutoSlide();
};
//スワイプ操作時もリセット（差し替え）
function handleSwipe() {
  if (startX - endX > 50) {
    currentIndex = (currentIndex + 1) % slides.length;
  } else if (endX - startX > 50) {
    currentIndex =
      (currentIndex - 1 + slides.length) % slides.length;
  }
  updateSlide();
  resetAutoSlide();
}

startAutoSlide();

track.addEventListener("touchstart", () => {
  clearInterval(autoSlideTimer);
});

track.addEventListener("touchend", () => {
  startAutoSlide();
});


let currentIndex = 0;

const track = document.getElementById("sliderTrack");
const cardTitle = document.getElementById("cardTitle");
const cardDate = document.getElementById("cardDate");
const cardDesc = document.getElementById("cardDesc");
const detailLink = document.getElementById("detailLink");

/* 初期画像を生成 */
slides.forEach(slide => {
  const img = document.createElement("img");
  img.src = slide.image;
  img.className = "slide";
  track.appendChild(img);
});

function updateSlide() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  const s = slides[currentIndex];
  cardTitle.textContent = s.title;
  cardDate.textContent = s.date;
  cardDesc.textContent = s.desc;
  detailLink.href = s.link;
}

/* ボタン操作 */
document.getElementById("nextBtn").onclick = () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
};

document.getElementById("prevBtn").onclick = () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide();
};

/* ===== スワイプ操作 ===== */
let startX = 0;
let endX = 0;

track.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend", e => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

function handleSwipe() {
  if (startX - endX > 50) {
    currentIndex = (currentIndex + 1) % slides.length;
  } else if (endX - startX > 50) {
    currentIndex =
      (currentIndex - 1 + slides.length) % slides.length;
  }
  updateSlide();
}

/* 初期表示 */
updateSlide();
