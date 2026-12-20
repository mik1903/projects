const github = 'https://github.com/miku1113/';
const hub = 'https://miku1113.github.io/projects/';
const projects = [
  {id:'khushi-portfolio', name:'Khushi Salmawala Portfolio', type:'Web', stack:'Interior design portfolio', live:'https://khushisalmawala.github.io/portfolio/', description:'An editorial portfolio for Khushi’s interior design work, with dedicated galleries for residential projects and her fashion boutique thesis.', showcase:true, feature:{look:'architecture',palette:['#e8e0d2','#252629'],images:[['mj-khushi-portfolio.webp','Residential interior from Khushi Salmawala’s portfolio']]}},
  {id:'orryx', name:'ORRYX', type:'Web', stack:'Shopify · Liquid', description:'A dark streetwear storefront theme with product galleries, size guides and a quick-add shopping flow.', details:'A responsive Shopify Online Store 2.0 theme. The product page ties the media gallery and zoom to the active thumbnail, and only shows a size guide when the product has one.', showcase:true, feature:{look:'orryx',palette:['#101113','#f7f7f5'],mark:'ORRYX'}},
  {id:'vellune', name:'Vellune Diamond Demo', type:'Web', stack:'E-commerce prototype', live:'https://miku1113.github.io/vellune-diamond-demo/#atelier', liveLabel:'Open configurator demo', description:'A jewellery storefront prototype with a diamond-first configurator for comparing stones and settings. It does not take orders or payments.', showcase:true, feature:{look:'diamond',palette:['#eee3d5','#392321'],images:[['mj-vellune-ring.webp','Pear-cut ring render from the Vellune diamond configurator']]}},
  {id:'udan', name:'UDAN POS', type:'Mobile', stack:'React Native · Expo · Supabase', live:'https://mihir-jariwala-portfolio.giddyshrew.chatgpt.site/work/udan/', liveLabel:'View case study', description:'A retail point-of-sale app for inventory, billing and invoices. The case study shows the app’s onboarding and store setup.', showcase:true, feature:{look:'udan',palette:['#dce8fc','#102957'],images:[['mj-udan-welcome.webp','UDAN point-of-sale app welcome screen']]}},
  {name:'SplitYourTrip', type:'Mobile', stack:'React Native · TypeScript', slug:'splityourtrip', description:'A travel and expense-sharing app for group trips.', feature:{palette:['#d5e4ff','#102957'],mark:'S/Y',images:[['split-app-store.webp','SplitYourTrip App Store screenshot']]}},
  {name:'OOPSIE', type:'Web', stack:'HTML · Python', slug:'oopsie', live:'https://miku1113.github.io/oopsie/', description:'A product catalog with a dedicated editor for maintaining categories, products, and photos.', feature:{palette:['#d5e4ff','#102957'],images:[['mj-oopsie-card.webp','OOPSIE postcards from the live catalog'],['mj-oopsie-sticker.webp','OOPSIE illustrated stickers from the live catalog']]}},
  {name:'Stratum Engineering', type:'Web', stack:'HTML · CSS · JavaScript', slug:'Stardom', live:'https://stratumengineerings.com', description:'The Stardom repository powers this live engineering services website, with service pages and a project portfolio.', feature:{palette:['#b1dace','#17352e'],images:[['mj-stratum.webp','Meera Heights exterior featured on Stratum Engineering'],['mj-stratum-services.webp','Mechanical services imagery from Stratum Engineering']]}},
  {name:'Counter Boom', type:'Games', stack:'Unity · C#', slug:'Counter_Boom', description:'An asymmetric multiplayer Unity game with opposing thief and hostage roles.', feature:{palette:['#eda65e','#3c291e'],mark:'CB'}},
  {name:'Power Cafe', type:'Web', stack:'React · TypeScript · Framer Motion', slug:'Power-caffe', description:'A responsive MEPF engineering website with motion and interactive inquiry forms.'},
  {name:'Aira AI Assistant', type:'Mobile', stack:'Voice & automation', hub:true, description:'A mobile assistant for on-device voice and automation.'},
  {name:'Sonu Didi Website', type:'Web', stack:'Brand portfolio', hub:true, description:'A brand portfolio and showroom website.'},
  {name:'Product Dashboard', type:'Mobile', stack:'React Native · TypeScript', slug:'DemoApp', description:'A searchable product dashboard with category filters, pagination, and animated navigation.'},
  {name:'The Art Zone', type:'Web', stack:'React · Vite', slug:'TheArtZone', description:'A React web project with a companion backend.'},
  {name:'CRM', type:'Web', stack:'ASP.NET · HTML', slug:'CRM', description:'A customer relationship management web project.'},
  {name:'Projects & App Distribution Hub', type:'Web', stack:'HTML', slug:'projects', live:hub, description:'A central showcase for web projects and mobile builds.'},
  {name:'FastCrick', type:'Mobile', stack:'JavaScript · Expo', slug:'fastcrickfastcrick', description:'A cricket-themed mobile app project built with Expo.'},
  {name:'Yogiraj Quiz', type:'Mobile', stack:'Swift · iOS', slug:'YogirajQuizApp', description:'A native iOS quiz app.'},
  {name:'Merry Christmas', type:'Games', stack:'Unity · WebGL', slug:'merry_crismistmas', extra:'merry-christmas-web', play:'https://miku1113.github.io/merry-christmas-web/', description:'A seasonal Unity project with a separate browser build.'},
  {name:'Kram', type:'Web', stack:'React · Vite · Node.js', slug:'kram', extra:'nodejs-kram', description:'A React application with a companion Node.js repository.'},
  {name:'Import Export', type:'Web', stack:'PHP', slug:'import-export', description:'A PHP web application with authentication and shared components.'},
  {name:'Travel Model', type:'Web', stack:'React · JavaScript', slug:'travel_model', description:'A React travel prototype.'}
];

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function projectLinks(project) {
  const links = element('div', 'links');
  const destinations = [
    [project.slug && github + project.slug, 'GitHub'],
    [project.live, project.liveLabel || 'Live site'],
    [project.play, 'Play in browser'],
    [project.extra && github + project.extra, 'Companion repo'],
    [project.hub && hub, 'Project hub']
  ];
  for (const [url, title] of destinations) {
    if (!url) continue;
    const link = element('a', '', title);
    link.href = url;
    link.setAttribute('aria-label', title + ' for ' + project.name);
    links.append(link);
  }
  return links;
}

