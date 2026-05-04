document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".carousel-slide");
    const indicators = document.querySelectorAll(".carousel-indicator");

    let currentIndex = 0;
    let intervalTime = 4000;
    let autoPlay;

    function goToSlide(index) {
        const oldSlide = slides[currentIndex];
        const newSlide = slides[index];

        oldSlide.classList.add("fade-out");

        indicators[currentIndex].classList.remove("current-slide");
        indicators[index].classList.add("current-slide");

        currentIndex = index;

        newSlide.classList.add("current-slide");

        setTimeout(() => {
            oldSlide.classList.remove("current-slide", "fade-out");
        }, 1000);
    }

    function nextSlide() {
        let next = (currentIndex + 1) % slides.length;
        goToSlide(next);
    }

    function startAutoPlay() {
        autoPlay = setInterval(nextSlide, intervalTime);
    }

    function restartAutoPlay() {
        clearInterval(autoPlay);
        startAutoPlay();
    }

    document.querySelector(".next").addEventListener("click", () => {
        nextSlide();
        restartAutoPlay();
    });

    document.querySelector(".prev").addEventListener("click", () => {
        let prev = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(prev);
        restartAutoPlay();
    });

    indicators.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            goToSlide(i);
            restartAutoPlay();
        });
    });

    startAutoPlay();
});
const xValues = [2020,2021,2022,2023,2024,2025];
const yValues = [10,50,100,200,400,500];

const ctx = document.getElementById('myChart');

new Chart(ctx, {
  type: "line",
  data: {
    labels: xValues,
    datasets: [{
      fill: false,
      lineTension: 0,
      backgroundColor: "rgba(255, 255, 255, 0.88)",
      borderColor: "rgba(9, 199, 233, 0.88)",
      data: yValues
    }]
  },
  options: {
    plugins: {
      legend: {display:false},
      title: {
        color: "rgba(0, 0, 0, 0.88)",
        display: true,
        text: "Customer vs. Year",
        font: {size:16}
      }
    }
  }
});
