const D=window.DATA, $=s=>document.querySelector(s), app=$('#app');
const DOME='M540.0 414.5L540.2 416.5L540.6 419.5L541.0 422.5L541.4 425.5L542.0 428.5L542.5 431.5L543.1 434.5L543.9 437.5L544.6 440.5L545.4 443.5L546.3 446.5L547.3 449.5L548.3 452.5L549.4 455.5L550.6 458.5L551.8 461.5L553.2 464.5L554.6 467.5L556.1 470.5L557.8 473.5L559.5 476.5L561.3 479.5L563.3 482.5L565.3 485.5L567.4 488.5L569.7 491.5L572.1 494.5L574.7 497.5L577.3 500.5L580.2 503.5L583.2 506.5L586.4 509.5L589.5 512.5L592.7 515.5L596.0 518.5L599.2 521.5L602.4 524.5L605.6 527.5L608.9 530.5L612.1 533.5L615.2 536.5L618.3 539.5L621.4 542.5L624.4 545.5L627.3 548.5L630.2 551.5L632.9 554.5L635.6 557.5L638.2 560.5L640.7 563.5L643.2 566.5L645.5 569.5L647.7 572.5L649.8 575.5L651.8 578.5L653.7 581.5L655.5 584.5L657.2 587.5L658.7 590.5L660.2 593.5L661.5 596.5L662.8 599.5L664.0 602.5L665.0 605.5L666.0 608.5L666.7 611.5L667.5 614.5L668.1 617.5L668.7 620.5L669.1 623.5L669.4 626.5L669.6 629.5L669.8 632.5L669.8 635.5L669.8 638.5L669.6 641.5L669.4 644.5L669.1 647.5L668.7 650.5L668.2 653.5L667.8 655.5L667.8 656.0L412.1 656.0L412.1 655.5L411.8 653.5L411.3 650.5L410.9 647.5L410.6 644.5L410.4 641.5L410.2 638.5L410.2 635.5L410.2 632.5L410.4 629.5L410.6 626.5L410.9 623.5L411.3 620.5L411.9 617.5L412.5 614.5L413.2 611.5L414.0 608.5L415.0 605.5L416.0 602.5L417.2 599.5L418.4 596.5L419.8 593.5L421.3 590.5L422.8 587.5L424.5 584.5L426.3 581.5L428.2 578.5L430.2 575.5L432.3 572.5L434.5 569.5L436.9 566.5L439.3 563.5L441.8 560.5L444.4 557.5L447.1 554.5L449.8 551.5L452.7 548.5L455.6 545.5L458.6 542.5L461.7 539.5L464.7 536.5L468.0 533.5L471.2 530.5L474.4 527.5L477.6 524.5L480.8 521.5L484.0 518.5L487.3 515.5L490.5 512.5L493.7 509.5L496.8 506.5L499.8 503.5L502.6 500.5L505.3 497.5L507.9 494.5L510.3 491.5L512.5 488.5L514.7 485.5L516.7 482.5L518.7 479.5L520.5 476.5L522.2 473.5L523.9 470.5L525.4 467.5L526.8 464.5L528.2 461.5L529.4 458.5L530.6 455.5L531.7 452.5L532.7 449.5L533.7 446.5L534.6 443.5L535.4 440.5L536.1 437.5L536.8 434.5L537.4 431.5L538.0 428.5L538.5 425.5L539.0 422.5L539.4 419.5L539.8 416.5Z';
$('#logo').innerHTML=`<path class="l-ring" pathLength="1" d="M782 370A296 296 0 1 1 464 254.5" fill="none" stroke="#F39624" stroke-width="90" stroke-linecap="round"/><g class="l-dome"><path d="${DOME}"/><path d="M408 682h264v46H408zM532 345h16v70h-16z"/></g><circle class="l-dot" cx="641" cy="262" r="60"/>`;

const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>new Date().toLocaleDateString('sv');
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),1800)}