const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}, {threshold:.12}) : null;

for (const project of projects.filter(project => project.showcase)) {
  const {palette:[color, ink], mark, images = [], look} = project.feature;
  const card = element('article','card');
  card.id = 'featured-' + (project.id || project.slug.toLowerCase());
  const visual = element('div','visual');
  if (look) visual.classList.add('work-visual', 'work-visual-' + look);
  visual.style.setProperty('--art',color);
  visual.style.setProperty('--dark',ink);
  if (mark) {
    const initials = element('strong','',mark);
    initials.setAttribute('aria-hidden','true');
    visual.append(initials);
  }
  if (images.length > 1) visual.classList.add('photo-pair');
  for (const [source, alt] of images) {
    const image = element('img');
    image.src = source;
    image.alt = alt;
    image.loading = 'lazy';
    visual.append(image);
  }
  const body = element('div','card-body');
  body.append(element('p','tag',project.type + ' / ' + project.stack),element('h3','',project.name),element('p','',project.description),projectLinks(project));
  if (project.details) {
    const detail = element('details','project-details');
    detail.append(element('summary','','Theme details'),element('p','',project.details));
    body.append(detail);
  }
  card.append(visual, body);
  document.querySelector('#featured').append(card);
  if (observer && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    card.classList.add('reveal');
    card.style.setProperty('--reveal-delay', ((document.querySelector('#featured').children.length - 1) % 2 * 80) + 'ms');
    observer.observe(card);
  }
}

