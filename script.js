let index = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === n);
  });
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}


const qtyBtns = document.querySelectorAll('.qty-btn');

qtyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        let qtySpan = btn.parentElement.querySelector('.qty');
        let qty = parseInt(qtySpan.innerText);

        if (btn.innerText === "+") qty++;
        if (btn.innerText === "-" && qty > 1) qty--;

        qtySpan.innerText = qty;
    });
});
// ===============================
// JELWO PRODUCT GRID — FULL JS
// ===============================

// ---------------------------------
// 1. COUNTDOWN TIMER FOR EACH CARD
// ---------------------------------

// Collect all timers
const timers = document.querySelectorAll(".timer");

// Create a long future time (JELWO uses big demo timers)
function getFutureDate() {
    const now = new Date();
    return new Date(now.getTime() + 1749 * 24 * 60 * 60 * 1000); 
}

// Store future timestamps
let timerTargets = [];
timers.forEach(() => timerTargets.push(getFutureDate()));

function updateAllTimers() {
    const now = new Date().getTime();

    timers.forEach((timer, index) => {
        let end = timerTargets[index].getTime();
        let remaining = end - now;

        // Reset when finished (same behavior as original demo)
        if (remaining <= 0) {
            timerTargets[index] = getFutureDate();
            remaining = timerTargets[index].getTime() - now;
        }

        const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((remaining / (1000 * 60)) % 60);
        const secs = Math.floor((remaining / 1000) % 60);

        const t = timer.querySelectorAll("div");

        t[0].querySelector("strong").textContent = days;
        t[1].querySelector("strong").textContent = hours.toString().padStart(2, '0');
        t[2].querySelector("strong").textContent = mins.toString().padStart(2, '0');
        t[3].querySelector("strong").textContent = secs.toString().padStart(2, '0');
    });
}

// Update every second
setInterval(updateAllTimers, 1000);
updateAllTimers();


// ---------------------------------
// 2. QUANTITY SELECTOR (+ / -)
// ---------------------------------

document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const qtyBox = btn.parentElement.querySelector(".qty");
        let current = parseInt(qtyBox.textContent);

        if (btn.textContent === "+") {
            current++;
        } else if (btn.textContent === "−" && current > 1) {
            current--;
        }

        qtyBox.textContent = current;
    });
});

// ---------------------------------
// (OPTIONAL) 3. ADD TO CART LOGIC 
// ---------------------------------
// (Only activate if you want to show a popup or cart counter)

document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("Product added to cart (demo behavior like JELWO)");
    });
});


   document.addEventListener('DOMContentLoaded', (event) => {
    var swiper = new Swiper('#testi-template--18033474699401__testimonial', {
      slidesPerView: 1,
      spaceBetween: 30,autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      navigation: {
        nextEl: '.arrow-next-template--18033474699401__testimonial',
        prevEl: '.arrow-prev-template--18033474699401__testimonial',
      },
      speed: 1000,
      breakpoints: {
        0: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 12
        },
        320: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 12
        },
        360: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 12
        },
        540: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 12
        },
        640: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 12
        },
        768: {
          slidesPerView: 1,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 2,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 30,
        },
        1199: {
          slidesPerView: 2,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 30,
        },
        1499: {
          slidesPerView: 2,
          grid: {
            rows: 1,
            fill: 'row' | 'column',
          },
          spaceBetween: 30,
        }
      }
    });
  });
