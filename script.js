document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Navbar Toggler
  var toggler = document.querySelector('.navbar-toggler');
  var navCollapse = document.getElementById('navbarsExample05');
  if (toggler && navCollapse) {
    toggler.addEventListener('click', function () {
      navCollapse.classList.toggle('show');
    });
  }

  // 2. Services Dropdown
  var dropdownToggle = document.getElementById('dropdown04');
  if (dropdownToggle) {
    var dropdownMenu = dropdownToggle.nextElementSibling;
    dropdownToggle.addEventListener('click', function (e) {
      e.preventDefault();
      if (dropdownMenu) {
        dropdownMenu.classList.toggle('show');
      }
    });
    document.addEventListener('click', function (e) {
      if (dropdownMenu && !dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove('show');
      }
    });
  }

  // 3. Home Hero Slider
  var homeSlider = document.querySelector('.home-slider');
  if (homeSlider) {
    var stage = homeSlider.querySelector('.owl-stage');
    var items = homeSlider.querySelectorAll('.owl-item');
    var prevBtn = homeSlider.querySelector('.owl-prev');
    var nextBtn = homeSlider.querySelector('.owl-next');
    var dots = homeSlider.querySelectorAll('.owl-dot');
    var currentSlide = items.length > 1 ? 3 : 0; // Starts on slide 2 only on multi-slide hero
    var realIndices = [2, 3];

    function updateHomeSlider() {
      var width = homeSlider.clientWidth || window.innerWidth;
      items.forEach(function (item) {
        item.style.width = width + 'px';
      });
      stage.style.width = (items.length * width) + 'px';
      stage.style.transform = 'translate3d(-' + (currentSlide * width) + 'px, 0px, 0px)';
      stage.style.transition = 'transform 0.6s ease';

      items.forEach(function (item, idx) {
        item.classList.toggle('active', idx === currentSlide);
      });

      var dotIdx = currentSlide % 2 === 0 ? 0 : 1;
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === dotIdx);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        currentSlide = currentSlide <= 2 ? 3 : 2;
        updateHomeSlider();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        currentSlide = currentSlide >= 3 ? 2 : 3;
        updateHomeSlider();
      });
    }
    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        currentSlide = realIndices[idx];
        updateHomeSlider();
      });
    });

    window.addEventListener('resize', updateHomeSlider);
    updateHomeSlider();
  }

  // 4. Featured Classes Carousel
  var classesCarousel = document.querySelector('.centernonloop');
  if (classesCarousel) {
    var cStage = classesCarousel.querySelector('.owl-stage');
    var cItems = classesCarousel.querySelectorAll('.owl-item');
    var cDots = classesCarousel.querySelectorAll('.owl-dot');
    var cIndex = 0;

    function updateClassesCarousel() {
      var containerWidth = classesCarousel.clientWidth || window.innerWidth;
      var itemsPerView = containerWidth >= 1000 ? 3 : containerWidth >= 600 ? 2 : 1;
      var margin = 10;
      var itemWidth = (containerWidth - margin * (itemsPerView - 1)) / itemsPerView;

      cItems.forEach(function (item, idx) {
        item.style.width = itemWidth + 'px';
        item.style.marginRight = margin + 'px';
        item.classList.toggle('active', idx >= cIndex && idx < cIndex + itemsPerView);
        item.classList.toggle('center', idx === cIndex);
      });

      cStage.style.width = (cItems.length * (itemWidth + margin)) + 'px';
      var offset = containerWidth >= 1000 ? (itemWidth + margin) * (1 - cIndex) : -(cIndex * (itemWidth + margin));
      cStage.style.transform = 'translate3d(' + offset + 'px, 0px, 0px)';
      cStage.style.transition = 'transform 0.4s ease';

      cDots.forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === cIndex);
      });
    }

    cDots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        cIndex = idx;
        updateClassesCarousel();
      });
    });

    // Cursor drag & finger touch swipe for Featured Classes
    var isDragging = false;
    var startX = 0;
    var dragDelta = 0;

    function onDragStart(clientX) {
      isDragging = true;
      startX = clientX;
      dragDelta = 0;
      cStage.style.transition = 'none';
    }

    function onDragMove(clientX) {
      if (!isDragging) return;
      dragDelta = clientX - startX;
    }

    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      if (dragDelta < -50 && cIndex < cItems.length - 1) {
        cIndex++;
      } else if (dragDelta > 50 && cIndex > 0) {
        cIndex--;
      }
      updateClassesCarousel();
    }

    classesCarousel.style.cursor = 'grab';
    classesCarousel.addEventListener('mousedown', function (e) {
      e.preventDefault();
      classesCarousel.style.cursor = 'grabbing';
      onDragStart(e.clientX);
    });
    window.addEventListener('mousemove', function (e) {
      onDragMove(e.clientX);
    });
    window.addEventListener('mouseup', function () {
      if (isDragging) {
        classesCarousel.style.cursor = 'grab';
        onDragEnd();
      }
    });

    classesCarousel.addEventListener('touchstart', function (e) {
      if (e.touches.length) onDragStart(e.touches[0].clientX);
    }, { passive: true });
    classesCarousel.addEventListener('touchmove', function (e) {
      if (e.touches.length) onDragMove(e.touches[0].clientX);
    }, { passive: true });
    classesCarousel.addEventListener('touchend', onDragEnd);

    window.addEventListener('resize', updateClassesCarousel);
    updateClassesCarousel();
  }

  // 5. Expert Trainers Carousel
  var trainersCarousel = document.querySelector('.major-caousel');
  if (trainersCarousel) {
    var tStage = trainersCarousel.querySelector('.owl-stage');
    var tItems = trainersCarousel.querySelectorAll('.owl-item');
    var tPrev = trainersCarousel.querySelector('.owl-prev');
    var tNext = trainersCarousel.querySelector('.owl-next');
    var tDots = trainersCarousel.querySelectorAll('.owl-dot');
    var tIndex = 1;

    function updateTrainersCarousel() {
      var containerWidth = trainersCarousel.clientWidth || 1140;
      var itemsPerView = containerWidth >= 992 ? 3 : containerWidth >= 768 ? 2 : 1;
      var margin = 20;
      var itemWidth = (containerWidth - 14 - margin * (itemsPerView - 1)) / itemsPerView;

      tItems.forEach(function (item, idx) {
        item.style.width = itemWidth + 'px';
        item.style.marginRight = margin + 'px';
        item.classList.toggle('active', idx >= tIndex && idx < tIndex + itemsPerView);
      });

      tStage.style.width = (tItems.length * (itemWidth + margin) + 14) + 'px';
      tStage.style.transform = 'translate3d(-' + (tIndex * (itemWidth + margin)) + 'px, 0px, 0px)';
      tStage.style.transition = 'transform 0.25s ease';

      var dotIdx = tIndex % 2 === 0 ? 1 : 0;
      tDots.forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === dotIdx);
      });
    }

    if (tPrev) {
      tPrev.addEventListener('click', function () {
        tIndex = tIndex > 0 ? tIndex - 1 : tItems.length - 3;
        updateTrainersCarousel();
      });
    }
    if (tNext) {
      tNext.addEventListener('click', function () {
        tIndex = tIndex < tItems.length - 3 ? tIndex + 1 : 0;
        updateTrainersCarousel();
      });
    }
    tDots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        tIndex = idx === 0 ? 1 : 3;
        updateTrainersCarousel();
      });
    });

    window.addEventListener('resize', updateTrainersCarousel);
    updateTrainersCarousel();
  }

  // 6. GSAP Scroll-Triggered Animations
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      gsap.registerPlugin(ScrollTrigger);

      // Navbar entrance
      gsap.from('header .navbar-brand, header .nav-item', {
        y: -18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      // Hero entrance
      var activeHero = document.querySelector('.home-slider .owl-item.active .slider-text');
      if (activeHero) {
        gsap.from(activeHero.querySelectorAll('h1, p'), {
          y: 35,
          opacity: 0,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }

      // Hero subtle scroll parallax
      gsap.utils.toArray('.home-slider .slider-item').forEach(function (slide) {
        gsap.to(slide, {
          backgroundPositionY: '65%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-slider',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });

      // Section headings
      gsap.utils.toArray('.heading-wrap').forEach(function (heading) {
        var title = heading.querySelector('h2');
        var backText = heading.querySelector('.back-text, .back-text-dark');
        if (title) {
          gsap.from(title, {
            y: 35,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              once: true
            }
          });
        }
        if (backText) {
          gsap.from(backText, {
            y: 20,
            opacity: 0,
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              once: true
            }
          });
        }
      });

      // Featured Classes cards
      var classItems = gsap.utils.toArray('.centernonloop .owl-item');
      if (classItems.length) {
        gsap.from(classItems, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.centernonloop',
            start: 'top 82%',
            once: true
          }
        });
      }

      // Our Schedule cards
      var schedItems = gsap.utils.toArray('.sched');
      if (schedItems.length) {
        gsap.from(schedItems, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: schedItems[0].closest('.container'),
            start: 'top 82%',
            once: true
          }
        });
      }

      // Expert Trainers cards
      var trainerItems = gsap.utils.toArray('.major-caousel .owl-item');
      if (trainerItems.length) {
        gsap.from(trainerItems, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.major-caousel',
            start: 'top 82%',
            once: true
          }
        });
      }

      // Testimonials
      var testimonials = gsap.utils.toArray('.testimonial');
      if (testimonials.length) {
        gsap.from(testimonials, {
          y: 35,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: testimonials[0].closest('.container'),
            start: 'top 82%',
            once: true
          }
        });
      }

      // Blog posts
      var blogPosts = gsap.utils.toArray('.blog');
      if (blogPosts.length) {
        gsap.from(blogPosts, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: blogPosts[0].closest('.container'),
            start: 'top 82%',
            once: true
          }
        });
      }

      // Footer columns
      var footerCols = gsap.utils.toArray('.site-footer .row.mb-5 > div');
      if (footerCols.length) {
        gsap.from(footerCols, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.site-footer',
            start: 'top 88%',
            once: true
          }
        });
      }
    }
  }
});
