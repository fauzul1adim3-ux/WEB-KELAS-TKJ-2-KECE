/* ── STUDENTS DATA ─────────────────────────────────── */
/* FORMAT SOSIAL MEDIA:
   wa  : "628xxxxxxxxxx"  → nomor WA (tanpa + , mulai 62)
   ig  : "username"       → username Instagram (tanpa @)
   tt  : "username"       → username TikTok   (tanpa @)
   Isi "" jika tidak ada / belum diisi */
const students=[
  {name:"A. Agil Agustiana",   role:"Student",  num:"01",hobby:"Gamer",    dream:"Engineering",        photo:"agil.jpeg",  tags:["PROGRAMMER","ENGGINERING"],      wa:"6285213938037",  ig:"syaagielz",    tt:"callme_gilll"},
  {name:"Anggun Fitri Rahayu",     role:"Vice President",   num:"02",hobby:"Reading",     dream:"Doctor",          photo:"https://randomuser.me/api/portraits/women/44.jpg", tags:["Academic","Kind"],      wa:"6285891645626",ig:"fitrirahayufit",  tt:""},
  {name:"Annisa Nur Novianti",   role:"Secretary", num:"03", hobby:"Photography", dream:"Journalist",      photo:"ANNISA.jpg",  tags:["Creative","Media"],     wa:"6285782705453",  ig:"annisanvanti_",    tt:"annisanvnti_"},
  {name:"Aula Rstiyani",   role:"Treasurer",        num:"04",hobby:"Cooking",     dream:"Chef",            photo:"https://randomuser.me/api/portraits/women/33.jpg", tags:["Organized","Culinary"], wa:"",ig:"",    tt:""},
  {name:"Bima Reksa P",role:"Student",         num:"05",hobby:"Gaming",      dream:"Game Dev",        photo:"https://randomuser.me/api/portraits/men/22.jpg",  tags:["Tech","Creative"],      wa:"",ig:"",     tt:""},
  {name:"Dani Chandra R", role:"Student",          num:"06",hobby:"Dance",       dream:"Performer",       photo:"https://randomuser.me/api/portraits/women/26.jpg", tags:["Arts","Active"],        wa:"",ig:"",  tt:""},
  {name:"Dira Aurelia",  role:"Student",          num:"07",hobby:"Coding",      dream:"Software Eng.",   photo:"https://randomuser.me/api/portraits/men/34.jpg",  tags:["Tech","Logic"],         wa:"",ig:"",   tt:""},
  {name:"Fauzul Adim",    role:"Student",          num:"08",hobby:"Fishing",    dream:"Network Engginering",          photo:"adim.jpeg", tags:["Networking","Pemecut ai"],          wa:"6285695021458",  ig:"fauzulzee_",     tt:"vargenz_"},
  {name:"Hidayatul Mustakim",  role:"Vice President", num:"09", hobby:"Fishing",  dream:"Militery",         photo:"aim.jpeg",  tags:["Sports","Smart"],        wa:"6283159377548",  ig:"aimm_mustaqim",   tt:"aim_hm9"},
  {name:"Ihsan Saputra", role:"Student",          num:"10",hobby:"Writing",     dream:"Author",          photo:"https://randomuser.me/api/portraits/women/62.jpg", tags:["Literature","Creative"],wa:"",ig:"",  tt:""},
  {name:"Juita Rahma S", role:"Student",          num:"11",hobby:"Music",       dream:"Musician",        photo:"https://randomuser.me/api/portraits/men/52.jpg",  tags:["Arts","Music"],         wa:"",ig:"",         tt:""},
  {name:"Khumaira Azzahra", role:"Student",          num:"12",hobby:"Volunteering",dream:"Activist",        photo:"https://randomuser.me/api/portraits/women/17.jpg", tags:["Social","Caring"],      wa:"",ig:"",  tt:""},
  {name:"Lani Prihastia", role:"Student",          num:"13",hobby:"Readding",      dream:"Pilot",       photo:"lani.jpg",  tags:["Outdoors","Science"],   wa:"6289510700753",  ig:"prhstiaaa_",  tt:"tiaaaaaaa"},
  {name:"M. Agus Firdaus",  role:"Student",          num:"14",hobby:"Yoga",        dream:"Psychologist",    photo:"https://randomuser.me/api/portraits/women/28.jpg", tags:["Wellness","Calm"],      wa:"",ig:"",   tt:""},
  {name:"M. Roif Al Kautsar",  role:"Student",          num:"15",hobby:"Bissnis",       dream:"Militer",      photo:"roif.jpg",  tags:["Logic","Thinker"],      wa:"6281398096184",ig:"boallll_",   tt:"slashhhh____"},
  {name:"M. Arif Irwansyah",  role:"Student",          num:"16",hobby:"Astronomy",   dream:"Astronomer",      photo:"https://randomuser.me/api/portraits/women/39.jpg", tags:["Science","Dreamer"],    wa:"",ig:"",   tt:""},
  {name:"Mila Amelia",role:"Student",          num:"17",hobby:"Skateboarding",dream:"Entrepreneur",   photo:"https://randomuser.me/api/portraits/men/18.jpg",  tags:["Active","Bold"],        wa:"",ig:"",         tt:""},
  {name:"M. Datul Kahfi",   role:"Student",          num:"18",hobby:"Gardening",   dream:"Botanist",        photo:"https://randomuser.me/api/portraits/women/47.jpg", tags:["Nature","Science"],     wa:"",ig:"",    tt:""},
  {name:"M. Ginda",  role:"Student",          num:"19",hobby:"Film Editing", dream:"Director",       photo:"https://randomuser.me/api/portraits/men/29.jpg",  tags:["Media","Creative"],     wa:"",ig:"",   tt:""},
  {name:"M. Nabhan Al Elokhi",  role:"Student",          num:"20",hobby:"Touring",      dream:"CEO",    photo:"nabhan.jpeg", tags:["BOS","Preman pasar"],    wa:"6283124746615",ig:"mhmdnabhan__",   tt:"Nbhan_06"},
  {name:"M. Reifan", role:"Student",          num:"21",hobby:"Calligraphy", dream:"Designer",        photo:"reifan.jpg", tags:["Arts","Detail"],        wa:"6283872982194",ig:"ifannz_8",      tt:""},
  {name:"Novi Nur N",  role:"Student",          num:"22",hobby:"Robotics",    dream:"AI Researcher",   photo:"https://randomuser.me/api/portraits/men/36.jpg",  tags:["Tech","Future"],        wa:"",ig:"",       tt:""},
  {name:"Prama Danistya",role:"Student",          num:"23",hobby:"Origami",     dream:"Architect",       photo:"https://randomuser.me/api/portraits/women/31.jpg", tags:["Arts","Design"],        wa:"",ig:"", tt:""},
  {name:"Raihan",  role:"Student",          num:"24",hobby:"Swimming",    dream:"Marine Biologist",photo:"https://randomuser.me/api/portraits/men/48.jpg",  tags:["Sports","Nature"],      wa:"",ig:"",   tt:""},
  {name:"Reni Rosmawati", role:"Student",          num:"25",hobby:"Photo",       dream:"Music Teacher",   photo:"reni.jpg", tags:["Music","Teaching"],     wa:"6285951465612",ig:"ren_yrosmwt",  tt:"renii_rosma"},
  {name:"Resfi Andini",  role:"Student",          num:"26",hobby:"Badminton",   dream:"Sports Coach",    photo:"https://randomuser.me/api/portraits/men/57.jpg",  tags:["Sports","Active"],      wa:"",ig:"",   tt:""},
  {name:"Risma Maulia D", role:"Student",          num:"27",hobby:"Journaling",  dream:"Therapist",       photo:"https://randomuser.me/api/portraits/women/23.jpg", tags:["Reflective","Caring"],  wa:"",ig:"",      tt:""},
  {name:"Robi Maulana",     role:"Student",          num:"28",hobby:"Investing",   dream:"Economist",       photo:"https://randomuser.me/api/portraits/men/66.jpg",  tags:["Finance","Logic"],      wa:"",ig:"",      tt:""},
  {name:"Sahrul Sadin", role:"Student",          num:"29",hobby:"Theater",     dream:"Actress",         photo:"https://randomuser.me/api/portraits/women/82.jpg", tags:["Drama","Arts"],         wa:"",ig:"",     tt:""},
  {name:"Sinta Ameliya",role:"Treasurer",          num:"30",hobby:"Teaching",    dream:"Professor",       photo:"amel.jpg", tags:["Academic","Leader"],    wa:"6283896141904",ig:"sntamlyaa15",     tt:"ameyyla15"},
  {name:"Sinta Munawaroh",  role:"Student",          num:"31",hobby:"Cycling",     dream:"Urban Planner",   photo:"https://randomuser.me/api/portraits/men/77.jpg",  tags:["Active","Design"],      wa:"",ig:"",   tt:""},
  {name:"Siti Aulia",  role:"Student",          num:"32",hobby:"Fashion Design",dream:"Fashion Designer",photo:"https://randomuser.me/api/portraits/women/90.jpg",tags:["Arts","Style"],        wa:"",ig:"",   tt:""},
  {name:"S. Hayatun Nufus",  role:"Student",          num:"33",hobby:"Fashion Design",dream:"Fashion Designer",photo:"https://randomuser.me/api/portraits/women/90.jpg",tags:["Arts","Style"],        wa:"",ig:"",   tt:""},
  {name:"S. Khusuma Adhawati",  role:"Student",    num:"34",hobby:"Fashion Design",dream:"Fashion Designer",photo:"awa.png",tags:["Arts","Style"],wa:"6285286702997",ig:"stksmaadhwti",   tt:"wawaaaaaa09_"},
];

