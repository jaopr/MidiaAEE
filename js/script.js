const carousel = document.getElementById("carousel");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

let offset = 0;
const step = 260;

btnNext.addEventListener("click", () => {
    const maxScroll = carousel.scrollWidth - carousel.parentElement.clientWidth;
    offset += step;
    if (offset > maxScroll) offset = maxScroll;
    carousel.style.transform = `translateX(${-offset}px)`;
});

btnPrev.addEventListener("click", () => {
    offset -= step;
    if (offset < 0) offset = 0;
    carousel.style.transform = `translateX(${-offset}px)`;
});
