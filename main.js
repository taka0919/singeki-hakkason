// ===== index.html 用スクリプト =====
$(function () {
    // スムーススクロール
    $('a[href^="#"]').click(function () {
      const href = $(this).attr("href");
      const target = $(href === "#" || href === "" ? "html" : href);
      const position = target.offset().top;
      $("html, body").animate({ scrollTop: position }, 600, "swing");
      return false;
    });
  
    // ハンバーガーメニュー
    $('.hamburger').on('click', function () {
        $(this).toggleClass('active');
        $('.site-nav').toggleClass('active');
      
        if ($('.site-nav').hasClass('active')) {
          // スクロール位置を記録して固定
          scrollPos = $(window).scrollTop();
          $('body').css({
            position: 'fixed',
            top: `-${scrollPos}px`,
            width: '100%',
            overflow: 'hidden'
          });
        } else {
          // スクロール固定を解除して元の位置に戻す
          $('body').removeAttr('style');
          $(window).scrollTop(scrollPos);
        }
    });
  
    // Opening Animation
    const typingText = 'metaleaf';
    const typingEl = document.getElementById('typing-text');
    const finalTitle = document.getElementById('final-title');
    const mainText = document.getElementById('main-text');
    const opening = document.getElementById('opening');
  
    if (typingEl && finalTitle && mainText && opening) {
      let i = 0;
      function typeMainText() {
        if (i < typingText.length) {
          typingEl.innerHTML += typingText[i] === '\n' ? '<br>' : typingText[i];
          i++;
          setTimeout(typeMainText, 100);
        } else {
          showMainText();
        }
      }
      function showMainText() {
        finalTitle.innerHTML = `あなたの<span>「また明日」</span>が<br>誰かの力に`;
        setTimeout(() => {
          mainText.classList.add('visible');
          opening.style.opacity = '0';
          setTimeout(() => opening.remove(), 5000);
        }, 800);
      }
      typeMainText();
    }
  
    // スクロールフェードアップ
    const fade_bottom = 100;
    const fade_move = 100;
    const fade_time = 1000;
    $(".scroll-fade-up").css({
      opacity: 0,
      transform: "translateY(" + fade_move + "px)",
      transition: fade_time + "ms",
    });
    $(window).on("scroll load", function () {
      const scroll_bottom = $(this).scrollTop() + $(this).height();
      const fade_position = scroll_bottom - fade_bottom;
      $(".scroll-fade-up").each(function () {
        const this_position = $(this).offset().top;
        if (fade_position > this_position) {
          $(this).css({ opacity: 1, transform: "translateY(0)" });
        }
      });
    });
  
    // 左右スライドアニメーション
    $('.detail-group').each(function (index) {
      const flex = $(this).find('.detail-flex');
      flex.addClass(index % 2 === 0 ? 'slide-left' : 'slide-right');
    });
    $(window).on('scroll', function () {
      $('.detail-flex').each(function () {
        const scroll = $(window).scrollTop();
        const offset = $(this).offset().top;
        const windowHeight = $(window).height();
        if (scroll > offset - windowHeight + 100) {
          $(this).addClass('active');
        }
      });
    }).trigger('scroll');
  
    // CONTACT タイピング & SNS表示
    if ($('.contact').length > 0) {
      function typeText($el, delay = 0) {
        const text = $el.text().trim();
        $el.text('');
        setTimeout(() => {
          let i = 0;
          const timer = setInterval(() => {
            $el.text(text.substring(0, i + 1));
            i++;
            if (i >= text.length) {
              clearInterval(timer);
              $el.css('border-right', 'none');
            }
          }, 100);
        }, delay);
      }
  
      const typingEls = $('.typing');
      const snsEls = $('.sns a');
      let typingStarted = false;
  
      $(window).on('scroll', function () {
        const scroll = $(window).scrollTop();
        const windowHeight = $(window).height();
        const contactSection = $('.contact');
        const offset = contactSection.offset().top;
        const contactBottom = offset + contactSection.outerHeight();
        const inView = scroll + windowHeight > offset && scroll < contactBottom;
  
        if (!typingStarted && inView) {
          typingStarted = true;
          typingEls.each(function (index) {
            typeText($(this), index * 900);
          });
          setTimeout(() => {
            snsEls.each(function (index) {
              setTimeout(() => {
                $(this).addClass('pop');
              }, index * 200);
            });
          }, typingEls.length * 1000 + 500);
        }
      });
    }
  });

  // ===== metaleaf.html 用スクリプト =====
  if (document.querySelector('.feature-box') || document.querySelector('.voice-card')) {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    const voiceCards = document.querySelectorAll('.voice-card');
    const elements = [
      ...document.querySelectorAll('.feature-box, .event-box, .voice-grid, .explanation h3, .explanation p'),
      ...voiceCards
    ];

    elements.forEach(el => observer.observe(el));

    // voice card effects
    voiceCards.forEach((card, index) => {
      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate');
            }, index * 200);
          }
        });
      }, observerOptions);
      cardObserver.observe(card);

      card.addEventListener('mouseenter', () => {
        if (card.classList.contains('animate')) {
          card.style.transform = 'translateZ(50px)';
          card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.3)';
          voiceCards.forEach(other => {
            if (other !== card && other.classList.contains('animate')) {
              other.style.transform = 'translateZ(-10px) scale(0.98)';
              other.style.opacity = '0.7';
            }
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateZ(0)';
        card.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
        voiceCards.forEach(other => {
          if (other.classList.contains('animate')) {
            other.style.transform = 'translateZ(0) scale(1)';
            other.style.opacity = '1';
          }
        });
      });

      card.addEventListener('click', () => {
        if (card.classList.contains('animate')) {
          card.style.transform = 'translateZ(60px) scale(1.02)';
          setTimeout(() => {
            card.style.transform = 'translateZ(50px)';
          }, 200);
        }
      });
    });

    // パララックス（quali-tas風）
    let ticking = false;
    function updateParallax() {
      const scrollY = window.scrollY;
      voiceCards.forEach((card, index) => {
        const speed = 0.3 + index * 0.1;
        const yPos = -(scrollY * speed);
        card.style.setProperty('--parallax-y', `${yPos}px`);
      });
      ticking = false;
    }

    function requestTick() {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }

    window.addEventListener('scroll', requestTick);

    // ナビリンクと矢印のスムーススクロール
    document.querySelectorAll('nav a[href^="#"], .scroll-arrow').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        const target = el.getAttribute('href') || '.explanation';
        const section = document.querySelector(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
  
  // ===== schedule.html 用スクリプト（sun/moon） =====
  document.addEventListener("DOMContentLoaded", () => {
    const sun = document.querySelector('.move-sun');
    const moon = document.querySelector('.move-moon');
  
    const sunStart = document.querySelector('[data-time="6:00"]')?.offsetTop -500 || 0;
    const sunEnd = document.querySelector('[data-time="20:00"]')?.offsetTop ?? 1000;
    const moonStart = document.querySelector('[data-time="16:00"]')?.offsetTop ?? 1200;
    const moonEnd = document.querySelector('[data-time="1:00"]')?.offsetTop +1800 || 1800;
  
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
  
      const width = window.innerWidth;
      const height = window.innerHeight;
  
      
      // 太陽
    if (sun && scrollY >= sunStart && scrollY <= sunEnd) {
        const progress = (scrollY - sunStart) / (sunEnd - sunStart);
        const angle = progress * Math.PI;
    
        // 画面サイズに応じて動きを調整
        let radius, centerY;
        if (width <= 430) {
            radius = 160;
            centerY = height - 200;
        } else if (width <= 1024) {
            radius = 450;
            centerY = height + 80;
        } else {
            radius = 700;
            centerY = height + 50;
        }

        const centerX = width / 2;
        const sunX = centerX - radius * Math.cos(angle);
        const sunY = centerY - radius * Math.sin(angle);

        sun.style.left = `${sunX}px`;
        sun.style.top = `${sunY}px`;
        sun.style.opacity = 1;
        } else if (sun) {
        sun.style.opacity = 0;
        }
    
    // 月
    if (moon && scrollY >= moonStart && scrollY <= moonEnd) {
        const progress = (scrollY - moonStart) / (moonEnd - moonStart);
        const angle = progress * Math.PI;
    
        // 画面サイズに応じて動きを調整
        let radius, centerY;
        if (width <= 430) {
            radius = 300;
            centerY = height - 200;
        } else if (width <= 1024) {
            radius = 650;
            centerY = height + 220;
        } else {
            radius = 900;
            centerY = height + 250;
        }

        const centerX = width / 2;
        const moonX = centerX - radius * Math.cos(angle);
        const moonY = centerY - radius * Math.sin(angle);

        moon.style.left = `${moonX}px`;
        moon.style.top = `${moonY}px`;
        moon.style.opacity = 1;
        } else if (moon) {
        moon.style.opacity = 0;
        }
  
      // mainvisual inView 判定（今後追加用）
      const mainVisual = document.querySelector('.mainvisual');
      if (mainVisual) {
        const rect = mainVisual.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        // console.log('mainvisual in view:', inView);
      }
    });
  
    // 星の生成
    const container = $('.night-section .stars-container');
    if (container.length > 0) {
      const starCount = 80;
      for (let i = 0; i < starCount; i++) {
        const star = $('<div class="star"></div>');
        const size = Math.random() * 4 + 2;
  
        star.css({
          width: size + 'px',
          height: size + 'px',
          top: Math.random() * 100 + '%',
          left: Math.random() * 100 + '%'
        });
  
        container.append(star);
      }
    }
});
  