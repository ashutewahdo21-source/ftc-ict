// ===== የትምህርት ርዕስ ምስሎች (illustrations) =====
// አዲስ ምስል ለመጨመር፦ ከታች ባለው S ውስጥ አዲስ ቁልፍ ጨምር፣ በ PICK ውስጥ ደግሞ ርዕሱን የሚያውቅ ቃል አያይዝ።
const W="#fff",L="#cfe3ff",Y="#ffd54a",N="#22386b",G="#7ddc8a",R="#ff7a7a";
const r=(x,y,w,h,f,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const ln=(a,b,d,e,s=W,w=2)=>`<line x1="${a}" y1="${b}" x2="${d}" y2="${e}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const pa=(d,f="none",s="none",w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const mon=(x,y,w,h)=>r(x,y,w,h,W,4)+r(x+3,y+3,w-6,h-6,N,2)+r(x+w/2-5,y+h,10,6,W,1)+r(x+w/2-13,y+h+5,26,4,W,2);
const gear=(x,y,q)=>{let t="";for(let i=0;i<8;i++)t+=`<rect x="${x-3}" y="${y-q-5}" width="6" height="9" rx="1.5" fill="${W}" transform="rotate(${i*45} ${x} ${y})"/>`;return t+c(x,y,q,W)+c(x,y,q/2.2,N)};
const shield=(x,y,k)=>pa(`M${x} ${y-24*k}L${x+20*k} ${y-16*k}V${y+2*k}C${x+20*k} ${y+16*k} ${x+8*k} ${y+24*k} ${x} ${y+28*k}C${x-8*k} ${y+24*k} ${x-20*k} ${y+16*k} ${x-20*k} ${y+2*k}V${y-16*k}Z`,W);
const nodes=(pts,ctr)=>pts.map(p=>ln(ctr[0],ctr[1],p[0],p[1],L,2)).join("")+pts.map(p=>c(p[0],p[1],6,W)).join("");
const S={
book:()=>pa("M60 24C48 16 32 16 20 20V70C32 66 48 66 60 74Z",W)+pa("M60 24C72 16 88 16 100 20V70C88 66 72 66 60 74Z",L)+ln(28,32,52,34,N,2)+ln(28,42,52,44,N,2)+ln(68,34,92,32,N,2)+ln(68,44,92,42,N,2),
cert:()=>r(20,14,80,56,W,5)+ln(30,28,90,28,N,3)+ln(30,38,76,38,L,3)+ln(30,47,70,47,L,3)+c(82,58,11,Y)+pa("M76 66L72 82L82 76L92 82L88 66",Y),
exam:()=>r(32,8,56,74,W,5)+pa("M40 26l4 4 8-9",G,"none")+pa("M40 26l4 4 8-9","none",G,3)+ln(58,26,80,26,L,3)+pa("M40 44l4 4 8-9","none",G,3)+ln(58,44,80,44,L,3)+pa("M40 62l4 4 8-9","none",G,3)+ln(58,62,74,62,L,3)+pa("M84 56L98 42l6 6L90 62l-9 3z",Y),
computer:()=>mon(28,8,64,44)+r(22,68,56,12,L,3)+r(84,66,14,18,L,7),
periph:()=>mon(30,6,50,32)+r(8,58,48,12,L,3)+c(68,64,7,L)+r(80,46,32,18,W,3)+r(85,38,22,9,L,2)+r(88,60,26,8,Y,2)+r(10,16,12,26,W,3)+c(16,34,3,N),
internet:()=>c(60,45,30,W)+pa("M30 45H90M60 15C48 30 48 60 60 75C72 60 72 30 60 15M36 28Q60 38 84 28M36 62Q60 52 84 62","none",N,2)+c(96,20,8,Y)+pa("M92 20h8M96 16v8","none",N,2),
fives:()=>r(34,10,52,72,W,5)+r(48,5,24,11,Y,3)+pa("M42 30l4 4 8-9","none",G,3)+ln(60,30,78,30,L,3)+pa("M42 46l4 4 8-9","none",G,3)+ln(60,46,78,46,L,3)+pa("M42 62l4 4 8-9","none",G,3)+ln(60,62,72,62,L,3),
sheet:()=>r(18,12,84,66,W,4)+r(18,12,84,12,G,4)+ln(18,38,102,38,L,1.5)+ln(18,54,102,54,L,1.5)+ln(46,24,46,78,L,1.5)+ln(74,24,74,78,L,1.5)+r(22,60,10,14,Y,1)+r(50,46,10,28,"#4b7bd8",1)+r(78,52,10,22,R,1),
tools:()=>r(14,48,34,20,L,3)+r(20,40,22,10,W,1)+ln(22,40,22,34,Y,2)+ln(28,40,28,34,Y,2)+ln(34,40,34,34,Y,2)+pa("M48 58C62 58 62 34 78 34H108","none",W,4)+pa("M68 72L96 44M96 72L68 44","none",Y,5)+c(68,72,5,W)+c(96,72,5,W),
install:()=>c(40,45,26,W)+c(40,45,7,N)+c(40,45,16,"none")+r(70,18,38,50,W,4)+r(70,18,38,9,L,4)+pa("M89 36V56M81 49l8 8 8-8","none",G,4)+r(70,72,38,5,Y,2),
inventory:()=>r(12,46,32,32,Y,3)+r(48,46,32,32,L,3)+r(30,16,32,30,W,3)+ln(22,58,34,58,N,2)+r(86,18,24,60,W,3)+ln(91,32,105,32,N,2)+ln(91,44,105,44,L,2)+ln(91,56,105,56,L,2)+pa("M91 66l3 3 6-7","none",G,3),
shield:()=>shield(60,44,1.25)+pa("M48 44l9 9 16-18","none",G,6),
maint:()=>gear(48,48,20)+pa("M70 70L98 30","none",Y,9)+c(100,26,10,Y)+c(103,22,5,N)+c(66,74,6,Y),
os:()=>r(14,12,92,66,W,5)+r(14,12,92,11,L,5)+c(22,17.5,2.5,R)+c(30,17.5,2.5,Y)+c(38,17.5,2.5,G)+r(22,32,16,14,"#4b7bd8",3)+r(44,32,16,14,Y,3)+r(22,52,16,14,G,3)+gear(82,56,12),
db:()=>pa("M32 24V66C32 76 88 76 88 66V24","none",W,0)+r(32,24,56,42,W,0)+`<ellipse cx="60" cy="66" rx="28" ry="10" fill="${W}"/><ellipse cx="60" cy="24" rx="28" ry="10" fill="${L}"/>`+pa("M32 40C32 50 88 50 88 40","none","#4b7bd8",2)+pa("M32 54C32 64 88 64 88 54","none","#4b7bd8",2),
muda:()=>pa("M60 18A27 27 0 0 1 86 38","none",W,8)+pa("M80 58A27 27 0 0 1 36 62","none",W,8)+pa("M32 40A27 27 0 0 1 48 20","none",W,8)+`<polygon points="86,26 96,44 76,44" fill="${Y}"/><polygon points="44,72 62,68 56,86" fill="${Y}" transform="translate(4 -6)"/><polygon points="24,34 40,46 22,52" fill="${Y}"/>`,
support:()=>pa("M28 54V44C28 26 40 16 60 16S92 26 92 44V54","none",W,6)+r(20,48,16,24,W,6)+r(84,48,16,24,W,6)+pa("M92 72C92 82 78 82 66 82","none",Y,4)+c(62,82,5,Y),
docs:()=>r(30,8,52,72,W,4)+ln(38,24,74,24,N,3)+ln(38,36,74,36,L,3)+ln(38,48,74,48,L,3)+ln(38,60,62,60,L,3)+pa("M72 66L100 38l8 8L80 74l-12 4z",Y)+pa("M100 38l8 8","none",N,2),
chip:()=>r(36,22,48,48,W,5)+r(48,34,24,24,N,3)+[0,1,2,3].map(i=>ln(44+i*10,12,44+i*10,22,Y,3)+ln(44+i*10,70,44+i*10,80,Y,3)+ln(26,28+i*10,36,28+i*10,Y,3)+ln(84,28+i*10,94,28+i*10,Y,3)).join("")+c(60,46,4,Y),
topo:()=>nodes([[22,20],[98,20],[22,72],[98,72],[60,12]],[60,46])+c(60,46,11,Y),
server:()=>[0,1,2].map(i=>r(24,10+i*26,72,21,W,4)+c(36,20.5+i*26,3,[G,Y,G][i])+c(46,20.5+i*26,3,L)+ln(58,20.5+i*26,86,20.5+i*26,L,3)).join(""),
proto:()=>r(24,56,72,12,W,3)+r(24,38,72,12,L,3)+r(24,20,72,12,Y,3)+pa("M104 24V66M99 60l5 7 5-7","none",W,3)+pa("M16 66V24M11 30l5-7 5 7","none",W,3),
secnet:()=>shield(60,44,1.3)+r(50,42,20,16,N,3)+pa("M54 42V36C54 28 66 28 66 36V42","none",N,3)+c(60,51,2.5,Y),
trouble:()=>nodes([[20,20],[100,20],[20,70],[100,70]],[60,45])+`<circle cx="52" cy="38" r="20" fill="rgba(255,255,255,.25)" stroke="${W}" stroke-width="6"/>`+ln(66,54,92,80,Y,8),
wifi:()=>pa("M28 36C46 18 74 18 92 36","none",W,6)+pa("M40 48C52 38 68 38 80 48","none",W,6)+c(60,58,5,Y)+r(30,66,60,14,W,4)+c(40,73,2.5,G)+c(50,73,2.5,Y),
train:()=>r(14,10,92,48,W,4)+pa("M24 48l16-14 14 8 22-20 20 12","none","#4b7bd8",3)+c(30,74,7,Y)+r(22,80,16,6,Y,3)+c(90,74,7,L)+r(82,80,16,6,L,3)+ln(52,68,68,68,W,3),
blue:()=>r(14,12,92,66,"#2a5bd7",5)+`<rect x="14" y="12" width="92" height="66" rx="5" fill="none" stroke="${W}" stroke-width="2"/>`+nodes([[34,30],[86,30],[34,60],[86,60]],[60,45])+c(60,45,8,Y),
cloud:()=>pa("M34 52C20 52 18 34 34 32C36 16 62 12 70 28C84 24 96 38 88 50C86 54 82 52 80 52Z",W)+ln(40,60,40,78,L,3)+ln(60,60,60,78,L,3)+ln(80,60,80,78,L,3)+c(40,80,4,Y)+c(60,80,4,Y)+c(80,80,4,Y),
switch:()=>r(10,34,100,28,W,5)+[0,1,2,3,4,5].map(i=>r(18+i*10,44,7,9,N,1)).join("")+c(96,48,4,G)+gear(86,18,8)+ln(30,62,30,80,L,3)+ln(70,62,70,80,L,3),
cal:()=>r(22,16,60,58,W,5)+r(22,16,60,14,Y,5)+[0,1,2].map(i=>[0,1,2].map(j=>c(36+j*16,44+i*12,3,L)).join("")).join("")+pa("M74 82L100 54","none",Y,9)+c(102,50,9,Y)+c(105,46,4,N)
};
const PICK=[[/curriculum/i,"book"],[/occupational standard/i,"cert"],[/holistic/i,"exam"],
[/administer network/i,"switch"],[/peripheral/i,"periph"],[/design plan/i,"blue"],[/build internet|infrastructure/i,"cloud"],[/internet/i,"internet"],[/5s/i,"fives"],
[/personal computer/i,"computer"],[/spreadsheet/i,"sheet"],[/hand tools/i,"tools"],[/operating system/i,"os"],[/install software/i,"install"],[/inventory/i,"inventory"],
[/protect/i,"shield"],[/problem.solving|resolve network/i,"trouble"],[/consumables/i,"inventory"],[/care for|maintenance procedure|maintain equipment/i,"maint"],[/internal hardware/i,"chip"],
[/database/i,"db"],[/muda/i,"muda"],[/client support|help desk/i,"support"],[/updating and documenting|technical documentation/i,"docs"],[/topology/i,"topo"],
[/server/i,"server"],[/protocol/i,"proto"],[/security/i,"secnet"],[/wireless/i,"wifi"],[/network systems administration/i,"switch"],[/maintenance strategy/i,"cal"],[/user training/i,"train"]];
function art(t){const k=(PICK.find(p=>p[0].test(t))||[0,"book"])[1];return `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">${S[k]()}</svg>`}

const LK={"Level I":"periph","Level II":"chip","Level III":"server","Level IV":"cloud"};
function artK(k){return `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">${S[k]()}</svg>`}
