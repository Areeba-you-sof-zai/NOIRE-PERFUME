
// REGISTER GSAP
gsap.registerPlugin(ScrollTrigger);

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// HERO ANIMATION
const heroTimeline = gsap.timeline();

heroTimeline
    .from(".navbar", {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(".hero-content .eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.7
    })
    .from(".hero h1", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from(".hero-description", {
        y: 20,
        opacity: 0,
        duration: 0.7
    })
    .from(".hero-buttons", {
        y: 20,
        opacity: 0,
        duration: 0.6
    })
    .from(".hero-stats", {
        y: 20,
        opacity: 0,
        duration: 0.6
    });

// HERO IMAGE ANIMATION
gsap.from(".hero-image", {
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    delay: 0.5,
    ease: "power3.out"
});

// FLOATING IMAGE
gsap.to(".hero-image img", {
    y: -15,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// SCROLL ANIMATIONS
gsap.utils.toArray(".section-heading, .product-card, .about-content, .about-image, .feature-banner > div, .contact > *").forEach(element => {

    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 55,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

});

// PRODUCT ORDER BUTTONS
// Apna WhatsApp number yahan add karna hai.
const whatsappNumber = "923XXXXXXXXX";

document.querySelectorAll(".quick-btn").forEach(button => {

    button.addEventListener("click", () => {

        const product = button.dataset.product;
        const price = button.dataset.price;

        const message =
            `Hello! I want to order ${product}. Price: Rs. ${price}`;

        if (whatsappNumber === "923XXXXXXXXX") {
            alert(
                `You selected ${product}!\nPrice: Rs. ${price}\n\nAdd your WhatsApp number in script.js to activate ordering.`
            );
            return;
        }

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");

    });

});

// FOOTER YEAR
document.querySelector("footer p").textContent =
    `© ${new Date().getFullYear()} NOIRÉ. All rights reserved.`;

console.log("NOIRÉ Perfume Website Loaded Successfully!");