/* SVG icons */
const SVG_WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.17 1.541 5.943L.057 23.486a.5.5 0 0 0 .612.612l5.584-1.484A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.727 9.727 0 0 1-4.953-1.356l-.355-.211-3.673.975.99-3.585-.231-.368A9.721 9.721 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>`;

const SVG_IG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;

const SVG_TT = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>`;

function socialLink(type, val){
  val=(val||'').trim().replace(/^@/,'');
  if(!val) return `<span class="social-btn ${type} disabled" title="Belum diisi">${type==='wa'?SVG_WA:type==='ig'?SVG_IG:SVG_TT}</span>`;
  let href='';
  if(type==='wa')  href=`https://wa.me/${val}`;
  if(type==='ig')  href=`https://instagram.com/${val}`;
  if(type==='tt')  href=`https://tiktok.com/@${val}`;
  return `<a class="social-btn ${type}" href="${href}" target="_blank" rel="noopener" title="${type==='wa'?'WhatsApp':type==='ig'?'Instagram':'TikTok'}: ${val}" onclick="event.stopPropagation()">${type==='wa'?SVG_WA:type==='ig'?SVG_IG:SVG_TT}</a>`;
}

function renderStudents(){
  const grid=document.getElementById('studentsGrid');
  const dl=['rd1','rd2','rd3','rd4'];
  students.forEach((s,i)=>{
    const c=document.createElement('div');
    c.className='student-card reveal '+dl[i%4];
    c.dataset.i=i;
    c.dataset.group=/president|vice|secretary|treasurer/i.test(s.role)?'officers':'students';
    c.dataset.search=[s.name,s.role,s.hobby,s.dream,(s.tags||[]).join(' ')].join(' ').toLowerCase();
    c.innerHTML=`
      <div class="student-num">${s.num}</div>
      <div class="student-photo-wrap">
        <img src="${s.photo}" alt="${s.name}" loading="lazy"
          onerror="this.style.display='none';this.parentNode.insertAdjacentHTML('beforeend','<div style=\\'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:32px;\\'>👤</div>')">
      </div>
      <div class="student-name">${s.name}</div>
      <div class="student-role">${s.role}</div>
      <div class="student-info">🎯 ${s.hobby}<br>✨ ${s.dream}</div>
      <div class="student-tags">${s.tags.map(t=>`<span class="stag">${t}</span>`).join('')}</div>
      <div class="student-socials">
        ${socialLink('wa', s.wa)}
        ${socialLink('ig', s.ig)}
        ${socialLink('tt', s.tt)}
      </div>
    `;
    grid.appendChild(c);
  });
}

