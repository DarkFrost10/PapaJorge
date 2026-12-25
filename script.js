$(document).ready(function() {
  let envelopeOpened = false;

  // ========== GENERAR ESTRELLAS DE FONDO ==========
  function createStars() {
    const $container = $('#stars-container');
    const count = 40;

    for (let i = 0; i < count; i++) {
      const size = 6 + Math.random() * 16;
      const top  = Math.random() * 100;
      const left = Math.random() * 100;
      const delay = (Math.random() * 4).toFixed(2);
      const duration = (2.5 + Math.random() * 2.5).toFixed(2);

      const $star = $(`
        <div class="star" style="
          top: ${top}%;
          left: ${left}%;
          width: ${size}px;
          height: ${size}px;
          animation-delay: ${delay}s;
          animation-duration: ${duration}s;
        ">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0 
                     C52 35 65 48 100 50 
                     C65 52 52 65 50 100 
                     C48 65 35 52 0 50 
                     C35 48 48 35 50 0 Z" 
                  fill="currentColor"/>
          </svg>
        </div>
      `);

      $container.append($star);
    }
  }

  createStars();

  // ========== BOTÓN DE REGALO ==========
  $('#open-gift').on('click', function() {
    const $btn = $(this);

    $btn.css('transform', 'scale(0.9)');
    setTimeout(function() {
      $btn.css('transform', 'scale(1.1)');
    }, 150);

    setTimeout(function() {
      $('#lock-screen').addClass('unlocked');

      setTimeout(function() {
        $('#envelope-container').addClass('visible');
      }, 400);
    }, 600);
  });

  // ========== ABRIR SOBRE ==========
  $('#wax-seal').on('click', function(e) {
    e.stopPropagation();
    if (envelopeOpened) return;
    envelopeOpened = true;

    const $seal = $(this);
    const $flap = $('.envelope-flap');

    $seal.addClass('opening');

    setTimeout(function() {
      $flap.css('transform', 'rotateX(180deg)');
    }, 300);

    setTimeout(function() {
      showCard();
    }, 1200);
  });

  // ========== MOSTRAR CARTA ==========
  function showCard() {
    const $card = $('#card');

    $('.valentines-day').fadeOut(300);

    $card.addClass('show');

    $card.css({
      transform: 'translate(-50%, -50%) scale(0.1)',
      opacity: 0
    });

    $card.animate({ opacity: 1 }, {
      duration: 1200,
      step: function(now) {
        const scale = 0.1 + (now * 0.9);
        const wobble = 1 + Math.sin(now * Math.PI * 3) * 0.03 * (1 - now);
        $(this).css('transform',
          'translate(-50%, -50%) scale(' + (scale * wobble) + ')'
        );
      },
      complete: function() {
        $(this).css('transform', 'translate(-50%, -50%) scale(1)');
        createCelebrationParticles();
      }
    });
  }

  // ========== PARTÍCULAS DE CELEBRACIÓN ==========
  function createCelebrationParticles() {
    const colors = ['#d4af37', '#f5d76e', '#ffffff', '#b8860b'];
    const symbols = ['❄', '✦', '★', '🎄'];
    const vh = window.innerHeight;

    for (let i = 0; i < 30; i++) {
      setTimeout(function() {
        const $p = $('<div class="particle">' +
          symbols[Math.floor(Math.random() * symbols.length)] + '</div>');

        $p.css({
          left: Math.random() * 100 + 'vw',
          top: vh + 'px',
          color: colors[Math.floor(Math.random() * colors.length)],
          fontSize: (0.8 + Math.random() * 1) + 'rem'
        });

        $('body').append($p);

        const duration = 3000 + Math.random() * 2000;

        $p.animate(
          { top: (-vh * 0.1) + 'px', opacity: 0 },
          {
            duration: duration,
            easing: 'linear',
            complete: function() { $(this).remove(); }
          }
        );
      }, i * 100);
    }
  }

  // Efecto de hover en el sobre
  $('.valentines-day').on('mouseenter', function() {
    if (!envelopeOpened) {
      $('.envelope').css('transform', 'translateY(-10px)');
    }
  }).on('mouseleave', function() {
    if (!envelopeOpened) {
      $('.envelope').css('transform', 'translateY(0)');
    }
  });
});