document.addEventListener('DOMContentLoaded', () => {
  // Horizontal Scroll Logic
  const horizontalWrapper = document.getElementById('horizontal-scroll-wrapper');
  const horizontalContainer = document.getElementById('horizontal-scroll-container');

  function updateHorizontalScroll() {
    if (!horizontalWrapper || !horizontalContainer) return;
    
    // Disable horizontal scroll on mobile viewports
    if (window.innerWidth <= 768) {
      horizontalContainer.style.transform = 'none';
      return;
    }
    
    // Calculate how far down the wrapper we have scrolled
    const rect = horizontalWrapper.getBoundingClientRect();
    
    // We want to translate from 0 to -100vw as we scroll through the wrapper's "scrollable" height
    // The scrollable height is wrapper height - viewport height (since position sticky takes up 1vh)
    const scrollableHeight = rect.height - window.innerHeight;
    
    // Distance from the top of the viewport
    let scrollDistance = -rect.top;
    
    // Clamp the value between 0 and scrollableHeight
    if (scrollDistance < 0) scrollDistance = 0;
    if (scrollDistance > scrollableHeight) scrollDistance = scrollableHeight;
    
    // Calculate progress (0 to 1)
    const progress = scrollDistance / scrollableHeight;
    
    // Translate the container (0 to -50% since width is 200vw, -50% shifts it exactly by 100vw)
    horizontalContainer.style.transform = `translateX(-${progress * 50}%)`;
  }

  // Initial call and event listener
  updateHorizontalScroll();
  window.addEventListener('scroll', updateHorizontalScroll);

  // Navbar transparent on first two pages, blur/translucent on vertical pages
  const navbar = document.querySelector('.navbar');
  function updateNavbar() {
    if (!navbar) return;

    if (window.innerWidth <= 768) {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(248, 250, 252, 0.9)';
        navbar.style.backdropFilter = 'blur(12px)';
        navbar.style.borderBottom = '1px solid rgba(15, 23, 42, 0.05)';
        navbar.classList.add('scrolled');
      } else {
        navbar.style.background = 'transparent';
        navbar.style.backdropFilter = 'none';
        navbar.style.borderBottom = 'none';
        navbar.classList.remove('scrolled');
      }
      return;
    }

    if (!horizontalWrapper) return;
    const rect = horizontalWrapper.getBoundingClientRect();
    const scrollableHeight = rect.height - window.innerHeight;
    const scrollDistance = -rect.top;

    if (scrollDistance >= scrollableHeight - 20) { // Slight offset for smooth transition
      navbar.style.background = 'rgba(248, 250, 252, 0.9)';
      navbar.style.backdropFilter = 'blur(12px)';
      navbar.style.borderBottom = '1px solid rgba(15, 23, 42, 0.05)';
      navbar.classList.add('scrolled');
    } else {
      navbar.style.background = 'transparent';
      navbar.style.backdropFilter = 'none';
      navbar.style.borderBottom = 'none';
      navbar.classList.remove('scrolled');
    }
  }
  updateNavbar();
  window.addEventListener('scroll', updateNavbar);

  // Handle window resizing
  window.addEventListener('resize', () => {
    updateHorizontalScroll();
    updateNavbar();
  });




  // Intersection Observer for scroll reveal animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // The reveal elements inside the horizontal container need a different trigger
      // Since they are technically always "in view" based on intersection (but translated out)
      // We'll just trigger them based on horizontal progress or if they are in vertical sections.
      
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after animating once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => {
    observer.observe(el);
  });
  
  // Custom trigger for hero elements since they are inside horizontal slider
  // We can just add 'active' to them once progress > 0.5 (or we can just let IntersectionObserver handle it if it detects bounding box intersection)
  window.addEventListener('scroll', () => {
     const rect = horizontalWrapper.getBoundingClientRect();
     const scrollableHeight = rect.height - window.innerHeight;
     let scrollDistance = -rect.top;
     if (scrollDistance > scrollableHeight * 0.4) {
         document.querySelectorAll('.hero .reveal').forEach(el => {
             el.classList.add('active');
         });
     }
  });
  // And trigger intro splash instantly
  setTimeout(() => {
      document.querySelectorAll('.intro-splash .reveal').forEach(el => {
          el.classList.add('active');
      });
  }, 100);

  // Weather Toggle Interaction
  const weatherToggle = document.getElementById('weather-toggle');
  const cloudScenes = document.querySelectorAll('.cloud-scene');
  
  if (weatherToggle && cloudScenes.length > 0 && horizontalContainer) {
    weatherToggle.addEventListener('click', () => {
      cloudScenes.forEach(scene => scene.classList.toggle('stormy'));
      document.body.classList.toggle('stormy-mode');
    });
  }

  // Dynamic Rain Generator for dense storm rain
  const rainContainer = document.querySelector('.rain-container');
  if (rainContainer) {
    const dropCount = 120;
    for (let i = 0; i < dropCount; i++) {
      const drop = document.createElement('div');
      drop.className = 'drop';
      
      const leftPos = Math.random() * 100;
      const delay = Math.random() * 1.5;
      const duration = 0.5 + Math.random() * 0.5; // fast-falling rain (0.5s - 1.0s)
      const opacity = 0.15 + Math.random() * 0.55;
      
      drop.style.left = `${leftPos}%`;
      drop.style.animationDelay = `${delay}s`;
      drop.style.animationDuration = `${duration}s`;
      drop.style.opacity = opacity;
      
      rainContainer.appendChild(drop);
    }
  }

  // Mobile Menu Toggle Interaction
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  
  if (mobileMenuToggle && mobileMenuDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      mobileMenuDrawer.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });
    
    // Close drawer when clicking a link
    const mobileLinks = mobileMenuDrawer.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileMenuDrawer.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });
  }

});