// the logo's parts, reused everywhere: open ring, dot, dome on two bars
const ARC='M782 370A296 296 0 1 1 464 254.5';
const glyph={
  quran:'<path d="M540 455C490 415 420 410 370 430V650C420 630 490 635 540 675C590 635 660 630 710 650V430C660 410 590 415 540 455Z"/><path d="M540 455V675" stroke="#fff" stroke-width="16"/>',
  dua:`<path transform="translate(540 540) scale(.8) translate(-540 -540)" d="${DOME}M408 682h264v46H408z"/>`,
  zikr:[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${540+120*Math.cos(i*Math.PI/4)}" cy="${540+120*Math.sin(i*Math.PI/4)}" r="40"/>`).join(''),
  story:'<path d="M420 440h200a40 40 0 0 1 40 40v200H450a30 30 0 0 1-30-30z"/><path stroke="#888" stroke-width="22" d="M465 500h140M465 555h140M465 610h90"/>',
  sleep:'<path d="M590 395C500 410 440 480 440 565C440 655 515 720 600 720C650 720 695 700 725 665C610 680 530 615 530 525C530 470 550 425 590 395Z"/>'
};
const ringSvg=inner=>`<svg viewBox="190 180 700 700" aria-hidden="true"><path d="${ARC}" fill="none" stroke="#F39624" stroke-width="80" stroke-linecap="round"/><circle cx="641" cy="262" r="60"/>${inner}</svg>`;
const numRing=n=>ringSvg(`<text x="540" y="620" text-anchor="middle" font-size="${n>99?200:230}" font-weight="800">${n}</text>`);
// dome silhouette that crowns the black blocks
const DOMETOP='<svg class="top" viewBox="0 0 360 150" aria-hidden="true"><circle cx="232" cy="22" r="17" fill="#141210"/><path d="M177 20h6v34h-6z" fill="#141210"/><path d="M180 48C190 98 360 88 360 150H0C0 88 170 98 180 48Z" fill="#141210"/></svg>';
const dome=inner=>`<section class="dome">${DOMETOP}<div class="body">${inner}</div><div class="base"></div></section>`;
const actions=id=>`<button class="btn fill" data-story="${id}">В сторис</button><button class="btn" data-copy="${id}">Копировать</button><button class="btn" data-link="${id}">Ссылка</button>`;

function card(id,o={}){
  const x=D.items[id];
  return `<article class="card"><h3>${esc(x.t)}${x.n>1?` <span class="o">×${x.n}</span>`:''}</h3>
  <div class="ar" lang="ar">${esc(x.ar)}</div>${x.tr?`<p class="tr"><small>Транскрипция</small>${esc(x.tr)}</p>`:''}<p class="ru">${esc(x.ru)}</p><div class="src">${/Бухари|Муслим/.test(x.src)?'<span class="sahih">✓ Сахих</span> ':''}${esc(x.src)}</div>
  <div class="row">${actions(id)}${o.count?`<button class="btn count ${o.done>=x.n?'done':''}" data-count="${id}">${o.done>=x.n?'✓':o.done+' / '+x.n}</button>`:''}</div></article>`;
}
const ICON={
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  wave:'<path d="M3 9c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0"/>',
  rain:'<path d="M7 14a4 4 0 1 1 1-7.9A5 5 0 0 1 18 8a3 3 0 0 1-1 6zM8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
  battery:'<path d="M3 8h15v8H3zM21 11v2M7 11v2"/>',
  drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3 0-6 1-9z"/>',
  heart:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
  plus:'<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>',
  moon:'<path d="M15 4a8 8 0 1 0 5 12A7 7 0 0 1 15 4z"/>',
  fork:'<path d="M12 21v-7L5 7M12 14l7-7M5 12V7h5M19 12V7h-5"/>',
  coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 10h4.5M9 14h4.5"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',
  sprout:'<path d="M12 21v-8M12 13C12 8 8 6 4 7c0 4 3 6 8 6zM12 11c0-5 4-7 8-6 0 4-3 6-8 6z"/>',
  candle:'<path d="M12 2v3M5 12c0-4 4-4 7-7 3 3 7 3 7 7zM6 12v9M18 12v9M3 21h18M10 21v-4a2 2 0 0 1 4 0v4"/>', // drawn as a gumbez
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]||''}</svg>`;
const moods=cur=>`<div class="moods">${D.moods.map(m=>`<a class="mood ${m.id===cur?'on':''}" href="#/mood/${m.id}"><i>${icon(m.i)}</i><span>${m.t}</span></a>`).join('')}</div>`;
const DAYS={morning:'Утренние дуа',evening:'Вечерние дуа'};

const HIJRI=['Мухаррам','Сафар','Раби аль-авваль','Раби ас-сани','Джумада аль-уля','Джумада ас-сани','Раджаб','Шаабан','Рамадан','Шавваль','Зуль-каада','Зуль-хиджа'];
function dateBlock(){
  const now=new Date();
  const h=Object.fromEntries(new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(now).map(p=>[p.type,p.value]));
  const year=(h.year||h.relatedYear||'').match(/\d+/)?.[0]||'';
  const wd=now.toLocaleDateString('ru-RU',{weekday:'long'});
  const greg=now.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}).replace(' г.','');
  return `<section class="date">
    <div class="dial"><svg viewBox="180 180 720 720" aria-hidden="true">
      <path class="l-ring" pathLength="1" d="${ARC}" fill="none" stroke="#F39624" stroke-width="56" stroke-linecap="round"/>
      <g class="sat"><circle cx="540" cy="244" r="44" fill="#fff"/></g></svg>
      <div class="day"><b data-count-to="${h.day}">${h.day}</b></div></div>
    <div class="when"><div class="hm"><span>${HIJRI[h.month-1]}</span></div><div class="hy">${year} г. по хиджре</div>
      <div class="gr">${wd[0].toUpperCase()+wd.slice(1)}<br>${greg}</div></div>
  </section><button class="remind" data-remind>${icon('bell')} Напоминания</button>${now.getDay()===5?'<a class="friday" href="#/quran/18">Пятница — прочитайте суру «Аль-Кахф» →</a>':''}`;
}
function countUp(){
  const el=$('[data-count-to]');if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const to=+el.dataset.countTo,t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=Math.max(1,Math.round(to*(1-(1-k)**3)));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

// Коран
const SURAHS='Аль-Фатиха,Аль-Бакара,Алю Имран,Ан-Ниса,Аль-Маида,Аль-Анам,Аль-Араф,Аль-Анфаль,Ат-Тауба,Юнус,Худ,Юсуф,Ар-Рад,Ибрахим,Аль-Хиджр,Ан-Нахль,Аль-Исра,Аль-Кахф,Марьям,Та Ха,Аль-Анбийа,Аль-Хадж,Аль-Муминун,Ан-Нур,Аль-Фуркан,Аш-Шуара,Ан-Намль,Аль-Касас,Аль-Анкабут,Ар-Рум,Лукман,Ас-Саджда,Аль-Ахзаб,Саба,Фатыр,Йа Син,Ас-Саффат,Сад,Аз-Зумар,Гафир,Фуссылат,Аш-Шура,Аз-Зухруф,Ад-Духан,Аль-Джасия,Аль-Ахкаф,Мухаммад,Аль-Фатх,Аль-Худжурат,Каф,Аз-Зарият,Ат-Тур,Ан-Наджм,Аль-Камар,Ар-Рахман,Аль-Вакиа,Аль-Хадид,Аль-Муджадала,Аль-Хашр,Аль-Мумтахана,Ас-Сафф,Аль-Джумуа,Аль-Мунафикун,Ат-Тагабун,Ат-Талак,Ат-Тахрим,Аль-Мульк,Аль-Калам,Аль-Хакка,Аль-Мааридж,Нух,Аль-Джинн,Аль-Муззаммиль,Аль-Муддассир,Аль-Кыяма,Аль-Инсан,Аль-Мурсалят,Ан-Наба,Ан-Назиат,Абаса,Ат-Таквир,Аль-Инфитар,Аль-Мутаффифин,Аль-Иншикак,Аль-Бурудж,Ат-Тарик,Аль-Аля,Аль-Гашия,Аль-Фаджр,Аль-Баляд,Аш-Шамс,Аль-Лейл,Ад-Духа,Аш-Шарх,Ат-Тин,Аль-Аляк,Аль-Кадр,Аль-Баййина,Аз-Зальзаля,Аль-Адият,Аль-Кариа,Ат-Такасур,Аль-Аср,Аль-Хумаза,Аль-Филь,Курайш,Аль-Маун,Аль-Каусар,Аль-Кафирун,Ан-Наср,Аль-Масад,Аль-Ихляс,Аль-Фаляк,Ан-Нас'.split(',');
const BASMALA='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const COUNTS=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
let surah=null; // ayahs of the open surah
const audio=new Audio();let playing=-1,playAll=false;
function stop(){audio.pause();playing=-1;playAll=false;document.querySelectorAll('[data-play]').forEach(b=>b.textContent='▶ Слушать')}
function play(i,all){
  if(!surah?.[i])return stop();
  stop();playing=i;playAll=all;
  audio.src=`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${surah[i].num}.mp3`;
  audio.play().catch(()=>{stop();toast('Не удалось включить звук')});
  const b=document.querySelector(`[data-play="${i}"]`);if(b){b.textContent='❚❚ Пауза';if(all)b.closest('.ayah').scrollIntoView({block:'center',behavior:'smooth'})}
}
audio.onended=()=>playAll?play(playing+1,true):stop();
async function loadSurah(n,ay){
  surah=null;
  try{
    const j=await (await fetch(`https://api.alquran.cloud/v1/surah/${n}/editions/quran-uthmani,ru.kuliev`)).json();
    const [ar,ru]=j.data;
    const list=ar.ayahs.map((a,i)=>{
      let t=a.text.replace('﻿','').trim();
      // the API prefixes the basmala to the first ayah; show it separately
      if(i===0&&n!==1&&n!==9)t=t.split(' ').slice(4).join(' ');
      return {num:a.number,ar:t,ru:ru.ayahs[i].text};
    });
    if(location.hash.split('/')[2]!==String(n))return;
    surah=list;
    $('#ayahs').innerHTML=list.map((a,i)=>`<div class="ayah" id="a${i+1}"><div class="num">${numRing(i+1)}<b>${n}:${i+1}</b></div><div class="ar" lang="ar">${esc(a.ar)}</div><p class="ru">${esc(a.ru)}</p>
      <div class="row"><button class="btn" data-play="${i}">▶ Слушать</button><button class="btn" data-story="${n}:${i+1}">В сторис</button></div>
    </div>`).join('')+
      `<div class="row">${n>1?`<a class="btn" href="#/quran/${n-1}">← ${SURAHS[n-2]}</a>`:''}${n<114?`<a class="btn fill" href="#/quran/${n+1}" style="margin-left:auto">${SURAHS[n]} →</a>`:''}</div>`;
    if(ay)setTimeout(()=>goAyah(ay),150);
  }catch{
    const e=$('#ayahs');if(e)e.innerHTML='<p class="note">Не получилось загрузить суру. Проверьте интернет и откройте ещё раз.</p>';
  }
}
function surahRows(q=''){
  q=q.toLowerCase().trim();
  // "2:255", "2 255" or "бакара 255" opens that ayah
  const m=q.match(/^(.+?)[\s:.,]+(\d+)$/);
  const name=m?m[1].trim():q, ay=m?+m[2]:0;
  const found=SURAHS.map((t,i)=>[t,i+1]).filter(([t,n])=>!name||(/^\d+$/.test(name)?String(n)===name:t.toLowerCase().includes(name)));
  if(ay){
    const ok=found.filter(([,n])=>ay>=1&&ay<=COUNTS[n-1]);
    return ok.map(([t,n])=>`<a href="#/quran/${n}/${ay}">${numRing(n)}<span>${t}<small>Открыть аят ${n}:${ay}</small></span></a>`).join('')||'<p class="note">Такого аята нет</p>';
  }
  return found.map(([t,n])=>`<a href="#/quran/${n}">${numRing(n)}<span>${t}<small>Аятов: ${COUNTS[n-1]}</small></span></a>`).join('')||'<p class="note">Такой суры нет</p>';
}
function goAyah(n){
  const el=document.getElementById('a'+n);
  if(!el){toast(`Аяты: от 1 до ${surah?surah.length:'…'}`);return}
  document.querySelectorAll('.ayah.hit').forEach(x=>x.classList.remove('hit'));
  el.classList.add('hit');el.scrollIntoView({block:'start',behavior:'smooth'});
}

