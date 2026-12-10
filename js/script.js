// MARINE ROAD GARAGE — ヘッダーの背景切替
// スクロールしたら固定ヘッダーに背景色を付けて読みやすくする
const header = document.getElementById('siteHeader');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
