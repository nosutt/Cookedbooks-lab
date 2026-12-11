
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const PATIENCE=3;
const KIND={E:'EVIDENCE',P:'PRESSURE',O:'OPPORTUNITY',R:'RATIONALIZATION',S:'SCHEDULE'};
const stk=k=>`<span class="stk ${k}">${KIND[k]}</span>`;

const PPL={
 whitfield:{img:'https://nosutt.github.io/cookedbooks/img/c4-whitfield.jpg',n:'Dr. Alan Whitfield',r:'Dentist, owner · 14 years',pin:'awhitfield',pay:'Owner distributions',bank:'Personal email: alanw.dds@ (private)',hair:'#9a9a9a',skin:'#e6b892',shirt:'#e9eef2'},
 calder:{img:'https://nosutt.github.io/cookedbooks/img/c4-calder.jpg',n:'Renée Calder',r:'Dental hygienist · 3 years',pin:'rcalder',pay:'$38/hr + production bonus',bank:'Personal phone (private)',hair:'#5a3a22',skin:'#f0c9a5',shirt:'#5d8aa8',long:true},
 tran:{img:'https://nosutt.github.io/cookedbooks/img/c4-tran.jpg',n:'Kim Tran',r:'Dental hygienist · 6 years',pin:'ktran',pay:'$40/hr + production bonus',bank:'Personal phone (private)',hair:'#151012',skin:'#e8c39e',shirt:'#5d8aa8',long:true},
 mendes:{img:'https://nosutt.github.io/cookedbooks/img/c4-mendes.jpg',n:'Gloria Mendes',r:'Office & billing manager · 9 years',pin:'gmendes',pay:'$52,000',bank:'Personal phone (private)',hair:'#2d211c',skin:'#c99673',shirt:'#7a4a5a',long:true}
};
const NM=k=>PPL[k].n;
const SHORT={whitfield:'Dr. Whitfield',calder:'Renée',tran:'Kim',mendes:'Gloria'};
const label=k=>NM(k);
function mug(p){if(p.img)return `<img src="${p.img}" alt="" width="200" height="243" loading="lazy">`;return `<svg viewBox="0 0 64 78" aria-hidden="true"><ellipse cx="32" cy="80" rx="30" ry="22" fill="${p.shirt}"/><rect x="27" y="46" width="10" height="10" fill="${p.skin}"/>${p.long?`<path d="M14 36 Q12 14 32 12 Q52 14 50 36 L50 58 L44 58 L44 34 L20 34 L20 58 L14 58Z" fill="${p.hair}"/>`:''}<ellipse cx="32" cy="34" rx="13" ry="15" fill="${p.skin}"/><path d="M19 30 Q20 16 32 16 Q45 16 45 30 Q40 22 32 23 Q24 22 19 30Z" fill="${p.hair}"/><circle cx="27" cy="34" r="1.4" fill="#222"/><circle cx="37" cy="34" r="1.4" fill="#222"/><path d="M28 41 Q32 43 36 41" stroke="#7a4a3a" stroke-width="1.4" fill="none"/></svg>`}