const search = document.querySelector('#search');
const filters = document.querySelector('#filters');
let category = 'All';
function renderIndex() {
  const query = search.value.trim().toLowerCase();
  const matches = projects.filter(project =>
    (category === 'All' || project.type === category ||
      (category === 'Live projects' && (project.live || project.play))) &&
    [project.name, project.type, project.stack, project.slug, project.description].join(' ').toLowerCase().includes(query)
  );
  const list = document.querySelector('#projects');
  list.replaceChildren();
  document.querySelector('#count').textContent = matches.length + (matches.length === 1 ? ' project' : ' projects');
  for (const project of matches) {
    const row = element('li','row');
    const heading = element('div');
    heading.append(element('h3','',project.name),element('p','tag',project.type + ' / ' + project.stack));
    row.append(heading,element('p','',project.description),projectLinks(project));
    list.append(row);
  }
  if (!matches.length) list.append(element('li','empty','No projects match your search.'));
}

for (const name of ['All','Live projects','Web','Mobile','Games']) {
  const button = element('button','',name);
  button.type = 'button';
  button.setAttribute('aria-pressed',String(name === category));
  button.addEventListener('click',() => {
    category = name;
    for (const filter of filters.children) filter.setAttribute('aria-pressed',String(filter === button));
    renderIndex();
  });
  filters.append(button);
}
search.addEventListener('input',renderIndex);
renderIndex();

// The links and base transition do not depend on this enhancement.
{
  const opening = document.querySelector('.opening');
  const dawnBand = opening?.querySelector('.dawn');
  const theme = document.querySelector('meta[name="theme-color"]');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (opening && dawnBand) {
    let pending = false;
    let last = -1;
    function paintDawn() {
      pending = false;
      const {top, height} = dawnBand.getBoundingClientRect();
      const viewport = document.documentElement.clientHeight;
      const distance = Math.max(1, viewport * .65 + height * .45);
      const step = Math.min(1, Math.max(0, (viewport * .9 - top) / distance));
      const eased = Math.round(step * step * (3 - 2 * step) * 1000) / 1000;
      if (eased !== last) {
        last = eased;
        if (!still.matches) opening.style.setProperty('--dawn', String(eased));
      }
      const color = document.documentElement.classList.contains('mj-loading') ? '#08142f' : (top + height * .66 < viewport * .5 ? '#f7f4ec' : '#15388f');
      if (theme && theme.content !== color) theme.content = color;
    }
    function refreshDawn() {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(paintDawn);
      }
    }
    window.addEventListener('scroll', refreshDawn, {passive:true});
    window.addEventListener('resize', refreshDawn, {passive:true});
    window.addEventListener('pageshow', refreshDawn);
    new MutationObserver(refreshDawn).observe(document.documentElement, {attributes:true, attributeFilter:['class']});
    still.addEventListener?.('change', () => {
      last = -1;
      if (still.matches) opening.style.removeProperty('--dawn');
      refreshDawn();
    });
    paintDawn();
  }
}

// A native slider keeps this comparison usable with touch and the keyboard.
{
  const visual = document.getElementById('studio-scan-visual');
  const controls = document.getElementById('studio-scan-controls');
  const range = document.getElementById('studio-scan-range');
  if (visual && controls && range) {
    const buttons = [...controls.querySelectorAll('[data-scan-value]')];
    function reveal() {
      const value = range.valueAsNumber;
      visual.style.setProperty('--scan', value + '%');
      visual.toggleAttribute('data-endpoint', value === 0 || value === 100);
      range.setAttribute('aria-valuetext', value === 0 ? 'Exterior only'
        : value === 100 ? 'Cutaway only' : value + '% cutaway revealed');
      buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.scanValue) === value)));
    }
    range.addEventListener('input', reveal);
    range.addEventListener('change', reveal);
    buttons.forEach(button => button.addEventListener('click', () => {
      range.value = button.dataset.scanValue;
      reveal();
    }));
    reveal();
    controls.hidden = false;
  }
}
