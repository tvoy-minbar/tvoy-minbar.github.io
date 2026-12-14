// Reminders through the phone's own calendar: no server and no notification permission.
const REMINDERS=[
  {id:'morning',t:'Утренние дуа',hint:'Каждый день',time:'07:00',rule:'FREQ=DAILY',hash:'#/dua/morning'},
  {id:'evening',t:'Вечерние дуа',hint:'Каждый день',time:'17:00',rule:'FREQ=DAILY',hash:'#/dua/evening'},
  {id:'kahf',t:'Сура «Аль-Кахф»',hint:'Каждую пятницу',time:'10:00',rule:'FREQ=WEEKLY;BYDAY=FR',days:[5],hash:'#/quran/18'},
  {id:'fast',t:'Завтра пост (понедельник и четверг)',hint:'Накануне: в воскресенье и среду',time:'20:00',rule:'FREQ=WEEKLY;BYDAY=SU,WE',days:[0,3]},
  {id:'white',t:'Завтра начинаются «белые дни»',hint:'13–15 числа лунного месяца, на год вперёд. Дата может отличаться на день',time:'20:00'}
];
const two=n=>String(n).padStart(2,'0');
const stamp=d=>`${d.getFullYear()}${two(d.getMonth()+1)}${two(d.getDate())}T${two(d.getHours())}${two(d.getMinutes())}00`;
const at=(base,time,add=0)=>{const [h,m]=time.split(':');const d=new Date(base);d.setDate(d.getDate()+add);d.setHours(+h,+m,0,0);return d};
function firstDate(r,time,now=new Date()){
  for(let i=0;i<9;i++){const d=at(now,time,i);if(d>now&&(!r.days||r.days.includes(d.getDay())))return d}
}
// evenings of the 12th of each Hijri month; no voluntary fast in Ramadan, and the 13th of Zul-Hijja is forbidden
function whiteDates(time,now=new Date()){
  const f=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}),out=[];
  for(let i=0;i<370&&out.length<10;i++){
    const d=at(now,time,i);
    const h=Object.fromEntries(f.formatToParts(d).map(p=>[p.type,+p.value]));
    if(d>now&&h.day===12&&h.month!==9&&h.month!==12)out.push(d);
  }
  return out;
}
const reminderLink=r=>location.href.split('#')[0].split('?')[0]+(r.hash||'');
function icsText(r,time){
  const text=s=>s.replace(/([\\,;])/g,'\\$1');
  const starts=r.id==='white'?whiteDates(time):[firstDate(r,time)];
  const now=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//tvoy.minbar//reminders//RU',
    ...starts.flatMap((d,i)=>['BEGIN:VEVENT',`UID:${r.id}-${i}@tvoy-minbar`,`DTSTAMP:${now}`,`DTSTART:${stamp(d)}`,'DURATION:PT10M',
      ...(r.rule?[`RRULE:${r.rule}`]:[]),`SUMMARY:${text(r.t)}`,`DESCRIPTION:${text('Твой минбар '+reminderLink(r))}`,
      'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${text(r.t)}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT']),
    'END:VCALENDAR',''].join('\r\n');
}
function googleUrl(r,time){
  const d=firstDate(r,time),end=new Date(+d+600000);
  return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:r.t,dates:stamp(d)+'/'+stamp(end),
    recur:'RRULE:'+r.rule,ctz:Intl.DateTimeFormat().resolvedOptions().timeZone,details:'Твой минбар '+reminderLink(r)});
}