const views={
  home(){
    const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
    const id=D.daily[day%D.daily.length], x=D.items[id];
    const last=store.get('surah',0);
    return dateBlock()+dome(`<div class="src" style="margin:0 0 6px">АЯТ ДНЯ</div><div class="ar" lang="ar">${esc(x.ar)}</div><p class="ru">${esc(x.ru)}</p><div class="src">${esc(x.src)}</div><div class="row">${actions(id)}</div>`)+
    `<button class="donate" data-donate><i>${icon('heart')}</i><span>Поддержать проект<small>Садака на развитие «Твой минбар»</small></span></button>`+
    `${last?`<div class="row" style="justify-content:center"><a class="btn fill" href="#/quran/${last}">Продолжить: ${SURAHS[last-1]}</a></div>`:''}
    <h2>Что у вас на душе?</h2>${moods()}
    <h2>Новое в Инстаграме</h2><div class="reels">${window.POSTS.map((p,i)=>`<a class="reel" href="${p[0]}" target="_blank" rel="noopener">${i?'':'<em>Новое</em>'}${ringSvg('<path d="M495 450L665 545L495 640Z"/>')}<span>${esc(p[1])}</span></a>`).join('')}<a class="reel more" href="https://www.instagram.com/tvoy.minbar/" target="_blank" rel="noopener"><span>Все посты<br>@tvoy.minbar →</span></a></div>`;
  },
  quran(n,ay){
    n=+n;
    if(!(n>=1&&n<=114)) return `<h1>Коран</h1><input class="search" id="q" type="search" placeholder="Сура или аят, например 2:255" aria-label="Поиск суры или аята"><div class="list" id="surahs">${surahRows()}</div>`;
    store.set('surah',n);loadSurah(n,+ay||0);
    return dome(`<div class="src" style="margin:0">СУРА ${n}</div><h1 style="margin:6px 0">${SURAHS[n-1]}</h1>${n!==1&&n!==9?`<div class="ar" lang="ar">${BASMALA}</div>`:''}<div class="row"><button class="btn fill" data-all>▶ Слушать суру</button><a class="btn" href="#/quran">Все суры</a></div><form class="jump" id="jump"><input id="an" type="number" inputmode="numeric" min="1" max="${COUNTS[n-1]}" placeholder="Номер аята (1–${COUNTS[n-1]})" aria-label="Номер аята"><button class="btn">Найти</button></form>`)+
    `<div id="ayahs"><p class="note">Загрузка…</p></div><p class="src">Перевод смыслов: Э. Кулиев. Чтец: Мишари Алафаси.</p>`;
  },
  dua(cat){
    if(DAYS[cat]){
      const done=store.get('azkar-'+cat+today(),{});
      return `<h1>${DAYS[cat]}</h1><div class="chips">${Object.entries(DAYS).map(([k,v])=>`<a class="chip ${k===cat?'on':''}" href="#/dua/${k}">${v}</a>`).join('')}</div>
      <p class="src">Прочитано: <b id="prog">${D[cat].filter(i=>done[i]>=D.items[i].n).length}</b> из ${D[cat].length}</p>`+D[cat].map(i=>card(i,{count:1,done:done[i]||0})).join('');
    }
    const c=D.cats.find(c=>c.id===cat);
    if(c) return `<h1>${c.t}</h1>`+c.ids.map(i=>card(i)).join('');
    const all=[...Object.entries(DAYS),...D.cats.map(c=>[c.id,c.t])];
    return `<h1>Дуа</h1><div class="list">${all.map(([k,t],i)=>`<a href="#/dua/${k}">${numRing(i+1)}<span>${t}</span></a>`).join('')}</div><h2>По состоянию</h2>${moods()}`;
  },
  mood(id){
    const m=D.moods.find(m=>m.id===id)||D.moods[0];
    return `<h1>Мне сейчас<br><span class="o">${m.t.toLowerCase()}</span></h1>${moods(m.id)}<div style="height:16px"></div>`+m.ids.map(i=>card(i)).join('');
  },
  story(id){
    const S=window.STORIES, liked=store.get('likes',[]);
    const heart=s=>`<button class="like ${liked.includes(s.id)?'on':''}" data-like="${s.id}" aria-pressed="${liked.includes(s.id)}" aria-label="Нравится">${icon('heart')}</button>`;
    const i=S.findIndex(s=>s.id===id);
    if(i>=0){const s=S[i],next=S[(i+1)%S.length];
      return `<div class="reader"><div class="rtop"><a class="back" href="#/story">← Все истории</a><button data-fs="-1" aria-label="Меньше шрифт">A−</button><button data-fs="1" aria-label="Больше шрифт">A+</button></div>
      <div class="book" style="--fs:${store.get('fs',17)}px"><div class="page"><div class="cols"><h1>${s.t}</h1><p class="lesson">${s.lesson}</p>${s.p.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="src">${s.src}<br>Краткий пересказ</div>
      <div class="fin"><p>Понравилась история?</p>${heart(s)}<button class="btn" data-share="${s.id}">Ссылка</button><a class="btn fill" href="#/story/${next.id}">Дальше: ${next.t} →</a></div></div><span class="pn"></span></div></div>
      <div class="pager"><button data-turn="-1" aria-label="Назад">‹</button><div class="bar"><i></i></div><button data-turn="1" aria-label="Вперёд">›</button></div></div>`}
    const only=id==='liked', list=only?S.filter(s=>liked.includes(s.id)):S;
    return `<h1>Истории</h1><div class="chips"><a class="chip ${only?'':'on'}" href="#/story">Все</a><a class="chip ${only?'on':''}" href="#/story/liked">Понравилось</a></div>
    <div class="stories">${list.map(s=>`<div class="scard"><a href="#/story/${s.id}"><h3>${s.t}</h3><span>${s.lesson}</span></a>${heart(s)}</div>`).join('')||'<p class="note">Нажмите на сердечко у истории, и она появится здесь</p>'}</div>`;
  },
  d(id){return D.items[id]?card(id)+'<div class="row"><a class="btn" href="#/dua">Все дуа</a></div>':views.home()},
  zikr(){
    const list=[['سُبْحَانَ اللَّهِ','СубханАллах',33,'Субхан<br>Аллах'],['الْحَمْدُ لِلَّهِ','Альхамдулиллях',33,'Альхамду<br>лиллях'],['اللَّهُ أَكْبَرُ','Аллаху акбар',34,'Аллаху<br>акбар'],['أَسْتَغْفِرُ اللَّهَ','Астагфируллах',100,'Астагфи<br>руллах']];
    const s=store.get('tasbih',{i:0,n:0}); const [ar,ru,max]=list[s.i];
    const C=2*Math.PI*282, deg=s.n/max*360, lit=Math.round(s.n/max*33);
    views.list=list;
    const beads=Array.from({length:33},(_,k)=>{const a=(k+1)/33*2*Math.PI-Math.PI/6;return `<circle class="bead ${k<lit?'on':''}" style="--k:${k}" cx="${(540+345*Math.cos(a)).toFixed(1)}" cy="${(540+345*Math.sin(a)).toFixed(1)}" r="11"/>`}).join('');
    return `<div class="tasbih">
    <div class="zrow" role="group" aria-label="Выбор зикра">${list.map((z,i)=>`<button class="z ${i===s.i?'on':''}" data-z="${i}" aria-pressed="${i===s.i}">${z[3]}</button>`).join('')}</div>
    <button class="ring" data-tap data-deg="${deg}" aria-label="Считать"><svg viewBox="170 170 740 740">
      ${beads}
      <circle class="wave" cx="540" cy="540" r="230" fill="none" stroke="#F39624" stroke-width="10"/>
      <circle class="core" cx="540" cy="540" r="232" fill="#141210"/>
      <circle cx="540" cy="540" r="282" fill="none" stroke="#fbfaf8" stroke-width="44"/>
      <circle class="arc" cx="540" cy="540" r="282" fill="none" stroke="#F39624" stroke-width="44" stroke-linecap="round" stroke-dasharray="${deg/360*C} ${C}" transform="rotate(-30 540 540)" opacity="${s.n?1:0}"/>
      <g class="orbit" style="transform:rotate(${deg}deg)"><circle cx="${540+282*Math.cos(-Math.PI/6)}" cy="${540+282*Math.sin(-Math.PI/6)}" r="42" fill="#141210" stroke="#fff" stroke-width="10"/></g>
      <text class="num" x="540" y="580" text-anchor="middle">${s.n}</text>
      <text class="of" x="540" y="668" text-anchor="middle">из ${max}</text></svg></button>
    <div class="zname"><div class="ar">${ar}</div><p>${ru}</p></div>
    <button class="btn" data-reset>Сбросить</button></div>`;
  }
};

