(function() {
  'use strict';

  const S = {
    section:'home', missionDone:0, focusActive:false, focusSecs:0, focusMins:45, focusInt:null,
    cmdIdx:-1, cmdResults:[], inboxCount:5, currentArea:'all'
  };

  const $ = (s,p) => (p||document).querySelector(s);
  const $$ = (s,p) => [...((p||document).querySelectorAll(s))];

  // DOM refs
  const sidebar=$('#sidebar'), navItems=$$('.nav-item'), sections=$$('.section');
  const pageTitle=$('#pageTitle'), mobileMenu=$('#mobileMenu');
  const searchTrigger=$('#searchTrigger'), cmdOverlay=$('#cmdOverlay'), cmdInput=$('#cmdInput'), cmdResults=$('#cmdResults');
  const focusOverlay=$('#focusOverlay'), fTitle=$('#fTitle'), fTimer=$('#fTimer'), fPlay=$('#fPlay'), fEnd=$('#fEnd'), fX=$('#focusX');
  const ftOpts=$$('.ft-opt');
  const greeting=$('#greeting'), dateToday=$('#dateToday');
  const themeToggle=$('#themeToggle'), notifBtn=$('#notifBtn');
  const aiInput=$('#aiInput'), aiGo=$('#aiGo'), aiResponse=$('#aiResponse'), aiRBody=$('#aiRBody');
  const inboxOverlay=$('#inboxOverlay'), inboxInput=$('#inboxInput'), inboxCaptureBtn=$('#inboxCaptureBtn');
  const inboxClose=$('#inboxClose'), inboxList=$('#inboxList'), inboxCountEls=$$('.inbox-count,.inbox-badge');
  const inboxArea=$('#inboxArea'), inboxPriority=$('#inboxPriority'), inboxAmount=$('#inboxAmount');
  const capTypes=$$('.it'), inboxTrigger=$('#inboxTrigger'), sidebarInbox=$('#sidebarInbox');
  const missionItems=$$('.mi'), missionProgress=$('#missionProgress'), missionBar=$('#missionBar');
  const focusTask=$('#focusTask'), homeFocusBtn=$('#homeFocusBtn'), homeDoneBtn=$('#homeDoneBtn'), homeNextBtn=$('#homeNextBtn');
  const dailyReviewBtn=$('#dailyReviewBtn'), weeklyReviewBtn=$('#weeklyReviewBtn'), timeCmdBtn=$('#timeCmdBtn');
  const dailyOverlay=$('#dailyOverlay'), dailyClose=$('#dailyClose'), dailyCloseBtn=$('#dailyCloseBtn');
  const weeklyOverlay=$('#weeklyOverlay'), weeklyClose=$('#weeklyClose'), weeklyCloseBtn=$('#weeklyCloseBtn');
  const timeOverlay=$('#timeOverlay'), timeClose=$('#timeClose');
  const timeTabs=$$('.time-tab'), timeContents=$$('.time-content');
  const matrixToggle=$('#matrixToggle'), matrixView=$('#matrixView');
  const taskTabs=$$('.task-tab'), taskViews=$$('.task-view');
  const projectCards=$$('.project-card'), wikiTabs=$$('.wiki-tab'), wikiContents=$$('.wiki-content');
  const areaPills=$$('.pill'), ssDone=$('#ssDone');
  const addTaskBtn=$('#addTaskBtn'), addTxBtn=$('#addTxBtn');
  const dailyDate=$('#dailyDate');
  // Calendar
  const calViewTabs=$$('.cal-view-tab'), calViews=$$('.cal-view');
  const calTodayDate=$('#calTodayDate'), calTodayTime=$('#calTodayTime'), calTodayBtn=$('#calTodayBtn');
  const calSchedule=$('#calSchedule'), calFocusBlocks=$('#calFocusBlocks'), calUpcoming=$('#calUpcoming');
  const calDeadlines=$('#calDeadlines'), calReviewsDue=$('#calReviewsDue'), calPaymentsDue=$('#calPaymentsDue');
  const calWeekGrid=$('#calWeekGrid'), calWeekTasks=$('#calWeekTasks'), calWeekMilestones=$('#calWeekMilestones'), calWeekOverdue=$('#calWeekOverdue');
  const calMonthGrid=$('#calMonthGrid'), calMonthBirthdays=$('#calMonthBirthdays'), calMonthBills=$('#calMonthBills'), calMonthDeadlines=$('#calMonthDeadlines'), calMonthReviews=$('#calMonthReviews');
  const calQ2=$('#calQ2'), calQ3=$('#calQ3'), calQuarterDeadlines=$('#calQuarterDeadlines'), calQuarterFinance=$('#calQuarterFinance'), calQuarterReviews=$('#calQuarterReviews'), calQuarterSemester=$('#calQuarterSemester');
  const calYearGoals=$('#calYearGoals'), calYearBusiness=$('#calYearBusiness'), calYearSemester=$('#calYearSemester'), calYearLifeEvents=$('#calYearLifeEvents'), calYearTargets=$('#calYearTargets'), calYearReviews=$('#calYearReviews');
  const calLifeTimeline=$('#calLifeTimeline');
  const calSearchToggle=$('#calSearchToggle'), calSearch=$('#calSearch'), calSearchInput=$('#calSearchInput'), calSearchResults=$('#calSearchResults');
  const calQuickBtns=$$('.cal-quick-btn');

  // Greeting
  (function() {
    const h=new Date().getHours();
    greeting.textContent=(h<12?'Good Morning':h<17?'Good Afternoon':'Good Evening')+', Gitansh';
    dateToday.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  })();

  // Section switching
  function goSection(id) {
    S.section=id;
    sections.forEach(s=>s.classList.remove('active'));
    const t=$('#section-'+id);
    if(t) t.classList.add('active');
    navItems.forEach(n=>n.classList.remove('active'));
    const a=$(`.nav-item[data-section="${id}"]`);
    if(a) a.classList.add('active');
    const titles={home:'Home',tasks:'Tasks',whentodo:'When To Do',routines:'Routines',projects:'Projects',calendar:'Calendar',knowledge:'Knowledge',finance:'Finance',ai:'AI',whatsapp:'WhatsApp Hub',mindmaps:'Mind Maps',docbrain:'Documentation Brain'};
    pageTitle.textContent=titles[id]||'Home';
    if(window.innerWidth<=768) sidebar.classList.remove('open');
    // Scroll to top on every section change
    const ct=$('#content')||$('.content');
    if(ct) ct.scrollTo({top:0,behavior:'smooth'});
  }
  navItems.forEach(item=>{
    item.addEventListener('click',e=>{e.preventDefault();goSection(item.getAttribute('data-section'));});
  });

  // Mobile menu
  if(mobileMenu) mobileMenu.addEventListener('click',()=>sidebar.classList.toggle('open'));
  document.addEventListener('click',e=>{
    if(window.innerWidth<=768&&!sidebar.contains(e.target)&&e.target!==mobileMenu) sidebar.classList.remove('open');
  });

  // Theme
  if(themeToggle) themeToggle.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    const i=themeToggle.querySelector('i'),s=themeToggle.querySelector('span');
    if(document.body.classList.contains('dark')){i.className='fas fa-sun';s.textContent='Light';}
    else{i.className='fas fa-moon';s.textContent='Dark';}
  });

  // Notifications
  if(notifBtn) notifBtn.addEventListener('click',()=>{
    alert('\u{1F514} Notifications\n\n\u2022 Hosting provider responded — check email\n\u2022 Health score declined 6% this week\n\u2022 Weekly review due');
  });

  // ===== INBOX =====
  function openInbox() { inboxOverlay.classList.remove('hidden'); inboxInput.focus(); }
  function closeInbox() { inboxOverlay.classList.add('hidden'); }
  function updateInboxCount() {
    const entries=$$('.inbox-entry',inboxList).length;
    S.inboxCount=entries;
    inboxCountEls.forEach(el=>{el.textContent=entries;});
  }
  if(inboxTrigger) inboxTrigger.addEventListener('click',openInbox);
  if(sidebarInbox) sidebarInbox.addEventListener('click',openInbox);
  if(inboxClose) inboxClose.addEventListener('click',closeInbox);
  inboxOverlay.addEventListener('click',function(e){if(e.target===this)closeInbox();});

  // Inbox type switching
  capTypes.forEach(t=>{
    t.addEventListener('click',function(){
      capTypes.forEach(c=>c.classList.remove('active'));
      this.classList.add('active');
      inboxAmount.style.display=this.dataset.t==='expense'?'block':'none';
      inboxInput.placeholder=this.dataset.t==='task'?'Task title...':this.dataset.t==='idea'?'What\'s the idea?':this.dataset.t==='note'?'Note content...':this.dataset.t==='expense'?'Expense description...':'Decision to make...';
    });
  });

  // Capture from inbox
  if(inboxCaptureBtn) inboxCaptureBtn.addEventListener('click',()=>{
    const val=inboxInput.value.trim();
    if(!val){inboxInput.focus();return;}
    const type=document.querySelector('.it.active');
    const tLabel=type?type.dataset.t:'task';
    const area=inboxArea.value||'personal';
    const entry=document.createElement('div');
    entry.className='inbox-entry';
    const icons={task:'fa-check-circle',idea:'fa-lightbulb',note:'fa-file-lines',expense:'fa-indian-rupee-sign',decision:'fa-scale-balanced'};
    entry.innerHTML=`<span class="ie-icon ${tLabel}"><i class="fas ${icons[tLabel]||'fa-check-circle'}"></i></span>
      <span class="ie-text">${val}</span>
      <span class="area-tag ${area}">${area.charAt(0).toUpperCase()+area.slice(1)}</span>
      <button class="ie-classify" data-type="${tLabel}" data-area="${area}"><i class="fas fa-check"></i></button>`;
    inboxList.appendChild(entry);
    inboxInput.value='';updateInboxCount();
    // Auto-classify handler
    entry.querySelector('.ie-classify').addEventListener('click',function(){
      entry.style.opacity='0.5';
      this.innerHTML='<i class="fas fa-check" style="color:var(--green)"></i>';
      setTimeout(()=>{entry.remove();updateInboxCount();},600);
    });
  });
  inboxInput.addEventListener('keydown',function(e){if(e.key==='Enter')inboxCaptureBtn.click();});

  // Classify inbox items
  $$('.ie-classify').forEach(btn=>{
    btn.addEventListener('click',function(){
      const entry=this.closest('.inbox-entry');
      entry.style.opacity='0.5';
      this.innerHTML='<i class="fas fa-check" style="color:var(--green)"></i>';
      setTimeout(()=>{entry.remove();updateInboxCount();},600);
    });
  });

  // ===== MISSION =====
  function updateMission() {
    const total=missionItems.length;
    S.missionDone=missionItems.filter(m=>m.querySelector('.mc').checked).length;
    if(missionProgress) missionProgress.textContent=S.missionDone+'/'+total;
    if(missionBar) missionBar.style.width=(S.missionDone/total*100)+'%';
    if(ssDone) ssDone.textContent=S.missionDone;
    // Update focus
    const firstUnchecked=missionItems.find(m=>!m.querySelector('.mc').checked);
    if(firstUnchecked&&focusTask) focusTask.textContent=firstUnchecked.querySelector('.mt').textContent;
    // Update focus card in home
    const recs=$$('.ai-rec-item.info');
    if(recs.length>=2) recs[1].innerHTML=`<i class="fas fa-chart-line"></i> Mission: ${S.missionDone}/${total} tasks complete`;
  }
  missionItems.forEach(item=>{
    item.querySelector('.mc').addEventListener('change',updateMission);
  });
  updateMission();

  // Focus card actions
  if(homeFocusBtn) homeFocusBtn.addEventListener('click',()=>{
    S.focusTask=focusTask?focusTask.textContent:'Finish DSA Assignment';
    fTitle.textContent=S.focusTask;
    S.focusSecs=0;S.focusActive=false;
    S.focusMins=45;
    ftOpts.forEach(t=>{t.classList.toggle('active',parseInt(t.dataset.m)===45);});
    fTimer.textContent='45:00';
    fPlay.innerHTML='<i class="fas fa-play"></i> Start';fPlay.classList.remove('running');
    if(S.focusInt){clearInterval(S.focusInt);S.focusInt=null;}
    focusOverlay.classList.remove('hidden');
  });
  if(homeDoneBtn) homeDoneBtn.addEventListener('click',()=>{
    const first=missionItems.find(m=>!m.querySelector('.mc').checked);
    if(first){first.querySelector('.mc').checked=true;updateMission();}
  });
  if(homeNextBtn) homeNextBtn.addEventListener('click',()=>{
    const items=missionItems;
    const unchecked=items.filter(m=>!m.querySelector('.mc').checked);
    if(unchecked.length>1){unchecked[0].querySelector('.mc').checked=true;updateMission();}
  });

  // ===== FOCUS TIMER =====
  function updateTimer() {
    const total=S.focusMins*60-S.focusSecs;
    if(total<=0){fTimer.textContent='00:00';fPlay.innerHTML='<i class="fas fa-check"></i> Done';return;}
    const m=Math.floor(total/60),s=total%60;
    fTimer.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  }
  if(fX) fX.addEventListener('click',()=>{focusOverlay.classList.add('hidden');if(S.focusInt){clearInterval(S.focusInt);S.focusInt=null;}S.focusActive=false;});
  if(fEnd) fEnd.addEventListener('click',()=>{focusOverlay.classList.add('hidden');if(S.focusInt){clearInterval(S.focusInt);S.focusInt=null;}S.focusActive=false;});
  if(fPlay) fPlay.addEventListener('click',function(){
    if(S.focusActive){
      S.focusActive=false;clearInterval(S.focusInt);S.focusInt=null;
      this.innerHTML='<i class="fas fa-play"></i> Resume';this.classList.remove('running');
    }else{
      S.focusActive=true;this.innerHTML='<i class="fas fa-pause"></i> Pause';this.classList.add('running');
      if(!S.focusInt)S.focusInt=setInterval(()=>{
        S.focusSecs++;updateTimer();
        if(S.focusSecs>=S.focusMins*60){clearInterval(S.focusInt);S.focusInt=null;S.focusActive=false;fPlay.innerHTML='<i class="fas fa-check"></i> Done';fPlay.classList.remove('running');}
      },1000);
    }
  });
  ftOpts.forEach(opt=>{
    opt.addEventListener('click',function(){
      if(S.focusActive) return;
      ftOpts.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      S.focusMins=parseInt(this.dataset.m);S.focusSecs=0;updateTimer();
    });
  });

  // ===== COMMAND PALETTE =====
  const searchData=[
    {t:'task',ic:'task',title:'Complete IIT Assignment',sub:'Learning \u00b7 High Priority',tag:'Task'},
    {t:'task',ic:'task',title:'Call Parent Leads',sub:'Rainbowz \u00b7 High Priority',tag:'Task'},
    {t:'task',ic:'task',title:'Fix Website Hosting',sub:'Rainbowz \u00b7 Blocked',tag:'Task'},
    {t:'task',ic:'task',title:'Study DSA Trees',sub:'Learning \u00b7 This Week',tag:'Task'},
    {t:'project',ic:'project',title:'Rainbowz Expansion',sub:'68% \u00b7 Next: Call leads',tag:'Project'},
    {t:'project',ic:'project',title:'Inventory Software',sub:'35% \u00b7 Next: Purchase module',tag:'Project'},
    {t:'project',ic:'project',title:'IIT Semester 1',sub:'60% \u00b7 Next: DSA Trees',tag:'Project'},
    {t:'note',ic:'note',title:'Marketing Funnel Note',sub:'Related: Rainbowz, Decisions',tag:'Note'},
    {t:'note',ic:'note',title:'DSA Study Notes',sub:'Related: IIT Semester 1',tag:'Note'},
    {t:'finance',ic:'finance',title:'Net Worth: \u20b918,72,000',sub:'Up 5% this month',tag:'Finance'},
    {t:'finance',ic:'finance',title:'Free Cash Flow: \u20b91,07,000',sub:'After expenses',tag:'Finance'},
    {t:'task',ic:'task',title:'Daily Review',sub:'End of day reflection',tag:'Review'},
    {t:'task',ic:'task',title:'Weekly Review',sub:'Jun 5\u201311 summary',tag:'Review'},
    {t:'task',ic:'task',title:'Time Command Center',sub:'Timeline view',tag:'Time'},
    {t:'mindmap',ic:'mindmap',title:'Mind Maps',sub:'Visual knowledge organization',tag:'Mind Map'},
    {t:'mindmap',ic:'mindmap',title:'Global Knowledge Graph',sub:'Connected view of all items',tag:'Mind Map'},
    {t:'mindmap',ic:'mindmap',title:'Machine Learning Roadmap',sub:'Learning \u00b7 Complete ML path',tag:'Mind Map'},
    {t:'mindmap',ic:'mindmap',title:'Rainbowz Business Strategy',sub:'Rainbowz \u00b7 Expansion & marketing',tag:'Mind Map'},
  ];

  function openCmd(){cmdOverlay.classList.remove('hidden');cmdInput.value='';cmdInput.focus();S.cmdIdx=-1;renderCmd('');}
  function closeCmd(){cmdOverlay.classList.add('hidden');S.cmdIdx=-1;}
  function renderCmd(q){
    const query=q.toLowerCase().trim();
    let results=query?searchData.filter(d=>d.title.toLowerCase().includes(query)||d.sub.toLowerCase().includes(query)):searchData;
    S.cmdResults=results;S.cmdIdx=-1;
    if(!results.length){cmdResults.innerHTML='<div class="cmd-empty">No results found</div>';return;}
    const icons={'task':'fa-check-circle','project':'fa-square','note':'fa-file-lines','finance':'fa-indian-rupee-sign','mindmap':'fa-diagram-project'};
    cmdResults.innerHTML=results.map((r,i)=>
      `<div class="cmd-result-item" data-idx="${i}"><span class="r-icon ${r.ic}"><i class="fas ${icons[r.t]||'fa-check-circle'}"></i></span><div class="r-info"><span class="r-title">${hl(r.title,query)}</span><span class="r-sub">${hl(r.sub,query)}</span></div><span class="r-tag">${r.tag}</span></div>`
    ).join('');
  }
  function hl(t,q){if(!q)return t;const i=t.toLowerCase().indexOf(q);return i===-1?t:t.slice(0,i)+'<strong>'+t.slice(i,i+q.length)+'</strong>'+t.slice(i+q.length);}
  function selectCmd(i){const items=$$('.cmd-result-item');items.forEach(it=>it.classList.remove('selected'));if(i>=0&&i<items.length){items[i].classList.add('selected');items[i].scrollIntoView({block:'nearest'});}}

  if(searchTrigger) searchTrigger.addEventListener('click',openCmd);
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();cmdOverlay.classList.contains('hidden')?openCmd():closeCmd();}
    if(e.key==='Escape'){
      if(!cmdOverlay.classList.contains('hidden')) closeCmd();
      if(!focusOverlay.classList.contains('hidden')){focusOverlay.classList.add('hidden');if(S.focusInt){clearInterval(S.focusInt);S.focusInt=null;}S.focusActive=false;}
      if(!inboxOverlay.classList.contains('hidden')) closeInbox();
      if(!dailyOverlay.classList.contains('hidden')) dailyOverlay.classList.add('hidden');
      if(!weeklyOverlay.classList.contains('hidden')) weeklyOverlay.classList.add('hidden');
      if(!timeOverlay.classList.contains('hidden')) timeOverlay.classList.add('hidden');
    }
    // N for quick capture
    if(e.key==='n'&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT'){e.preventDefault();openInbox();}
  });
  if(cmdInput){
    cmdInput.addEventListener('input',function(){renderCmd(this.value);});
    cmdInput.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){e.preventDefault();S.cmdIdx=Math.min(S.cmdIdx+1,S.cmdResults.length-1);selectCmd(S.cmdIdx);}
      else if(e.key==='ArrowUp'){e.preventDefault();S.cmdIdx=Math.max(S.cmdIdx-1,-1);selectCmd(S.cmdIdx);}
      else if(e.key==='Enter'){
        e.preventDefault();
        const item=S.cmdIdx>=0?S.cmdResults[S.cmdIdx]:S.cmdResults.length?S.cmdResults[0]:null;
        if(item) handlePick(item);
      }
    });
  }
  cmdResults.addEventListener('click',function(e){
    const item=e.target.closest('.cmd-result-item');if(!item)return;
    const idx=parseInt(item.dataset.idx);
    if(S.cmdResults[idx]) handlePick(S.cmdResults[idx]);
  });
  cmdOverlay.addEventListener('click',function(e){if(e.target===this)closeCmd();});

  function handlePick(item){
    closeCmd();
    if(item.tag==='Review'&&item.title==='Daily Review'){dailyOverlay.classList.remove('hidden');return;}
    if(item.tag==='Review'&&item.title==='Weekly Review'){weeklyOverlay.classList.remove('hidden');return;}
    if(item.tag==='Time'){timeOverlay.classList.remove('hidden');return;}
    if (item.t === 'mindmap') { goSection('mindmaps'); return; }
    const map={task:'tasks',project:'projects',note:'knowledge',finance:'finance'};
    goSection(map[item.t]||'home');
  }

  // ===== REVIEWS =====
  if(dailyReviewBtn) dailyReviewBtn.addEventListener('click',()=>{
    if(dailyDate) dailyDate.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    dailyOverlay.classList.remove('hidden');
  });
  if(dailyClose) dailyClose.addEventListener('click',()=>dailyOverlay.classList.add('hidden'));
  if(dailyCloseBtn) dailyCloseBtn.addEventListener('click',()=>dailyOverlay.classList.add('hidden'));
  if(weeklyReviewBtn) weeklyReviewBtn.addEventListener('click',()=>weeklyOverlay.classList.remove('hidden'));
  if(weeklyClose) weeklyClose.addEventListener('click',()=>weeklyOverlay.classList.add('hidden'));
  if(weeklyCloseBtn) weeklyCloseBtn.addEventListener('click',()=>weeklyOverlay.classList.add('hidden'));

  // ===== CALENDAR EVENTS DATA =====
  const calendarEvents=[
    // Today schedule
    {id:'ce1',title:'Morning Exercise',type:'routine',category:'exercise',area:'health',time:'06:00',endTime:'07:00',recurring:'daily'},
    {id:'ce2',title:'Morning Routine',type:'routine',category:'personal',area:'personal',time:'07:00',endTime:'08:00',recurring:'daily'},
    {id:'ce3',title:'IIT Study — DSA & Algorthms',type:'class',category:'study',area:'learning',time:'08:00',endTime:'10:00'},
    {id:'ce4',title:'Deep Work: IIT Assignment',type:'task',category:'deep_work',area:'learning',time:'10:00',endTime:'12:00'},
    {id:'ce5',title:'Lunch Break',type:'routine',category:'personal',area:'personal',time:'12:00',endTime:'13:00',recurring:'daily'},
    {id:'ce6',title:'Rainbowz — Client Calls',type:'meeting',category:'business',area:'rainbowz',time:'13:00',endTime:'15:00'},
    {id:'ce7',title:'Inventory DB — Schema Work',type:'task',category:'deep_work',area:'software',time:'15:00',endTime:'17:00'},
    {id:'ce8',title:'Gym Workout',type:'routine',category:'exercise',area:'health',time:'17:00',endTime:'18:00',recurring:'daily'},
    {id:'ce9',title:'Dinner & Family Time',type:'routine',category:'personal',area:'relationships',time:'19:00',endTime:'20:00',recurring:'daily'},
    {id:'ce10',title:'Reading (Ch 5)',type:'routine',category:'reading',area:'learning',time:'20:00',endTime:'21:00',recurring:'daily'},
    {id:'ce11',title:'Daily Review & Plan Tomorrow',type:'review',category:'personal',area:'personal',time:'21:00',endTime:'21:30',recurring:'daily'},
    // Deadlines
    {id:'ce12',title:'Complete IIT Assignment',type:'deadline',category:'study',area:'learning',date:'today',deadline:true,priority:'urgent'},
    {id:'ce13',title:'Fix Website Hosting',type:'deadline',category:'business',area:'rainbowz',date:'today',deadline:true,priority:'urgent'},
    {id:'ce14',title:'Parent Follow-Up Call',type:'deadline',category:'business',area:'rainbowz',date:'tomorrow',deadline:true,priority:'warn'},
    {id:'ce15',title:'Inventory DB Schema Review',type:'deadline',category:'business',area:'software',date:'Fri',deadline:true},
    {id:'ce16',title:'Quarterly Goal Review',type:'deadline',category:'personal',area:'personal',date:'Next Week',deadline:true},
    // Week events
    {id:'ce17',title:'Design Purchase Module',type:'task',category:'deep_work',area:'software',date:'Wed'},
    {id:'ce18',title:'Draft Project Proposal',type:'task',category:'business',area:'rainbowz',date:'Thu'},
    {id:'ce19',title:'Review Monthly Expenses',type:'task',category:'finance',area:'finance',date:'Fri'},
    {id:'ce20',title:'Pay Internet Bill',type:'finance',category:'personal',area:'personal',date:'Fri'},
    // Month — bills
    {id:'ce21',title:'Rent Payment',type:'finance',category:'housing',area:'personal',date:'2025-06-15',recurring:'monthly'},
    {id:'ce22',title:'PhonePe EMI',type:'finance',category:'emi',area:'finance',date:'2025-06-18',recurring:'monthly'},
    {id:'ce23',title:'Tools Subscription Renewal',type:'finance',category:'software',area:'software',date:'2025-06-22',recurring:'monthly'},
    // Month — birthdays
    {id:'ce24',title:'Mom\'s Birthday',type:'birthday',category:'family',area:'relationships',date:'2025-06-20',recurring:'yearly'},
    {id:'ce25',title:'Sharma Sir\'s Birthday',type:'birthday',category:'mentor',area:'career',date:'2025-06-28',recurring:'yearly'},
    // Month — milestones
    {id:'ce26',title:'Complete DSA Module',type:'milestone',category:'study',area:'learning',date:'Week 1',done:true},
    {id:'ce27',title:'Client Proposals Ready',type:'milestone',category:'business',area:'rainbowz',date:'Week 2'},
    {id:'ce28',title:'Inventory DB Schema Done',type:'milestone',category:'business',area:'software',date:'Week 3'},
    {id:'ce29',title:'Health Streak Target',type:'milestone',category:'health',area:'health',date:'Week 4'},
    // Month — reviews
    {id:'ce30',title:'Monthly Review',type:'review',category:'personal',area:'personal',date:'2025-06-30',recurring:'monthly'},
    // Month — special
    {id:'ce31',title:'IIT Assignment Due',type:'exam',category:'study',area:'learning',date:'2025-06-12'},
    // Quarter
    {id:'ce32',title:'Complete GitanshOS v4',type:'goal',category:'software',area:'software',date:'Q2 2025',progress:'90%'},
    {id:'ce33',title:'10 Clients — \u20b92.5L/mo',type:'goal',category:'business',area:'rainbowz',date:'Q2 2025',progress:'68%'},
    {id:'ce34',title:'Inventory MVP Launch',type:'goal',category:'business',area:'software',date:'Q3 2025'},
    {id:'ce35',title:'15 Clients — \u20b94L/mo',type:'goal',category:'business',area:'rainbowz',date:'Q3 2025'},
    {id:'ce36',title:'Health 8+ Energy Consistent',type:'goal',category:'health',area:'health',date:'Q3 2025'},
    {id:'ce37',title:'Quarterly Review — Q2',type:'review',category:'personal',area:'personal',date:'2025-06-30'},
    {id:'ce38',title:'Quarterly Review — Q3',type:'review',category:'personal',area:'personal',date:'2025-09-30'},
    {id:'ce39',title:'Q2 Tax Planning',type:'finance',category:'finance',area:'finance',date:'Q2 2025'},
    // Year
    {id:'ce40',title:'\u20b950L Annual Revenue',type:'goal',category:'career',area:'career',date:'2025'},
    {id:'ce41',title:'Complete IIT Semester 1',type:'goal',category:'study',area:'learning',date:'2025'},
    {id:'ce42',title:'8+ Energy & 7h Sleep Consistent',type:'goal',category:'health',area:'health',date:'2025'},
    {id:'ce43',title:'\u20b920L Net Worth',type:'goal',category:'finance',area:'finance',date:'2025'},
    {id:'ce44',title:'IIT Semester 1 Exams — Dec',type:'exam',category:'study',area:'learning',date:'Dec 2025'},
    {id:'ce45',title:'Rainbowz \u2192 20 Clients',type:'milestone',category:'business',area:'rainbowz',date:'Dec 2025'},
    {id:'ce46',title:'Inventory v1.0 Launch',type:'milestone',category:'business',area:'software',date:'Mar 2026'},
    {id:'ce47',title:'Family Vacation',type:'event',category:'personal',area:'personal',date:'Oct 2025'},
    {id:'ce48',title:'Annual Review 2025',type:'review',category:'personal',area:'personal',date:'Dec 2025'},
    // Life timeline
    {id:'ce49',title:'Franchise Launch',type:'life_event',category:'business',area:'rainbowz',date:'2027'},
    {id:'ce50',title:'Graduate IIT',type:'life_event',category:'study',area:'learning',date:'2028'},
    {id:'ce51',title:'\u20b950L Annual Revenue',type:'life_event',category:'business',area:'rainbowz',date:'2028'},
    {id:'ce52',title:'Own Home Purchase',type:'life_event',category:'personal',area:'personal',date:'2029'},
    {id:'ce53',title:'Marriage',type:'life_event',category:'family',area:'relationships',date:'2030'},
    {id:'ce54',title:'\u20b920L Net Worth',type:'life_event',category:'finance',area:'finance',date:'2030'},
    {id:'ce55',title:'Franchise Chain (3+ locations)',type:'life_event',category:'business',area:'rainbowz',date:'2032'},
    {id:'ce56',title:'Financial Freedom — Passive Income > Expenses',type:'life_event',category:'finance',area:'finance',date:'2035'},
  ];

  // ===== CALENDAR RENDERING =====
  function renderToday() {
    const now=new Date();
    const hh=String(now.getHours()).padStart(2,'0');
    const mm=String(now.getMinutes()).padStart(2,'0');
    const currentTime=hh+':'+mm;
    const dateEl=$('#tcTodayDate');
    if(dateEl) dateEl.textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
    // Schedule
    const scheduleEl=$('#todaySchedule');
    if(scheduleEl) scheduleEl.innerHTML=calendarEvents.filter(e=>e.time).sort((a,b)=>a.time.localeCompare(b.time)).map(e=>{
      const p=e.time<=currentTime&&e.endTime>currentTime?'now':'';
      const d=e.time<currentTime?'done':'';
      return `<div class="tl-item ${p} ${d}"><span class="tl-time">${e.time}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    // Deadlines
    const dlEl=$('#todayDeadlines');
    if(dlEl) dlEl.innerHTML=calendarEvents.filter(e=>e.deadline).map(e=>{
      const cls=e.priority==='urgent'?'dl-item urgent':e.priority==='warn'?'dl-item warn':'dl-item';
      return `<div class="${cls}"><span class="dl-when">${e.date==='today'?'Today':e.date==='tomorrow'?'Tomorrow':e.date}</span><span class="dl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    // Meetings
    const mtEl=$('#todayMeetings');
    if(mtEl) mtEl.innerHTML=calendarEvents.filter(e=>e.type==='meeting'||e.type==='class').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.time}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Focus blocks
    const fcEl=$('#todayFocus');
    if(fcEl) fcEl.innerHTML=calendarEvents.filter(e=>e.category==='deep_work'||e.category==='study').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.time}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Routine
    const rtEl=$('#todayRoutine');
    if(rtEl) rtEl.innerHTML=calendarEvents.filter(e=>e.category==='exercise'||e.category==='reading'||e.category==='personal').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.time}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
  }

  function renderWeek() {
    const weekEl=$('#tcWeekDate');
    if(weekEl){
      const now=new Date();
      const start=new Date(now);start.setDate(now.getDate()-now.getDay()+1);
      const end=new Date(start);end.setDate(start.getDate()+6);
      weekEl.textContent=start.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' — '+end.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
    }
    // Week calendar grid
    const gridEl=$('#weekCalendar');
    if(gridEl){
      const now=new Date();
      const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      const start=new Date(now);start.setDate(now.getDate()-now.getDay()+1);
      gridEl.innerHTML=dayNames.map((n,i)=>{
        const d=new Date(start);d.setDate(start.getDate()+i);
        const isToday=d.toDateString()===now.toDateString();
        const dateStr=d.getDate();
        const dayEvents=calendarEvents.filter(e=>{
          const dayMap={'Mon':'Mon','Tue':'Tue','Wed':'Wed','Thu':'Thu','Fri':'Fri','Sat':'Sat','Sun':'Sun','today':'today','tomorrow':'Tomorrow'};
          return e.date===n||e.date===dayMap[n];
        });
        return `<div class="week-day ${isToday?'today':''}"><span class="wd-name">${n}</span><span class="wd-date">${dateStr}</span><div class="wd-tasks">${dayEvents.length?dayEvents.map(e=>`<span>${e.title}</span>`).join(''):'<span class="empty-sm">—</span>'}</div></div>`;
      }).join('');
    }
    // Week tasks
    const wtEl=$('#weekTasks');
    if(wtEl) wtEl.innerHTML=calendarEvents.filter(e=>(e.date==='Wed'||e.date==='Thu'||e.date==='Fri')&&e.type==='task').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Week projects
    const wpEl=$('#weekProjects');
    if(wpEl) wpEl.innerHTML=[
      {name:'IIT Semester 1',progress:'60%',area:'learning'},
      {name:'Rainbowz Expansion',progress:'68%',area:'rainbowz'},
      {name:'Inventory Software',progress:'35%',area:'software'},
      {name:'Health Optimization',progress:'45%',area:'health'},
    ].map(p=>`<div class="tl-item"><span class="tl-text" style="flex:1">${p.name}</span><div class="pc-bar" style="flex:1;margin:0 10px"><div class="pc-fill" style="width:${p.progress}"></div></div><span style="font-size:12px;font-weight:600;color:var(--a);min-width:35px">${p.progress}</span><span class="area-tag ${p.area}">${p.area.charAt(0).toUpperCase()+p.area.slice(1)}</span></div>`).join('');
    // Week stats
    const wsEl=$('#weekStats');
    if(wsEl) wsEl.innerHTML=[
      {label:'Study Hrs',val:'12',icon:'fa-brain'},
      {label:'Work Hrs',val:'24',icon:'fa-briefcase'},
      {label:'Exercise',val:'4',icon:'fa-dumbbell'},
    ].map(s=>`<div class="ws"><i class="fas ${s.icon}"></i><span class="ws-v">${s.val}</span><span>${s.label}</span></div>`).join('');
    // Week events
    const weEl=$('#weekEvents');
    if(weEl) weEl.innerHTML=[
      {title:'Website Hosting — Provider Follow-up',area:'rainbowz'},
      {title:'DSA Study Group Session',area:'learning'},
    ].map(e=>`<div class="tl-item"><span class="tl-dot" style="background:var(--amber)"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
    // Week review
    const wrEl=$('#weekReview');
    if(wrEl) wrEl.innerHTML='<div class="tl-item"><i class="fas fa-calendar-check" style="color:var(--a)"></i><span class="tl-text">Weekly Review — Sun, Jun 15</span><span class="area-tag personal">Personal</span></div>';
    // Update energy
    const energyEl=$('#tcTodayEnergy');
    if(energyEl) energyEl.innerHTML='Energy: 6.5/10 <span style="font-size:11px;color:var(--t3)">\u2192 Peak: 9-11AM, Dip: 2-4PM</span>';
  }

  function renderMonth() {
    // Deadlines
    const mdEl=$('#monthDeadlines');
    if(mdEl) mdEl.innerHTML=calendarEvents.filter(e=>e.date&&e.date.includes('2025-06')&&(e.type==='exam'||e.type==='milestone')).map(e=>{
      const d=e.date.split('T')[0];
      return `<div class="tl-item"><span class="tl-time">${d.slice(-5)}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    if(mdEl&&!mdEl.children.length) mdEl.innerHTML=calendarEvents.filter(e=>e.date==='Week 1'||e.date==='Week 2'||e.date==='Week 3'||e.date==='Week 4').map(e=>{
      const dotColor=e.done?'var(--green)':'var(--b)';
      return `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot" style="background:${dotColor}"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    // Milestones
    const mmEl=$('#monthMilestones');
    if(mmEl) mmEl.innerHTML=calendarEvents.filter(e=>e.type==='milestone').map(e=>{
      const dotColor=e.done?'var(--green)':'var(--b)';
      return `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot" style="background:${dotColor}"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    // Reviews
    const mrEl=$('#monthReviews');
    if(mrEl) mrEl.innerHTML=calendarEvents.filter(e=>e.type==='review'||e.type==='exam').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Bills
    const mbEl=$('#monthBills');
    if(mbEl) mbEl.innerHTML=calendarEvents.filter(e=>e.type==='finance').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date.slice(-5)}</span><span class="tl-dot" style="background:var(--red)"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Birthdays
    const mbdEl=$('#monthBirthdays');
    if(mbdEl) mbdEl.innerHTML=calendarEvents.filter(e=>e.type==='birthday').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date.slice(-5)}</span><span class="tl-dot" style="background:var(--purple)"></span><span class="tl-text"><i class="fas fa-cake-candles" style="margin-right:6px;color:var(--purple)"></i>${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Special
    const msEl=$('#monthSpecial');
    if(msEl) msEl.innerHTML=calendarEvents.filter(e=>e.date==='Week 1'||e.date==='Week 2'||e.date==='Week 3'||e.date==='Week 4'||e.type==='birthday'||e.type==='finance').slice(0,2).map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
  }

  function renderQuarter() {
    const q2El=$('#quarterQ2');
    if(q2El) q2El.innerHTML=calendarEvents.filter(e=>e.date==='Q2 2025'||e.date==='Q2 2026').map(e=>
      `<div class="tl-item"><span class="tl-text" style="flex:1">${e.title}</span>${e.progress?`<div class="pc-bar" style="width:80px;margin:0 10px"><div class="pc-fill" style="width:${e.progress}"></div></div><span style="font-size:12px;font-weight:600;color:var(--a);min-width:35px">${e.progress}</span>`:''}<span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const q3El=$('#quarterQ3');
    if(q3El) q3El.innerHTML=calendarEvents.filter(e=>e.date==='Q3 2025'||e.date==='Q3 2026').map(e=>
      `<div class="tl-item"><span class="tl-text" style="flex:1">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const qrEl=$('#quarterReviews');
    if(qrEl) qrEl.innerHTML=calendarEvents.filter(e=>e.type==='review'&&e.date.includes('2025-0')).map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date.split('T')[0]}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const qfEl=$('#quarterFinance');
    if(qfEl) qfEl.innerHTML=calendarEvents.filter(e=>e.type==='finance'&&e.date==='Q2 2025').map(e=>
      `<div class="tl-item"><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
  }

  function renderYear() {
    const ygEl=$('#yearGoals');
    if(ygEl) ygEl.innerHTML=calendarEvents.filter(e=>e.date==='2025'&&e.type==='goal').map(e=>
      `<div class="tl-item"><span class="tl-dot" style="background:var(--green)"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const ysEl=$('#yearSemester');
    if(ysEl) ysEl.innerHTML=calendarEvents.filter(e=>e.date.includes('2025')&&(e.category==='study'||e.category==='learning')).map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date.includes('Dec')?'Dec 2025':e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const ybEl=$('#yearBusiness');
    if(ybEl) ybEl.innerHTML=calendarEvents.filter(e=>e.category==='business'&&!e.date.includes('20')).slice(0,3).map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const yeEl=$('#yearEvents');
    if(yeEl) yeEl.innerHTML=calendarEvents.filter(e=>e.type==='event').map(e=>
      `<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot" style="background:var(--amber)"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    const ytEl=$('#yearTargets');
    if(ytEl) ytEl.innerHTML=[
      {title:'Rainbowz — 20 Clients',date:'Dec 2025',area:'rainbowz'},
      {title:'Inventory v1.0 Launch',date:'Mar 2026',area:'software'},
      {title:'\u20b930L Revenue Run Rate',date:'Dec 2025',area:'career'},
    ].map(e=>`<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
    const ylEl=$('#yearLife');
    if(ylEl) ylEl.innerHTML=[
      {title:'Family Vacation',date:'Oct 2025',area:'personal'},
      {title:'Annual Review 2025',date:'Dec 2025',area:'personal'},
    ].map(e=>`<div class="tl-item"><span class="tl-time">${e.date}</span><span class="tl-dot" style="background:var(--purple)"></span><span class="tl-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
  }

  function renderLifeTimeline() {
    const ltEl=$('#lifeTimeline');
    if(ltEl) ltEl.innerHTML=calendarEvents.filter(e=>e.type==='life_event').sort((a,b)=>a.date.localeCompare(b.date)).map((e,i)=>{
      const icons={business:'fa-briefcase',study:'fa-graduation-cap',personal:'fa-home',finance:'fa-indian-rupee-sign',family:'fa-heart',health:'fa-heart-pulse'};
      const icon=icons[e.category]||'fa-star';
      return `<div class="life-event"><div class="le-year">${e.date}</div><div class="le-line"><div class="le-dot" style="animation-delay:${i*0.15}s"></div></div><div class="le-card"><i class="fas ${icon}" style="color:var(--a)"></i><div><strong>${e.title}</strong><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div></div></div>`;
    }).join('');
  }

  function renderTimeCommand(tp) {
    if(tp==='today'||!tp) renderToday();
    if(tp==='week') renderWeek();
    if(tp==='month') renderMonth();
    if(tp==='quarter') renderQuarter();
    if(tp==='year') renderYear();
    if(tp==='life') renderLifeTimeline();
  }

  // ===== TIME COMMAND CENTER =====
  if(timeCmdBtn) timeCmdBtn.addEventListener('click',()=>{
    timeOverlay.classList.remove('hidden');
    renderTimeCommand('today');
  });
  if(timeClose) timeClose.addEventListener('click',()=>timeOverlay.classList.add('hidden'));
  timeOverlay.addEventListener('click',function(e){if(e.target===this)this.classList.add('hidden');});
  timeTabs.forEach(tab=>{
    tab.addEventListener('click',function(){
      timeTabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      const tp=this.dataset.tp;
      timeContents.forEach(c=>c.classList.remove('active'));
      const t=$(`.time-content[data-tp="${tp}"]`);
      if(t) t.classList.add('active');
      renderTimeCommand(tp);
    });
  });

  // ===== MATRIX =====
  if(matrixToggle) matrixToggle.addEventListener('click',function(){
    matrixView.classList.toggle('hidden');
    this.innerHTML=matrixView.classList.contains('hidden')?'<i class="fas fa-th"></i> Matrix':'<i class="fas fa-list"></i> List';
  });

  // ===== TASK TABS =====
  taskTabs.forEach(tab=>{
    tab.addEventListener('click',function(){
      taskTabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      const v=this.dataset.view;
      taskViews.forEach(tv=>tv.classList.remove('active'));
      const t=$(`.task-view[data-view="${v}"]`);
      if(t) t.classList.add('active');
    });
  });

  // ===== WHATSAPP TABS =====
  const waTabs=$$('.wa-tab'), waPanels=$$('.wa-panel');
  waTabs.forEach(tab=>{
    tab.addEventListener('click',function(){
      waTabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      const w=this.dataset.wa;
      waPanels.forEach(p=>p.classList.remove('active'));
      const t=$(`.wa-panel[data-wa="${w}"]`);
      if(t) t.classList.add('active');
    });
  });

  // Task completion
  document.addEventListener('change',function(e){
    if(e.target.classList.contains('task-check')){
      const item=e.target.closest('.task-item');if(!item)return;
      const doneList=$('#doneTaskList');
      if(e.target.checked){
        item.classList.add('completed');
        if(doneList){
          const empty=doneList.querySelector('.empty');if(empty)empty.remove();
          const clone=item.cloneNode(true);clone.querySelector('.task-check').checked=true;clone.classList.add('completed');clone.querySelector('.task-text').style.textDecoration='line-through';
          doneList.appendChild(clone);
        }
      }else{item.classList.remove('completed');}
    }
  });

  // Populate task lists
  (function(){
    const today=$('#todayTaskList'),inboxL=$('#inboxTaskList'),weekL=$('#weekTaskList'),waitL=$('#waitTaskList');
    const tasks=[
      {t:'Complete IIT Assignment',p:'High',a:'Learning',v:'today'},{t:'Call 3 Parent Leads',p:'High',a:'Rainbowz',v:'today'},
      {t:'Workout 45 Minutes',p:'Medium',a:'Health',v:'today'},{t:'Review Monthly Expenses',p:'Medium',a:'Finance',v:'today'},
      {t:'Fix Website Hosting',p:'High',a:'Rainbowz',v:'week'},{t:'Study DSA Trees',p:'High',a:'Learning',v:'week'},
      {t:'Design Purchase Module',p:'Medium',a:'Software',v:'week'},{t:'Draft Project Proposal',p:'Medium',a:'Rainbowz',v:'week'},
      {t:'Pay Internet Bill',p:'Medium',a:'Personal',v:'week'},{t:'Follow Vendor',p:'Low',a:'Software',v:'waiting'},
      {t:'Design Review Feedback',p:'Medium',a:'Rainbowz',v:'waiting'},{t:'Research CRM Tools',p:'Medium',a:'Rainbowz',v:'inbox'},
      {t:'Update LinkedIn',p:'Low',a:'Career',v:'inbox'},{t:'Read Chapter 5',p:'Low',a:'Learning',v:'inbox'},
    ];
    const label={High:'high',Medium:'medium',Low:'low'};
    const areaMap={Learning:'learning',Rainbowz:'rainbowz',Health:'health',Finance:'finance',Personal:'personal',Software:'software',Career:'career'};
    tasks.forEach(task=>{
      const el=document.createElement('label');el.className='task-item';
      el.innerHTML=`<input type="checkbox" class="task-check"><span class="check-box"></span><span class="task-text">${task.t}</span><span class="task-prio ${label[task.p]}">${task.p}</span><span class="area-tag ${areaMap[task.a]}">${task.a}</span>`;
      if(task.v==='today'&&today) today.appendChild(el.cloneNode(true));
      if(task.v==='today'&&inboxL) inboxL.appendChild(el.cloneNode(true));
      if(task.v==='week'&&weekL) weekL.appendChild(el);
      if(task.v==='waiting'&&waitL) waitL.appendChild(el);
      if(task.v==='inbox'&&inboxL) inboxL.appendChild(el);
    });
    // Fix duplicate in inbox
    if(inboxL){const items=inboxL.querySelectorAll('.task-item');if(items.length>5) items.forEach((it,i)=>{if(i>=3)it.remove();});}
  })();

  // ===== ROUTINES SYSTEM =====
  function loadRoutines() { try { return JSON.parse(localStorage.getItem('gitanshos_routines')) || []; } catch { return []; } }
  function saveRoutines(d) { localStorage.setItem('gitanshos_routines', JSON.stringify(d)); }
  let routineData = loadRoutines();
  let rtEditId = null;

  const rtDefaults = [
    {id:'r1',name:'Morning Routine',cat:'daily',area:'Health',priority:8,duration:'1h',energy:'Medium',start:'06:00',end:'07:00',freq:'daily',tags:'health,morning',desc:'Start the day with energy and clarity',deps:'',active:true,streak:12,lastDone:null,blocks:[
      {name:'Wake Up',dur:'5m',instructions:'No snooze, drink water',completed:false},
      {name:'Meditation',dur:'15m',instructions:'Mindfulness focus',completed:false},
      {name:'Exercise',dur:'30m',instructions:'Bodyweight or gym',completed:false},
      {name:'Plan Day',dur:'10m',instructions:'Review mission & priorities',completed:false}
    ]},
    {id:'r2',name:'Evening Wind-Down',cat:'daily',area:'Personal',priority:6,duration:'45m',energy:'Low',start:'21:00',end:'21:45',freq:'daily',tags:'evening,sleep',desc:'Prepare for restful sleep',deps:'',active:true,streak:8,lastDone:null,blocks:[
      {name:'Daily Review',dur:'10m',instructions:'Log wins, lessons, tomorrow focus',completed:false},
      {name:'Read',dur:'20m',instructions:'Non-fiction, avoid screens',completed:false},
      {name:'Plan Tomorrow',dur:'15m',instructions:'Set top 3 priorities',completed:false}
    ]},
    {id:'r3',name:'Weekly Review',cat:'weekly',area:'Personal',priority:9,duration:'1h',energy:'Medium',start:'18:00',end:'19:00',freq:'weekly',tags:'review,planning',desc:'Reflect and plan the week ahead',deps:'',active:true,streak:3,lastDone:null,blocks:[
      {name:'Review Wins',dur:'10m',instructions:'What went well?',completed:false},
      {name:'Review Challenges',dur:'10m',instructions:'What needs improvement?',completed:false},
      {name:'Check Metrics',dur:'15m',instructions:'Tasks, energy, money, health',completed:false},
      {name:'Plan Next Week',dur:'25m',instructions:'Set priorities and schedule',completed:false}
    ]},
    {id:'r4',name:'IIT Study Session',cat:'event',area:'Learning',priority:10,duration:'3h',energy:'High',start:'08:00',end:'11:00',freq:'weekdays',tags:'study,iit,focus',desc:'Deep work session for IIT coursework',deps:'',active:true,streak:5,lastDone:null,blocks:[
      {name:'Review Notes',dur:'20m',instructions:'Recap previous session',completed:false},
      {name:'Main Topic Study',dur:'2h',instructions:'Deep work on current topic',completed:false},
      {name:'Practice Problems',dur:'30m',instructions:'Solve 5 problems',completed:false},
      {name:'Summary & Next',dur:'10m',instructions:'Write key takeaways',completed:false}
    ]},
    {id:'r5',name:'Exam Prep Protocol',cat:'life',area:'Learning',priority:10,duration:'6h',energy:'High',start:'06:00',end:'20:00',freq:'custom',tags:'exam,study,crunch',desc:'Full exam preparation operating system',deps:'Active IIT semester',active:true,streak:0,lastDone:null,blocks:[
      {name:'Morning Review',dur:'1h',instructions:'Revise weak topics',completed:false},
      {name:'Deep Study Block 1',dur:'2h',instructions:'Core subject focus',completed:false},
      {name:'Break & Recharge',dur:'30m',instructions:'Walk, hydrate, snack',completed:false},
      {name:'Deep Study Block 2',dur:'2h',instructions:'Practice papers',completed:false},
      {name:'Evening Revision',dur:'30m',instructions:'Flashcards & summaries',completed:false}
    ]},
    {id:'r6',name:'Fitness Routine',cat:'daily',area:'Health',priority:7,duration:'45m',energy:'High',start:'17:00',end:'17:45',freq:'daily',tags:'health,gym,exercise',desc:'Daily exercise routine',deps:'',active:true,streak:10,lastDone:null,blocks:[
      {name:'Warm-up',dur:'5m',instructions:'Stretching, mobility',completed:false},
      {name:'Main Workout',dur:'35m',instructions:'Strength or cardio',completed:false},
      {name:'Cool-down',dur:'5m',instructions:'Stretching, breathing',completed:false}
    ]},
    {id:'r7',name:'Monthly Budget Review',cat:'monthly',area:'Finance',priority:8,duration:'45m',energy:'Medium',start:'10:00',end:'10:45',freq:'monthly',tags:'finance,budget',desc:'Review monthly income, expenses, and goals',deps:'Expenses tracked',active:true,streak:0,lastDone:null,blocks:[
      {name:'Review Income',dur:'10m',instructions:'Check all income sources',completed:false},
      {name:'Review Expenses',dur:'15m',instructions:'Categorize and compare',completed:false},
      {name:'Check Goals',dur:'10m',instructions:'Savings, investments progress',completed:false},
      {name:'Adjust Budget',dur:'10m',instructions:'Set next month targets',completed:false}
    ]},
    {id:'r8',name:'Client Meeting Prep',cat:'event',area:'Rainbowz',priority:9,duration:'30m',energy:'Medium',start:'',end:'',freq:'custom',tags:'rainbowz,client,meeting',desc:'Prepare before any client meeting',deps:'',active:true,streak:0,lastDone:null,blocks:[
      {name:'Review Notes',dur:'5m',instructions:'Past conversation summary',completed:false},
      {name:'Prepare Agenda',dur:'10m',instructions:'List topics to discuss',completed:false},
      {name:'Prepare Materials',dur:'10m',instructions:'Pitch deck, pricing, forms',completed:false},
      {name:'Set Intention',dur:'5m',instructions:'Desired outcome',completed:false}
    ]},
  ];

  // Init defaults only if empty
  if (!routineData.length) { routineData = JSON.parse(JSON.stringify(rtDefaults)); saveRoutines(routineData); }

  const rtTabs=$$('.rt-tab'), rtViews=$$('.rt-view');
  const rtNewBtn=$('#rtNewBtn'), rtAiBtn=$('#rtAiBtn'), rtAiPanel=$('#rtAiPanel'), rtAiBody=$('#rtAiBody'), rtAiClose=$('#rtAiClose');
  const rtGrid=$('#rtGrid'), rtTplGrid=$('#rtTplGrid'), rtDashList=$('#rtDashList'), rtDashProgress=$('#rtDashProgress'), rtDashBar=$('#rtDashBar');
  const rtStreaks=$('#rtStreaks'), rtMissed=$('#rtMissed'), rtConsistency=$('#rtConsistency'), rtAiSuggestions=$('#rtAiSuggestions');
  const rtUpcoming=$('#rtUpcoming'), rtCurrentBlock=$('#rtCurrentBlock');
  const rtTbDate=$('#rtTbDate'), rtTbGrid=$('#rtTbGrid'), rtTbPrev=$('#rtTbPrev'), rtTbNext=$('#rtTbNext'), rtTbToday=$('#rtTbToday');
  const rtACompletion=$('#rtACompletion'), rtAConsistency=$('#rtAConsistency'), rtAStreak=$('#rtAStreak'), rtAHours=$('#rtAHours'), rtAMissed=$('#rtAMissed'), rtATrend=$('#rtATrend'), rtACategory=$('#rtACategory');
  const rtEditor=$('#rtEditor'), rtEditorClose=$('#rtEditorClose'), rtEditorTitle=$('#rtEditorTitle');
  const rtEName=$('#rtEName'), rtECat=$('#rtECat'), rtEArea=$('#rtEArea'), rtEPriority=$('#rtEPriority'), rtEDuration=$('#rtEDuration'), rtEEnergy=$('#rtEEnergy');
  const rtEStart=$('#rtEStart'), rtEEnd=$('#rtEEnd'), rtEFreq=$('#rtEFreq'), rtETags=$('#rtETags'), rtEDesc=$('#rtEDesc'), rtEDeps=$('#rtEDeps');
  const rtESave=$('#rtESave'), rtECancel=$('#rtECancel'), rtEDelete=$('#rtEDelete'), rtEActive=$('#rtEActive'), rtAddBlock=$('#rtAddBlock'), rtEBList=$('#rtEBList');
  const rtEmergencyBtn=$('#rtEmergencyBtn');
  const rtLibSort=$('#rtLibSort');
  const rtLibFilters=$$('.rt-lib-filter');
  const rtAreaMap = {Personal:'personal',Health:'health',Learning:'learning',Finance:'finance',Relationships:'relationships',Rainbowz:'rainbowz',Career:'career',Software:'software'};
  let rtTbOffset = 0;

  // Tab switching
  rtTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      rtTabs.forEach(t => t.classList.remove('active')); this.classList.add('active');
      const v = this.dataset.rt;
      rtViews.forEach(c => c.classList.remove('active'));
      const t = $(`.rt-view[data-rt="${v}"]`);
      if (t) t.classList.add('active');
      if (v === 'dashboard') rtRenderDashboard();
      if (v === 'library') rtRenderLibrary();
      if (v === 'templates') rtRenderTemplates();
      if (v === 'timeblocks') rtRenderTimeBlocks();
      if (v === 'analytics') rtRenderAnalytics();
    });
  });

  // ===== DASHBOARD =====
  function rtGetTodaysRoutines() {
    const now = new Date();
    const day = now.getDay();
    const todayStr = now.toISOString().slice(0,10);
    return routineData.filter(r => {
      if (!r.active) return false;
      if (r.cat === 'daily') return r.freq === 'daily' || r.freq === 'weekdays' && day >= 1 && day <= 5 || r.freq === 'weekends' && (day === 0 || day === 6);
      if (r.cat === 'weekly' && r.freq === 'weekly') return true;
      if (r.cat === 'event' || r.cat === 'life') return false;
      return true;
    });
  }

  function rtRenderDashboard() {
    const routines = rtGetTodaysRoutines();
    const total = routines.length;
    let done = 0;
    routines.forEach(r => { r.blocks.forEach(b => { if (b.completed) done++; }); });
    const totalBlocks = routines.reduce((s, r) => s + r.blocks.length, 0);
    const pct = totalBlocks ? Math.round(done / totalBlocks * 100) : 0;
    if (rtDashProgress) rtDashProgress.textContent = pct + '%';
    if (rtDashBar) rtDashBar.style.width = pct + '%';

    // Today's routines list
    if (rtDashList) {
      if (!routines.length) { rtDashList.innerHTML = '<div style="padding:20px;text-align:center;color:var(--t3);font-size:13px">No routines scheduled today</div>'; }
      else {
        rtDashList.innerHTML = routines.map(r => {
          const rd = r.blocks.filter(b => b.completed).length;
          const rt = r.blocks.length;
          return `<div class="rt-dash-item">
            <div class="rt-di-h">
              <span class="rt-di-name">${r.name}</span>
              <span class="area-tag ${rtAreaMap[r.area]||'personal'}">${r.area}</span>
            </div>
            <div class="rt-di-progress">
              <div class="bar-track"><div class="bar-fill" style="width:${rt ? Math.round(rd/rt*100) : 0}%"></div></div>
              <span>${rd}/${rt}</span>
            </div>
            <div class="rt-di-blocks">
              ${r.blocks.map((b, bi) => `<label class="rt-di-block">
                <input type="checkbox" ${b.completed ? 'checked' : ''} data-rt="${r.id}" data-bi="${bi}">
                <span class="rt-cb rt-cb-sm"></span>
                <span style="${b.completed ? 'text-decoration:line-through;color:var(--t3)' : ''}">${b.name} (${b.dur})</span>
              </label>`).join('')}
              <div class="rt-di-time"><i class="fas fa-clock" style="font-size:10px"></i> ${r.start || '—'} – ${r.end || '—'}</div>
            </div>
          </div>`;
        }).join('');
      }
    }

    // Streaks
    if (rtStreaks) {
      const best = routineData.filter(r => r.active).sort((a, b) => b.streak - a.streak).slice(0, 4);
      rtStreaks.innerHTML = best.length ? best.map(r =>
        `<div class="rt-streak-item"><i class="fas fa-fire" style="color:var(--amber)"></i><span class="rt-streak-name">${r.name}</span><span class="rt-streak-val">${r.streak} days</span></div>`
      ).join('') : '<div style="font-size:12px;color:var(--t3);padding:8px">No streaks yet</div>';
    }

    // Missed
    if (rtMissed) {
      const now = new Date();
      const todayStr = now.toISOString().slice(0,10);
      const missed = routineData.filter(r => r.active && r.blocks.some(b => !b.completed));
      rtMissed.innerHTML = missed.length ? missed.slice(0, 5).map(r =>
        `<div class="rt-missed-item"><i class="fas fa-circle-exclamation" style="color:var(--red);font-size:10px"></i><span>${r.name}</span><span style="font-size:11px;color:var(--t3);margin-left:auto">${r.blocks.filter(b => !b.completed).length} pending</span></div>`
      ).join('') : '<div style="font-size:12px;color:var(--t3);padding:8px">All caught up!</div>';
    }

    // Consistency
    if (rtConsistency) {
      const totalRoutines = routineData.filter(r => r.active).length;
      const completedRoutines = routineData.filter(r => r.active && r.blocks.every(b => b.completed)).length;
      const score = totalRoutines ? Math.round(completedRoutines / totalRoutines * 100) : 0;
      rtConsistency.innerHTML = `<div class="rt-consistency-score"><span class="rt-cs-val">${score}%</span><span class="rt-cs-lbl">Weekly Consistency</span></div>`;
    }

    // AI suggestions
    if (rtAiSuggestions) {
      const suggestions = [];
      const lowEnergy = routineData.filter(r => r.active && r.energy === 'High' && !r.blocks.every(b => b.completed));
      if (lowEnergy.length) suggestions.push(`You have ${lowEnergy.length} high-energy routines pending. Your best window is 8-11AM.`);
      const missedAny = routineData.some(r => r.active && r.blocks.some(b => !b.completed));
      if (missedAny) suggestions.push('Try completing incomplete blocks during your next break (momentum matters).');
      const needRest = routineData.filter(r => r.energy === 'Low' && !r.blocks.every(b => b.completed));
      if (needRest.length) suggestions.push(`Save ${needRest.map(r => r.name).join(', ')} for the evening when energy dips.`);
      rtAiSuggestions.innerHTML = suggestions.length ? suggestions.map(s =>
        `<div class="rt-ai-suggestion"><i class="fas fa-lightbulb" style="color:var(--a);font-size:12px"></i><span>${s}</span></div>`
      ).join('') : '<div style="font-size:12px;color:var(--t3);padding:8px">You\'re on track! Keep it up.</div>';
    }

    // Upcoming
    if (rtUpcoming) {
      const now = new Date();
      const currentH = now.getHours() * 60 + now.getMinutes();
      const upcoming = routines.filter(r => {
        if (!r.start) return false;
        const [h, m] = r.start.split(':').map(Number);
        return (h * 60 + m) > currentH;
      }).sort((a, b) => (a.start || '99:99').localeCompare(b.start || '99:99'));
      rtUpcoming.innerHTML = upcoming.length ? upcoming.map(r =>
        `<div class="rt-upcoming-item"><i class="fas fa-clock" style="color:var(--a)"></i><span class="rt-up-name">${r.name}</span><span class="rt-up-time">${r.start || '—'}–${r.end || '—'}</span><span class="area-tag ${rtAreaMap[r.area]||'personal'}">${r.area}</span></div>`
      ).join('') : '<div style="font-size:12px;color:var(--t3);padding:12px">No upcoming blocks</div>';
    }

    // Current block
    if (rtCurrentBlock) {
      const now = new Date();
      const currentM = now.getHours() * 60 + now.getMinutes();
      const current = routines.find(r => {
        if (!r.start || !r.end) return false;
        const [sh, sm] = r.start.split(':').map(Number);
        const [eh, em] = r.end.split(':').map(Number);
        const s = sh * 60 + sm, e = eh * 60 + em;
        return currentM >= s && currentM < e;
      });
      if (current) {
        const incomplete = current.blocks.filter(b => !b.completed);
        rtCurrentBlock.innerHTML = `<div style="display:flex;align-items:center;gap:10px">
          <i class="fas fa-play" style="color:var(--green)"></i>
          <div><strong>${current.name}</strong><br><span style="font-size:12px;color:var(--t2)">${current.start}–${current.end} · ${incomplete.length} blocks remaining</span></div>
        </div>`;
      } else {
        rtCurrentBlock.innerHTML = '<span style="color:var(--t3);font-size:13px">No active block right now</span>';
      }
    }
  }

  // ===== LIBRARY =====
  let rtFilterCat = 'all';

  function rtRenderLibrary() {
    if (!rtGrid) return;
    let items = [...routineData];
    if (rtFilterCat !== 'all') items = items.filter(r => r.cat === rtFilterCat);
    const sort = rtLibSort ? rtLibSort.value : 'name';
    if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'priority') items.sort((a, b) => b.priority - a.priority);
    else if (sort === 'duration') items.sort((a, b) => (a.duration || '0').localeCompare(b.duration || '0'));
    else if (sort === 'created') items.sort((a, b) => (b.id || '').localeCompare(a.id || ''));
    if (!items.length) { rtGrid.innerHTML = '<div class="cl-empty"><i class="fas fa-book"></i><p>No routines found. Create one!</p></div>'; return; }
    rtGrid.innerHTML = items.map(r => {
      const rd = r.blocks.filter(b => b.completed).length;
      const rt = r.blocks.length;
      const catLabels = {daily:'Daily',weekly:'Weekly',monthly:'Monthly',event:'Event',life:'Protocol'};
      return `<div class="rt-card">
        <div class="rt-card-h">
          <h3>${r.name}</h3>
          <span class="rt-cat-badge ${r.cat}">${catLabels[r.cat]||r.cat}</span>
        </div>
        ${r.desc ? `<p class="rt-card-desc">${r.desc}</p>` : ''}
        <div class="rt-card-meta">
          <span><i class="fas fa-clock"></i> ${r.duration || '—'}</span>
          <span><i class="fas fa-bolt"></i> ${r.energy}</span>
          <span class="area-tag ${rtAreaMap[r.area]||'personal'}">${r.area}</span>
        </div>
        <div class="rt-card-progress">
          <div class="bar-track"><div class="bar-fill" style="width:${rt ? Math.round(rd/rt*100) : 0}%"></div></div>
          <span>${rd}/${rt}</span>
        </div>
        <div class="rt-card-blocks">
          ${r.blocks.map((b, bi) => `<label class="rt-di-block">
            <input type="checkbox" ${b.completed ? 'checked' : ''} data-rt="${r.id}" data-bi="${bi}">
            <span class="rt-cb rt-cb-sm"></span>
            <span style="${b.completed ? 'text-decoration:line-through;color:var(--t3)' : ''}">${b.name}</span>
          </label>`).join('')}
        </div>
        <div class="rt-card-actions">
          <button class="rt-ca-btn" data-rt="${r.id}" data-rta="edit"><i class="fas fa-pen"></i></button>
          <button class="rt-ca-btn" data-rt="${r.id}" data-rta="clone"><i class="fas fa-copy"></i></button>
          <button class="rt-ca-btn danger" data-rt="${r.id}" data-rta="delete"><i class="fas fa-trash"></i></button>
          <span class="rt-streak-mini"><i class="fas fa-fire" style="color:var(--amber)"></i> ${r.streak}</span>
        </div>
      </div>`;
    }).join('');
  }

  rtLibFilters.forEach(f => {
    f.addEventListener('click', function() {
      rtLibFilters.forEach(x => x.classList.remove('active')); this.classList.add('active');
      rtFilterCat = this.dataset.rf;
      rtRenderLibrary();
    });
  });
  if (rtLibSort) rtLibSort.addEventListener('change', rtRenderLibrary);

  // ===== TEMPLATES =====
  const rtTemplates = [
    {id:'t1',name:'Semester Study Routine',cat:'life',area:'Learning',priority:10,duration:'8h',energy:'High',start:'06:00',end:'22:00',freq:'weekdays',tags:'study,iit,semester',desc:'Full IIT semester study operating system',deps:'Course materials ready',blocks:[
      {name:'Morning Review',dur:'1h',instructions:'Revise previous day',completed:false},{name:'Lecture Block',dur:'3h',instructions:'Main subject deep work',completed:false},{name:'Lunch & Recharge',dur:'1h',instructions:'Rest, eat, walk',completed:false},{name:'Practice Block',dur:'2h',instructions:'Problem solving',completed:false},{name:'Revision',dur:'1h',instructions:'Summarize & flashcards',completed:false}
    ]},
    {id:'t2',name:'Exam Crunch',cat:'event',area:'Learning',priority:10,duration:'10h',energy:'High',start:'05:00',end:'22:00',freq:'custom',tags:'exam,cram',desc:'Maximum output exam preparation',deps:'',blocks:[
      {name:'Wake & Review',dur:'1h',instructions:'Quick review of weak areas',completed:false},{name:'Deep Study 1',dur:'3h',instructions:'Most important subject',completed:false},{name:'Break',dur:'30m',instructions:'Walk, hydrate',completed:false},{name:'Deep Study 2',dur:'3h',instructions:'Second subject',completed:false},{name:'Practice Test',dur:'2h',instructions:'Timed mock test',completed:false},{name:'Review & Plan',dur:'30m',instructions:'Analyze mistakes',completed:false}
    ]},
    {id:'t3',name:'Photography Practice',cat:'event',area:'Rainbowz',priority:7,duration:'2h',energy:'Medium',start:'07:00',end:'09:00',freq:'custom',tags:'photography,rainbowz',desc:'Structured photography skill building',deps:'Camera available',blocks:[
      {name:'Theory Review',dur:'20m',instructions:'Read about technique',completed:false},{name:'Practice Shoot',dur:'1h',instructions:'Apply technique',completed:false},{name:'Review Photos',dur:'30m',instructions:'Analyze & edit',completed:false},{name:'Log Learnings',dur:'10m',instructions:'Write key insights',completed:false}
    ]},
    {id:'t4',name:'Freelance Work Block',cat:'daily',area:'Rainbowz',priority:9,duration:'4h',energy:'High',start:'09:00',end:'13:00',freq:'weekdays',tags:'work,freelance,rainbowz',desc:'Deep work for client projects',deps:'',blocks:[
      {name:'Review Tasks',dur:'15m',instructions:'Check project board',completed:false},{name:'Deep Work 1',dur:'1.5h',instructions:'Most important task',completed:false},{name:'Break',dur:'15m',instructions:'Stand, stretch',completed:false},{name:'Deep Work 2',dur:'1.5h',instructions:'Second priority',completed:false},{name:'Wrap & Plan',dur:'30m',instructions:'Log progress, set tomorrow',completed:false}
    ]},
    {id:'t5',name:'Financial Discipline Protocol',cat:'life',area:'Finance',priority:9,duration:'30m',energy:'Medium',start:'20:00',end:'20:30',freq:'daily',tags:'finance,budget,savings',desc:'Daily financial tracking & optimization',deps:'',blocks:[
      {name:'Log Expenses',dur:'10m',instructions:'Record all spending',completed:false},{name:'Check Budget',dur:'10m',instructions:'Compare vs monthly budget',completed:false},{name:'Review Goals',dur:'10m',instructions:'Track savings & investment progress',completed:false}
    ]},
    {id:'t6',name:'Health Recovery Protocol',cat:'life',area:'Health',priority:8,duration:'2h',energy:'Low',start:'19:00',end:'21:00',freq:'daily',tags:'health,recovery,sleep',desc:'Recovery routine for low-energy days',deps:'',blocks:[
      {name:'Light Stretching',dur:'20m',instructions:'Gentle mobility work',completed:false},{name:'Nutritious Meal',dur:'30m',instructions:'Focus on protein & veggies',completed:false},{name:'Digital Detox',dur:'1h',instructions:'No screens, read or journal',completed:false},{name:'Prepare Sleep',dur:'10m',instructions:'Dim lights, set alarm',completed:false}
    ]},
  ];

  function rtRenderTemplates() {
    if (!rtTplGrid) return;
    rtTplGrid.innerHTML = rtTemplates.map(t => {
      const catLabels = {daily:'Daily',weekly:'Weekly',monthly:'Monthly',event:'Event',life:'Protocol'};
      return `<div class="rt-card rt-tpl-card">
        <div class="rt-card-h">
          <h3>${t.name}</h3>
          <span class="rt-cat-badge ${t.cat}">${catLabels[t.cat]||t.cat}</span>
        </div>
        <p class="rt-card-desc">${t.desc}</p>
        <div class="rt-card-meta">
          <span><i class="fas fa-clock"></i> ${t.duration}</span>
          <span><i class="fas fa-bolt"></i> ${t.energy}</span>
          <span class="area-tag ${rtAreaMap[t.area]||'personal'}">${t.area}</span>
        </div>
        <div class="rt-card-blocks" style="margin:8px 0">
          ${t.blocks.map(b => `<span class="rt-tpl-block">${b.name} (${b.dur})</span>`).join('')}
        </div>
        <button class="btn-p-sm" style="width:100%;justify-content:center" data-rt-tpl="${t.id}"><i class="fas fa-copy"></i> Clone Template</button>
      </div>`;
    }).join('');
  }

  // Clone template
  if (rtTplGrid) {
    rtTplGrid.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-rt-tpl]');
      if (!btn) return;
      const tpl = rtTemplates.find(t => t.id === btn.dataset.rtTpl);
      if (!tpl) return;
      const clone = { ...tpl, id: 'r' + Date.now(), name: tpl.name + ' (Cloned)', active: true, streak: 0, lastDone: null,
        blocks: tpl.blocks.map(b => ({ ...b, completed: false }))
      };
      routineData.push(clone);
      saveRoutines(routineData);
      rtRenderLibrary();
      // Switch to library
      const libTab = document.querySelector('.rt-tab[data-rt="library"]');
      if (libTab) libTab.click();
    });
  }

  // ===== TIME BLOCKS =====
  function rtRenderTimeBlocks() {
    if (!rtTbGrid || !rtTbDate) return;
    const now = new Date();
    const target = new Date(now);
    target.setDate(target.getDate() + rtTbOffset);
    const dateStr = target.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    rtTbDate.textContent = dateStr;
    const day = target.getDay();
    const slots = [];
    // Generate 24 hour slots
    for (let h = 0; h < 24; h++) {
      const label = `${String(h).padStart(2,'0')}:00`;
      const routinesAt = routineData.filter(r => r.active && r.start && r.end && (r.freq === 'daily' || (r.freq === 'weekdays' && day >= 1 && day <= 5) || (r.freq === 'weekends' && (day === 0 || day === 6)) || r.freq === 'weekly'));
      const matched = routinesAt.filter(r => {
        const [sh] = r.start.split(':').map(Number);
        const [eh] = r.end.split(':').map(Number);
        return h >= sh && h < eh;
      });
      slots.push({ label, routines: matched, hour: h });
    }
    rtTbGrid.innerHTML = slots.map(s => {
      const isPast = rtTbOffset === 0 && s.hour < now.getHours();
      const isNow = rtTbOffset === 0 && s.hour === now.getHours();
      return `<div class="rt-tb-slot ${isPast ? 'rt-tb-past' : ''} ${isNow ? 'rt-tb-now' : ''}">
        <span class="rt-tb-time">${s.label}</span>
        <div class="rt-tb-content">${s.routines.length ? s.routines.map(r => `<div class="rt-tb-block" style="background:var(--al);border-left:3px solid var(--a);padding:6px 10px;border-radius:var(--rs);margin:2px 0;font-size:12px">
          <strong>${r.name}</strong><br><span style="color:var(--t2);font-size:11px">${r.start}–${r.end} · ${r.area}</span>
        </div>`).join('') : isPast ? '<span style="color:var(--t3);font-size:11px">Done</span>' : '<span style="color:var(--t3);font-size:11px">Free</span>'}</div>
      </div>`;
    }).join('');
  }

  if (rtTbPrev) rtTbPrev.addEventListener('click', () => { rtTbOffset--; rtRenderTimeBlocks(); });
  if (rtTbNext) rtTbNext.addEventListener('click', () => { rtTbOffset++; rtRenderTimeBlocks(); });
  if (rtTbToday) rtTbToday.addEventListener('click', () => { rtTbOffset = 0; rtRenderTimeBlocks(); });

  // ===== ANALYTICS =====
  function rtRenderAnalytics() {
    if (!rtACompletion) return;
    const active = routineData.filter(r => r.active);
    const total = active.reduce((s, r) => s + r.blocks.length, 0);
    const done = active.reduce((s, r) => s + r.blocks.filter(b => b.completed).length, 0);
    const pct = total ? Math.round(done / total * 100) : 0;
    if (rtACompletion) rtACompletion.textContent = pct + '%';
    const consistency = active.length ? Math.round(active.filter(r => r.blocks.every(b => b.completed)).length / active.length * 100) : 0;
    if (rtAConsistency) rtAConsistency.textContent = consistency + '%';
    const bestStreak = active.length ? Math.max(...active.map(r => r.streak)) : 0;
    if (rtAStreak) rtAStreak.textContent = bestStreak + ' days';
    // Estimate hours invested
    let totalMins = 0;
    active.forEach(r => { r.blocks.forEach(b => { if (b.completed) { const m = parseInt(b.dur) || 0; totalMins += m; } }); });
    if (rtAHours) rtAHours.textContent = Math.round(totalMins / 60) + 'h';
    const missedCount = active.reduce((s, r) => s + r.blocks.filter(b => !b.completed).length, 0);
    if (rtAMissed) rtAMissed.textContent = missedCount;
    if (rtATrend) rtATrend.textContent = active.length > 0 ? `${pct}% this period` : 'Not enough data';
    // Category breakdown
    if (rtACategory) {
      const cats = {};
      active.forEach(r => { cats[r.cat] = (cats[r.cat] || 0) + 1; });
      const totalCats = Object.values(cats).reduce((a, b) => a + b, 0);
      const catLabels = {daily:'Daily',weekly:'Weekly',monthly:'Monthly',event:'Event',life:'Protocol'};
      rtACategory.innerHTML = Object.entries(cats).map(([k, v]) =>
        `<div class="rt-cat-item"><span>${catLabels[k]||k}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(v/totalCats*100)}%"></div></div><span>${v}</span></div>`
      ).join('');
    }
  }

  // ===== EDITOR =====
  function rtOpenEditor(data) {
    rtEditor.classList.remove('hidden');
    rtEBList.innerHTML = '';
    if (data) {
      rtEditId = data.id;
      rtEditorTitle.textContent = 'Edit Routine';
      rtEName.value = data.name;
      rtECat.value = data.cat;
      rtEArea.value = data.area;
      rtEPriority.value = data.priority;
      rtEDuration.value = data.duration || '';
      rtEEnergy.value = data.energy;
      rtEStart.value = data.start || '';
      rtEEnd.value = data.end || '';
      rtEFreq.value = data.freq;
      rtETags.value = data.tags || '';
      rtEDesc.value = data.desc || '';
      rtEDeps.value = data.deps || '';
      rtEActive.checked = data.active !== false;
      data.blocks.forEach((b, i) => rtAddBlockRow(b, i));
    } else {
      rtEditId = null;
      rtEditorTitle.textContent = 'New Routine';
      rtEName.value = ''; rtECat.value = 'daily'; rtEArea.value = 'Personal';
      rtEPriority.value = '5'; rtEDuration.value = ''; rtEEnergy.value = 'Medium';
      rtEStart.value = ''; rtEEnd.value = ''; rtEFreq.value = 'daily';
      rtETags.value = ''; rtEDesc.value = ''; rtEDeps.value = '';
      rtEActive.checked = true;
      rtAddBlockRow(null, 0);
    }
    rtEName.focus();
  }

  function rtAddBlockRow(data, idx) {
    if (!rtEBList) return;
    const row = document.createElement('div');
    row.className = 'rt-eb-row';
    row.innerHTML = `<input type="text" class="rt-eb-name" placeholder="Block name" value="${data ? data.name : ''}">
      <input type="text" class="rt-eb-dur" placeholder="Duration" value="${data ? data.dur : ''}" style="width:80px">
      <input type="text" class="rt-eb-inst" placeholder="Instructions" value="${data ? data.instructions : ''}" style="flex:1">
      <button class="rt-eb-del" ${idx === 0 && !data ? 'disabled style="opacity:0.3"' : ''}><i class="fas fa-xmark"></i></button>`;
    rtEBList.appendChild(row);
    row.querySelector('.rt-eb-del').addEventListener('click', function() {
      const rows = rtEBList.querySelectorAll('.rt-eb-row');
      if (rows.length <= 1) return;
      row.remove();
    });
  }

  if (rtAddBlock) rtAddBlock.addEventListener('click', () => rtAddBlockRow(null, -1));

  function rtSaveRoutine() {
    const name = rtEName.value.trim();
    if (!name) { rtEName.focus(); return; }
    const rows = rtEBList.querySelectorAll('.rt-eb-row');
    const blocks = [];
    rows.forEach(row => {
      const n = row.querySelector('.rt-eb-name').value.trim();
      const d = row.querySelector('.rt-eb-dur').value.trim();
      const inst = row.querySelector('.rt-eb-inst').value.trim();
      if (n) blocks.push({ name: n, dur: d || '15m', instructions: inst || '', completed: false });
    });
    if (!blocks.length) { alert('Add at least one activity block.'); return; }
    const obj = {
      id: rtEditId || 'r' + Date.now(),
      name, cat: rtECat.value, area: rtEArea.value, priority: +rtEPriority.value,
      duration: rtEDuration.value.trim(), energy: rtEEnergy.value,
      start: rtEStart.value, end: rtEEnd.value, freq: rtEFreq.value,
      tags: rtETags.value.trim(), desc: rtEDesc.value.trim(), deps: rtEDeps.value.trim(),
      active: rtEActive.checked, streak: rtEditId ? (routineData.find(c => c.id === rtEditId)?.streak || 0) : 0,
      lastDone: rtEditId ? (routineData.find(c => c.id === rtEditId)?.lastDone || null) : null,
      blocks
    };
    if (rtEditId) {
      const idx = routineData.findIndex(c => c.id === rtEditId);
      if (idx >= 0) routineData[idx] = obj;
    } else { routineData.push(obj); }
    rtEditor.classList.add('hidden');
    saveRoutines(routineData);
    const activeTab = document.querySelector('.rt-tab.active');
    if (activeTab) activeTab.click(); // re-render active tab
  }

  function rtDeleteRoutine(id) {
    routineData = routineData.filter(c => c.id !== id);
    saveRoutines(routineData);
    rtEditor.classList.add('hidden');
    const activeTab = document.querySelector('.rt-tab.active');
    if (activeTab) activeTab.click();
  }

  function rtCloneRoutine(id) {
    const src = routineData.find(c => c.id === id);
    if (!src) return;
    const clone = { ...src, id: 'r' + Date.now(), name: src.name + ' (Copy)', streak: 0, lastDone: null,
      blocks: src.blocks.map(b => ({ ...b, completed: false }))
    };
    routineData.push(clone);
    saveRoutines(routineData);
    rtRenderLibrary();
  }

  // Editor event listeners
  if (rtNewBtn) rtNewBtn.addEventListener('click', () => rtOpenEditor(null));
  if (rtEditorClose) rtEditorClose.addEventListener('click', () => rtEditor.classList.add('hidden'));
  if (rtECancel) rtECancel.addEventListener('click', () => rtEditor.classList.add('hidden'));
  if (rtESave) rtESave.addEventListener('click', rtSaveRoutine);
  if (rtEDelete) rtEDelete.addEventListener('click', function() {
    if (rtEditId && confirm('Delete this routine?')) rtDeleteRoutine(rtEditId);
  });

  // Delegated events for library/templates/blocks
  if (rtGrid) {
    rtGrid.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-rta]');
      if (!btn) return;
      const id = btn.dataset.rt;
      const action = btn.dataset.rta;
      if (action === 'edit') { const d = routineData.find(c => c.id === id); if (d) rtOpenEditor(d); }
      else if (action === 'clone') rtCloneRoutine(id);
      else if (action === 'delete') { if (confirm('Delete this routine?')) rtDeleteRoutine(id); }
    });
    rtGrid.addEventListener('change', function(e) {
      const cb = e.target.closest('.rt-di-block input[type="checkbox"]');
      if (!cb) return;
      const id = cb.dataset.rt;
      const bi = parseInt(cb.dataset.bi);
      const r = routineData.find(c => c.id === id);
      if (r && r.blocks[bi]) { r.blocks[bi].completed = cb.checked; saveRoutines(routineData); rtRenderLibrary(); rtRenderDashboard(); }
    });
  }

  // Dashboard block toggles
  if (rtDashList) {
    rtDashList.addEventListener('change', function(e) {
      const cb = e.target.closest('.rt-di-block input[type="checkbox"]');
      if (!cb) return;
      const id = cb.dataset.rt;
      const bi = parseInt(cb.dataset.bi);
      const r = routineData.find(c => c.id === id);
      if (r && r.blocks[bi]) { r.blocks[bi].completed = cb.checked; saveRoutines(routineData); rtRenderDashboard(); }
    });
  }

  // ===== AI COACH =====
  function rtGenerateAi() {
    if (!rtAiBody) return;
    const now = new Date();
    const todayRoutines = rtGetTodaysRoutines();
    const active = routineData.filter(r => r.active);
    const totalBlocks = active.reduce((s, r) => s + r.blocks.length, 0);
    const doneBlocks = active.reduce((s, r) => s + r.blocks.filter(b => b.completed).length, 0);
    let html = '### AI Routine Coach\n\n';
    // Energy suggestion
    html += '#### Energy-Based Scheduling\n';
    html += 'Your energy peaks 8-11AM. Schedule high-energy routines (IIT, Deep Work) here.\n';
    html += 'Afternoon dip 2-4PM is best for low-energy routines (Review, Emails).\n\n';
    // Overload detection
    const overloaded = todayRoutines.filter(r => r.energy === 'High');
    if (overloaded.length > 2) {
      html += '#### ⚠ Overload Detected\n';
      html += `You have ${overloaded.length} high-energy routines today. Consider spreading them across the week.\n\n`;
    }
    // Consistency
    const consistency = active.length ? Math.round(active.filter(r => r.blocks.every(b => b.completed)).length / active.length * 100) : 0;
    html += '#### Consistency Check\n';
    html += `Overall completion: ${totalBlocks ? Math.round(doneBlocks/totalBlocks*100) : 0}% (${consistency}% routines fully done)\n`;
    if (consistency < 50) html += 'Focus on completing one full routine per day to build momentum.\n';
    else if (consistency < 80) html += 'Good progress! Try closing the remaining blocks.\n';
    else html += 'Excellent consistency! You\'re building strong habits.\n\n';
    // Hours invested
    let mins = 0;
    active.forEach(r => { r.blocks.forEach(b => { if (b.completed) { const m = parseInt(b.dur) || 0; mins += m; } }); });
    html += `#### Time Investment\n~${Math.round(mins/60)}h invested in routines. `;
    // Gap detection
    const gaps = [];
    if (!active.some(r => r.cat === 'daily' && r.area === 'Health')) gaps.push('No daily health routine');
    if (!active.some(r => r.cat === 'weekly')) gaps.push('No weekly review routine');
    if (!active.some(r => r.cat === 'monthly')) gaps.push('No monthly routine');
    if (gaps.length) html += '\n\n#### Routine Gaps\n' + gaps.map(g => '• ' + g).join('\n');
    // Best time suggestion
    html += '\n\n#### Optimal Schedule Today\n';
    const sorted = todayRoutines.filter(r => r.start).sort((a, b) => a.start.localeCompare(b.start));
    html += sorted.length ? sorted.map(r => `• ${r.start}–${r.end}: ${r.name} (${r.energy} energy)`).join('\n') : 'No timed routines today.';
    rtAiBody.innerHTML = html.replace(/\n/g, '<br>').replace(/####/g, '<strong>').replace(/###/g, '<strong>');
  }

  if (rtAiBtn) rtAiBtn.addEventListener('click', () => {
    rtAiPanel.classList.toggle('hidden');
    if (!rtAiPanel.classList.contains('hidden')) rtGenerateAi();
  });
  if (rtAiClose) rtAiClose.addEventListener('click', () => rtAiPanel.classList.add('hidden'));

  // ===== EMERGENCY MODE =====
  if (rtEmergencyBtn) {
    rtEmergencyBtn.addEventListener('click', function() {
      const routines = rtGetTodaysRoutines();
      const highPri = routines.filter(r => r.priority >= 8).sort((a, b) => b.priority - a.priority);
      let html = '<div style="background:rgba(255,59,48,0.06);border-left:3px solid var(--red);padding:14px;border-radius:var(--rs);margin-bottom:12px">';
      html += '<strong style="color:var(--red)">⚡ Emergency Mode — Minimum Viable Day</strong><br>';
      html += '<span style="font-size:12px;color:var(--t2)">Focus on essentials only. Cut everything else.</span></div>';
      html += '<div style="display:flex;flex-direction:column;gap:8px">';
      if (highPri.length) {
        highPri.slice(0, 3).forEach(r => {
          const essential = r.blocks.slice(0, Math.ceil(r.blocks.length / 2));
          html += `<div style="padding:10px;background:var(--bg-h);border-radius:var(--rs);border-left:3px solid var(--a)">
            <strong>${r.name}</strong> (${r.duration || '30m'})<br>
            <span style="font-size:12px;color:var(--t2)">Essential: ${essential.map(b => b.name).join(' → ')}</span>
          </div>`;
        });
      } else {
        html += '<div style="color:var(--t3);font-size:13px;padding:10px">Study 2h · Exercise 20m · Review 10m</div>';
      }
      // MVP suggestion
      html += '</div><div style="margin-top:12px;padding:10px;background:var(--al);border-radius:var(--rs);font-size:12px;color:var(--t2)">';
      html += '<strong style="color:var(--a)">AI Recommendation:</strong> Focus on the top 20% of activities that deliver 80% of results. Skip the rest.</div>';
      const el = document.querySelector('#rtEmergency');
      if (el) { const old = el.querySelector('button'); if (old) old.remove(); el.innerHTML = html; }
    });
  }

  // ===== INTEGRATE WITH goSection =====
  const origRtGs = goSection;
  goSection = function(id) {
    origRtGs(id);
    if (id === 'routines') {
      rtRenderDashboard();
    }
  };

  // Initial render
  rtRenderDashboard();

  // ===== PROJECT CARDS =====
  projectCards.forEach(card=>{
    card.addEventListener('click',function(e){
      if(e.target.closest('.msi')||e.target.closest('.rel-chip')) return;
      this.classList.toggle('expanded');
    });
  });

  // ===== WIKI TABS =====
  wikiTabs.forEach(tab=>{
    tab.addEventListener('click',function(){
      wikiTabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      const w=this.dataset.w;
      wikiContents.forEach(c=>c.classList.remove('active'));
      const t=$(`.wiki-content[data-w="${w}"]`);
      if(t) t.classList.add('active');
    });
  });

  // ===== LIFE AREA PILLS =====
  areaPills.forEach(pill=>{
    pill.addEventListener('click',function(){
      areaPills.forEach(p=>p.classList.remove('active'));this.classList.add('active');
      S.currentArea=this.dataset.area;
      // Visual filter indication — highlight area-tags matching
      const tags=$$('.area-tag');
      if(S.currentArea==='all') tags.forEach(t=>t.style.opacity='1');
      else tags.forEach(t=>{t.style.opacity=t.classList.contains(S.currentArea)?'1':'0.3';});
    });
  });

  // ===== AI CHIEF OF STAFF =====
  const aiResponses={
    'analyze my system health':'\u{1F4CA} **System Health Report**\n\n\u2022 Tasks: 10 today, 4 overdue (\u26A0)\n\u2022 Projects: 4 active, 1 blocked\n\u2022 Energy: 6.5/10 (\u2193 declining)\n\u2022 Money: +1.07L free cash flow\n\u2022 Decisions: 12 tracked, 2 pending review\n\n\u{1F4A1} **Recommendation:** Focus on clearing overdue tasks. Your health score dropped 6% — prioritize sleep.',
    'what is blocked right now':'\u{1F6A7} **Blocked Items**\n\n1. Website Hosting Config \u2014 3 days (Rainbowz)\n   \u2192 Action: Call provider today\n\n2. Parent Follow-Up \u2014 2 days (Relationships)\n   \u2192 Action: Send reminder message\n\n3. Vendor Quote \u2014 5 days (Software)\n   \u2192 Action: Follow up email\n\n\u26A0 3 items blocked. Unblock hosting first \u2014 it\'s blocking the Rainbowz website milestone.',
    'show me this week summary':'\u{1F4CB} **Week Summary \u2014 Jun 5\u201311**\n\n\u2705 Tasks completed: 18/24\n\u{1F4C8} Focus hours: 12\n\u26A1 Energy avg: 6.5/10\n\u{1F4B0} Spent: \u20b91,08,000\n\n**Wins:** Completed DSA module, 4 gym sessions, 2 lead calls\n**Improvements:** Reduce food spend, start meditation, unblock hosting',
    'find patterns in my energy':'\u{1F4C8} **Energy Pattern Analysis**\n\n\u2022 **Peak:** 9\u201311 AM (8.5/10 avg) \u2192 Schedule deep work here\n\u2022 **Dip:** 2\u20134 PM (5/10 avg) \u2192 Schedule calls/email\n\u2022 **Recovery:** 5\u20137 PM (7/10 avg) \u2192 Exercise window\n\n**Insight:** You skipped meditation 4 days this week. Meditation days show 1.5x higher afternoon energy.\n\n**AI Suggestion:** Protect 9\u201311AM for your most important task. No meetings before noon.',
    'what should i prioritize':'\u{1F3AF} **Priority Recommendation**\n\nBased on urgency, impact, and your energy patterns:\n\n1\u20E3 **Fix Website Hosting** \u2014 Unblocks Rainbowz (30 min)\n2\u20E3 **Complete IIT Assignment** \u2014 Due today (2 hrs, peak energy)\n3\u20E3 **Call 3 Parent Leads** \u2014 Revenue opportunity (45 min)\n\n\u26A1 Your energy is Medium. Start with task 1 (quick win) then task 2 (deep work).',
    'review my project health':'\u{1F4CA} **Project Health Dashboard**\n\n\u2022 **IIT Semester 1** \u2014 60% \u2014 On track \u2705\n\u2022 **Rainbowz Expansion** \u2014 68% \u2014 Blocked \u26A0\n\u2022 **Inventory Software** \u2014 35% \u2014 Behind schedule \u26A0\n\u2022 **Health Optimization** \u2014 45% \u2014 Good momentum \u2705\n\n**Risk:** Rainbowz blocked for 12 days. Needs immediate attention.\n**Action:** Call hosting provider, then re-engage parent leads.',
    'check my calendar':'\u{1F4C5} **Calendar Intelligence**\n\n**Today (Your Time Operating System):**\n\u2022 11 events scheduled\n\u2022 3 focus blocks \u2014 5h deep work capacity\n\u2022 2 deadlines (IIT Assignment, Website Hosting)\n\u2022 1 meeting \u2014 Client Calls at 1PM\n\n**Weekly View:**\n\u2022 Tuesday overloaded (8 events) \u2014 consider rescheduling\n\u2022 Study gap after Wednesday \u2014 add 2 blocks Thu/Fri\n\u2022 Project deadline: Inventory DB schema (4 days)\n\u2022 Rent due Jun 15, Mom\'s birthday Jun 20\n\n**Quarter Pulse:**\n\u2022 Q2 goals: 68% Rainbowz, 60% IIT, 35% Inventory\n\u2022 Q3 targets: 15 clients, MVP launch, health optimization\n\n**Life Timeline:**\n\u2022 2026: Launch GitanshOS\n\u2022 2028: IIT Graduation\n\u2022 2035: Financial Freedom\n\n\u{1F4A1} **AI Suggestion:** Check the Calendar section (sidebar \u2192 Calendar, or press 4) for full Today/Week/Month/Quarter/Year/Timeline views.',
    'whats coming up':'\u{1F4C5} **Upcoming Events**\n\n**Today (Jun 11):**\n\u2022 6AM \u2014 Exercise\n\u2022 8AM \u2014 IIT Study\n\u2022 10AM \u2014 Deep Work\n\u2022 1PM \u2014 Client Calls\n\n**This Week:**\n\u2022 Wed: Inventory DB schema work\n\u2022 Thu: Draft Project Proposal\n\u2022 Fri: Review Expenses, Pay Internet Bill\n\u2022 Sun: Weekly Review\n\n**This Month:**\n\u2022 Jun 15: Rent Due\n\u2022 Jun 18: PhonePe EMI\n\u2022 Jun 20: Mom\'s Birthday \uD83C\uDF82\n\u2022 Jun 30: Monthly Review',
    'show overloaded days':'\u26A1 **Overloaded Days Analysis**\n\n\u2022 **Tuesday** \u2014 8 events (highest)\n  \u2192 Consider moving routine tasks to Wednesday\n\u2022 **Thursday** \u2014 6 events (above avg)\n  \u2192 Has 2 calls back-to-back, batch them\n\u2022 **Friday** \u2014 5 events + 2 deadlines\n  \u2192 Payment reminders & review stacked\n\n**Recommendation:** Move Reading block from Tue to Wed. Free up 2h on Tue for unexpected work.',
    'show study gaps':'\u{1F4DA} **Study Gap Analysis**\n\n\u2022 **Current study schedule:** 8-10AM IIT (daily)\n\u2022 **Gap:** No study blocks after Wednesday this week\n\u2022 **Risk:** DSA Trees & Algorithms need 4h+ this week\n\u2022 **Gap found:** Thu 2-4PM is free \u2014 schedule study there\n\u2022 **Gap found:** Fri 3-5PM has light tasks \u2014 swap for study\n\n**AI Action:** Added 2 study blocks: Thu 2PM, Fri 3PM.',
    'show free time':'\u{1F558} **Free Time Finder**\n\n**Today:**\n\u2022 12-1PM \u2014 Lunch (auto, but flexible)\n\u2022 6-8PM \u2014 Evening free (after gym)\n\u2022 9PM+ \u2014 Personal time\n\n**This Week:**\n\u2022 Wed: 12-1PM, 6-7PM free\n\u2022 Thu: 2-4PM free (consider study block)\n\u2022 Fri: 11AM-12PM, 3-5PM free\n\u2022 Sat: Mostly free AM\n\u2022 Sun: Free before 6PM\n\n**Total available:** ~18h this week for deep work or backlog.',
    'generate weekly schedule':'\u{1F4CB} **AI-Generated Weekly Schedule**\n\n**Monday:**\n\u2022 8-10AM: IIT Study (DSA)\n\u2022 10-12PM: Deep Work \u2014 Inventory DB\n\u2022 1-3PM: Client Calls\n\u2022 5-6PM: Gym\n\n**Tuesday:**\n\u2022 8-10AM: IIT Study\n\u2022 10-12PM: Deep Work \u2014 Purchase Module\n\u2022 2-4PM: Study Gap Fill (Algorithms)\n\u2022 5-6PM: Gym\n\n**Wednesday:**\n\u2022 8-10AM: IIT Study\n\u2022 10-12PM: Deep Work \u2014 DB Schema\n\u2022 1-3PM: Rainbowz Calls\n\u2022 5-6PM: Gym\n\n**Thursday:**\n\u2022 8-10AM: IIT Study\n\u2022 10-12PM: Draft Proposal\n\u2022 2-4PM: Study Gap Fill\n\n**Friday:**\n\u2022 8-10AM: IIT Study\n\u2022 10-11AM: Expense Review\n\u2022 3-5PM: Backlog Sprint\n\u2022 5-6PM: Gym\n\n**Saturday:** Deep work catch-up\n**Sunday:** Weekly Review & Planning',
  };
  function processAI(cmd){
    aiResponse.style.display='block';
    const key=cmd.toLowerCase().trim();
    const resp=aiResponses[key]||'\u{1F916} **AI Chief of Staff**\n\nI received: "'+cmd+'"\n\nIn production I would analyze your system data and provide actionable intelligence. Try one of the suggested commands below.';
    aiRBody.innerHTML=resp.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\u2022/g,'&bull;');
  }
  function submitAI(){const v=aiInput.value.trim();if(!v)return;processAI(v);aiInput.value='';}
  if(aiGo) aiGo.addEventListener('click',submitAI);
  if(aiInput) aiInput.addEventListener('keydown',function(e){if(e.key==='Enter')submitAI();});
  $$('.ai-chip').forEach(chip=>{chip.addEventListener('click',function(){aiInput.value=this.dataset.cmd;submitAI();});});

  // ===== BUTTONS =====
  if(addTaskBtn) addTaskBtn.addEventListener('click',()=>openInbox());
  if(addTxBtn) addTxBtn.addEventListener('click',()=>{
    alert('\u{1F4B0} New Transaction\n\n[DEMO] Form would open with: amount, category (by life area), account (Cash/Bank/UPI/Wallet), date, notes.');
  });

  // ===== TRANSFER BUTTONS =====
  $$('.acct-transfer').forEach(btn=>{
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      const from=this.dataset.from;
      alert('\u{1F501} Transfer from '+from+'\n\n[DEMO] Transfer form: To account, amount, date, notes.');
    });
  });

  // ===== SYSTEM STATE UPDATE =====
  (function initSystemState(){
    const items=$$('.ss-item');
    if(items.length>=3) items[2].querySelector('strong').textContent='4';
    if(items.length>=4) items[3].querySelector('strong').textContent='3';
  })();

  // ===== KEYBOARD SHORTCUTS =====
  document.addEventListener('keydown',function(e){
    if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.tagName==='SELECT') return;
    if(!cmdOverlay.classList.contains('hidden')||!focusOverlay.classList.contains('hidden')||!inboxOverlay.classList.contains('hidden')||!dailyOverlay.classList.contains('hidden')||!weeklyOverlay.classList.contains('hidden')||!timeOverlay.classList.contains('hidden')) return;
    const secMap={'1':'home','2':'tasks','3':'whentodo','4':'routines','5':'projects','6':'calendar','7':'knowledge','8':'finance','9':'ai','0':'docbrain'};
    if((e.key>='0'&&e.key<='9')&&!e.ctrlKey&&!e.metaKey) goSection(secMap[e.key]);
  });

  // ===== CALENDAR SECTION =====
  function calRenderToday() {
    if(calTodayDate){
      const now=new Date();
      calTodayDate.textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
    }
    // Energy badge
    const eBadge=$('#calEnergyBadge');
    if(eBadge) eBadge.textContent='Energy: 6.5/10 \u2022 Peak: 9-11AM';
    const fBadge=$('#calFocusBadge');
    const fb=calendarEvents.find(e=>e.category==='deep_work');
    if(fBadge&&fb) fBadge.textContent='Focus: '+fb.time+'-'+fb.endTime+' '+fb.title;
    // Clock update
    function updClock(){
      if(calTodayTime){
        const n=new Date();
        calTodayTime.textContent=n.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
      }
    }
    updClock(); setInterval(updClock,10000);
    // Schedule
    if(calSchedule) calSchedule.innerHTML=calendarEvents.filter(e=>e.time).sort((a,b)=>a.time.localeCompare(b.time)).map(e=>{
      const now=new Date(); const hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
      const p=e.time<=hh&&e.endTime>hh?'cal-event-now':'';
      const d=e.time<hh?'cal-event-done':'';
      const icons={routine:'fa-clock',class:'fa-graduation-cap',task:'fa-check-circle',meeting:'fa-users',review:'fa-calendar-check',deadline:'fa-exclamation-circle',finance:'fa-indian-rupee-sign',birthday:'fa-cake-candles',milestone:'fa-flag',goal:'fa-bullseye',exam:'fa-pen',event:'fa-star',life_event:'fa-globe'};
      return `<div class="cal-schedule-item ${p} ${d}"><span class="cal-sch-time">${e.time}</span><span class="cal-sch-dot"></span><span class="cal-sch-title">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`;
    }).join('');
    // Focus blocks
    if(calFocusBlocks) calFocusBlocks.innerHTML=calendarEvents.filter(e=>e.category==='deep_work'||e.category==='study').map(e=>
      `<div class="cal-schedule-item"><span class="cal-sch-time">${e.time}</span><span class="cal-sch-dot" style="background:var(--a)"></span><span class="cal-sch-title">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Upcoming events
    if(calUpcoming) calUpcoming.innerHTML=calendarEvents.filter(e=>(e.date==='tomorrow'||e.date==='Fri'||e.date==='Next Week')||(e.type==='meeting'&&e.time)).slice(0,6).map(e=>
      `<div class="cal-upcoming-item"><i class="fas fa-clock" style="color:var(--t3)"></i><span>${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Deadlines
    if(calDeadlines) calDeadlines.innerHTML=calendarEvents.filter(e=>e.deadline).map(e=>{
      const cls=e.priority==='urgent'?'cal-dl-urgent':e.priority==='warn'?'cal-dl-warn':'';
      return `<div class="cal-dl-item ${cls}"><span class="cal-dl-when">${e.date==='today'?'Today':e.date==='tomorrow'?'Tomorrow':e.date}</span><span class="cal-dl-text">${e.title}</span></div>`;
    }).join('');
    // Reviews due
    if(calReviewsDue) calReviewsDue.innerHTML=[
      {title:'Daily Review',when:'Tonight 9PM',area:'personal'},
      {title:'Weekly Review',when:'Sunday',area:'personal'},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
    // Payments due
    if(calPaymentsDue) calPaymentsDue.innerHTML=calendarEvents.filter(e=>e.type==='finance'&&e.date&&e.date.includes('2025-06')).map(e=>{
      const d=e.date.split('T')[0];
      return `<div class="cal-list-item"><span class="cal-li-text">${e.title}</span><span class="cal-li-date">${d.slice(-5)}</span></div>`;
    }).join('');
  }

  function calRenderWeek() {
    const now=new Date();
    const start=new Date(now);start.setDate(now.getDate()-now.getDay()+1);
    const end=new Date(start);end.setDate(start.getDate()+6);
    const hdr=document.getElementById('calWeekHeader');
    if(hdr) hdr.textContent=start.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' — '+end.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
    // Week grid
    if(calWeekGrid){
      const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      calWeekGrid.innerHTML=dayNames.map((n,i)=>{
        const d=new Date(start);d.setDate(start.getDate()+i);
        const isToday=d.toDateString()===now.toDateString();
        const dayEvents=calendarEvents.filter(e=>{
          const dayMap={'Mon':'Mon','Tue':'Tue','Wed':'Wed','Thu':'Thu','Fri':'Fri','Sat':'Sat','Sun':'Sun'};
          return e.date===n||e.date===dayMap[n]||(e.date==='today'&&i===now.getDay()-1)||(e.date==='tomorrow'&&i===now.getDay());
        });
        return `<div class="cal-wday ${isToday?'cal-wday-today':''}"><span class="cal-wday-name">${n}</span><span class="cal-wday-num">${d.getDate()}</span><div class="cal-wday-events">${dayEvents.length?dayEvents.slice(0,3).map(e=>`<span class="cal-wday-event ${e.type}">${e.title}</span>`).join(''):'<span class="cal-wday-empty">—</span>'}</div></div>`;
      }).join('');
    }
    // Week tasks
    if(calWeekTasks) calWeekTasks.innerHTML=calendarEvents.filter(e=>(e.date==='Wed'||e.date==='Thu'||e.date==='Fri')&&e.type==='task').map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Week milestones
    if(calWeekMilestones) calWeekMilestones.innerHTML=calendarEvents.filter(e=>e.type==='milestone'&&(e.date==='Week 1'||e.date==='Week 2'||e.date==='Week 3'||e.date==='Week 4')).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    // Week overdue
    if(calWeekOverdue) calWeekOverdue.innerHTML=calendarEvents.filter(e=>e.deadline&&e.priority==='urgent').map(e=>
      `<div class="cal-list-item urgent"><i class="fas fa-exclamation-circle" style="color:var(--red)"></i><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
  }

  function calRenderMonth() {
    const now=new Date();
    const hdr=document.getElementById('calMonthHeader');
    if(hdr) hdr.textContent=now.toLocaleDateString('en-US',{month:'long',year:'numeric'});
    // Month grid
    if(calMonthGrid){
      const first=new Date(now.getFullYear(),now.getMonth(),1);
      const last=new Date(now.getFullYear(),now.getMonth()+1,0);
      const startDay=first.getDay(); // 0=Sun
      let html='<div class="cal-mgrid-headers">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<span>${d}</span>`).join('')+'</div><div class="cal-mgrid-body">';
      for(let i=0;i<startDay;i++) html+='<div class="cal-mday cal-mday-other"></div>';
      for(let d=1;d<=last.getDate();d++){
        const dateStr=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
        const dayEvents=calendarEvents.filter(e=>e.date===dateStr||(e.recurring==='monthly'&&e.date&&parseInt(e.date.slice(-2))===d));
        const isToday=d===now.getDate();
        html+=`<div class="cal-mday ${isToday?'cal-mday-today':''}"><span class="cal-mday-num">${d}</span>${dayEvents.length?`<div class="cal-mday-events">${dayEvents.slice(0,2).map(e=>`<span class="cal-mday-event ${e.type}">${e.title}</span>`).join('')}${dayEvents.length>2?`<span class="cal-mday-more">+${dayEvents.length-2}</span>`:''}</div>`:''}</div>`;
      }
      html+='</div>';
      calMonthGrid.innerHTML=html;
    }
    // Month events lists
    if(calMonthBirthdays) calMonthBirthdays.innerHTML=calendarEvents.filter(e=>e.type==='birthday').map(e=>{
      const d=e.date.slice(-5);
      return `<div class="cal-list-item"><span class="cal-li-date">${d}</span><i class="fas fa-cake-candles" style="color:var(--purple);font-size:12px"></i><span class="cal-li-text">${e.title}</span></div>`;
    }).join('');
    if(calMonthBills) calMonthBills.innerHTML=calendarEvents.filter(e=>e.type==='finance').slice(0,4).map(e=>{
      const d=e.date.slice(-5);
      return `<div class="cal-list-item"><span class="cal-li-date">${d}</span><span class="cal-li-text">${e.title}</span></div>`;
    }).join('');
    if(calMonthDeadlines) calMonthDeadlines.innerHTML=calendarEvents.filter(e=>e.type==='exam'||e.type==='milestone').slice(0,4).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    if(calMonthReviews) calMonthReviews.innerHTML=calendarEvents.filter(e=>e.type==='review'||e.type==='exam').slice(0,4).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`
    ).join('');
  }

  function calRenderQuarter() {
    const hdr=document.getElementById('calQuarterHeader');
    if(hdr) hdr.textContent='Q2 — Q3 '+new Date().getFullYear();
    const renderQs=(el,dateFilter)=>{
      if(!el) return;
      el.innerHTML=calendarEvents.filter(e=>e.date===dateFilter).map(e=>
        `<div class="cal-list-item"><span class="cal-li-text">${e.title}</span>${e.progress?`<span class="cal-li-progress">${e.progress}</span>`:''}<span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
      ).join('');
    };
    renderQs(calQ2,'Q2 2025');
    renderQs(calQ3,'Q3 2025');
    if(calQuarterDeadlines) calQuarterDeadlines.innerHTML=[
      {title:'GitanshOS v4 Complete',area:'software'},{title:'Inventory MVP Launch',area:'software'},
      {title:'15 Clients Target',area:'rainbowz'},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
    if(calQuarterFinance) calQuarterFinance.innerHTML=calendarEvents.filter(e=>e.type==='finance'&&e.date==='Q2 2025').map(e=>
      `<div class="cal-list-item"><span class="cal-li-text">${e.title}</span></div>`
    ).join('');
    if(calQuarterReviews) calQuarterReviews.innerHTML=[
      {title:'Q2 Review',date:'Jun 30',area:'personal'},{title:'Q3 Review',date:'Sep 30',area:'personal'},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`).join('');
    if(calQuarterSemester) calQuarterSemester.innerHTML=[
      {title:'IIT Semester 1 — In Progress',area:'learning'},{title:'Algorithms Module',area:'learning'},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
  }

  function calRenderThird() {
    const now=new Date(), yr=now.getFullYear();
    const month=now.getMonth(); // 0-indexed
    const thirdIdx=month<4?0:month<8?1:2;
    const thirds=[
      {label:'T1 · Jan–Apr',months:['jan','feb','mar','apr']},
      {label:'T2 · May–Aug',months:['may','jun','jul','aug']},
      {label:'T3 · Sep–Dec',months:['sep','oct','nov','dec']},
    ];
    const hdr=document.getElementById('calThirdHeader');
    if(hdr) hdr.textContent=yr+' — Year in Thirds  •  '+thirds[thirdIdx].label+' (current)';
    const filterByMonths=(el,monthNames)=>{
      if(!el) return;
      el.innerHTML=calendarEvents.filter(e=>{
        const m=e.date?.toLowerCase().slice(0,3);
        return m&&monthNames.includes(m);
      }).map(e=>
        `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span>${e.progress?`<span class="cal-li-progress">${e.progress}</span>`:''}<span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
      ).join('');
    };
    filterByMonths(calT1,['jan','feb','mar','apr']);
    filterByMonths(calT2,['may','jun','jul','aug']);
    filterByMonths(calT3,['sep','oct','nov','dec']);
    if(calThirdGoals) calThirdGoals.innerHTML=calendarEvents.filter(e=>e.type==='goal'&&e.date.includes(''+yr)).map(e=>
      `<div class="cal-list-item"><i class="fas fa-bullseye" style="color:var(--a);font-size:12px"></i><span class="cal-li-text">${e.title}</span><span class="cal-li-progress">${e.progress||''}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    if(calThirdDeadlines) calThirdDeadlines.innerHTML=calendarEvents.filter(e=>e.type==='deadline'&&e.date.includes(''+yr)).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    if(calThirdProgress){
      const dayOfYear=Math.floor((now-new Date(yr,0,0))/(864e5));
      const totalDays=((yr%4===0&&(yr%100!==0||yr%400===0))?366:365);
      const thirdDays=totalDays/3;
      const pct=Math.round((dayOfYear/totalDays)*100);
      const curThirdPct=Math.round(((dayOfYear-thirdDays*thirdIdx)/thirdDays)*100);
      calThirdProgress.innerHTML=[
        `<div style="margin-bottom:12px"><strong>Year Progress</strong><div style="height:8px;background:var(--bg-h);border-radius:4px;margin:6px 0;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--a);border-radius:4px;transition:width .5s"></div></div><span style="font-size:12px;color:var(--t2)">Day ${dayOfYear} of ${totalDays} · ${pct}% complete</span></div>`,
        `<div><strong>${thirds[thirdIdx].label} Progress</strong><div style="height:8px;background:var(--bg-h);border-radius:4px;margin:6px 0;overflow:hidden"><div style="height:100%;width:${Math.min(100,curThirdPct)}%;background:var(--amber);border-radius:4px;transition:width .5s"></div></div><span style="font-size:12px;color:var(--t2)">${Math.min(100,curThirdPct)}% through this trimester</span></div>`,
      ].join('');
    }
  }

  function calRenderYear() {
    const yr=new Date().getFullYear();
    const hdr=document.getElementById('calYearHeader');
    if(hdr) hdr.textContent=yr+' — Major Goals & Milestones';
    if(calYearGoals) calYearGoals.innerHTML=calendarEvents.filter(e=>e.date===''+yr&&e.type==='goal').map(e=>
      `<div class="cal-list-item"><i class="fas fa-bullseye" style="color:var(--a);font-size:12px"></i><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`
    ).join('');
    if(calYearBusiness) calYearBusiness.innerHTML=calendarEvents.filter(e=>e.category==='business'&&e.date.includes(yr+'')).slice(0,4).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`
    ).join('');
    if(calYearSemester) calYearSemester.innerHTML=calendarEvents.filter(e=>e.date.includes('Dec')||(e.category==='study'&&e.date.includes(yr+''))).slice(0,4).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`
    ).join('');
    if(calYearLifeEvents) calYearLifeEvents.innerHTML=calendarEvents.filter(e=>e.type==='life_event'&&e.date>=yr+''&&e.date<=(yr+5)).slice(0,4).map(e=>
      `<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`
    ).join('');
    if(calYearTargets) calYearTargets.innerHTML=[
      {title:'₹50L Revenue Run Rate',date:'Dec '+yr,area:'career'},
      {title:'₹20L Net Worth',date:'Dec '+yr,area:'finance'},
      {title:'20 Rainbowz Clients',date:'Dec '+yr,area:'rainbowz'},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div>`).join('');
    if(calYearReviews) calYearReviews.innerHTML=[
      {title:'Annual Review '+yr,date:'Dec '+yr},
    ].map(e=>`<div class="cal-list-item"><span class="cal-li-date">${e.date}</span><span class="cal-li-text">${e.title}</span></div>`).join('');
  }

  function calRenderTimeline() {
    const hdr=document.getElementById('calTLHeader');
    if(hdr) hdr.textContent='Life Timeline — '+new Date().getFullYear()+' & Beyond';
    if(calLifeTimeline) calLifeTimeline.innerHTML=calendarEvents.filter(e=>e.type==='life_event').sort((a,b)=>a.date.localeCompare(b.date)).map((e,i)=>{
      const icons={business:'fa-briefcase',study:'fa-graduation-cap',personal:'fa-home',finance:'fa-indian-rupee-sign',family:'fa-heart',health:'fa-heart-pulse',career:'fa-rocket'};
      const icon=icons[e.category]||'fa-star';
      return `<div class="cal-life-event"><div class="cal-le-year">${e.date}</div><div class="cal-le-line"><div class="cal-le-dot" style="animation-delay:${i*0.15}s"></div></div><div class="cal-le-card"><i class="fas ${icon}" style="color:var(--a)"></i><div><strong>${e.title}</strong><span class="area-tag ${e.area}">${e.area.charAt(0).toUpperCase()+e.area.slice(1)}</span></div></div></div>`;
    }).join('');
  }

  function calRenderView(view){
    if(view==='today'||!view) calRenderToday();
    if(view==='week') calRenderWeek();
    if(view==='month') calRenderMonth();
    if(view==='quarter') calRenderQuarter();
    if(view==='third') calRenderThird();
    if(view==='year') calRenderYear();
    if(view==='timeline') calRenderTimeline();
  }

  // View tab switching
  calViewTabs.forEach(tab=>{
    tab.addEventListener('click',function(){
      calViewTabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');
      const v=this.dataset.view;
      calViews.forEach(c=>c.classList.remove('active'));
      const tview=document.querySelector(`.cal-view[data-view="${v}"]`);
      if(tview) tview.classList.add('active');
      calRenderView(v);
    });
  });

  // Today button
  if(calTodayBtn) calTodayBtn.addEventListener('click',()=>{
    calViewTabs.forEach(t=>t.classList.remove('active'));
    const tb=document.querySelector('.cal-view-tab[data-view="today"]');
    if(tb) tb.classList.add('active');
    calViews.forEach(c=>c.classList.remove('active'));
    const tv=document.querySelector('.cal-view[data-view="today"]');
    if(tv) tv.classList.add('active');
    calRenderView('today');
  });

  // Calendar search
  if(calSearchToggle) calSearchToggle.addEventListener('click',()=>{
    calSearch.classList.toggle('hidden');
    if(!calSearch.classList.contains('hidden')) calSearchInput.focus();
  });
  if(calSearchInput) calSearchInput.addEventListener('input',function(){
    const q=this.value.toLowerCase().trim();
    if(!q){calSearchResults.innerHTML='';return;}
    const results=calendarEvents.filter(e=>e.title.toLowerCase().includes(q)||(e.area&&e.area.includes(q))||(e.category&&e.category.includes(q)));
    calSearchResults.innerHTML=results.length?results.slice(0,8).map(r=>
      `<div class="cal-sr-item"><span class="cal-sr-title">${r.title}</span><span class="area-tag ${r.area}">${r.area.charAt(0).toUpperCase()+r.area.slice(1)}</span></div>`
    ).join(''):'<div class="cal-sr-empty">No results</div>';
  });

  // Quick action buttons
  calQuickBtns.forEach(btn=>{
    btn.addEventListener('click',function(){
      const action=this.dataset.action;
      if(action==='event') openInbox();
      else if(action==='task') openInbox();
      else if(action==='reminder') openInbox();
    });
  });

  // Init calendar if loaded on calendar
  if(document.querySelector('#section-calendar.active')) calRenderView('today');

  // ===== SMART DASHBOARD FROM CALENDAR =====
  function updateSmartDashboard(){
    const now=new Date(); const hh=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    // Next event
    const nextEvent=calendarEvents.filter(e=>e.time&&e.time>=hh).sort((a,b)=>a.time.localeCompare(b.time))[0];
    const sdNext=$('#sdNextEvent .sd-val');
    if(sdNext&&nextEvent) sdNext.textContent=nextEvent.title+' — '+nextEvent.time;
    // Focus block
    const focusBlock=calendarEvents.find(e=>e.category==='deep_work'||e.category==='study');
    const sdFocus=$('#sdFocusBlock .sd-val');
    if(sdFocus&&focusBlock) sdFocus.textContent=focusBlock.time+'-'+focusBlock.endTime+' '+focusBlock.title;
    // Deadline
    const deadline=calendarEvents.find(e=>e.deadline&&e.priority==='urgent');
    const sdDl=$('#sdDeadline .sd-val');
    if(sdDl&&deadline) sdDl.textContent=deadline.title+' ('+deadline.date+')';
    // Birthday
    const bday=calendarEvents.find(e=>e.type==='birthday');
    const sdBd=$('#sdBirthday .sd-val');
    if(sdBd&&bday) sdBd.textContent=bday.title+' — '+bday.date.slice(-5);
    // Review
    const review=calendarEvents.find(e=>e.type==='review');
    const sdRv=$('#sdReview .sd-val');
    if(sdRv&&review) sdRv.textContent=(review.title)+' — '+review.date;
    // Payment
    const payment=calendarEvents.find(e=>e.type==='finance'&&e.date&&e.date.includes('2025-06'));
    const sdPay=$('#sdPayment .sd-val');
    if(sdPay&&payment) sdPay.textContent=payment.title+' — '+payment.date.slice(-5);
  }
  updateSmartDashboard();

  // ===== WHEN TO DO SYSTEM =====
  const wtdDefaults=[
    {id:'w1',name:'Buy Laptop',area:'Software',project:'',importance:7,urgency:6,cost:80000,time:'1 day',energy:'Low',deps:'None',earliest:'',ideal:'2025-09-01',deadline:'2025-12-31',status:'notyet',reason:'Need sufficient savings first',triggerType:'Money Based',triggerVal:'Savings \u2265 \u20b91,00,000',triggerCur:'Current savings: \u20b962,000'},
    {id:'w2',name:'Build Personal Workspace',area:'Personal',project:'',importance:6,urgency:4,cost:50000,time:'1 week',energy:'Medium',deps:'Emergency fund in place',earliest:'',ideal:'2026-01-01',deadline:'',status:'notyet',reason:'Financial foundation not completed',triggerType:'Money Based',triggerVal:'Emergency Fund \u2265 \u20b91,50,000',triggerCur:'Current fund: \u20b985,000'},
    {id:'w3',name:'Learn Advanced Photography',area:'Learning',project:'Rainbowz Expansion',importance:5,urgency:7,cost:15000,time:'2 months',energy:'Medium',deps:'Semester complete',earliest:'2025-07-01',ideal:'2025-07-15',deadline:'2025-08-30',status:'ready',reason:'',triggerType:'Time Based',triggerVal:'Semester Complete',triggerCur:'Semester ends Jun 30'},
  ];
  let wtdData=JSON.parse(JSON.stringify(wtdDefaults));
  let wtdEditId=null;
  let wtdFilter='all';
  const wtdAreaTagMap={Personal:'personal',Health:'health',Learning:'learning',Finance:'finance',Relationships:'relationships',Rainbowz:'rainbowz',Career:'career',Software:'software'};

  const wtdAddBtn=$('#wtdAddBtn'),wtdForm=$('#wtdForm'),wtdFClose=$('#wtdFClose');
  const wtdName=$('#wtdName'),wtdArea=$('#wtdArea'),wtdProject=$('#wtdProject');
  const wtdImportance=$('#wtdImportance'),wtdUrgency=$('#wtdUrgency'),wtdCost=$('#wtdCost'),wtdTime=$('#wtdTime'),wtdEnergy=$('#wtdEnergy');
  const wtdDeps=$('#wtdDeps'),wtdEarliest=$('#wtdEarliest'),wtdIdeal=$('#wtdIdeal'),wtdDeadline=$('#wtdDeadline');
  const wtdStatus=$('#wtdStatus'),wtdReason=$('#wtdReason');
  const wtdTriggerType=$('#wtdTriggerType'),wtdTriggerVal=$('#wtdTriggerVal'),wtdTriggerCur=$('#wtdTriggerCur');
  const wtdSaveBtn=$('#wtdSaveBtn'),wtdCancelBtn=$('#wtdCancelBtn'),wtdFormTitle=$('#wtdFormTitle');
  const wtdList=$('#wtdList'),wtdSort=$('#wtdSort');
  const wtdAiBtn=$('#wtdAiBtn'),wtdAiPanel=$('#wtdAiPanel'),wtdAiBody=$('#wtdAiBody'),wtdAiClose=$('#wtdAiClose');
  const wtdFilters=$$('.wtd-filter');

  function wtdRender(){
    let items=[...wtdData];
    // Filter
    if(wtdFilter!=='all'){
      const fm={'notyet':'notyet','ready':'ready','scheduled':'scheduled','progress':'progress','done':'completed','cancelled':'cancelled'};
      items=items.filter(i=>i.status===fm[wtdFilter]);
    }
    // Sort
    const sort=wtdSort?wtdSort.value:'alpha';
    if(sort==='alpha') items.sort((a,b)=>a.name.localeCompare(b.name));
    else if(sort==='imp') items.sort((a,b)=>b.importance-a.importance);
    else if(sort==='urg') items.sort((a,b)=>b.urgency-a.urgency);
    else if(sort==='status'){const so=['notyet','ready','scheduled','progress','completed','cancelled'];items.sort((a,b)=>so.indexOf(a.status)-so.indexOf(b.status));}
    if(!items.length){wtdList.innerHTML='<div class="wtd-empty"><i class="fas fa-hourglass-half"></i><p>No tasks yet. Add your first "When To Do" task!</p></div>';return;}
    wtdList.innerHTML=items.map(t=>{
      const statusLabel={'notyet':'Not Yet Time','ready':'Ready','scheduled':'Scheduled','progress':'In Progress','completed':'Completed','cancelled':'Cancelled'};
      const scCls=t.importance>=8||t.urgency>=8?'score-h':t.importance>=5||t.urgency>=5?'score-m':'score-l';
      return `<div class="wtd-card">
        <div class="wtd-card-h">
          <h3>${t.name}</h3>
          <span class="wtd-status ${t.status}">${statusLabel[t.status]}</span>
        </div>
        <div class="wtd-card-meta">
          <span class="area-tag ${wtdAreaTagMap[t.area]||'personal'}">${t.area}</span>
          ${t.project?`<span class="wtd-cm"><i class="fas fa-folder"></i> ${t.project}</span>`:''}
          <span class="wtd-cm"><i class="fas fa-fire ${scCls}"></i> Imp: <strong>${t.importance}</strong>/Urg: <strong>${t.urgency}</strong></span>
          ${t.cost?`<span class="wtd-cm"><i class="fas fa-indian-rupee-sign"></i> <strong>\u20b9${(+t.cost).toLocaleString()}</strong></span>`:''}
          ${t.time?`<span class="wtd-cm"><i class="fas fa-clock"></i> ${t.time}</span>`:''}
          <span class="wtd-cm"><i class="fas fa-bolt"></i> Energy: ${t.energy}</span>
        </div>
        ${t.triggerVal?`<div class="wtd-trigger"><span class="wtd-tl">Trigger:</span><span class="wtd-tv">${t.triggerVal}</span><span class="wtd-tc">${t.triggerCur}</span></div>`:''}
        ${t.deps&&t.deps!=='None'?`<div class="wtd-deps"><strong>Dependencies:</strong> ${t.deps}</div>`:''}
        <div class="wtd-dates">
          ${t.earliest?`<span><i class="fas fa-calendar"></i> Earliest: ${t.earliest}</span>`:''}
          ${t.ideal?`<span><i class="fas fa-calendar-check"></i> Ideal: ${t.ideal}</span>`:''}
          ${t.deadline?`<span><i class="fas fa-exclamation-circle"></i> Deadline: ${t.deadline}</span>`:''}
        </div>
        ${t.reason?`<div class="wtd-deps" style="border-left:3px solid var(--amber)"><strong>Reason to Delay:</strong> ${t.reason}</div>`:''}
        <div class="wtd-card-actions">
          <button class="wtd-ca-btn primary" data-wtd="${t.id}" data-wtd-action="edit"><i class="fas fa-pen"></i> Edit</button>
          ${t.status==='notyet'?`<button class="wtd-ca-btn" data-wtd="${t.id}" data-wtd-action="ready"><i class="fas fa-check"></i> Mark Ready</button>`:''}
          ${t.status==='ready'?`<button class="wtd-ca-btn" data-wtd="${t.id}" data-wtd-action="schedule"><i class="fas fa-calendar"></i> Schedule</button>`:''}
          ${t.status==='scheduled'?`<button class="wtd-ca-btn" data-wtd="${t.id}" data-wtd-action="start"><i class="fas fa-play"></i> Start</button>`:''}
          ${t.status==='progress'?`<button class="wtd-ca-btn" data-wtd="${t.id}" data-wtd-action="complete"><i class="fas fa-check-circle"></i> Complete</button>`:''}
          ${t.status!=='completed'&&t.status!=='cancelled'?`<button class="wtd-ca-btn danger" data-wtd="${t.id}" data-wtd-action="cancel"><i class="fas fa-ban"></i> Cancel</button>`:''}
          ${t.status==='completed'||t.status==='cancelled'?`<button class="wtd-ca-btn danger" data-wtd="${t.id}" data-wtd-action="delete"><i class="fas fa-trash"></i> Delete</button>`:''}
        </div>
      </div>`;
    }).join('');
  }

  function wtdOpenForm(data){
    wtdForm.classList.remove('hidden');
    if(data){
      wtdEditId=data.id;
      wtdFormTitle.textContent='Edit Task';
      wtdName.value=data.name;
      wtdArea.value=data.area;
      wtdProject.value=data.project||'';
      wtdImportance.value=data.importance;
      wtdUrgency.value=data.urgency;
      wtdCost.value=data.cost;
      wtdTime.value=data.time||'';
      wtdEnergy.value=data.energy;
      wtdDeps.value=data.deps||'';
      wtdEarliest.value=data.earliest||'';
      wtdIdeal.value=data.ideal||'';
      wtdDeadline.value=data.deadline||'';
      wtdStatus.value=data.status;
      wtdReason.value=data.reason||'';
      wtdTriggerType.value=data.triggerType||'Time Based';
      wtdTriggerVal.value=data.triggerVal||'';
      wtdTriggerCur.value=data.triggerCur||'';
    }else{
      wtdEditId=null;
      wtdFormTitle.textContent='New Task';
      wtdName.value='';wtdArea.value='Personal';wtdProject.value='';
      wtdImportance.value='5';wtdUrgency.value='5';wtdCost.value='0';wtdTime.value='';
      wtdEnergy.value='Medium';wtdDeps.value='';wtdEarliest.value='';wtdIdeal.value='';wtdDeadline.value='';
      wtdStatus.value='notyet';wtdReason.value='';
      wtdTriggerType.value='Time Based';wtdTriggerVal.value='';wtdTriggerCur.value='';
    }
    wtdName.focus();
  }

  function wtdSave(){
    const name=wtdName.value.trim();
    if(!name){wtdName.focus();return;}
    const obj={
      id:wtdEditId||'w'+Date.now(),
      name,area:wtdArea.value,project:wtdProject.value.trim(),
      importance:+wtdImportance.value,urgency:+wtdUrgency.value,
      cost:+wtdCost.value,time:wtdTime.value.trim(),
      energy:wtdEnergy.value,deps:wtdDeps.value.trim(),
      earliest:wtdEarliest.value,ideal:wtdIdeal.value,deadline:wtdDeadline.value,
      status:wtdStatus.value,reason:wtdReason.value.trim(),
      triggerType:wtdTriggerType.value,triggerVal:wtdTriggerVal.value.trim(),triggerCur:wtdTriggerCur.value.trim(),
    };
    if(wtdEditId){
      const idx=wtdData.findIndex(i=>i.id===wtdEditId);
      if(idx>=0) wtdData[idx]=obj;
    }else{wtdData.push(obj);}
    wtdForm.classList.add('hidden');
    wtdRender();
  }

  function wtdAction(id,action){
    const item=wtdData.find(i=>i.id===id);
    if(!item) return;
    const transitions={ready:'ready',schedule:'scheduled',start:'progress',complete:'completed',cancel:'cancelled',delete:null};
    if(action==='edit'){wtdOpenForm(item);return;}
    if(action==='delete'){wtdData=wtdData.filter(i=>i.id!==id);wtdRender();return;}
    if(transitions[action]){item.status=transitions[action];wtdRender();}
  }

  wtdFilters.forEach(f=>{
    f.addEventListener('click',function(){
      wtdFilters.forEach(x=>x.classList.remove('active'));this.classList.add('active');
      wtdFilter=this.dataset.wf;wtdRender();
    });
  });

  if(wtdSort) wtdSort.addEventListener('change',wtdRender);
  if(wtdAddBtn) wtdAddBtn.addEventListener('click',()=>wtdOpenForm(null));
  if(wtdFClose) wtdFClose.addEventListener('click',()=>wtdForm.classList.add('hidden'));
  if(wtdCancelBtn) wtdCancelBtn.addEventListener('click',()=>wtdForm.classList.add('hidden'));
  if(wtdSaveBtn) wtdSaveBtn.addEventListener('click',wtdSave);
  wtdList.addEventListener('click',function(e){
    const btn=e.target.closest('[data-wtd-action]');
    if(!btn) return;
    wtdAction(btn.dataset.wtd,btn.dataset.wtdAction);
  });

  // AI Recommendations
  function wtdGenerateAi(){
    const readyItems=wtdData.filter(i=>i.status==='ready');
    const notYetItems=wtdData.filter(i=>i.status==='notyet');
    const progressItems=wtdData.filter(i=>i.status==='progress');
    const scheduledItems=wtdData.filter(i=>i.status==='scheduled');
    const total=wtdData.length;
    let html='### When To Do — AI Analysis';
    if(!total){html+='\n\nNo tasks tracked. Add tasks to get recommendations.';wtdAiBody.innerHTML=html.replace(/\n/g,'<br>').replace(/###/g,'<strong>');return;}
    // Highest ROI ready
    const readySorted=[...readyItems].sort((a,b)=>(b.importance*b.urgency)-(a.importance*a.urgency));
    if(readySorted.length){
      html+='\n\n#### Highest ROI Task Available Now';
      const top=readySorted[0];
      html+='\n\u2022 <strong>'+top.name+'</strong> (Imp: '+top.importance+', Urg: '+top.urgency+')';
      html+='\n\u2022 Status: Ready \u2014 schedule within next 14 days';
    }
    // Not yet time analysis
    if(notYetItems.length){
      html+='\n\n#### Why These Tasks Are Not Started';
      notYetItems.forEach(t=>{
        html+='\n\u2022 <strong>'+t.name+'</strong> \u2014 '+t.reason;
        if(t.triggerVal) html+='\n  Trigger waiting: '+t.triggerVal+' ('+t.triggerCur+')';
      });
    }
    // Is it the right time?
    html+='\n\n#### Timing Check';
    if(readyItems.length) html+='\n\u2022 '+readyItems.length+' task(s) ready to schedule now.';
    if(scheduledItems.length) html+='\n\u2022 '+scheduledItems.length+' task(s) scheduled. Stick to the plan.';
    if(progressItems.length) html+='\n\u2022 '+progressItems.length+' task(s) in progress. Focus on completing these first.';
    if(notYetItems.length) html+='\n\u2022 '+notYetItems.length+' task(s) waiting on triggers. Monitor progress weekly.';
    // Next to schedule
    if(readySorted.length>0){
      html+='\n\n#### Next Task To Schedule';
      html+='\n\u2022 <strong>'+readySorted[0].name+'</strong> \u2014 highest combined score ('+(readySorted[0].importance*readySorted[0].urgency)+')';
    }
    // Ready now check
    const nowReady=notYetItems.filter(t=>{
      if(t.triggerType==='Time Based'&&t.ideal&&t.ideal<=new Date().toISOString().slice(0,10)) return true;
      return false;
    });
    if(nowReady.length){
      html+='\n\n#### Tasks That May Be Ready Now';
      nowReady.forEach(t=>html+='\n\u2022 <strong>'+t.name+'</strong> \u2014 ideal date has passed. Consider moving to Ready.');
    }
    wtdAiBody.innerHTML=html.replace(/\n/g,'<br>').replace(/####/g,'<strong>').replace(/###/g,'<strong>');
  }

  if(wtdAiBtn) wtdAiBtn.addEventListener('click',()=>{
    wtdAiPanel.classList.toggle('hidden');
    if(!wtdAiPanel.classList.contains('hidden')) wtdGenerateAi();
  });
  if(wtdAiClose) wtdAiClose.addEventListener('click',()=>wtdAiPanel.classList.add('hidden'));

  // Section init
  const origGo2=goSection;
  goSection=function(id){
    origGo2(id);
    if(id==='calendar') calRenderView('today');
    if(id==='whentodo') wtdRender();
    const content=$('#content');
    if(content) content.scrollTo({top:0,behavior:'smooth'});
  };

  // ===== CHECKLIST SYSTEM =====
  function loadChecklists() {
    try { return JSON.parse(localStorage.getItem('gitanshos_checklists')) || []; } catch { return []; }
  }
  function saveChecklists(d) { localStorage.setItem('gitanshos_checklists', JSON.stringify(d)); }
  let checklistData = loadChecklists();
  let clEditId = null;

  const clAddBtn = $('#clAddBtn'), clForm = $('#clForm'), clFClose = $('#clFClose');
  const clName = $('#clName'), clArea = $('#clArea');
  const clSaveBtn = $('#clSaveBtn'), clCancelBtn = $('#clCancelBtn'), clFormTitle = $('#clFormTitle');
  const clList = $('#clList');
  const clAreaTagMap = {Personal:'personal',Health:'health',Learning:'learning',Finance:'finance',Relationships:'relationships',Rainbowz:'rainbowz',Career:'career',Software:'software'};

  function clRender() {
    if (!clList) return;
    if (!checklistData.length) {
      clList.innerHTML = '<div class="cl-empty"><i class="fas fa-list-check"></i><p>No checklists yet. Create your first checklist!</p></div>';
      return;
    }
    clList.innerHTML = checklistData.map(cl => {
      const total = cl.items.length;
      const done = cl.items.filter(i => i.done).length;
      const pct = total ? Math.round(done / total * 100) : 0;
      return `<div class="cl-card">
        <div class="cl-card-h">
          <h3>${cl.name}</h3>
          <div class="cl-card-actions">
            <button class="cl-ca-btn" data-cl="${cl.id}" data-cl-action="add"><i class="fas fa-plus"></i></button>
            <button class="cl-ca-btn" data-cl="${cl.id}" data-cl-action="edit"><i class="fas fa-pen"></i></button>
            <button class="cl-ca-btn danger" data-cl="${cl.id}" data-cl-action="delete"><i class="fas fa-trash"></i></button>
          </div>
        </div>
        <div class="cl-card-progress">
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span class="cl-card-pct">${done}/${total}</span>
        </div>
        ${cl.area ? `<span class="area-tag ${clAreaTagMap[cl.area]||'personal'}">${cl.area}</span>` : ''}
        <div class="cl-items" data-cl="${cl.id}">
          ${cl.items.map((item, idx) => `
            <label class="cl-item">
              <input type="checkbox" ${item.done ? 'checked' : ''} data-cl="${cl.id}" data-idx="${idx}">
              <span class="cl-cb"></span>
              <span class="cl-item-text">${item.text}</span>
              <button class="cl-item-del" data-cl="${cl.id}" data-idx="${idx}"><i class="fas fa-xmark"></i></button>
            </label>
          `).join('')}
          <div class="cl-add-item">
            <input type="text" placeholder="Add item..." data-cl-add="${cl.id}">
            <button data-cl-add-btn="${cl.id}"><i class="fas fa-plus"></i> Add</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function clOpenForm(data) {
    clForm.classList.remove('hidden');
    if (data) {
      clEditId = data.id;
      clFormTitle.textContent = 'Edit Checklist';
      clName.value = data.name;
      clArea.value = data.area || 'Personal';
    } else {
      clEditId = null;
      clFormTitle.textContent = 'New Checklist';
      clName.value = '';
      clArea.value = 'Personal';
    }
    clName.focus();
  }

  function clSave() {
    const name = clName.value.trim();
    if (!name) { clName.focus(); return; }
    if (clEditId) {
      const idx = checklistData.findIndex(c => c.id === clEditId);
      if (idx >= 0) { checklistData[idx].name = name; checklistData[idx].area = clArea.value; }
    } else {
      checklistData.push({ id: 'cl' + Date.now(), name, area: clArea.value, items: [] });
    }
    clForm.classList.add('hidden');
    saveChecklists(checklistData);
    clRender();
  }

  function clDelete(id) {
    checklistData = checklistData.filter(c => c.id !== id);
    saveChecklists(checklistData);
    clRender();
  }

  function clToggleItem(clId, idx) {
    const cl = checklistData.find(c => c.id === clId);
    if (!cl || !cl.items[idx]) return;
    cl.items[idx].done = !cl.items[idx].done;
    saveChecklists(checklistData);
    clRender();
  }

  function clDeleteItem(clId, idx) {
    const cl = checklistData.find(c => c.id === clId);
    if (!cl || !cl.items[idx]) return;
    cl.items.splice(idx, 1);
    saveChecklists(checklistData);
    clRender();
  }

  function clAddItem(clId, text) {
    const cl = checklistData.find(c => c.id === clId);
    if (!cl || !text.trim()) return;
    cl.items.push({ text: text.trim(), done: false });
    saveChecklists(checklistData);
    clRender();
  }

  // Event listeners
  if (clAddBtn) clAddBtn.addEventListener('click', () => clOpenForm(null));
  if (clFClose) clFClose.addEventListener('click', () => clForm.classList.add('hidden'));
  if (clCancelBtn) clCancelBtn.addEventListener('click', () => clForm.classList.add('hidden'));
  if (clSaveBtn) clSaveBtn.addEventListener('click', clSave);
  if (clName) clName.addEventListener('keydown', function(e) { if (e.key === 'Enter') clSave(); });

  // Delegated events for checklist items
  if (clList) {
    clList.addEventListener('click', function(e) {
      const actionBtn = e.target.closest('[data-cl-action]');
      if (actionBtn) {
        const id = actionBtn.dataset.cl;
        const action = actionBtn.dataset.clAction;
        if (action === 'edit') { const d = checklistData.find(c => c.id === id); if (d) clOpenForm(d); }
        else if (action === 'delete') clDelete(id);
        else if (action === 'add') { const inp = this.querySelector(`[data-cl-add="${id}"]`); if (inp) inp.focus(); }
        return;
      }
      const delBtn = e.target.closest('.cl-item-del');
      if (delBtn) { clDeleteItem(delBtn.dataset.cl, parseInt(delBtn.dataset.idx)); return; }
      const addBtn = e.target.closest('[data-cl-add-btn]');
      if (addBtn) {
        const id = addBtn.dataset.clAddBtn;
        const inp = this.querySelector(`[data-cl-add="${id}"]`);
        if (inp && inp.value.trim()) { clAddItem(id, inp.value); inp.value = ''; inp.focus(); }
        return;
      }
    });
    clList.addEventListener('change', function(e) {
      const cb = e.target.closest('.cl-item input[type="checkbox"]');
      if (cb) clToggleItem(cb.dataset.cl, parseInt(cb.dataset.idx));
    });
    clList.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const inp = e.target.closest('[data-cl-add]');
        if (inp && inp.value.trim()) {
          clAddItem(inp.dataset.clAdd, inp.value);
          inp.value = '';
          inp.focus();
        }
      }
    });
  }

  // ===== MIND MAPS MODULE =====
  let mmData = [];
  let mmCurrentId = null;
  let mmSelectedNodes = [];
  let mmPanX = 0, mmPanY = 0, mmZoom = 1;
  let mmIsDragging = false, mmIsPanning = false;
  let mmDragNode = null, mmDragOffsetX = 0, mmDragOffsetY = 0;
  let mmConnectingFrom = null;
  let mmUndoStack = [], mmRedoStack = [];
  let mmEditNodeId = null;

  const mmNodeColors = { concept:'#8ab4f8', task:'#34c759', goal:'#ff9500', project:'#af52de', note:'#00bcd4', decision:'#ff5252', resource:'#9aa0a6', person:'#ff80ab' };
  const mmNodeIcons = { concept:'fa-lightbulb', task:'fa-check-circle', goal:'fa-bullseye', project:'fa-square', note:'fa-file-lines', decision:'fa-gavel', resource:'fa-book', person:'fa-user' };
  const mmEdgeTypes = ['parent-child','depends-on','related-to','causes','supports','contradicts','part-of','leads-to','influences','references'];

  // Template data
  const mmTemplates = [
    { title:'Machine Learning Roadmap', category:'learning', desc:'Complete ML learning path', tags:'AI, ML, Deep Learning, Data Science',
      nodes:[
        { id:'n1', type:'concept', label:'Machine Learning', x:400, y:250 },
        { id:'n2', type:'concept', label:'Supervised Learning', x:200, y:120 }, { id:'n3', type:'concept', label:'Unsupervised Learning', x:600, y:120 },
        { id:'n4', type:'concept', label:'Deep Learning', x:400, y:400 },
        { id:'n5', type:'resource', label:'Neural Networks', x:250, y:500 }, { id:'n6', type:'resource', label:'TensorFlow', x:550, y:500 },
        { id:'n7', type:'concept', label:'Statistics', x:100, y:300 }, { id:'n8', type:'concept', label:'Linear Algebra', x:700, y:300 }
      ],
      edges:[
        { id:'e1', from:'n1', to:'n2', type:'parent-child' }, { id:'e2', from:'n1', to:'n3', type:'parent-child' },
        { id:'e3', from:'n1', to:'n4', type:'parent-child' }, { id:'e4', from:'n4', to:'n5', type:'leads-to' },
        { id:'e5', from:'n4', to:'n6', type:'leads-to' }, { id:'e6', from:'n7', to:'n1', type:'supports' },
        { id:'e7', from:'n8', to:'n1', type:'supports' }
      ] },
    { title:'Rainbowz Business Strategy', category:'rainbowz', desc:'Business expansion and marketing strategy', tags:'Rainbowz, Marketing, Growth',
      nodes:[
        { id:'n1', type:'project', label:'Rainbowz', x:400, y:250 },
        { id:'n2', type:'goal', label:'10 Centers', x:200, y:120 }, { id:'n3', type:'goal', label:'₹50L Revenue', x:600, y:120 },
        { id:'n4', type:'concept', label:'Marketing', x:200, y:400 }, { id:'n5', type:'concept', label:'Sales', x:600, y:400 },
        { id:'n6', type:'task', label:'Social Media', x:80, y:520 }, { id:'n7', type:'task', label:'Call Leads', x:320, y:520 },
        { id:'n8', type:'person', label:'Team Hiring', x:480, y:520 }, { id:'n9', type:'person', label:'Franchise', x:720, y:520 }
      ],
      edges:[
        { id:'e1', from:'n1', to:'n2', type:'leads-to' }, { id:'e2', from:'n1', to:'n3', type:'leads-to' },
        { id:'e3', from:'n1', to:'n4', type:'related-to' }, { id:'e4', from:'n1', to:'n5', type:'related-to' },
        { id:'e5', from:'n4', to:'n6', type:'parent-child' }, { id:'e6', from:'n4', to:'n7', type:'parent-child' },
        { id:'e7', from:'n5', to:'n8', type:'parent-child' }, { id:'e8', from:'n5', to:'n9', type:'parent-child' }
      ] },
    { title:'IIT Semester 1 — Study Plan', category:'iit', desc:'Complete roadmap for first semester', tags:'IIT, DSA, Mathematics, Physics',
      nodes:[
        { id:'n1', type:'goal', label:'IIT Semester 1', x:400, y:250 },
        { id:'n2', type:'concept', label:'DSA', x:200, y:120 }, { id:'n3', type:'concept', label:'Mathematics', x:600, y:120 },
        { id:'n4', type:'concept', label:'Physics', x:400, y:400 },
        { id:'n5', type:'resource', label:'Arrays & Strings', x:100, y:220 }, { id:'n6', type:'resource', label:'Trees & Graphs', x:300, y:220 },
        { id:'n7', type:'resource', label:'Linear Algebra', x:500, y:220 }, { id:'n8', type:'resource', label:'Probability', x:700, y:220 },
        { id:'n9', type:'task', label:'Complete Assignment', x:250, y:510 }, { id:'n10', type:'task', label:'Practice Problems', x:550, y:510 }
      ],
      edges:[
        { id:'e1', from:'n1', to:'n2', type:'parent-child' }, { id:'e2', from:'n1', to:'n3', type:'parent-child' },
        { id:'e3', from:'n1', to:'n4', type:'parent-child' }, { id:'e4', from:'n2', to:'n5', type:'parent-child' },
        { id:'e5', from:'n2', to:'n6', type:'parent-child' }, { id:'e6', from:'n3', to:'n7', type:'parent-child' },
        { id:'e7', from:'n3', to:'n8', type:'parent-child' }, { id:'e8', from:'n4', to:'n9', type:'related-to' },
        { id:'e9', from:'n4', to:'n10', type:'related-to' }
      ] },
    { title:'Personal Growth Plan', category:'personal', desc:'Holistic self-improvement roadmap', tags:'Growth, Health, Habits, Goals',
      nodes:[
        { id:'n1', type:'goal', label:'Best Version', x:400, y:250 },
        { id:'n2', type:'goal', label:'Health', x:200, y:120 }, { id:'n3', type:'goal', label:'Wealth', x:600, y:120 },
        { id:'n4', type:'goal', label:'Knowledge', x:200, y:400 }, { id:'n5', type:'goal', label:'Relationships', x:600, y:400 },
        { id:'n6', type:'task', label:'Workout Daily', x:80, y:200 }, { id:'n7', type:'task', label:'Meditate', x:320, y:200 },
        { id:'n8', type:'decision', label:'Career Path', x:400, y:550 }
      ],
      edges:[
        { id:'e1', from:'n1', to:'n2', type:'part-of' }, { id:'e2', from:'n1', to:'n3', type:'part-of' },
        { id:'e3', from:'n1', to:'n4', type:'part-of' }, { id:'e4', from:'n1', to:'n5', type:'part-of' },
        { id:'e5', from:'n2', to:'n6', type:'leads-to' }, { id:'e6', from:'n2', to:'n7', type:'leads-to' },
        { id:'e7', from:'n4', to:'n8', type:'leads-to' }
      ] }
  ];

  function mmLoad() {
    try { return JSON.parse(localStorage.getItem('gitanshos_mindmaps')) || []; }
    catch(e) { return []; }
  }
  function mmSave(data) {
    localStorage.setItem('gitanshos_mindmaps', JSON.stringify(data));
  }

  function mmInit() {
    mmData = mmLoad();
    if (!mmData.length) {
      mmTemplates.forEach((t, i) => {
        mmData.push({
          id: 'mm_' + Date.now() + '_' + i,
          title: t.title, description: t.desc, category: t.category,
          tags: t.tags.split(',').map(s => s.trim()),
          owner: 'Gitansh', createdDate: new Date().toISOString().split('T')[0],
          lastUpdated: new Date().toISOString().split('T')[0],
          status: 'active', favorite: false, visibility: 'private',
          view: 'mindmap', nodes: t.nodes.map(n => ({ ...n })), edges: t.edges.map(e => ({ ...e })),
          canvasState: { x: 0, y: 0, zoom: 1 }
        });
      });
      mmSave(mmData);
    }
    mmRenderLibrary();
  }

  // DOM refs
  const mmEl = id => $(`#${id}`);
  const mmAddBtn = mmEl('mmAddBtn'), mmGrid = mmEl('mmGrid'), mmEmpty = mmEl('mmEmpty');
  const mmSearch = mmEl('mmSearch'), mmEmptyAddBtn = mmEl('mmEmptyAddBtn');
  const mmEmptyTemplateBtn = mmEl('mmEmptyTemplateBtn');
  const mmLibraryView = mmEl('mmLibraryView'), mmCanvasView = mmEl('mmCanvasView');
  const mmGlobalView = mmEl('mmGlobalView'), mmAnalyticsView = mmEl('mmAnalyticsView');
  const mmBackBtn = mmEl('mmBackBtn'), mmCanvasTitle = mmEl('mmCanvasTitle');
  const mmViewTabs = mmEl('mmViewTabs');
  const mmCanvasContainer = mmEl('mmCanvasContainer');
  const mmCanvasBg = mmEl('mmCanvasBg'), mmCanvasWorkspace = mmEl('mmCanvasWorkspace');
  const mmEdgesSvg = mmEl('mmEdgesSvg');
  const mmMinimapCanvas = mmEl('mmMinimapCanvas');
  const mmZoomIn = mmEl('mmZoomIn'), mmZoomOut = mmEl('mmZoomOut'), mmZoomFit = mmEl('mmZoomFit');
  const mmZoomIn2 = mmEl('mmZoomIn2'), mmZoomOut2 = mmEl('mmZoomOut2'), mmZoomFit2 = mmEl('mmZoomFit2');
  const mmZoomLabel = mmEl('mmZoomLabel'), mmZoomLabel2 = mmEl('mmZoomLabel2');
  const mmAiPanelBtn = mmEl('mmAiPanelBtn'), mmAiSidebar = mmEl('mmAiSidebar'), mmAiClose = mmEl('mmAiClose');
  const mmAiBody = mmEl('mmAiBody'), mmAiInput = mmEl('mmAiInput'), mmAiSend = mmEl('mmAiSend'), mmAiResponse = mmEl('mmAiResponse');
  const mmNodeEditor = mmEl('mmNodeEditor'), mmNodeEditorClose = mmEl('mmNodeEditorClose');
  const mmNodeLabel = mmEl('mmNodeLabel'), mmNodeType = mmEl('mmNodeType'), mmNodeContent = mmEl('mmNodeContent');
  const mmNodeSave = mmEl('mmNodeSave'), mmNodeDelete = mmEl('mmNodeDelete');
  const mmMapEditor = mmEl('mmMapEditor'), mmMapEditorClose = mmEl('mmMapEditorClose');
  const mmMapTitle = mmEl('mmMapTitle'), mmMapDesc = mmEl('mmMapDesc'), mmMapCategory = mmEl('mmMapCategory');
  const mmMapTags = mmEl('mmMapTags'), mmMapVisibility = mmEl('mmMapVisibility'), mmMapStatus = mmEl('mmMapStatus');
  const mmMapFavorite = mmEl('mmMapFavorite'), mmMapSave = mmEl('mmMapSave'), mmMapDelete = mmEl('mmMapDelete');
  const mmMapPropertiesBtn = mmEl('mmMapPropertiesBtn');
  const mmNodePalette = mmEl('mmNodePalette');
  const mmUndoBtn = mmEl('mmUndoBtn'), mmRedoBtn = mmEl('mmRedoBtn'), mmAutoSave = mmEl('mmAutoSave');
  const mmFullscreenBtn = mmEl('mmFullscreenBtn');
  const mmGlobalBtn = mmEl('mmGlobalBtn'), mmGlobalBack = mmEl('mmGlobalBack');
  const mmGlobalCanvas = mmEl('mmGlobalCanvas'), mmGlobalSvg = mmEl('mmGlobalSvg');
  const mmAnalyticsBtn = mmEl('mmAnalyticsBtn'), mmAnalyticsBack = mmEl('mmAnalyticsBack');
  const mmContextPanel = mmEl('mmContextPanel'), mmCpClose = mmEl('mmCpClose');
  const mmCpIcon = mmEl('mmCpIcon'), mmCpTitle = mmEl('mmCpTitle'), mmCpDesc = mmEl('mmCpDesc');
  const mmCpConnections = mmEl('mmCpConnections'), mmCpChildren = mmEl('mmCpChildren'), mmCpRelated = mmEl('mmCpRelated'), mmCpAi = mmEl('mmCpAi');
  const mmCategories = mmEl('mmCategories');
  const mmSbRecent = mmEl('mmSbRecent'), mmSbFavs = mmEl('mmSbFavs'), mmSbTemplates = mmEl('mmSbTemplates');
  const mmSbStatMaps = mmEl('mmSbStatMaps'), mmSbStatNodes = mmEl('mmSbStatNodes'), mmSbStatEdges = mmEl('mmSbStatEdges');
  const mmSbResize = mmEl('mmSbResize');
  const mmCvSearch = mmEl('mmCvSearch'), mmCvNodeList = mmEl('mmCvNodeList');
  const mmCanvasOnboarding = mmEl('mmCanvasOnboarding');
  const mmObAddNode = mmEl('mmObAddNode'), mmObTemplate = mmEl('mmObTemplate');

  let mmMomentumVX = 0, mmMomentumVY = 0, mmMomentumInt = null;
  let mmThinkingMode = false;

  function mmGetCurrent() { return mmData.find(m => m.id === mmCurrentId); }

  // === MINI GRAPH PREVIEW ===
  function mmRenderMiniPreview(map) {
    const nodes = map.nodes || [];
    const edges = map.edges || [];
    if (!nodes.length) return '<svg viewBox="0 0 300 100" style="opacity:0.3"><text x="150" y="55" text-anchor="middle" fill="var(--t3)" font-size="11">No nodes</text></svg>';
    const w = 300, h = 100, pad = 20;
    const xs = nodes.map(n => n.x), ys = nodes.map(n => n.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const rangeX = Math.max(maxX - minX, 1), rangeY = Math.max(maxY - minY, 1);
    const scaleX = (w - pad * 2) / rangeX, scaleY = (h - pad * 2) / rangeY;
    const s = Math.min(scaleX, scaleY) * 0.85;
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const ox = w / 2 - cx * s, oy = h / 2 - cy * s;
    const px = (x, y) => `${x * s + ox},${y * s + oy}`;

    let svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<defs><marker id="a${map.id.replace(/[^a-z0-9]/g,'')}" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L6,3 L0,6" fill="var(--t3)"/></marker></defs>`;

    const nodeMap = {};
    nodes.forEach(n => { nodeMap[n.id] = n; });

    edges.forEach(e => {
      const f = nodeMap[e.from], t = nodeMap[e.to];
      if (!f || !t) return;
      const x1 = f.x * s + ox, y1 = f.y * s + oy;
      const x2 = t.x * s + ox, y2 = t.y * s + oy;
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--t3)" stroke-width="0.8" opacity="0.4" marker-end="url(#a${map.id.replace(/[^a-z0-9]/g,'')})"/>`;
    });

    const colors = { concept:'#8ab4f8', task:'#34c759', goal:'#ff9500', project:'#af52de', note:'#00bcd4', decision:'#ff5252', resource:'#9aa0a6', person:'#ff80ab' };
    nodes.forEach(n => {
      const x = n.x * s + ox, y = n.y * s + oy;
      const c = colors[n.type] || 'var(--t3)';
      svg += `<circle cx="${x}" cy="${y}" r="4" fill="${c}" opacity="0.8"/>`;
    });

    svg += '</svg>';
    return svg;
  }

  // === SIDEBAR RENDER ===
  function mmRenderSidebar() {
    const recent = [...mmData].sort((a,b) => (b.lastUpdated||'').localeCompare(a.lastUpdated||'')).slice(0, 5);
    const favs = mmData.filter(m => m.favorite).slice(0, 5);
    const totalNodes = mmData.reduce((s,m) => s + (m.nodes||[]).length, 0);
    const totalEdges = mmData.reduce((s,m) => s + (m.edges||[]).length, 0);

    if (mmSbStatMaps) mmSbStatMaps.textContent = mmData.length;
    if (mmSbStatNodes) mmSbStatNodes.textContent = totalNodes;
    if (mmSbStatEdges) mmSbStatEdges.textContent = totalEdges;

    if (mmSbRecent) {
      mmSbRecent.innerHTML = recent.length ? recent.map(m =>
        `<div class="mm-sb-item" data-id="${m.id}">
          <i class="fas fa-diagram-project"></i>
          <span class="mm-sb-item-label">${m.title}</span>
          <span class="mm-sb-item-date">${m.lastUpdated||m.createdDate}</span>
        </div>`
      ).join('') : '<div style="padding:6px 10px;font-size:11px;color:var(--t3)">No maps yet</div>';
      mmSbRecent.querySelectorAll('.mm-sb-item').forEach(el => {
        el.addEventListener('click', () => mmOpenMap(el.dataset.id));
      });
    }

    if (mmSbFavs) {
      mmSbFavs.innerHTML = favs.length ? favs.map(m =>
        `<div class="mm-sb-item" data-id="${m.id}">
          <i class="fas fa-star" style="color:var(--amber)"></i>
          <span class="mm-sb-item-label">${m.title}</span>
        </div>`
      ).join('') : '<div style="padding:6px 10px;font-size:11px;color:var(--t3)">No favorites yet</div>';
      mmSbFavs.querySelectorAll('.mm-sb-item').forEach(el => {
        el.addEventListener('click', () => mmOpenMap(el.dataset.id));
      });
    }

    if (mmSbTemplates) {
      const tplIcons = ['fa-graduation-cap','fa-palette','fa-book','fa-heart'];
      mmSbTemplates.innerHTML = mmTemplates.map((t, i) =>
        `<div class="mm-sb-item-template" data-idx="${i}">
          <i class="fas ${tplIcons[i]||'fa-layer-group'}"></i>
          <span class="mm-sb-tpl-label">${t.title}</span>
          <span class="mm-sb-tpl-tag">${t.category}</span>
        </div>`
      ).join('');
      mmSbTemplates.querySelectorAll('.mm-sb-item-template').forEach(el => {
        el.addEventListener('click', function() {
          const idx = parseInt(this.dataset.idx);
          const tpl = mmTemplates[idx];
          if (!tpl) return;
          const id = 'mm_' + Date.now();
          mmData.push({
            id, title: tpl.title, description: tpl.desc, category: tpl.category,
            tags: tpl.tags.split(',').map(s => s.trim()),
            owner: 'Gitansh', createdDate: new Date().toISOString().split('T')[0],
            lastUpdated: new Date().toISOString().split('T')[0],
            status: 'active', favorite: false, visibility: 'private',
            view: 'mindmap', nodes: tpl.nodes.map(n => ({...n})), edges: tpl.edges.map(e => ({...e})),
            canvasState: { x: 0, y: 0, zoom: 1 }
          });
          mmSave(mmData);
          mmOpenMap(id);
        });
      });
    }
  }

  // === LIBRARY ===
  function mmRenderLibrary(filter) {
    const q = (filter || mmSearch.value || '').toLowerCase().trim();
    const cat = mmCategories?.querySelector('.mm-cat.active')?.dataset?.cat || 'all';
    let items = mmData;
    if (cat !== 'all') items = items.filter(m => m.category === cat);
    if (q) {
      items = items.filter(m => m.title.toLowerCase().includes(q) || (m.tags||[]).some(t => t.toLowerCase().includes(q)) ||
        (m.nodes||[]).some(n => n.label.toLowerCase().includes(q)));
    }

    mmData.forEach(m => {
      const el = mmEl('catCnt-' + m.category);
      if (el) el.textContent = mmData.filter(x => x.category === m.category).length;
    });

    mmRenderSidebar();

    const showEmpty = !items.length && !q;
    if (showEmpty) { mmGrid.innerHTML = ''; mmEmpty?.classList.remove('hidden'); return; }
    mmEmpty?.classList.add('hidden');

    mmGrid.innerHTML = items.map(m => {
      const nc = (m.nodes||[]).length, ec = (m.edges||[]).length;
      const progress = nc > 0 ? Math.min(Math.round((ec / Math.max(nc - 1, 1)) * 100), 100) : 0;
      const catIcons = { learning:'fa-book', business:'fa-briefcase', finance:'fa-coins', health:'fa-heart', personal:'fa-user', projects:'fa-diagram-project', systems:'fa-gears', psychology:'fa-brain', marketing:'fa-chart-line', datascience:'fa-database', iit:'fa-graduation-cap', rainbowz:'fa-palette' };
      return `<div class="mm-card" data-id="${m.id}">
        <div class="mm-card-preview">${mmRenderMiniPreview(m)}</div>
        <div class="mm-card-body">
          <div class="mm-card-top">
            <span class="mm-card-cat"><i class="${catIcons[m.category]||'fas fa-tag'}"></i> ${m.category}</span>
            <span class="mm-card-fav" data-fav="${m.id}"><i class="fa${m.favorite?'s':'r'} fa-star"></i></span>
          </div>
          <div class="mm-card-title">${m.title}</div>
          ${m.description ? `<div class="mm-card-desc">${m.description}</div>` : ''}
          <div class="mm-card-meta">
            <span><i class="far fa-calendar"></i> ${m.lastUpdated||m.createdDate}</span>
            <span><i class="far fa-circle"></i> ${nc} nodes</span>
            <span><i class="fas fa-code-branch"></i> ${ec} connections</span>
          </div>
          <div class="mm-card-progress">
            <div class="mm-cp-bar"><div class="mm-cp-fill" style="width:${progress}%"></div></div>
            <span class="mm-cp-pct">${progress}%</span>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function mmOpenMap(id) {
    mmCurrentId = id;
    mmPanX = 0; mmPanY = 0; mmZoom = 1;
    mmSelectedNodes = [];
    mmLibraryView.classList.add('hidden');
    mmCanvasView.classList.remove('hidden');
    mmGlobalView?.classList.add('hidden');
    mmAnalyticsView?.classList.add('hidden');
    // Full page: hide sidebar & topbar
    if (!mmThinkingMode) {
      mmThinkingMode = true;
      document.body.classList.add('mm-thinking-mode');
      mmFullscreenBtn.querySelector('i').className = 'fas fa-compress';
    }
    mmRenderCanvas();
    const ct=$('#content')||$('.content');
    if(ct) ct.scrollTo({top:0,behavior:'smooth'});
  }

  function mmOpenLibrary() {
    mmCurrentId = null;
    mmCanvasView.classList.add('hidden');
    mmGlobalView?.classList.add('hidden');
    mmAnalyticsView?.classList.add('hidden');
    mmLibraryView.classList.remove('hidden');
    // Exit full page mode
    if (mmThinkingMode) {
      mmThinkingMode = false;
      document.body.classList.remove('mm-thinking-mode');
      if (mmFullscreenBtn) mmFullscreenBtn.querySelector('i').className = 'fas fa-expand';
    }
    mmRenderLibrary();
    const ct=$('#content')||$('.content');
    if(ct) ct.scrollTo({top:0,behavior:'smooth'});
  }

  function mmToggleOnboarding() {
    const map = mmGetCurrent();
    const hasNodes = map && map.nodes && map.nodes.length > 0;
    if (mmCanvasOnboarding) {
      mmCanvasOnboarding.classList.toggle('hidden', hasNodes);
    }
  }

  function mmRenderCvNodeList() {
    const map = mmGetCurrent();
    if (!mmCvNodeList) return;
    if (!map || !map.nodes.length) {
      mmCvNodeList.innerHTML = '<div style="padding:8px;font-size:11px;color:var(--t3);text-align:center">No nodes yet</div>';
      return;
    }
    const q = (mmCvSearch?.value || '').toLowerCase();
    const filtered = map.nodes.filter(n => !q || n.label.toLowerCase().includes(q));
    mmCvNodeList.innerHTML = filtered.map(n => {
      const c = mmNodeColors[n.type] || '#8ab4f8';
      return `<div class="mm-cvs-node-item" data-id="${n.id}">
        <i class="fas ${mmNodeIcons[n.type]||'fa-circle'}" style="color:${c}"></i>
        <span>${n.label}</span>
      </div>`;
    }).join('');
    mmCvNodeList.querySelectorAll('.mm-cvs-node-item').forEach(el => {
      el.addEventListener('click', function() {
        mmSelectedNodes = [this.dataset.id];
        mmRenderCanvas();
      });
    });
  }

  // === CANVAS RENDERING ===
  function mmRenderCanvas() {
    const map = mmGetCurrent();
    if (!map) return;
    mmCanvasTitle.textContent = map.title;
    const zoomPct = Math.round(mmZoom * 100) + '%';
    if (mmZoomLabel) mmZoomLabel.textContent = zoomPct;
    if (mmZoomLabel2) mmZoomLabel2.textContent = zoomPct;

    mmToggleOnboarding();
    mmRenderCvNodeList();

    const ws = mmCanvasWorkspace;
    ws.style.transform = `translate(${mmPanX}px, ${mmPanY}px) scale(${mmZoom})`;

    // Render edges
    const svg = mmEdgesSvg;
    svg.innerHTML = (map.edges||[]).map(e => {
      const fn = map.nodes.find(n => n.id === e.from);
      const tn = map.nodes.find(n => n.id === e.to);
      if (!fn || !tn) return '';
      const fx = fn.x + 80, fy = fn.y + 20;
      const tx = tn.x + 80, ty = tn.y + 20;
      return `<line class="mm-edge-line" x1="${fx}" y1="${fy}" x2="${tx}" y2="${ty}"
        data-edge="${e.id}" data-from="${e.from}" data-to="${e.to}"/>
        <text class="mm-edge-label" x="${(fx+tx)/2}" y="${(fy+ty)/2 - 8}">${mmEdgeTypes.includes(e.type) ? e.type.replace(/-/g,' ') : e.type}</text>`;
    }).join('');

    // Render nodes
    ws.innerHTML = (map.nodes||[]).map(n => {
      const color = mmNodeColors[n.type] || '#8ab4f8';
      return `<div class="mm-node ${n.type}${mmSelectedNodes.includes(n.id)?' selected':''}"
        data-id="${n.id}" style="left:${n.x}px;top:${n.y}px">
        <i class="fas ${mmNodeIcons[n.type]||'fa-circle'} mm-node-icon"></i>
        <span class="mm-node-label">${n.label}</span>
        <span class="mm-node-connector top" data-conn="top"></span>
        <span class="mm-node-connector bottom" data-conn="bottom"></span>
        <span class="mm-node-connector left" data-conn="left"></span>
        <span class="mm-node-connector right" data-conn="right"></span>
      </div>`;
    }).join('');

    mmUpdateMinimap();
  }

  // Add node at center
  function mmAddNode(type) {
    const map = mmGetCurrent();
    if (!map) return;
    const id = 'n_' + Date.now();
    const cx = mmCanvasContainer ? mmCanvasContainer.clientWidth / 2 - 80 : 300;
    const cy = mmCanvasContainer ? mmCanvasContainer.clientHeight / 2 - 20 : 200;
    map.nodes.push({
      id, type: type || 'concept', label: 'New ' + (type||'concept'),
      content: '', x: Math.max(50, Math.round((cx - mmPanX) / mmZoom)), y: Math.max(50, Math.round((cy - mmPanY) / mmZoom))
    });
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmPushUndo();
    mmSave(mmData);
    mmRenderCanvas();
    mmEditNode(id);
  }

  function mmDeleteSelected() {
    const map = mmGetCurrent();
    if (!map || !mmSelectedNodes.length) return;
    mmPushUndo();
    mmSelectedNodes.forEach(id => {
      map.nodes = map.nodes.filter(n => n.id !== id);
      map.edges = map.edges.filter(e => e.from !== id && e.to !== id);
    });
    mmSelectedNodes = [];
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmSave(mmData);
    mmRenderCanvas();
  }

  function mmEditNode(id) {
    const map = mmGetCurrent();
    if (!map) return;
    const n = map.nodes.find(x => x.id === id);
    if (!n) return;
    mmEditNodeId = id;
    mmNodeLabel.value = n.label;
    mmNodeType.value = n.type;
    mmNodeContent.value = n.content || '';
    mmNodeEditor.querySelector('.inbox-h span').textContent = 'Edit Node';
    mmNodeEditor.classList.remove('hidden');
  }

  function mmSaveNode() {
    if (!mmEditNodeId) return;
    const map = mmGetCurrent();
    if (!map) return;
    const n = map.nodes.find(x => x.id === mmEditNodeId);
    if (!n) return;
    mmPushUndo();
    n.label = mmNodeLabel.value.trim() || n.label;
    n.type = mmNodeType.value;
    n.content = mmNodeContent.value.trim();
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmSave(mmData);
    mmRenderCanvas();
    mmNodeEditor.classList.add('hidden');
    mmEditNodeId = null;
  }

  function mmDeleteNode(id) {
    const map = mmGetCurrent();
    if (!map) return;
    mmPushUndo();
    map.nodes = map.nodes.filter(n => n.id !== id);
    map.edges = map.edges.filter(e => e.from !== id && e.to !== id);
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmSave(mmData);
    mmRenderCanvas();
    mmNodeEditor.classList.add('hidden');
    mmEditNodeId = null;
  }

  // === EDGE CREATION ===
  function mmStartConnect(fromId) { mmConnectingFrom = fromId; }
  function mmCompleteConnect(toId) {
    if (!mmConnectingFrom || mmConnectingFrom === toId) { mmConnectingFrom = null; return; }
    const map = mmGetCurrent();
    if (!map) return;
    // Check duplicate
    if (map.edges.some(e => e.from === mmConnectingFrom && e.to === toId)) { mmConnectingFrom = null; return; }
    mmPushUndo();
    map.edges.push({ id: 'e_' + Date.now(), from: mmConnectingFrom, to: toId, type: 'related-to' });
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmSave(mmData);
    mmRenderCanvas();
    mmConnectingFrom = null;
  }

  // === PAN & ZOOM ===
  function mmUpdateZoom() {
    const ws = mmCanvasWorkspace;
    ws.style.transform = `translate(${mmPanX}px, ${mmPanY}px) scale(${mmZoom})`;
    const z = Math.round(mmZoom * 100) + '%';
    if (mmZoomLabel) mmZoomLabel.textContent = z;
    if (mmZoomLabel2) mmZoomLabel2.textContent = z;
    mmUpdateMinimap();
  }

  function mmZoomInFn() { mmZoom = Math.min(mmZoom * 1.2, 3); mmUpdateZoom(); }
  function mmZoomOutFn() { mmZoom = Math.max(mmZoom / 1.2, 0.1); mmUpdateZoom(); }
  function mmZoomFitFn() {
    const map = mmGetCurrent();
    if (!map || !map.nodes.length) { mmZoom = 1; mmPanX = 0; mmPanY = 0; mmUpdateZoom(); return; }
    const xs = map.nodes.map(n => n.x), ys = map.nodes.map(n => n.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const w = maxX - minX + 200, h = maxY - minY + 100;
    const cw = mmCanvasContainer?.clientWidth || 800, ch = mmCanvasContainer?.clientHeight || 500;
    mmZoom = Math.min(cw / w, ch / h, 1.5);
    mmPanX = (cw - w * mmZoom) / 2 - minX * mmZoom;
    mmPanY = (ch - h * mmZoom) / 2 - minY * mmZoom;
    mmUpdateZoom();
  }

  function mmUpdateMinimap() {
    if (!mmMinimapCanvas) return;
    const ctx = mmMinimapCanvas.getContext('2d');
    const map = mmGetCurrent();
    ctx.clearRect(0, 0, 150, 100);
    if (!map || !map.nodes.length) return;
    const xs = map.nodes.map(n => n.x), ys = map.nodes.map(n => n.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs) + 160;
    const minY = Math.min(...ys), maxY = Math.max(...ys) + 40;
    const rangeX = maxX - minX || 1, rangeY = maxY - minY || 1;
    const scale = Math.min(130 / rangeX, 80 / rangeY);
    const ox = (150 - rangeX * scale) / 2, oy = (100 - rangeY * scale) / 2;
    map.nodes.forEach(n => {
      ctx.fillStyle = mmNodeColors[n.type] || '#8ab4f8';
      ctx.beginPath();
      ctx.arc(ox + (n.x - minX) * scale, oy + (n.y - minY) * scale, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    map.edges.forEach(e => {
      const fn = map.nodes.find(x => x.id === e.from), tn = map.nodes.find(x => x.id === e.to);
      if (!fn || !tn) return;
      ctx.strokeStyle = 'rgba(154,160,166,0.4)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(ox + (fn.x - minX) * scale + 80 * scale, oy + (fn.y - minY) * scale + 20 * scale);
      ctx.lineTo(ox + (tn.x - minX) * scale + 80 * scale, oy + (tn.y - minY) * scale + 20 * scale);
      ctx.stroke();
    });
    // Viewport rect
    const cw = mmCanvasContainer?.clientWidth || 800, ch = mmCanvasContainer?.clientHeight || 500;
    ctx.strokeStyle = '#8ab4f8';
    ctx.lineWidth = 1;
    ctx.strokeRect(ox + (-mmPanX/mmZoom - minX) * scale, oy + (-mmPanY/mmZoom - minY) * scale, cw/mmZoom * scale, ch/mmZoom * scale);
  }

  // === UNDO/REDO ===
  function mmPushUndo() {
    mmUndoStack.push(JSON.stringify(mmGetCurrent()?.nodes || []));
    if (mmUndoStack.length > 50) mmUndoStack.shift();
    mmRedoStack = [];
  }
  function mmUndo() {
    if (!mmUndoStack.length) return;
    const map = mmGetCurrent();
    if (!map) return;
    mmRedoStack.push(JSON.stringify(map.nodes));
    map.nodes = JSON.parse(mmUndoStack.pop());
    // Also restore edges from a separate stack
    mmSave(mmData);
    mmRenderCanvas();
  }
  function mmRedo() {
    if (!mmRedoStack.length) return;
    const map = mmGetCurrent();
    if (!map) return;
    mmUndoStack.push(JSON.stringify(map.nodes));
    map.nodes = JSON.parse(mmRedoStack.pop());
    mmSave(mmData);
    mmRenderCanvas();
  }

  // === VIEWS (Tree, Graph, Flowchart, Timeline, Org) ===
  function mmRenderView(view) {
    const map = mmGetCurrent();
    if (!map) return;
    const ws = mmCanvasWorkspace;
    // For non-mindmap views, replace workspace content
    if (view === 'mindmap') { mmRenderCanvas(); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
    if (view === 'tree') { mmRenderTreeView(map, ws); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
    if (view === 'graph') { mmRenderGraphView(map, ws); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
    if (view === 'flowchart') { mmRenderFlowchartView(map, ws); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
    if (view === 'timeline') { mmRenderTimelineView(map, ws); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
    if (view === 'org') { mmRenderOrgView(map, ws); if (mmCanvasContainer) mmCanvasContainer.scrollTo({top:0,behavior:'smooth'}); return; }
  }

  function mmRenderTreeView(map, ws) {
    // Build tree from parent-child edges
    const root = map.nodes.find(n => !map.edges.some(e => e.to === n.id && e.type === 'parent-child')) || map.nodes[0];
    ws.innerHTML = '<div class="mm-tree-container">' + mmBuildTree(map, root ? root.id : null) + '</div>';
  }
  function mmBuildTree(map, nodeId) {
    const n = map.nodes.find(x => x.id === nodeId);
    if (!n) return '';
    const children = map.edges.filter(e => e.from === nodeId && e.type === 'parent-child').map(e => map.nodes.find(x => x.id === e.to)).filter(Boolean);
    const ic = mmNodeIcons[n.type] || 'fa-circle';
    return `<div class="mm-tree-node" style="color:${mmNodeColors[n.type]||'var(--t)'}">
      <i class="fas ${ic}"></i><span>${n.label}</span>
    </div>${children.length ? `<div class="mm-tree-children">${children.map(c => mmBuildTree(map, c.id)).join('')}</div>` : ''}`;
  }

  function mmRenderGraphView(map, ws) {
    ws.innerHTML = `<svg width="100%" height="100%" style="min-height:500px">${map.nodes.map(n => {
      const ic = mmNodeIcons[n.type] || 'fa-circle';
      return `<g transform="translate(${n.x+80},${n.y+20})"><circle r="20" fill="${mmNodeColors[n.type]||'#8ab4f8'}" opacity="0.2" stroke="${mmNodeColors[n.type]||'#8ab4f8'}" stroke-width="2"/>
        <text text-anchor="middle" dominant-baseline="central" fill="var(--t)" font-size="11" font-weight="500">${n.label.length > 12 ? n.label.slice(0,12)+'...' : n.label}</text></g>`;
    }).join('')}${map.edges.map(e => {
      const fn = map.nodes.find(x => x.id === e.from), tn = map.nodes.find(x => x.id === e.to);
      if (!fn || !tn) return '';
      return `<line x1="${fn.x+80}" y1="${fn.y+20}" x2="${tn.x+80}" y2="${tn.y+20}" stroke="var(--t3)" stroke-width="1.5" stroke-dasharray="4,2" opacity="0.5"/>`;
    }).join('')}</svg>`;
  }

  function mmRenderFlowchartView(map, ws) {
    ws.innerHTML = `<div class="mm-flowchart-container" style="width:100%;height:100%">${map.nodes.map(n => {
      const color = mmNodeColors[n.type] || '#8ab4f8';
      return `<div class="mm-flowchart-node" style="left:${n.x}px;top:${n.y}px;border-color:${color};background:${color}15;color:${color}">${n.label}</div>`;
    }).join('')}</div>`;
  }

  function mmRenderTimelineView(map, ws) {
    // Sort nodes by creation order (use index)
    ws.innerHTML = `<div class="mm-timeline-container" style="padding:20px 40px;min-height:400px">
      <div class="mm-timeline-track"></div>
      ${map.nodes.map((n, i) => {
        const color = mmNodeColors[n.type] || '#8ab4f8';
        const side = i % 2 === 0 ? 'left' : 'right';
        return `<div class="mm-timeline-item" style="${side === 'left' ? '' : 'flex-direction:row-reverse'}">
          <div class="mm-tl-dot" style="background:${color}"></div>
          <div class="mm-tl-content" style="max-width:42%">
            <span style="color:${color};font-weight:600;font-size:12px">${n.type}</span>
            <div style="font-size:14px;font-weight:500;margin-top:4px">${n.label}</div>
          </div>
        </div>`;
      }).join('')}</div>`;
  }

  function mmRenderOrgView(map, ws) {
    // Group by levels using parent-child edges
    const root = map.nodes.find(n => !map.edges.some(e => e.to === n.id && e.type === 'parent-child')) || map.nodes[0];
    const levels = [];
    function buildLevel(nodeId, depth) {
      if (!levels[depth]) levels[depth] = [];
      const n = map.nodes.find(x => x.id === nodeId);
      if (n && !levels[depth].some(x => x.id === n.id)) levels[depth].push(n);
      map.edges.filter(e => e.from === nodeId && e.type === 'parent-child').forEach(e => buildLevel(e.to, depth + 1));
    }
    if (root) buildLevel(root.id, 0);
    ws.innerHTML = `<div class="mm-org-container" style="padding:20px">${levels.map(l => `<div class="mm-org-level">${l.map(n =>
      `<div class="mm-org-box" style="border-color:${mmNodeColors[n.type]||'var(--b)'}">${n.label}</div>`
    ).join('')}</div>`).join('')}</div>`;
  }

  // === AI FEATURES ===
  const mmAiResponses = {
    generate: 'Here\'s a generated mind map structure:\n\n📌 **Central Topic**: [Your Topic]\n├── Key Concept 1\n│   ├── Subtopic A\n│   └── Subtopic B\n├── Key Concept 2\n│   ├── Subtopic C\n│   └── Subtopic D\n└── Key Concept 3\n    ├── Subtopic E\n    └── Subtopic F\n\nI\'ve created a starting structure. You can expand each node and I\'ll help you fill in details.',
    expand: '**Expanding this node:**\n\nSuggested sub-nodes:\n1. Core Principles\n2. Key Components\n3. Applications\n4. Best Practices\n5. Common Pitfalls\n\nWould you like me to generate these as actual nodes in your map?',
    explain: '**Explanation:**\n\nThis concept represents a key building block in your knowledge structure. It connects to related ideas and serves as a foundation for deeper learning. Understanding this will help you grasp more advanced topics in this domain.',
    suggest: '**Suggested Connections:**\n\nBased on your map structure, I recommend:\n• "Node A" → "Node B" (depends-on)\n• "Node C" → "Node D" (supports)\n• "Node E" → "Node F" (influences)\n\nThese connections would reveal relationships currently missing from your knowledge graph.',
    summarize: '**Branch Summary:**\n\nThis branch covers a complete learning pathway with:\n• 4 core concepts\n• 2 practical applications\n• 3 supporting resources\n• Prerequisite knowledge required\n\n**Health Score:** 72% — Good coverage, but some intermediate topics are missing.',
    gap: '**Knowledge Gaps Identified:**\n\n1. Missing prerequisites before advanced topics\n2. No practical application nodes linked to theory\n3. Few external resource references\n4. Missing assessment or milestone nodes\n\n**Recommendation:** Add 2-3 resource nodes and 1 milestone to track progress.',
    merge: '**Duplicate Analysis:**\n\nI found 2 potential duplicate clusters:\n1. "Machine Learning" and "ML" — Merge into "Machine Learning"\n2. "Statistics" appears in two branches — Consider consolidating\n\nShall I merge these automatically?',
    order: '**Suggested Learning Order:**\n\n1️⃣ Fundamentals (Core concepts first)\n2️⃣ Intermediate topics\n3️⃣ Advanced applications\n4️⃣ Practical projects\n5️⃣ Mastery & review\n\nThis follows the proven scaffolded learning approach for deep understanding.'
  };

  function mmAiAction(action) {
    const resp = mmAiResponses[action] || 'I\'ll help you with that! Could you provide more details about what you\'re looking for?';
    mmAiResponse.classList.remove('hidden');
    mmAiResponse.innerHTML = resp;
    mmAiResponse.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function mmAiChat(query) {
    const map = mmGetCurrent();
    const nodeCount = map ? map.nodes.length : 0;
    const edgeCount = map ? map.edges.length : 0;
    const q = query.toLowerCase();
    let response = '';
    if (q.includes('generate') || q.includes('create') || q.includes('mind map')) {
      response = 'I\'ll generate a mind map for you! Please tell me the topic and I\'ll create a structured map with key concepts, subtopics, and relationships.';
    } else if (q.includes('expand') || q.includes('add node')) {
      response = 'I can expand the selected node with sub-nodes. Which direction would you like to explore?';
    } else if (q.includes('explain') || q.includes('what is')) {
      response = 'Let me explain this concept. It\'s a key idea in your knowledge structure that connects to other related concepts in your map.';
    } else if (q.includes('connect') || q.includes('link') || q.includes('relation')) {
      response = `I see ${nodeCount} nodes with ${edgeCount} connections. I can suggest missing links between orphaned nodes to strengthen your knowledge graph.`;
    } else if (q.includes('gap') || q.includes('missing')) {
      response = 'Analyzing your map for knowledge gaps... I recommend adding prerequisite concepts and practical application nodes for a more complete learning path.';
    } else {
      response = `I'm your mind map AI assistant. Your current map has ${nodeCount} nodes and ${edgeCount} connections. I can help generate, expand, explain, connect, and analyze your mind maps. What would you like to do?`;
    }
    mmAiResponse.classList.remove('hidden');
    mmAiResponse.innerHTML = response;
  }

  // === GLOBAL KNOWLEDGE GRAPH ===
  function mmRenderGlobalGraph() {
    mmLibraryView.classList.add('hidden');
    mmCanvasView.classList.add('hidden');
    mmAnalyticsView?.classList.add('hidden');
    mmGlobalView?.classList.remove('hidden');
    if (!mmThinkingMode) {
      mmThinkingMode = true;
      document.body.classList.add('mm-thinking-mode');
      if (mmFullscreenBtn) mmFullscreenBtn.querySelector('i').className = 'fas fa-compress';
    }
    const ct=$('#content')||$('.content');
    if(ct) ct.scrollTo({top:0,behavior:'smooth'});

    const svg = mmGlobalSvg;
    // Collect all items from all maps as nodes
    const allNodes = [];
    const allEdges = [];
    const typeColors = { concept:'#8ab4f8', task:'#34c759', goal:'#ff9500', project:'#af52de', note:'#00bcd4', decision:'#ff5252', resource:'#9aa0a6', person:'#ff80ab', map:'var(--a)' };
    const offsetX = 80, offsetY = 40, gapX = 180, gapY = 80;
    const perRow = 6;

    mmData.forEach((map, mi) => {
      // Map as a node
      allNodes.push({ id: 'map_' + map.id, label: map.title, type: 'map', color: typeColors.map, x: 50 + (mi % perRow) * gapX, y: 50 + Math.floor(mi / perRow) * gapY });
      (map.nodes || []).forEach((n, ni) => {
        allNodes.push({ id: map.id + '_' + n.id, label: n.label, type: n.type, color: typeColors[n.type] || '#9aa0a6', x: 80 + (mi * 7 + ni) % perRow * 150, y: 120 + Math.floor((mi * 7 + ni) / perRow) * 60 });
      });
      (map.edges || []).forEach(e => {
        allEdges.push({ from: map.id + '_' + e.from, to: map.id + '_' + e.to, type: e.type });
      });
    });

    // Cross-map connections via matching labels
    const labelMap = {};
    allNodes.forEach(n => {
      if (!labelMap[n.label]) labelMap[n.label] = [];
      labelMap[n.label].push(n.id);
    });
    Object.entries(labelMap).forEach(([label, ids]) => {
      if (ids.length > 1) {
        for (let i = 1; i < ids.length; i++) {
          allEdges.push({ from: ids[0], to: ids[i], type: 'related-to' });
        }
      }
    });

    svg.innerHTML = `
      <defs><marker id="arrowhead" markerWidth="6" markerHeight="4" refX="6" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--t3)"/></marker></defs>
      ${allEdges.map(e => {
        const fn = allNodes.find(x => x.id === e.from), tn = allNodes.find(x => x.id === e.to);
        if (!fn || !tn) return '';
        return `<line x1="${fn.x}" y1="${fn.y}" x2="${tn.x}" y2="${tn.y}" stroke="var(--t3)" stroke-width="1" opacity="0.4" marker-end="url(#arrowhead)"/>`;
      }).join('')}
      ${allNodes.map(n => {
        return `<g transform="translate(${n.x},${n.y})">
          <circle r="${n.type === 'map' ? 8 : 5}" fill="${n.color}" opacity="${n.type === 'map' ? 0.3 : 0.2}" stroke="${n.color}" stroke-width="${n.type === 'map' ? 3 : 2}"/>
          <text x="12" y="4" fill="var(--t)" font-size="${n.type === 'map' ? 12 : 10}" font-weight="${n.type === 'map' ? 600 : 400}">${n.label.length > 20 ? n.label.slice(0,20)+'...' : n.label}</text>
        </g>`;
      }).join('')}`;

    // Render legend
    const legend = mmEl('mmGlobalLegend');
    if (legend) {
      legend.innerHTML = Object.entries(typeColors).map(([type, color]) =>
        `<span><span style="width:10px;height:10px;border-radius:50%;background:${color};display:inline-block"></span> ${type.charAt(0).toUpperCase() + type.slice(1)}</span>`
      ).join('');
    }
  }

  // === ANALYTICS ===
  function mmRenderAnalytics() {
    mmLibraryView.classList.add('hidden');
    mmCanvasView.classList.add('hidden');
    mmGlobalView?.classList.add('hidden');
    mmAnalyticsView?.classList.remove('hidden');
    if (!mmThinkingMode) {
      mmThinkingMode = true;
      document.body.classList.add('mm-thinking-mode');
      if (mmFullscreenBtn) mmFullscreenBtn.querySelector('i').className = 'fas fa-compress';
    }
    const ct=$('#content')||$('.content');
    if(ct) ct.scrollTo({top:0,behavior:'smooth'});

    const totalMaps = mmData.length;
    const allNodes = mmData.reduce((s, m) => s + (m.nodes||[]).length, 0);
    const allEdges = mmData.reduce((s, m) => s + (m.edges||[]).length, 0);
    const avgNodes = totalMaps ? Math.round(allNodes / totalMaps * 10) / 10 : 0;

    mmEl('mmStatMaps').textContent = totalMaps;
    mmEl('mmStatNodes').textContent = allNodes;
    mmEl('mmStatEdges').textContent = allEdges;
    mmEl('mmStatAvg').textContent = avgNodes;

    // Most connected node
    const nodeEdgeCount = {};
    mmData.forEach(m => (m.edges||[]).forEach(e => {
      nodeEdgeCount[e.from] = (nodeEdgeCount[e.from]||0) + 1;
      nodeEdgeCount[e.to] = (nodeEdgeCount[e.to]||0) + 1;
    }));
    const mostConnected = Object.entries(nodeEdgeCount).sort((a,b) => b[1]-a[1])[0];
    let mostLabel = '—';
    if (mostConnected) {
      for (const m of mmData) {
        const n = (m.nodes||[]).find(x => x.id === mostConnected[0]);
        if (n) { mostLabel = n.label + ' (' + mostConnected[1] + ')'; break; }
      }
    }
    mmEl('mmStatMost').textContent = mostLabel;

    // Knowledge gaps: nodes with no edges
    const connectedIds = new Set();
    mmData.forEach(m => (m.edges||[]).forEach(e => { connectedIds.add(e.from); connectedIds.add(e.to); }));
    const gapCount = mmData.reduce((s, m) => s + (m.nodes||[]).filter(n => !connectedIds.has(n.id)).length, 0);
    mmEl('mmStatGaps').textContent = gapCount;

    // Category chart
    const catCount = {};
    mmData.forEach(m => { catCount[m.category] = (catCount[m.category]||0) + 1; });
    const catEl = mmEl('mmChartCategory');
    if (catEl) {
      const maxCat = Math.max(...Object.values(catCount), 1);
      catEl.innerHTML = Object.entries(catCount).sort((a,b) => b[1]-a[1]).map(([cat, cnt]) =>
        `<div class="mm-chart-bar-row"><span class="mm-cb-label">${cat}</span><div class="mm-cb-track"><div class="mm-cb-fill" style="width:${(cnt/maxCat*100)}%"></div></div><span class="mm-cb-val">${cnt}</span></div>`
      ).join('');
    }

    // Node type chart
    const typeCount = {};
    mmData.forEach(m => (m.nodes||[]).forEach(n => { typeCount[n.type] = (typeCount[n.type]||0) + 1; }));
    const typeEl = mmEl('mmChartNodes');
    if (typeEl) {
      const maxType = Math.max(...Object.values(typeCount), 1);
      const typeNames = { concept:'Concept', task:'Task', goal:'Goal', project:'Project', note:'Note', decision:'Decision', resource:'Resource', person:'Person' };
      typeEl.innerHTML = Object.entries(typeCount).sort((a,b) => b[1]-a[1]).map(([type, cnt]) =>
        `<div class="mm-chart-bar-row"><span class="mm-cb-label">${typeNames[type]||type}</span><div class="mm-cb-track"><div class="mm-cb-fill" style="width:${(cnt/maxType*100)}%;background:${mmNodeColors[type]||'var(--a)'}"></div></div><span class="mm-cb-val">${cnt}</span></div>`
      ).join('');
    }
  }

  // === MAP CRUD ===
  function mmCreateMap() {
    const id = 'mm_' + Date.now();
    mmData.push({
      id, title: 'Untitled Map', description: '', category: 'learning',
      tags: [], owner: 'Gitansh', createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      status: 'active', favorite: false, visibility: 'private',
      view: 'mindmap', nodes: [], edges: [],
      canvasState: { x: 0, y: 0, zoom: 1 }
    });
    mmSave(mmData);
    mmOpenMap(id);
  }

  function mmOpenMapProperties() {
    const map = mmGetCurrent();
    if (!map) return;
    mmMapTitle.value = map.title;
    mmMapDesc.value = map.description || '';
    mmMapCategory.value = map.category;
    mmMapTags.value = (map.tags||[]).join(', ');
    mmMapVisibility.value = map.visibility || 'private';
    mmMapStatus.value = map.status || 'active';
    mmMapFavorite.checked = map.favorite || false;
    mmMapEditor.querySelector('.inbox-h span').textContent = 'Map Properties';
    mmMapEditor.classList.remove('hidden');
  }

  function mmSaveMapProperties() {
    const map = mmGetCurrent();
    if (!map) return;
    map.title = mmMapTitle.value.trim() || map.title;
    map.description = mmMapDesc.value.trim();
    map.category = mmMapCategory.value;
    map.tags = mmMapTags.value.split(',').map(s => s.trim()).filter(Boolean);
    map.visibility = mmMapVisibility.value;
    map.status = mmMapStatus.value;
    map.favorite = mmMapFavorite.checked;
    map.lastUpdated = new Date().toISOString().split('T')[0];
    mmSave(mmData);
    mmCanvasTitle.textContent = map.title;
    mmMapEditor.classList.add('hidden');
    mmRenderLibrary();
  }

  function mmDeleteCurrentMap() {
    if (!mmCurrentId) return;
    if (!confirm('Delete this mind map? This cannot be undone.')) return;
    mmData = mmData.filter(m => m.id !== mmCurrentId);
    mmSave(mmData);
    mmMapEditor.classList.add('hidden');
    mmOpenLibrary();
  }

  // === EVENTS ===

  // Sidebar Resize
  let mmSbResizing = false;
  if (mmSbResize) {
    mmSbResize.addEventListener('mousedown', function(e) {
      mmSbResizing = true;
      this.classList.add('resizing');
      e.preventDefault();
      const sidebar = mmEl('mmLibSidebar');
      const startX = e.clientX;
      const startW = sidebar.offsetWidth;
      const onMove = function(ev) {
        if (!mmSbResizing) return;
        let w = startW + (ev.clientX - startX);
        w = Math.max(200, Math.min(400, w));
        sidebar.style.width = w + 'px';
        sidebar.style.minWidth = w + 'px';
      };
      const onUp = function() {
        mmSbResizing = false;
        mmSbResize?.classList.remove('resizing');
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  }

  // Library
  if (mmAddBtn) mmAddBtn.addEventListener('click', mmCreateMap);
  if (mmEmptyAddBtn) mmEmptyAddBtn.addEventListener('click', mmCreateMap);
  if (mmEmptyTemplateBtn) mmEmptyTemplateBtn.addEventListener('click', function() {
    if (mmSbTemplates) {
      mmSbTemplates.scrollIntoView({behavior:'smooth', block:'center'});
    }
  });
  if (mmSearch) mmSearch.addEventListener('input', function() { mmRenderLibrary(this.value); });
  if (mmCategories) mmCategories.addEventListener('click', function(e) {
    const btn = e.target.closest('.mm-cat');
    if (!btn) return;
    this.querySelectorAll('.mm-cat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mmRenderLibrary();
  });
  if (mmGrid) mmGrid.addEventListener('click', function(e) {
    const card = e.target.closest('.mm-card');
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.stopPropagation();
      const id = fav.dataset.fav;
      const m = mmData.find(x => x.id === id);
      if (m) { m.favorite = !m.favorite; mmSave(mmData); mmRenderLibrary(); }
      return;
    }
    if (card) mmOpenMap(card.dataset.id);
  });

  // Canvas navigation
  if (mmBackBtn) mmBackBtn.addEventListener('click', mmOpenLibrary);
  if (mmGlobalBtn) mmGlobalBtn.addEventListener('click', mmRenderGlobalGraph);
  if (mmGlobalBack) mmGlobalBack.addEventListener('click', mmOpenLibrary);
  if (mmAnalyticsBtn) mmAnalyticsBtn.addEventListener('click', mmRenderAnalytics);
  if (mmAnalyticsBack) mmAnalyticsBack.addEventListener('click', mmOpenLibrary);

  // View tabs
  if (mmViewTabs) mmViewTabs.addEventListener('click', function(e) {
    const tab = e.target.closest('.mm-view-tab');
    if (!tab) return;
    this.querySelectorAll('.mm-view-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    mmRenderView(tab.dataset.view);
  });

  // Canvas interactions
  if (mmNodePalette) mmNodePalette.addEventListener('click', function(e) {
    const btn = e.target.closest('.mm-palette-btn');
    if (btn) mmAddNode(btn.dataset.type);
  });

  // Canvas bg: pan and click to deselect
  if (mmCanvasBg) {
    mmCanvasBg.addEventListener('mousedown', function(e) {
      if (e.target.closest('.mm-node') || e.target.closest('.mm-node-connector')) return;
      mmIsPanning = true;
      if (mmMomentumInt) { clearInterval(mmMomentumInt); mmMomentumInt = null; }
      const startX = e.clientX - mmPanX, startY = e.clientY - mmPanY;
      let lastX = e.clientX, lastY = e.clientY;
      const onMove = function(ev) {
        if (!mmIsPanning) return;
        mmPanX = ev.clientX - startX;
        mmPanY = ev.clientY - startY;
        mmMomentumVX = ev.clientX - lastX;
        mmMomentumVY = ev.clientY - lastY;
        lastX = ev.clientX; lastY = ev.clientY;
        mmUpdateZoom();
      };
      const onUp = function() {
        mmIsPanning = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        // Momentum
        if (Math.abs(mmMomentumVX) > 2 || Math.abs(mmMomentumVY) > 2) {
          mmMomentumInt = setInterval(function() {
            mmMomentumVX *= 0.92;
            mmMomentumVY *= 0.92;
            mmPanX += mmMomentumVX;
            mmPanY += mmMomentumVY;
            mmUpdateZoom();
            if (Math.abs(mmMomentumVX) < 0.5 && Math.abs(mmMomentumVY) < 0.5) {
              clearInterval(mmMomentumInt);
              mmMomentumInt = null;
            }
          }, 16);
        }
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
    mmCanvasBg.addEventListener('click', function(e) {
      if (e.target === this || e.target.classList.contains('mm-canvas-bg')) {
        mmSelectedNodes = [];
        mmRenderCanvas();
      }
    });
  }

  // Node drag
  if (mmCanvasWorkspace) {
    mmCanvasWorkspace.addEventListener('mousedown', function(e) {
      const nodeEl = e.target.closest('.mm-node');
      if (!nodeEl) return;
      const id = nodeEl.dataset.id;
      // Select
      if (!e.ctrlKey && !e.metaKey) {
        if (!mmSelectedNodes.includes(id)) mmSelectedNodes = [id];
      } else {
        const idx = mmSelectedNodes.indexOf(id);
        if (idx >= 0) mmSelectedNodes.splice(idx, 1);
        else mmSelectedNodes.push(id);
      }
      mmRenderCanvas();

      // Start drag
      const map = mmGetCurrent();
      const n = map?.nodes.find(x => x.id === id);
      if (!n) return;
      mmIsDragging = true;
      mmDragNode = n;
      const rect = mmCanvasContainer.getBoundingClientRect();
      mmDragOffsetX = (e.clientX - rect.left - mmPanX) / mmZoom - n.x;
      mmDragOffsetY = (e.clientY - rect.top - mmPanY) / mmZoom - n.y;

      const snapToGrid = 12;
      const onMove = function(ev) {
        if (!mmIsDragging || !mmDragNode) return;
        const r = mmCanvasContainer.getBoundingClientRect();
        let nx = Math.round((ev.clientX - r.left - mmPanX) / mmZoom - mmDragOffsetX);
        let ny = Math.round((ev.clientY - r.top - mmPanY) / mmZoom - mmDragOffsetY);
        // Snap to grid
        if (e.shiftKey) { nx = Math.round(nx / snapToGrid) * snapToGrid; ny = Math.round(ny / snapToGrid) * snapToGrid; }
        mmDragNode.x = nx;
        mmDragNode.y = ny;
        mmRenderCanvas();
      };
      const onUp = function() {
        if (mmIsDragging && mmDragNode) {
          mmPushUndo();
          const map = mmGetCurrent();
          if (map) { map.lastUpdated = new Date().toISOString().split('T')[0]; mmSave(mmData); }
        }
        mmIsDragging = false;
        mmDragNode = null;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });

    // Node click: edit on double-click, connect on connector
    mmCanvasWorkspace.addEventListener('dblclick', function(e) {
      const nodeEl = e.target.closest('.mm-node');
      if (nodeEl) mmEditNode(nodeEl.dataset.id);
    });

    mmCanvasWorkspace.addEventListener('click', function(e) {
      const conn = e.target.closest('.mm-node-connector');
      if (conn) {
        const nodeEl = conn.closest('.mm-node');
        if (!nodeEl) return;
        if (!mmConnectingFrom) { mmStartConnect(nodeEl.dataset.id); return; }
        mmCompleteConnect(nodeEl.dataset.id);
        return;
      }
      const nodeEl = e.target.closest('.mm-node');
      if (nodeEl && !e.ctrlKey && !e.metaKey) { mmShowContextPanel(nodeEl.dataset.id); }
    });
  }

  // Keyboard shortcuts for canvas
  document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    if (!mmCanvasView || mmCanvasView.classList.contains('hidden')) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { mmDeleteSelected(); e.preventDefault(); }
    if (e.key === 'f' || e.key === 'F') {
      if (!e.ctrlKey && !e.metaKey) {
        mmThinkingMode = !mmThinkingMode;
        document.body.classList.toggle('mm-thinking-mode', mmThinkingMode);
        if (mmThinkingMode) {
          mmFullscreenBtn.querySelector('i').className = 'fas fa-compress';
        } else {
          mmFullscreenBtn.querySelector('i').className = 'fas fa-expand';
        }
        e.preventDefault();
      }
    }
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z' && !e.shiftKey) { mmUndo(); e.preventDefault(); }
      if (e.key === 'z' && e.shiftKey) { mmRedo(); e.preventDefault(); }
      if (e.key === 'y') { mmRedo(); e.preventDefault(); }
    }
  });

  // Mouse wheel zoom on canvas
  if (mmCanvasContainer) {
    mmCanvasContainer.addEventListener('wheel', function(e) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -1 : 1;
        const prevZoom = mmZoom;
        if (delta > 0) mmZoom = Math.min(mmZoom * 1.1, 3);
        else mmZoom = Math.max(mmZoom / 1.1, 0.1);
        // Zoom towards mouse position
        const rect = this.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        mmPanX = mx - (mx - mmPanX) * (mmZoom / prevZoom);
        mmPanY = my - (my - mmPanY) * (mmZoom / prevZoom);
        mmUpdateZoom();
      }
    }, { passive: false });
  }

  // Map properties
  if (mmCanvasTitle) mmCanvasTitle.addEventListener('dblclick', mmOpenMapProperties);
  if (mmMapPropertiesBtn) mmMapPropertiesBtn.addEventListener('click', mmOpenMapProperties);
  if (mmMapSave) mmMapSave.addEventListener('click', mmSaveMapProperties);
  if (mmMapDelete) mmMapDelete.addEventListener('click', mmDeleteCurrentMap);
  if (mmMapEditorClose) mmMapEditorClose.addEventListener('click', () => mmMapEditor.classList.add('hidden'));

  // Onboarding buttons
  if (mmObAddNode) mmObAddNode.addEventListener('click', function() {
    mmAddNode('concept');
    mmToggleOnboarding();
  });
  if (mmObTemplate) mmObTemplate.addEventListener('click', function() {
    mmOpenLibrary();
    setTimeout(() => {
      if (mmSbTemplates) mmSbTemplates.scrollIntoView({behavior:'smooth', block:'center'});
    }, 100);
  });

  // Canvas node search
  if (mmCvSearch) mmCvSearch.addEventListener('input', mmRenderCvNodeList);

  // Node editor
  if (mmNodeSave) mmNodeSave.addEventListener('click', mmSaveNode);
  if (mmNodeDelete) mmNodeDelete.addEventListener('click', function() { if (mmEditNodeId) mmDeleteNode(mmEditNodeId); });
  if (mmNodeEditorClose) mmNodeEditorClose.addEventListener('click', () => { mmNodeEditor.classList.add('hidden'); mmEditNodeId = null; });
  if (mmNodeLabel) mmNodeLabel.addEventListener('keydown', function(e) { if (e.key === 'Enter') mmSaveNode(); });

  // Zoom
  if (mmZoomIn) mmZoomIn.addEventListener('click', mmZoomInFn);
  if (mmZoomOut) mmZoomOut.addEventListener('click', mmZoomOutFn);
  if (mmZoomFit) mmZoomFit.addEventListener('click', mmZoomFitFn);
  if (mmZoomIn2) mmZoomIn2.addEventListener('click', mmZoomInFn);
  if (mmZoomOut2) mmZoomOut2.addEventListener('click', mmZoomOutFn);
  if (mmZoomFit2) mmZoomFit2.addEventListener('click', mmZoomFitFn);

  // Undo/Redo
  if (mmUndoBtn) mmUndoBtn.addEventListener('click', mmUndo);
  if (mmRedoBtn) mmRedoBtn.addEventListener('click', mmRedo);

  // Fullscreen
  if (mmFullscreenBtn) mmFullscreenBtn.addEventListener('click', function() {
    mmCanvasContainer.classList.toggle('fullscreen');
    this.querySelector('i').className = mmCanvasContainer.classList.contains('fullscreen') ? 'fas fa-compress' : 'fas fa-expand';
  });

  // AI Panel
  if (mmAiPanelBtn) mmAiPanelBtn.addEventListener('click', function() {
    mmAiSidebar.classList.toggle('hidden');
    if (!mmAiSidebar.classList.contains('hidden')) mmAiInput.focus();
  });
  if (mmAiClose) mmAiClose.addEventListener('click', () => mmAiSidebar.classList.add('hidden'));
  if (mmAiBody) mmAiBody.addEventListener('click', function(e) {
    const btn = e.target.closest('.mm-ai-action');
    if (btn) mmAiAction(btn.dataset.ai);
  });
  if (mmAiSend) mmAiSend.addEventListener('click', function() {
    const q = mmAiInput.value.trim();
    if (!q) return;
    mmAiChat(q);
    mmAiInput.value = '';
  });
  if (mmAiInput) mmAiInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { mmAiSend.click(); }
  });

  // === CONTEXT PANEL ===
  function mmShowContextPanel(nodeId) {
    const map = mmGetCurrent();
    if (!map) return;
    const n = map.nodes.find(x => x.id === nodeId);
    if (!n) return;
    const color = mmNodeColors[n.type] || '#8ab4f8';
    const icon = mmNodeIcons[n.type] || 'fa-circle';
    mmCpIcon.style.background = color + '22';
    mmCpIcon.style.color = color;
    mmCpIcon.innerHTML = `<i class="fas ${icon}"></i>`;
    mmCpTitle.textContent = n.label;
    mmCpTitle.style.color = color;
    mmCpDesc.textContent = n.content || 'No additional details.';
    const connCount = map.edges.filter(e => e.from === n.id || e.to === n.id).length;
    const childCount = map.edges.filter(e => e.from === n.id).length;
    mmCpConnections.textContent = connCount;
    mmCpChildren.textContent = childCount;
    const relatedIds = new Set();
    map.edges.filter(e => e.from === n.id).forEach(e => relatedIds.add(e.to));
    map.edges.filter(e => e.to === n.id).forEach(e => relatedIds.add(e.from));
    mmCpRelated.innerHTML = relatedIds.size ? [...relatedIds].map(id => {
      const rn = map.nodes.find(x => x.id === id);
      return rn ? `<span class="mm-cp-chip" style="color:${mmNodeColors[rn.type]||'var(--t2)'}">${rn.label}</span>` : '';
    }).join('') : '<span style="font-size:12px;color:var(--t3)">No connections</span>';
    const suggestions = [
      `Try expanding "${n.label}" with sub-concepts to deepen this branch.`,
      `"${n.label}" could connect to ${map.nodes.filter(x => x.id !== n.id && !relatedIds.has(x.id)).slice(0,2).map(x => '"'+x.label+'"').join(' and ') || 'other nodes'} for a richer map.`,
      `Add a resource node linked to "${n.label}" to provide learning materials.`
    ];
    mmCpAi.textContent = suggestions[Math.floor(Math.random() * suggestions.length)];
    mmContextPanel.classList.add('open');
  }
  if (mmCpClose) mmCpClose.addEventListener('click', function() { mmContextPanel.classList.remove('open'); });

  // === AI TYPING ANIMATION ===
  function mmAiShowTyping() {
    mmAiResponse.classList.remove('hidden');
    mmAiResponse.innerHTML = '<div class="mm-ai-typing"><span class="mm-ai-dot"></span><span class="mm-ai-dot"></span><span class="mm-ai-dot"></span></div>';
  }
  function mmAiShowResponse(text) {
    mmAiResponse.innerHTML = text;
  }
  const origMmAiAction = mmAiAction;
  mmAiAction = function(action) {
    const resp = mmAiResponses[action] || 'I\'ll help you with that!';
    mmAiShowTyping();
    setTimeout(function() { mmAiShowResponse(resp); }, 600 + Math.random() * 400);
  };
  const origMmAiChat = mmAiChat;
  mmAiChat = function(query) {
    const map = mmGetCurrent();
    const nodeCount = map ? map.nodes.length : 0;
    const edgeCount = map ? map.edges.length : 0;
    const q = query.toLowerCase();
    let response = '';
    if (q.includes('generate') || q.includes('create') || q.includes('mind map')) {
      response = 'I\'ll generate a mind map for you! Please tell me the topic and I\'ll create a structured map with key concepts, subtopics, and relationships.';
    } else if (q.includes('expand') || q.includes('add node')) {
      response = 'I can expand the selected node with sub-nodes. Which direction would you like to explore?';
    } else if (q.includes('explain') || q.includes('what is')) {
      response = 'Let me explain this concept. It\'s a key idea in your knowledge structure that connects to other related concepts in your map.';
    } else if (q.includes('connect') || q.includes('link') || q.includes('relation')) {
      response = `I see ${nodeCount} nodes with ${edgeCount} connections. I can suggest missing links between orphaned nodes to strengthen your knowledge graph.`;
    } else if (q.includes('gap') || q.includes('missing')) {
      response = 'Analyzing your map for knowledge gaps... I recommend adding prerequisite concepts and practical application nodes for a more complete learning path.';
    } else {
      response = `I'm your mind map AI assistant. Your current map has ${nodeCount} nodes and ${edgeCount} connections. I can help generate, expand, explain, connect, and analyze your mind maps. What would you like to do?`;
    }
    mmAiShowTyping();
    setTimeout(function() { mmAiShowResponse(response); }, 500 + Math.random() * 500);
  };

  // Map properties from library (right-click context - use dblclick)
  if (mmGrid) mmGrid.addEventListener('dblclick', function(e) {
    const card = e.target.closest('.mm-card');
    if (card) {
      mmOpenMap(card.dataset.id);
      setTimeout(mmOpenMapProperties, 100);
    }
  });

  // ═══════════════════════════════════════════════
  // PURCHASE PLANNER
  // ═══════════════════════════════════════════════

  var ppData = loadPPData();
  function loadPPData() {
    try {
      var d = JSON.parse(localStorage.getItem('gitanshos_pp'));
      if (d && d.purchases) return d;
    } catch(e) {}
    return {
      purchases: [
        {id:'pp1',name:'MacBook Pro M4',category:'technology',subcategory:'laptop',description:'High performance laptop for dev',priority:'must-have',purchaseType:'one-time',cost:199000,expectedDate:'2025-09-01',reason:'Current laptop slow',expectedBenefit:'2x dev speed',vendor:'Apple Store',link:'',image:'',tags:'work,productivity',stage:'wishlist',triggerEnabled:true,triggerType:'savings',triggerValue:150000,triggerCurrent:85000,createdAt:'2025-06-10',purchasedDate:null,currentValue:null,condition:null,warranty:'',invoice:'',replacementDate:null,rating:null,review:''},
        {id:'pp2',name:'Standing Desk',category:'workspace',subcategory:'desk',description:'Height adjustable standing desk',priority:'important',purchaseType:'one-time',cost:45000,expectedDate:'2025-07-15',reason:'Improve posture & productivity',expectedBenefit:'Better health + focus',vendor:'IKEA',link:'',image:'',tags:'work,health,ergonomics',stage:'research',triggerEnabled:true,triggerType:'savings',triggerValue:50000,triggerCurrent:32000,createdAt:'2025-06-08',purchasedDate:null,currentValue:null,condition:null,warranty:'',invoice:'',replacementDate:null,rating:null,review:''},
        {id:'pp3',name:'Sony WH-1000XM6',category:'lifestyle',subcategory:'headphones',description:'Noise cancelling headphones',priority:'nice-to-have',purchaseType:'one-time',cost:28000,expectedDate:'2025-08-01',reason:'Focus in noisy environment',expectedBenefit:'Deep work anywhere',vendor:'Amazon',link:'',image:'',tags:'productivity,music,focus',stage:'compare',triggerEnabled:false,triggerType:'savings',triggerValue:30000,triggerCurrent:12000,createdAt:'2025-06-05',purchasedDate:null,currentValue:null,condition:null,warranty:'',invoice:'',replacementDate:null,rating:null,review:''},
        {id:'pp4',name:'DSA Course Bundle',category:'learning',subcategory:'course',description:'Advanced DSA & algorithms course',priority:'important',purchaseType:'one-time',cost:12000,expectedDate:'2025-06-20',reason:'Career growth & interviews',expectedBenefit:'Strong DSA fundamentals',vendor:'Udemy',link:'',image:'',tags:'learning,career,dsa',stage:'approved',triggerEnabled:false,triggerType:'date',triggerValue:0,triggerCurrent:0,createdAt:'2025-06-01',purchasedDate:null,currentValue:null,condition:null,warranty:'',invoice:'',replacementDate:null,rating:null,review:''},
        {id:'pp5',name:'Gym Equipment Set',category:'lifestyle',subcategory:'fitness',description:'Home gym setup with dumbbells & bench',priority:'must-have',purchaseType:'one-time',cost:35000,expectedDate:'2025-07-01',reason:'Consistent home workout',expectedBenefit:'Health & energy',vendor:'Amazon',link:'',image:'',tags:'health,fitness,gym',stage:'purchased',triggerEnabled:false,triggerType:'savings',triggerValue:0,triggerCurrent:0,createdAt:'2025-05-20',purchasedDate:'2025-06-01',currentValue:32000,condition:'excellent',warranty:'1 year',invoice:'INV-001',replacementDate:'2028-06-01',rating:5,review:'Great quality, using daily'}
      ],
      goals: [
        {id:'pg1',name:'Travel to Japan',category:'travel',cost:300000,saved:45000,status:'planning',targetDate:'2027-03-01',description:'Experience Japanese culture, visit Tokyo & Kyoto',createdAt:'2025-06-01'},
        {id:'pg2',name:'Learn to Fly a Plane',category:'career',cost:500000,saved:25000,status:'dream',targetDate:'2028-06-01',description:'Get a private pilot license',createdAt:'2025-06-05'},
        {id:'pg3',name:'Start a Side Business',category:'career',cost:200000,saved:80000,status:'in-progress',targetDate:'2026-01-01',description:'Launch a SaaS product',createdAt:'2025-05-15'},
        {id:'pg4',name:'Marathon Training & Gear',category:'health',cost:50000,saved:50000,status:'achieved',targetDate:'2025-12-01',description:'Complete a full marathon with proper gear',createdAt:'2025-04-10'}
      ],
      financialState: {
        savings: 362000,
        emergencyFund: 85000,
        emergencyFundTarget: 150000,
        monthlyIncome: 215000,
        monthlyExpenses: 108000,
        investments: 780000,
      }
    };
  }
  function savePPData() { localStorage.setItem('gitanshos_pp', JSON.stringify(ppData)); }

  // Financial readiness calculation
  function calcReadiness() {
    var f = ppData.financialState;
    var efRatio = f.emergencyFund / f.emergencyFundTarget;
    var cashFlow = f.monthlyIncome - f.monthlyExpenses;
    var savingsRatio = f.savings / (f.monthlyExpenses * 6); // 6-month runway
    var investRatio = f.investments / (f.monthlyIncome * 12);

    var score = 0;
    score += Math.min(efRatio, 1) * 30;       // 0-30
    score += Math.min(cashFlow / f.monthlyIncome * 2, 1) * 25; // 0-25
    score += Math.min(savingsRatio, 1) * 25;  // 0-25
    score += Math.min(investRatio, 1) * 20;   // 0-20

    var grade = score >= 75 ? 'good' : score >= 45 ? 'fair' : 'poor';
    return { score: Math.round(score), grade: grade, efRatio: efRatio, cashFlow: cashFlow, savingsRatio: savingsRatio };
  }

  // Trigger status
  function getTriggerStatus(p) {
    if (!p.triggerEnabled) return { label: 'No trigger', pct: 100, status: 'ready' };
    var pct = Math.min(p.triggerCurrent / p.triggerValue * 100, 100);
    var status = pct >= 100 ? 'ready' : pct >= 50 ? 'waiting' : 'locked';
    return { label: pct >= 100 ? 'Ready to buy' : pct >= 50 ? 'Getting closer' : 'Saving up', pct: pct, status: status };
  }

  // Stage config
  var ppStages = [
    { key: 'wishlist', label: 'Wishlist', color: '#8ab4f8', icon: 'fa-heart' },
    { key: 'research', label: 'Research', color: '#64d2ff', icon: 'fa-magnifying-glass' },
    { key: 'compare', label: 'Compare', color: '#af52de', icon: 'fa-scale-balanced' },
    { key: 'review', label: 'Decision Review', color: '#ff9f0a', icon: 'fa-clipboard-check' },
    { key: 'approved', label: 'Approved', color: '#34c759', icon: 'fa-check-circle' },
    { key: 'purchased', label: 'Purchased', color: '#30d158', icon: 'fa-circle-check' },
  ];
  var ppStageKeys = ppStages.map(function(s) { return s.key; });

  // ---- RENDER FUNCTIONS ----

  function ppRender() {
    ppRenderDashboard();
    ppRenderPurchases();
    ppRenderWishlist();
    ppRenderGoals();
    ppRenderAssets();
  }

  function ppRenderDashboard() {
    var statsEl = $('#ppDashStats');
    if (!statsEl) return;
    var purchases = ppData.purchases;
    var totalPlanned = purchases.reduce(function(s, p) { return s + (p.stage !== 'purchased' ? p.cost : 0); }, 0);
    var totalSpent = purchases.reduce(function(s, p) { return s + (p.stage === 'purchased' ? p.cost : 0); }, 0);
    var approvedCost = purchases.reduce(function(s, p) { return s + (p.stage === 'approved' ? p.cost : 0); }, 0);
    var wishlistCount = purchases.filter(function(p) { return p.stage === 'wishlist'; }).length;
    var purchasedCount = purchases.filter(function(p) { return p.stage === 'purchased'; }).length;

    var goals = ppData.goals || [];
    var goalCount = goals.length;
    var achievedGoals = goals.filter(function(g) { return g.status === 'achieved'; }).length;
    var r = calcReadiness();
    statsEl.innerHTML =
      '<div class="pp-stat-card"><i class="fas fa-cart-shopping pp-stat-icon"></i><span class="pp-stat-val">' + purchases.length + '</span><span class="pp-stat-lbl">Total Plans</span></div>' +
      '<div class="pp-stat-card"><i class="fas fa-indian-rupee-sign pp-stat-icon"></i><span class="pp-stat-val">₹' + fmt(totalPlanned) + '</span><span class="pp-stat-lbl">Planned Spend</span></div>' +
      '<div class="pp-stat-card success"><i class="fas fa-check-circle pp-stat-icon"></i><span class="pp-stat-val">₹' + fmt(totalSpent) + '</span><span class="pp-stat-lbl">Total Spent</span></div>' +
      '<div class="pp-stat-card ' + (approvedCost > 0 ? 'warn' : '') + '"><i class="fas fa-clock pp-stat-icon"></i><span class="pp-stat-val">₹' + fmt(approvedCost) + '</span><span class="pp-stat-lbl">Approved Pending</span></div>' +
      '<div class="pp-stat-card"><i class="fas fa-heart pp-stat-icon"></i><span class="pp-stat-val">' + wishlistCount + '</span><span class="pp-stat-lbl">In Wishlist</span></div>' +
      '<div class="pp-stat-card"><i class="fas fa-flag-checkered pp-stat-icon"></i><span class="pp-stat-val">' + goalCount + '</span><span class="pp-stat-lbl">Life Goals</span></div>' +
      '<div class="pp-stat-card success"><i class="fas fa-box pp-stat-icon"></i><span class="pp-stat-val">' + purchasedCount + '</span><span class="pp-stat-lbl">Purchased</span></div>';

    // Readiness
    var readinessEl = $('#ppReadiness');
    if (readinessEl) {
      var factors = [
        { label: 'Emergency Fund', pct: Math.round(r.efRatio * 100), status: r.efRatio >= 0.8 ? 'good' : r.efRatio >= 0.5 ? 'fair' : 'poor' },
        { label: 'Cash Flow Health', pct: Math.round(Math.min(r.cashFlow / r.financialState.monthlyIncome * 100, 100)), status: r.cashFlow > 0 ? 'good' : 'poor' },
        { label: 'Savings Runway', pct: Math.round(Math.min(r.savingsRatio * 100, 100)), status: r.savingsRatio >= 0.6 ? 'good' : r.savingsRatio >= 0.3 ? 'fair' : 'poor' },
      ];
      readinessEl.innerHTML =
        '<div class="pp-readiness-score ' + r.grade + '">' + r.score + '<span style="font-size:14px;font-weight:400;color:var(--t3)">/100</span></div>' +
        '<div class="pp-readiness-bar"><div class="pp-readiness-bar-fill ' + r.grade + '" style="width:' + r.score + '%"></div></div>' +
        '<div class="pp-readiness-factors">' +
        factors.map(function(f) { return '<div class="pp-readiness-factor"><span>' + f.label + '</span><span class="' + f.status + '">' + f.pct + '%</span></div>'; }).join('') +
        '</div>';
    }

    // Pipeline
    var pipelineEl = $('#ppPipeline');
    if (pipelineEl) {
      pipelineEl.innerHTML = ppStages.filter(function(s) { return s.key !== 'purchased'; }).map(function(s) {
        var count = purchases.filter(function(p) { return p.stage === s.key; }).length;
        return '<div class="pp-pipeline-item"><span class="pp-pl-dot" style="background:' + s.color + '"></span><span class="pp-pl-label">' + s.label + '</span><span class="pp-pl-count ' + (count > 0 ? 'has-items' : '') + '">' + count + '</span></div>';
      }).join('');
    }

    // Upcoming
    var upcomingEl = $('#ppUpcoming');
    if (upcomingEl) {
      var sorted = purchases.filter(function(p) { return p.expectedDate && p.stage !== 'purchased'; }).sort(function(a, b) { return new Date(a.expectedDate) - new Date(b.expectedDate); }).slice(0, 5);
      if (sorted.length === 0) {
        upcomingEl.innerHTML = '<div style="padding:16px;text-align:center;color:var(--t3);font-size:13px">No upcoming purchases planned</div>';
      } else {
        upcomingEl.innerHTML = sorted.map(function(p) {
          return '<div class="pp-upcoming-item"><span class="pp-up-name">' + esc(p.name) + '</span><span class="pp-up-cost">₹' + fmt(p.cost) + '</span><span class="pp-up-date">' + formatDate(p.expectedDate) + '</span></div>';
        }).join('');
      }
    }

    // Category breakdown
    var catEl = $('#ppCatBreakdown');
    if (catEl) {
      var cats = {};
      purchases.forEach(function(p) {
        if (!cats[p.category]) cats[p.category] = { count: 0, cost: 0 };
        cats[p.category].count++;
        cats[p.category].cost += p.cost;
      });
      catEl.innerHTML = Object.keys(cats).map(function(c) {
        return '<div class="pp-cat-item"><span class="pp-cat-count">' + cats[c].count + '</span>' + c.charAt(0).toUpperCase() + c.slice(1) + '<span class="pp-cat-cost">₹' + fmt(cats[c].cost) + '</span></div>';
      }).join('');
    }
  }

  function ppRenderPurchases(filter) {
    var grid = $('#ppGrid');
    if (!grid) return;
    var purchases = ppData.purchases;
    var searchVal = $('#ppSearch') ? $('#ppSearch').value.toLowerCase() : '';
    var stageVal = $('#ppStageFilter') ? $('#ppStageFilter').value : 'all';

    purchases = purchases.filter(function(p) {
      if (stageVal !== 'all' && p.stage !== stageVal) return false;
      if (searchVal && p.name.toLowerCase().indexOf(searchVal) === -1 && p.tags.toLowerCase().indexOf(searchVal) === -1) return false;
      return true;
    });

    if (purchases.length === 0) {
      grid.innerHTML = '<div style="padding:24px;text-align:center;color:var(--t3)">No purchases found. Add your first purchase!</div>';
      return;
    }
    grid.innerHTML = purchases.map(function(p) {
      var ts = getTriggerStatus(p);
      var stageObj = ppStages.filter(function(s) { return s.key === p.stage; })[0] || ppStages[0];
      var nextStageIdx = ppStageKeys.indexOf(p.stage) + 1;
      var nextStage = nextStageIdx < ppStageKeys.length ? ppStageKeys[nextStageIdx] : null;
      var prevStageIdx = ppStageKeys.indexOf(p.stage) - 1;
      var prevStage = prevStageIdx >= 0 ? ppStageKeys[prevStageIdx] : null;

      return '<div class="pp-card">' +
        '<div class="pp-card-h"><span class="pp-card-name">' + esc(p.name) + '</span><span class="pp-card-cost">₹' + fmt(p.cost) + '</span></div>' +
        '<div class="pp-card-meta"><span class="pp-stage-badge ' + p.stage + '">' + stageObj.label + '</span><span class="pp-priority-badge ' + p.priority + '">' + p.priority.replace(/-/g, ' ') + '</span></div>' +
        '<div class="pp-card-desc">' + esc(p.description || '') + '</div>' +
        '<div class="pp-card-trigger">' +
          '<div style="display:flex;justify-content:space-between;font-size:10px;color:var(--t3)"><span>' + (p.triggerEnabled ? '₹' + fmt(p.triggerCurrent) + ' / ₹' + fmt(p.triggerValue) : 'No savings trigger') + '</span><span>' + ts.label + '</span></div>' +
          (p.triggerEnabled ? '<div class="pp-trigger-bar"><div class="pp-trigger-bar-fill ' + ts.status + '" style="width:' + ts.pct + '%"></div></div>' : '') +
        '</div>' +
        '<div class="pp-card-actions">' +
          (prevStage ? '<button class="pp-btn-stage" data-pp-action="stage" data-pp-id="' + p.id + '" data-pp-to="' + prevStage + '"><i class="fas fa-chevron-left"></i></button>' : '') +
          (nextStage ? '<button class="pp-btn-stage" data-pp-action="stage" data-pp-id="' + p.id + '" data-pp-to="' + nextStage + '"><i class="fas fa-chevron-right"></i></button>' : '') +
          '<button class="pp-btn-edit" data-pp-action="edit" data-pp-id="' + p.id + '"><i class="fas fa-pen"></i></button>' +
          '<button class="pp-btn-del" data-pp-action="delete" data-pp-id="' + p.id + '"><i class="fas fa-trash"></i></button>' +
        '</div></div>';
    }).join('');
  }

  function ppRenderWishlist() {
    var grid = $('#ppWishGrid');
    if (!grid) return;
    var items = ppData.purchases.filter(function(p) { return p.stage === 'wishlist'; });
    if (items.length === 0) {
      grid.innerHTML = '<div style="padding:24px;text-align:center;color:var(--t3)">Your wishlist is empty. Add items you dream about!</div>';
      return;
    }
    grid.innerHTML = items.map(function(p) {
      return '<div class="pp-card">' +
        '<div class="pp-card-h"><span class="pp-card-name">' + esc(p.name) + '</span><span class="pp-card-cost">₹' + fmt(p.cost) + '</span></div>' +
        '<div class="pp-card-meta"><span class="pp-priority-badge ' + p.priority + '">' + p.priority.replace(/-/g, ' ') + '</span></div>' +
        '<div class="pp-card-desc">' + esc(p.description || 'No description') + '</div>' +
        '<div class="pp-card-actions">' +
          '<button class="pp-btn-stage" data-pp-action="stage" data-pp-id="' + p.id + '" data-pp-to="research">Start Research <i class="fas fa-chevron-right"></i></button>' +
          '<button class="pp-btn-edit" data-pp-action="edit" data-pp-id="' + p.id + '"><i class="fas fa-pen"></i></button>' +
          '<button class="pp-btn-del" data-pp-action="delete" data-pp-id="' + p.id + '"><i class="fas fa-trash"></i></button>' +
        '</div></div>';
    }).join('');
  }

  function ppRenderGoals() {
    var grid = $('#ppGoalGrid');
    if (!grid) return;
    var goals = ppData.goals;
    if (goals.length === 0) {
      grid.innerHTML = '<div style="padding:24px;text-align:center;color:var(--t3)">No goals yet. Add a life goal that needs money!</div>';
      return;
    }
    var catIcons = { travel:'fa-plane', education:'fa-graduation-cap', lifestyle:'fa-star', health:'fa-heart-pulse', career:'fa-briefcase', family:'fa-people-group', financial:'fa-coins', other:'fa-bullseye' };
    grid.innerHTML = goals.map(function(g) {
      var pct = Math.min(g.saved / g.cost * 100, 100);
      var progressClass = g.status === 'achieved' ? 'achieved' : pct >= 75 ? 'high' : pct >= 30 ? 'medium' : 'low';
      var statusLabel = g.status === 'dream' ? 'Dream' : g.status === 'planning' ? 'Planning' : g.status === 'in-progress' ? 'In Progress' : 'Achieved';
      return '<div class="pp-goal-card">' +
        '<div class="pp-goal-icon"><i class="fas ' + (catIcons[g.category] || 'fa-bullseye') + '"></i></div>' +
        '<div class="pp-goal-name">' + esc(g.name) + '</div>' +
        (g.description ? '<div class="pp-goal-desc">' + esc(g.description) + '</div>' : '') +
        '<div class="pp-goal-cost" style="color:' + (g.status === 'achieved' ? '#34c759' : 'var(--a)') + '">₹' + fmt(g.cost) + '</div>' +
        '<div class="pp-goal-meta"><span class="pp-goal-status ' + g.status + '">' + statusLabel + '</span>' +
        '<span class="pp-goal-date"><i class="far fa-calendar"></i> ' + (g.targetDate ? formatDate(g.targetDate) : 'No target') + '</span></div>' +
        '<div class="pp-goal-progress">' +
          '<div style="display:flex;justify-content:space-between;font-size:10px;color:var(--t3)"><span>₹' + fmt(g.saved) + ' saved</span><span>' + Math.round(pct) + '%</span></div>' +
          '<div class="pp-goal-progress-bar"><div class="pp-goal-progress-fill ' + progressClass + '" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        '<div class="pp-goal-actions">' +
          (g.status !== 'achieved' ? '<button class="pp-goal-add-savings" data-ppgoal-action="add-savings" data-ppgoal-id="' + g.id + '"><i class="fas fa-plus"></i> Add Savings</button>' : '') +
          '<button class="pp-goal-edit" data-ppgoal-action="edit" data-ppgoal-id="' + g.id + '"><i class="fas fa-pen"></i></button>' +
          '<button class="pp-goal-del" data-ppgoal-action="delete" data-ppgoal-id="' + g.id + '"><i class="fas fa-trash"></i></button>' +
        '</div></div>';
    }).join('');
  }

  function ppRenderAssets() {
    var grid = $('#ppAssetGrid');
    if (!grid) return;
    var items = ppData.purchases.filter(function(p) { return p.stage === 'purchased'; });
    if (items.length === 0) {
      grid.innerHTML = '<div style="padding:24px;text-align:center;color:var(--t3)">No purchased assets tracked yet.</div>';
      return;
    }
    grid.innerHTML = items.map(function(p) {
      var deprec = p.currentValue != null ? Math.round((p.currentValue / p.cost) * 100) : 100;
      var condLabel = p.condition === 'excellent' ? 'Excellent' : p.condition === 'good' ? 'Good' : p.condition === 'fair' ? 'Fair' : 'Poor';
      return '<div class="pp-card">' +
        '<div class="pp-card-h"><span class="pp-card-name">' + esc(p.name) + '</span><span class="pp-card-cost">₹' + fmt(p.currentValue || p.cost) + '</span></div>' +
        '<div class="pp-card-meta"><span class="pp-stage-badge purchased">Owned</span>' +
        (p.condition ? '<span class="pp-priority-badge" style="background:rgba(52,199,89,0.1);color:#34c759">' + condLabel + '</span>' : '') +
        '</div>' +
        '<div class="pp-card-desc">Purchased: ' + formatDate(p.purchasedDate) + ' | Warranty: ' + (p.warranty || 'N/A') + '</div>' +
        '<div class="pp-card-trigger"><div style="font-size:10px;color:var(--t3)">Value Retention: ' + deprec + '%</div>' +
        '<div class="pp-trigger-bar"><div class="pp-trigger-bar-fill ready" style="width:' + deprec + '%"></div></div></div>' +
        '<div class="pp-card-actions">' +
          '<button class="pp-btn-edit" data-pp-action="edit" data-pp-id="' + p.id + '"><i class="fas fa-pen"></i></button>' +
          '<button class="pp-btn-del" data-pp-action="delete" data-pp-id="' + p.id + '"><i class="fas fa-trash"></i></button>' +
        '</div></div>';
    }).join('');
  }

  // Advisor
  function ppAdvisorRespond(query) {
    var msgsEl = $('#ppAdvisorMsgs');
    if (!msgsEl) return;
    var q = query.toLowerCase();
    var purchases = ppData.purchases;
    var f = ppData.financialState;
    var r = calcReadiness();
    var response = '';

    if (q.indexOf('macbook') >= 0 || (q.indexOf('pro') >= 0 && q.indexOf('buy') >= 0)) {
      var mb = purchases.filter(function(p) { return p.name.toLowerCase().indexOf('macbook') >= 0; })[0];
      if (mb) {
        var ts = getTriggerStatus(mb);
        response = '**MacBook Pro M4 (₹1,99,000)**\n\n' +
          'Current savings progress: ₹' + fmt(mb.triggerCurrent) + ' / ₹' + fmt(mb.triggerValue) + ' (' + Math.round(ts.pct) + '%)\n' +
          'Readiness Score: ' + r.score + '/100 (' + r.grade.toUpperCase() + ')\n\n' +
          '**Analysis:**\n' +
          (ts.pct >= 100 ? '✅ You\'ve met your savings target! This is a good time to buy if it\'s a high priority.' :
           ts.pct >= 50 ? '⚠️ You\'re halfway there. At your current savings rate (₹' + fmt(Math.max(f.monthlyIncome - f.monthlyExpenses, 0)) + '/mo free cash flow), you\'ll reach the target in ~' + Math.max(1, Math.round((mb.triggerValue - mb.triggerCurrent) / Math.max(f.monthlyIncome - f.monthlyExpenses, 1))) + ' months.' :
           '🔴 Still in early saving phase. Consider setting aside ₹' + fmt(Math.round(mb.triggerValue / 6)) + '/mo to reach your goal in 6 months.') + '\n\n' +
          (r.grade === 'good' ? 'Your financial readiness is strong. This purchase is manageable.' :
           r.grade === 'fair' ? 'Your readiness is moderate. Consider building emergency fund first.' :
           'Your finances need strengthening before major purchases.');
      } else {
        response = 'I don\'t see a MacBook Pro in your purchase plans. Add one using the "New Purchase" button!';
      }
    } else if (q.indexOf('afford') >= 0 || q.indexOf('budget') >= 0 || q.indexOf('this month') >= 0) {
      var freeCash = f.monthlyIncome - f.monthlyExpenses;
      var safeAmount = freeCash * 0.3;
      response = '**Monthly Affordability Check**\n\n' +
        'Income: ₹' + fmt(f.monthlyIncome) + '/mo\n' +
        'Expenses: ₹' + fmt(f.monthlyExpenses) + '/mo\n' +
        'Free Cash Flow: ₹' + fmt(freeCash) + '/mo\n\n' +
        '💰 **You can safely spend ~₹' + fmt(Math.round(safeAmount)) + '** this month without impacting savings.\n\n' +
        'For larger purchases, use the savings trigger system to plan ahead.\n\n' +
        'Emergency fund status: ₹' + fmt(f.emergencyFund) + ' / ₹' + fmt(f.emergencyFundTarget) + ' (' + Math.round(r.efRatio * 100) + '%)';
    } else if (q.indexOf('readiness') >= 0 || q.indexOf('ready') >= 0) {
      response = '**Purchase Readiness Report**\n\n' +
        'Overall Score: **' + r.score + '/100** (' + r.grade.toUpperCase() + ')\n\n' +
        'Factors:\n' +
        '- Emergency Fund: ₹' + fmt(f.emergencyFund) + ' / ₹' + fmt(f.emergencyFundTarget) + ' (' + Math.round(r.efRatio * 100) + '%) — ' + (r.efRatio >= 0.8 ? '✅ Good' : r.efRatio >= 0.5 ? '⚠️ Fair' : '🔴 Low') + '\n' +
        '- Cash Flow: ₹' + fmt(r.cashFlow) + '/mo — ' + (r.cashFlow > 0 ? '✅ Positive' : '🔴 Negative') + '\n' +
        '- Savings Runway: ' + Math.round(r.savingsRatio * 100) + '% — ' + (r.savingsRatio >= 0.6 ? '✅ Strong' : r.savingsRatio >= 0.3 ? '⚠️ Adequate' : '🔴 Weak') + '\n\n' +
        (r.grade === 'good' ? '✅ Your finances are healthy enough for planned purchases.' :
         r.grade === 'fair' ? '⚠️ Consider improving emergency fund before major purchases.' :
         '🔴 Focus on building savings and emergency fund first.');
    } else if (q.indexOf('prioritize') >= 0 || q.indexOf('priority') >= 0) {
      var sorted = purchases.filter(function(p) { return p.stage !== 'purchased'; }).sort(function(a, b) {
        var pr = { 'must-have': 0, 'important': 1, 'nice-to-have': 2, 'luxury': 3, 'dream': 4 };
        return (pr[a.priority] || 99) - (pr[b.priority] || 99);
      });
      response = '**Purchase Priority Recommendation**\n\n' +
        sorted.slice(0, 5).map(function(p, i) {
          return (i + 1) + '. **' + p.name + '** (₹' + fmt(p.cost) + ') — ' + p.priority.replace(/-/g, ' ') + ' [' + p.stage + ']';
        }).join('\n') + '\n\n' +
        '💡 **Tip:** Focus on "Must Have" items first. Use the pipeline to move items from Wishlist → Research → Approved.';
    } else {
      response = 'I\'m your Purchase Advisor. Here\'s what I can help with:\n\n' +
        '🔹 "Should I buy [item]?" — Get purchase analysis\n' +
        '🔹 "What can I afford this month?" — Budget check\n' +
        '🔹 "Analyze my purchase readiness" — Financial health\n' +
        '🔹 "What should I prioritize?" — Priority ranking\n\n' +
        '📊 **Quick Stats:**\n' +
        '• ' + purchases.length + ' purchase plans\n' +
        '• Total planned: ₹' + fmt(purchases.reduce(function(s, p) { return s + (p.stage !== 'purchased' ? p.cost : 0); }, 0)) + '\n' +
        '• Readiness Score: ' + r.score + '/100';
    }

    var userMsg = document.createElement('div');
    userMsg.className = 'pp-advisor-msg user';
    userMsg.innerHTML = '<i class="fas fa-user"></i><span>' + esc(query) + '</span>';
    msgsEl.appendChild(userMsg);

    setTimeout(function() {
      var botMsg = document.createElement('div');
      botMsg.className = 'pp-advisor-msg advisor';
      botMsg.innerHTML = '<i class="fas fa-robot"></i><span>' + response.replace(/\n/g, '<br>') + '</span>';
      msgsEl.appendChild(botMsg);
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }, 300);
  }

  // Helpers
  function fmt(n) { return n.toLocaleString('en-IN'); }
  function esc(s) { if (!s) return ''; return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function formatDate(d) {
    if (!d) return '';
    var dt = new Date(d);
    return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // ---- EVENT BINDING ----

  var ppOuter = $('#ppOuter');
  var ppShowBtn = $('#ppShowBtn');
  var ppHideBtn = $('#ppHideBtn');

  function ppOpen() {
    if (ppOuter) { ppOuter.style.display = 'block'; }
    ppRender();
  }
  function ppClose() {
    if (ppOuter) { ppOuter.style.display = 'none'; }
  }

  if (ppShowBtn) ppShowBtn.addEventListener('click', ppOpen);
  if (ppHideBtn) ppHideBtn.addEventListener('click', ppClose);

  // Tabs
  var ppTabs = $$('.pp-tab');
  ppTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      ppTabs.forEach(function(t) { t.classList.remove('active'); });
      this.classList.add('active');
      var target = this.dataset.pptab;
      $$('.pp-view').forEach(function(v) { v.classList.remove('active'); });
      var tv = $('.pp-view[data-ppview="' + target + '"]');
      if (tv) tv.classList.add('active');
      if (target === 'dashboard') ppRenderDashboard();
      if (target === 'purchases') ppRenderPurchases();
      if (target === 'wishlist') ppRenderWishlist();
      if (target === 'goals') ppRenderGoals();
      if (target === 'assets') ppRenderAssets();
    });
  });

  // Search/filter
  var ppSearch = $('#ppSearch');
  var ppStageFilter = $('#ppStageFilter');
  function ppFilterChange() { ppRenderPurchases(); }
  if (ppSearch) ppSearch.addEventListener('input', ppFilterChange);
  if (ppStageFilter) ppStageFilter.addEventListener('change', ppFilterChange);

  // Editor overlay
  var ppOverlay = $('#ppOverlay');
  var ppOverlayClose = $('#ppOverlayClose');
  var ppFCancel = $('#ppFCancel');
  var ppFSave = $('#ppFSave');
  var ppEditId = null;

  function ppOpenEditor(p) {
    ppEditId = p ? p.id : null;
    $('#ppOverlayTitle').textContent = p ? 'Edit Purchase' : 'New Purchase';
    $('#ppFName').value = p ? p.name : '';
    $('#ppFCost').value = p ? p.cost : '';
    $('#ppFCat').value = p ? p.category : 'technology';
    $('#ppFPriority').value = p ? p.priority : 'nice-to-have';
    $('#ppFType').value = p ? p.purchaseType : 'one-time';
    $('#ppFDate').value = p ? p.expectedDate : '';
    $('#ppFVendor').value = p ? p.vendor : '';
    $('#pFLink').value = p ? p.link : '';
    $('#ppFDesc').value = p ? p.description : '';
    $('#ppFReason').value = p ? p.reason : '';
    $('#ppFBenefit').value = p ? p.expectedBenefit : '';
    $('#ppFTags').value = p ? p.tags : '';
    $('#ppFStage').value = p ? p.stage : 'wishlist';
    $('#ppFTriggerEnabled').checked = p ? p.triggerEnabled : false;
    $('#ppFTriggerType').value = p ? p.triggerType : 'savings';
    $('#ppFTriggerVal').value = p ? p.triggerValue : '';
    if (ppOverlay) ppOverlay.classList.remove('hidden');
  }

  function ppSavePurchase() {
    var name = $('#ppFName').value.trim();
    var cost = parseFloat($('#ppFCost').value);
    if (!name || !cost) { alert('Name and Cost are required'); return; }
    var obj = {
      id: ppEditId || 'pp' + Date.now(),
      name: name,
      category: $('#ppFCat').value,
      subcategory: '',
      description: $('#ppFDesc').value.trim(),
      priority: $('#ppFPriority').value,
      purchaseType: $('#ppFType').value,
      cost: cost,
      expectedDate: $('#ppFDate').value,
      reason: $('#ppFReason').value.trim(),
      expectedBenefit: $('#ppFBenefit').value.trim(),
      vendor: $('#ppFVendor').value.trim(),
      link: $('#pFLink').value.trim(),
      image: '',
      tags: $('#ppFTags').value.trim(),
      stage: $('#ppFStage').value,
      triggerEnabled: $('#ppFTriggerEnabled').checked,
      triggerType: $('#ppFTriggerType').value,
      triggerValue: parseFloat($('#ppFTriggerVal').value) || 0,
      triggerCurrent: 0,
      createdAt: new Date().toISOString().slice(0,10),
      purchasedDate: null,
      currentValue: null,
      condition: null,
      warranty: '',
      invoice: '',
      replacementDate: null,
      rating: null,
      review: ''
    };
    if (ppEditId) {
      var idx = ppData.purchases.findIndex(function(p) { return p.id === ppEditId; });
      if (idx >= 0) {
        var old = ppData.purchases[idx];
        // Preserve fields not in form
        obj.triggerCurrent = old.triggerCurrent;
        obj.createdAt = old.createdAt;
        obj.purchasedDate = old.purchasedDate;
        obj.currentValue = old.currentValue;
        obj.condition = old.condition;
        obj.warranty = old.warranty;
        obj.invoice = old.invoice;
        obj.replacementDate = old.replacementDate;
        obj.rating = old.rating;
        obj.review = old.review;
        obj.image = old.image;
        obj.subcategory = old.subcategory;
        ppData.purchases[idx] = obj;
      }
    } else {
      ppData.purchases.push(obj);
    }
    savePPData();
    if (ppOverlay) ppOverlay.classList.add('hidden');
    ppRender();
    var activeTab = $('.pp-tab.active');
    if (activeTab && activeTab.dataset.pptab === 'purchases') ppRenderPurchases();
  }

  function ppDeletePurchase(id) {
    if (!confirm('Delete this purchase plan?')) return;
    ppData.purchases = ppData.purchases.filter(function(p) { return p.id !== id; });
    savePPData();
    ppRender();
  }

  function ppAdvanceStage(id, to) {
    var p = ppData.purchases.filter(function(p) { return p.id === id; })[0];
    if (p) {
      p.stage = to;
      if (to === 'purchased' && !p.purchasedDate) {
        p.purchasedDate = new Date().toISOString().slice(0,10);
        p.currentValue = p.cost;
        p.condition = 'excellent';
      }
      savePPData();
      ppRender();
    }
  }

  // Delegated events on pp grids
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('[data-pp-action]');
    if (!btn) return;
    var action = btn.dataset.ppAction;
    var id = btn.dataset.ppId;
    if (action === 'edit') { var p = ppData.purchases.filter(function(x) { return x.id === id; })[0]; if (p) ppOpenEditor(p); }
    else if (action === 'delete') ppDeletePurchase(id);
    else if (action === 'stage') { var to = btn.dataset.ppTo; if (to) ppAdvanceStage(id, to); }
  });

  // ---- GOAL EDITOR ----
  var ppGoalOverlay = $('#ppGoalOverlay');
  var ppGoalOverlayClose = $('#ppGoalOverlayClose');
  var ppGFCancel = $('#ppGFCancel');
  var ppGFSave = $('#ppGFSave');
  var ppGoalEditId = null;

  function ppOpenGoalEditor(g) {
    ppGoalEditId = g ? g.id : null;
    $('#ppGoalOverlayTitle').textContent = g ? 'Edit Goal' : 'New Goal';
    $('#ppGFName').value = g ? g.name : '';
    $('#ppGFCost').value = g ? g.cost : '';
    $('#ppGFCat').value = g ? g.category : 'travel';
    $('#ppGFDate').value = g ? g.targetDate : '';
    $('#ppGFDesc').value = g ? g.description : '';
    if (ppGoalOverlay) ppGoalOverlay.classList.remove('hidden');
  }

  function ppSaveGoal() {
    var name = $('#ppGFName').value.trim();
    var cost = parseFloat($('#ppGFCost').value);
    if (!name || !cost) { alert('Goal name and estimated cost are required'); return; }
    var obj = {
      id: ppGoalEditId || 'pg' + Date.now(),
      name: name,
      category: $('#ppGFCat').value,
      cost: cost,
      targetDate: $('#ppGFDate').value,
      description: $('#ppGFDesc').value.trim(),
      saved: 0,
      status: 'dream',
      createdAt: new Date().toISOString().slice(0,10)
    };
    if (ppGoalEditId) {
      var idx = ppData.goals.findIndex(function(g) { return g.id === ppGoalEditId; });
      if (idx >= 0) {
        obj.saved = ppData.goals[idx].saved || 0;
        obj.status = ppData.goals[idx].status || 'dream';
        obj.createdAt = ppData.goals[idx].createdAt;
        ppData.goals[idx] = obj;
      }
    } else {
      ppData.goals.push(obj);
    }
    savePPData();
    if (ppGoalOverlay) ppGoalOverlay.classList.add('hidden');
    ppRenderGoals();
  }

  function ppDeleteGoal(id) {
    if (!confirm('Delete this goal?')) return;
    ppData.goals = ppData.goals.filter(function(g) { return g.id !== id; });
    savePPData();
    ppRenderGoals();
  }

  function ppAddSavingsToGoal(id) {
    var g = ppData.goals.filter(function(x) { return x.id === id; })[0];
    if (!g) return;
    var amt = prompt('How much savings to add to "' + g.name + '"? (₹)', '1000');
    if (!amt) return;
    var num = parseFloat(amt);
    if (isNaN(num) || num <= 0) { alert('Enter a valid amount'); return; }
    g.saved = (g.saved || 0) + num;
    if (g.saved >= g.cost) g.status = 'achieved';
    else if (g.status === 'dream' && g.saved > 0) g.status = 'planning';
    savePPData();
    ppRenderGoals();
  }

  // Goal delegated events
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('[data-ppgoal-action]');
    if (!btn) return;
    var action = btn.dataset.ppgoalAction;
    var id = btn.dataset.ppgoalId;
    if (action === 'edit') { var g = ppData.goals.filter(function(x) { return x.id === id; })[0]; if (g) ppOpenGoalEditor(g); }
    else if (action === 'delete') ppDeleteGoal(id);
    else if (action === 'add-savings') ppAddSavingsToGoal(id);
  });

  // New purchase buttons
  var ppNewBtn = $('#ppNewBtn');
  var ppWishBtn = $('#ppWishBtn');
  var ppAssetBtn = $('#ppAssetBtn');
  if (ppNewBtn) ppNewBtn.addEventListener('click', function() { ppOpenEditor(null); });
  if (ppWishBtn) ppWishBtn.addEventListener('click', function() { ppOpenEditor(null); });
  if (ppAssetBtn) ppAssetBtn.addEventListener('click', function() { ppOpenEditor(null); });
  var ppGoalBtn = $('#ppGoalBtn');
  if (ppGoalBtn) ppGoalBtn.addEventListener('click', function() { ppOpenGoalEditor(null); });

  // Editor events
  if (ppOverlayClose) ppOverlayClose.addEventListener('click', function() { ppOverlay.classList.add('hidden'); });
  if (ppFCancel) ppFCancel.addEventListener('click', function() { ppOverlay.classList.add('hidden'); });
  if (ppFSave) ppFSave.addEventListener('click', ppSavePurchase);
  // Goal overlay events
  if (ppGoalOverlayClose) ppGoalOverlayClose.addEventListener('click', function() { ppGoalOverlay.classList.add('hidden'); });
  if (ppGFCancel) ppGFCancel.addEventListener('click', function() { ppGoalOverlay.classList.add('hidden'); });
  if (ppGFSave) ppGFSave.addEventListener('click', ppSaveGoal);

  // Advisor
  var ppAdvisorSend = $('#ppAdvisorSend');
  var ppAdvisorInput = $('#ppAdvisorInput');
  if (ppAdvisorSend) ppAdvisorSend.addEventListener('click', function() {
    var q = ppAdvisorInput.value.trim();
    if (!q) return;
    ppAdvisorRespond(q);
    ppAdvisorInput.value = '';
  });
  if (ppAdvisorInput) ppAdvisorInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      var q = this.value.trim();
      if (!q) return;
      ppAdvisorRespond(q);
      this.value = '';
    }
  });
  // Suggestion buttons
  $$('.pp-suggest-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var q = this.dataset.q;
      if (q) ppAdvisorRespond(q);
    });
  });

  // Render when section opens
  var ppOrigGoSection = goSection;
  goSection = function(id) {
    ppOrigGoSection(id);
    if (id === 'tasks') clRender();
    if (id === 'mindmaps') { mmRenderLibrary(); }
    if (id === 'finance') { if (ppOuter && ppOuter.style.display !== 'none') ppRender(); }
    if (id === 'docbrain') { if (typeof dbRender === 'function') dbRender(); }
  };

  // ===== DOCUMENTATION BRAIN ENGINE =====
  var dbData = null, dbView = 'child', dbFilter = 'all';

  function dbDiscover() {
    var info = {
      modules: [], features: [], dataStores: [], fields: [], relationships: [],
      screens: [], ai: [], changes: [], reverse: [], generated: new Date().toISOString()
    };
    // 1. Discover modules from nav items
    $$('.nav-item').forEach(function(n) {
      var id = n.getAttribute('data-section');
      if (!id) return;
      var label = n.querySelector('span') ? n.querySelector('span').textContent.trim() : id;
      var icon = n.querySelector('i') ? n.querySelector('i').className : 'fa fa-folder';
      var sec = document.getElementById('section-' + id);
      var desc = '';
      if (sec) {
        var h = sec.querySelector('h1, h2, h3, .db-hero-title, .greeting');
        if (h) desc = h.textContent.trim();
      }
      info.modules.push({ id: id, name: label, icon: icon, description: desc, elementCount: sec ? sec.querySelectorAll('input, select, textarea, button, a, [tabindex]').length : 0 });
    });

    // 2. Discover features - each section has sub-features
    var featureRegistry = {
      home: [{ name:'Mission Tracker',desc:'Track daily missions with progress bar',icon:'fa-bullseye' },{ name:'Smart Dashboard',desc:'Next event, focus blocks, quick stats',icon:'fa-gauge-high' },{ name:'Daily/Weekly Review',desc:'Structured reflection prompts',icon:'fa-clock' },{ name:'Focus Mode',desc:'Pomodoro timer with task selection',icon:'fa-stopwatch' },{ name:'Inbox Capture',desc:'Quick capture with area/priority/amount',icon:'fa-inbox' },{ name:'Command Palette',desc:'Search everything with Ctrl+K',icon:'fa-terminal' }],
      tasks: [{ name:'4-Quadrant Matrix',desc:'Urgent/Important prioritization',icon:'fa-table-cells' },{ name:'Context Lists',desc:'By life area (Personal, Health, etc)',icon:'fa-list' },{ name:'Task CRUD',desc:'Add, complete, delete tasks inline',icon:'fa-pen-to-square' }],
      whentodo: [{ name:'When-To-Do Engine',desc:'Auto-schedule tasks in available time slots',icon:'fa-hourglass-half' },{ name:'Priority Scores',desc:'Value/effort/urgency scoring',icon:'fa-chart-simple' }],
      routines: [{ name:'Routine Builder',desc:'Create daily/weekly routines with blocks',icon:'fa-arrows-rotate' },{ name:'Progress Tracking',desc:'Check off routine blocks with streaks',icon:'fa-check-double' },{ name:'Routine Library',desc:'Browse and load saved routines',icon:'fa-bookmark' }],
      projects: [{ name:'Project Cards',desc:'Kanban-style project management',icon:'fa-square' },{ name:'Checklists',desc:'Per-project task checklists in localStorage',icon:'fa-list-check' }],
      calendar: [{ name:'Day View',desc:'Today schedule with events, focus blocks, deadlines',icon:'fa-calendar-day' },{ name:'Week View',desc:'Weekly grid with tasks, milestones, overdue',icon:'fa-calendar-week' },{ name:'Month View',desc:'Monthly calendar with birthdays, bills, deadlines',icon:'fa-calendar' },{ name:'Quarter View',desc:'Quarterly goals, deadlines, reviews',icon:'fa-calendar-plus' },{ name:'Year View',desc:'Year goals, business targets, life events',icon:'fa-calendar-alt' },{ name:'Life Timeline',desc:'8-year life plan with milestones',icon:'fa-timeline' },{ name:'Calendar Search',desc:'Search events across all views',icon:'fa-magnifying-glass' }],
      knowledge: [{ name:'Wiki',desc:'Structured notes with sections',icon:'fa-book' },{ name:'Mini CRM',desc:'Contact management with notes, next actions, trust scores',icon:'fa-users' },{ name:'Decisions Log',desc:'Track decisions with options, pros/cons',icon:'fa-scale-balanced' },{ name:'Opportunity Cost Tracker',desc:'Compare options with scores',icon:'fa-chart-bar' }],
      finance: [{ name:'Dashboard',desc:'Net worth, income, expenses summary',icon:'fa-chart-pie' },{ name:'Transactions',desc:'Income/expense tracking with categories',icon:'fa-arrow-trend-up' },{ name:'Wishlist',desc:'Save toward wishes with progress',icon:'fa-gift' },{ name:'Assets',desc:'Track asset values over time',icon:'fa-building-columns' },{ name:'Goals',desc:'Financial goals with savings tracking',icon:'fa-flag-checkered' },{ name:'Purchase Power',desc:'Advisor for purchase decisions',icon:'fa-cart-shopping' }],
      ai: [{ name:'AI Chat',desc:'Conversational AI assistant with context',icon:'fa-message' },{ name:'AI Templates',desc:'Pre-built prompts for common tasks',icon:'fa-file-lines' }],
      whatsapp: [{ name:'Message Analysis',desc:'Pattern analysis in conversations',icon:'fa-chart-bar' },{ name:'Quick Replies',desc:'Templates for common responses',icon:'fa-reply' },{ name:'Privacy Mode',desc:'Hide message previews on toggle',icon:'fa-eye-slash' }],
      mindmaps: [{ name:'Mind Map Editor',desc:'Interactive canvas with drag, connect, zoom',icon:'fa-diagram-project' },{ name:'Knowledge Graph',desc:'Global graph connecting all maps and nodes',icon:'fa-globe' },{ name:'AI Assistant',desc:'AI-powered node generation and suggestions',icon:'fa-sparkles' },{ name:'Analytics',desc:'Map/node statistics and charts',icon:'fa-chart-simple' }],
      docbrain: [{ name:'Documentation Engine',desc:'Auto-generated docs from the codebase',icon:'fa-book' },{ name:'Data Explorer',desc:'Inspect localStorage keys and structures',icon:'fa-database' },{ name:'Reverse Engineering',desc:'Impact analysis for changes',icon:'fa-code-branch' },{ name:'Change History',desc:'Track documentation and system changes',icon:'fa-clock-rotate-left' }]
    };
    info.modules.forEach(function(m) {
      if (featureRegistry[m.id]) {
        featureRegistry[m.id].forEach(function(f) {
          f.module = m.id;
          f.moduleName = m.name;
          info.features.push(f);
        });
      }
    });

    // 3. Discover data stores (from localStorage + known arrays)
    var knownStores = {
      'gitanshos_routines': { type:'localStorage', desc:'Saved routine templates with blocks', category:'data' },
      'gitanshos_checklists': { type:'localStorage', desc:'Project checklists with items', category:'data' },
      'gitanshos_mindmaps': { type:'localStorage', desc:'Mind map data with nodes and edges', category:'data' },
      'calendarEvents': { type:'hardcoded', desc:'Calendar events, deadlines, milestones, goals', category:'data' },
      'searchData': { type:'hardcoded', desc:'Global searchable database for command palette', category:'data' },
      'aiResponses': { type:'hardcoded', desc:'Sample AI responses for various queries', category:'data' }
    };
    Object.keys(knownStores).forEach(function(k) {
      var store = knownStores[k];
      var sample = null;
      if (store.type === 'localStorage') {
        try { var raw = localStorage.getItem(k); sample = raw ? JSON.parse(raw) : null; } catch(e) { sample = '(unparseable)'; }
      }
      info.dataStores.push({ key: k, type: store.type, description: store.desc, category: store.category, sample: sample, structure: sample ? describeStructure(sample) : '(empty)' });
    });

    // 4. Discover fields from data structures
    var fieldDefs = {
      routineBlocks: [{ name:'time', type:'string', desc:'Block start time (HH:MM)',example:'06:00'},{ name:'label', type:'string', desc:'Activity name',example:'Wake Up'},
        { name:'duration', type:'number', desc:'Minutes',example:30},{ name:'days', type:'array', desc:'Days of week',example:'[1,2,3,4,5]'}],
      checklistItems: [{ name:'id', type:'string', desc:'Unique identifier',example:'cl_1'},{ name:'text', type:'string', desc:'Checklist item text',example:'Buy groceries'},
        { name:'done', type:'boolean', desc:'Completion status',example:false}],
      mindmapNodes: [{ name:'id', type:'string', desc:'Unique node ID',example:'n1'},{ name:'label', type:'string', desc:'Node display text',example:'AI'},{ name:'type', type:'string', desc:'Node type',example:'concept|task|goal'},
        { name:'x/y', type:'number', desc:'Canvas position'},{ name:'children', type:'array', desc:'Child node IDs',example:'["n2","n3"]'}],
      transactions: [{ name:'id', type:'number', desc:'Unique ID'},{ name:'type', type:'string', desc:'income|expense'},{ name:'amount', type:'number', desc:'Amount in INR'},{ name:'category', type:'string', desc:'Category tag'},
        { name:'date', type:'string', desc:'YYYY-MM-DD'},{ name:'note', type:'string', desc:'Optional note'}],
      calendarEvent: [{ name:'time', type:'string', desc:'Time slot'},{ name:'title', type:'string', desc:'Event name'},{ name:'type', type:'string', desc:'event|deadline|milestone|goal'},{ name:'area', type:'string', desc:'Life area'}]
    };
    Object.keys(fieldDefs).forEach(function(group) {
      fieldDefs[group].forEach(function(f) {
        f.group = group;
        info.fields.push(f);
      });
    });

    // 5. Discover relationships between modules
    var relDefs = [
      { from:'Calendar', to:'Tasks', desc:'Calendar shows tasks due on each day', type:'reference' },
      { from:'Calendar', to:'Routines', desc:'Focus blocks reference routine times', type:'reference' },
      { from:'Calendar', to:'Finance', desc:'Payment due dates from finance', type:'data' },
      { from:'Home -> Mission', to:'Tasks', desc:'Missions are selected from tasks', type:'data' },
      { from:'When To Do', to:'Tasks', desc:'WTD schedules tasks into time slots', type:'algorithm' },
      { from:'Knowledge -> CRM', to:'Home', desc:'CRM contacts shown in dashboard', type:'reference' },
      { from:'Knowledge -> Wiki', to:'Mind Maps', desc:'Wiki notes can become mind map nodes', type:'import' },
      { from:'AI Chat', to:'All Modules', desc:'AI suggestions reference all modules', type:'ui' },
      { from:'Mind Maps', to:'All Modules', desc:'Knowledge graph connects everything', type:'graph' },
      { from:'Finance', to:'Calendar', desc:'Bills/goals appear on calendar', type:'data' },
      { from:'Inbox', to:'All Modules', desc:'Quick capture feeds all modules', type:'ui' },
      { from:'Doc Brain', to:'All Modules', desc:'Documentation covers all modules', type:'meta' }
    ];
    info.relationships = relDefs;

    // 6. Discover screens/ui elements per section
    info.modules.forEach(function(m) {
      var sec = document.getElementById('section-' + m.id);
      if (!sec) return;
      var elements = [];
      sec.querySelectorAll('button, input, select, textarea, [class*="btn"], [role="button"], a.nav-item, .card-h, .section-h, .db-card-h').forEach(function(el) {
        var text = el.getAttribute('placeholder') || el.textContent.trim().substring(0, 40) || el.className.substring(0, 30);
        var tag = el.tagName.toLowerCase();
        if (text && elements.indexOf(text) === -1) elements.push(tag + ': ' + text);
      });
      info.screens.push({ module: m.name, moduleId: m.id, elements: elements.slice(0, 30) });
    });

    // 7. AI capabilities
    info.ai = [
      { name:'Smart Suggestions', desc:'AI provides contextual suggestions for tasks, next actions, and decisions', icon:'fa-lightbulb', module:'AI' },
      { name:'Mind Map Generation', desc:'Generate mind maps from text input', icon:'fa-diagram-project', module:'Mind Maps' },
      { name:'Node Expansion', desc:'AI suggests child nodes to expand concepts', icon:'fa-sitemap', module:'Mind Maps' },
      { name:'Purchase Analysis', desc:'Purchase Power advisor evaluates buying decisions', icon:'fa-cart-shopping', module:'Finance' },
      { name:'Chat Assistant', desc:'General AI chat for questions and brainstorming', icon:'fa-message', module:'AI' },
      { name:'Knowledge Gap Finder', desc:'AI identifies gaps in mind maps and knowledge', icon:'fa-magnifying-glass', module:'Mind Maps' },
      { name:'Automation Triggers', desc:'When-to-do engine auto-assigns tasks to optimal time slots', icon:'fa-gear', module:'When To Do' }
    ];

    // 8. Change history from localStorage
    try {
      var history = JSON.parse(localStorage.getItem('gitanshos_doc_history') || '[]');
      info.changes = history.slice(-50).reverse();
    } catch(e) { info.changes = []; }

    // 9. Reverse engineering / impact analysis
    info.reverse = [
      { name:'If you change localStorage keys', desc:'All modules that read localStorage will break', impact:'high', affected:['Routines','Projects','Mind Maps','Finance'] },
      { name:'If you change section IDs', desc:'Navigation, routing, and CSS will break across the app', impact:'high', affected:['All Modules'] },
      { name:'If you remove calendarEvents array', desc:'Calendar view will show no data', impact:'medium', affected:['Calendar','Home Dashboard'] },
      { name:'If you change AI response format', desc:'AI chat may show incorrect responses', impact:'medium', affected:['AI Module'] },
      { name:'If you remove/rename nav item', desc:'Section switching and keyboard shortcuts break', impact:'high', affected:['Navigation System'] },
      { name:'If you modify goSection function', desc:'All navigation and section rendering breaks', impact:'high', affected:['All Modules'] },
      { name:'If you change dark/light theme class', desc:'Theme toggle functionality breaks', impact:'low', affected:['Global CSS'] },
      { name:'If you remove inbox HTML elements', desc:'Inbox capture overlay functionality breaks', impact:'medium', affected:['Inbox','Home'] }
    ];

    // Track this discovery as a change
    dbTrackChange('update', 'Documentation regenerated');
    return info;
  }

  function describeStructure(obj, depth) {
    if (depth > 2) return '...';
    if (obj === null) return 'null';
    if (Array.isArray(obj)) {
      if (obj.length === 0) return '[]';
      return '[' + describeStructure(obj[0], (depth||0)+1) + ', ...]';
    }
    if (typeof obj === 'object') {
      var keys = Object.keys(obj).slice(0, 8);
      return '{' + keys.map(function(k) { return k + ': ' + (typeof obj[k] === 'object' ? describeStructure(obj[k], (depth||0)+1) : typeof obj[k]); }).join(', ') + '}';
    }
    return typeof obj;
  }

  function dbFormatValue(v) {
    if (v === null || v === undefined) return '<span class="db-tag">null</span>';
    if (typeof v === 'string') return '<span class="db-di-sample">"' + v.substring(0, 60) + (v.length>60?'...':'') + '"</span>';
    if (typeof v === 'number' || typeof v === 'boolean') return '<span class="db-di-sample">' + v + '</span>';
    if (Array.isArray(v)) return '<span class="db-di-sample">[' + v.map(function(x) { return typeof x === 'object' ? JSON.stringify(x).substring(0,30) : x; }).join(', ').substring(0, 100) + ']</span>';
    if (typeof v === 'object') {
      var str = JSON.stringify(v, null, 1).substring(0, 200);
      return '<div class="db-di-structure">' + str + '</div>';
    }
    return '<span class="db-di-sample">' + String(v).substring(0, 60) + '</span>';
  }

  function dbTrackChange(type, text) {
    try {
      var history = JSON.parse(localStorage.getItem('gitanshos_doc_history') || '[]');
      history.push({ type: type, text: text, time: new Date().toISOString() });
      if (history.length > 200) history = history.slice(-200);
      localStorage.setItem('gitanshos_doc_history', JSON.stringify(history));
    } catch(e) {}
  }

  function dbRender() {
    dbData = dbDiscover();
    dbUpdateStats();
    dbGenerateOverview();
    dbGenerateFeatures();
    dbGenerateData();
    dbGenerateRelationships();
    dbGenerateFields();
    dbGenerateScreens();
    dbGenerateAI();
    dbGenerateChanges();
    dbGenerateReverse();
    var lastGen = $('#dbLastGen');
    if (lastGen) lastGen.textContent = 'Last updated: ' + new Date().toLocaleString();
  }

  function dbUpdateStats() {
    if (!dbData) return;
    $('#dbHsModules').textContent = dbData.modules.length;
    $('#dbHsFeatures').textContent = dbData.features.length;
    $('#dbHsFields').textContent = dbData.fields.length;
    $('#dbHsRelations').textContent = dbData.relationships.length;
  }

  function dbGenerateOverview() {
    var b = $('#dbOverviewBody'); if (!b) return;
    var html = '';
    var modCount = dbData.modules.length;
    var featCount = dbData.features.length;
    var dataCount = dbData.dataStores.length;
    if (dbView === 'child') {
      html = '<p>GitanshOS is a <strong>personal operating system</strong> for your brain. It has <strong>' + modCount + ' modules</strong> with <strong>' + featCount + ' features</strong>. Think of it like a control center for your life — it helps you track tasks, manage money, learn new things, plan your calendar, and organize your ideas.</p>';
      html += '<p>Everything is stored in <strong>' + dataCount + ' data stores</strong> so nothing gets lost. You can access any module by pressing a number key (1-9, 0 for this page) or clicking the sidebar.</p>';
      html += '<div class="db-module-grid">';
      dbData.modules.forEach(function(m) {
        html += '<div class="db-fi-item" style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:6px;background:var(--b);margin:2px"><i class="' + m.icon + '" style="color:var(--a)"></i><span>' + m.name + '</span></div>';
      });
      html += '</div>';
    } else if (dbView === 'developer') {
      html = '<p>Architecture: Single-page application (SPA) built with vanilla JavaScript, HTML5, and CSS3. No frameworks, no build tools, no external runtime dependencies.</p>';
      html += '<table style="width:100%;border-collapse:collapse;font-size:12px"><tr><td style="padding:4px 8px;border:1px solid var(--b);font-weight:600">Modules</td><td style="padding:4px 8px;border:1px solid var(--b)">' + modCount + '</td></tr>';
      html += '<tr><td style="padding:4px 8px;border:1px solid var(--b);font-weight:600">Features</td><td style="padding:4px 8px;border:1px solid var(--b)">' + featCount + '</td></tr>';
      html += '<tr><td style="padding:4px 8px;border:1px solid var(--b);font-weight:600">Data Stores</td><td style="padding:4px 8px;border:1px solid var(--b)">' + dataCount + '</td></tr>';
      html += '<tr><td style="padding:4px 8px;border:1px solid var(--b);font-weight:600">Relationships</td><td style="padding:4px 8px;border:1px solid var(--b)">' + dbData.relationships.length + '</td></tr>';
      html += '<tr><td style="padding:4px 8px;border:1px solid var(--b);font-weight:600">AI Capabilities</td><td style="padding:4px 8px;border:1px solid var(--b)">' + dbData.ai.length + '</td></tr></table>';
      html += '<p style="margin-top:10px;font-size:11px;color:var(--t3)">File structure: index.html (~2000 lines), script.js (~4000 lines), style.css (~1700 lines). All UI state managed via DOM manipulation. Data persistence via localStorage (4 keys).</p>';
    } else if (dbView === 'business') {
      html = '<p><strong>GitanshOS</strong> is a life management platform covering <strong>8 life areas</strong>: Personal, Health, Learning, Finance, Relationships, Rainbowz (Business), Career, and Software.</p>';
      html += '<p>It replaces: task managers (Todoist), calendar apps (Google Calendar), note-taking (Notion), finance trackers (YNAB), mind mapping tools (Miro), and CRM systems — all in one integrated system.</p>';
      html += '<p><strong>Key value:</strong> Everything is connected. Tasks feed into the calendar, routines feed into focus blocks, finance data flows into goals, and the knowledge graph ties it all together.</p>';
    } else {
      html = '<p><strong>System Architecture Overview</strong></p>';
      html += '<p>Layers: <br>1. <strong>Presentation Layer</strong>: CSS variables for theming, responsive grid layout, mobile sidebar<br>2. <strong>Application Layer</strong>: Section-based SPA with event-driven JS, overlay modals for inbox/focus/editor<br>3. <strong>Data Layer</strong>: localStorage (persistent), hardcoded arrays (session), DOM state (transient)</p>';
      html += '<p><strong>Data Flow:</strong> User Action → Event Listener → State Update → DOM Render ↔ localStorage sync</p>';
      html += '<p><strong>Module Coupling:</strong> Loose coupling via goSection() dispatcher. Modules share data through global arrays (calendarEvents, searchData) and localStorage.</p>';
    }
    b.innerHTML = html;
  }

  function dbGenerateFeatures() {
    var b = $('#dbFeaturesBody'); if (!b) return;
    var cnt = $('#dbFeaturesCount'); if (cnt) cnt.textContent = dbData.features.length;
    var html = '';
    var list = dbData.features;
    if (dbFilter !== 'all' && dbFilter !== 'features') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    list.forEach(function(f) {
      var icon = f.icon || 'fa-puzzle-piece';
      html += '<div class="db-feature-item" onclick="dbShowFeature(\'' + f.name.replace(/'/g,"\\'") + '\',\'' + f.module + '\')"><div class="db-fi-title"><i class="fas ' + icon + '"></i>' + f.name + '</div><div class="db-fi-desc">' + f.desc + '</div><div class="db-fi-meta"><span class="db-fi-tag">' + f.moduleName + '</span></div></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No features found</div>';
  }

  function dbGenerateData() {
    var b = $('#dbDataBody'); if (!b) return;
    var cnt = $('#dbDataCount'); if (cnt) cnt.textContent = dbData.dataStores.length;
    if (dbFilter !== 'all' && dbFilter !== 'data') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var html = '';
    dbData.dataStores.forEach(function(d) {
      html += '<div class="db-data-item" onclick="dbShowDataDetail(\'' + d.key.replace(/'/g,"\\'") + '\')"><div class="db-di-key">' + d.key + '</div><div class="db-fi-desc">' + d.description + ' <span class="db-fi-tag">' + d.type + '</span></div>';
      if (d.structure && d.structure !== 'null') html += '<div class="db-di-structure">' + d.structure + '</div>';
      if (d.sample && typeof d.sample !== 'string') html += '<div class="db-di-sample">Sample: ' + JSON.stringify(d.sample).substring(0, 120) + '</div>';
      else if (d.sample && typeof d.sample === 'string' && d.sample !== '(empty)' && d.sample !== '(unparseable)') html += '<div class="db-di-sample">' + d.sample.substring(0, 120) + '</div>';
      html += '</div>';
    });
    b.innerHTML = html || '<div class="db-loading">No data stores found</div>';
  }

  function dbGenerateRelationships() {
    var b = $('#dbRelationshipsBody'); if (!b) return;
    if (dbFilter !== 'all' && dbFilter !== 'relations') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var html = '';
    dbData.relationships.forEach(function(r) {
      html += '<div class="db-relation-item"><div class="db-ri-modules"><strong>' + r.from + '</strong> <span class="db-ri-arrow">\u2192</span> <strong>' + r.to + '</strong> <span class="db-ri-type">' + r.type + '</span></div><div class="db-ri-desc">' + r.desc + '</div></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No relationships defined</div>';
  }

  function dbGenerateFields() {
    var b = $('#dbFieldsBody'); if (!b) return;
    var cnt = $('#dbFieldsCount'); if (cnt) cnt.textContent = dbData.fields.length;
    if (dbFilter !== 'all' && dbFilter !== 'fields') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var groups = {};
    dbData.fields.forEach(function(f) {
      if (!groups[f.group]) groups[f.group] = [];
      groups[f.group].push(f);
    });
    var html = '';
    Object.keys(groups).forEach(function(g) {
      html += '<div style="margin-bottom:12px"><div style="font-size:12px;font-weight:600;color:var(--t);margin-bottom:4px;text-transform:capitalize">' + g.replace(/([A-Z])/g,' $1').trim() + '</div>';
      html += '<table style="width:100%;border-collapse:collapse;font-size:11px">';
      html += '<tr><th style="text-align:left;padding:3px 6px;border-bottom:1px solid var(--b);color:var(--t3);font-weight:600">Name</th><th style="text-align:left;padding:3px 6px;border-bottom:1px solid var(--b);color:var(--t3);font-weight:600">Type</th><th style="text-align:left;padding:3px 6px;border-bottom:1px solid var(--b);color:var(--t3);font-weight:600">Description</th></tr>';
      groups[g].forEach(function(f) {
        html += '<tr><td style="padding:3px 6px;border-bottom:1px solid var(--b);font-family:monospace;color:var(--a)">' + f.name + '</td><td style="padding:3px 6px;border-bottom:1px solid var(--b);color:var(--t2)">' + f.type + '</td><td style="padding:3px 6px;border-bottom:1px solid var(--b);color:var(--t2)">' + f.desc + '</td></tr>';
      });
      html += '</table></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No fields documented</div>';
  }

  function dbGenerateScreens() {
    var b = $('#dbScreensBody'); if (!b) return;
    var cnt = $('#dbScreensCount'); if (cnt) cnt.textContent = dbData.screens.length;
    if (dbFilter !== 'all' && dbFilter !== 'screens') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var html = '';
    dbData.screens.forEach(function(s) {
      html += '<div class="db-screen-item"><div class="db-si-name"><span class="db-si-section">' + s.module + '</span> &mdash; ' + s.moduleId + '</div><div class="db-si-elements">' + s.elements.slice(0, 8).join(', ') + (s.elements.length > 8 ? ' +' + (s.elements.length - 8) + ' more' : '') + '</div></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No screens found</div>';
  }

  function dbGenerateAI() {
    var b = $('#dbAIBody'); if (!b) return;
    if (dbFilter !== 'all' && dbFilter !== 'ai') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var html = '';
    dbData.ai.forEach(function(a) {
      html += '<div class="db-ai-item"><div class="db-ai-name"><i class="fas ' + a.icon + '"></i>' + a.name + ' <span class="db-ai-module">[' + a.module + ']</span></div><div class="db-ai-desc">' + a.desc + '</div></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No AI capabilities found</div>';
  }

  function dbGenerateChanges() {
    var b = $('#dbChangesBody'); if (!b) return;
    if (dbFilter !== 'all' && dbFilter !== 'automations') { b.innerHTML = '<div class="db-loading"></div>'; return; }
    var html = '';
    if (dbData.changes.length === 0) {
      html = '<div class="db-loading">No changes tracked yet. Changes appear as you regenerate documentation.</div>';
    } else {
      dbData.changes.forEach(function(c) {
        html += '<div class="db-ch-item"><span class="db-ch-time">' + new Date(c.time).toLocaleString() + '</span><span class="db-ch-type ' + c.type + '">' + c.type + '</span><span class="db-ch-text">' + c.text + '</span></div>';
      });
    }
    b.innerHTML = html;
  }

  function dbGenerateReverse() {
    var b = $('#dbReverseBody'); if (!b) return;
    if (dbFilter !== 'all' && dbFilter !== 'automations') { b.innerHTML = '<div class="db-loading">Filter not applicable</div>'; return; }
    var html = '';
    dbData.reverse.forEach(function(r) {
      html += '<div class="db-rev-item"><div class="db-rev-name"><i class="fas fa-triangle-exclamation"></i>' + r.name + ' <span class="db-rev-impact ' + r.impact + '">' + r.impact + '</span></div><div class="db-rev-desc">' + r.desc + '</div><div class="db-rev-desc" style="font-size:10px;color:var(--t3)">Affects: ' + r.affected.join(', ') + '</div></div>';
    });
    b.innerHTML = html || '<div class="db-loading">No reverse engineering data</div>';
  }

  window.dbShowFeature = function(name, moduleId) {
    var feat = dbData && dbData.features.find(function(f) { return f.name === name && f.module === moduleId; });
    if (!feat) return;
    var html = '<p><strong>Module:</strong> ' + feat.moduleName + ' (' + feat.module + ')</p>';
    html += '<p><strong>Description:</strong> ' + feat.desc + '</p>';
    html += '<p><strong>How it works (Child View):</strong> ' + feat.desc + ' You can find this feature in the <strong>' + feat.moduleName + '</strong> section.</p>';
    html += '<p><strong>Developer Notes:</strong> This feature is rendered dynamically in the #section-' + feat.module + ' element. Data comes from ' + (feat.module === 'finance' || feat.module === 'routines' || feat.module === 'mindmaps' ? 'localStorage' : 'hardcoded arrays and DOM state') + '.</p>';
    if (feat.module === 'calendar') html += '<p><strong>Related Data:</strong> calendarEvents array contains all events for all views.</p>';
    dbShowDetail(feat.name, html);
  };

  window.dbShowDataDetail = function(key) {
    var ds = dbData && dbData.dataStores.find(function(d) { return d.key === key; });
    if (!ds) return;
    var html = '<p><strong>Key:</strong> <code>' + ds.key + '</code></p><p><strong>Type:</strong> ' + ds.type + '</p><p><strong>Description:</strong> ' + ds.description + '</p><p><strong>Structure:</strong> ' + (ds.structure || 'N/A') + '</p>';
    if (ds.sample) {
      html += '<p><strong>Sample Data:</strong></p><pre style="background:var(--b);padding:12px;border-radius:6px;overflow-x:auto;font-size:11px;line-height:1.4">' + JSON.stringify(ds.sample, null, 2).substring(0, 1000) + '</pre>';
    }
    dbShowDetail(ds.key, html);
  };

  function dbShowDetail(title, bodyHtml) {
    var panel = $('#dbDetailPanel');
    var titleEl = $('#dbDetailTitle');
    var bodyEl = $('#dbDetailBody');
    if (!panel || !titleEl || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    panel.classList.remove('hidden');
  }

  window.dbCloseDetail = function() {
    var panel = $('#dbDetailPanel');
    if (panel) panel.classList.add('hidden');
  };

  function dbSearch() {
    var input = $('#dbSearch');
    var results = $('#dbSearchResults');
    if (!input || !results) return;
    var q = input.value.trim().toLowerCase();
    if (!q || q.length < 2) { results.classList.add('hidden'); return; }
    var hits = [];
    if (dbData) {
      dbData.features.forEach(function(f) {
        if ((f.name.toLowerCase().indexOf(q) >= 0 || f.desc.toLowerCase().indexOf(q) >= 0) && (dbFilter === 'all' || dbFilter === 'features'))
          hits.push({ title: f.name, desc: f.desc, cat: 'Feature \u2014 ' + f.moduleName, type: 'feature' });
      });
      dbData.fields.forEach(function(f) {
        if ((f.name.toLowerCase().indexOf(q) >= 0 || f.desc.toLowerCase().indexOf(q) >= 0) && (dbFilter === 'all' || dbFilter === 'fields'))
          hits.push({ title: f.name, desc: f.desc + ' (' + f.type + ')', cat: 'Field \u2014 ' + f.group, type: 'field' });
      });
      dbData.dataStores.forEach(function(d) {
        if ((d.key.toLowerCase().indexOf(q) >= 0 || d.description.toLowerCase().indexOf(q) >= 0) && (dbFilter === 'all' || dbFilter === 'data'))
          hits.push({ title: d.key, desc: d.description, cat: 'Data Store', type: 'data' });
      });
      dbData.relationships.forEach(function(r) {
        if ((r.from.toLowerCase().indexOf(q) >= 0 || r.to.toLowerCase().indexOf(q) >= 0 || r.desc.toLowerCase().indexOf(q) >= 0) && (dbFilter === 'all' || dbFilter === 'relations'))
          hits.push({ title: r.from + ' \u2192 ' + r.to, desc: r.desc, cat: 'Relationship', type: 'relation' });
      });
      dbData.ai.forEach(function(a) {
        if ((a.name.toLowerCase().indexOf(q) >= 0 || a.desc.toLowerCase().indexOf(q) >= 0) && (dbFilter === 'all' || dbFilter === 'ai'))
          hits.push({ title: a.name, desc: a.desc, cat: 'AI \u2014 ' + a.module, type: 'ai' });
      });
    }
    if (hits.length === 0) {
      results.innerHTML = '<div class="db-sr-item" style="color:var(--t3);text-align:center">No results found</div>';
    } else {
      results.innerHTML = hits.slice(0, 20).map(function(h) {
        return '<div class="db-sr-item" onclick="dbSearchJump(\'' + h.type + '\',\'' + h.title.replace(/'/g,"\\'") + '\')"><div class="db-sr-cat">' + h.cat + '</div><div class="db-sr-title">' + h.title + '</div><div class="db-sr-desc">' + h.desc + '</div></div>';
      }).join('');
    }
    results.classList.remove('hidden');
  }

  window.dbSearchJump = function(type, title) {
    if (type === 'feature') {
      var f = dbData && dbData.features.find(function(x) { return x.name === title; });
      if (f) dbShowFeature(f.name, f.module);
    } else if (type === 'data') {
      dbShowDataDetail(title);
    }
    var results = $('#dbSearchResults');
    if (results) results.classList.add('hidden');
    var input = $('#dbSearch');
    if (input) input.value = '';
  };

  function dbExport() {
    if (!dbData) dbRender();
    var format = 'json';
    // Build export data
    var data = {
      exportedAt: new Date().toISOString(),
      view: dbView,
      modules: dbData.modules,
      features: dbData.features,
      dataStores: dbData.dataStores,
      fields: dbData.fields,
      relationships: dbData.relationships,
      screens: dbData.screens,
      ai: dbData.ai,
      changes: dbData.changes,
      reverse: dbData.reverse
    };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'gitanshos-documentation-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Event handlers (script is at end of body, DOM ready)
  setTimeout(function() {
    var genBtn = $('#dbGenerateBtn');
    if (genBtn) genBtn.addEventListener('click', function() {
      dbRender();
      dbTrackChange('create', 'Documentation manually regenerated');
      const ct=$('#content')||$('.content');
      if(ct) ct.scrollTo({top:0,behavior:'smooth'});
    });

    var expBtn = $('#dbExportBtn');
    if (expBtn) expBtn.addEventListener('click', dbExport);

    $$('.db-view-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        $$('.db-view-tab').forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        dbView = tab.getAttribute('data-view') || 'child';
        if (dbData) dbRender();
        const ct=$('#content')||$('.content');
        if(ct) ct.scrollTo({top:0,behavior:'smooth'});
      });
    });

    var searchInput = $('#dbSearch');
    if (searchInput) {
      searchInput.addEventListener('input', dbSearch);
      searchInput.addEventListener('blur', function() {
        setTimeout(function() {
          var r = $('#dbSearchResults');
          if (r) r.classList.add('hidden');
        }, 200);
      });
      searchInput.addEventListener('focus', function() {
        if (this.value.trim().length >= 2) dbSearch();
      });
    }

    $$('.db-filter').forEach(function(f) {
      f.addEventListener('click', function() {
        $$('.db-filter').forEach(function(x) { x.classList.remove('active'); });
        f.classList.add('active');
        dbFilter = f.getAttribute('data-filter') || 'all';
        if (dbData) dbRender();
        var input = $('#dbSearch');
        if (input && input.value.trim().length >= 2) dbSearch();
      });
    });

    var detailBack = $('#dbDetailBack');
    if (detailBack) detailBack.addEventListener('click', dbCloseDetail);

    var detailPanel = $('#dbDetailPanel');
    if (detailPanel) {
      detailPanel.addEventListener('click', function(e) {
        if (e.target === detailPanel) dbCloseDetail();
      });
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !detailPanel.classList.contains('hidden')) dbCloseDetail();
      });
    }

    if (S.section === 'docbrain') dbRender();
  }, 0);

  console.log('GitanshOS v4 loaded. Ctrl+K: commands, N: inbox, 0-9: sections, ESC: close overlays.');
})();
