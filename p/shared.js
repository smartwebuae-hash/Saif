// مشترك بين الصفحة العامة ولوحة التحكم
const P={
  URL:'https://iekotptltmkjmieauhqc.supabase.co',
  KEY:'sb_publishable_35u5V1apSr2-DCpjp8ltmg_gIJzhXEN', // مفتاح عام، الحماية عبر RLS
  // الاسم، اللون الأساسي، الداكن، المميز، الفاتح
  themes:{
    teal:['فيروزي','#0b5a5e','#073c40','#ffc857','#e8f3f2'],
    wine:['عنابي','#7a1f35','#4f1021','#ffb59a','#f9ecee'],
    blue:['أزرق','#1d3f8f','#122a63','#8fe0ff','#eaf0fb'],
    clay:['طوبي','#a5401f','#6c2711','#ffd9a0','#fbefe9'],
    plum:['برقوقي','#54306b','#371d48','#f7b7d2','#f3edf6'],
    ink:['أسود','#1c1f22','#0c0d0f','#ff8a5c','#eeeff0']
  },
  esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  // يقبل http/https فقط، ويضيف https:// إذا نُسي
  url(s){s=String(s??'').trim();if(!s)return'';if(!/^[a-z][a-z0-9+.-]*:/i.test(s))s='https://'+s;
    try{const u=new URL(s);return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')?u.href:''}catch{return''}},
  digits:s=>String(s??'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[^\d+]/g,''),
  // رقم دولي؛ أرقام 05xxxxxxxx تُعامل كأرقام إماراتية
  wa(s){let n=P.digits(s).replace(/\+/g,'').replace(/^00/,'');if(/^05\d{8}$/.test(n))n='971'+n.slice(1);return n.length>=8?n:''},
  tel(s){const n=P.digits(s);if(!n)return'';return /^(\+|00|05\d{8}$)/.test(n)?'+'+P.wa(n):n},
  link:slug=>new URL('./'+(slug==='_home'?'':'?'+slug),location.href.split(/[?#]/)[0]).href
};
