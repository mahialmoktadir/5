/* ====== Data (swap with your real content) ====== */
const data = {
  projects: [
    { slug: 'ui-library', title: 'UI Library', sub: 'Design System & Components', img: 'https://picsum.photos/seed/ui/1200/700', body: '<p>Built a scalable design system with tokens, theming, and accessibility baked in.</p>' },
    { slug: 'ecommerce', title: 'E-commerce', sub: 'High-perf storefront', img: 'https://picsum.photos/seed/shop/1200/700', body: '<p>Optimized Core Web Vitals, added delightful micro-interactions.</p>' },
    { slug: 'saas-dashboard', title: 'SaaS Dashboard', sub: 'Analytics & charts', img: 'https://picsum.photos/seed/saas/1200/700', body: '<p>Complex charts with real-time updates and animated states.</p>' },
    { slug: 'marketing', title: 'Marketing Site', sub: 'Landing + CMS', img: 'https://picsum.photos/seed/brand/1200/700', body: '<p>Jamstack site with MDX, SEO, and A/B testing.</p>' },
    { slug: 'portfolio-v2', title: 'Portfolio v2', sub: 'Art-directed cases', img: 'https://picsum.photos/seed/folio/1200/700', body: '<p>Custom layout engine and scroll scenes.</p>' },
    { slug: 'mobile-webapp', title: 'Mobile WebApp', sub: 'PWA + offline', img: 'https://picsum.photos/seed/pwa/1200/700', body: '<p>Installable, cache-first, resilient experiences.</p>' },
  ],
  cases: [
    { title:'Scaling a Component Library', summary:'From ad hoc to design system.', link:'#/project/ui-library' },
    { title:'Tripling Checkout Conversion', summary:'Performance first changes.', link:'#/project/ecommerce' },
  ],
  posts: [
    { slug:'motion-design-principles', title:'Motion Design Principles', date:'2025-03-02', body:'<p>Use motion to communicate cause and effect, not just decoration…</p>' },
    { slug:'a11y-in-animations', title:'Accessible Animations', date:'2025-04-10', body:'<p>Respect reduced motion, maintain context, and avoid parallax for vestibular safety…</p>' },
  ],
  resume: {
    exp: [
      { role:'Senior Frontend Engineer', org:'Acme Inc.', time:'2023 — Present', desc:'Lead UI platform · Design system · Performance' },
      { role:'Frontend Engineer', org:'Studio Z', time:'2021 — 2023', desc:'Animations · Accessibility · Testing' },
      { role:'UI Developer', org:'Freelance', time:'2019 — 2021', desc:'Web apps · Landing pages · Clients worldwide' },
    ],
    edu: [
      { school:'State University', time:'2015 — 2019', desc:'B.Sc. in Computer Science' },
    ],
    skills: ['HTML','CSS','Tailwind','JavaScript','TypeScript','React','Vue','GSAP','Vite','Accessibility','Testing']
  },
  testimonials: [
    { name:'Jane Doe', role:'PM, Acme', quote:'Delivered above expectations. Pixel-perfect and fast.' },
    { name:'Mark Chen', role:'Founder, Zeta', quote:'Our conversion jumped 40% after his revamp.' },
    { name:'Lucía Pérez', role:'Design Lead', quote:'Thinks in systems—everything just fits.' },
  ],
  faq: [
    { q:'How long does a typical project take?', a:'From 1 to 4 weeks depending on scope.' },
    { q:'Do you work with existing codebases?', a:'Yes—audits, refactors, and upgrades are common.' },
    { q:'What stack do you prefer?', a:'Tailwind + modern JS frameworks, but I’m flexible.' },
  ]
};

/* ====== Utilities ====== */
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
const app = $('#app');

function setYear() { $('#year').textContent = new Date().getFullYear(); }

/* ====== Dark / Light Mode ====== */
const themeToggle = document.getElementById('themeToggle');
const iconMoon = document.getElementById('iconMoon');
const iconSun = document.getElementById('iconSun');
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === 'dark') {
    root.classList.add('dark');
    iconMoon.classList.add('hidden');
    iconSun.classList.remove('hidden');
  } else {
    root.classList.remove('dark');
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
  }
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved ?? (prefersDark ? 'dark' : 'light'));
}

themeToggle.addEventListener('click', () => {
  const isDark = root.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

initTheme();


/* ====== Mobile Drawer ====== */
/* ====== Mobile Drawer ====== */
const drawer = document.getElementById('drawer');
const openMenu = document.getElementById('openMenu');

function toggleDrawer() {
  drawer.classList.toggle('translate-x-full'); // show/hide
}

openMenu.addEventListener('click', toggleDrawer);

// Close drawer when clicking a link
drawer.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    drawer.classList.add('translate-x-full');
  }
});


