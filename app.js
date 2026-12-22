/* =========================================================
   INVITACIÓN GENARO — 4 AÑOS (HÉROES EN PIJAMAS)
   Interacciones, estrellas, confeti, countdown, música, RSVP
   ========================================================= */

(() => {
  'use strict';

  const EVENT_DATE = new Date('2027-01-19T19:00:00-03:00');
  const WHATSAPP_NUMBER = '5493876054172';

  // Lock scroll while splash is visible
  document.body.classList.add('locked');

  // Optional personalized greeting via ?para=Familia+Perez
  const params = new URLSearchParams(window.location.search);
  const para = params.get('para');
  if (para) {
    const greetingEl = document.getElementById('guest-greeting');
    if (greetingEl) {
      greetingEl.textContent = `¡Hola ${para.trim()}! Recibiste una invitación de`;
    }
  }

  /* -------------------------------------------------------
     1. ANIMATED STARFIELD BACKGROUND
     ------------------------------------------------------- */
  const starsCanvas = document.getElementById('stars-canvas');
  const sCtx = starsCanvas.getContext('2d');
  let stars = [];

  function resizeStars() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 11000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height * 0.85,
      r: Math.random() * 1.8 + 0.6,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.005,
      color: ['#ffffff', '#a5f3fc', '#fde047'][Math.floor(Math.random() * 3)]
    }));
  }

  function animateStars() {
    sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
    for (const s of stars) {
      s.alpha += s.speed;
      if (s.alpha >= 1 || s.alpha <= 0.15) s.speed *= -1;
      sCtx.globalAlpha = Math.max(0.15, Math.min(1, s.alpha));
      sCtx.fillStyle = s.color;
      sCtx.beginPath();
      sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      sCtx.fill();
    }
    sCtx.globalAlpha = 1;
    requestAnimationFrame(animateStars);
  }

  resizeStars();
  animateStars();
  window.addEventListener('resize', resizeStars);

  /* -------------------------------------------------------
     2. HERO CONFETTI ENGINE (PJ MASKS COLORS)
     ------------------------------------------------------- */
  const confettiCanvas = document.getElementById('confetti-canvas');
  const cCtx = confettiCanvas.getContext('2d');
  let particles = [];
  let confettiRunning = false;
  const HERO_COLORS = ['#00d4ff', '#ff335c', '#2be676', '#ffd43b', '#ffffff'];

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function launchConfetti(amount = 95, originY = 0.35) {
    const cx = confettiCanvas.width / 2;
    const cy = confettiCanvas.height * originY;
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      particles.push({
        x: cx + (Math.random() - 0.5) * 140,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: Math.random() * 7 + 4,
        color: HERO_COLORS[Math.floor(Math.random() * HERO_COLORS.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        life: 1,
        shape: Math.random() > 0.45 ? 'rect' : 'circle'
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.life > 0.02 && p.y < confettiCanvas.height + 30);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // gravity
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= 0.008;

      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.life);
      cCtx.translate(p.x, p.y);
      cCtx.rotate((p.rot * Math.PI) / 180);
      cCtx.fillStyle = p.color;
      if (p.shape === 'rect') {
        cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      } else {
        cCtx.beginPath();
        cCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        cCtx.fill();
      }
      cCtx.restore();
    }

    if (particles.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiRunning = false;
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* -------------------------------------------------------
     3. MUSIC PLAYER (MP3 + HEROIC SYNTH FALLBACK)
     ------------------------------------------------------- */
  const bgAudio = document.getElementById('bg-audio');
  const musicBtn = document.getElementById('music-btn');
  let isPlaying = false;
  let useSynthFallback = false;
  let synthCtx = null;
  let synthTimer = null;

  // Cheerful upbeat hero melody fallback if MP3 is not yet placed in assets/audio/
  const HERO_NOTES = [
    [523.25, 0.16], [659.25, 0.16], [783.99, 0.22], [1046.5, 0.34],
    [783.99, 0.16], [1046.5, 0.42], [0, 0.18],
    [587.33, 0.16], [739.99, 0.16], [880.0, 0.22], [783.99, 0.42], [0, 0.25]
  ];

  function playSynthLoop() {
    if (!synthCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      synthCtx = new AudioCtx();
    }
    if (synthCtx.state === 'suspended') synthCtx.resume();

    let idx = 0;
    const nextNote = () => {
      if (!isPlaying || !useSynthFallback) return;
      const [freq, dur] = HERO_NOTES[idx % HERO_NOTES.length];
      idx++;
      if (freq > 0) {
        const osc = synthCtx.createOscillator();
        const gain = synthCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, synthCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, synthCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, synthCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(synthCtx.destination);
        osc.start();
        osc.stop(synthCtx.currentTime + dur + 0.02);
      }
      synthTimer = setTimeout(nextNote, dur * 1000);
    };
    nextNote();
  }

  function stopSynth() {
    if (synthTimer) {
      clearTimeout(synthTimer);
      synthTimer = null;
    }
  }

  async function startMusic() {
    try {
      bgAudio.volume = 0.65;
      await bgAudio.play();
      isPlaying = true;
      useSynthFallback = false;
      musicBtn.classList.add('playing');
    } catch {
      // If MP3 file is missing or blocked, use gentle upbeat hero synth
      useSynthFallback = true;
      isPlaying = true;
      musicBtn.classList.add('playing');
      playSynthLoop();
    }
  }

  function pauseMusic() {
    isPlaying = false;
    musicBtn.classList.remove('playing');
    bgAudio.pause();
    stopSynth();
  }

  musicBtn.addEventListener('click', () => {
    if (isPlaying) pauseMusic();
    else startMusic();
  });

  /* -------------------------------------------------------
     4. SPLASH OPEN & REVEAL ANIMATIONS
     ------------------------------------------------------- */
  const splash = document.getElementById('splash');
  const openBtn = document.getElementById('open-invite-btn');
  const inviteMain = document.getElementById('invite-main');
  const floatingControls = document.getElementById('floating-controls');
  const catboyVideo = document.getElementById('catboy-video');

  function openInvitation() {
    splash.classList.add('hide');
    document.body.classList.remove('locked');
    inviteMain.setAttribute('aria-hidden', 'false');
    floatingControls.classList.add('show');
    floatingControls.setAttribute('aria-hidden', 'false');

    launchConfetti(110, 0.35);
    startMusic();

    if (catboyVideo) {
      catboyVideo.play().catch(() => {});
    }

    // Trigger scroll reveal observer
    initRevealObserver();
  }

  openBtn.addEventListener('click', openInvitation);

  document.getElementById('confetti-btn').addEventListener('click', () => {
    launchConfetti(85, 0.55);
  });

  document.getElementById('video-portal').addEventListener('click', () => {
    launchConfetti(60, 0.32);
  });

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* -------------------------------------------------------
     5. LIVE COUNTDOWN
     ------------------------------------------------------- */
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');
  const cdGrid = document.getElementById('countdown-grid');
  const cdDone = document.getElementById('countdown-done');

  const pad2 = (n) => String(n).padStart(2, '0');

  function updateCountdown() {
    const diff = EVENT_DATE.getTime() - Date.now();
    if (diff <= 0) {
      cdGrid.classList.add('hidden');
      cdDone.classList.remove('hidden');
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    elDays.textContent = pad2(days);
    elHours.textContent = pad2(hours);
    elMins.textContent = pad2(mins);
    elSecs.textContent = pad2(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------
     6. DOWNLOAD .ICS CALENDAR FILE (APPLE / OUTLOOK)
     ------------------------------------------------------- */
  document.getElementById('download-ics-btn').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Invitacion Genaro//ES',
      'BEGIN:VEVENT',
      'DTSTART:20270119T220000Z',
      'DTEND:20270120T010000Z',
      'SUMMARY:Cumple de 4 años de Genaro 🎂',
      'DESCRIPTION:¡Te espero para festejar mis 4 años! Temática Héroes en Pijamas.',
      'LOCATION:Salón Punto Diversión, Marcelo T. de Alvear 427, A4400 Salta',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cumple-genaro-4-anios.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  /* -------------------------------------------------------
     7. PHOTO GALLERY CAROUSEL & LIGHTBOX
     ------------------------------------------------------- */
  const track = document.getElementById('carousel-track');
  const cards = Array.from(track.querySelectorAll('.polaroid'));
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('gal-prev');
  const nextBtn = document.getElementById('gal-next');

  // Create indicator dots
  const dots = cards.map((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
    return dot;
  });

  function updateActiveDot() {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === closestIdx));
  }

  track.addEventListener('scroll', updateActiveDot, { passive: true });

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -track.clientWidth * 0.78, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: track.clientWidth * 0.78, behavior: 'smooth' });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  let lbIndex = 0;

  function showLightbox(index) {
    lbIndex = (index + cards.length) % cards.length;
    const card = cards[lbIndex];
    const img = card.querySelector('img');
    const cap = card.querySelector('figcaption');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap.textContent;
    lightbox.classList.remove('hidden');
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => showLightbox(idx));
  });

  document.getElementById('lb-close').addEventListener('click', () => {
    lightbox.classList.add('hidden');
  });
  document.getElementById('lb-prev').addEventListener('click', () => showLightbox(lbIndex - 1));
  document.getElementById('lb-next').addEventListener('click', () => showLightbox(lbIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
  });

  /* -------------------------------------------------------
     8. WHATSAPP RSVP FORM
     ------------------------------------------------------- */
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpName = document.getElementById('rsvp-name');
  const rsvpNote = document.getElementById('rsvp-note');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = rsvpName.value.trim();
    if (!name) {
      rsvpName.classList.add('input-error');
      rsvpName.focus();
      return;
    }
    rsvpName.classList.remove('input-error');

    const note = rsvpNote.value.trim();
    let msg = `¡Hola! Confirmo asistencia al cumple de 4 años de Genaro 🎂⚡.\nNombre: ${name}`;
    if (note) {
      msg += `\nMensaje: ${note}`;
    }

    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  rsvpName.addEventListener('input', () => {
    rsvpName.classList.remove('input-error');
  });
})();