// book reader: the text flows into columns as wide as the page, one column is one page
let pg=0,pages=1,turning=false;
function place(page){
  const c=page.querySelector('.cols');
  c.style.transform=`translateX(${-pg*(c.clientWidth+40)}px)`;
  page.querySelector('.pn').textContent=`${pg+1} / ${pages}`;
}
function layout(){
  const page=$('.book .page');if(!page)return;
  const c=page.querySelector('.cols');
  c.style.transform='none';c.style.columnWidth=c.clientWidth+'px';
  pages=Math.max(1,Math.round((c.scrollWidth+40)/(c.clientWidth+40)));
  pg=Math.min(pg,pages-1);place(page);marks();
}
function marks(){
  $('.pager .bar i').style.width=`${(pg+1)/pages*100}%`;
  $('[data-turn="-1"]').disabled=!pg;$('[data-turn="1"]').disabled=pg>=pages-1;
}
// a copy of the sheet swings on the left edge, like a paper page
function turn(d){
  const page=$('.book .page'),to=pg+d;if(!page||turning||to<0||to>=pages)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){pg=to;place(page);marks();return}
  turning=true;
  const leaf=page.cloneNode(true);leaf.classList.add('leaf');
  const flat={transform:'rotateY(0deg)',filter:'brightness(1)'},up={transform:'rotateY(-100deg)',filter:'brightness(.7)'};
  if(d>0){page.after(leaf);place(leaf);pg=to;place(page)}
  else{const from=pg;pg=to;page.after(leaf);place(leaf);pg=from}
  const end=()=>{pg=to;place(page);leaf.remove();turning=false;marks()};
  leaf.animate(d>0?[flat,up]:[up,flat],{duration:480,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=end;
}
let sx=null;
addEventListener('pointerdown',e=>{sx=e.target.closest('.book')&&!e.target.closest('button,a')?e.clientX:null});
addEventListener('pointerup',e=>{
  if(sx===null)return;const dx=e.clientX-sx;sx=null;
  if(Math.abs(dx)>40)return turn(dx<0?1:-1);
  const r=$('.book')?.getBoundingClientRect();if(r)turn(e.clientX-r.left<r.width*.3?-1:1);
});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)});
addEventListener('resize',layout);
addEventListener('click',e=>{
  const t=e.target.closest('[data-turn]'),f=e.target.closest('[data-fs]');
  if(t)turn(+t.dataset.turn);
  if(f){const v=Math.min(23,Math.max(15,store.get('fs',17)+2*+f.dataset.fs));store.set('fs',v);$('.book').style.setProperty('--fs',v+'px');layout()}
});

