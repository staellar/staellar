
/* EDIT HERE. photo / image: a data: URI of the picture. link: video URL. */
const members=[
 {name:"Member 1",role:"Guild leader · DPS",weapons:"Nameless Sword + Nameless Spear",photo:"assets/images/1 (5).JPG"},
 {name:"Member 2",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:""},
 {name:"Member 3",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 4",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 5",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:""},
 {name:"Member 6",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 7",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 8",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 9",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 10",role:"Healer",weapons:"Panacea Fan + Soulshade Umbrella",photo:""},
 {name:"Member 11",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 12",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""},
  {name:"Member 13",role:"Tank",weapons:"Thundercry Blade + Stormbreaker Spear",photo:""},
 {name:"Member 14",role:"DPS",weapons:"Infernal Twinblades + Mortal Rope Dart",photo:""}
];
const schedule=[["Monday","Free play"],["Tuesday","9:00 PM · Dungeon runs"],
["Wednesday","9:00 PM · Boss hunting"],
["Thursday","Free play"],
["Friday","10:00 PM · Raid night"],
["Saturday","9:00 PM · Guild war / PvP"],
["Sunday","8:00 PM · Group photo and hangout"]
];

const gallery=[
    {title:"Guild group photo",image:"assets/images/IMG_5762.PNG",link:""},
    {title:"Boss fight highlights",image:"assets/images/IMG_5762.PNG",link:""},
    {title:"Scenery and fashion shots",image:"assets/images/IMG_5762.PNG",link:""}
        ];
/* duo: photo of the pair. a / b: each partner's name and solo photo. */
const partners=[
 {duo:"assets/images/IMG_7887.JPG.jpeg",a:{name:"Member 1",photo:"assets/images/member1.jpg"},b:{name:"Member 2",photo:"assets/images/member2.jpg"}},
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
