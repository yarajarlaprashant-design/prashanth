
document.addEventListener("DOMContentLoaded", function () {

    // ===================================
    // MOBILE NAVIGATION
    // ===================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";

            });

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }

        });
    }


    // ===================================
    // TYPING ANIMATION
    // ===================================

    const typingText = document.getElementById("typingText");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (typingText) {

        if (reduceMotion) {

            typingText.textContent = "Software Developer";

        } else {

            const words = [
                "Software Developer",
                "Web Developer",
                "Programmer",
                "Creative Thinker"
            ];

            let wordIndex = 0;
            let charIndex = 0;
            let deleting = false;

            function typeEffect() {

                const currentWord = words[wordIndex];

                typingText.textContent =
                    currentWord.substring(0, charIndex);

                if (!deleting && charIndex < currentWord.length) {

                    charIndex++;
                    setTimeout(typeEffect, 90);

                } else if (!deleting) {

                    deleting = true;
                    setTimeout(typeEffect, 1200);

                } else if (charIndex > 0) {

                    charIndex--;
                    setTimeout(typeEffect, 45);

                } else {

                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    setTimeout(typeEffect, 300);

                }
            }

            typeEffect();
        }
    }


    // ===================================
    // PARTICLE BACKGROUND
    // ===================================

    const canvas = document.getElementById("particles-bg");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let animationFrame;

            const mouse = {
                x: null,
                y: null,
                radius: 120
            };

            const particleCount =
                window.innerWidth < 600 ? 35 : 75;

            function resizeCanvas() {

                const dpr = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                canvas.style.width = window.innerWidth + "px";
                canvas.style.height = window.innerHeight + "px";

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            }

            function createParticles() {

                particles = [];

                for (let i = 0; i < particleCount; i++) {

                    particles.push({

                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,

                        vx: (Math.random() - 0.5) * 0.6,
                        vy: (Math.random() - 0.5) * 0.6,

                        size: Math.random() * 1.8 + 1

                    });

                }
            }

            function drawParticles() {

                ctx.clearRect(
                    0,
                    0,
                    window.innerWidth,
                    window.innerHeight
                );

                particles.forEach(function (particle, index) {

                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (
                        particle.x < 0 ||
                        particle.x > window.innerWidth
                    ) {
                        particle.vx *= -1;
                    }

                    if (
                        particle.y < 0 ||
                        particle.y > window.innerHeight
                    ) {
                        particle.vy *= -1;
                    }

                    // Mouse interaction

                    if (mouse.x !== null && mouse.y !== null) {

                        const dx = particle.x - mouse.x;
                        const dy = particle.y - mouse.y;

                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < mouse.radius && distance > 0) {

                            const force =
                                (mouse.radius - distance) / mouse.radius;

                            particle.x += (dx / distance) * force * 2;
                            particle.y += (dy / distance) * force * 2;

                        }
                    }

                    // Draw particle

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = "#48a9ff";
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = "#48a9ff";
                    ctx.fill();

                    ctx.shadowBlur = 0;

                    // Connect nearby particles

                    for (
                        let j = index + 1;
                        j < particles.length;
                        j++
                    ) {

                        const other = particles[j];

                        const dx = particle.x - other.x;
                        const dy = particle.y - other.y;

                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < 115) {

                            ctx.beginPath();

                            ctx.moveTo(particle.x, particle.y);
                            ctx.lineTo(other.x, other.y);

                            ctx.strokeStyle =
                                `rgba(72,169,255,${0.15 * (1 - distance / 115)})`;

                            ctx.lineWidth = 0.7;
                            ctx.stroke();

                        }
                    }

                });

                animationFrame = requestAnimationFrame(drawParticles);

            }

            resizeCanvas();
            createParticles();

            if (!reduceMotion) {
                drawParticles();
            } else {
                drawParticles();
                cancelAnimationFrame(animationFrame);
            }

            window.addEventListener("resize", function () {
                resizeCanvas();
                createParticles();
            });

            window.addEventListener("mousemove", function (event) {
                mouse.x = event.clientX;
                mouse.y = event.clientY;
            });

            window.addEventListener("mouseleave", function () {
                mouse.x = null;
                mouse.y = null;
            });

        }
    }


    // ===================================
    // SCROLL REVEAL
    // ===================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }


    // ===================================
    // ACTIVE NAVIGATION
    // ===================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navigationLinks.forEach(function (link) {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === "#" + currentId
                            );

                        });

                    }

                });

            },

            {
                rootMargin: "-35% 0px -55% 0px"
            }

        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }


    // ===================================
    // BACK TO TOP
    // ===================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 350
            );

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

    }


    // ===================================
    // CONTACT FORM
    // ===================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && formStatus) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;
            }

            formStatus.textContent =
                "Thank you, " + name + "! Your message is validated.";

            contactForm.reset();

        });

    }


    // ===================================
    // FOOTER COPYRIGHT YEAR
    // ===================================

    const copyright = document.getElementById("copyright");

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " Yarajarla Naga Prashanth Kumar. All rights reserved.";

    }

});
