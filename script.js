document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. Mobile Navigation Menu Toggle
  // ==========================================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileMenuToggle.classList.toggle('active');
    });

    // Close menu when links are clicked
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuToggle.classList.remove('active');
      });
    });
  }


  // ==========================================================================
  // 2. Interactive Ingredient Explorer & Bottle Scaler
  // ==========================================================================

  // Data for the different bottle size variants
  const sizeData = {
    '10': {
      sizeText: '10 ml',
      price: 'Rp30.000',
      scale: '0.85',
      ingredients: {
        sacha: '5 ml',
        jojoba: '2 ml',
        argan: '2 ml',
        vite: '0.5 ml',
        lavender: '8 - 10 drops'
      }
    },
    '30': {
      sizeText: '30 ml',
      price: 'Rp69.999',
      scale: '1.00',
      ingredients: {
        sacha: '15 ml',
        jojoba: '6 ml',
        argan: '6 ml',
        vite: '1.5 ml',
        lavender: '25 - 30 drops'
      }
    },
    '50': {
      sizeText: '50 ml',
      price: 'Rp115.000',
      scale: '1.12',
      ingredients: {
        sacha: '25 ml',
        jojoba: '10 ml',
        argan: '10 ml',
        vite: '2.5 ml',
        lavender: '40 - 50 drops'
      }
    }
  };

  const sizeSelector = document.getElementById('size-selector');
  const bottleBody = document.querySelector('.bottle-body');
  const labelMlText = document.getElementById('label-ml-text');
  const summaryTotalVol = document.getElementById('summary-total-vol');
  const checkoutSizeText = document.getElementById('checkout-size-text');
  const checkoutPrice = document.getElementById('checkout-price');

  const amtSacha = document.getElementById('amt-sacha');
  const amtJojoba = document.getElementById('amt-jojoba');
  const amtArgan = document.getElementById('amt-argan');
  const amtVite = document.getElementById('amt-vite');
  const amtLavender = document.getElementById('amt-lavender');

  function updateFormulaSize(size) {
    const data = sizeData[size];
    if (!data) return;

    // Scale bottle visual representation slightly
    if (bottleBody) {
      bottleBody.style.transform = `scale(${data.scale})`;
    }

    // Update text volumes & prices
    if (labelMlText) labelMlText.textContent = data.sizeText;
    if (summaryTotalVol) summaryTotalVol.textContent = data.sizeText;
    if (checkoutSizeText) checkoutSizeText.textContent = data.sizeText;
    if (checkoutPrice) checkoutPrice.textContent = data.price;

    // Update individual ingredients amounts
    if (amtSacha) amtSacha.textContent = data.ingredients.sacha;
    if (amtJojoba) amtJojoba.textContent = data.ingredients.jojoba;
    if (amtArgan) amtArgan.textContent = data.ingredients.argan;
    if (amtVite) amtVite.textContent = data.ingredients.vite;
    if (amtLavender) amtLavender.textContent = data.ingredients.lavender;
  }

  // Handle bottle size buttons
  if (sizeSelector) {
    const sizeBtns = sizeSelector.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const size = btn.getAttribute('data-size');
        updateFormulaSize(size);
      });
    });
  }

  // Sychronize Hover states between Liquid Layers and Info Cards
  const liquidLayers = document.querySelectorAll('.liquid-layer');
  const ingredientCards = document.querySelectorAll('.ingredient-card');

  function highlightIngredient(ingName) {
    // 1. Highlight the card
    ingredientCards.forEach(card => {
      if (card.getAttribute('data-target') === ingName) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    // 2. Highlight/Dim corresponding liquid layers
    liquidLayers.forEach(layer => {
      if (layer.getAttribute('data-ingredient') === ingName) {
        layer.classList.add('highlighted');
        layer.classList.remove('dimmed');
      } else {
        layer.classList.add('dimmed');
        layer.classList.remove('highlighted');
      }
    });
  }

  function clearHighlights() {
    // Return to default active card (usually sacha or none, let's keep the one currently marked active)
    liquidLayers.forEach(layer => {
      layer.classList.remove('highlighted');
      layer.classList.remove('dimmed');
    });
  }

  // Hover/Tap handlers for Liquid Layers
  liquidLayers.forEach(layer => {
    const ingName = layer.getAttribute('data-ingredient');

    layer.addEventListener('mouseenter', () => highlightIngredient(ingName));
    layer.addEventListener('mouseleave', clearHighlights);

    layer.addEventListener('click', (e) => {
      e.stopPropagation();
      highlightIngredient(ingName);
      // Scroll to the card smoothly
      const card = document.getElementById(`card-${ingName}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Hover/Click handlers for Ingredient Cards
  ingredientCards.forEach(card => {
    const ingName = card.getAttribute('data-target');

    card.addEventListener('mouseenter', () => {
      // Highlight the bottle layer when hovering the card
      liquidLayers.forEach(layer => {
        if (layer.getAttribute('data-ingredient') === ingName) {
          layer.classList.add('highlighted');
          layer.classList.remove('dimmed');
        } else {
          layer.classList.add('dimmed');
          layer.classList.remove('highlighted');
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      // Keep active card state, but clear bottle highlighting dims
      clearHighlights();
    });

    card.addEventListener('click', () => {
      // Switch active class to this card
      ingredientCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });


  // ==========================================================================
  // 3. Hair Routine Advisor Quiz Flow
  // ==========================================================================
  const quizIntro = document.getElementById('quiz-intro-screen');
  const quizQuestions = document.getElementById('quiz-questions-screen');
  const quizResults = document.getElementById('quiz-results-screen');

  const btnStartQuiz = document.getElementById('btn-start-quiz');
  const btnRestartQuiz = document.getElementById('btn-restart-quiz');

  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('quiz-options-container');
  const progressFill = document.getElementById('quiz-progress-fill');

  // Result Elements
  const resultsHeadline = document.getElementById('results-headline');
  const routineStep1 = document.getElementById('routine-step-1');
  const routineStep2 = document.getElementById('routine-step-2');
  const routineStep3 = document.getElementById('routine-step-3');

  // Quiz Questions Data Structure
  const questions = [
    {
      text: "What is your primary hair concern?",
      options: [
        { text: "Frizzy, Flyaways & Unruly Strands", value: "frizz" },
        { text: "Dry, Damaged & Split Ends", value: "dry" },
        { text: "Scalp Flakiness, Itchiness or Thinning", value: "scalp" },
        { text: "Dull, Lackluster & Flat Hair", value: "dull" }
      ]
    },
    {
      text: "How would you describe your hair texture?",
      options: [
        { text: "Fine, Straight & Thin", value: "fine" },
        { text: "Medium, Wavy & Coarse", value: "wavy" },
        { text: "Thick, Curly or Coily", value: "curly" },
        { text: "Color-Treated, Bleached or Processed", value: "processed" }
      ]
    },
    {
      text: "How often do you typically wash your hair?",
      options: [
        { text: "Daily or Every Other Day", value: "often" },
        { text: "2-3 Times a Week", value: "normal" },
        { text: "Once a Week or Less", value: "rarely" }
      ]
    }
  ];

  let currentQuestionIndex = 0;
  let userAnswers = {};

  if (btnStartQuiz) {
    btnStartQuiz.addEventListener('click', () => {
      quizIntro.classList.add('hidden');
      quizQuestions.classList.remove('hidden');
      currentQuestionIndex = 0;
      userAnswers = {};
      loadQuestion();
    });
  }

  if (btnRestartQuiz) {
    btnRestartQuiz.addEventListener('click', () => {
      quizResults.classList.add('hidden');
      quizQuestions.classList.remove('hidden');
      currentQuestionIndex = 0;
      userAnswers = {};
      loadQuestion();
    });
  }

  function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    // Update Progress Bar
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    if (progressFill) progressFill.style.width = `${progressPercent}%`;

    // Set Question Text
    if (questionText) questionText.textContent = `Question ${currentQuestionIndex + 1}: ${currentQ.text}`;

    // Render Options
    if (optionsContainer) {
      optionsContainer.innerHTML = '';
      currentQ.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt-btn';
        btn.textContent = opt.text;
        btn.setAttribute('data-val', opt.value);

        btn.addEventListener('click', () => {
          // Save Answer
          userAnswers[currentQuestionIndex] = opt.value;

          // Animate option click
          btn.classList.add('selected');

          setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
              loadQuestion();
            } else {
              showResults();
            }
          }, 300);
        });

        optionsContainer.appendChild(btn);
      });
    }
  }

  function showResults() {
    quizQuestions.classList.add('hidden');
    quizResults.classList.remove('hidden');

    const concern = userAnswers[0];
    const texture = userAnswers[1];
    const frequency = userAnswers[2];

    let headline = "Deep Moisture & Shine Seal";
    let step1 = "Warm 2-3 drops of Naluré in your palms. Smooth over damp mid-lengths to ends after washing.";
    let step2 = "Massage 1 dropper-full onto your scalp once a week, 30 minutes before shampooing.";
    let step3 = "Add 1 tiny drop onto dry ends daily to control flyaways and add a subtle herbal lavender scent.";

    // Customize based on primary concern
    if (concern === 'frizz') {
      headline = "Silky Frizz Control & Shield";
      step1 = "After styling or air-drying, warm 2 drops between hands and press gently into frizz-prone sections.";
      step2 = "If using heat styling tools, apply 1-2 drops on damp hair beforehand as a natural thermal protector.";
      step3 = "Avoid rubbing strands. Instead, run fingers downward through hair to seal the hair scales smoothly.";
    } else if (concern === 'dry') {
      headline = "Restorative Cuticle Recovery";
      step1 = "Focus application on the bottom 2 inches of hair. Apply 3-4 drops to damp hair after every single wash.";
      step2 = "Perform a deep conditioning oil wrap once a week: apply 2 full droppers to hair, wrap in a warm towel for 45 minutes, then shampoo twice.";
      step3 = "The Vitamin E and Argan oil will immediately absorb to bind dry scales and prevent split ends.";
    } else if (concern === 'scalp') {
      headline = "Scalp Purification & Growth Stimulator";
      step1 = "Prior to washing (1-2 times weekly), apply 1.5 droppers directly to dry scalp. Massage thoroughly in circular motions for 5 minutes.";
      step2 = "Leave on for a minimum of 30 minutes, or overnight for an intensive calming treatment, then double cleanse.";
      step3 = "The Lavender essential oil calms irritation, while Jojoba mimics sebum to balance dry or oily roots.";
    } else if (concern === 'dull') {
      headline = "Glossing & Illumination Treatment";
      step1 = "On dry, styled hair, lightly smooth 1-2 drops of oil across the outer layers to create a brilliant reflective gloss.";
      step2 = "Mix a single drop of Naluré into your favorite leave-in conditioner to boost shine potency.";
      step3 = "Argan and Sacha Inchi work together to instantly illuminate without leaving fine hair looking flat.";
    }

    // Adjust volume/frequency details based on hair texture
    if (texture === 'fine') {
      step1 = step1.replace('3-4 drops', '1-2 drops').replace('2-3 drops', '1 drop');
      step2 = step2.replace('1 dropper-full', 'half a dropper');
    } else if (texture === 'curly' || texture === 'processed') {
      step1 = step1.replace('2-3 drops', '4-5 drops').replace('1-2 drops', '3 drops');
      step2 = step2.replace('once a week', 'twice a week');
    }

    // Set Text Content
    if (resultsHeadline) resultsHeadline.textContent = headline;
    if (routineStep1) routineStep1.textContent = step1;
    if (routineStep2) routineStep2.textContent = step2;
    if (routineStep3) routineStep3.textContent = step3;
  }


  // ==========================================================================
  // 4. Testimonial Before/After Slider
  // ==========================================================================
  const slider = document.getElementById('testimonial-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('slider-dots');
  const btnPrev = document.getElementById('slider-prev');
  const btnNext = document.getElementById('slider-next');

  let currentSlideIndex = 0;
  let autoplayTimer = null;

  function showSlide(index) {
    if (slides.length === 0) return;

    // Boundary check
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    // Toggle Active Classes
    slides.forEach((slide, i) => {
      if (i === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update Dots
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, i) => {
        if (i === currentSlideIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }
  }

  function nextSlide() {
    showSlide(currentSlideIndex + 1);
  }

  function prevSlide() {
    showSlide(currentSlideIndex - 1);
  }

  // Setup dot controls click handler
  if (dotsContainer) {
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'));
        showSlide(slideIndex);
        resetAutoplay();
      });
    });
  }

  // Prev/Next buttons
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }

  // Autoplay functionality
  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 8000);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Start autoplay on load
  startAutoplay();

  // Pause autoplay when hovering slider
  if (slider) {
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
  }

  // Drag interaction logic for Before/After Slider Overlay
  const baCovers = document.querySelectorAll('.ba-after-cover');

  baCovers.forEach(cover => {
    const dragBar = cover.querySelector('.ba-drag-bar');
    const container = cover.parentElement;

    if (dragBar && container) {
      let isDragging = false;

      const onMove = (clientX) => {
        const rect = container.getBoundingClientRect();
        const offsetX = clientX - rect.left;
        let percentage = (offsetX / rect.width) * 100;

        // Boundaries
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        cover.style.width = `${100 - percentage}%`;
      };

      // Mouse Events
      dragBar.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
      });

      window.addEventListener('mousemove', (e) => {
        if (isDragging) {
          onMove(e.clientX);
        }
      });

      window.addEventListener('mouseup', () => {
        isDragging = false;
      });

      // Touch Events (for Mobile devices)
      dragBar.addEventListener('touchstart', (e) => {
        isDragging = true;
      });

      window.addEventListener('touchmove', (e) => {
        if (isDragging && e.touches[0]) {
          onMove(e.touches[0].clientX);
        }
      });

      window.addEventListener('touchend', () => {
        isDragging = false;
      });
    }
  });


  // ==========================================================================
  // 5. FAQ Accordion Logic
  // ==========================================================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const isOpen = parent.classList.contains('open');

      // Close all FAQs first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
      });

      // If it wasn't open, open it
      if (!isOpen) {
        parent.classList.add('open');
      }
    });
  });


  // ==========================================================================
  // 6. Sticky Navbar Background Scroll Transition
  // ==========================================================================
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(250, 248, 245, 0.98)';
        header.style.boxShadow = 'var(--shadow-sm)';
      } else {
        header.style.backgroundColor = 'rgba(250, 248, 245, 0.85)';
        header.style.boxShadow = 'none';
      }
    });
  }

  // ==========================================================================
  // 7. Add to Cart Animation
  // ==========================================================================
  const btnAddToCart = document.getElementById('btn-add-to-cart');
  if (btnAddToCart) {
    btnAddToCart.addEventListener('click', () => {
      const originalText = btnAddToCart.textContent;
      btnAddToCart.disabled = true;
      btnAddToCart.textContent = 'Adding to Cart...';

      setTimeout(() => {
        btnAddToCart.textContent = '✓ Added to Cart!';
        btnAddToCart.style.backgroundColor = '#3b7a57';
        btnAddToCart.style.borderColor = '#3b7a57';

        setTimeout(() => {
          btnAddToCart.disabled = false;
          btnAddToCart.textContent = originalText;
          btnAddToCart.style.backgroundColor = '';
          btnAddToCart.style.borderColor = '';
        }, 2000);
      }, 1200);
    });
  }

});
