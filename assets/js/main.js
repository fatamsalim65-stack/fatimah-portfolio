/* =========================================================
   FATIMAH — Portfolio script
   المحتوى كله يُقرأ من:
     content/site.json      ← بياناتك العامة (النبذة، المهارات، التواصل…)
     content/projects.json  ← المشاريع
   لا تحتاجين لتعديل هذا الملف لإضافة مشروع.
   ========================================================= */
{
  /* ---------- Fixed interface text (Arabic / English) ---------- */
  const T = {
    ar: {
      nav_work: 'الأعمال', nav_about: 'عنّي', nav_contact: 'تواصل', skip: 'تخطي المقدمة',
      nav_process: 'طريقتي', nav_archive: 'الأرشيف', nav_cta: 'تواصل معي', skip_content: 'تخطَّ إلى المحتوى', view_short: 'عرض',
      drag: 'اسحب لتستعرض الأعمال', st_projects: 'مشروعًا', st_cats: 'فئات', st_videos: 'فيديو وموشن', reel: 'مختارات متحركة', video: 'فيديو',
      process_title: 'كيف أعمل', v_grid: 'شبكة', v_list: 'قائمة', archive_title: 'أرشيف بصري', archive_sub: 'لقطات من كل المشاريع. اضغط على أي صورة لفتح مشروعها.',
      cta_work: 'استكشف أعمالي', cta_about: 'تعرّف عليّ', cta_contact: 'تواصل معي', scroll: 'مرّر لمشاهدة الأعمال',
      work_title: 'كل الأعمال', all: 'الكل', view: 'عرض المشروع', no_work: 'لا توجد أعمال في هذه الفئة بعد.',
      about_title: 'نبذة عنّي', skills: 'المهارات', education: 'التعليم', courses: 'الدورات', languages: 'اللغات',
      contact_title: 'لنصنع شيئًا جميلًا معًا', email: 'البريد الإلكتروني', phone: 'الهاتف', city: 'المدينة',
      copy: 'نسخ', copied: 'تم النسخ', to_top: 'العودة للأعلى', projects: 'مشروع',
      back: 'العودة إلى المعرض', prev: 'المشروع السابق', next: 'المشروع التالي',
      category: 'الفئة', type: 'نوع المشروع', year: 'السنة', status: 'الحالة',
      s_idea: 'الفكرة والهدف', s_visual: 'التوجه البصري', s_role: 'دوري والتطبيقات', s_files: 'ملفات مرفقة',
      colors: 'الألوان', fonts: 'الخطوط', role: 'دوري', deliverables: 'التطبيقات المنفذة',
      not_found: 'لم يُعثر على هذا المشروع.', featured: 'مختارات من أعمالي', lang_btn: 'EN', lang_label: 'Switch to English',
      local: 'لعرض الموقع يجب تشغيله عبر خادم ويب (وليس بفتح الملف مباشرة). راجعي ملف <b>تعليمات-الموقع.md</b>، أو شغّلي في مجلد الموقع الأمر:'
    },
    en: {
      nav_work: 'Work', nav_about: 'About', nav_contact: 'Contact', skip: 'Skip intro',
      nav_process: 'Process', nav_archive: 'Archive', nav_cta: 'Get in touch', skip_content: 'Skip to content', view_short: 'View',
      drag: 'Drag to explore', st_projects: 'projects', st_cats: 'categories', st_videos: 'videos & motion', reel: 'Moving highlights', video: 'Video',
      process_title: 'How I work', v_grid: 'Grid', v_list: 'List', archive_title: 'Visual archive', archive_sub: 'Moments from every project. Click any image to open its project.',
      cta_work: 'Explore my work', cta_about: 'About me', cta_contact: 'Get in touch', scroll: 'Scroll to see the work',
      work_title: 'All projects', all: 'All', view: 'View project', no_work: 'No projects in this category yet.',
      about_title: 'About me', skills: 'Skills', education: 'Education', courses: 'Courses', languages: 'Languages',
      contact_title: "Let's make something beautiful", email: 'Email', phone: 'Phone', city: 'City',
      copy: 'Copy', copied: 'Copied', to_top: 'Back to top', projects: 'projects',
      back: 'Back to portfolio', prev: 'Previous project', next: 'Next project',
      category: 'Category', type: 'Project type', year: 'Year', status: 'Status',
      s_idea: 'Idea & goal', s_visual: 'Visual direction', s_role: 'Role & deliverables', s_files: 'Files',
      colors: 'Colours', fonts: 'Typefaces', role: 'My role', deliverables: 'Deliverables',
      not_found: 'Project not found.', featured: 'Selected work', lang_btn: 'ع', lang_label: 'التبديل إلى العربية',
      local: 'The site must be served by a web server (not opened as a file). See <b>تعليمات-الموقع.md</b>, or run this in the site folder:'
    }
  };
  /* Categories: key → label. Add a new one here AND in admin/config.yml */
  const CATS = {
    identity:   { ar: 'هويات بصرية وشعارات', en: 'Identity & logos' },
    campaigns:  { ar: 'حملات وإعلانات',      en: 'Campaigns & ads' },
    social:     { ar: 'تصاميم التواصل الاجتماعي', en: 'Social media' },
    packaging:  { ar: 'تغليف وموكبات',       en: 'Packaging & mockups' },
    motion:     { ar: 'موشن وفيديو',         en: 'Motion & video' },
    typography: { ar: 'تايبوغرافي',          en: 'Typography' }
  };
  const TYPES = {
    personal: { ar: 'مشروع شخصي', en: 'Personal project' },
    training: { ar: 'مشروع تدريبي', en: 'Training project' },
    client:   { ar: 'عمل لعميل', en: 'Client work' }
  };

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };
  let lang = store.get('lang') === 'en' ? 'en' : 'ar';
  const t = k => T[lang][k] ?? k;
  const L = (o, f) => (lang === 'en' && o?.[f + '_en']) ? o[f + '_en'] : (o?.[f] ?? '');   // field with English fallback
  const cat = k => CATS[k]?.[lang] || k;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isProject = document.body.classList.contains('project');
  let SITE = {}, PROJECTS = [];

  /* ---------- Load content ---------- */
  async function load() {
    try {
      const [s, p] = await Promise.all([
        fetch('content/site.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return r.json(); }),
        fetch('content/projects.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return r.json(); })
      ]);
      SITE = s;
      PROJECTS = (p.projects || []).filter(x => x && !x.hidden && x.slug);
    } catch (e) {
      $('#main').innerHTML = `<div class="wrap"><div class="notice">${t('local')}<br><br><code>npx serve .</code> &nbsp;أو&nbsp; <code>python -m http.server</code></div></div>`;
      $('#intro')?.remove();
      document.body.classList.add('ready');
      return false;
    }
    return true;
  }

  /* ---------- Language ---------- */
  function applyLang() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    const b = $('#langBtn'); if (b) { b.textContent = t('lang_btn'); b.setAttribute('aria-label', t('lang_label')); }
  }
  function bindCommon() {
    $('#langBtn')?.addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); render();
      document.body.classList.remove('menu-open');
    });
    const mb = $('#menuBtn');
    mb?.addEventListener('click', () => {
      const o = document.body.classList.toggle('menu-open'); mb.setAttribute('aria-expanded', o);
    });
    document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
    const top = $('#top');
    if (!isProject) {
      const onScroll = () => top.classList.toggle('scrolled', scrollY > 30);
      addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    $('#yr').textContent = new Date().getFullYear();
  }
  function common() {
    applyLang();
    const fn = $('#footName'); if (fn) fn.textContent = L(SITE, 'name');
  }

  /* ---------- Reveal on scroll ---------- */
  let io;
  function reveal(root = document) {
    if (reduce || !('IntersectionObserver' in window)) { root.querySelectorAll('.rv,.card').forEach(e => e.classList.add('in')); return; }
    io ??= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.rv:not(.in),.card:not(.in)').forEach(e => io.observe(e));
  }

  /* =========================================================
     HOME
     ========================================================= */
  let filter = 'all', view = store.get('view') === 'list' ? 'list' : 'grid';
  const thumbOf = p => p.card_image || p.cover;
  const titleOf = p => lang === 'en' ? (p.title_en || p.title) : p.title;
  const subOf = p => lang === 'ar' && p.title_en ? `<span class="lat">${esc(p.title_en)}</span>` : '';
  const pad2 = n => String(n).padStart(2, '0');

  function splitTitle(s) {
    const w = s.trim().split(/\s+/); const n = w.length > 6 ? 3 : 2; const per = Math.ceil(w.length / n); const out = [];
    for (let i = 0; i < w.length; i += per) out.push(w.slice(i, i + per).join(' '));
    return out.map(x => `<span class="ln"><span>${esc(x)}</span></span>`).join('');
  }
  function usedCats() { return Object.keys(CATS).filter(k => PROJECTS.some(p => (p.categories || []).includes(k))); }

  function renderHome() {
    $('#heroTitle').innerHTML = splitTitle(L(SITE, 'hero_title'));
    $('#heroIntro').textContent = L(SITE, 'hero_intro');
    $('#heroTags').innerHTML = (SITE.services_tags || []).map((x, i) => `<li style="transition-delay:${.3 + i * .06}s">${esc(lang === 'en' ? (x.en || x.ar) : x.ar)}</li>`).join('');
    const used = usedCats();
    const nVideos = PROJECTS.reduce((a, p) => a + (p.gallery || []).filter(g => g.type === 'video').length, 0);
    $('#stats').innerHTML = [[PROJECTS.length, t('st_projects')], [used.length, t('st_cats')], [nVideos, t('st_videos')]]
      .filter(x => x[0]).map(([n, l]) => `<div><b>${pad2(n)}</b><small>${esc(l)}</small></div>`).join('');

    // showreel tile: first project that has a card video
    const rp = PROJECTS.find(p => p.card_video) || PROJECTS[0];
    if (rp) $('#reel').innerHTML = rp.card_video && !reduce
      ? `<video src="${esc(rp.card_video)}" muted loop playsinline autoplay preload="metadata" poster="${esc(thumbOf(rp))}"></video><span>${esc(t('reel'))}</span>`
      : `<img src="${esc(thumbOf(rp))}" alt=""><span>${esc(t('reel'))}</span>`;

    // featured rail
    const feat = PROJECTS.filter(p => p.featured).length ? PROJECTS.filter(p => p.featured) : PROJECTS.slice(0, 6);
    $('#rail').innerHTML = feat.map((p, i) => `<a class="slide" href="project.html#${esc(p.slug)}" data-cursor style="--c:${esc(p.accent || '#FF5B35')}">
      <div class="img">${p.card_video && !reduce ? `<video data-src="${esc(p.card_video)}" muted loop playsinline preload="none" poster="${esc(thumbOf(p))}"></video>` : `<img src="${esc(thumbOf(p))}" alt="${esc(titleOf(p))}" loading="lazy">`}<span class="no">${pad2(i + 1)} / ${pad2(feat.length)}</span></div>
      <div class="meta"><h3>${esc(titleOf(p))}${subOf(p)}</h3>${p.year ? `<span class="cats">${esc(p.year)}</span>` : ''}</div>
      <div class="cats">${esc((p.categories || []).map(cat).join(' · '))}</div></a>`).join('');

    // giant marquee
    const items = used.map(k => `<span>${esc(CATS[k][lang])} <em>${esc(lang === 'ar' ? CATS[k].en : 'FATIMAH')}</em></span>`).join('');
    $('#marquee').innerHTML = items + items;

    // filters
    const counts = k => PROJECTS.filter(p => (p.categories || []).includes(k)).length;
    if (filter !== 'all' && !used.includes(filter)) filter = 'all';
    $('#filters').innerHTML = [`<button data-f="all" aria-pressed="${filter === 'all'}">${esc(t('all'))} <sup>${PROJECTS.length}</sup></button>`]
      .concat(used.map(k => `<button data-f="${k}" aria-pressed="${filter === k}">${esc(cat(k))} <sup>${counts(k)}</sup></button>`)).join('');
    renderWorks();

    // process
    $('#steps').innerHTML = (SITE.process || []).map((s, i) => `<li class="rv"><span class="n">${pad2(i + 1)}</span><h3>${esc(lang === 'en' ? (s.en || s.ar) : s.ar)}${lang === 'ar' && s.en ? `<span class="lat">${esc(s.en)}</span>` : ''}</h3><p>${esc(L(s, 'text'))}</p></li>`).join('');
    $('#process').hidden = !(SITE.process || []).length;

    // about
    $('#aboutText').textContent = L(SITE, 'about_text');
    $('#aboutName').textContent = L(SITE, 'name');
    const sk = (SITE.skills || []).filter(x => x.show !== false);
    $('#skills').innerHTML = sk.map(s => `<li>${esc(lang === 'en' ? (s.en || s.ar) : s.ar)}</li>`).join('');
    $('#skills').parentElement.hidden = SITE.show_skills === false || !sk.length;

    // archive: images & videos from every project, interleaved
    const pools = PROJECTS.map(p => (p.gallery || []).filter(g => g.src).slice(0, 8).map(g => ({ g, p })));
    const arch = []; for (let r = 0; arch.length < 24 && pools.some(x => x.length > r); r++) pools.forEach(x => { if (x[r] && arch.length < 24) arch.push(x[r]); });
    $('#masonry').innerHTML = arch.map(({ g, p }) => `<a href="project.html#${esc(p.slug)}" class="rv" data-cursor style="--c:${esc(p.accent || '#FF5B35')}">${g.type === 'video'
      ? `<video data-src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ''} muted loop playsinline preload="none"></video>`
      : `<img src="${esc(g.src.replace(/\.webp$/, '-thumb.webp'))}" onerror="this.onerror=null;this.src='${esc(g.src)}'" alt="${esc(titleOf(p))}" loading="lazy">`}<span>${esc(titleOf(p))}</span></a>`).join('');

    // contact
    const mail = SITE.email || '', ph = SITE.phone || '', intl = SITE.phone_intl || ph;
    $('#mailBig').textContent = mail; $('#mailBig').href = 'mailto:' + mail;
    $('#mailLink').textContent = mail; $('#mailLink').href = 'mailto:' + mail;
    $('#phoneLink').textContent = ph; $('#phoneLink').href = 'tel:' + intl.replace(/\s/g, '');
    $('#social').innerHTML = (SITE.social || []).filter(x => x.url).map(x => `<a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join('');

    requestAnimationFrame(() => document.body.classList.add('ready'));
    reveal(); lazyVideos();
  }

  function renderWorks() {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => (p.categories || []).includes(filter));
    // rows: [l s] [s l] [m m m] … — the last row is tidied so there are no holes
    const rows = [['l', 's'], ['s', 'l'], ['m', 'm', 'm']]; const sizes = []; let r = 0;
    while (sizes.length < list.length) {
      const left = list.length - sizes.length; let row = rows[r % 3];
      if (left < row.length) row = left === 1 ? ['f'] : ['h', 'h'];
      sizes.push(...row); r++;
    }
    $('#works').innerHTML = list.length ? list.map((p, i) => `<a class="card ${sizes[i]}" href="project.html#${esc(p.slug)}" data-cursor style="--c:${esc(p.accent || '#49382F')}">
        <div class="img"><img src="${esc(thumbOf(p))}" alt="${esc(titleOf(p))}" loading="lazy">${p.card_video && !reduce ? `<video data-hover="${esc(p.card_video)}" muted loop playsinline preload="none"></video><span class="vid">${esc(t('video'))}</span>` : ''}</div>
        <div class="meta"><h3><span class="dot"></span>${esc(titleOf(p))}${subOf(p)}</h3>${p.year ? `<span class="yr">${esc(p.year)}</span>` : ''}</div>
        <div class="cats">${esc((p.categories || []).map(cat).join(' · '))}</div></a>`).join('')
      : `<p class="empty">${esc(t('no_work'))}</p>`;
    $('#plist').innerHTML = list.map((p, i) => `<li><a href="project.html#${esc(p.slug)}" style="--c:${esc(p.accent || '#49382F')}" data-img="${esc(thumbOf(p))}">
        <span class="n">${pad2(i + 1)}</span><span class="t">${esc(titleOf(p))}${subOf(p)}</span><span class="c">${esc((p.categories || []).map(cat).join(' · '))}</span></a></li>`).join('');
    $('#works').hidden = view === 'list'; $('#plist').hidden = view !== 'list';
    reveal($('#works'));
  }

  // play videos only while visible (saves data on phones)
  let vio;
  function lazyVideos() {
    if (reduce) return;
    vio ??= new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '120px' });
    document.querySelectorAll('video[data-src]').forEach(v => vio.observe(v));
  }

  function bindHome() {
    $('#filters').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filter = b.dataset.f;
      document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderWorks();
    });
    // grid / list toggle
    document.querySelectorAll('.views button').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.v === view);
      b.addEventListener('click', () => {
        view = b.dataset.v; store.set('view', view);
        document.querySelectorAll('.views button').forEach(x => x.setAttribute('aria-pressed', x === b));
        $('#works').hidden = view === 'list'; $('#plist').hidden = view !== 'list';
        if (view === 'grid') reveal($('#works'));
      });
    });
    // list view: preview image follows the pointer
    const peek = $('#peek'), pimg = peek.querySelector('img');
    $('#plist').addEventListener('pointerover', e => { const a = e.target.closest('a[data-img]'); if (!a) return; if (!pimg.src.endsWith(a.dataset.img)) pimg.src = a.dataset.img; peek.classList.add('on'); });
    $('#plist').addEventListener('pointerleave', () => peek.classList.remove('on'));
    $('#plist').addEventListener('pointermove', e => { peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px'; }, { passive: true });
    // section takes on the colour of the hovered project
    const work = $('#work');
    const tint = c => work.style.setProperty('--tint', c ? `color-mix(in srgb, ${c} 16%, #F8F2E9)` : '');
    work.addEventListener('pointerover', e => { const a = e.target.closest('[style*="--c"]'); tint(a ? a.style.getPropertyValue('--c') : ''); });
    work.addEventListener('pointerleave', () => tint(''));
    // hover-to-play on grid cards
    $('#works').addEventListener('pointerover', e => {
      const c = e.target.closest('.card'); const v = c?.querySelector('video[data-hover]'); if (!v || c.classList.contains('playing')) return;
      if (!v.src) v.src = v.dataset.hover; c.classList.add('playing'); v.play().catch(() => {});
    });
    $('#works').addEventListener('pointerout', e => {
      const c = e.target.closest('.card'); if (!c || c.contains(e.relatedTarget)) return;
      c.classList.remove('playing'); c.querySelector('video')?.pause();
    });
    $('#copyMail').addEventListener('click', async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(SITE.email || ''); b.textContent = t('copied'); setTimeout(() => b.textContent = t('copy'), 1800); } catch {}
    });

    // featured rail: drag with mouse, buttons, arrow keys
    const rail = $('#rail');
    const step = dir => { const w = rail.querySelector('.slide')?.offsetWidth || 400; rail.scrollBy({ left: dir * (w + 24) * (document.documentElement.dir === 'rtl' ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' }); };
    $('#fNext').onclick = () => step(1); $('#fPrev').onclick = () => step(-1);
    rail.addEventListener('keydown', e => {
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(rtl ? 1 : -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(rtl ? -1 : 1); }
    });
    let down = null, moved = false;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: rail.scrollLeft }; moved = false; });
    addEventListener('pointermove', e => {
      if (!down) return; const dx = e.clientX - down.x;
      if (Math.abs(dx) > 6) { moved = true; rail.classList.add('drag'); }
      rail.scrollLeft = down.s - dx;
    });
    addEventListener('pointerup', () => { if (!down) return; down = null; setTimeout(() => rail.classList.remove('drag'), 0); });
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

    // header hides on scroll down, progress bar
    const top = $('#top'), prog = $('#progress'); let last = 0;
    addEventListener('scroll', () => {
      const y = scrollY;
      top.classList.toggle('hide', y > 400 && y > last && !document.body.classList.contains('menu-open'));
      last = y;
      prog.style.transform = `scaleX(${(y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`;
    }, { passive: true });

    // custom cursor
    const cur = $('#cursor');
    if (!reduce && matchMedia('(pointer:fine)').matches) {
      document.body.classList.add('has-cursor');
      addEventListener('pointermove', e => { cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; cur.classList.add('on'); }, { passive: true });
      document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('[data-cursor]')));
    }
  }

  function intro() {
    const el = $('#intro'); if (!el) return;
    let seen = false; try { seen = sessionStorage.getItem('introSeen') === '1'; } catch {}
    if (reduce || seen) { el.remove(); return; }
    el.hidden = false;
    let done = false; const num = $('#introNum'); const start = performance.now(), dur = 1900;
    const tick = now => { if (done) return; const k = Math.min(1, (now - start) / dur); num.textContent = Math.round(100 * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); else close(); };
    const close = () => { if (done) return; done = true; el.classList.add('done'); try { sessionStorage.setItem('introSeen', '1'); } catch {} setTimeout(() => el.remove(), 1200); };
    $('#skip').addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, { once: true });
    requestAnimationFrame(tick);
  }

  /* =========================================================
     PROJECT PAGE
     ========================================================= */
  let gallery = [], gi = 0;
  const fontsLoaded = new Set();
  function loadFont(name) {
    if (!name || fontsLoaded.has(name)) return; fontsLoaded.add(name);
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name).replace(/%20/g, '+') + ':wght@400;600&display=swap';
    document.head.appendChild(l);
  }
  function renderProject() {
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get('p');
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    const main = $('#main');
    if (idx < 0) {
      main.innerHTML = `<section class="p-hero"><div class="wrap" style="padding-bottom:80px"><a class="back link" href="index.html#work">→ ${esc(t('back'))}</a><h1>${esc(t('not_found'))}</h1></div></section>`;
      return;
    }
    const p = PROJECTS[idx];
    document.title = `${L(p, 'title')} — FATIMAH`;
    document.documentElement.style.setProperty('--accent', p.accent || '#49382F');
    const title = lang === 'en' ? (p.title_en || p.title) : p.title;
    const sub = lang === 'ar' ? p.title_en : (p.title_en ? p.title : '');
    const meta = [
      ['category', (p.categories || []).map(cat).join('، ')],
      ['type', TYPES[p.project_type]?.[lang] || ''],
      ['year', p.year],
      ['status', L(p, 'status')]
    ].filter(m => m[1]);
    const dl = lang === 'en' && p.deliverables_en?.length ? p.deliverables_en : (p.deliverables || []);

    let html = `<section class="p-hero"><div class="wrap">
      <a class="back link" href="index.html#work"><span aria-hidden="true">${lang === 'ar' ? '→' : '←'}</span> ${esc(t('back'))}</a>
      <h1 class="rv">${esc(title)}${sub ? `<span class="lat">${esc(sub)}</span>` : ''}</h1>
      ${L(p, 'summary') ? `<p class="sum rv">${esc(L(p, 'summary'))}</p>` : ''}
      <div class="p-meta rv">${meta.map(m => `<div><small>${esc(t(m[0]))}</small><span>${esc(m[1])}</span></div>`).join('')}</div>
    </div></section>`;
    if (p.cover) html += `<div class="p-cover"><div class="wrap"><img src="${esc(p.cover)}" alt="${esc(title)}"></div></div>`;
    html += `<div class="wrap">`;
    if (L(p, 'idea')) html += sec('s_idea', 'Idea', `<p class="txt">${esc(L(p, 'idea'))}</p>`);
    const hasVis = L(p, 'visual_direction') || (p.colors || []).length || (p.fonts || []).length;
    if (hasVis) {
      (p.fonts || []).forEach(loadFont);
      html += sec('s_visual', 'Visual', `
        ${L(p, 'visual_direction') ? `<p class="txt">${esc(L(p, 'visual_direction'))}</p>` : ''}
        ${(p.colors || []).length ? `<div class="swatches">${p.colors.map(c => `<div class="sw"><i style="background:${esc(c.hex)}"></i><div>${esc(L(c, 'name'))}<code>${esc(c.hex)}</code></div></div>`).join('')}</div>` : ''}
        ${(p.fonts || []).length ? `<div class="fonts">${p.fonts.map(f => `<div><b style="font-family:'${esc(f)}',sans-serif">Aa أبجد</b><small>${esc(f)}</small></div>`).join('')}</div>` : ''}`);
    }
    if (L(p, 'role') || dl.length) {
      html += sec('s_role', 'Role', `
        ${L(p, 'role') ? `<p class="role"><b>${esc(t('role'))}:</b> ${esc(L(p, 'role'))}</p>` : ''}
        ${dl.length ? `<ul class="deliv">${dl.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}`);
    }
    gallery = (p.gallery || []).filter(g => g && g.src);
    html += `<div class="gallery">${gallery.map((g, i) => {
      const cap = L(g, 'caption');
      const media = g.type === 'video'
        ? `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ''} controls playsinline preload="none"></video>`
        : `<button class="ph" data-i="${i}" aria-label="${esc(cap || title)}"><img src="${esc(g.src)}" alt="${esc(cap || title)}" loading="lazy"></button>`;
      return `<figure class="${g.layout === 'full' ? 'full' : ''} rv">${media}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
    }).join('')}</div>`;
    if ((p.files || []).length) html += sec('s_files', 'Files', `<div class="files">${p.files.map(f => `<a class="btn" href="${esc(f.file)}" target="_blank" rel="noopener">${esc(L(f, 'label') || f.file.split('/').pop())}</a>`).join('')}</div>`);
    html += `</div>`;

    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(idx + 1) % PROJECTS.length];
    const nav = (q, k) => `<a href="project.html#${esc(q.slug)}">${k === 'prev' ? `<img src="${esc(q.card_image || q.cover)}" alt="">` : ''}<span><small>${esc(t(k))}</small><b>${esc(L(q, 'title'))}</b></span>${k === 'next' ? `<img src="${esc(q.card_image || q.cover)}" alt="">` : ''}</a>`;
    if (PROJECTS.length > 1) html += `<div class="wrap"><nav class="pnav">${nav(prev, 'prev')}${nav(next, 'next')}<a class="home link" href="index.html#work">${esc(t('back'))}</a></nav></div>`;
    main.innerHTML = html;
    scrollTo(0, 0);
    reveal();
  }
  function sec(key, latin, body) {
    return `<section class="p-sec"><h2>${esc(t(key))}<span class="lat">${latin}</span></h2><div class="rv">${body}</div></section>`;
  }
  function bindProject() {
    addEventListener('hashchange', render);
    const lb = $('#lb'), img = $('#lbImg');
    const show = i => {
      const imgs = gallery.map((g, k) => [g, k]).filter(([g]) => g.type !== 'video');
      if (!imgs.length) return;
      const pos = ((imgs.findIndex(([, k]) => k === i) % imgs.length) + imgs.length) % imgs.length;
      gi = imgs[pos][1]; img.src = gallery[gi].src; img.alt = L(gallery[gi], 'caption');
      $('#lbCount').textContent = `${pos + 1} / ${imgs.length}`;
    };
    const step = d => {
      const imgs = gallery.map((g, k) => [g, k]).filter(([g]) => g.type !== 'video');
      const pos = imgs.findIndex(([, k]) => k === gi);
      show(imgs[(pos + d + imgs.length) % imgs.length][1]);
    };
    const open = i => { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbX').focus(); };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    $('#main').addEventListener('click', e => { const b = e.target.closest('.ph'); if (b) open(+b.dataset.i); });
    $('#lbX').onclick = close;
    $('#lbNext').onclick = () => step(1);
    $('#lbPrev').onclick = () => step(-1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
      if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) { const rtl = document.documentElement.dir === 'rtl'; step((dx > 0) === rtl ? 1 : -1); }
    });
  }

  /* ---------- Boot ---------- */
  function render() {
    common();
    const rtl = lang === 'ar';
    if (isProject) {
      $('#lbNext').textContent = rtl ? '‹' : '›'; $('#lbPrev').textContent = rtl ? '›' : '‹';
      renderProject();
    } else renderHome();
  }
  (async () => {
    applyLang();
    bindCommon();
    if (!isProject) intro();
    if (!(await load())) return;
    if (SITE.intro_animation === false) $('#intro')?.remove();
    if (isProject) $('#progress')?.remove();
    if (!isProject) bindHome(); else bindProject();
    render();
  })();
}