/* ── HAMBURGER ─────────────────────────────────────── */
function toggleDrawer(){
  const h=document.getElementById('hamburger');
  const d=document.getElementById('navDrawer');
  h.classList.toggle('open');
  d.classList.toggle('open');
}
function closeDrawer(){
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('navDrawer').classList.remove('open');
}
document.addEventListener('click',e=>{
  const nav=document.getElementById('navbar');
  const drawer=document.getElementById('navDrawer');
  if(drawer.classList.contains('open')&&!nav.contains(e.target)&&!drawer.contains(e.target))closeDrawer();
});

/* ── THEME ─────────────────────────────────────────── */
let isDark=false;
function toggleTheme(){
  isDark=!isDark;
  document.documentElement.setAttribute('data-theme',isDark?'dark':'light');
  document.getElementById('themeBtn').classList.toggle('dark',isDark);
  document.getElementById('theme-icon').textContent=isDark?'🌙':'☀️';
}

/* ── MUSIC (Audio File) ────────────────────────────── */
const audio = document.getElementById('bgMusic');
audio.volume = 0.55;
let playing = false;

function toggleMusic(){
  const btn  = document.getElementById('music-btn');
  const bars = document.getElementById('mbars');
  if(!playing){
    audio.play().then(()=>{
      playing = true;
      btn.textContent = '⏸';
      bars.classList.remove('paused');
    }).catch(()=>{});
  } else {
    audio.pause();
    playing = false;
    btn.textContent = '▶';
    bars.classList.add('paused');
  }
}

