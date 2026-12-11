
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+(+n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const KIND={F:'FRAUD',P:'PRESSURE',O:'OPPORTUNITY',R:'RATIONALIZATION'};
const stk=k=>`<span class="stk ${k}">${KIND[k]}</span>`;
const PATIENCE=3;

/* ===================== CASE DATA (training) ===================== */
const PPL={
 jess:{img:'https://nosutt.github.io/cookedbooks/img/c0-jess.jpg',n:'Jess Parker',short:'Jess',r:'Front desk · 2 years',login:'jparker',pay:'$17/hr'},
 omar:{img:'https://nosutt.github.io/cookedbooks/img/c0-omar.jpg',n:'Omar Haddad',short:'Omar',r:'Groomer · 4 years',login:'ohaddad',pay:'$20/hr + tips'}
};
const NM=k=>PPL[k].n;
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dlab=d=>`Mar ${d} ${DOW[new Date(2026,2,d).getDay()]}`;
const t2s=m=>{let h=Math.floor(m/60)%24,mm=m%60,ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(mm).padStart(2,'0')} ${ap}`};
const BOOK=[
 ['ap1',2,540,'Biscuit','Dana R.','Full groom',85,'Card','Completed',600],
 ['ap2',2,660,'Pepper','Luis M.','Bath',45,'Cash','No-show',1122],
 ['ap3',3,600,'Rocky','Kim T.','Full groom',90,'Card','Completed',700],
 ['ap4',3,780,'Luna','Amy S.','Nail trim',20,'Cash','Completed',810],
 ['ap5',4,570,'Max','Greg P.','Full groom',95,'Cash','No-show',1131],
 ['ap6',4,840,'Daisy','Rita W.','Bath',45,'Card','No-show',860],
 ['ap7',5,600,'Coco','Ben L.','Full groom',85,'Cash','Completed',705],
 ['ap8',6,690,'Bear','Tom H.','Full groom',110,'Cash','No-show',1118],
 ['ap9',6,900,'Milo','Sue K.','Bath',45,'Card','Completed',950]
].map(r=>({id:r[0],d:r[1],t:r[2],dog:r[3],own:r[4],svc:r[5],a:r[6],pay:r[7],st:r[8],at:r[9],by:'jess'}));
const GROOM=[['g1',2,545,630,'Biscuit'],['g2',2,665,710,'Pepper'],['g3',3,605,700,'Rocky'],['g4',3,782,800,'Luna'],['g5',4,575,680,'Max'],['g6',5,605,700,'Coco'],['g7',6,695,810,'Bear'],['g8',6,905,950,'Milo']];
const CLOCK=[];[2,3,4,5,6].forEach(d=>{CLOCK.push(['tc'+d+'j',d,'jess',568+d%3,1140+d%5*2]);CLOCK.push(['tc'+d+'o',d,'omar',524+d%4,1049+d%3])});

/* sortable facts for each line, used by the worksheet's sort and match tools */
const META={};
BOOK.forEach(b=>META[b.id]={t:b.d*1440+b.t,name:b.dog,a:b.a});
GROOM.forEach(g=>META[g[0]]={t:g[1]*1440+g[2],name:g[4]});
CLOCK.forEach(c=>META[c[0]]={t:c[1]*1440+c[3],name:PPL[c[2]].n});
Object.assign(META,{'cm-1':{t:2*1440+725,name:'Pepper'},'cm-2':{t:4*1440+830,name:'Daisy'},'cm-3':{t:6*1440+900,name:'Bear'},'cm-4':{t:3*1440+900,name:'Luna'},
 'bj-1':{t:3*1440,name:'',a:45},'bj-2':{t:5*1440,name:'',a:95},'bj-3':{t:9*1440,name:'',a:110},'bj-4':{t:9*1440+1,name:'',a:1150}});
const dayOf=id=>META[id]?Math.floor(META[id].t/1440):null;
const FR={jess:['ap2','ap5','ap8'],omar:[]};
const PROOF={ap2:['g2','cm-1','bj-1'],ap5:['g5','bj-2'],ap8:['g7','cm-3','bj-3']};
const NEED={jess:2};
const KEY={jess:{P:['jp-rent','bj-4'],O:['po-edit','po-close','st-jess'],R:['jp-rat']}};
const CULPRITS=['jess'];
const WARRANT={jess:'bJess'};
const DENY={legit:['Those look like ordinary business.','You’ve attached normal entries. Show me something false.']};

/* ---------- record helpers ---------- */
const td=c=>String(c).startsWith('$')?`<td class="n">${esc(c)}</td>`:`<td>${esc(c)}</td>`;
const R=(id,cells,x,o={})=>`<tr class="f" tabindex="0" data-f="${id}" data-x="${esc(x)}"${o.p?` data-p="${o.p}"`:''}><td class="tg"></td>${cells.map(td).join('')}</tr>`;
const T=(h,rows)=>`<table class="lg stack"><thead><tr><th></th>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
const P=(id,txt,o={})=>`<p class="f" tabindex="0" data-f="${id}" data-x="${esc(o.x||txt)}"${o.p?` data-p="${o.p}"`:''}><span class="tg"></span>${esc(txt)}</p>`;
const X=(id,from,when,body,p,me)=>`<div class="sms f ${me?'me':''}" tabindex="0" data-f="${id}"${p?` data-p="${p}"`:''} data-x="${esc('Text, '+from+', '+when+': “'+body+'”')}"><span class="tg"></span><span class="m">${esc(from+' · '+when)}</span>${esc(body)}</div>`;
const HINT='<p class="hint">Tap a line to add it to your worksheet or pin it to a suspect.</p>';

 /* tidy: one vocabulary, shared fields first, day dividers, look-ups in Compare */
const TIDY=true;
const DOCS={
 owner:{t:'Owner’s note',g:'start',h:()=>`<div class="dh">From: Maria Lopez, owner · Mar 9, 2026</div><h3>Cash is short</h3>${HINT}
 ${P('ow-1','Last week the appointment book looked busy, but the cash drawer was light. Card payments look normal.')}
 ${P('ow-2','I’m at the second shop most days. Jess runs the front desk and Omar does the grooming.')}`},
 staff:{t:'Staff & rules',g:'start',h:()=>`<div class="dh">Staff list and front desk rules</div><h3>Staff</h3>${HINT}
 ${T(['Name','Role','Login','Pay'],Object.entries(PPL).map(([k,p])=>R('st-'+k,[p.n,p.r.split(' · ')[0],p.login,p.pay],`${p.n}, ${p.r}, login ${p.login}, ${p.pay}`,{p:k})))}
 ${P('po-edit','Only the front desk login can change an appointment’s status (completed, no-show, cancelled).',{x:'Rule: only the front desk login (jparker) can change appointment status.'})}
 ${P('po-close','The front desk counts the cash drawer alone at close and drops it in the safe.',{x:'Rule: the front desk counts the cash drawer alone at close.'})}
 ${P('po-groom','Groomers log every dog they finish on the tablet by the tub.',{x:'Rule: groomers log every dog they finish.'})}`},
 appts:{t:'Appointment book',g:'co',s:'Every booking last week, and who changed it',h:()=>`<div class="dh">Booking software export · Mar 2–6, 2026</div><h3>Appointment book</h3>${HINT}
 ${T(['Date','Dog','Price','Time','Owner','Service','Paid by','Status','Last changed'],BOOK.map(b=>R(b.id,[dlab(b.d),b.dog,'$'+b.a.toFixed(2),t2s(b.t),b.own,b.svc,b.pay,b.st,`jparker, ${t2s(b.at)}`],`${dlab(b.d)} ${t2s(b.t)} · ${b.dog} (${b.own}) · ${b.svc} $${b.a} ${b.pay} · marked ${b.st} by jparker at ${t2s(b.at)}`,{p:b.by})))}`},
 groom:{t:'Groomer’s log',g:'co',s:'Dogs Omar actually finished',h:()=>`<div class="dh">Tub-side tablet · Omar Haddad · Mar 2–6</div><h3>Groomer’s log</h3>${HINT}
 ${T(['Date','Dog','Started','Finished'],GROOM.map(g=>R(g[0],[dlab(g[1]),g[4],t2s(g[2]),t2s(g[3])],`Groomer’s log, ${dlab(g[1])}: ${g[4]} groomed ${t2s(g[2])}–${t2s(g[3])}`,{p:'omar'})))}`},
 msgs:{t:'Customer messages',g:'co',s:'Texts and reviews from dog owners',h:()=>`<div class="dh">Shop phone and online reviews</div><h3>Customer messages</h3>${HINT}
 ${X('cm-1','Luis M. (Pepper)',dlab(2)+', 12:05 PM','Pepper smells amazing, thank you! Paid cash at the desk.')}
 ${X('cm-4','Amy S. (Luna)',dlab(3),'Can we book Luna for nails again in two weeks?')}
 ${X('cm-2','Rita W. (Daisy)',dlab(4)+', 1:50 PM','So sorry, my car broke down. We can’t make Daisy’s bath today.')}
 ${X('cm-3','Tom H. (review)',dlab(6),'Bear came home looking like a show dog. $110 cash well spent.')}`},
 clock:{t:'Timeclock',g:'co',s:'When each person clocked in and out',h:()=>`<div class="dh">Shop timeclock · Mar 2–6, 2026</div><h3>Timeclock</h3>${HINT}
 ${T(['Date','Name','In','Out'],CLOCK.map(([id,d,p,i,o])=>R(id,[dlab(d),NM(p),t2s(i),t2s(o)],`Timeclock, ${dlab(d)}: ${NM(p)} in ${t2s(i)}, out ${t2s(o)}`,{p})))}`},
 fJess:{t:'Jess’s shop phone',g:'pc',s:'Jess Parker, front desk',h:()=>`<div class="dh">Shop-issued phone · Jess Parker</div><h3>Jess Parker</h3>${HINT}
 ${X('jp-rent','Landlord',dlab(1),'Rent is $1,150 due Friday. You were $300 short last month.','jess')}
 ${X('jp-om','Omar',dlab(2)+', 4:50 PM','can you call the 5pm doodle and push them to tomorrow? im slammed','jess')}
 ${X('jp-mom','Mom',dlab(3),'dont forget tia’s birthday sunday!! bring the flan','jess')}
 ${X('jp-rat','Jess',dlab(4)+', 7:10 PM','maria pays me $17 an hour to run this whole place. she wont miss a few baths','jess',true)}
 ${X('jp-yo','Jess',dlab(5)+', 12:10 PM','yoga tonight or nah','jess',true)}
 ${X('jp-ok','Jess',dlab(6)+', 5:30 PM','long week. pizza tonight?','jess',true)}`},
 fOmar:{t:'Omar’s shop phone',g:'pc',s:'Omar Haddad, groomer',h:()=>`<div class="dh">Shop-issued phone · Omar Haddad</div><h3>Omar Haddad</h3>${HINT}
 ${X('oh-loan','Loan servicer',dlab(3),'Your student loan payment of $240 is due Mar 15.','omar')}
 ${X('oh-tip','Omar',dlab(4)+', 11:30 AM','max’s owner gave me a $20 cash tip!! nice guy','omar',true)}
 ${X('oh-rant','Omar',dlab(5)+', 8:15 PM','maria pays me nothing for 8 dogs a day. one of these days ill just start charging for the matted ones myself','omar',true)}
 ${X('oh-busy','Omar',dlab(6)+', 2:00 PM','8 dogs this week, my back hurts lol','omar',true)}
 ${X('oh-gym','Gym',dlab(6),'Your 6:00 PM spin class is booked.','omar')}`},
 bJess:{t:'Warrant: Jess’s bank account',g:'sub',s:'Jess Parker, personal checking',h:()=>`<div class="dh">Bank response to warrant · Jess Parker</div><h3>Jess Parker: personal checking</h3>${HINT}
 ${T(['Date','Description','Amount'],[['bj-1',dlab(3),'Cash deposit, ATM','$45.00'],['bj-2',dlab(5),'Cash deposit, ATM','$95.00'],['bj-3',dlab(9),'Cash deposit, ATM','$110.00'],['bj-4',dlab(9),'Rent payment','$1,150.00']].map(r=>R(r[0],[r[1],r[2],r[3]],`Jess’s bank, ${r[1]}: ${r[2]} ${r[3]}`,{p:'jess'})))}`}
};
const GROUPS=[['Starting file',['owner','staff']],['Last week’s records',['appts','groom','msgs','clock']],['Shop phones',['fJess','fOmar']]];


function verdictHtml(g,who,tag,share){
 const j=g.jess,c=b=>b?'✅':'❌',innocent=[...who].filter(x=>!CULPRITS.includes(x));
 const miss=[!j.Eok&&'at least 2 FRAUD rows, each with proof',!j.P&&'Pressure',!j.O&&'Opportunity',!j.R&&'Rationalization'].filter(Boolean);
 const msg=innocent.length?'Omar only grooms the dogs. His login can’t change bookings, he clocked out around 5:30, and his log is what proves the no-shows were fake. You just accused an innocent person.':!who.has('jess')?'Jess is the only one who could change a booking. Look again at who marked the no-shows, and when.':tag==='CASE CLOSED'?'That’s a complete case: false entries, each backed by proof, plus the whole fraud triangle.':'Right person. To close it, the charging form still needed: '+miss.join(', ')+'.';
 return `<div class="verdict"><div class="bigstamp ${tag==='CASE CLOSED'?'':'part'}" id="bigS">${tag}</div><p style="margin:0">${esc(msg)}</p>
 <table class="vt"><thead><tr><th></th><th>Named</th><th>Fraud rows</th><th>P</th><th>O</th><th>R</th></tr></thead><tbody><tr><td>Jess Parker</td><td>${c(who.has('jess'))}</td><td>${j.E} ${c(j.Eok)}</td><td>${c(j.P)}</td><td>${c(j.O)}</td><td>${c(j.R)}</td></tr></tbody></table>
 ${g.bad?`<p>⚠️ ${g.bad} of your FRAUD flags ${g.bad>1?'were':'was'} on entries that are true.</p>`:''}
 ${j.un?`<p>⚠️ ${j.un} FRAUD row${j.un>1?'s':''} had no proof that showed it was false, so ${j.un>1?'they':'it'} didn’t count.</p>`:''}
 <div class="score">${esc(share)}</div><button class="copy" id="copyB">Copy result</button>
 <h4>What happened</h4><ul>
 <li><b>The trick:</b> Pepper, Max and Bear were groomed and paid for in cash. That evening, after closing, Jess changed each booking to "No-show," so the cash never showed up in the day’s total, and she kept it: $250.</li>
 <li><b>The proof:</b> the groomer’s log shows all three dogs were groomed. Two owners mentioned paying cash. Her bank shows matching cash deposits.</li>
 <li><b>The triangle:</b> she was short on rent; only her login changes bookings and she counts the drawer alone; "she won’t miss a few baths."</li>
 <li><b>The decoys:</b> Daisy was a real no-show, changed in the afternoon and backed by her owner’s text. Omar griped about pay and took a cash tip, but he couldn’t change bookings and was gone before every fake no-show was entered.</li></ul>
 <h4>The real-world scheme</h4><p>Marking paid cash appointments or sales as no-shows, voids or cancellations and keeping the cash is one of the most common small-business frauds. It’s usually caught exactly this way: by lining up the "cancelled" entries against records showing the work was actually done.</p>
 <h4>You’re ready</h4><p>The real cases work the same way, with more people, more records, better decoys, and sometimes more than one thief.</p>
 <button class="linkbtn" id="resetBtn2" style="color:var(--soft)">Run training again</button></div>`;
}


const susSet=(a,i)=>(a.st.ws.sus[i]||[]).length>0;
const hasFP=r=>r.some(x=>x&&x.f==='F')&&r.some(x=>x&&x.f==='P');
window.CASE={
 id:'cbtrain4',num:'Training',title:'Training',logo:'Training · Lucky Paws Grooming',shareName:'Cooked Books · Training',year:2026,
 start:['owner','staff'],PPL:Object.fromEntries(Object.entries(PPL).map(([k,p])=>[k,Object.assign({},p,{facts:[['Login',p.login],['Pay',p.pay]]})])),
 DOCS,GROUPS,FR,NEED,KEY,CULPRITS,WARRANT,
 meta:id=>META[id]||null,
 proofOk:(f,p)=>(PROOF[f]||[]).includes(p),
 ACCT:{jess:'personal checking',omar:'personal checking'},
 cover:{title:'Lucky Paws, Light Drawer',tab:'TRAINING',stamp:'TRAINING',h:'Learn the moves in five minutes.',p:'Lucky Paws is a two-person dog grooming shop. The owner says the appointment book looked busy last week, but the cash drawer was light. Follow the steps. Each one checks itself off.',
  cards:[['owner','Owner’s note','Why you’re here'],['staff','Staff &amp; rules','Who can do what']],note:'A practice case with invented people. The real-world scheme behind it unlocks after you file your referral.'},
 filesIntro:'Last week at Lucky Paws. The owner handed over everything the shop owns. A personal bank account takes a warrant.',
 evidence:true,tidy:true,
 steps:[
  ['<b>Open two records side by side.</b> On the Files tab, tap <b>⇆ Compare two folders</b> and pick the <b>Appointment book</b> and the <b>Groomer’s log</b>. Each half scrolls on its own.',a=>!!a.st.cmp],
  ['<b>Spot a lie.</b> Find an appointment the other record contradicts. Tap it and choose <b>Flag as FRAUD</b>. It becomes a card on the Evidence tab.',a=>a.st.ev.length>0],
  ['<b>Prove it.</b> Tap the entry that shows it’s false and add it as <b>PROOF</b> for that fraud card.',a=>a.st.ev.some(c=>c.proofs.length)],
  ['<b>Find the rest.</b> Every lie needs its own card with proof. Some odd-looking entries are real; leave those alone.',a=>a.st.ev.filter(c=>c.proofs.length).length>=2],
  ['<b>Build the fraud triangle.</b> In the rules and the shop phones, pin <span class="stk P"><i>PRESSURE</i></span> <span class="stk O"><i>OPPORTUNITY</i></span> <span class="stk R"><i>RATIONALIZATION</i></span> to people. Everyone has some; only one had all three and the access.',a=>Object.keys(a.PPL).some(k=>['P','O','R'].every(x=>Object.values(a.st.pins).some(v=>v.p===k&&v.k===x)))],
  ['<b>Follow the money.</b> On the Files tab, apply for a warrant on that person’s bank account and attach your fraud cards. Then compare the deposits with the cash that went missing.',a=>a.st.subs.length>0],
  ['<b>Refer the case.</b> Pick who did it and read the charging form. Anything marked "missing" is a gap. Then send it.',a=>!!a.st.done]
 ],
 verdict:verdictHtml,
 story:()=>''
};

})();
