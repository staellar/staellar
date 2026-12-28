
// ----------- // MEMBER LIST SCRIPT // ---------------------- //
const members=[
 {name:"Blacky",role:"Guild leader · DPS",weapons:"Trialedge Spear + Peakwane Spear",photo:"assets/img/paan.webp"},
 {name:"Sylūs",role:"Vice Master . DPS ",weapons:"Strategic Sword + Heavenquaker Spear",photo:"assets/img/Izzy.webp"},
 {name:"Seirén",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:"assets/img/seiren.webp"},
 {name:"Qolin",role:"DPS",weapons:"Nameless sword + Nameless spear",photo:"assets/img/Qolin.webp"},
  {name:"LönëScälë",role:"DPS",weapons:"Nameless Sword + Nameless Spear",photo:"assets/img/furo.webp"},
    {name:"naddyx",role:"DPS",weapons:"Nameless sword + Nameless spear",photo:"assets/img/nad.webp"},
    {name:"BedulTheGreat",role:"DPS",weapons:"Snowparting Blade + Phalanxbane Blade",photo:"assets/img/muaz.webp"},
    {name:"Ayoiiiichan",role:"DPS + Healer",weapons:"Snowparting blade + phalanxbane blade",photo:"assets/img/ayoi.webp"},
    {name:"maiera",role:"DPS",weapons:"Snowparting blade + phalanxbane blade",photo:"assets/img/mai.webp"},
    {name:"ZENxu",role:"DPS",weapons:"Nameless sword + Nameless spear",photo:"assets/img/zen.webp"},
 {name:"RisSukaTouch",role:"DPS",weapons:"Snowparting blade + phalanxbane blade",photo:"assets/img/Ris.webp"},
 {name:"Snõwy",role:"Tank",weapons:"Mo blade + Stormbreaker spear",photo:"assets/img/Snow.webp"},
  {name:"Kimdkja",role:"DPS",weapons:"Strategic Sword + Heavenquaker Spear",photo:"assets/img/kim.webp"},
 {name:"ariaul",role:"Healer + DPS",weapons:"Panacea Fan + Soulshade Umbrella",photo:"assets/img/ariaul.webp"},
  {name:"Lily花",role:"DPS",weapons:"Heavenwill Gauntlets + Skygrasp Rope Dart",photo:"assets/img/lily.webp"},
  {name:"Nilam",role:"DPS",weapons:"Nameless Sword + Strategic Sword",photo:"assets/img/nilam.webp"},
 {name:"PanglimaHitamEX",role:"DPS",weapons:"Snowparting Blade + Phalanxbane Blade",photo:"assets/img/panglima.webp"},
 {name:"NoctisBlade",role:"DPS",weapons:"Heavenwill Gauntlets + Skygrasp Rope Dart",photo:"assets/img/noctis.webp"},
  {name:"Zuzureen",role:"DPS",weapons:"Vernal umbrella + Inkwell fan",photo:"assets/img/zuzu.webp"},
  {name:"CLouD竜",role:"DPS",weapons:"Drunkfist gauntlet+ River Twinblade",photo:"assets/img/cloud.webp"},
  {name:"Iryaaaa",role:"DPS",weapons:"Snowparting Blade + Phalanxbane Blade",photo:"assets/img/irya.webp"},
  {name:"mochimin",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:"assets/img/mochimin.webp"},
   {name:"MY'Six-Nine",role:"DPS",weapons:"Nameless sword + Nameless Spear",photo:"assets/img/IS.webp"},
  {name:"nurshah",role:"DPS",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""}
];

// ----------- // GUILD SCHEDULE SCRIPT // ---------------------- //
const schedule=[
["Monday","8:30 PM · Guild Party\n9:00 PM · Hero Realm / Guild Hero Realm\n9:00 PM · Breaking Army"],
["Tuesday","8:30 PM · Guild Party\n9:00 PM · Exploration maybe"],
["Wednesday","8:30 PM · Guild Party\n9:00 PM · Hero Realm / Guild Hero Realm"],
["Thursday","8:30 PM · Guild Party\n9:00 PM · Free play"],
["Friday","8:30 PM · Guild Party\n9:00 PM · Breaking Army"],
["Saturday","8:30 PM · Guild war / Showdown\n9:00 PM · Guild Party"],
["Sunday","8:30 PM · Guild war / Showdown\n9:00 PM · Guild Party"]
];

// ----------- // GALLERY SCRIPT // ---------------------- //

