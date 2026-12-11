
(()=>{
/* shared record-building kit for cases 5+ */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>(n<0?'−':'')+'$'+Math.abs(+n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const td=c=>/^[−+-]?\$/.test(String(c))?`<td class="n">${esc(c)}</td>`:`<td>${esc(c)}</td>`;
const R=(id,cells,x,o={})=>`<tr class="f" tabindex="0" data-f="${id}" data-x="${esc(x)}"${o.p?` data-p="${o.p}"`:''}><td class="tg"></td>${cells.map(td).join('')}</tr>`;
const T=(h,rows)=>`<table class="lg stack"><thead><tr><th></th>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
const P=(id,txt,o={})=>`<p class="f" tabindex="0" data-f="${id}" data-x="${esc(o.x||txt)}"${o.p?` data-p="${o.p}"`:''}><span class="tg"></span>${esc(txt)}</p>`;
const M=(id,meta,body,p)=>`<div class="mail f" tabindex="0" data-f="${id}"${p?` data-p="${p}"`:''} data-x="${esc(meta+' — '+body)}"><span class="tg"></span><div class="m">${esc(meta)}</div><p>${esc(body)}</p></div>`;
const X=(id,from,when,body,p,me)=>`<div class="sms f ${me?'me':''}" tabindex="0" data-f="${id}"${p?` data-p="${p}"`:''} data-x="${esc('Text, '+from+', '+when+': “'+body+'”')}"><span class="tg"></span><span class="m">${esc(from+' · '+when)}</span>${esc(body)}</div>`;
const S=(pre,list,p)=>`<ul class="srch">${list.map((s,i)=>`<li class="f" tabindex="0" data-f="${pre}-s${i}"${p?` data-p="${p}"`:''} data-x="${esc('Searched: “'+s+'”')}"><span class="tg"></span>⌕ ${esc(s)}</li>`).join('')}</ul>`;
const SEC=t=>`<div class="sec">${esc(t)}</div>`;
const HINT='<p class="hint">Tap a line to add it to your worksheet or pin it to a suspect.</p>';
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const t2s=m=>{m=((m%1440)+1440)%1440;let h=Math.floor(m/60),mm=m%60,ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(mm).padStart(2,'0')} ${ap}`};
const dl=(y,mo,d)=>`${MON[mo]} ${d} ${DOW[new Date(y,mo,d).getDay()]}`;
const dshort=(mo,d)=>`${MON[mo]} ${d}`;
const isWk=(y,mo,d)=>{const w=new Date(y,mo,d).getDay();return w>0&&w<6};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));const pick=a=>a[ri(0,a.length-1)];
const av=(n,hue)=>{const ini=n.replace(/^(Dr\.|Lt\.|Fr\.|Rev\.)\s+/,'').split(' ').map(w=>w[0]).slice(0,2).join('');return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 243"><rect width="200" height="243" fill="hsl(${hue},28%,72%)"/><circle cx="100" cy="92" r="46" fill="hsl(${hue},20%,52%)"/><path d="M22 243c6-62 42-92 78-92s72 30 78 92z" fill="hsl(${hue},20%,52%)"/><text x="100" y="228" font-family="Georgia,serif" font-size="30" text-anchor="middle" fill="hsl(${hue},30%,25%)">${ini}</text></svg>`)};
const img=(file,n,hue)=>file||av(n,hue);

/* CASE 5 — The Borrowed Login (Navy range travel office), March 2026 */
const Y=2026,MO=2;const D=d=>dl(Y,MO,d),DS=d=>dshort(MO,d);
const PPL={
 lani:{n:'Lani Kahale',short:'Lani',r:'Travel clerk · 9 years',img:'https://nosutt.github.io/cookedbooks/img/c5-lani.jpg',login:'lkahale',ws:'TRV-02',role:'Create and approve amendments up to $1,500'},
 corey:{n:'Corey Akana',short:'Corey',r:'Travel clerk · 3 years',img:'https://nosutt.github.io/cookedbooks/img/c5-corey.jpg',login:'cakana',ws:'TRV-04',role:'Create amendments'},
 holt:{n:'Lt. Brian Holt',short:'Lt. Holt',r:'Supervisor, approving official · 2 years',img:'https://nosutt.github.io/cookedbooks/img/c5-holt.jpg',login:'bholt',ws:'TRV-01',role:'Approve any amount'},
 grace:{n:'Grace Ruiz',short:'Grace',r:'Budget analyst · 6 years',img:'https://nosutt.github.io/cookedbooks/img/c5-grace.jpg',login:'gruiz',ws:'BUD-1',role:'Reports, view only'}
};
const TRAV={ortiz:['PO2 Daniel Ortiz','4402'],kealoha:['Lt. Mia Kealoha','1187'],brandt:['ET1 Sam Brandt','9035'],nakamura:['Cdr. Ken Nakamura','6620'],fujii:['Ms. Ann Fujii (civilian)','3348'],silva:['PO1 Moana Silva','2291'],reyes:['Lt. Jo Reyes','5013'],lum:['Mr. Gary Lum (contractor)','7706'],chang:['ET2 Will Chang','8124'],hoapili:['PO3 Keanu Hoapili','0459'],garcia:['Lt. Cmdr. Rosa Garcia','3392'],whitman:['Ms. Dee Whitman (civilian)','6677']};
const TN=k=>TRAV[k][0];
const FAKE=[[3,401,'ortiz','Rental car extension',412.00],[6,412,'kealoha','Lodging adjustment',388.50],[10,555,'brandt','Per diem correction',264.00],[11,847,'nakamura','Excess baggage',175.00],[12,633,'ortiz','Mileage adjustment',219.80],[13,948,'fujii','Lodging tax',342.25],[18,407,'kealoha','Rental car fuel',96.40],[24,792,'brandt','Lodging adjustment',451.00],[25,665,'silva','Taxi and rideshare',128.60],[27,398,'nakamura','Per diem (meals)',307.75]];
const LEG=[[2,545,'reyes','Lodging correction',186.40,'lkahale'],[2,620,'chang','Mileage adjustment',44.10,'cakana'],[3,575,'garcia','Rental car extension',233.00,'cakana'],[4,690,'hoapili','Per diem correction',92.00,'lkahale'],[5,610,'whitman','Excess baggage',60.00,'cakana'],[5,850,'lum','Lodging tax',118.75,'lkahale'],[6,540,'chang','Taxi and rideshare',37.80,'cakana'],[9,560,'reyes','Per diem (meals)',138.00,'lkahale'],[10,880,'garcia','Lodging adjustment',1820.00,'lkahale'],[11,600,'whitman','Mileage adjustment',71.30,'lkahale'],[16,575,'hoapili','Rental car fuel',48.20,'cakana'],[16,905,'lum','Lodging adjustment',412.00,'lkahale'],[17,620,'silva','Per diem correction',156.00,'cakana'],[18,560,'ortiz','Mileage adjustment',36.40,'cakana'],[19,700,'chang','Excess baggage',35.00,'lkahale'],[19,830,'garcia','Taxi and rideshare',88.15,'cakana'],[20,615,'reyes','Lodging tax',61.90,'cakana'],[23,590,'kealoha','Per diem (meals)',204.00,'lkahale'],[26,655,'whitman','Lodging correction',344.60,'cakana'],[26,840,'hoapili','Mileage adjustment',27.75,'lkahale'],[27,900,'fujii','Per diem correction',118.00,'cakana'],[30,580,'lum','Rental car extension',266.00,'cakana'],[30,760,'silva','Lodging adjustment',1640.00,'lkahale'],[31,610,'brandt','Mileage adjustment',52.60,'lkahale']];
const AM=[];let vn=26310;
FAKE.forEach(([d,t,tr,ty,a],i)=>AM.push({id:'am-f'+i,d,t,tr,ty,a,by:'cakana',ws:'TRV-02',pay:'7731',ap:'lkahale',fake:true,i}));
LEG.forEach(([d,t,tr,ty,a,by],i)=>AM.push({id:'am-l'+i,d,t,tr,ty,a,by,ws:by==='cakana'?'TRV-04':'TRV-02',pay:tr==='lum'&&d<16?'2840':TRAV[tr][1],ap:a>1500?'bholt':'lkahale'}));
AM.sort((a,b)=>a.d-b.d||a.t-b.t);AM.forEach(a=>a.v='TV-'+(vn+=ri(3,17)));
const WK=[];for(let d=2;d<=31;d++)if(isWk(Y,MO,d))WK.push(d);
const BADGE=[];
WK.forEach(d=>{
 BADGE.push({id:`bd-${d}-lani`,d,p:'lani',in:375+ri(-6,8),out:930+ri(-10,15)});
 if(!(d>=9&&d<=13)&&d!==24&&d!==25)BADGE.push({id:`bd-${d}-corey`,d,p:'corey',in:472+ri(0,12),out:995+ri(-8,10)});
 if(d>4)BADGE.push({id:`bd-${d}-holt`,d,p:'holt',in:450+ri(-5,10),out:1020+ri(-10,20)});
 if(d!==17)BADGE.push({id:`bd-${d}-grace`,d,p:'grace',in:495+ri(-5,10),out:1005+ri(-5,15)});
});
const FBY=Object.fromEntries(AM.filter(a=>a.fake).map(a=>[a.id,a]));
const BANKL=FAKE.map(([d,t,tr,ty,a],i)=>({id:'bl-'+i,d:Math.min(d+2,31),a}));
const DOCS={
 memo:{t:'Commanding officer’s memo',g:'start',h:()=>`<div class="dh">From: Capt. R. Imai, Commanding Officer, Kahiki Point Range Facility · Apr 2, 2026</div><h3>Request for financial review: travel office</h3>${HINT}
 ${P('mo-1','PO2 Daniel Ortiz came to my office. His travel voucher shows a $412 "rental car extension" from March. He says he returned the car early, never filed an extension, and never got paid for one.')}
 ${P('mo-2','Our budget analyst reports travel voucher amendments rose about 38% this quarter. Most are small.')}
 ${P('mo-3','Ortiz’s amendment was created under travel clerk Corey Akana’s login. Corey denies it. I want this resolved fairly and quickly.',{x:'CO: the Ortiz amendment was created under Corey Akana’s login; Corey denies it.'})}
 ${P('mo-4','You have full access to the travel system, building records and work devices. Personal bank accounts require a warrant.')}`},
 staff:{t:'Staff, logins and rules',g:'start',h:()=>`<div class="dh">Travel office roster and system roles · as of Mar 1, 2026</div><h3>Who can do what</h3>${HINT}
 ${T(['Name','Role','Login','Workstation','System rights'],Object.entries(PPL).map(([k,p])=>R('st-'+k,[p.n,p.r.split(' · ')[0],p.login,p.ws,p.role],`${p.n}, ${p.r.split(' · ')[0]}: login ${p.login}, workstation ${p.ws}, rights: ${p.role}`,{p:k})))}
 ${P('po-cac','Logging in requires your CAC card in the reader plus your PIN. Remove your card whenever you leave your workstation.',{x:'Rule: log in with CAC card + PIN; remove the card when you leave your desk.'})}
 ${P('po-log','The travel system records the login that was signed in, not the person at the keyboard.',{x:'System note: the log records which login was signed in, not who was typing.'})}
 ${P('po-amd','Amendments of $1,500 or less may be created and approved by clerks with approval rights. Larger amendments go to the supervisor.',{x:'Rule: amendments up to $1,500 can be approved by a clerk; larger ones need the supervisor.'})}
 ${P('po-pay','An amendment pays to the bank account entered on the amendment. Clerks can type a different account if a traveler asks.',{x:'System note: clerks can enter any bank account on an amendment.'})}`},
 amend:{t:'Voucher amendment log',g:'co',s:'Every travel voucher amendment in March',h:()=>`<div class="dh">Defense travel system export · amendments · Mar 1–31, 2026 · ${AM.length} entries</div><h3>Voucher amendments</h3>${HINT}
 ${T(['Date','Time','Voucher','Traveler','Type','Amount','Pays to acct','Created by','Workstation','Approved by'],AM.map(a=>R(a.id,[D(a.d),t2s(a.t),a.v,TN(a.tr),a.ty,'$'+a.a.toFixed(2),'•'+a.pay,a.by,a.ws,a.ap],`Amendment ${a.v}, ${DS(a.d)} ${t2s(a.t)}: ${TN(a.tr)}, ${a.ty} $${a.a.toFixed(2)}, pays to •${a.pay}, created by ${a.by} at ${a.ws}, approved by ${a.ap}`,{p:a.by==='cakana'?'corey':'lani'})))}`},
 badge:{t:'Building badge log',g:'co',s:'When each person entered and left Building 1402',h:()=>`<div class="dh">Security office · Building 1402 (travel office) · first entry and last exit by day</div><h3>Badge log</h3>${HINT}
 ${T(['Date','Name','First in','Last out'],BADGE.map(b=>R(b.id,[D(b.d),PPL[b.p].n,t2s(b.in),t2s(b.out)],`Badge: ${PPL[b.p].n} on ${DS(b.d)}, in ${t2s(b.in)}, out ${t2s(b.out)}`,{p:b.p})))}
 ${P('bd-note','No badge record means the person did not enter the building that day.')}`},
 leave:{t:'Leave and travel calendar',g:'co',s:'Who was on leave or away',h:()=>`<div class="dh">Admin office · leave and TDY calendar · March 2026</div><h3>Leave and TDY</h3>${HINT}
 ${T(['Name','Dates','Type','Where'],[R('lv-holt',['Lt. Brian Holt','Mar 2–4','TDY','Pearl Harbor, budget training'],'Leave calendar: Lt. Holt TDY Mar 2–4, Pearl Harbor',{p:'holt'}),R('lv-corey1',['Corey Akana','Mar 9–13','Annual leave','Maui'],'Leave calendar: Corey Akana on annual leave Mar 9–13 (Maui)',{p:'corey'}),R('lv-grace',['Grace Ruiz','Mar 17','Sick leave','—'],'Leave calendar: Grace Ruiz sick leave Mar 17',{p:'grace'}),R('lv-corey2',['Corey Akana','Mar 24–25','TDY','San Diego, travel system course'],'Leave calendar: Corey Akana TDY Mar 24–25 (San Diego)',{p:'corey'})])}`},
 eft:{t:'Traveler bank accounts on file',g:'co',s:'Where each traveler’s reimbursements normally go',h:()=>`<div class="dh">Disbursing office · EFT accounts on file</div><h3>Traveler accounts</h3>${HINT}
 ${T(['Traveler','Account on file','Note'],Object.entries(TRAV).map(([k,[n,a]])=>R('eft-'+k,[n,'•'+a,k==='lum'?'Changed Mar 16 (was •2840)':''],`EFT on file: ${n} paid to •${a}${k==='lum'?' (changed Mar 16; was •2840)':''}`)))}
 ${P('eft-n','Account •7731 is not on file for any traveler.',{x:'Disbursing: account •7731 is not on file for any traveler.'})}`},
 iv:{t:'Traveler interviews',g:'co',s:'Travelers you reached by phone',h:()=>`<div class="dh">Your notes · calls made Apr 6–8, 2026</div><h3>Traveler interviews</h3>${HINT}
 ${T(['Traveler','What they said'],[R('iv-ortiz',[TN('ortiz'),'I returned the rental two days early. I never asked for an extension and never asked for mileage. Nothing extra hit my account.'],`Interview, ${TN('ortiz')}: returned rental early, never asked for an extension or mileage, got no extra money`),R('iv-kealoha',[TN('kealoha'),'My lodging was direct billed by the hotel. I didn’t file any adjustment. I don’t even remember fueling that car.'],`Interview, ${TN('kealoha')}: lodging was direct billed, filed no adjustment, no fuel claim`),R('iv-reyes',[TN('reyes'),'Yes, the hotel overcharged me, I sent Lani the receipt and the correction came through a week later.'],`Interview, ${TN('reyes')}: filed a real hotel correction and was paid`),R('iv-nakamura',[TN('nakamura'),'Excess baggage? I traveled with one carry-on. And my meals were already paid in the original voucher.'],`Interview, ${TN('nakamura')}: no excess baggage, meals already paid`),R('iv-garcia',[TN('garcia'),'The big one was my lodging for the range exercise. Lt. Holt signed it. All legit.'],`Interview, ${TN('garcia')}: large lodging amendment was real, signed by Lt. Holt`)])}`},
 fLani:{t:'Lani’s work phone',g:'pc',s:'Lani Kahale, travel clerk',h:()=>`<div class="dh">Government-issued phone · Lani Kahale</div><h3>Lani Kahale</h3>${HINT}
 ${X('lk-f1','Lani','Mar 6, 2026, 3:40 PM','pau hana friday? i need a mai tai','lani',true)}
 ${X('lk-f2','Auntie Mele','Mar 14, 2026','potluck sunday for grandma birthday, bring the mac salad','lani')}
 ${X('lk-mort','Pacific Home Loans','Feb 20, 2026','Your mortgage is 3 payments past due. Your account will be referred for foreclosure on Apr 15.','lani')}
 ${X('lk-card','Lani','Feb 26, 2026, 12:20 PM','lol corey leaves his CAC sitting in the reader every time he runs to the bathroom','lani',true)}
 ${X('lk-rat','Lani','Mar 4, 2026, 7:15 PM','navy spent 2 million on one exercise last month. nobody is counting rental cars','lani',true)}
 ${X('lk-f3','Lani','Mar 19, 2026, 6:02 AM','first one in again. coffee machine is broken AGAIN','lani',true)}
 ${X('lk-pay','Lani','Mar 30, 2026, 5:10 PM','paid the mortgage people 2,100 today. breathing again','lani',true)}`},
 fCorey:{t:'Corey’s work phone',g:'pc',s:'Corey Akana, travel clerk',h:()=>`<div class="dh">Government-issued phone · Corey Akana</div><h3>Corey Akana</h3>${HINT}
 ${X('ck-f1','Corey','Mar 2, 2026, 5:30 PM','north shore is firing this week. dawn patrol tomorrow?','corey',true)}
 ${X('ck-maui','Corey','Mar 9, 2026, 8:15 AM','on maui with the kids all week. no signal at the cabin, call the house if you need me','corey',true)}
 ${X('ck-toy','Toyota Financial','Mar 3, 2026','Your payment of $612.00 is past due.','corey')}
 ${X('ck-cac','Corey','Mar 18, 2026, 8:20 AM','my CAC keeps saying i am already logged in somewhere when i sit down. IT says its fine??','corey',true)}
 ${X('ck-sd','Corey','Mar 23, 2026, 9:40 PM','landed in san diego. class starts tomorrow 0800','corey',true)}
 ${X('ck-quit','Corey','Mar 27, 2026, 4:50 PM','this job pays nothing. thinking about the airport job','corey',true)}`},
 fHolt:{t:'Lt. Holt’s email',g:'pc',s:'Lt. Brian Holt, supervisor',h:()=>`<div class="dh">Government email · Lt. Brian Holt</div><h3>Lt. Brian Holt</h3>${HINT}
 ${M('bh-f1','Boat show · Mar 1, 2026','Your tickets for the Honolulu Boat Show are attached.','holt')}
 ${M('bh-f2','To: travel office · Mar 5, 2026 · Coffee','Whoever fixes the coffee machine gets a day off. Kidding. Mostly.','holt')}
 ${M('bh-div','Kaimana Family Law · Feb 11, 2026 · Retainer','We have received your retainer of $5,000. We will file next week.','holt')}
 ${M('bh-rub','To: Lani Kahale · Mar 16, 2026 · Batch','Go ahead and approve the small stuff yourself. I trust you two. I only need to see the big ones.','holt')}
 ${M('bh-rat','To: his brother · Mar 20, 2026','Nobody reads travel vouchers. Not the Navy, not DFAS, not me.','holt')}`},
 fGrace:{t:'Grace’s email',g:'pc',s:'Grace Ruiz, budget analyst',h:()=>`<div class="dh">Government email · Grace Ruiz</div><h3>Grace Ruiz</h3>${HINT}
 ${M('gr-f1','To: Capt. Imai · Mar 31, 2026 · March travel spend','Amendment volume is up about 38% in March. Mostly small dollar amounts. I can dig in if you want.','grace')}
 ${M('gr-loan','Student loan servicer · Mar 1, 2026','Your monthly payment of $498 is due Mar 15.','grace')}
 ${M('gr-job','USAJobs · Mar 12, 2026','Your application for Budget Analyst, Pearl Harbor, has been received.','grace')}
 ${M('gr-f2','To: Lani Kahale · Mar 20, 2026','Do you have the March amendment export? Need it for the quarterly report.','grace')}
 ${M('gr-f3','Lani Kahale · Mar 20, 2026 · Re:','I’ll send it Monday, things are crazy here.','grace')}`},
 bLani:{t:'Warrant: Lani’s bank records',g:'sub',s:'Lani Kahale, all personal accounts',h:()=>`<div class="dh">Aloha Pacific FCU · response to warrant · March 2026</div><h3>Lani Kahale: personal accounts</h3>${HINT}
 ${P('bl-acct','Account •7731, savings, opened Jan 12, 2026. Account holder: Lani M. Kahale.',{p:'lani',x:'Bank: account •7731 belongs to Lani M. Kahale, opened Jan 12, 2026'})}
 ${T(['Date','Description','Amount'],[...BANKL.map(b=>R(b.id,[DS(b.d),'US TREASURY TRAVEL REIMB','+$'+b.a.toFixed(2)],`Lani’s •7731: ${DS(b.d)} deposit US Treasury travel reimbursement $${b.a.toFixed(2)}`,{p:'lani'})),R('bl-mort',['Mar 30','Transfer to Pacific Home Loans','−$2,100.00'],'Lani’s •7731: Mar 30 transfer to Pacific Home Loans $2,100.00',{p:'lani'})])}`},
 bCorey:{t:'Warrant: Corey’s bank records',g:'sub',s:'Corey Akana, all personal accounts',h:()=>`<div class="dh">HawaiiUSA FCU · response to warrant · March 2026</div><h3>Corey Akana: personal accounts</h3>${HINT}
 ${T(['Date','Description','Amount'],[['bc-1','Mar 13','Payroll, DFAS','+$1,742.18'],['bc-2','Mar 16','Toyota Financial','−$612.00'],['bc-3','Mar 27','Payroll, DFAS','+$1,742.18'],['bc-4','Mar 28','Maui cabin rental refund (deposit)','+$150.00']].map(r=>R(r[0],[r[1],r[2],r[3]],`Corey’s account •5520: ${r[1]} ${r[2]} ${r[3]}`,{p:'corey'})))}
 ${P('bc-n','No travel reimbursement deposits in March. No account •7731.',{p:'corey'})}`}
};
const FR={lani:AM.filter(a=>a.fake).map(a=>a.id),corey:[],holt:[],grace:[]};
window.CASE={
 id:'cb5',num:'#005',title:'Case 5 · Kahiki Point travel office',logo:'Case #005 · Kahiki Point Range Facility',shareName:'Cooked Books #005',year:2026,
 start:['memo','staff'],PPL:Object.fromEntries(Object.entries(PPL).map(([k,p])=>[k,Object.assign({},p,{facts:[['Login',p.login],['Workstation',p.ws],['Rights',p.role]]})])),DOCS,
 GROUPS:[['From the commanding officer',['memo','staff']],['March records',['amend','badge','leave','eft','iv']],['Work phones & email',['fLani','fCorey','fHolt','fGrace']]],
 FR,PC:{corey:FR.lani},NEED:{lani:3},CULPRITS:['lani'],
 KEY:{lani:{P:['lk-mort','bl-mort','lk-pay'],O:['lk-card','po-cac','po-log','st-lani','po-amd','bh-rub'],R:['lk-rat']}},
 proofOk:(f,p)=>{const a=FBY[f];if(!a)return false;const d=a.d;
  if(p==='eft-'+a.tr||p==='iv-'+a.tr||p==='eft-n'||p==='st-corey'||p==='bl-acct')return true;
  if(p==='lv-corey1'&&d>=9&&d<=13)return true;if(p==='lv-corey2'&&(d===24||d===25))return true;
  if(p===`bd-${d}-corey`||p===`bd-${d}-lani`)return true;
  if(p==='bl-'+a.i)return true;if(p==='ck-maui'&&d>=9&&d<=13)return true;if(p==='ck-sd'&&(d===24||d===25))return true;
  return false},
 WARRANT:{lani:'bLani',corey:'bCorey'},ACCT:{lani:'personal accounts',corey:'personal accounts',holt:'personal accounts',grace:'personal accounts'},warrantName:'warrant',
 meta:id=>{const a=AM.find(x=>x.id===id);if(a)return{name:TN(a.tr)};const b=BADGE.find(x=>x.id===id);if(b)return{name:PPL[b.p].n};if(id.startsWith('eft-')&&TRAV[id.slice(4)])return{name:TN(id.slice(4))};if(id.startsWith('iv-')&&TRAV[id.slice(3)])return{name:TN(id.slice(3))};if(id.startsWith('bl-'))return{name:'US Treasury'};return null},
 cover:{title:'Not My Login',h:'The entries have his name on them. He says it wasn’t him.',p:'A sailor at a small Navy range facility says his travel voucher shows money he never claimed. The change was made under a clerk’s login, and the clerk swears it wasn’t him.',cards:[['memo','CO’s memo','Why you’re here'],['staff','Staff, logins & rules','Who can do what']],note:'Based on a real case. What really happened, and how it was cracked, unlocks after you file your referral.'},
 filesIntro:'March in the travel office: every amendment, the building’s badge log, the leave calendar and everyone’s work phone. Personal bank records take a warrant.',
 story:()=>`<h4>What happened</h4><ul class="n">
 <li><b>Lani Kahale</b> made ten fake amendments to other people’s travel vouchers in March, ${money(FAKE.reduce((s,x)=>s+x[4],0))}, and routed every one to account •7731, a savings account she opened in January. Then she approved them herself, as the rules allowed for anything under $1,500.</li>
 <li><b>The frame:</b> every fake amendment was made under Corey Akana’s login, using his CAC card while he was away from his desk or out of the office. But they all came from Lani’s workstation, TRV-02. Four were made while Corey was on leave in Maui and two while he was in San Diego. The rest were made before 7 AM, when the badge log shows Lani in the building and Corey not yet arrived.</li>
 <li><b>The money:</b> each fake amount landed in •7731 two days later, and she used it to stop a foreclosure.</li>
 <li><b>The decoys:</b> Corey’s late car payment, Lt. Holt’s rubber-stamping and divorce, and Grace’s job hunt were all real, but none of them touched account •7731.</li></ul>
 <h4>The real case</h4><p class="realcase">Modeled on a real case: a <a href="https://www.thegardenisland.com/2019/04/09/hawaii-news/pmrf-clerk-gets-jail-in-fraud-case/">travel clerk at the Pacific Missile Range Facility</a> in Hawaii used a coworker’s government access card without their knowledge to log into the travel system, created hundreds of fake voucher amendments, routed the money to her own account and approved them herself. Names, numbers and details here are invented.</p>
 <h4>Field notes</h4><ul class="n">
 <li><b>A login is not a person.</b> Prove who was at the keyboard: badge logs, leave records, workstation IDs, and where the money went.</li>
 <li><b>Red flags:</b> amendments paying to an account not on file · the creator also approving · entries at odd hours · one payee account across many travelers.</li>
 <li><b>Prevention:</b> payments only to accounts on file · no self-approval · cards that lock when removed · compare logins against badge records.</li></ul>`
};

})();
