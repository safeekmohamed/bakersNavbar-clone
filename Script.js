const heroText = document.querySelector(".hero h1");
const navbar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const menuItems = document.querySelectorAll(".menu-left p");
const menuImage = document.getElementById("menuImage");

let lastScroll = 0;
let menuOpen = false;

/*MENU OPEN / CLOSE */
menuBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    menuOpen = !menuOpen;

    navbar.classList.toggle("open", menuOpen);

    if (menuOpen) {

        if (navbar.classList.contains("active")) {
            navbar.classList.remove("white");
        } else {
            navbar.classList.add("white");
        }

    } else {

        navbar.classList.remove("white");

    }

});
/*  CLOSE MENU WHEN MOUSE LEAVES*/

navbar.addEventListener("mouseleave", () => {

    if (!menuOpen) return;

    menuOpen = false;

    navbar.classList.remove("open");
    navbar.classList.remove("white");

});


/* 
   SCROLL
 */

window.addEventListener("scroll", () => {

    /* Hero Text */

    const start = 450;
    const stop = 190;

    let y = start - window.scrollY;

    if (y < stop) {
        y = stop;
    }

    heroText.style.position = "fixed";
    heroText.style.left = "50%";
    heroText.style.top = y + "px";
    heroText.style.transform = "translateX(-50%)";


    /* Navbar */

    const current = window.scrollY;

    if (!menuOpen) {

        if (current <= 5) {

            navbar.classList.remove("active");

        } else if (current > lastScroll) {

            // Scroll Down
            navbar.classList.add("active");

        } else {

            // Scroll Up
            navbar.classList.remove("active");

        }

    }

    lastScroll = current;

});


/* 
   IMAGE CHANGE
 */
menuItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        menuItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        menuImage.style.opacity = "0";

        setTimeout(() => {

            menuImage.src = item.dataset.img;
            menuImage.style.opacity = "1";

        }, 180);

    });

});