/* Auto-play on first user interaction (browser policy) */
let autoStarted = false;
document.addEventListener('click', function tryAuto(){
  if(!autoStarted){
    autoStarted = true;
    audio.play().then(()=>{
      playing = true;
      document.getElementById('music-btn').textContent = '⏸';
      document.getElementById('mbars').classList.remove('paused');
    }).catch(()=>{});
  }
  document.removeEventListener('click', tryAuto);
}, {once: true});

/* ── SCROLL REVEAL ─────────────────────────────────── */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
},{threshold:0.08,rootMargin:'0px 0px -32px 0px'});

/* ── NAVBAR SCROLL ─────────────────────────────────── */
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50);
  const secs=['home','structure','students','gallery','timeline','messages'];
  let cur='';
  secs.forEach(id=>{const el=document.getElementById(id);if(el&&window.scrollY>=el.offsetTop-100)cur=id;});
  const sel='#'+cur;
  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(a=>{
    a.classList.toggle('active',a.getAttribute('href')===sel);
  });
},{passive:true});

/* ══════════════ FITUR BARU ══════════════════════════════
   ▸ Ubah WA_ADMIN untuk nomor tujuan tombol "Send via WhatsApp"
   ▸ Isi messagesData untuk pesan tetap (tampil di semua pengunjung)
   ▸ Edit timelineData untuk mengubah isi timeline                */
const WA_ADMIN="6285695021458";           // format 62xxxxxxxxxx (tanpa + / 0)
const GRAD_YEAR=2026, GRAD_MONTH=6;       // bulan kelulusan (1–12)

const messagesData=[
  // {from:"Nama Siswa", text:"Pesan & kesan..."},
];

const timelineData=[
  {date:"2023",          title:"The Journey Begins",          text:"A new class, a new chapter at SMK Negeri 2 Pandeglang — Class TKJ 2 is born."},
  {date:"2023",          title:"TKJ-Wide Bald Day",           text:"A day the whole TKJ will never forget."},
  {date:"November 2023", title:"TKJ Boy",                     text:"Captured in our memory gallery."},
  {date:"July 2024",     title:"With Ibu Nur",                text:"A memory together with our teacher, Ibu Nur."},
  {date:"June 2025",     title:"Class Picnic",                text:"A day out together as a class."},
  {date:"June 2026",     title:"Graduation Dress Rehearsal",  text:"Getting ready for the big day."},
  {date:"June 2026",     title:"Graduation Day",              text:"We made it — three years, one class."},
  {date:"June 2026",     title:"Diploma Collection Day",      text:"Coming back to school to collect our diplomas."},
];

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