const gallery=[
    {title:"Guild group photo",image:"assets/img/IMG_5762.webp",link:""},
    {title:"Boss fight highlights",image:"assets/img/IMG_5762.webp",link:""},
    {title:"Scenery and fashion shots",image:"assets/img/IMG_5762.webp",link:""},
    {title:"Guild group photo",image:"assets/img/IMG_5762.webp",link:""},
        ];
/* duo: photo of the pair. a / b: each partner's name and solo photo. */
const partners=[
 {duo:"assets/img/1 (12).webp",a:{name:"Blacky",photo:"assets/images/member1.jpg"},b:{name:"Sylūs",photo:"assets/images/member2.jpg"}},
 {duo:"assets/img/renfin.webp",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}},
 {duo:"",a:{name:"Member 3",photo:""},b:{name:"Member 4",photo:""}}

];

// ----------- // UNIVERSAL SCRIPT // ---------------------- //

const esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
const pic=(src,alt,cls)=>`<div class="pic ${cls}">${src?`<img src="${esc(src)}" alt="${esc(alt)}">`:"Photo coming soon"}</div>`;
m.innerHTML=members.map(x=>`<article class="card">${pic(x.photo,x.name,"")}<div class="body"><h3>${esc(x.name)}</h3><p>${esc(x.role)}</p><div>${esc(x.weapons)}</div></div></article>`).join("");
pt.innerHTML=partners.map(x=>`<article class="card">${pic(x.duo,x.a.name+" and "+x.b.name,"wide")}<div class="body"><h3>${esc(x.a.name)} &amp; ${esc(x.b.name)}</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:.5rem">${[x.a,x.b].map(y=>`<div>${pic(y.photo,y.name,"")}<p>${esc(y.name)}</p></div>`).join("")}</div></div></article>`).join("");
s.innerHTML=schedule.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td></tr>`).join("");
g.innerHTML=gallery.map(x=>`<article class="card">${pic(x.image,x.title,"wide")}<div class="body">${esc(x.title)}${x.link?` <a href="${esc(x.link)}" target="_blank" rel="noopener">Watch video</a>`:""}</div></article>`).join("");
for(let i=0;i<18;i++){const p=document.createElement("i");p.className="petal";p.style.cssText=`left:${Math.random()*110}%;animation-duration:${7+Math.random()*7}s;animation-delay:-${Math.random()*14}s`;document.querySelector("header").append(p)}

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

// ----------- // BIRTHDAY SCRIPT // ---------------------- //

(() => {
    // [name, month, day] - put your members here
    const birthdays = [
        ["Sylus", 4, 12],
        ["Blacky", 4, 16],
        ["Seirén", 7, 18],
        ["Nilam", 11, 21],
        ["Zuzureen", 1, 23],
        ["Qolin", 1, 23],
        ["Snowy", 6, 11],
        ["LönëScälë", 11, 10],
        ["Lily花", 3, 20],
        ["Kimdkja", 10, 31],
        ["Ayoiiiichan", 6, 6],
        ["Ariaul", 11, 6],
        ["Iryaaaa", 11, 8],
        ["ZENxu", 3, 5],
        ["maiera", 3, 4],
        ["BedulTheGreat", 8, 1],
        ["CLouD", 7, 13],
        ["naddyx", 5, 10],
        ["MY'Six-Nine", 9, 11],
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

// ----------- // GUILD NUMBER COPY SCRIPT // ---------------------- //
    const copyBtn = document.getElementById('copy');
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(document.getElementById('guildno').textContent);
            copyBtn.textContent = 'Copied!';
        } catch {
            copyBtn.textContent = 'Select the number to copy';
        }
        setTimeout(() => copyBtn.textContent = 'Copy', 2000);
    });

// ----------- // SERVICE SCRIPT // ---------------------- //

   (() => {
        const services = [
        {name: "CLouD竜", offer: "Upgrade · Weapon Build", info: "Price and available times here", status: "Open",
         discordLink: "https://discord.com/users/1239944004364275803",
         tiktok: "https://www.tiktok.com/@finnn4447",
         posters: ["assets/img/finservice.webp"]},
        {name: "ZENxu", offer: "Joki · Exploration", info: "Price and available times here", status: "Open",
         discordLink: "https://discord.com/users/483264939826479104",
         tiktok: "https://www.tiktok.com/@ekallnzm",
         posters: ["assets/img/zen (1).webp", "assets/img/zen (2).webp", "assets/img/zen (3).webp"]}
    ];
    const make = (parent, tag, text = '', cls = '') => {
        const el = document.createElement(tag);
        el.textContent = text;
        el.className = cls;
        parent.append(el);
        return el;
    };
    services.forEach(s => {
        const card = make(document.getElementById('sv'), 'div', '', 'card');
        const slider = make(card, 'div', '', 'slider');
        const link = make(slider, 'a', '', 'pic');
        link.target = '_blank';
        const img = make(link, 'img');
        const count = s.posters.length;
        let i = 0, counter;
        const show = n => {
            i = (n + count) % count;
            img.src = link.href = s.posters[i];
            img.alt = `${s.name} service poster ${i + 1}`;
            if (counter) counter.textContent = `${i + 1} / ${count}`;
        };
        if (count > 1) {
            [['‹', -1, 'prev', 'Previous photo'], ['›', 1, 'next', 'Next photo']].forEach(([arrow, step, cls, label]) => {
                const button = make(slider, 'button', arrow, cls);
                button.type = 'button';
                button.ariaLabel = label;
                button.onclick = () => show(i + step);
            });
            counter = make(slider, 'span', '', 'count');
        }
        show(0);
        const body = make(card, 'div', '', 'body');
        make(body, 'h3', s.name);
        make(body, 'p', s.offer);
        make(body, 'div', s.info);
        make(body, 'div', 'Status: ' + s.status, s.status === 'Open' ? 'open' : 'closed');
                const social = make(body, 'div', '', 'social');
        [[s.discordLink, 'discord', 'Discord'], [s.tiktok, 'tiktok', 'TikTok']].forEach(([url, file, label]) => {
            if (!url) return;
            const a = make(social, 'a');
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener';
            const icon = make(a, 'img');
            icon.src = `assets/logo/${file}.png`;
            icon.alt = `${s.name} on ${label}`;
        });
    });
})();

// ----------- // HR BOOKING SCRIPT // ---------------------- //

(() => {
    const URL_ = 'https://script.google.com/macros/s/AKfycbyrCpRYNEXIqdZvadC-c4oRnnpYYBmi9b1V-PgTC4Nir_uzK_s3wwy9CeVLA2uWXjG4OQ/exec';
    const $ = id => document.getElementById(id);
    const make = (parent, tag, text = '') => {
        const el = document.createElement(tag);
        el.textContent = text;
        parent.append(el);
        return el;
    };
    let events;

    function options() {
        const ev = events[$('btype').value];
        $('bday').replaceChildren();
        $('brole').replaceChildren();
        ev.days.forEach(d => make($('bday'), 'option', d));
        Object.keys(ev.limits).forEach(r => make($('brole'), 'option', r));
    }

    async function load() {
        const data = await (await fetch(URL_)).json();
        events = data.events;
        if (!$('btype').options.length) {
            Object.keys(events).forEach(t => make($('btype'), 'option', t));
            options();
        }
        $('blots').replaceChildren();
        Object.entries(events).forEach(([type, ev]) => ev.days.forEach(day => {
            const box = make($('blots'), 'div');
            box.className = 'slot';
            make(box, 'h3', type);
            make(box, 'p', day);
            Object.entries(ev.limits).forEach(([role, max]) => {
                const people = data.list.filter(x => x.type === type && x.day === day && x.role === role);
                make(box, 'b', `${role} ${people.length}/${max}`);
                make(box, 'p', people.map(x => x.name).join(', ') || 'Open');
            });
        }));
    }
    const failed = () => $('bmsg').textContent = 'Could not connect. Please refresh and check the list.';

    $('btype').onchange = options;
    $('bsend').onclick = async () => {
        if (!members.some(m => m.name === $('bname').value)) {
            $('bmsg').textContent = 'Please choose your name from the list.';
            return;
        }
        $('bsend').disabled = true;
        $('bmsg').textContent = 'Booking...';
        try {
            const body = JSON.stringify({type: $('btype').value, name: $('bname').value, day: $('bday').value, role: $('brole').value});
            const result = await (await fetch(URL_, {method: 'POST', body})).json();
            await load();
            $('bmsg').textContent = result.error || 'Booked!';
        } catch { failed(); }
        $('bsend').disabled = false;
    };

    load().then(() => $('bmsg').textContent = '').catch(failed);
})();

(() => {
    const list = document.getElementById('bnames');
    list.replaceChildren();
    members.forEach(m => {
        const option = document.createElement('option');
        option.value = m.name;
        const plain = m.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (plain !== m.name) option.label = plain;
        list.append(option);
    });
})();

(() => {
    const now = new Date(Date.now() + 8 * 36e5);   // Malaysia time
    const monday = new Date(now);
    monday.setUTCDate(now.getUTCDate() - (now.getUTCDay() + 6) % 7);
    const sunday = new Date(monday);
    sunday.setUTCDate(monday.getUTCDate() + 6);

    const show = (d, options) => d.toLocaleDateString('en-GB', {timeZone: 'UTC', ...options});
    const short = {day: 'numeric', month: 'short'};
    const number = Math.ceil(monday.getUTCDate() / 7);

    document.getElementById('bweek').textContent =
        `Booking for Week ${number} of ${show(monday, {month: 'long'})} (${show(monday, short)} to ${show(sunday, short)})`;
})();


// ----------- // GVG RECORDS // ----------- //
(() => {
    const URL_ = 'https://script.google.com/macros/s/AKfycbxiVl5iPgWe3TFNh7Xd2LSQqWCXTk7RGOp9sKpFg0YNj4NyhfGVY68OhkBQF8E86y-trg/exec';
    const CATS = ['Attendance', 'MVP', 'Damage', 'Heal', 'Halftime'];
    const $ = id => document.getElementById(id);
    const make = (parent, tag, text = '') => {
        const el = document.createElement(tag);
        el.textContent = text;
        parent.append(el);
        return el;
    };
    let password = '', rows = [], view = 'All';
    $('gdate').value = new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10);

    CATS.forEach(cat => {
        const group = make($('gpick'), 'details');
        make(group, 'summary', cat);
        members.forEach(m => {
            const label = make(group, 'label');
            const box = make(label, 'input');
            box.type = 'checkbox';
            box.value = m.name;
            box.dataset.cat = cat;
            label.append(m.name);
        });
    });
    const boxes = () => [...$('gpick').querySelectorAll('input')];

    function fill() {
        boxes().forEach(box => box.checked = rows.some(r =>
            r[0] === 'D' + $('gdate').value && r[1] === box.dataset.cat && r[2] === box.value));
    }

    function draw() {
        const year = 'D' + $('gdate').value.slice(0, 4);
        const totals = {};
        rows.filter(r => r[0].startsWith(year)).forEach(([, cat, name]) => {
            totals[name] ??= {};
            totals[name][cat] = (totals[name][cat] || 0) + 1;
        });
        const cols = view === 'All' ? CATS : [view];
        const key = cols[0];
        const list = Object.entries(totals)
            .filter(([, t]) => view === 'All' || t[view])
            .sort((a, b) => (b[1][key] || 0) - (a[1][key] || 0));
        $('gtable').replaceChildren();
        const head = make($('gtable'), 'tr');
        ['Member', ...cols].forEach(c => make(head, 'th', c));
        list.forEach(([name, t]) => {
            const tr = make($('gtable'), 'tr');
            make(tr, 'td', name);
            cols.forEach(c => make(tr, 'td', t[c] || 0));
        });
    }

    async function call(extra = {}) {
        const data = await (await fetch(URL_, {method: 'POST', body: JSON.stringify({password, ...extra})})).json();
        if (data.error) throw new Error(data.error);
        rows = data.rows;
    }

    async function run(button, extra, done) {
        button.disabled = true;
        $('gmsg').textContent = 'Please wait...';
        try {
            await call(extra);
            $('glogin').hidden = true;
            $('gpanel').hidden = false;
            fill();
            draw();
            $('gmsg').textContent = done;
        } catch (error) {
            $('gmsg').textContent = error.message;
        }
        button.disabled = false;
    }

    $('genter').onclick = () => {
        password = $('gpass').value;
        run($('genter'), {}, '');
    };
    $('gsave').onclick = () => {
        if (!$('gdate').value) return $('gmsg').textContent = 'Choose a date.';
        const entries = boxes().filter(b => b.checked).map(b => [b.dataset.cat, b.value]);
        run($('gsave'), {date: $('gdate').value, entries}, 'Saved!');
    };
    $('gdate').onchange = () => { fill(); draw(); };
    ['All', ...CATS].forEach(name => {
        const button = make($('gfilter'), 'button', name);
        button.type = 'button';
        button.onclick = () => { view = name; draw(); };
    });
})();