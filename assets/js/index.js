
/* EDIT HERE. photo / image: a data: URI of the picture. link: video URL. */
const members=[
 {name:"Blacky",role:"Guild leader · DPS",weapons:"Trialedge Spear + Peakwane Spear",photo:""},
 {name:"Sylūs",role:"Vice Master . DPS ",weapons:"Strategic Sword + Heavenquaker Spear",photo:"assets/images/Izzy.PNG"},
 {name:"Seirén",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:"assets/images/seiren.jpg"},
 {name:"Qolin",role:"DPS",weapons:"Nameless sword + Nameless spear",photo:"assets/images/Qolin.png"},
  {name:"LönëScälë",role:"DPS",weapons:"Nameless Sword + Nameless Spear",photo:"assets/images/furo.png"},
 {name:"RisSukaTouch",role:"DPS",weapons:"Snowparting blade + phalanxbane blade",photo:"assets/images/Ris.png"},
 {name:"Snõwy",role:"Tank",weapons:"Mo blade + Stormbreaker spear",photo:"assets/images/Snow.png"},
  {name:"Kimdkja",role:"DPS",weapons:"Strategic Sword + Heavenquaker Spear",photo:"assets/images/kim.png"},
 {name:"Member 9",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 10",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:""},
 {name:"Member 11",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 12",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 13",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 14",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""}
];
const schedule=[
["Monday","8:30 PM · Guild Party\n9:00 PM · Hero Realm / Guild Hero Realm\n9:00 PM · Breaking Army"],
["Tuesday","8:30 PM · Guild Party\n9:00 PM · Exploration maybe"],
["Wednesday","8:30 PM · Guild Party\n9:00 PM · Hero Realm / Guild Hero Realm"],
["Thursday","8:30 PM · Guild Party\n9:00 PM · Free play"],
["Friday","8:30 PM · Guild Party\n9:00 PM · Breaking Army"],
["Saturday","8:30 PM · Guild war / Showdown\n9:00 PM · Guild Party"],
["Sunday","8:30 PM · Guild war / Showdown\n9:00 PM · Guild Party"]
];

const gallery=[
    {title:"Guild group photo",image:"assets/images/IMG_5762.PNG",link:""},
    {title:"Boss fight highlights",image:"assets/images/IMG_5762.PNG",link:""},
    {title:"Scenery and fashion shots",image:"assets/images/IMG_5762.PNG",link:""},
    {title:"Guild group photo",image:"assets/images/IMG_5762.PNG",link:""},
        ];
/* duo: photo of the pair. a / b: each partner's name and solo photo. */
const partners=[
 {duo:"assets/images/IMG_7887.JPG.jpeg",a:{name:"Blacky",photo:"assets/images/member1.jpg"},b:{name:"Sylūs",photo:"assets/images/member2.jpg"}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}}

];

const esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
const pic=(src,alt,cls)=>`<div class="pic ${cls}">${src?`<img src="${esc(src)}" alt="${esc(alt)}">`:"Photo coming soon"}</div>`;
m.innerHTML=members.map(x=>`<article class="card">${pic(x.photo,x.name,"")}<div class="body"><h3>${esc(x.name)}</h3><p>${esc(x.role)}</p><div>${esc(x.weapons)}</div></div></article>`).join("");
pt.innerHTML=partners.map(x=>`<article class="card">${pic(x.duo,x.a.name+" and "+x.b.name,"wide")}<div class="body"><h3>${esc(x.a.name)} &amp; ${esc(x.b.name)}</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:.5rem">${[x.a,x.b].map(y=>`<div>${pic(y.photo,y.name,"")}<p>${esc(y.name)}</p></div>`).join("")}</div></div></article>`).join("");
s.innerHTML=schedule.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td></tr>`).join("");
g.innerHTML=gallery.map(x=>`<article class="card">${pic(x.image,x.title,"wide")}<div class="body">${esc(x.title)}${x.link?` <a href="${esc(x.link)}" target="_blank" rel="noopener">Watch video</a>`:""}</div></article>`).join("");
for(let i=0;i<18;i++){const p=document.createElement("i");p.className="petal";p.style.cssText=`left:${Math.random()*110}%;animation-duration:${7+Math.random()*7}s;animation-delay:-${Math.random()*14}s`;document.querySelector("header").append(p)}



    // const box = document.getElementById('m');
    // const hint = document.createElement('p');
    // hint.className = 'hint';
    // hint.textContent = 'Scroll for more ↓';
    // box.after(hint);

    // function updateHint() {
    //     const more = box.scrollHeight - box.scrollTop - box.clientHeight > 20;
    //     box.classList.toggle('more', more);
    //     hint.hidden = !more;
    // }
    // box.addEventListener('scroll', updateHint);
    // new ResizeObserver(updateHint).observe(box);
    // updateHint();

    ['m', 'pt'].forEach(id => {
        const box = document.getElementById(id);
        const hint = document.createElement('p');
        hint.className = 'hint';
        hint.textContent = 'Scroll for more ↓';
        box.after(hint);

        function updateHint() {
            const more = box.scrollHeight - box.scrollTop - box.clientHeight > 20;
            box.classList.toggle('more', more);
            hint.hidden = !more;
        }
        box.addEventListener('scroll', updateHint);
        new ResizeObserver(updateHint).observe(box);
        updateHint();
    });

(() => {
    const search = document.getElementById('search');
    const buttons = document.querySelectorAll('#tools button');
    const list = document.getElementById('m');
    let role = '';

    function filter() {
        const text = search.value.trim().toLowerCase();
        let shown = 0;
        list.querySelectorAll('.card').forEach(card => {
            const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const job = card.querySelector('.body p')?.textContent.toLowerCase() || '';
            card.hidden = !(name.includes(text) && job.includes(role));
            card.classList.toggle('page', !card.hidden && shown % 6 === 0);
            if (!card.hidden) shown++;
        });
        document.getElementById('none').hidden = shown > 0;
        list.scrollTo(0, 0);
        list.dispatchEvent(new Event('scroll'));
    }

    search.addEventListener('input', filter);
    buttons.forEach(button => button.addEventListener('click', () => {
        role = button.dataset.role;
        buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
        filter();
    }));
    filter();
})();


(() => {
    const search = document.getElementById('psearch');
    const list = document.getElementById('pt');

    search.addEventListener('input', () => {
        const text = search.value.trim().toLowerCase();
        let shown = 0;
        list.querySelectorAll(':scope > .card').forEach(card => {
            const names = card.querySelector('h3')?.textContent.toLowerCase() || '';
            card.hidden = !names.includes(text);
            card.classList.toggle('page', !card.hidden && shown % 2 === 0);
            if (!card.hidden) shown++;
        });
        document.getElementById('pnone').hidden = shown > 0;
        list.scrollTo(0, 0);
        list.dispatchEvent(new Event('scroll'));
    });
    search.dispatchEvent(new Event('input'));
})();



(() => {
    // [name, month, day] - put your members here
    const birthdays = [
        ["Sylus", 4, 12],
        ["Blacky", 4, 16],
        ["Seirén", 7, 18],
        ["RisSukaTouch", 4, 30]
    ];
    const $ = id => document.getElementById(id);
    const today = new Date();
    let view = new Date(today.getFullYear(), today.getMonth(), 1);

    function add(parent, tag, text, cls = '') {
        const el = document.createElement(tag);
        el.textContent = text;
        el.className = cls;
        parent.append(el);
        return el;
    }

    function draw() {
        const y = view.getFullYear(), m = view.getMonth();
        const total = new Date(y, m + 1, 0).getDate();
        const list = birthdays
            .filter(b => b[1] === m + 1)
            .map(([name, , d]) => [name, Math.min(d, total)])
            .sort((a, b) => a[1] - b[1]);

        $('month').textContent = view.toLocaleString('en', {month: 'long', year: 'numeric'});
        $('days').replaceChildren();
        $('blist').replaceChildren();
        ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d => add($('days'), 'b', d));
        for (let i = 0; i < view.getDay(); i++) add($('days'), 'span', '');

        for (let d = 1; d <= total; d++) {
            const cell = add($('days'), 'span', d);
            const names = list.filter(b => b[1] === d).map(b => b[0]);
            if (names.length) {
                cell.classList.add('bday');
                cell.title = names.join(', ');
                add(cell, 'small', '🎂');
            }
            if (new Date(y, m, d).toDateString() === today.toDateString()) cell.classList.add('today');
        }

        list.forEach(([name, d]) => add($('blist'), 'li', `🎂 ${d} · ${name}`));
        if (!list.length) add($('blist'), 'li', 'No birthdays this month.');
    }

    $('prev').onclick = () => { view.setMonth(view.getMonth() - 1); draw(); };
    $('next').onclick = () => { view.setMonth(view.getMonth() + 1); draw(); };
    draw();
})();
