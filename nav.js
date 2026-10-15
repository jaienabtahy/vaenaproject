// Transparent Navbar Scroll Logic
// - Visible when landing section is in view
// - Scrolling down hides navbar content
// - Scrolling up pops navbar content back in
(function () {
  const header = document.querySelector('header');
  if (!header) return;

  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;

  function handleScroll() {
    const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

    // When the top of the page / landing section is in view, always show navbar
    if (currentScrollY <= 80) {
      header.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling down -> hide navbar content
      header.classList.add('nav-hidden');
    } else if (currentScrollY < lastScrollY) {
      // Scrolling up -> pop up navbar content
      header.classList.remove('nav-hidden');
    }

    lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
})();