/* ── Pencarian & filter siswa ── */
let roleFilter='all';
function applyFilter(){
  const q=document.getElementById('studentSearch').value.trim().toLowerCase();
  const terms=q.split(/\s+/).filter(Boolean);
  const cards=document.querySelectorAll('#studentsGrid .student-card');
  let shown=0;
  cards.forEach(c=>{
    const ok=(roleFilter==='all'||c.dataset.group===roleFilter)&&terms.every(t=>c.dataset.search.includes(t));
    c.style.display=ok?'':'none';
    if(ok)shown++;
  });
  document.getElementById('resultInfo').textContent=
    (q||roleFilter!=='all')?`Showing ${shown} of ${cards.length} students`:`${cards.length} students`;
  document.getElementById('noResult').style.display=shown?'none':'block';
}

/* ── Profil siswa (pop-up) ── */
let pfIndex=-1;
function visibleIdx(){
  return [...document.querySelectorAll('#studentsGrid .student-card')]
    .filter(c=>c.style.display!=='none').map(c=>+c.dataset.i);
}
function openProfile(i){
  const s=students[i]; if(!s)return;
  pfIndex=i;
  const card=document.getElementById('pfCard');
  card.innerHTML=`
    <span class="pf-handle"></span>
    <button class="pf-close" type="button" onclick="closeProfile()" aria-label="Close">✕</button>
    <div class="pf-scroll">
      <div class="pf-photo"><img src="${esc(s.photo)}" alt="${esc(s.name)}"></div>
      <div class="pf-num">#${esc(s.num)}</div>
      <div class="pf-name">${esc(s.name)}</div>
      <div class="pf-role">${esc(s.role)}</div>
      <div class="pf-rows">
        <div class="pf-row"><span>🎯</span><div><small>Hobby</small>${esc(s.hobby)}</div></div>
        <div class="pf-row"><span>✨</span><div><small>Dream</small>${esc(s.dream)}</div></div>
      </div>
      <div class="student-tags">${(s.tags||[]).map(t=>`<span class="stag">${esc(t)}</span>`).join('')}</div>
      <div class="student-socials">${socialLink('wa',s.wa)}${socialLink('ig',s.ig)}${socialLink('tt',s.tt)}</div>
    </div>
    <div class="pf-bar">
      <button class="pf-btn" type="button" onclick="stepProfile(-1)">‹ Prev</button>
      <button class="pf-btn" type="button" onclick="stepProfile(1)">Next ›</button>
    </div>`;
  const img=card.querySelector('.pf-photo img');
  img.onerror=()=>{img.remove();card.querySelector('.pf-photo').textContent='👤';};
  document.getElementById('profile').classList.add('open');
  document.body.style.overflow='hidden';
}
function stepProfile(d){
  const list=visibleIdx(); if(!list.length)return;
  const pos=list.indexOf(pfIndex);
  openProfile(list[(pos+d+list.length)%list.length]);
}
function closeProfile(e){
  if(e&&e.target&&e.target.id!=='profile')return;
  document.getElementById('profile').classList.remove('open');
  document.body.style.overflow='';
}

/* ── Timeline ── */
function renderTimeline(){
  document.getElementById('timelineList').innerHTML=timelineData.map((t,i)=>`
    <div class="tl-item reveal rd${i%4+1}">
      <span class="tl-dot"></span>
      <div class="tl-card">
        <div class="tl-date">${esc(t.date)}</div>
        <div class="tl-title">${esc(t.title)}</div>
        <div class="tl-text">${esc(t.text)}</div>
      </div>
    </div>`).join('');
  const now=new Date();
  const diff=(now.getFullYear()-GRAD_YEAR)*12+(now.getMonth()+1-GRAD_MONTH);
  document.getElementById('sinceChip').textContent=
    diff>0?`🎓 ${diff} month${diff>1?'s':''} since graduation`:
    diff===0?'🎓 It\u2019s graduation month!':
    `⏳ ${-diff} month${-diff>1?'s':''} until graduation`;
}

