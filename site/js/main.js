/* Portella Neves Advocacia — interações da landing */
(function () {
  'use strict';

  var html = document.documentElement;
  var WA = '5591984033430';

  /* Planilha Google + e-mail: URL do app da Web do Apps Script (termina em /exec).
     Vazio = o formulário funciona só com o WhatsApp, como antes.
     Instalação: integracao-planilha/COMO-CONFIGURAR.md */
  var PLANILHA_URL = 'https://script.google.com/macros/s/AKfycbyNCE2fZ24nIZJ3_WlyLc7WyZsq4tGUYat8_5AOpqzPRVFXfTaV7c8MAtX8HaYYMdHA/exec';

  /* ---------- Rastreamento: eventos de conversão ----------
     As tags base (GA4, Google Ads, Meta Pixel) ficam no <head>.
     Formulário enviado → GA4 generate_lead + Google Ads "Enviar formulário de lead" + Meta Lead
     Clique no WhatsApp/telefone → GA4 whatsapp_click/phone_click + Google Ads "Contato" + Meta Contact
     O mesmo event_id vai para o Pixel e para a API de Conversões (Apps Script): a Meta deduplica. */
  var ADS_LEAD = 'AW-18438890219/wsbSCMOf8fccEOvFrNhE';
  var ADS_CONTATO = 'AW-18438890219/MJQSCNC78fccEOvFrNhE';
  function gt() { if (typeof window.gtag === 'function') window.gtag.apply(window, arguments); }
  function fb() { if (typeof window.fbq === 'function') window.fbq.apply(window, arguments); }
  function novoId(prefixo) { return prefixo + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); }
  function lerCookie(nome) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + nome + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* O antigo botão de animações foi removido: descarta a preferência que tenha ficado salva. */
  try { localStorage.removeItem('pn-motion'); } catch (e) {}

  /* ---------- Cabeçalho: compacta ao rolar, recolhe ao descer e volta ao subir ---------- */
  var topo = $('#topo'), refY = window.scrollY, agendado = false;
  function atualizaTopo() {
    agendado = false;
    var y = window.scrollY;
    topo.classList.toggle('is-solido', y > 24);
    if (html.classList.contains('menu-aberto') || y < 480) { topo.classList.remove('is-oculto'); refY = y; return; }
    if (Math.abs(y - refY) > 10) { topo.classList.toggle('is-oculto', y > refY); refY = y; }
  }
  atualizaTopo();
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizaTopo); }
  }, { passive: true });
  topo.addEventListener('focusin', function () { topo.classList.remove('is-oculto'); });

  /* ---------- Menu mobile ---------- */
  var burger = $('.burger'), menu = $('#menu');
  var fundo = [$('main'), $('.rodape'), $('.wa-flut')];
  $$('.menu__nav a').forEach(function (a, i) { a.style.setProperty('--i', i); });

  function setMenu(open, devolveFoco) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    html.classList.toggle('menu-aberto', open);
    fundo.forEach(function (el) { if (el) el.inert = open; });
    if (open) {
      topo.classList.remove('is-oculto');
      menu.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('is-on'); }); });
      setTimeout(function () { var p = $('.menu__nav a'); if (p) p.focus({ preventScroll: true }); }, 90);
    } else {
      menu.classList.remove('is-on');
      setTimeout(function () { if (!menu.classList.contains('is-on')) menu.hidden = true; }, 420);
      if (devolveFoco) burger.focus();
    }
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true', true); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false, false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && html.classList.contains('menu-aberto')) setMenu(false, true); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1080 && html.classList.contains('menu-aberto')) setMenu(false, false); });

  /* ---------- Revelação ao rolar ---------- */
  /* escalonamento entre irmãos que entram juntos (data-stagger = passo em segundos) */
  $$('[data-stagger]').forEach(function (g) {
    var passo = parseFloat(g.getAttribute('data-stagger')) || 0.1;
    $$('.rv', g).forEach(function (el, i) { if (i) el.style.transitionDelay = (i * passo).toFixed(2) + 's'; });
  });

  var alvos = $$('.rv, [data-io]');
  function revela(el) {
    el.classList.add('is-in');
    /* depois da entrada, limpa o atraso para não retardar os efeitos de hover */
    if (el.style.transitionDelay) setTimeout(function () { el.style.transitionDelay = ''; }, 2000);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { revela(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    alvos.forEach(function (el) { io.observe(el); });
  } else {
    alvos.forEach(revela);
  }
  window.PN_PRONTO = true;   /* desarma o fallback do <head> que mostraria tudo */

  /* ---------- Navegação ativa ---------- */
  var links = $$('.nav a');
  if ('IntersectionObserver' in window && links.length) {
    var mapa = {};
    links.forEach(function (a) { mapa[a.getAttribute('href').slice(1)] = a; });
    var ioNav = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var a = mapa[en.target.id];
        if (a && en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove('is-ativo'); });
          a.classList.add('is-ativo');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { ioNav.observe(s); });
  }

  /* ---------- WhatsApp flutuante: aparece após o hero ---------- */
  var flut = $('.wa-flut'), hero = $('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (ents) {
      flut.classList.toggle('is-on', !ents[0].isIntersecting);
    }, { threshold: 0.15 }).observe(hero);
  } else { flut.classList.add('is-on'); }

  var msgPadrao = 'Olá, equipe Portella Neves. Vim pelo site e gostaria de mais informações sobre a atuação condominial do escritório.';
  $$('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msgPadrao); });

  /* ---------- Política de privacidade ---------- */
  var priv = $('#priv');
  $$('[data-priv]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (priv.showModal) priv.showModal(); else priv.setAttribute('open', '');
    });
  });
  $$('[data-priv-close]').forEach(function (b) { b.addEventListener('click', function () { priv.close ? priv.close() : priv.removeAttribute('open'); }); });
  priv.addEventListener('click', function (e) { if (e.target === priv) priv.close(); });

  /* ---------- Origem da visita (UTM / ID de clique) ----------
     Guardada na sessão para acompanhar o contato até o envio do formulário. */
  var origem = {};
  try { origem = JSON.parse(sessionStorage.getItem('pn-origem') || '{}') || {}; } catch (e) { origem = {}; }
  (function () {
    var q = new URLSearchParams(location.search), novo = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      if (q.get(k)) novo[k] = q.get(k).slice(0, 200);
    });
    var clique = q.get('gclid') || q.get('fbclid') || q.get('gbraid') || q.get('wbraid');
    if (clique) novo.clique = clique.slice(0, 200);
    if (q.get('fbclid')) { novo.fbclid = q.get('fbclid').slice(0, 200); novo.fbclidTs = Date.now(); }
    if (Object.keys(novo).length) origem = novo;
    if (!origem.referencia && document.referrer && document.referrer.indexOf(location.host) === -1) {
      origem.referencia = document.referrer.slice(0, 300);
    }
    try { sessionStorage.setItem('pn-origem', JSON.stringify(origem)); } catch (e) {}
  })();

  /* Envia o contato para a planilha (que dispara o e-mail). Não espera resposta:
     o WhatsApp abre na hora e o envio segue em segundo plano. */
  function registraLead(dados) {
    if (!PLANILHA_URL) return;
    var corpo = JSON.stringify(dados);
    try {
      fetch(PLANILHA_URL, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corpo
      }).catch(function () {});
    } catch (e) {
      try { if (navigator.sendBeacon) navigator.sendBeacon(PLANILHA_URL, new Blob([corpo], { type: 'text/plain;charset=utf-8' })); } catch (e2) {}
    }
  }

  /* dados de navegador que melhoram a correspondência na API de Conversões da Meta */
  function dadosMeta() {
    var fbc = lerCookie('_fbc');
    if (!fbc && origem.fbclid) fbc = 'fb.1.' + (origem.fbclidTs || Date.now()) + '.' + origem.fbclid;
    return { fbp: lerCookie('_fbp'), fbc: fbc, ua: navigator.userAgent.slice(0, 400), rastreio: window.PN_RASTREIO ? '1' : '0' };
  }

  /* ---------- Cliques de contato: WhatsApp e telefone = conversão "Contato"; e-mail só no GA4 ---------- */
  function localDoClique(el) {
    if (el.closest('.wa-flut')) return 'botao_flutuante';
    if (el.closest('.menu')) return 'menu_mobile';
    if (el.closest('.canais')) return 'secao_contato';
    if (el.closest('.rodape')) return 'rodape';
    if (el.closest('.form__ok')) return 'formulario_enviado';
    return 'pagina';
  }
  /* ---------- Modal do WhatsApp: captura nome + telefone antes de abrir a conversa ----------
     O clique no WhatsApp nao conta mais conversao; quem conta e o envio deste modal.
     O evento GA4 'whatsapp_click' continua disparando no clique, para medir a diferenca
     entre quem clica e quem de fato entrega os dados. */
  var waDestino = '', waLocal = '';

  (function montaModalWa() {
    var d = document.createElement('dialog');
    d.className = 'wam';
    d.id = 'wam';
    d.setAttribute('aria-labelledby', 'wam-t');
    d.innerHTML =
      '<div class="wam__in">' +
      '<button type="button" class="wam__x" data-wam-close aria-label="Fechar">&times;</button>' +
      '<p class="sobre">WhatsApp</p>' +
      '<h2 id="wam-t">S\u00f3 um momento</h2>' +
      '<p class="wam__texto">Informe seu nome e telefone para que a equipe possa retomar o contato caso a conversa se perca.</p>' +
      '<form class="wam__form" id="wam-form" novalidate>' +
        '<div class="wam__campo" data-wam-campo="nome">' +
          '<label for="wam-nome">Nome completo</label>' +
          '<input id="wam-nome" name="nome" type="text" autocomplete="name" required>' +
          '<p class="wam__erro">Informe seu nome completo.</p>' +
        '</div>' +
        '<div class="wam__campo" data-wam-campo="tel">' +
          '<label for="wam-tel">Telefone / WhatsApp</label>' +
          '<input id="wam-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(91) 90000-0000" required>' +
          '<p class="wam__erro">Informe um telefone com DDD.</p>' +
        '</div>' +
        '<button type="submit" class="btn btn--tinta wam__enviar">Abrir o WhatsApp</button>' +
        '<p class="wam__nota">Ao continuar, voc\u00ea concorda com a <a href="#" data-wam-priv>pol\u00edtica de privacidade</a>.</p>' +
      '</form>' +
      '</div>';
    document.body.appendChild(d);
  })();

  var wam = $('#wam'), wamForm = $('#wam-form'), wamNome = $('#wam-nome'), wamTel = $('#wam-tel');

  wamTel.addEventListener('input', function () {
    var dg = wamTel.value.replace(/\D/g, '').slice(0, 11), f = dg;
    if (dg.length > 2) f = '(' + dg.slice(0, 2) + ') ' + dg.slice(2);
    if (dg.length > 6) f = '(' + dg.slice(0, 2) + ') ' + dg.slice(2, dg.length - 4) + '-' + dg.slice(dg.length - 4);
    wamTel.value = f;
  });

  $$('input', wamForm).forEach(function (i) {
    i.addEventListener('input', function () {
      var c = i.closest('[data-wam-campo]');
      if (c) c.classList.remove('erro');
    });
  });

  function fechaWam() { wam.close ? wam.close() : wam.removeAttribute('open'); }
  $('[data-wam-close]').addEventListener('click', fechaWam);
  wam.addEventListener('click', function (e) { if (e.target === wam) fechaWam(); });
  $('[data-wam-priv]').addEventListener('click', function (e) {
    e.preventDefault();
    fechaWam();
    if (priv.showModal) priv.showModal(); else priv.setAttribute('open', '');
  });

  function abreWam(href, local) {
    waDestino = href.split('?')[0];
    waLocal = local;
    $$('[data-wam-campo]', wamForm).forEach(function (c) { c.classList.remove('erro'); });
    gt('event', 'whatsapp_modal_open', { link_location: local });
    if (wam.showModal) wam.showModal(); else wam.setAttribute('open', '');
    setTimeout(function () { wamNome.focus(); }, 60);
  }

  function marcaWam(campo, erro) {
    var el = $('[data-wam-campo="' + campo + '"]', wamForm);
    el.classList.toggle('erro', erro);
    var inp = $('input', el);
    if (inp) inp.setAttribute('aria-invalid', erro ? 'true' : 'false');
    return !erro;
  }

  wamForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = (wamNome.value || '').trim(), fone = (wamTel.value || '').trim();
    var okNome = marcaWam('nome', nome.split(/\s+/).filter(Boolean).length < 2);
    var okTel = marcaWam('tel', fone.replace(/\D/g, '').length < 10);
    if (!okNome || !okTel) {
      var primeiro = $('.erro', wamForm);
      var foco = primeiro && $('input', primeiro);
      if (foco) foco.focus();
      gt('event', 'whatsapp_modal_error', { link_location: waLocal });
      return;
    }

    var id = novoId('contato');
    gt('set', 'user_data', { phone_number: '+55' + fone.replace(/\D/g, '') });
    gt('event', 'whatsapp_lead', { link_location: waLocal });
    gt('event', 'conversion', { send_to: ADS_CONTATO, transaction_id: id });
    fb('track', 'Contact', { content_name: 'WhatsApp', content_category: waLocal }, { eventID: id });

    /* Mesmo formato do lead do formulário: o Apps Script descarta payloads com outra
       estrutura (era o que acontecia com os antigos { tipo: 'contato' }, que nunca
       chegaram na planilha). Os campos não perguntados no modal vão como "—" e a
       origem fica registrada na coluna "Assunto de interesse". */
    var ondeClicou = {
      botao_flutuante: 'botão flutuante',
      secao_contato: 'seção de contato',
      menu_mobile: 'menu',
      rodape: 'rodapé',
      formulario_enviado: 'tela de confirmação'
    }[waLocal] || waLocal;

    var dados = {
      nome: nome, tel: fone,
      relacao: '—', cidade: '—', assessoria: '—',
      assunto: 'WhatsApp — ' + ondeClicou,
      pagina: location.href.split('#')[0], event_id: id
    };
    Object.keys(origem).forEach(function (k) { dados[k] = origem[k]; });
    var extraW = dadosMeta();
    Object.keys(extraW).forEach(function (k) { dados[k] = extraW[k]; });
    registraLead(dados);

    var msg = 'Ol\u00e1, equipe Portella Neves. Meu nome \u00e9 ' + nome + '. Vim pelo site e gostaria de mais informa\u00e7\u00f5es sobre a atua\u00e7\u00e3o condominial do escrit\u00f3rio.';
    window.open(waDestino + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    fechaWam();
    wamForm.reset();
  });

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var canal = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'whatsapp'
      : /^tel:/.test(href) ? 'telefone'
      : /^mailto:/.test(href) ? 'email' : '';
    if (!canal) return;
    var local = localDoClique(a);
    if (canal === 'email') { gt('event', 'email_click', { link_location: local }); return; }

    if (canal === 'whatsapp') {
      ev.preventDefault();
      ev.stopPropagation();
      gt('event', 'whatsapp_click', { link_location: local });
      abreWam(href, local);
      return;
    }

    var id = novoId('contato');
    gt('event', 'phone_click', { link_location: local });
    gt('event', 'conversion', { send_to: ADS_CONTATO, transaction_id: id });
    fb('track', 'Contact', { content_name: 'Telefone', content_category: local }, { eventID: id });
    var dados = { tipo: 'contato', canal: canal, event_id: id, pagina: location.href.split('#')[0] }, extra = dadosMeta();
    Object.keys(extra).forEach(function (k) { dados[k] = extra[k]; });
    registraLead(dados);
  }, true);

  /* ---------- Formulário → planilha + e-mail + WhatsApp ---------- */
  var form = $('#form'), ok = $('#form-ok');
  var formIniciado = false;
  form.addEventListener('focusin', function () {
    if (formIniciado) return;
    formIniciado = true;
    gt('event', 'lead_form_start', { form_name: 'solicitar_contato' });
  });
  var assunto = $('.form__assunto'), assuntoLbl = $('[data-topic-label]');
  var topico = '';

  function setTopico(t) {
    topico = t || '';
    assunto.hidden = !topico;
    assuntoLbl.textContent = topico;
  }
  $$('[data-topic]').forEach(function (a) { a.addEventListener('click', function () { setTopico(a.getAttribute('data-topic')); }); });
  $('[data-topic-clear]').addEventListener('click', function () { setTopico(''); });

  var tel = $('#f-tel');
  tel.addEventListener('input', function () {
    var d = tel.value.replace(/\D/g, '').slice(0, 11), f = d;
    if (d.length > 2) f = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length > 6) f = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(d.length - 4);
    tel.value = f;
  });

  var outro = $('#f-outro');
  $$('input[name="relacao"]').forEach(function (r) {
    r.addEventListener('change', function () {
      outro.hidden = r.value !== 'Outro' || !r.checked;
      if (!outro.hidden) outro.focus();
    });
  });

  function valor(nome) {
    var el = form.elements[nome];
    if (!el) return '';
    if (el.length !== undefined && el.tagName !== 'INPUT') {
      var c = $('input[name="' + nome + '"]:checked', form);
      return c ? c.value : '';
    }
    return (el.value || '').trim();
  }

  function marca(campo, erro) {
    var el = $('[data-campo="' + campo + '"]', form);
    el.classList.toggle('erro', erro);
    var inp = $('input', el);
    if (inp) inp.setAttribute('aria-invalid', erro ? 'true' : 'false');
    return !erro;
  }

  $$('input', form).forEach(function (i) {
    i.addEventListener('input', function () { var c = i.closest('[data-campo]'); if (c) c.classList.remove('erro'); });
    i.addEventListener('change', function () { var c = i.closest('[data-campo]'); if (c) c.classList.remove('erro'); });
  });

  var ultimaUrl = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = valor('nome'), fone = valor('tel'), rel = valor('relacao'), cid = valor('cidade'), ass = valor('assessoria');
    var v = [
      marca('nome', nome.split(/\s+/).filter(Boolean).length < 2),
      marca('tel', fone.replace(/\D/g, '').length < 10),
      marca('relacao', !rel),
      marca('cidade', cid.length < 2),
      marca('assessoria', !ass)
    ];
    if (v.indexOf(false) !== -1) {
      gt('event', 'lead_form_error', { campos: $$('.erro', form).map(function (c) { return c.getAttribute('data-campo'); }).join(',') });
      var primeiro = $('.erro', form);
      var foco = $('input', primeiro);
      primeiro.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'center' });
      if (foco) foco.focus({ preventScroll: true });
      return;
    }
    var relOpcao = rel;   /* só a opção marcada vai para o GA4 — nunca o texto livre */
    if (rel === 'Outro' && outro.value.trim()) rel = 'Outro — ' + outro.value.trim();

    var linhas = [
      'Olá, equipe Portella Neves. Gostaria de solicitar contato.',
      '',
      '*Nome:* ' + nome,
      '*Telefone/WhatsApp:* ' + fone,
      '*Relação com o condomínio:* ' + rel,
      '*Cidade do condomínio:* ' + cid,
      '*Possui assessoria jurídica recorrente:* ' + ass
    ];
    if (topico) linhas.push('*Assunto de interesse:* ' + topico);
    linhas.push('', '(Enviado pelo site)');

    /* campo-armadilha invisível preenchido = robô: não vai para a planilha nem conta conversão */
    if (!(form.elements.website && form.elements.website.value)) {
      var idLead = novoId('lead');

      /* conversões — telefone vai criptografado pelo próprio Google (conversões otimizadas) */
      gt('set', 'user_data', { phone_number: '+55' + fone.replace(/\D/g, '') });
      gt('event', 'generate_lead', { form_name: 'solicitar_contato', lead_relacao: relOpcao, lead_assessoria: ass, lead_assunto: topico || 'geral' });
      gt('event', 'conversion', { send_to: ADS_LEAD, transaction_id: idLead });
      fb('track', 'Lead', { content_name: 'Formulário de contato', content_category: topico || 'geral' }, { eventID: idLead });

      var lead = { nome: nome, tel: fone, relacao: rel, cidade: cid, assessoria: ass, assunto: topico, pagina: location.href.split('#')[0], event_id: idLead };
      Object.keys(origem).forEach(function (k) { lead[k] = origem[k]; });
      var extra = dadosMeta();
      Object.keys(extra).forEach(function (k) { lead[k] = extra[k]; });
      registraLead(lead);
    }

    ultimaUrl = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(linhas.join('\n'));
    window.open(ultimaUrl, '_blank', 'noopener');
    form.hidden = true;
    ok.hidden = false;
    ok.focus();
  });

  $('[data-wa-retry]').addEventListener('click', function (e) { e.preventDefault(); if (ultimaUrl) window.open(ultimaUrl, '_blank', 'noopener'); });
  $('[data-form-reset]').addEventListener('click', function () {
    form.reset(); outro.hidden = true; setTopico('');
    ok.hidden = true; form.hidden = false;
    $('#f-nome').focus();
  });

  /* ---------- Ano ---------- */
  var ano = $('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Passo a passo da cobrança ----------
     O trilho se preenche conforme a rolagem; cada etapa acende quando o trilho chega nela.
     Com "reduzir movimento", tudo aparece já preenchido. */
  var passos = document.querySelector('[data-passos]');
  if (passos) {
    var lista = passos.querySelector('.passos__lista');
    var itens = [].slice.call(passos.querySelectorAll('.passo'));
    var reduzMov = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pedido = false;
    var atualizaPassos = function () {
      pedido = false;
      var r = lista.getBoundingClientRect(), vh = window.innerHeight;
      /* começa quando o topo da lista passa de 80% da tela e termina quando o fim chega a 55% */
      var p = (vh * 0.8 - r.top) / (r.height + vh * 0.25);
      p = Math.max(0, Math.min(1, p));
      passos.style.setProperty('--p', p.toFixed(3));
      itens.forEach(function (li, i) {
        li.classList.toggle('ativo', p >= i / itens.length + 0.02 || p === 1);
      });
    };
    if (reduzMov) {
      passos.style.setProperty('--p', '1');
      itens.forEach(function (li) { li.classList.add('ativo'); });
    } else {
      var agenda = function () { if (!pedido) { pedido = true; requestAnimationFrame(atualizaPassos); } };
      window.addEventListener('scroll', agenda, { passive: true });
      window.addEventListener('resize', agenda);
      atualizaPassos();
    }
  }

  /* ---------- Páginas de seção ----------
     /recuperacao-de-credito/, /escritorio/ etc. usam o mesmo conteúdo da home.
     Ao abrir uma delas (pelo menu, Google ou anúncio), leva o visitante direto à seção certa. */
  var secoes = {
    '/inadimplencia/': 'atuacao',
    '/recuperacao-de-credito/': 'recuperacao',
    '/assessoria-preventiva/': 'preventivo',
    '/formatos-de-atuacao/': 'formatos',
    '/escritorio/': 'escritorio'
  };
  /* endsWith: funciona também em prévias publicadas numa subpasta (ex.: GitHub Pages) */
  var secaoDaPagina = Object.keys(secoes).filter(function (k) {
    return location.pathname.slice(-k.length) === k;
  }).map(function (k) { return secoes[k]; })[0];
  if (secaoDaPagina && !location.hash) {
    var alvo = document.getElementById(secaoDaPagina);
    if (alvo) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      alvo.scrollIntoView({ block: 'start' });
    }
  }
})();
