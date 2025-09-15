/* ====== NAVBAR ====== */
//  Select the "open menu" button
const openMenuBtn = document.querySelector(".openMenu");

// Select the icon inside the "open menu" button
const menuIcon = document.querySelector(".openMenu i");

// Select the navigation menu wrapper
const navbar = document.querySelector(".navbar");

// Select all links inside the navigation menu
const navLinks = document.querySelectorAll(".navbar ul li a");

let isMenuOpen = false; // Track menu state

// Function to show the navigation menu
const toggleMenu = () => {
  navbar.classList.toggle("navIsOpen"); // Add a class to make the menu visible
  menuIcon.classList = isMenuOpen ? "fa-solid fa-bars" : "fa-solid fa-xmark"; // Toggle icon
  isMenuOpen = !isMenuOpen; // Toggle menu state
};

// When the open button is clicked → show/hide the menu
openMenuBtn.addEventListener("click", toggleMenu);

// When any navigation link is clicked → hide the menu
navLinks.forEach((link) => {
  link.addEventListener("click", toggleMenu);
});

/* ==================== Slider ==================== */

//  Select the slider container and its elements
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".hero-slider"); // Main slider container
  const slidesContainer = slider.querySelector(".slides"); // Container for all slides
  const slides = slider.querySelectorAll(".slide"); // All individual slides
  const prevBtn = slider.querySelector(".prev"); // Previous button
  const nextBtn = slider.querySelector(".next"); // Next button
  const dotsContainer = slider.querySelector(".dots"); // Container for navigation dots

  let currentIndex = 0; // Track the current slide index
  const totalSlides = slides.length; // Total number of slides

  // Create navigation dots based on the number of slides
  slides.forEach((_, index) => {
    const dot = document.createElement("button"); // Create a button for each dot
    dot.classList.add("dot"); // Add class for styling
    if (index === 0) dot.classList.add("active"); // Make the first dot active initially
    dotsContainer.appendChild(dot); // Add the dot to the container
    dot.addEventListener("click", () => goToSlide(index)); // Navigate to the corresponding slide on dot click
  });

  const dots = dotsContainer.querySelectorAll(".dot"); // Select all created dots
  // Function to navigate to a specific slide
  const goToSlide = (index) => {
    currentIndex = (index + totalSlides) % totalSlides; // Wrap around the index
    slidesContainer.style.transform = `translateX(${currentIndex * 100}%)`; // Move slides container

    dots.forEach((dot) => dot.classList.remove("active")); // Update active dot
    dots[currentIndex].classList.add("active"); // Highlight the current dot
  };

  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1)); // Next button click
  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1)); // Previous button click

  setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 2000); // Auto-slide every 2 seconds
});

/* ==================== Skills Section ==================== */

// Select all progress bar spans
const progressSpans = document.querySelectorAll(".progress-bar > span");
const percentTexts = document.querySelectorAll(".skill-percent");

// Function to animate progress bars
function animateProgress() {
  progressSpans.forEach((span, index) => {
    const targetValue = span.getAttribute("data-progress"); // Get target %

    // Set width for progress bar
    span.style.width = targetValue + "%";

    // Animate numbers (0% → target%)
    let current = 0;
    const skillPercent = percentTexts[index];
    const interval = setInterval(() => {
      if (current >= targetValue) {
        clearInterval(interval);
      } else {
        current++;
        skillPercent.textContent = current + "%";
      }
    }, 20); // speed of counting
  });
}

// Use Intersection Observer to detect when skills section enters viewport
const skillsSection = document.querySelector(".skills");
let animated = false;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animateProgress();
        animated = true; // prevent re-animation
      }
    });
  },
  { threshold: 0.3 }
); // Trigger when 30% of section is visible

observer.observe(skillsSection);
