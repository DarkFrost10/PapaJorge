$(document).ready(function() {
  let envelopeOpened = false;

  // ========== CUENTA REGRESIVA HASTA NAVIDAD ==========
  let timerInterval = null;

  function getNextChristmas() {
    const now = new Date();
    let year = now.getFullYear();
    let christmas = new Date(year, 11, 25, 0, 0, 0);
    if (now > christmas) {
      christmas = new Date(year + 1, 11, 25, 0, 0, 0);
    }
    return christmas;
  }

  function updateTimer() {
    const now = new Date();
    const target = getNextChristmas();
    const diff = target - now;

    if (diff <= 0) {
      $('#timer-dias').text('0');
      $('#timer-horas').text('00');
      $('#timer-minutos').text('00');
      $('#timer-segundos').text('00');
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const dias = Math.floor(totalSeconds / 86400);
    const horas = Math.floor((totalSeconds % 86400) / 3600);
    const minutos = Math.floor((totalSeconds % 3600) / 60);
    const segundos = totalSeconds % 60;

    $('#timer-dias').text(dias);
    $('#timer-horas').text(String(horas).padStart(2, '0'));
    $('#timer-minutos').text(String(minutos).padStart(2, '0'));
    $('#timer-segundos').text(String(segundos).padStart(2, '0'));
  }

  function startTimer() {
    updateTimer();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
  }

  $(document).on('click', '.timer-box', function() {
    $(this).addClass('active');
    const $box = $(this);
    setTimeout(function() {
      $box.removeClass('active');
    }, 800);
  });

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

      startTimer();
      setTimeout(function() {
        $('#timer-container').addClass('visible moved-up');
      }, 300);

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

  // ========== PARTÍCULAS DE CELEBRACIÓN (RESTAURADAS) ==========
  function createCelebrationParticles() {
    const colors = ['#d4af37', '#f5d76e', '#ffffff', '#b8860b'];
    const symbols = ['❄', '✦', '★', '🎄'];

    for (let i = 0; i < 30; i++) {
      setTimeout(function() {
        const $p = $('<div class="particle">' +
          symbols[Math.floor(Math.random() * symbols.length)] + '</div>');

        $p.css({
          left: Math.random() * 100 + 'vw',
          top: '100vh',
          color: colors[Math.floor(Math.random() * colors.length)],
          position: 'fixed',
          fontSize: (0.8 + Math.random() * 1) + 'rem',
          zIndex: 99
        });

        $('body').append($p);

        $p.animate({ top: '-10vh', opacity: 0 }, {
          duration: 3000 + Math.random() * 2000,
          easing: 'linear',
          complete: function() { $(this).remove(); }
        });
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