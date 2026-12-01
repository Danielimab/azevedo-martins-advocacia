/* ==========================================================================
   Azevedo & Martins Advocacia — Projeto demonstrativo
   Interações: menu mobile, header, link ativo, animações, contadores,
   FAQ (acordeão), máscara de telefone e validação do formulário.
   ========================================================================== */
(() => {
  'use strict';
  document.documentElement.classList.remove('no-js');

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Aviso demonstrativo ---------- */
  const demoBar = $('#demoBar');
  $('#demoClose')?.addEventListener('click', () => demoBar.classList.add('is-hidden'));

  /* ---------- Menu mobile ---------- */
  const header = $('#header');
  const nav = $('#nav');
  const toggle = $('#menuToggle');

  const setMenu = (open) => {
    // posiciona o menu logo abaixo do header (que pode estar abaixo do aviso)
    nav.style.setProperty('--nav-top', `${header.getBoundingClientRect().bottom}px`);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && nav.classList.contains('is-open')) setMenu(false);
  });

  /* ---------- Header ao rolar + botão flutuante ---------- */
  const whatsFloat = $('.whatsapp-float');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 20);
    whatsFloat.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Link ativo conforme a seção ---------- */
  const navLinks = $$('.nav__link');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', active);
        active ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- Animação de entrada ---------- */
  const revealEls = $$('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    // pequeno atraso em cascata para elementos irmãos
    revealEls.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 80}ms`;
      revealObserver.observe(el);
    });
  }

  /* ---------- Contadores ---------- */
  const formatNumber = (n) => n.toLocaleString('pt-BR');
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion) { el.textContent = formatNumber(target) + suffix; return; }
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(Math.round(target * eased)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => counterObserver.observe(el));

  /* ---------- FAQ / Acordeão ---------- */
  const triggers = $$('.accordion__trigger');
  const closeItem = (btn) => {
    btn.setAttribute('aria-expanded', 'false');
    $(`#${btn.getAttribute('aria-controls')}`).hidden = true;
    btn.closest('.accordion__item').classList.remove('is-open');
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      triggers.forEach(closeItem); // mantém apenas um item aberto
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        $(`#${btn.getAttribute('aria-controls')}`).hidden = false;
        btn.closest('.accordion__item').classList.add('is-open');
      }
    });
  });

  /* ---------- Máscara de telefone ---------- */
  const phone = $('#telefone');
  phone.addEventListener('input', () => {
    const d = phone.value.replace(/\D/g, '').slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 6) {
      const split = d.length === 11 ? 7 : 6;
      out = `(${d.slice(0, 2)}) ${d.slice(2, split)}-${d.slice(split)}`;
    }
    phone.value = out;
  });

  /* ---------- Validação do formulário ---------- */
  const form = $('#contactForm');
  const feedback = $('#formFeedback');

  const rules = {
    nome: (v) => v.trim().length >= 3 || 'Informe seu nome completo.',
    telefone: (v) => v.replace(/\D/g, '').length >= 10 || 'Informe um telefone válido com DDD.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Informe um e-mail válido.',
    area: (v) => v !== '' || 'Selecione a área de interesse.',
    mensagem: (v) => v.trim().length >= 10 || 'Descreva sua situação (mínimo de 10 caracteres).',
    lgpd: (_, el) => el.checked || 'É necessário aceitar o uso dos dados.',
  };

  const validateField = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const result = rule(el.value, el);
    const field = el.closest('.field');
    const errorEl = $('.field__error', field);
    const valid = result === true;
    field.classList.toggle('has-error', !valid);
    el.setAttribute('aria-invalid', String(!valid));
    errorEl.textContent = valid ? '' : result;
    return valid;
  };

  $$('input, select, textarea', form).forEach((el) => {
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.closest('.field').classList.contains('has-error')) validateField(el);
    });
    el.addEventListener('change', () => validateField(el));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = $$('input, select, textarea', form);
    const results = fields.map(validateField);
    feedback.className = 'form__feedback';

    if (results.includes(false)) {
      feedback.textContent = 'Verifique os campos destacados.';
      feedback.classList.add('is-error');
      fields[results.indexOf(false)].focus();
      return;
    }

    // Projeto demonstrativo: nenhum dado é enviado.
    // Em produção, aqui entraria um fetch() para um back-end ou serviço de formulários.
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {
      const firstName = form.nome.value.trim().split(' ')[0];
      feedback.textContent = `Obrigado, ${firstName}! Esta é uma demonstração: nenhum dado foi enviado.`;
      feedback.classList.add('is-success');
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Enviar mensagem';
    }, 900);
  });

  /* ---------- Ano no rodapé ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