/* ====== Router (Hash-based) ====== */
const routes = {
  '/': 'page-home',
  '/about': 'page-about',
  '/services': 'page-services',
  '/portfolio': 'page-portfolio',
  '/project/:slug': 'page-project',
  '/case-studies': 'page-case-studies',
  '/blog': 'page-blog',
  '/post/:slug': 'page-post',
  '/resume': 'page-resume',
  '/experience': 'page-experience',
  '/skills': 'page-skills',
  '/testimonials': 'page-testimonials',
  '/pricing': 'page-pricing',
  '/faq': 'page-faq',
  '/contact': 'page-contact',
  '/privacy': 'page-privacy',
};

function matchRoute(path) {
  for (const pattern in routes) {
    // dynamic segments :slug
    const regex = new RegExp('^' + pattern.replace(/:[^/]+/g, '([^/]+)') + '$');
    const match = path.match(regex);
    if (match) {
      const keys = (pattern.match(/:([^/]+)/g) || []).map(s => s.slice(1));
      const params = {};
      keys.forEach((k,i)=> params[k] = decodeURIComponent(match[i+1]));
      return { tpl: routes[pattern], params };
    }
  }
  return { tpl: 'page-404', params:{} };
}

function render(templateId){
  const tpl = document.getElementById(templateId);
  if(!tpl){ app.innerHTML = document.getElementById('page-404').innerHTML; return; }
  app.innerHTML = tpl.innerHTML;
  afterRender(templateId);
}

function router(){
  const hash = location.hash.replace(/^#/, '') || '/';
  const { tpl, params } = matchRoute(hash);
  render(tpl);
  hydratePage(tpl, params);
  window.scrollTo({ top:0, behavior:'smooth' });
}

window.addEventListener('hashchange', router);

/* ====== Page hydration (fill dynamic content) ====== */
function hydratePage(tpl, params={}){
  if(tpl==='page-home'){
    buildFeatured();
    enable3D();
    enableParallax();
  }
  if(tpl==='page-portfolio'){
    buildPortfolio();
    enable3D();
  }
  if(tpl==='page-project'){
    loadProject(params.slug);
    enable3D();
  }
  if(tpl==='page-case-studies'){ buildCaseStudies(); }
  if(tpl==='page-blog'){ buildBlog(); }
  if(tpl==='page-post'){ loadPost(params.slug); }
  if(tpl==='page-resume'){ buildResume(); }
  if(tpl==='page-experience'){ buildExperience(); }
  if(tpl==='page-skills'){ buildSkills(); }
  if(tpl==='page-testimonials'){ buildTestimonials(); enable3D(); }
  if(tpl==='page-pricing'){ enable3D(); }
  if(tpl==='page-faq'){ buildFaq(); }
  if(tpl==='page-contact'){ bindContact(); }
}

/* ====== Builders ====== */
function cardHTML(p){
  return `
  <a href="#/project/${p.slug}" class="block group">
    <div class="relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden tilt shine shadow-soft hover:shadow-soft-lg">
      <img src="${p.img}" alt="${p.title}" class="w-full h-48 object-cover group-hover:scale-[1.03] transition" />
      <div class="p-5">
        <h3 class="font-semibold">${p.title}</h3>
        <p class="text-sm text-gray-600 dark:text-gray-400">${p.sub}</p>
      </div>
    </div>
  </a>`;
}

function buildFeatured(){
  const el = document.getElementById('featuredGrid');
  if(!el) return;
  el.innerHTML = data.projects.slice(0,3).map(cardHTML).join('');
}
function buildPortfolio(){
  const el = document.getElementById('portfolioGrid');
  if(!el) return;
  el.innerHTML = data.projects.map(cardHTML).join('');
}
function loadProject(slug){
  const p = data.projects.find(x=>x.slug===slug);
  if(!p){ location.hash='#/portfolio'; return; }
  $('#projectTitle').textContent = p.title;
  $('#projectSub').textContent = p.sub;
  $('#projectImg').src = p.img;
  $('#projectImg').alt = p.title;
  $('#projectBody').innerHTML = p.body;
}
function buildCaseStudies(){
  const list = $('#caseList');
  list.innerHTML = data.cases.map(c=> `
    <a href="${c.link}" class="block p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-brand-600">
      <h3 class="font-semibold">${c.title}</h3>
      <p class="text-sm text-gray-600 dark:text-gray-400">${c.summary}</p>
    </a>
  `).join('');
}
function buildBlog(){
  const list = $('#postList');
  list.innerHTML = data.posts.map(p=> `
    <a href="#/post/${p.slug}" class="block p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-brand-600">
      <h3 class="font-semibold">${p.title}</h3>
      <p class="text-sm text-gray-500">${new Date(p.date).toLocaleDateString()}</p>
    </a>
  `).join('');
}
function loadPost(slug){
  const p = data.posts.find(x=>x.slug===slug);
  if(!p){ location.hash='#/blog'; return; }
  $('#postTitle').textContent = p.title;
  $('#postMeta').textContent = new Date(p.date).toLocaleString();
  $('#postBody').innerHTML = p.body;
}
function buildResume(){
  const exp = $('#resumeExp');
  exp.innerHTML = data.resume.exp.map(e=> `
    <li>
      <div class="flex items-start justify-between gap-4">
        <div>
          <h4 class="font-semibold">${e.role} — <span class="text-brand-600">${e.org}</span></h4>
          <p class="text-sm text-gray-600 dark:text-gray-400">${e.desc}</p>
        </div>
        <span class="text-xs text-gray-500">${e.time}</span>
      </div>
    </li>
  `).join('');
  const edu = $('#resumeEdu');
  edu.innerHTML = data.resume.edu.map(e=> `
    <li class="flex items-center justify-between">
      <div><strong>${e.school}</strong></div>
      <span class="text-xs text-gray-500">${e.time}</span>
    </li>
  `).join('');
  const skills = $('#resumeSkills');
  skills.innerHTML = data.resume.skills.map(s=> `
    <span class="inline-flex items-center rounded-full border border-gray-200 dark:border-gray-800 px-3 py-1 text-sm">${s}</span>
  `).join('');
  // dummy download
  $('#downloadResume').href = 'data:text/plain;charset=utf-8,'+encodeURIComponent('Resume goes here.');
}
function buildExperience(){
  const el = $('#expTimeline');
  el.innerHTML = data.resume.exp.map(e=> `
    <li class="ml-4">
      <div class="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-brand-600"></div>
      <div class="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">${e.role} — <span class="text-brand-600">${e.org}</span></h3>
          <span class="text-xs text-gray-500">${e.time}</span>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${e.desc}</p>
      </div>
    </li>
  `).join('');
}
function buildSkills(){
  const el = $('#skillsCloud');
  const random = (min,max)=> Math.floor(Math.random()*(max-min+1))+min;
  el.innerHTML = data.resume.skills.map(s=>{
    const size = random(12,20);
    return `<span class="px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800" style="font-size:${size}px">${s}</span>`;
  }).join('');
}
function buildTestimonials(){
  const el = $('#testimonials');
  el.innerHTML = data.testimonials.map(t=> `
    <blockquote class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 tilt">
      <p class="text-lg">“${t.quote}”</p>
      <footer class="mt-3 text-sm text-gray-600 dark:text-gray-400">— ${t.name}, ${t.role}</footer>
    </blockquote>
  `).join('');
}
function buildFaq(){
  const el = $('#faqList');
  el.innerHTML = data.faq.map((f,i)=> `
    <details class="py-4">
      <summary class="cursor-pointer font-medium">${f.q}</summary>
      <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${f.a}</p>
    </details>
  `).join('');
}
function bindContact(){
  const form = $('#contactForm');
  const note = $('#contactNote');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    note.textContent = 'Thanks! I will get back to you within 24 hours.';
    form.reset();
  });
}

