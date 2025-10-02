const containers = document.querySelectorAll(".image-container");

containers.forEach(container => {
    // Select the img, overlay, and text within the current container
    const img = container.querySelector("img");
    const overlay = container.querySelector(".overlay");
    const title = container.querySelector(".img-title");

    // Safety check
    if (!img || !overlay || !title) return;

    // === Mouse Movement and 3D Rotation Effect (on Container) ===
    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const normalizedX = (x / rect.width) - 0.5;
        const normalizedY = (y / rect.height) - 0.5;

        const rotateY = normalizedX * 45;
        const rotateX = normalizedY * -45;

        // 1. Apply 3D transform to the container (makes the container rotate)
        container.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.03)`;

        // 2. Apply COUNTER-ROTATION to the title (makes the text appear flat)
        // Must include translate(-50%, -50%) to keep it centered
        title.style.transform = `
            translate(-50%, -50%) 
            rotateY(${-rotateY}deg) 
            rotateX(${-rotateX}deg)
        `;

        // 3. Dynamic Lighting Effect (Filter)
        const light = 1 + ((-rotateX + rotateY) / 60);
        img.style.filter = `brightness(${light}) contrast(1.2)`;


        // 4. Moving Radial Gradient Overlay
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;

        overlay.style.background = `
            radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.3), transparent 70%)
        `;
    });

    // === Mouse Leave: Reset Effects ===
    container.addEventListener("mouseleave", () => {
        // Reset 3D transform on the container
        container.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";

        // Reset 3D transform on the title (back to just centering)
        title.style.transform = "translate(-50%, -50%)";

        // Reset filter on the image
        img.style.filter = "brightness(1) contrast(1)";

        // Reset overlay
        overlay.style.background = 'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.2), transparent 60%)';
    });
});













gsap.from(".box-1", {
    y: 100,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-1",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-3 img", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-3 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-1", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-3 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});







gsap.from(".box-2", {
    y: 300,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-2",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-4-img", {
    y: 100,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-4 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-2", {
    y: 50,
    x: 100,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-4 img",
        start: "top 80%",
        end: "top 60%",
        scrub: 1
    }
});






gsap.from(".box-3", {
    y: 300,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-3",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-5 img", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-5 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-3", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-5 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});





gsap.from(".box-4", {
    y: 300,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-4",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-6 img", {
    y: 50,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-6 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-4", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-6 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});





gsap.from(".box-5", {
    y: 300,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-5",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-7 img", {
    y: 100,
    x: -300,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-7 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-5", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-7 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});





gsap.from(".box-6", {
    y: 300,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-6",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-8 img", {
    y: 100,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-8 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-6", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-8 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});





gsap.from(".box-7", {
    y: 200,       // Starts 50px down
    opacity: 0,  // Starts invisible
    scale: 0.7,  // Starts 70% smaller
    duration: 0.5,
    scrollTrigger: {
        trigger: ".box-7",
        start: "top 100%", // Starts when the top of the box hits 75% down the viewport
        end: "top 80%",
        scrub: 1          // SMOOTHNESS: Links the animation to the scrollbar with a 1-second lag
    }
});

gsap.from(".pg-9 img", {
    y: 100,
    opacity: 0,
    scale: 0.7,
    duration: 0.5,
    scrollTrigger: {
        trigger: ".pg-9 img",
        start: "top 90%",
        end: "top 80%",
        scrub: 1
    }
});

gsap.from(".glass-7", {
    y: 50,
    x: 50,
    opacity: 0,
    scale: 0.7,
    duration: 1,
    scrollTrigger: {
        trigger: ".pg-9 img",
        start: "top 60%",
        end: "top 80%",
        scrub: 1
    }
});