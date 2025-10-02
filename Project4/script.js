const images = document.querySelectorAll(".image-container");

images.forEach(img => {
  img.addEventListener("mousemove", (e) => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 30;
    const rotateX = ((y / rect.height) - 0.5) * -30;

    img.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.05)`;
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });
});




img.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.05)`;

// Calculate pseudo-light intensity
const light = 1 + ((-rotateX + rotateY) / 60); // gives ~0.7-1.3
img.style.filter = `brightness(${light}) contrast(${1 + rotateX / 100})`;




container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const px = (x / rect.width) * 100;
  const py = (y / rect.height) * 100;

  container.querySelector(".overlay").style.background = `
    radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.3), transparent 70%)
  `;
});



// pg-1

// // Select all videos with class "marvel-intro"
// const marvelVids = document.querySelectorAll(".marvel-intro");

// // Intersection Observer setup
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     const video = entry.target;

//     if (entry.isIntersecting) {
//       // Try to unmute and play when visible
//       video.muted = false;
//       video.play().catch(err => {
//         console.log("Autoplay with sound blocked by browser:", err);
//       });
//     } else {
//       // Mute when not visible
//       video.muted = true;
//     }
//   });
// }, { threshold: 0.5 });

// // Attach observer to each video
// marvelVids.forEach(video => observer.observe(video));

// // Unlock sound on first user interaction
// document.addEventListener("click", () => {
//   marvelVids.forEach(video => {
//     video.muted = false;
//     video.play();
//   });
// }, { once: true });


// Intro-Image

// window.addEventListener("load", () => {
//   const introImage = document.querySelector(".intro-image");
//   setTimeout(() => {
//     introImage.style.opacity = "0";
//     setTimeout(() => {
//       introImage.style.display = "none"; // remove from layout after fade
//     }, 1500); // matches transition time
//   }, 4000); // wait 4 sec before starting fade
// });

// window.addEventListener("load", () => {
//   const introImage = document.querySelector(".intro-image");

//   // Wait 1 second, then start the 1.5 second fade out
//   setTimeout(() => {
//     introImage.style.opacity = "0";

//     introImage.addEventListener("transitionend", () => {
//       introImage.style.display = "none";
//     }, { once: true });

//   }, 1000); // 1 second delay
// });






// Make sure GSAP + ScrollTrigger is loaded
gsap.registerPlugin(ScrollTrigger);

// Animate the pg-3 image
gsap.from(".pg-3 img", {
  x: -200, // slide from left
  opacity: 0,
  scale: 0.8,
  duration: 1.5,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".pg-3 img",
    scroller: "body",
    start: "top 80%",
    end: "top 50%",
    scrub: 2
  }
});

// Animate the glass overlay
gsap.from(".glass-1", {
  x: 200, // slide from right
  opacity: 0,
  duration: 1.5,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".glass-1",
    scroller: "body",
    start: "top 80%",
    end: "top 50%",
    scrub: 2
  }
});

// Animate the Spider-Man text box
gsap.from(".box-1", {
  x: 300,
  y: 50,
  opacity: 0,
  scale: 0.7,
  duration: 1.2,
  ease: "elastic.out(1, 0.5)", // bounce-like "snap" effect
  scrollTrigger: {
    trigger: ".box-1",
    scroller: "body",
    start: "top 75%",
    end: "top 60%",
    scrub: 1
  }
});