/* ====== 3D Tilt Effect (no library) ====== */
function enable3D(){
  $$('.tilt').forEach(card=>{
    const strength = 12; // degrees
    function onMove(e){
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / (rect.width/2);
      const dy = (e.clientY - cy) / (rect.height/2);
      const rx = (-dy * strength).toFixed(2);
      const ry = (dx * strength).toFixed(2);
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    }
    function reset(){ card.style.transform = 'rotateX(0) rotateY(0)'; }
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', reset);
  });
}

/* ====== Parallax (subtle) ====== */
function enableParallax(){
  const els = $$('[data-parallax]');
  if(!els.length) return;
  const onMove = (e)=>{
    const { innerWidth:w, innerHeight:h } = window;
    const x = (e.clientX - w/2) / (w/2);
    const y = (e.clientY - h/2) / (h/2);
    els.forEach(el=>{
      const depth = parseFloat(el.dataset.depth || 0.3);
      const tx = (-x * 20 * depth).toFixed(2);
      const ty = (-y * 20 * depth).toFixed(2);
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    });
  };
  window.addEventListener('mousemove', onMove);
}

/* ====== After Render hooks ====== */
function afterRender(templateId){
  // (Optional) intersection-based reveal animations
  const revealEls = $$('#app section, #app article, #app .tilt');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){
        ent.target.classList.add('opacity-100','translate-y-0');
        ent.target.classList.remove('opacity-0','translate-y-4');
        io.unobserve(ent.target);
      }
    });
  }, { threshold: .08 });
  revealEls.forEach(el=>{
    el.classList.add('opacity-0','translate-y-4','transition','duration-700');
    io.observe(el);
  });
}

/* ====== Init ====== */
function init(){
  setYear();
  initTheme();
  if(!location.hash) location.hash = '#/';
  router();
}
document.addEventListener('DOMContentLoaded', init);
