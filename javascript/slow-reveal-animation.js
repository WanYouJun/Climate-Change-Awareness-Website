
  function revealOnScroll() {

    const reveals = document.querySelectorAll('.reveal');  // Select all elements with the class 'reveal'

    for (let i = 0; i < reveals.length; i++) {

      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;  // Distance from the top of the viewport to the top of the element
      const elementBottom = reveals[i].getBoundingClientRect().bottom;  // Distance from the top of the viewport to the bottom of the element
      const elementVisible = 50;  // If the top of the element is within 50px of the bottom of the screen (or already inside), it will reveal

      if (elementTop < (windowHeight - elementVisible) && elementBottom > 0) {  

        // Check if the element is close enough to the viewport to reveal it:
        // 1) windowHeight minus elementVisible -> the distance from the top of the viewport to a point slightly above the bottom
        // 2) elementBottom > 0 --> the bottom of the element is below the top of viewport (not fully scrolled past)

        reveals[i].classList.add('active');

      } else {

        reveals[i].classList.remove('active');

      }
    }
  }

  window.addEventListener('scroll', revealOnScroll);    // Elements can animate when entering viewport
  window.addEventListener('load', revealOnScroll);      // On-screen elements reveal immediately
