/* =========================================
   ANUSIYA PORTFOLIO
   JAVASCRIPT
========================================= */


/* =========================
   TYPING ANIMATION
========================= */

const typingText = document.getElementById("typingText");

const roles = [
    "Full Stack Developer",
    "AI & Data Science Student",
    "Data Analytics Enthusiast",
    "UI/UX Explorer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeEffect() {

    if (!typingText) {
        return;
    }

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;

        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

        }

    }

    const speed = deleting ? 45 : 85;

    setTimeout(typeEffect, speed);
}


typeEffect();



/* =========================
   NAVBAR MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("open");

    });

}


/* =========================
   NAVIGATION
========================= */

const allNavLinks =
    document.querySelectorAll(".nav-link");


allNavLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("open");
        }

    });

});



/* =========================
   ACTIVE NAVBAR
========================= */

const sections =
    document.querySelectorAll("section[id]");


function updateActiveNav() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    allNavLinks.forEach(link => {

        link.classList.remove("active");

        const linkTarget =
            link.getAttribute("href");

        if (
            linkTarget ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


updateActiveNav();



/* =========================
   THEME TOGGLE
========================= */

const themeBtn =
    document.getElementById("themeBtn");


const savedTheme =
    localStorage.getItem("anusiya-theme");


if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    if (themeBtn) {
        themeBtn.textContent = "☾";
    }

}


if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle(
            "light-mode"
        );


        const isLight =
            document.body.classList.contains(
                "light-mode"
            );


        localStorage.setItem(
            "anusiya-theme",
            isLight ? "light" : "dark"
        );


        themeBtn.textContent =
            isLight ? "☾" : "☀";

    });

}



/* =========================
   BACK TO TOP
========================= */

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (!backToTop) {
        return;
    }


    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const subject =
                document.getElementById("subject").value.trim();

            const message =
                document.getElementById("message").value.trim();


            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                alert(
                    "Please fill in all the fields."
                );

                return;

            }


            const mailSubject =
                encodeURIComponent(
                    subject +
                    " - Portfolio Contact"
                );


            const mailBody =
                encodeURIComponent(
                    "Name: " +
                    name +
                    "\n" +
                    "Email: " +
                    email +
                    "\n\n" +
                    message
                );


            window.location.href =
                "mailto:anusiyakarthikeyan2005@gmail.com" +
                "?subject=" +
                mailSubject +
                "&body=" +
                mailBody;

        }
    );

}



/* =========================
   KEYBOARD ESCAPE
   CLOSE MOBILE MENU
========================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            navLinks
        ) {

            navLinks.classList.remove("open");

        }

    }
);



/* =========================
   PREVENT BROKEN ANCHORS
========================= */

document
    .querySelectorAll('a[href="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {
                event.preventDefault();
            }
        );

    });



/* =========================
   CONSOLE MESSAGE
========================= */

console.log(
    "ANUSIYA Portfolio loaded successfully."
);