/* ---------- February 2026 data ---------- */
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dow=d=>new Date(2026,1,d).getDay();
const dlab=d=>`Feb ${d} ${DOW[dow(d)]}`;
const t2s=m=>{m=((m%1440)+1440)%1440;let h=Math.floor(m/60),mm=m%60,ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(mm).padStart(2,'0')} ${ap}`};

const PT=[
 ['P01','Ruth Abernathy',84,'Upper denture; lower natural teeth'],['P02','Harold Kemp',79,''],['P03','Lucille Dorsey',88,'Partial denture, upper'],['P04','Walter Simms',76,'#19 extracted 2023'],
 ['P05','Edna Fowler',91,'Full upper denture'],['P06','George Pruitt',73,''],['P07','Mae Collins',81,'#30 extracted 2022'],['P08','Frank Ortega',70,''],
 ['P09','Bernice Hall',86,'Upper denture'],['P10','Louis Grant',77,''],['P11','Irene Watts',83,'#3 extracted 2024'],['P12','Clarence Boyd',72,''],
 ['P13','Dolores Reyes',74,''],['P14','Arthur Nguyen',80,''],['P15','Joan Patel',71,''],['P16','Earl Jenkins',78,''],
 ['P17','Tanya Brooks',42,''],['P18','Marcus Lee',35,''],['P19','Sandra Ruiz',51,''],['P20','Kevin Shaw',29,''],['P21','Angela Moore',47,''],
 ['P22','Derek Hill',58,''],['P23','Nicole Price',38,''],['P24','Victor Diaz',44,''],['P25','Rosa Jimenez',56,''],['P26','Brian Cole',33,''],
 ['P27','Jaylen Ford',7,''],['P28','Sofia Ramos',9,''],['P29','Eli Turner',6,''],['P30','Ava Bennett',8,'']
];
const PTX=Object.fromEntries(PT.map(p=>[p[0],{id:p[0],n:p[1],age:p[2],note:p[3]}]));
const CODE={
 D0120:['Periodic exam',31],D0274:['Bitewing x-rays (4)',42],D1110:['Adult cleaning',58],D4341:['Deep cleaning (scaling & root planing), per quadrant',142],
 D4910:['Periodontal maintenance',96],D2391:['Filling, back tooth, one surface',88],D7140:['Simple extraction',74],D1510:['Space maintainer',214],D4249:['Clinical crown lengthening',312]
};
const WD=[2,3,4,5,6,9,10,11,12,13,17,18,19,20,23,24,25,26,27];
const VIS=[];const CL=[];
let ln=1;
const addClaim=(o)=>{const c=Object.assign({id:'q'+(ln),no:'BH-'+(26020+ln)},o);ln++;c.a=CODE[c.code][1];CL.push(c);return c};
// Renée: Tue/Thu/Fri, perio maintenance on elderly patients P01-P12
let ri=0;const RTIMES=[[540,45],[630,45]];
WD.filter(d=>[2,4,5].includes(dow(d))).forEach(d=>{RTIMES.forEach(([t,len])=>{const pt='P'+String(ri%12+1).padStart(2,'0');VIS.push({id:'a-r'+ri,d,t,len,pt,prov:'calder',booked:'Perio maintenance',idx:ri});ri++})});
// Kim: Mon/Wed/Fri
let ki=0;const KPAT=['P13','P17','P14','P18','P15','P19','P16','P20','P21','P22','P23','P24','P25','P26'];
WD.filter(d=>[1,3,5].includes(dow(d))).forEach(d=>{[[540,60],[660,60]].forEach(([t,len])=>{const pt=KPAT[ki%KPAT.length];const deep=ki%3===1;VIS.push({id:'a-k'+ki,d,t,len,pt,prov:'tran',booked:deep?'Deep cleaning, 2 quadrants':'Adult cleaning',deep});ki++})});
// Dr. Whitfield: every day except Feb 19-20 (conference)
const DRPLAN=[['P17','D2391'],['P02','D0120'],['P27','D1510'],['P19','D7140'],['P22','D2391'],['P06','D0120'],['P23','D2391'],['P10','D7140'],['P24','D0120'],['P29','D1510'],['P25','D2391'],['P12','D0120'],['P18','D7140'],['P20','D2391'],['P08','D0120'],['P21','D2391'],['P26','D0274']];
let di=0;WD.filter(d=>d!==19&&d!==20).forEach(d=>{const [pt,code]=DRPLAN[di%DRPLAN.length];VIS.push({id:'a-d'+di,d,t:840,len:code==='D1510'?45:30,pt,prov:'whitfield',booked:CODE[code][0],code});di++});
VIS.sort((a,b)=>a.d-b.d||a.t-b.t);
// real claims for every visit
VIS.forEach(v=>{
 if(v.prov==='calder')addClaim({d:v.d,pt:v.pt,code:'D4910',tooth:'',rend:'calder',ent:'calder',et:v.t+v.len+ (v.t<600?420:330),vis:v.id,fraud:null});
 else if(v.prov==='tran'){if(v.deep){addClaim({d:v.d,pt:v.pt,code:'D4341',tooth:'UR',rend:'tran',ent:'tran',et:v.t+300,vis:v.id,fraud:null});addClaim({d:v.d,pt:v.pt,code:'D4341',tooth:'LR',rend:'tran',ent:'tran',et:v.t+301,vis:v.id,fraud:null})}else addClaim({d:v.d,pt:v.pt,code:'D1110',tooth:'',rend:'tran',ent:'tran',et:v.t+300,vis:v.id,fraud:null})}
 else addClaim({d:v.d,pt:v.pt,code:v.code,tooth:v.code==='D2391'?['#14','#30','#19','#3','#18'][v.d%5]:v.code==='D7140'?['#1','#16','#32'][v.d%3]:v.code==='D1510'?'#K':'',rend:'whitfield',ent:'mendes',et:v.t+150,vis:v.id,fraud:null});
});
// padded lines on Renée's visits
const PAD={0:['D1510','','calder'],1:['D4249','#8','calder'],3:['D4249','#19','calder'],4:['D1510','','calder'],6:['D4249','#12','calder'],8:['D4249','#21','calder'],9:['D1510','','calder'],11:['D4249','#6','calder'],13:['D4249','#11','calder'],14:['D4249','#28','whitfield'],15:['D1510','','whitfield'],16:['D4249','#5','whitfield'],17:['D4249','#22','whitfield'],19:['D1510','','calder'],21:['D4249','#27','calder'],22:['D1510','','calder']};
VIS.filter(v=>v.prov==='calder'&&PAD[v.idx]).forEach(v=>{const [code,tooth,ent]=PAD[v.idx];addClaim({d:v.d,pt:v.pt,code,tooth:tooth||(code==='D1510'?'#A':''),rend:'whitfield',ent,et:ent==='whitfield'?1358+v.idx:v.t+v.len+400,vis:v.id,fraud:ent})});
CL.sort((a,b)=>a.d-b.d||a.et-b.et);
CL.forEach((c,i)=>{c.no='BH-'+(26101+i)});

const visById=Object.fromEntries(VIS.map(v=>[v.id,v]));
const ptLab=id=>`${PTX[id].n} (${id}, age ${PTX[id].age})`;

/* chart notes for a sample of patients */
const NOTES=[];
const noteFor=(pt,fn)=>VIS.filter(v=>v.pt===pt).forEach(v=>NOTES.push({id:'n-'+v.id,pt,d:v.d,prov:v.prov,txt:fn(v)}));
noteFor('P01',v=>'Perio maintenance, lower arch. Upper denture cleaned and checked. Light bleeding #23–26. Home care reviewed. RC');
noteFor('P04',v=>'Perio maintenance full mouth. #19 site (extracted 2023) healed, no issues. Recommended floss threaders. RC');
noteFor('P05',v=>'Perio maint. Pt wears full upper denture; lower anteriors only. Tissue healthy. RC');
noteFor('P07',v=>'Perio maintenance. Pt asked about whitening, declined. No other treatment. RC');
noteFor('P13',v=>v.prov==='tran'?'Adult prophy. Generalized light plaque. Next recall 6 mo. KT':'');
noteFor('P27',v=>v.prov==='whitfield'?'Band-and-loop space maintainer placed, lower left, after early loss of baby molar. Parent present. AW':'');
noteFor('P29',v=>v.prov==='whitfield'?'Space maintainer cemented, lower right primary molar space. Tolerated well. AW':'');
const NOTES2=NOTES.filter(n=>n.txt);

/* patient interviews */
const IV=[
 ['iv-1','P01','Daughter of Ruth Abernathy (84)','Mom has a denture on top. She had a cleaning. Nobody did surgery on her gums. Then this bill comes for a space maintainer? She’s 84.'],
 ['iv-2','P04','Walter Simms (76)','They cleaned my teeth. That’s all, every time. I’ve never had any cutting done. They pulled that bottom tooth a few years back.'],
 ['iv-3','P13','Dolores Reyes (74)','Kim does my cleanings. Very thorough. Nothing else done this year.'],
 ['iv-4','P07','Mae Collins (81)','A cleaning with Renée. In and out in under an hour. I didn’t see the doctor at all.'],
 ['iv-5','P27','Parent of Jaylen Ford (7)','Yes, he got a little metal spacer after he lost a baby tooth early. Dr. Whitfield put it in.'],
 ['iv-6','P03','Lucille Dorsey (88)','I only see the hygienist. The doctor was away that week, the girl at the desk told me. Nobody did any surgery on me.']
];

/* ---------- documents ---------- */
const td=c=>c.startsWith('$')?`<td class="n">${esc(c)}</td>`:`<td>${esc(c)}</td>`;
const R=(id,cells,x,o={})=>`<tr class="f" tabindex="0" data-f="${id}" data-x="${esc(x)}"${o.p?` data-p="${o.p}"`:''}${o.d?` data-d="${o.d}"`:''}${o.k?` data-k="${o.k}"`:''}><td class="tg"></td>${cells.map(td).join('')}</tr>`;
const T=(heads,rows)=>`<table class="lg stack"><thead><tr><th></th>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
const P=(id,txt,o={})=>`<p class="f" tabindex="0" data-f="${id}" data-x="${esc(o.x||txt)}"${o.p?` data-p="${o.p}"`:''}${o.d?` data-d="${o.d}"`:''}${o.k?` data-k="${o.k}"`:''}><span class="tg"></span>${esc(txt)}</p>`;
const M=(id,meta,body,p)=>`<div class="mail f" tabindex="0" data-f="${id}" data-p="${p}" data-x="${esc(meta+' — '+body)}"><span class="tg"></span><div class="m">${esc(meta)}</div><p>${esc(body)}</p></div>`;
const X=(id,from,when,body,p,me)=>`<div class="sms f ${me?'me':''}" tabindex="0" data-f="${id}" data-p="${p}" data-x="${esc('Text, '+from+', '+when+': “'+body+'”')}"><span class="tg"></span><span class="m">${esc(from+' · '+when)}</span>${esc(body)}</div>`;
const HINT='<p class="hint">Tap a line to add it to your worksheet or pin it to a suspect.</p>';
let flt={who:'all'};
const fltBar=()=>`<div class="flt">${[['all','Everyone'],...Object.keys(PPL).map(k=>[k,SHORT[k]])].map(([k,l])=>`<button data-flt="${k}" aria-pressed="${flt.who===k}">${l}</button>`).join('')}</div>`;
const etLab=c=>`Feb ${c.d}, ${t2s(c.et)}`;

