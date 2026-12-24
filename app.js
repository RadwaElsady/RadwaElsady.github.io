const projects = [
 {id:'pump',name:'PumpGuard',category:['iot','ai'],kind:'Team project · Hackathon',date:'Oct 2026',image:'assets/pump-prototype.webp',visual:'pump',desc:'A low-cost, sensor-driven prototype for monitoring water pumps and identifying abnormal operating conditions.',tags:['Arduino','ESP32','Isolation Forest','IoT'],context:'Cairo Water Week 2026 · Water Conference Hackathon',challenge:'Water pumps need affordable monitoring so that changes in vibration, flow, current, temperature and sound can be investigated.',contribution:'Worked as part of an eight-student team, contributing across the project lifecycle with particular work on the AI component. Trained an Isolation Forest using the public MIMII pump-sound dataset. The prototype used Arduino and ESP32, with Google Apps Script and Google Sheets for data collection and a monitoring dashboard.',scope:'A hackathon prototype, not a validated industrial monitoring product. Further testing on the team’s own pump is needed.',photo:'assets/pump-exhibition.png',evidence:'assets/pump-certificate.webp'},
 {id:'regex',name:'RegexVerify',category:['software'],kind:'Individual project',date:'Dec 2026',image:'assets/projects/regex-dfa.png',visual:'screenshot regex',desc:'A research-based Python implementation of regular expression matching with independent bounded correctness analysis.',tags:['Python','Tkinter','Formal verification'],context:'Introduction to Theoretical Computer Science · Individual project',challenge:'Explore how a regular expression matching algorithm can be implemented and inspected independently of Python’s built-in regular expression engine.',contribution:'Implemented Yi’s recursive matcher and the Dagger procedure, an educational DFA visualization, a recursive matching tree, and independent bounded semantics for checking soundness and completeness.',scope:'The repository records 15 basic tests and 1,270 bounded checks passed. Bounded checks do not constitute a universal correctness proof.',repo:'https://github.com/RadwaElsady/RegexVerify'},
 {id:'advisor',name:'AAAI — Academic Advisor',category:['ai','software'],kind:'Team project · Exhibition',date:'2026',image:'assets/aaai-project.webp',visual:'advisor',desc:'A smart academic advising application designed to help students navigate courses, academic regulations and study decisions.',tags:['AI','Web UI','Academic guidance'],context:'Innovation University · Student Projects Exhibition 2026',challenge:'Students often need academic guidance about regulations, courses, schedules and GPA. Our team designed an application to make that information simpler to access.',contribution:'Collaborated with the project team from idea through implementation. The team presented a prototype designed to answer academic questions, recommend courses, and support GPA prediction and registration workflows.',scope:'Recognized with a certificate of appreciation for participation and contributions to the Student Projects Exhibition. Features are project prototype scope; not a production academic registration system.',photo:'assets/aaai-exhibition.webp',certificate:'assets/certificates/aaai-exhibition.pdf'},
 {id:'uniguide',name:'UniGuideAI',category:['ai','software'],kind:'Team project',date:'Nov 2026',image:'assets/campus.png',visual:'campus',desc:'An explainable campus navigation prototype comparing search algorithms on an interactive, multi-floor campus graph.',tags:['Python','Streamlit','BFS / DFS','A*'],context:'Fundamentals of AI · Collaborative project with Rana Maged Abdellatif',challenge:'New students need help locating university rooms and understanding possible routes. Our goal was to model the navigation problem and make the search process visible.',contribution:'Co-developed the project from concept through implementation. The app demonstrates BFS, DFS, Greedy Best-First Search and A*, with step-by-step visualization, route alternatives and tests.',scope:'Uses a provisional schematic campus map; positions, route costs and floor connections are modeled assumptions. No live GPS or verified architectural data.',repo:'https://github.com/RadwaElsady/UniGuideAI'},
 {id:'impact',name:'ImpactGraph AI',category:['ai','software'],kind:'Team project',date:'Dec 2026',image:'assets/projects/impact-dashboard.webp',visual:'screenshot impact',desc:'An ontology-based prototype for change impact analysis and regression test recommendations.',tags:['OWL','HermiT','Protégé','Python'],context:'Fundamentals of AI · Collaborative project with Rana Maged Abdellatif',challenge:'A software change can affect dependencies, requirements and planned tests. The prototype models that relationship to help reason about potential impact.',contribution:'Co-created a knowledge graph and dashboard based on the AutoGuard SRS, with OWL dependency reasoning and traceability-based test recommendations.',scope:'In the demonstrated DiagnosticRule analysis, HermiT identified 1 direct and 9 indirect dependents, with 8 linked regression tests recommended. The underlying AutoGuard case study is design-only: dependencies are modeled interpretations, and recommendations are not executed tests.',repo:'https://github.com/RadwaElsady/ImpactGraph-AI'},
 {id:'auto',name:'AutoGuard',category:['software'],kind:'Team project',date:'2026',image:'assets/projects/autoguard-home.png',visual:'screenshot auto',desc:'A vehicle-assistance web prototype that maps driver-reported symptoms to preliminary diagnostic suggestions.',tags:['HTML','CSS','JavaScript','SRS','UML'],context:'Software Engineering · Collaborative coursework',challenge:'Drivers need a straightforward way to describe symptoms and understand potential next steps.',contribution:'Worked with teammates on the concept, web front end, Software Requirements Specification, system diagrams and demo.',scope:'Rule-based preliminary suggestions, not a replacement for a qualified mechanic.',repo:'https://github.com/RadwaElsady/AutoGuard'},
 {id:'deadlock',name:'AI-Powered Deadlock Visualizer',category:['ai','software'],kind:'Team project',date:'2026',art:'deadlock',desc:'An interactive operating-systems simulation for understanding resource allocation and deadlock behavior.',tags:['Python','Flask','Resource allocation graphs','AI chatbot'],context:'Collaborative university project',challenge:'Deadlock is easier to understand when processes, resources and their relationships can be observed interactively.',contribution:'Collaborated with the team to develop a visualizer that represents processes and resources, demonstrates deadlock detection, next-step prediction, custom scenarios and a Banker’s Algorithm-based resolution demonstration. The project includes an educational chatbot integration.',scope:'Educational simulation with predefined and custom resource-allocation scenarios. The chatbot requires an API token. View the team’s implementation on GitHub; the illustration here depicts the modeled circular wait, not a screenshot.',repo:'https://github.com/anasessam-CS/AI-Powered-Deadlock-Visualizer'}
];
const featuredOrder=['regex','pump','impact','auto','advisor','uniguide','deadlock'];
projects.sort((a,b)=>featuredOrder.indexOf(a.id)-featuredOrder.indexOf(b.id));
const projectGalleries = {
 regex:[
  ['assets/projects/regex-interface.png','Matching interface — enter an expression and a string.'],
  ['assets/projects/regex-dfa.png','DFA visualization — an accepted input and its path.'],
  ['assets/projects/regex-tree.png','Recursive matching tree — inspection of the algorithm.']
 ],
 impact:[
  ['assets/projects/impact-dashboard.webp','DiagnosticRule analysis — 1 direct dependent, 9 indirect dependents, 8 recommended tests.'],
  ['assets/projects/impact-graph.webp','Impact graph — direct and inferred dependencies by level.'],
  ['assets/projects/impact-explanation.webp','Impact explanation — dependency path and potential functional effect.'],
  ['assets/projects/impact-tests.webp','Traceability-linked regression test recommendations (not executed tests).']
 ],
 auto:[
  ['assets/projects/autoguard-home.png','English homepage — vehicle assistance prototype.'],
  ['assets/projects/autoguard-arabic.png','Arabic homepage — the bilingual interface.'],
  ['assets/projects/autoguard-emergency.png','Emergency information page.'],
  ['assets/projects/autoguard-use-case.png','Use-case model from the team’s software design documentation.']
 ]
};
const certGroups=[
 {title:'Technical course certificates & training',id:'technical-certs',open:true,items:[
 ['ISTQB Foundation Level V4.0 – From Basics to Certification','ITI MaharaTech · Nov 2026','istqb-v4.pdf'],
 ['Introduction to Software Testing Concepts & Techniques','ITI MaharaTech · Nov 2026','testing-concepts.pdf'],
 ['ISTQB Foundation Level','ITI MaharaTech · Nov 2026','istqb-foundation.pdf'],
 ['Effective Test Case and Bug Report Writing Techniques','ITI MaharaTech · Dec 2026','test-case-report.pdf'],
 ['Test Automation Guidelines with Selenium and TestNG','ITI MaharaTech · Dec 2026','automation.pdf'],
 ['Foundations of Penetration Testing','NTI · 120 hours · Sep 2026','nti-penetration.pdf'],
 ['CCNA: Introduction to Networks','Cisco Networking Academy · May 2026','cisco-networks.pdf'],
 ['Getting Started with Linux Fundamentals (RH104 - RHA)','Red Hat · Attendance, 16 hours · Apr 2026','redhat-linux.pdf']
 ]},
 {title:'Leadership, participation & recognition',items:[
 ['IEEE IU × MSI — Certificate of Appreciation','IEEE IU Student Branch / FCIT','ieee-msi.pdf'],
 ['STEP 2026 — Certificate of Appreciation','IEEE IU Student Branch','ieee-tep.pdf'],
 ['Student Forum — Organizing Committee','Innovation University','student-forum.pdf'],
 ['Admissions 2025–2026','Innovation University','admissions-2025.pdf'],
 ['Admissions 2026–2027','Innovation University','admissions-2026.pdf'],
 ['AAAI — Student Projects Exhibition 2026','Faculty of Computers and Information Technology','aaai-exhibition.pdf'],
 ['ICPC Launch Day — Organizing Contribution','Faculty of Computers and Information Technology','icpc-launch.pdf'],
 ['Huawei & Enactus — Launch Events','Innovation University · two separate events','huawei-enactus.pdf'],
 ['FCIT Orientation Day — previous participation','Faculty of Computers and Information Technology','orientation.pdf'],
 ['IEEE Membership — Egypt Section','2026 · membership card held privately',null]
 ]},
 {title:'Professional development',items:[['Career Camp — Entrepreneurship','CREATIVA / ITIDA / TIEC / KAAF · 14 hours','career-camp.pdf']]}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function diagram(type){
 if(type==='deadlock')return '<div class="diagram deadlock-art"><div class="cycle" role="img" aria-label="A conceptual circular wait: P1 requests R1, R1 is allocated to P2, P2 requests R2, and R2 is allocated to P1"><span class="cycle-process">P1</span><span class="cycle-arrow">→</span><span class="cycle-resource">R1</span><span class="cycle-arrow">↑</span><span class="cycle-center">Circular<br>wait</span><span class="cycle-arrow">↓</span><span class="cycle-resource">R2</span><span class="cycle-arrow">←</span><span class="cycle-process">P2</span></div><div class="diag-caption">Resource-allocation illustration</div></div>';
 if(type==='regex')return '<div class="diagram"><div class="regex-art"><div class="pattern">(a|b)*abb</div><div class="test-list"><span>abb ✓</span><span>aabb ✓</span><span>aba ×</span></div><div class="diag-caption">Illustrative pattern matching</div></div></div>';
 if(type==='impact'){
 const names=['Rule','UI','Requirement','Test case'];
 return '<div class="diagram"><div class="graph-diagram"><svg viewBox="0 0 300 170" preserveAspectRatio="none" aria-hidden="true"><path d="M70 37 L232 37 M70 37 L132 135 M232 37 L237 135 M132 135 L237 135" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="70" cy="37" r="3" fill="currentColor"/><circle cx="232" cy="37" r="3" fill="currentColor"/></svg>'+names.map((n,i)=>'<span class="node n'+(i+1)+'">'+n+'</span>').join('')+'</div><div class="diag-caption" style="position:absolute;bottom:12px">Concept diagram</div></div>';
 }
 return '<div class="diagram"><div class="route-art"><span>Driver symptoms</span><b>→</b><span>Rules</span><b>→</b><span>Suggestions</span></div><div class="diag-caption" style="position:absolute;bottom:12px">Conceptual workflow</div></div>';
}
const projectHighlights={
 regex:'15 basic tests · 1,270 bounded checks passed',
 pump:'Cairo Water Week 2026 · Hackathon prototype',
 impact:'1 direct, 9 indirect dependents · 8 tests recommended',
 auto:'Bilingual vehicle-assistance prototype · SRS & UML',
 advisor:'FCIT project exhibition · Certificate of appreciation',
 uniguide:'Four search algorithms · Explainable route traces',
 deadlock:'Interactive resource-allocation simulation'
};
const card=(p)=>'<article class="project '+(p.image?'':'text-only')+'" data-id="'+p.id+'" data-categories="'+p.category.join(' ')+'"><button type="button" class="project-visual '+(p.visual||'')+'" data-project="'+p.id+'" aria-label="Open '+esc(p.name)+' case study">'+(p.image?'<img src="'+p.image+'" alt="'+esc(p.name)+' project preview" loading="lazy">':diagram(p.art))+'<span class="project-open" aria-hidden="true">↗</span></button><div class="project-content"><div class="project-meta"><span>'+esc(p.kind)+'</span><span>'+esc(p.date)+'</span></div><h3>'+esc(p.name)+'</h3><p class="project-desc">'+esc(p.desc)+'</p><p class="project-highlight">'+esc(projectHighlights[p.id])+'</p><div class="tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><div class="project-footer"><button type="button" class="text-button" data-project="'+p.id+'">View case study <span aria-hidden="true">↗</span></button>'+(p.repo?'<a href="'+p.repo+'" target="_blank" rel="noopener">GitHub ↗</a>':'<span class="project-evidence-label">Project documentation</span>')+'</div></div></article>';
$('#projects').innerHTML=projects.map(card).join('');
$('#cert-list').innerHTML=certGroups.map(g=>'<details '+(g.open?'open':'')+' '+(g.id?'id="'+g.id+'"':'')+'><summary>'+esc(g.title)+'</summary>'+g.items.map(v=>'<div class="cert-row"><strong>'+esc(v[0])+'</strong><small>'+esc(v[1])+'</small>'+(v[2]?'<a href="assets/certificates/'+v[2]+'" target="_blank" rel="noopener" aria-label="View certificate: '+esc(v[0])+'">View PDF</a>':'<span></span>')+'</div>').join('')+'</details>').join('');
const dialog=$('#work-dialog'),body=$('#dialog-body');
function projectFigure(v){return '<figure class="project-figure"><a href="'+esc(v[0])+'" target="_blank" rel="noopener" aria-label="Open full-size image: '+esc(v[1])+'"><img src="'+esc(v[0])+'" alt="'+esc(v[1])+'" loading="lazy"></a><figcaption>'+esc(v[1])+'</figcaption></figure>'}
function leadVisual(p){const g=projectGalleries[p.id];return g?projectFigure(g[0]):p.photo?'<img class="detail-photo" src="'+p.photo+'" alt="'+esc(p.name)+' at the exhibition">':p.image?'<img class="detail-photo" src="'+p.image+'" alt="'+esc(p.name)+' preview">':''}
function moreVisuals(p){const g=projectGalleries[p.id];return g&&g.length>1?'<section class="project-gallery" aria-label="Project screenshots and documentation"><h3>Project walkthrough</h3>'+g.slice(1).map(projectFigure).join('')+'</section>':''}
function openDialog(html){body.innerHTML=html;dialog.showModal();dialog.scrollTop=0}
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]');
 if(project){const p=projects.find(x=>x.id===project.dataset.project);openDialog('<p class="eyebrow">'+esc(p.kind)+'</p><h2 id="dialog-title">'+esc(p.name)+'</h2><p>'+esc(p.context)+'</p>'+leadVisual(p)+'<h3>Challenge</h3><p>'+esc(p.challenge)+'</p><h3>My contribution</h3><p>'+esc(p.contribution)+'</p><h3>Scope &amp; results</h3><p>'+esc(p.scope)+'</p>'+moreVisuals(p)+'<div class="tags">'+p.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+(p.repo?'<a class="button primary" href="'+p.repo+'" target="_blank" rel="noopener">View source on GitHub</a>':'')+(p.certificate?'<a class="button outline" href="'+p.certificate+'" target="_blank" rel="noopener">View certificate</a>':'')+(p.evidence?'<a class="button outline" href="'+p.evidence+'" target="_blank" rel="noopener">View participation certificate</a>':''));return}
 const creative=e.target.closest('[data-image]');if(creative){openDialog('<p class="eyebrow">'+(creative.dataset.photo?'Event documentation':'Selected creative work')+'</p><h2 id="dialog-title">'+esc(creative.dataset.caption)+'</h2><img class="img-view" src="'+creative.dataset.image+'" alt="'+esc(creative.dataset.caption)+'">');return}
 const filter=e.target.closest('[data-filter]');if(filter){document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));document.querySelectorAll('.project').forEach(c=>c.hidden=filter.dataset.filter!=='all'&&!c.dataset.categories.split(' ').includes(filter.dataset.filter));}
});
$('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const menu=$('.menu-toggle'),nav=$('#nav');
menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-20% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s))}