const NAV=[['home','#/','Главная','<path d="M540 420C548 500 660 540 660 640H420C420 540 532 500 540 420Z"/>'],['quran','#/quran','Коран',glyph.quran],['dua','#/dua','Дуа',glyph.dua],['story','#/story','Истории',glyph.story],['zikr','#/zikr','Тасбих',glyph.zikr]];
$('nav').innerHTML=NAV.map(([k,h,t,g])=>`<a href="${h}" data-tab="${k}"><svg viewBox="190 180 700 700" fill="currentColor" aria-hidden="true"><path class="r" d="${ARC}" fill="none" stroke-width="70" stroke-linecap="round"/><circle cx="641" cy="262" r="62"/>${g.replace('stroke="#fff"','stroke="#141210"')}</svg>${t}</a>`).join('');

// bottom window used by the moods and the donation button
const panel=$('#panel');let opener=null;
function openPanel(title,html){
  opener=document.activeElement;
  $('#ptitle').textContent=title;$('#pbody').innerHTML=html;
  panel.hidden=false;document.body.style.overflow='hidden';$('#pbody').scrollTop=0;$('#pclose').focus({preventScroll:true});
}
function closePanel(){if(panel.hidden)return;panel.hidden=true;document.body.style.overflow='';opener?.focus?.({preventScroll:true})}
function openMood(id){
  const m=D.moods.find(m=>m.id===id);if(!m)return;
  openPanel(m.t,m.ids.map(i=>card(i)).join(''));
}
function openReminders(){
  openPanel('Напоминания',`<p class="ru">Выберите время и добавьте напоминание в календарь телефона. Убрать его можно там же.</p>`+REMINDERS.map(r=>`<div class="rem"><h3>${r.t}</h3><small>${r.hint}</small>
    <div class="row"><input type="time" id="t-${r.id}" value="${store.get('rem-'+r.id,r.time)}" aria-label="Время">
    <button class="btn fill" data-ics="${r.id}">В календарь</button>${r.rule?`<button class="btn" data-google="${r.id}">Google</button>`:''}</div></div>`).join(''));
}
function addReminder(id,google){
  const r=REMINDERS.find(r=>r.id===id),time=$('#t-'+id).value||r.time;
  store.set('rem-'+id,time);
  if(google){window.open(googleUrl(r,time),'_blank','noopener');return}
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([icsText(r,time)],{type:'text/calendar;charset=utf-8'}));
  a.download=`minbar-${id}.ics`;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  toast('Откройте файл и нажмите «Добавить»');
}
// requisites live in donate.txt, so they can be filled in without touching the code
const PAY_HINT={'Mir':'Для переводов с карт российских банков','Mastercard, Visa':'Из любой страны. Карты, выпущенные в России, не подойдут'};
let cards=Object.keys(PAY_HINT).map(title=>({title}));
function readCards(text){
  const out=[];
  for(const line of text.split(/\r?\n/)){
    const head=line.match(/^\s*\[(.+)\]\s*$/),kv=line.match(/^\s*(номер|банк)\s*:\s*(.*?)\s*$/i);
    if(head)out.push({title:head[1]});
    else if(kv&&out.length)out[out.length-1][{'номер':'number','банк':'bank'}[kv[1].toLowerCase()]]=kv[2];
  }
  return out;
}
const groups=n=>/^\d[\d ]{14,}$/.test(n)?n.replace(/ /g,'').replace(/(.{4})/g,'$1 ').trim():n;
async function openDonate(){
  try{const r=await fetch('donate.txt');if(r.ok){const list=readCards(await r.text());if(list.length)cards=list}}catch{}
  openPanel('Поддержать проект',`<p class="ru">Пожертвование идёт на развитие проекта «Твой минбар».</p>`+cards.map((c,i)=>`<div class="pay">
    <div class="top"><h3>${esc(c.title)}</h3><i class="chip-ic" aria-hidden="true"></i></div>
    <b class="${c.number?'':'soon'}">${c.number?esc(groups(c.number)):'•••• •••• •••• ••••'}</b>
    <div class="who"><small>${c.number?esc(c.bank||''):'Скоро, ин шаа Аллах'}</small>${c.number?`<button class="btn" data-paycopy="${i}">Скопировать</button>`:''}</div>
  </div><p class="hint">${esc(PAY_HINT[c.title]||'')}</p>`).join(''));
}
addEventListener('click',e=>{
  const a=e.target.closest('a.mood');
  if(a){e.preventDefault();openMood(a.hash.split('/')[2])}
  if(e.target===panel)closePanel();
  // the dot of the tapped bottom button makes one full turn
  const n=e.target.closest('nav a');
  if(n){const c=n.querySelector('circle');c.classList.remove('turn');void c.getBoundingClientRect();c.classList.add('turn')}
});
addEventListener('keydown',e=>{if(e.key==='Escape')closePanel()});