const DOCS={
 referral:{t:'Referral memo',g:'start',h:()=>`<div class="dh">State Medicaid Program Integrity · to: Fraud Control Unit · Mar 9, 2026</div><h3>Referral: Bright Harbor Family Dental</h3>${HINT}
 ${P('rf-1','Bright Harbor’s Medicaid claims for D4249 (clinical crown lengthening) rose from 0–1 per month in 2025 to more than 40 in January and February 2026.',{x:'Referral: D4249 crown lengthening claims went from 0–1/month in 2025 to 40+ per month in Jan–Feb 2026.'})}
 ${P('rf-2','In February the practice ranked in the top 1% statewide for crown lengthening and for space maintainers billed on adult patients.',{x:'Referral: top 1% statewide for crown lengthening and for space maintainers billed on adults.'})}
 ${P('rf-3','A family member called our hotline about a February explanation of benefits for an 84-year-old patient that lists a space maintainer.',{x:'Referral: hotline call about an EOB listing a space maintainer for an 84-year-old.'})}
 ${P('rf-4','Note: D4249 does not currently require prior authorization. That changes April 1.',{x:'Medicaid: D4249 needs no prior authorization until April 1.'})}`},
 practice:{t:'The practice',g:'start',h:()=>`<div class="dh">Practice records produced under audit</div><h3>Staff and billing workflow</h3>${HINT}
 ${T(['Name','Role','Login','Pay'],Object.entries(PPL).map(([k,p])=>R('st-'+k,[p.n,p.r.split(' · ')[0],p.pin,p.pay],`${p.n}, ${p.r}, login ${p.pin}, ${p.pay}`,{p:k})))}
 ${P('pr-sb','Hygienists enter the procedure codes for their own patients’ visits. Dr. Whitfield enters codes for his own patients through Gloria.',{x:'Workflow: hygienists enter codes for their own visits; the dentist’s codes go through Gloria.'})}
 ${P('pr-sign','Dr. Whitfield reviews and approves every claim batch before Gloria transmits it to Medicaid, usually on Friday.',{x:'Workflow: Dr. Whitfield approves every claim batch before Gloria transmits it.'})}
 ${P('pr-bonus','Hygienists earn a 10% bonus on their monthly production above $6,000. Production includes any procedure on their patients’ visits.',{x:'Pay policy: hygienists get 10% of monthly production over $6,000, counting any procedure on their visits.'})}
 ${P('pr-remote','Logins work from home through the cloud practice software.',{x:'Practice software can be used remotely from home.'})}
 ${P('pr-cal','Provider calendar: Dr. Whitfield out of office Thu Feb 19 and Fri Feb 20 (dental conference, Chicago). Hygiene only those days.',{x:'Provider calendar: Dr. Whitfield away Feb 19–20 at a conference in Chicago; hygiene only.',d:19,k:'S'})}`},
 lawyer:{t:'Practice lawyer’s letter',g:'start2',s:'The practice’s response to the audit',h:()=>`<div class="dh">Harmon &amp; Wise LLP, for Dr. Alan Whitfield · Mar 12, 2026</div><h3>Response to records request</h3>${HINT}
 ${P('lw-1','Dr. Whitfield is a dedicated clinician who relies entirely on his office manager, Ms. Gloria Mendes, for all coding and billing.',{x:'Lawyer: Dr. Whitfield relies entirely on Gloria Mendes for coding and billing.'})}
 ${P('lw-2','Any irregularities are clerical errors in Ms. Mendes’s department.',{x:'Lawyer: any problems are Gloria’s clerical errors.'})}`},
 claims:{t:'Medicaid claim lines',g:'co',s:'Every Medicaid claim line for February',h:()=>{const rows=CL.filter(c=>flt.who==='all'||c.ent===flt.who||c.rend===flt.who);return `<div class="dh">Practice software export · Medicaid claims · Feb 2026 · ${CL.length} lines</div><h3>Claim lines</h3>${HINT}${fltBar()}
 ${T(['Line','Date of service','Patient','Procedure','Tooth','Billed under','Entered by','Paid'],rows.map(c=>R(c.id,[c.no,dlab(c.d),ptLab(c.pt),`${c.code} ${CODE[c.code][0]}`,c.tooth||'—',SHORT[c.rend],`${PPL[c.ent].pin}, ${etLab(c)}`,'$'+CODE[c.code][1].toFixed(2)],`Claim ${c.no}: ${dlab(c.d)}, ${PTX[c.pt].n} (age ${PTX[c.pt].age}), ${c.code} ${CODE[c.code][0]}${c.tooth?' '+c.tooth:''}, billed under ${NM(c.rend)}, entered by ${PPL[c.ent].pin} ${etLab(c)}, paid ${money(c.a)}`,{p:c.ent,d:c.d,k:'E'})))}`}},
 appts:{t:'Appointment book',g:'co',s:'What was actually booked, by provider',h:()=>{const rows=VIS.filter(v=>flt.who==='all'||v.prov===flt.who);return `<div class="dh">Practice software · Medicaid patients only · Feb 2026</div><h3>Appointment book</h3>${HINT}${fltBar()}
 ${T(['Date','Time','Patient','Provider','Booked for','Length'],rows.map(v=>R(v.id,[dlab(v.d),t2s(v.t),ptLab(v.pt),SHORT[v.prov],v.booked,v.len+' min'],`Appointment ${dlab(v.d)} ${t2s(v.t)}: ${PTX[v.pt].n} (age ${PTX[v.pt].age}) with ${NM(v.prov)}, booked for ${v.booked}, ${v.len} min`,{p:v.prov,d:v.d,k:'S'})))}`}},
 roster:{t:'Patient roster',g:'co',s:'Ages and tooth history',h:()=>`<div class="dh">Medicaid patients seen in February</div><h3>Patient roster</h3>${HINT}
 ${T(['ID','Patient','Age','Tooth history'],PT.map(p=>R('pt-'+p[0],[p[0],p[1],String(p[2]),p[3]||'—'],`Patient ${p[0]} ${p[1]}, age ${p[2]}${p[3]?', '+p[3]:''}`)))}`},
 notes:{t:'Chart notes (sample)',g:'co',s:'Clinical notes written at the visit',h:()=>`<div class="dh">Clinical notes · sample of 7 patients · Feb 2026</div><h3>Chart notes</h3>${HINT}
 ${T(['Date','Patient','Provider','Note'],NOTES2.map(n=>R(n.id,[dlab(n.d),ptLab(n.pt),SHORT[n.prov],n.txt],`Chart note ${dlab(n.d)}, ${PTX[n.pt].n}, ${NM(n.prov)}: "${n.txt}"`,{p:n.prov,d:n.d,k:'S'})))}`},
 interviews:{t:'Patient interviews',g:'co',s:'Patients and families your unit spoke to',h:()=>`<div class="dh">Fraud Control Unit investigators · Mar 16–20, 2026</div><h3>Patient interviews</h3>${HINT}
 ${T(['Patient','Who we spoke to','What they said'],IV.map(([id,pt,who,s])=>R(id,[`${PTX[pt].n} (${pt})`,who,s],`Interview, ${who}: "${s}"`,{k:'E'})))}`},
 codes:{t:'Procedure code guide',g:'co',s:'What each billing code means, and the fee',h:()=>`<div class="dh">ADA procedure codes · state Medicaid fee schedule</div><h3>Code guide</h3>${HINT}
 ${T(['Code','Procedure','What it is','Medicaid pays'],[['D0120','Periodic exam','Routine check-up by the dentist.'],['D0274','Bitewing x-rays','Four x-rays of the back teeth.'],['D1110','Adult cleaning','Routine cleaning, usually by a hygienist.'],['D4341','Deep cleaning','Scaling and root planing below the gums, per quadrant.'],['D4910','Periodontal maintenance','Ongoing cleaning for gum disease patients. Hygienist.'],['D2391','Filling','One-surface filling on a back tooth. Dentist.'],['D7140','Simple extraction','Pulling a tooth. Dentist.'],['D1510','Space maintainer','A small appliance that holds space open after a child loses a baby tooth early, so the permanent tooth can come in. Placed by a dentist.'],['D4249','Crown lengthening','Gum and bone surgery around a natural tooth, done by a dentist, usually 60–90 minutes with anesthesia.']].map(r=>R('cd-'+r[0],[r[0],r[1],r[2],'$'+CODE[r[0]][1].toFixed(2)],`${r[0]} ${r[1]}: ${r[2]}`)))}`},
 payroll:{t:'Payroll: hygienist bonuses',g:'co',s:'Production bonuses, last four months',h:()=>`<div class="dh">Payroll provider · production bonuses</div><h3>Hygienist bonuses</h3>${HINT}
 ${T(['Hygienist','Nov','Dec','Jan','Feb'],[R('pay-calder',['Renée Calder','$180','$210','$1,020','$1,140'],'Bonuses, Renée Calder: Nov $180, Dec $210, Jan $1,020, Feb $1,140',{p:'calder'}),R('pay-tran',['Kim Tran','$410','$380','$440','$395'],'Bonuses, Kim Tran: Nov $410, Dec $380, Jan $440, Feb $395',{p:'tran'})])}`},
 fWhit:{t:'Dr. Whitfield’s office email',g:'pc',s:'Dr. Alan Whitfield, dentist, owner',h:()=>`<div class="dh">Practice email · Dr. Alan Whitfield</div><h3>Dr. Alan Whitfield</h3>${HINT}
 ${M('dw-f1','Country club · Jan 20, 2026','Your spring tee times are confirmed.','whitfield')}
 ${M('dw-f2','To: all staff · Feb 10, 2026 · Valentine\u2019s','Lunch is on me Friday. Order whatever you like.','whitfield')}
 ${M('dw-f3','Dental supply · Feb 3, 2026','Your order of gloves and prophy paste has shipped.','whitfield')}
 ${M('dw-loan','Lakeshore Bank · Dec 15, 2025 · Loan covenant','Your practice loan ($640,000, new office build-out) is below the required debt coverage ratio for the second quarter in a row. Please contact us.','whitfield')}
 ${M('dw-rat','To: Dr. Sam Okafor · Jan 8, 2026 · Re: dropping Medicaid?','Medicaid pays $96 for an hour of perio maintenance. It’s insulting. Way I see it, they owe us.','whitfield')}
 ${M('dw-ren','To: Renée Calder · Jan 5, 2026 · Your perio patients','Come see me before your Tuesday patients. Let’s talk about getting more out of your perio schedule.','whitfield')}
 ${M('dw-chi','Midwinter Dental Meeting · Feb 2, 2026 · Registration','Your registration for Feb 19–20 in Chicago is confirmed. Hotel: 3 nights from Feb 18.','whitfield')}`},
 fRen:{t:'Renée’s work phone',g:'pc',s:'Renée Calder, hygienist',h:()=>`<div class="dh">Practice-issued phone · Renée Calder</div><h3>Renée Calder</h3>${HINT}
 ${X('rc-f1','Ren\u00e9e','Feb 2, 2026, 8:15 PM','pilates at 6 tomorrow? i need it','calder',true)}
 ${X('rc-f2','Kim','Feb 11, 2026, 12:30 PM','can you cover my 2pm thursday? dentist lol (the irony)','calder')}
 ${X('rc-f3','Car dealer','Feb 21, 2026','Your Jeep is ready for pickup! Bring your down payment.','calder')}
 ${X('rc-coll','Midland Credit','Jan 3, 2026','Your account ending 2290 has been placed with our office. Balance due: $7,415.','calder')}
 ${X('rc-car','Renée','Feb 13, 2026, 6:05 PM','bonus was huge again. down payment is basically done','calder',true)}
 ${X('rc-rat','Renée','Feb 6, 2026, 7:40 PM','everybody pads a little. doc signs off on the batch anyway, he barely looks','calder',true)}
 ${X('rc-gl','Gloria','Feb 20, 2026, 9:10 AM','Doc is in Chicago today, just hygiene. Coffee in the break room','calder')}`},
 fKim:{t:'Kim’s work phone',g:'pc',s:'Kim Tran, hygienist',h:()=>`<div class="dh">Practice-issued phone · Kim Tran</div><h3>Kim Tran</h3>${HINT}
 ${X('kt-f1','Kim','Feb 4, 2026, 6:10 PM','new ultrasonic scaler is a game changer','tran',true)}
 ${X('kt-f2','Mom','Feb 14, 2026','happy valentines con, call me','tran')}
 ${X('kt-f3','Kim','Feb 26, 2026, 5:45 PM','doc asked me to \u201cget more out of my perio schedule\u201d too. told him my schedule is already full of real perio','tran',true)}
 ${X('kt-loan','Loan servicer','Feb 1, 2026','Your student loan payment of $485 is due Feb 15.','tran')}
 ${X('kt-busy','Kim','Feb 11, 2026, 5:30 PM','booked solid again. two more deep cleanings added next week','tran',true)}
 ${X('kt-q','Kim','Feb 24, 2026, 1:15 PM','weird, Renée’s production is double mine and she sees fewer people. whatever','tran',true)}`},
 fGlo:{t:'Gloria’s work email',g:'pc',s:'Gloria Mendes, office & billing manager',h:()=>`<div class="dh">Practice email · Gloria Mendes</div><h3>Gloria Mendes</h3>${HINT}
 ${M('gm-f1','To: all staff · Feb 5, 2026 · Fridge','Whoever left the tuna salad in the break room fridge: please.','mendes')}
 ${M('gm-f2','Office supply · Feb 12, 2026','Your toner order has shipped.','mendes')}
 ${M('gm-f3','To: Dr. Whitfield · Feb 20, 2026 · Phones','Phones were crazy with you out. I moved your Thursday and Friday patients to next week.','mendes')}
 ${M('gm-mort','Cardinal Mortgage · Jan 20, 2026 · Forbearance','Your forbearance request has been approved for 3 months.','mendes')}
 ${M('gm-how','To: Dr. Whitfield · Feb 27, 2026 · Friday batch','Batch is ready for your approval. I don’t change codes, I just send what the providers enter. Lots of D4249 again, is that right?','mendes')}
 ${M('gm-re','From: Dr. Whitfield · Feb 27, 2026 · Re: Friday batch','It’s right. Send it.','mendes')}
 ${M('gm-vent','To: her sister · Feb 10, 2026 · ugh','Running this whole office for $52k. Some days I want to quit.','mendes')}`},
 bRen:{t:'Warrant: Renée’s personal phone',g:'sub',s:'Renée Calder, personal texts',h:()=>`<div class="dh">Carrier records and device extraction · Renée Calder</div><h3>Renée Calder: personal phone</h3>${HINT}
 ${X('br-1','Dr. W','Jan 6, 2026, 7:02 AM','like we discussed. a crown lengthening or a space maintainer on your perio pts, not every visit. medicaid doesnt preauth it','calder')}
 ${X('br-2','Renée','Jan 6, 2026, 7:05 AM','got it. and that counts toward my bonus right','calder',true)}
 ${X('br-3','Dr. W','Jan 6, 2026, 7:06 AM','yes','calder')}
 ${X('br-4','Renée','Feb 19, 2026, 9:30 PM','you said youd do thurs/fri yourself from chicago, dont forget','calder',true)}`},
 bWhit:{t:'Warrant: Dr. Whitfield’s personal email',g:'sub',s:'Dr. Alan Whitfield, personal email',h:()=>`<div class="dh">Email provider return · Dr. Alan Whitfield</div><h3>Dr. Alan Whitfield: personal email</h3>${HINT}
 ${M('bw-1','To: his accountant · Feb 28, 2026 · Q1','Medicaid deposits are up about $9k a month since January. Bank should be happy now.','whitfield')}
 ${M('bw-2','From: hotel Wi-Fi notice · Feb 19, 2026, 10:41 PM','New sign-in to Bright Harbor practice software from Chicago, IL.','whitfield')}`}
};