/* ── Dinding pesan ── */
const MSG_KEY='tkj2_messages_v1';
function loadLocalMsgs(){try{return JSON.parse(localStorage.getItem(MSG_KEY)||'[]');}catch(e){return[];}}
function saveLocalMsgs(a){try{localStorage.setItem(MSG_KEY,JSON.stringify(a));return true;}catch(e){return false;}}
function msgAvatar(name){
  const n=(name||'').trim().toLowerCase();
  const st=students.find(x=>x.name.toLowerCase()===n);
  const ini=esc((name||'?').trim().charAt(0).toUpperCase()||'?');
  return st?`<span class="msg-av"><img src="${esc(st.photo)}" alt="" onerror="this.remove()"></span>`:`<span class="msg-av">${ini}</span>`;
}
function renderMessages(){
  const fixed=messagesData.map(m=>({from:m.from,text:m.text,local:false}));
  const local=loadLocalMsgs().slice().reverse().map(m=>({...m,local:true}));
  const all=[...local,...fixed];
  const wall=document.getElementById('msgWall');
  if(!all.length){wall.innerHTML='<div class="msg-empty">💌 No messages yet — be the first to leave one!</div>';return;}
  wall.innerHTML=all.map(m=>`
    <div class="msg-card">
      ${m.local?`<button class="msg-del" type="button" data-del="${esc(m.id)}" title="Delete" aria-label="Delete message">✕</button>`:''}
      <div class="msg-text">${esc(m.text)}</div>
      <div class="msg-from">${msgAvatar(m.from)}<div>${esc(m.from)}${m.local?'<small>on this device</small>':''}</div></div>
    </div>`).join('');
}
function setHint(t,err){const h=document.getElementById('msgHint');h.textContent=t;h.classList.toggle('err',!!err);}
function readMsgForm(){
  const name=document.getElementById('msgName').value.trim()||'Anonymous';
  const text=document.getElementById('msgText').value.trim();
  return {name,text};
}

function initExtras(){
  /* jumlah siswa otomatis */
  const n=students.length;
  document.getElementById('statStudents').textContent=n;
  document.getElementById('subCount').textContent=n;

  /* pencarian + filter */
  document.getElementById('studentSearch').addEventListener('input',applyFilter);
  document.getElementById('roleChips').addEventListener('click',e=>{
    const b=e.target.closest('.chip'); if(!b)return;
    roleFilter=b.dataset.f;
    document.querySelectorAll('#roleChips .chip').forEach(x=>x.classList.toggle('active',x===b));
    applyFilter();
  });
  applyFilter();

  /* klik kartu → profil */
  document.getElementById('studentsGrid').addEventListener('click',e=>{
    const c=e.target.closest('.student-card'); if(c)openProfile(+c.dataset.i);
  });
  document.addEventListener('keydown',e=>{
    if(!document.getElementById('profile').classList.contains('open'))return;
    if(e.key==='Escape')closeProfile({target:{id:'profile'}});
    if(e.key==='ArrowRight')stepProfile(1);
    if(e.key==='ArrowLeft')stepProfile(-1);
  });

  /* timeline */
  renderTimeline();

  /* pesan */
  document.getElementById('studentNames').innerHTML=students.map(s=>`<option value="${esc(s.name)}">`).join('');
  renderMessages();
  const ta=document.getElementById('msgText');
  ta.addEventListener('input',()=>{document.getElementById('msgCount').textContent=`${ta.value.length} / 280`;});
  document.getElementById('msgForm').addEventListener('submit',e=>{
    e.preventDefault();
    const {name,text}=readMsgForm();
    if(text.length<2){setHint('Please write a message first.',true);return;}
    const arr=loadLocalMsgs();
    arr.push({id:String(Date.now()),from:name,text});
    if(!saveLocalMsgs(arr)){setHint('Could not save on this device (browser storage is blocked).',true);return;}
    ta.value='';document.getElementById('msgCount').textContent='0 / 280';
    setHint('Posted! ✦ Want it to reach the admin too? Tap “Send via WhatsApp”.',false);
    renderMessages();
  });
  document.getElementById('msgWA').addEventListener('click',()=>{
    const {name,text}=readMsgForm();
    if(text.length<2){setHint('Please write a message first.',true);return;}
    const msg=`Message & Impression for Class TKJ 2\nFrom: ${name}\n\n${text}`;
    window.open(`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(msg)}`,'_blank','noopener');
  });
  document.getElementById('msgWall').addEventListener('click',e=>{
    const b=e.target.closest('[data-del]'); if(!b)return;
    saveLocalMsgs(loadLocalMsgs().filter(m=>m.id!==b.dataset.del));
    renderMessages();
  });
}

/* ── INIT ──────────────────────────────────────────── */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hidden'),2400);
  renderStudents();
  initExtras();
  setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>obs.observe(el)),300);
});