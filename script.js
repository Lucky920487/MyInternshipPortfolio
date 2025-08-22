// Portfolio filtering logic
const filterBtns = document.querySelectorAll('.filter-btn');
const videoCards = document.querySelectorAll('.video-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    videoCards.forEach(card => {
      if(filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Optional: Pause other videos when one plays
const videos = document.querySelectorAll('.video-wrapper video');
videos.forEach(video => {
  video.addEventListener('play', () => {
    videos.forEach(v => {
      if(v !== video) v.pause();
    });
  });
});