/* ---------- answer key ---------- */
const FR={whitfield:CL.filter(c=>c.fraud==='whitfield').map(c=>c.id),calder:CL.filter(c=>c.fraud==='calder').map(c=>c.id)};
const CBF={'iv-1':'calder','iv-2':'calder','iv-4':'calder','iv-6':'whitfield'};
const LEGIT_E=new Set([...CL.filter(c=>!c.fraud).map(c=>c.id),'iv-3','iv-5']);
const KEY={
 whitfield:{P:['dw-loan','bw-1'],O:['pr-sign','rf-4','pr-remote','st-whitfield','bw-2'],R:['dw-rat']},
 calder:{P:['rc-coll','rc-car','pay-calder'],O:['pr-sb','pr-bonus','st-calder'],R:['rc-rat']}
};
const CULPRITS=['whitfield','calder'];
const V=CL;


const PPL4={};Object.entries(PPL).forEach(([k,p])=>PPL4[k]={n:p.n,short:SHORT[k],t:k==='mendes'?'Billing manager':k==='whitfield'?'Dentist':undefined,r:p.r,img:p.img,facts:[['Login',p.pin],['Pay',p.pay]]});
const D0=d=>Date.UTC(2026,1,d)/864e5;
const CBY=Object.fromEntries(CL.map(c=>[c.id,c]));
const fakeTot=CL.filter(c=>c.fraud).reduce((s,c)=>s+c.a,0);
window.CASE={
 id:'cb4w',num:'#004',title:'Case 4 · Bright Harbor Dental',logo:'Case #004 · Bright Harbor Family Dental',shareName:'Cooked Books #004',year:2026,
 start:['referral','practice','lawyer'],PPL:PPL4,DOCS,
 GROUPS:[['The referral',['referral','practice','lawyer']],['February records',['claims','appts','roster','notes','interviews','codes','payroll']],['Work phones & email',['fWhit','fRen','fKim','fGlo']]],
 FR:{whitfield:FR.whitfield,calder:FR.calder,tran:[],mendes:[]},NEED:{whitfield:2,calder:4},CULPRITS,KEY,
 proofOk:(f,p,k)=>{const c=CBY[f];if(!c)return false;
  if(p===c.vis||p==='n-'+c.vis||p==='pt-'+c.pt||p==='cd-'+c.code||p==='br-1')return true;
  if(NOTES2.some(n=>n.id===p&&n.pt===c.pt))return true;
  if(IV.some(r=>r[0]===p&&r[1]===c.pt))return true;
  if(k==='whitfield'&&['pr-cal','bw-2','dw-chi','gm-f3','rc-gl','br-4','iv-6'].includes(p))return true;
  return false},
 WARRANT:{calder:'bRen',whitfield:'bWhit'},ACCT:{whitfield:'personal email',calder:'personal phone',tran:'personal phone',mendes:'personal phone'},
 warrantName:'warrant',onFlt:k=>{flt.who=k},
 meta:id=>{const c=CBY[id];if(c)return{name:PTX[c.pt].n,day:D0(c.d),t:D0(c.d)*1440+c.et,a:c.a};
  const v=VIS.find(x=>x.id===id);if(v)return{name:PTX[v.pt].n,day:D0(v.d),t:D0(v.d)*1440+v.t,a:null};
  const n=NOTES2.find(x=>x.id===id);if(n)return{name:PTX[n.pt].n,day:D0(n.d)};
  const iv=IV.find(r=>r[0]===id);if(iv)return{name:PTX[iv[1]].n,day:null,t:null};
  if(id.startsWith('pt-'))return{name:PTX[id.slice(3)].n,day:null,t:null};
  return null},
 cover:{title:'Open Wide',h:'The state’s computer flagged a dental office. Now it’s your file.',p:'You work for the state Medicaid Fraud Control Unit. Bright Harbor Family Dental’s claims for one procedure jumped this winter, and an 84-year-old patient’s daughter called about a bill she doesn’t understand.',
  cards:[['referral','Referral memo','Why the state flagged them'],['practice','The practice','Staff, logins, how billing works']],note:'Based on a real case. What really happened, and how it was cracked, unlocks after you file your referral.'},
 filesIntro:'February’s records, produced under audit. Personal phones and email take a warrant.',
 story:()=>`<h4>What happened</h4><ul class="n">
 <li><b>The scheme:</b> 16 false claim lines in February, ${money(fakeTot)}, all added on top of Renée’s real perio maintenance visits with elderly patients. Crown lengthening is surgery that only a dentist does, and none was booked. Space maintainers are for children; these patients were 70 to 91.</li>
 <li><b>Renée Calder</b> entered 12 of them on her own visits. Every one raised her production bonus, which jumped from about $200 a month to over $1,000. One was crown lengthening on Walter Simms’s tooth #19, which was pulled in 2023.</li>
 <li><b>Dr. Alan Whitfield</b> set it up, billed the procedures under his own name, and approved every batch. He entered 4 lines himself, late at night from Chicago, for Feb 19–20, days he wasn’t in the office. His practice loan was in trouble.</li>
 <li><b>Gloria Mendes</b> transmitted the claims and even questioned them. The lawyer’s letter tried to blame her.</li>
 <li><b>Kim Tran</b> had the busiest schedule and most deep cleanings, all real and all documented.</li></ul>
 <h4>How the real cases were cracked</h4><ul class="n">
 <li>In the D.C. case this is modeled on, the false claims were slipped in alongside real visits. Some patients were billed for more than 30 crown lengthenings and 20 space maintainers. The billing stopped once Medicaid started requiring prior authorization for crown lengthening.</li>
 <li>In Connecticut, investigators found dental records couldn’t back up the billed work, patients denied it was done, and some claims were for teeth already pulled. In Illinois, the audit began because claims data showed a dentist doing more procedures than nearly anyone else in the state.</li></ul>
 <h4>The real case</h4><p class="realcase">Modeled on a real case: a <a href="https://www.justice.gov/usao-dc/pr/dc-dentist-sentenced-24-months-prison-scheme-defraud-dc-medicaid-34-million">Washington, D.C. dentist and his dental hygienist</a> were convicted in 2026 of billing Medicaid for crown lengthening and space maintainers that mostly elderly and disabled patients never received, slipped in alongside real visits. The investigative methods come from similar prosecutions in <a href="https://portal.ct.gov/dcj/press-room/press-releases/03042024-oconnor">Connecticut</a> and <a href="https://www.justice.gov/usao-sdil/pr/metro-east-dentist-sentenced-prison-health-care-fraud">Illinois</a>. Names, numbers and details here are invented.</p>
 <h4>Field notes</h4><ul class="n">
 <li><b>Red flags:</b> a sudden jump in one procedure · codes that don’t fit the patient (child appliances on seniors) · work on missing teeth · procedures on days the provider was away · surgery that never appears on the schedule.</li>
 <li><b>Best test:</b> line up claims against the appointment book, the chart notes, and the provider’s calendar. Then ask the patients.</li>
 <li><b>Prevention:</b> don’t tie bonuses to codes the bonus earner enters · random chart audits against claims · prior authorization for high-cost procedures.</li></ul>`
};

})();