function render(scroll=true){
  const [,v='',arg,arg2]=location.hash.split('/');
  const name=['quran','dua','mood','d','zikr','story'].includes(v)?v:'home';
  stop();closePanel();
  app.innerHTML=views[name](arg,arg2);
  document.body.classList.toggle('reading',!!$('.book'));
  if($('.book')){pg=0;turning=false;layout();document.fonts.ready.then(layout)}
  if(name==='home'&&scroll)countUp();
  app.classList.remove('in');if(scroll){void app.offsetWidth;app.classList.add('in')}
  const tab={mood:'dua',d:'dua'}[name]||name;
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tab));
  if(scroll) scrollTo(0,0);
}
addEventListener('hashchange',()=>render());
addEventListener('submit',e=>{if(e.target.id==='jump'){e.preventDefault();goAyah(+$('#an').value);$('#an').blur()}});
addEventListener('input',e=>{if(e.target.id==='q')$('#surahs').innerHTML=surahRows(e.target.value)});

function copy(text,msg){
  const fallback=()=>{const t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();toast(ok?msg:'Не удалось скопировать')};
  navigator.clipboard?navigator.clipboard.writeText(text).then(()=>toast(msg),fallback):fallback();
}

// 1080×1920 story image in the logo style
function wrap(c,text,max){const out=[];let line='';for(const w of text.split(' ')){const t=line?line+' '+w:w;if(c.measureText(t).width>max&&line){out.push(line);line=w}else line=t}out.push(line);return out}
async function story(id){
  let x=D.items[id];
  if(!x){const [n,i]=id.split(':');x={...surah[i-1],src:`Коран, ${n}:${i}`}}
  await Promise.all([document.fonts.load('60px Amiri',x.ar),document.fonts.load('300 50px Montserrat',x.ru),document.fonts.load('800 40px Montserrat','МИНБАР')]).catch(()=>{});
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,1080,1920);
  c.save();c.translate(540,210);c.scale(.34,.34);c.translate(-540,-540);
  c.strokeStyle='#F39624';c.lineWidth=84;c.lineCap='round';c.stroke(new Path2D(ARC));
  c.fillStyle='#141210';c.fill(new Path2D(DOME));c.fillRect(408,682,264,46);c.fillRect(532,345,16,70);c.beginPath();c.arc(641,262,60,0,7);c.fill();c.restore();
  c.fillStyle='#141210';c.fill(new Path2D('M540 1560C570 1690 1080 1660 1080 1810V1920H0V1810C0 1660 510 1690 540 1560Z'));
  c.textAlign='center';
  let a=84,r=56,A,R;
  for(;;){ // shrink until the text fits between logo and footer
    c.font=`${a}px Amiri`;c.direction='rtl';A=wrap(c,x.ar,900);
    c.font=`300 ${r}px Montserrat`;c.direction='ltr';R=wrap(c,x.ru,880);
    if(A.length*a*1.9+R.length*r*1.45+170<=1100||a<=20)break;a-=2;r-=1.5;
  }
  let y=390+Math.max(0,(1100-(A.length*a*1.9+R.length*r*1.45+170))/2);
  c.fillStyle='#141210';c.font=`${a}px Amiri`;c.direction='rtl';for(const l of A){y+=a*1.9;c.fillText(l,540,y)}
  y+=170;c.font=`300 ${r}px Montserrat`;c.direction='ltr';for(const l of R){c.fillText(l,540,y);y+=r*1.45}
  c.fillStyle='#F39624';c.font='800 34px Montserrat';c.fillText(x.src.split(' · ')[0],540,1790);
  c.fillStyle='#fff';c.fillText('@tvoy.minbar',540,1855);
  const blob=await new Promise(res=>cv.toBlob(res,'image/png'));
  const file=new File([blob],`tvoy-minbar-${id}.png`,{type:'image/png'});
  if(navigator.canShare?.({files:[file]})){
    try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}
  }
  $('#shot').src=cv.toDataURL('image/png');$('#sheet').hidden=false;
}

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='close') $('#sheet').hidden=true;
  else if(b.id==='pclose') closePanel();
  else if(d.like){
    const l=store.get('likes',[]),on=!l.includes(d.like);
    store.set('likes',on?[...l,d.like]:l.filter(x=>x!==d.like));
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);navigator.vibrate?.(15);
  }
  else if(d.share) copy(location.href.split('#')[0]+'#/story/'+d.share,'Ссылка скопирована');
  else if('donate' in d) openDonate();
  else if('remind' in d) openReminders();
  else if(d.ics) addReminder(d.ics);
  else if(d.google) addReminder(d.google,true);
  else if(d.paycopy!==undefined) copy(cards[+d.paycopy].number.replace(/(?<=\d) (?=\d)/g,''),'Номер скопирован');
  else if(d.story) story(d.story);
  else if(d.play!==undefined) playing===+d.play?stop():play(+d.play,false);
  else if('all' in d){if(playAll){stop();b.textContent='▶ Слушать суру'}else if(surah){play(0,true);b.textContent='❚❚ Остановить'}}
  else if(d.copy){const x=D.items[d.copy];copy(`${x.ar}\n\n${x.ru}\n${x.src}\n\n@tvoy.minbar`,'Скопировано')}
  else if(d.link) copy(location.href.split('#')[0]+'#/d/'+d.link,'Ссылка скопирована');
  else if(d.count){
    const t=location.hash.split('/')[2],k='azkar-'+t+today(),done=store.get(k,{}),n=D.items[d.count].n;
    done[d.count]=Math.min(n,(done[d.count]||0)+1);store.set(k,done);navigator.vibrate?.(15);
    const full=done[d.count]>=n;b.textContent=full?'✓':done[d.count]+' / '+n;b.classList.toggle('done',full);
    $('#prog').textContent=D[t].filter(i=>done[i]>=D.items[i].n).length;
  }
  else if(d.z!==undefined){store.set('tasbih',{i:+d.z,n:0});render(false)}
  else if('reset' in d){store.set('tasbih',{...store.get('tasbih',{i:0}),n:0});render(false)}
  else if('tap' in d){
    const s=store.get('tasbih',{i:0,n:0}),max=views.list[s.i][2];
    s.n=s.n>=max?1:s.n+1;store.set('tasbih',s);navigator.vibrate?.(s.n===max?120:15);
    // the dot keeps turning forward, also when a new circle starts
    const C=2*Math.PI*282, prev=+b.dataset.deg, deg=prev+360/max;
    b.dataset.deg=deg;
    b.querySelector('.orbit').style.transform=`rotate(${deg}deg)`;
    const arc=b.querySelector('.arc');arc.style.opacity=1;arc.style.strokeDasharray=`${s.n/max*C} ${C}`;
    const num=b.querySelector('text');num.textContent=s.n;
    const lit=Math.round(s.n/max*33);b.querySelectorAll('.bead').forEach((c,k)=>c.classList.toggle('on',k<lit));
    for(const [el,cls] of [[num,'pop'],[b.querySelector('.wave'),'go'],[b.querySelector('.core'),'press']]){el.classList.remove(cls);void el.getBoundingClientRect();el.classList.add(cls)}
    if(s.n===max){b.classList.remove('full');void b.offsetWidth;b.classList.add('full')}
  }
});

render();
if('serviceWorker' in navigator){
  // reload once when a new version takes over, so an open app never stays on old files
  const had=navigator.serviceWorker.controller;
  if(had)navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});
}
