
document.addEventListener("DOMContentLoaded", () => {

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // Typing animation
    const typingText = document.getElementById("typingText");

    if (typingText) {
        const roles = [
            "IT Student",
            "Software Developer",
            "Web Developer",
            "Full Stack Developer"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeRole() {
            const currentRole = roles[roleIndex];

            characterIndex += deleting ? -1 : 1;
            typingText.textContent =
                currentRole.substring(0, characterIndex);

            let speed = deleting ? 45 : 90;

            if (!deleting && characterIndex === currentRole.length) {
                deleting = true;
                speed = 1300;
            } else if (deleting && characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 300;
            }

            setTimeout(typeRole, speed);
        }

        typeRole();
    }

    // Reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("active"));
    }

    // Back to top
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle("visible", window.scrollY > 400);
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Footer year
    const copyright = document.getElementById("copyright");

    if (copyright) {
        copyright.textContent = new Date().getFullYear();
    }

    // Contact form
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const submitButton = document.getElementById("submitButton");

    if (contactForm) {
        contactForm.addEventListener("submit", async event => {
            event.preventDefault();

            const formData = {
                name: document.getElementById("name").value.trim(),
                email: document.getElementById("email").value.trim(),
                message: document.getElementById("message").value.trim()
            };

            if (!formData.name || !formData.email || !formData.message) {
                formStatus.textContent = "Please complete all fields.";
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
            formStatus.textContent = "";

            try {
                const response = await fetch(
                    "http://localhost:5000/api/contact",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(formData)
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message);
                }

                formStatus.textContent = result.message;
                contactForm.reset();

            } catch (error) {
                console.error(error);
                formStatus.textContent =
                    "Backend connection failed. Start your backend server.";
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message";
            }
        });
    }

    // Particle background
    const canvas = document.getElementById("particles-bg");

    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particles = [];

        function createParticles() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const count = Math.min(
                65,
                Math.floor((canvas.width * canvas.height) / 16000)
            );

            particles = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                dx: (Math.random() - 0.5) * 0.35,
                dy: (Math.random() - 0.5) * 0.35
            }));
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                particle.x += particle.dx;
                particle.y += particle.dy;

                if (particle.x < 0 || particle.x > canvas.width) {
                    particle.dx *= -1;
                }

                if (particle.y < 0 || particle.y > canvas.height) {
                    particle.dy *= -1;
                }

                ctx.beginPath();
                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "rgba(100, 165, 255, 0.55)";
                ctx.fill();
            });

            requestAnimationFrame(drawParticles);
        }

        createParticles();
        drawParticles();

        window.addEventListener("resize", createParticles);
    }

});
