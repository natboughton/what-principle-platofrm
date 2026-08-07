
// Book-grounded knowledge base — short, paraphrased touchpoints drawn from
// The WHAT Principle manuscript, organized by the concept each dashboard
// covers. This is what gives the agent's answers real substance instead of
// generic coaching filler: buildResponse below reviews EVERYTHING the person
// has written and scored on the page and aligns each statement back to the
// book — not just a single statement or the lowest score.
const BOOK = {
  currentFuture: 'The book insists change begins by naming the Current State honestly and the Future State clearly — you cannot build the future on unspoken truths. ERIE is the bridge that carries you from one to the other.',
  principles: {
    willingness: {
      ask: 'Am I open to truth, feedback, change, and the next right step?',
      book: 'The book calls Willingness the doorway to change — not desire, but permission. It doesn\'t require perfection, only "a crack of light": one honest moment, one act of openness that says maybe there\'s another way.'
    },
    humility: {
      ask: 'What might I be missing, and whose perspective deserves more room?',
      book: 'The book defines Humility as seeing yourself truthfully, without masks or ego — a quiet strength, not weakness, that says "I don\'t have all the answers, but I\'m open to learning."'
    },
    accountability: {
      ask: 'What is my part, what commitment matters, and by when?',
      book: 'The book calls Accountability the bridge between intention and integrity — not punishment, but freedom. It\'s the discipline that turns values into behavior and vision into results.'
    },
    trust: {
      ask: 'Are my words, actions, and follow-through creating confidence over time?',
      book: 'The book calls Trust the invisible currency of leadership — it can\'t be demanded or bought, only earned, built slowly through thousands of small moments where words and actions align.'
    }
  },
  erie: {
    eliminate: 'The book frames Eliminate as creating space to stretch, not loss — letting go of the noise, bureaucracy, and fear that block movement. "Elimination is the art of making space for what matters most."',
    reduce: 'The book frames Reduce as easing tension, not shrinking ambition — simplifying what remains so the stretch feels intentional instead of painful. "Reducing is not about doing less — it\'s about doing what matters with greater excellence."',
    innovate: 'The book frames Innovate as the expansion phase, where tension turns into energy and people rediscover excitement because they\'re no longer weighed down by inefficiency. "Innovation isn\'t a department — it\'s a mindset."',
    expand: 'The book frames Expand as sustaining the stretch — growth not in size but in trust, consistency, and capability. "Expansion isn\'t about getting bigger — it\'s about getting better together."'
  },
  networkRoles: {
    contributor: 'The book calls Contributors your growth catalysts — mentors, coaches, peers who stretch you beyond comfort. "They are not here to make you comfortable, they\'re here to make you capable."',
    partner: 'The book calls Partners the steady heartbeat of your network — people who see you without disguise and love you through the mess. "Partnership is about presence, not performance."',
    adversary: 'The book calls Adversaries uninvited teachers — the ones who reveal where your ego still hides. "They\'re not obstacles — they\'re catalysts for spiritual conditioning."'
  },
  amends: 'The book draws a hard line between apology and amends: an apology says "I\'m sorry," an amend says "here\'s how I\'m changing." Its formula is Amends = Apology + Accountability + Action — words alone soothe, but only sustained action rebuilds trust.',
  buildingBlocks: {
    purpose: 'The book calls Shared Purpose "the fire that unites" — it turns individual ambition into collective strength, so people stop asking "what\'s in it for me" and start asking "what can we build together."',
    safety: 'The book calls Psychological Safety "the courage to speak" — permission to question without retaliation and fail without shame. It suggests trading "why did you do that" for "what framework did we use," shifting from defense to discovery.',
    roles: 'The book compares Role Clarity to a symphony — each person\'s part distinct, so energy flows where it\'s needed instead of being lost to second-guessing and stepped-on toes.',
    feedbackCulture: 'The book calls a healthy Feedback Culture a rhythm, not a rare event — feedback exchanged in real time, in the spirit of progress, so course-correction happens early instead of building up.',
    empowerment: 'The book calls Empowerment something you awaken, not something you give — when people feel real ownership, they stop showing up to work and start showing up to make a difference.',
    diversity: 'The book frames Diversity of Strengths as respectful tension — innovation isn\'t born from agreement, it\'s born from the friction between unique perspectives, met with humility and curiosity.',
    accountability: 'The book frames team Accountability Systems as alignment, not surveillance — making sure what a team says it values actually shows up in what it does, sustained by integrity more than dashboards.',
    learning: 'The book calls Learning and Renewal the discipline of reflection — momentum without it is burnout in disguise; the strongest teams are the ones wise enough to stop, reflect, and rise stronger.',
    funConnection: 'The book calls Fun the emotional glue of a team, not a distraction from performance — teams that laugh together heal faster, connect deeper, and endure longer.'
  },
  leadershipTraits: {
    presence: 'The book describes real leadership presence as "the quiet courage to go first when the path is unclear, to model honesty when the truth is uncomfortable, and to hold steady when everyone else is losing faith."',
    coaching: 'The book frames the shift from supervisor to coach as moving from managing tasks to developing people — observation with development in mind, not just correction after the fact.',
    clarity: 'The book ties clarity directly to trust: leaders create it by naming reality with honesty and empathy, because "you can\'t build the future on unspoken truths."'
  },
  lifeAlignment: 'The book describes change and balance through elasticity — the capacity to bend without breaking, to stretch toward what matters and contract back to focus. Life stays healthy the same way an organization does: not by avoiding tension, but by moving through it with rhythm instead of rigidity.',
  orgDesign: {
    direction: 'Direction is defined as aligning strategy, vision, mission, goals, and objectives — without it, execution has nothing worth aiming at.',
    execution: 'Execution is defined as running the right processes to drive scale, efficiency, and productivity — the discipline that turns direction into results.',
    culture: 'Culture is defined as getting the right people focused on the right activities at the right time — the multiplier that makes direction and execution actually work together.',
    elasticity: 'Organizational health is framed as elasticity: the ability of an organization to continuously adapt, morph, change, stretch, and contract its shape to meet increasingly changing business dynamics.',
    quadrants: {
      'Strategic Partner': 'A Strategic Partner function is fully integrated into company strategy — an essential partner in decision-making whose work is in high demand and fully adopted.',
      'Critical Resources': 'Critical Resources are highly valued and in high demand, but under-resourced or stretched thin — the priority is scaling the team to meet growing expectations.',
      'Underutilized Potential': 'Underutilized Potential describes a function with the resources, tools, and talent available, but struggling with adoption — the opportunity is increasing its influence and impact.',
      'Emerging Function': 'An Emerging Function is not yet fully established and may lack resources or influence — the priority is increased advocacy and investment to elevate its role.'
    },
    jobDesign: 'Job Description is static, reactive, predictable, and one-size-fits-all. Job Design is active, participatory, custom, and adaptable — built around strategy, connecting competencies, business processes, performance metrics, activities, and outputs.',
    nineBlock: 'The 9-Block model plots Performance against Potential — from Under Performing (observe or even part ways) to High Potential (stretch) — as a tool for deciding whether to develop, stretch, or simply observe a given person or team.'
  }
};

// ---------------------------------------------------------------------------
// Industry benchmark layer. This platform ships as flat static files (no
// backend, no live data feed — see README), so "pulling in industry data"
// means shipping a curated, citable dataset from published third-party
// research (Gallup, McKinsey, Edelman, AMA, SAMHSA) rather than a live API
// call. Update BENCHMARKS by hand as newer editions of this research come
// out. The person picks an industry once on any page; the choice is stored
// in localStorage and carries across every tool on the site automatically.
const INDUSTRY_LABELS = {
  '': 'General / not specified',
  education: 'K-12 Education',
  healthcare: 'Healthcare',
  nonprofit: 'Nonprofit',
  corporate: 'Corporate / Professional Services',
  trades: 'Trades & Hospitality (Construction, Food Service, Accommodation)',
  technology: 'Technology'
};

const BENCHMARKS = {
  industries: {
    education: {
      burnout: {stat:'44% of K-12 education employees report feeling burned out "always" or "very often" — the highest of any U.S. workforce group Gallup tracks.', source:'Gallup workforce data, 2023–2024'},
      clarity: {stat:'Only 46% of teachers strongly agree they were given a clear job description.', source:'Gallup, "Understanding the K-12 Teacher Experience"'},
      retention: {stat:'Teachers who are engaged at work are 62% less likely to leave their district than disengaged teachers.', source:'Gallup education research'},
      substanceUse: {stat:'Education has one of the lowest past-year substance use disorder rates of any industry, at 5.5% of full-time workers.', source:'SAMHSA, National Survey on Drug Use and Health'}
    },
    healthcare: {
      burnout: {stat:'48.2% of physicians reported burnout in 2023 — down from a record 62.8% in 2021, but still nearly 1 in 2.', source:'AMA Organizational Biopsy survey, 2023'},
      valued: {stat:'50.4% of physicians feel valued by their organization "to a great extent or moderately"; 16% do not feel valued at all.', source:'AMA Organizational Biopsy survey, 2023'},
      substanceUse: {stat:'Healthcare and social-assistance workers report a 5.7% past-year substance use disorder rate, among the lowest of any industry.', source:'SAMHSA, National Survey on Drug Use and Health'}
    },
    nonprofit: {
      burnout: {stat:'30% of nonprofit staff report already experiencing burnout, and 95% of nonprofit leaders call it a major organizational challenge.', source:'Center for Effective Philanthropy, State of Nonprofits 2024'},
      turnover: {stat:'Nonprofit turnover runs near 19%, versus about 12% in other sectors — and nearly 7 in 10 nonprofit employees say they plan to seek new employment.', source:'Social Impact Staff Retention Project, 2025 survey'},
      management: {stat:'52% of departing nonprofit staff cite unsupportive management and leadership as a reason for leaving.', source:'Social Impact Staff Retention Project, 2025 survey'}
    },
    corporate: {
      engagement: {stat:'Global employee engagement fell to 20% in 2025, its lowest level since 2020; U.S. engagement sits higher, at 36%.', source:'Gallup, State of the Global Workplace 2026'},
      managerEngagement: {stat:'Manager engagement has fallen to 22% globally, down from 31% in 2022 — managers are trending more disengaged than the people they lead.', source:'Gallup, State of the Global Workplace 2026'},
      trust: {stat:'78% of employees say they trust their employer to do the right thing — but only 44% think their CEO is actually closing the trust gap leaders are expected to close.', source:'Edelman Trust Barometer, 2026'},
      substanceUse: {stat:'Professional, scientific, and technical services workers report an 8.8% past-year substance use disorder rate.', source:'SAMHSA, National Survey on Drug Use and Health'}
    },
    trades: {
      substanceUse: {stat:'Accommodation & food services (16.9%) and construction (14.3%) report the highest past-year substance use disorder rates of any industry sector.', source:'SAMHSA, National Survey on Drug Use and Health'}
    },
    technology: {
      turnover: {stat:'Only 29% of IT/technology workers report high intent to stay with their current employer — a notably lower retention intent than the broader workforce.', source:'Gartner survey of 1,755 IT professionals globally (18,000 total respondents, 40 countries), Q4 2021, published March 2022'},
      trust: {stat:'Only 33% of employees say their organization consistently delivers on the trust it promises — though employees are roughly 4–6x more likely to trust leaders who explain decisions and show genuine care.', source:'Gartner HR Research, cited in "Build Employee Trust Amid Times of Disruption," April 2025 (general workforce study; Gartner has not published a technology-specific breakout of this figure)'},
      disruption: {stat:'Generative AI is projected to require 80% of the software engineering workforce to upskill through 2027.', source:'Gartner, October 2024'},
      substanceUse: {stat:'The Information sector (software, tech, telecom, publishing) reports a 9.8% past-year substance use disorder rate.', source:'SAMHSA, National Survey on Drug Use and Health (Gartner/Forrester do not publish substance-use data, so this figure is sourced separately)'}
    }
  },
  cross: {
    changeSuccess: {stat:'About 70% of organizational change programs fail to meet their objectives — organizations that pair the change with genuine leadership role-modeling and mindset work get much closer to 80% success.', source:'McKinsey & Company, organizational change research'},
    psychSafety: {stat:'Only 45% of U.S. workers feel safe sharing their honest opinion without fear of negative consequences; 63% say they don’t feel safe doing so at work.', source:'Ipsos / Mental Health America, 2024'},
    psychSafetyImpact: {stat:'Teams with strong psychological safety see roughly 27% lower turnover, 40% fewer safety incidents, and a 12% productivity gain versus teams without it.', source:'Gallup workplace research, 2017'}
  }
};

// Which benchmark keys are relevant to each dashboard. Industry-specific keys
// only appear once someone picks an industry; cross keys show regardless,
// since that research isn't tied to one sector.
const TOOL_METRICS = {
  'WHAT Alignment Assessment': {industry:['trust','engagement','burnout','valued'], cross:['psychSafety']},
  'Personal Network': {industry:[], cross:[]},
  'ERIE': {industry:['disruption'], cross:['changeSuccess']},
  'Leadership WHAT Dashboard': {industry:['managerEngagement','trust','valued','burnout'], cross:['psychSafety']},
  'Teaming': {industry:['burnout','turnover','management'], cross:['psychSafety','psychSafetyImpact']},
  'Organizational Design': {industry:['engagement','turnover','management','disruption'], cross:['changeSuccess']},
  'Recovery and Amends': {industry:['substanceUse'], cross:[]},
  'Life Alignment Dashboard': {industry:['burnout','turnover'], cross:[]}
};

function getIndustry(){ try{ return localStorage.getItem('what_industry')||''; }catch(e){ return ''; } }
function setIndustry(v){ try{ localStorage.setItem('what_industry', v); }catch(e){} }

// Ordered benchmark entries relevant to a tool for the currently-selected
// industry: industry-specific stats first, then cross-industry research.
// Capped so the on-page card and the agent's answer both stay readable.
function relevantBenchmarks(tool){
  const map = TOOL_METRICS[tool] || {industry:[], cross:[]};
  const industry = getIndustry();
  const out=[];
  if(industry && BENCHMARKS.industries[industry]){
    const src=BENCHMARKS.industries[industry];
    map.industry.forEach(k=>{ if(src[k]) out.push(Object.assign({scope:'industry'}, src[k])); });
  }
  map.cross.forEach(k=>{ const e=BENCHMARKS.cross[k]; if(e) out.push(Object.assign({scope:'cross'}, e)); });
  return out.slice(0,4);
}

// Text block the agent can fold into its chat answer alongside the book
// alignment, so a question gets both "what the book says" and "how this
// compares to published research" in one response.
function industryStatsText(tool){
  const entries=relevantBenchmarks(tool);
  if(!entries.length) return '';
  const industry=getIndustry();
  const label = industry ? INDUSTRY_LABELS[industry] : null;
  const lines=entries.map(e=>`• ${e.stat} (Source: ${e.source})`);
  const heading = label ? `Industry benchmark (${label}) and cross-industry research:` : 'Cross-industry research (pick an industry above the tool for sector-specific data too):';
  return `${heading}\n${lines.join('\n')}`;
}

// Builds/refreshes the on-page Industry Benchmark card for the current tool.
function renderBenchmarkBox(tool){
  const box=q('benchmarkBox'); if(!box) return;
  const entries=relevantBenchmarks(tool);
  const industry=getIndustry();
  const map=TOOL_METRICS[tool]||{industry:[],cross:[]};
  const toolIsUnmapped = map.industry.length===0 && map.cross.length===0;
  if(!entries.length){
    box.innerHTML = toolIsUnmapped
      ? '<h2>Industry Benchmark</h2><p class="small">Published workforce research isn’t mapped to this tool — it leans on personal reflection more than organizational data. Try WHAT Alignment, Leadership, Teaming, or Organizational Design for benchmarked comparisons.</p>'
      : `<h2>Industry Benchmark</h2><p class="small">No published figure yet for <b>${INDUSTRY_LABELS[industry]||'this industry'}</b> on this specific tool. Try another industry, or check WHAT Alignment / Leadership / Teaming for broader coverage.</p>`;
    return;
  }
  const label = industry ? INDUSTRY_LABELS[industry] : null;
  const intro = label
    ? `<p class="small">Compared against published research for <b>${label}</b> and cross-industry sources:</p>`
    : `<p class="small">Pick an industry above to see sector-specific data. Showing cross-industry research for now:</p>`;
  const items = entries.map(e=>`<div class="stat">${e.stat}<span class="src">Source: ${e.source}</span></div>`).join('');
  box.innerHTML = `<h2>Industry Benchmark</h2>${intro}${items}`;
}

// Inserts the industry selector once per page, right after the nav bar. The
// change handler reads window.__whatTool at fire time (not at creation time)
// so it stays correct regardless of which script injects the bar first.
function injectIndustryBar(){
  const nav=document.querySelector('.nav'); if(!nav || q('industrySelect')) return;
  const bar=document.createElement('div'); bar.className='industryBar';
  const label=document.createElement('label'); label.setAttribute('for','industrySelect'); label.textContent='Industry context:';
  const select=document.createElement('select'); select.id='industrySelect';
  Object.entries(INDUSTRY_LABELS).forEach(([val,text])=>{ const o=document.createElement('option'); o.value=val; o.textContent=text; select.appendChild(o); });
  select.value=getIndustry();
  select.addEventListener('change',()=>{ setIndustry(select.value); renderBenchmarkBox(window.__whatTool); });
  const hint=document.createElement('span'); hint.className='small'; hint.textContent='Applies to every dashboard on this site.';
  bar.appendChild(label); bar.appendChild(select); bar.appendChild(hint);
  nav.insertAdjacentElement('afterend', bar);
}

// Inserts an empty Industry Benchmark card right before the agent chat card,
// then fills it in via renderBenchmarkBox.
function injectBenchmarkBox(tool){
  if(q('benchmarkBox')) return;
  const botCard=document.querySelector('.card.full.bot'); if(!botCard) return;
  const card=document.createElement('div'); card.className='card full'; card.id='benchmarkBox';
  botCard.parentNode.insertBefore(card, botCard);
  renderBenchmarkBox(tool);
}

const WHAT = {
  preferred:['continue to develop','strengthen','clarify','build trust','create alignment','take ownership','move forward','create momentum'],
  avoid:['fix','failure','broken','toxic','weak','bad relationship']
};
function q(id){return document.getElementById(id)}
function val(id){let el=q(id); return el?el.value.trim():''}
function num(id){let n=parseFloat(val(id)); return isNaN(n)?0:n}
function avg(ids){return Math.round(ids.reduce((a,id)=>a+num(id),0)/ids.length)}
function level(score){ if(score>=8) return 'Strong foundation'; if(score>=6) return 'Developing well'; if(score>=4) return 'Needs thoughtful attention'; return 'Requires a focused next step';}
function savePage(){ const data={}; document.querySelectorAll('input,textarea,select').forEach(e=>data[e.id||e.name||Math.random()]=e.value); localStorage.setItem(location.pathname,JSON.stringify(data)); }
function loadPage(){ try{const data=JSON.parse(localStorage.getItem(location.pathname)||'{}'); document.querySelectorAll('input,textarea,select').forEach(e=>{const k=e.id||e.name; if(k&&data[k]!=null)e.value=data[k];});}catch(e){} }
function downloadNotes(title){ let out=`${title}\n${new Date().toLocaleString()}\n\n`; document.querySelectorAll('input,textarea,select').forEach(e=>{if(e.id==='industrySelect')return; let label=(document.querySelector(`label[for="${e.id}"]`)||{}).innerText||e.placeholder||e.id||'Field'; out+=`${label}: ${e.value}\n\n`;}); const blob=new Blob([out],{type:'text/plain'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=title.toLowerCase().replaceAll(' ','-')+'-notes.txt'; a.click(); }
function principleFromScores(scores){
  const known=['willingness','humility','accountability','trust'];
  const entries=Object.entries(scores).filter(([k,v])=>known.includes(k) && typeof v==='number' && !isNaN(v)).sort((a,b)=>a[1]-b[1]);
  return entries[0]?.[0] || 'trust';
}

// Generic scale engine — works the same on every page without depending on a
// page-specific inline script running in a particular order. This is the single
// source of truth for score display and the #overall / #level summary: any
// input with data-score="1" (now a hidden input driven by the 1-10 button
// scale, see initScales below) feeds both.
function refreshSliders(){
  document.querySelectorAll('input[data-score]').forEach(r=>{
    const out=document.getElementById(r.id+'v');
    if(out) out.textContent=r.value;
  });
  const overall=document.getElementById('overall');
  if(overall){
    const scoreInputs=Array.from(document.querySelectorAll('input[data-score]'));
    if(scoreInputs.length){
      const avgVal=scoreInputs.reduce((a,r)=>a+(parseFloat(r.value)||0),0)/scoreInputs.length;
      const s=Math.round(avgVal*10)/10;
      overall.textContent=s.toFixed(1);
      const lvl=document.getElementById('level');
      if(lvl) lvl.textContent=level(s);
    }
  }
}

// Wires up the 1-10 button-scale controls: each .scale[data-target] block
// drives a hidden input with the matching id, so all existing lookups by id
// (val/num/collectEntries/downloadNotes/savePage/loadPage) keep working
// unchanged — only the input widget itself changed from a slider to buttons.
function initScales(){
  document.querySelectorAll('.scale[data-target]').forEach(scaleEl=>{
    const targetId=scaleEl.dataset.target;
    const input=document.getElementById(targetId);
    if(!input) return;
    const setActive=(v)=>{
      scaleEl.querySelectorAll('button').forEach(b=>b.classList.toggle('active', b.dataset.value===String(v)));
    };
    setActive(input.value);
    scaleEl.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click',()=>{
        input.value=btn.dataset.value;
        setActive(btn.dataset.value);
        input.dispatchEvent(new Event('input',{bubbles:true}));
      });
    });
  });
}

// Gathers every filled-in text field on the current page (label + value), skipping
// sliders and the agent's own input box. This is what lets the bot reference what the
// person actually wrote instead of speaking only in generalities.
function collectEntries(){
  const entries=[];
  document.querySelectorAll('input,textarea,select').forEach(e=>{
    if(e.id==='botinput') return;
    if(e.id==='industrySelect') return;
    if(e.type==='range') return;
    if(e.hasAttribute('data-score')) return;
    if(!e.id) return;
    const value=(e.value||'').trim();
    if(!value) return;
    const label=(document.querySelector(`label[for="${e.id}"]`)||{}).innerText || e.placeholder || e.id;
    entries.push({id:e.id, label, value});
  });
  return entries;
}

function truncate(str,len){ if(!str) return ''; return str.length>len ? str.slice(0,len).trim()+'…' : str; }

function findEntry(entries, keywords){
  return entries.find(e=>{
    const hay=(e.label+' '+e.id).toLowerCase();
    return keywords.some(k=>hay.includes(k));
  });
}

// Picks the book passage most relevant to what's actually on screen: the
// selected relationship role on Personal Network, the ERIE category implied
// by the question or the fullest field, the lowest-scoring building block on
// Teaming, or the relevant WHAT principle everywhere else.
function bookInsight(tool, context, entries, p, question){
  const scores=context.scores||{};
  switch(tool){
    case 'Personal Network': {
      const roleEntry=findEntry(entries,['role']);
      const key=(roleEntry?.value||'').toLowerCase();
      return BOOK.networkRoles[key] || BOOK.networkRoles.contributor;
    }
    case 'ERIE': {
      const lower=(question||'').toLowerCase();
      let cat=['eliminate','reduce','innovate','expand'].find(c=>lower.includes(c));
      if(!cat){
        const candidates=['eliminate','reduce','innovate','expand'].map(id=>({id, val:(findEntry(entries,[id])||{}).value||''}));
        candidates.sort((a,b)=>b.val.length-a.val.length);
        cat=candidates[0].val ? candidates[0].id : 'eliminate';
      }
      return BOOK.erie[cat];
    }
    case 'Teaming': {
      const blockEntries=Object.entries(scores).filter(([,v])=>typeof v==='number' && !isNaN(v) && v>0).sort((a,b)=>a[1]-b[1]);
      const lowestKey=blockEntries[0]?.[0];
      return BOOK.buildingBlocks[lowestKey] || BOOK.buildingBlocks.purpose;
    }
    case 'Recovery and Amends':
      return BOOK.amends;
    case 'Life Alignment Dashboard':
      return BOOK.lifeAlignment;
    case 'Leadership WHAT Dashboard': {
      const traitKeys=['presence','coaching','clarity'];
      const traitEntries=Object.entries(scores).filter(([k])=>traitKeys.includes(k)).sort((a,b)=>a[1]-b[1]);
      const lowestTrait=traitEntries[0]?.[0];
      const traitLine=lowestTrait ? ' ' + BOOK.leadershipTraits[lowestTrait] : '';
      return BOOK.principles[p].book + traitLine;
    }
    case 'Organizational Design': {
      const pillarKeys=['direction','execution','culture'];
      const pillarEntries=Object.entries(scores).filter(([k])=>pillarKeys.includes(k)).sort((a,b)=>a[1]-b[1]);
      const lowestPillar=pillarEntries[0]?.[0];
      let text=lowestPillar ? BOOK.orgDesign[lowestPillar] : BOOK.orgDesign.elasticity;
      const av=scores.availability, ad=scores.adoption;
      if(typeof av==='number' && typeof ad==='number'){
        let quad='Emerging Function';
        if(av>=6 && ad>=6) quad='Strategic Partner';
        else if(av<6 && ad>=6) quad='Critical Resources';
        else if(av>=6 && ad<6) quad='Underutilized Potential';
        text += ' ' + BOOK.orgDesign.quadrants[quad];
      }
      return text;
    }
    default:
      return BOOK.principles[p].book;
  }
}

// Maps each written statement (by its field id + label) to the book passage
// it aligns with. Ordered: more specific keys are checked before generic ones.
const ALIGN_RULES=[
  {k:['current state','future state','desired'], p:()=>BOOK.currentFuture},
  {k:['job design','job description'], p:()=>BOOK.orgDesign.jobDesign},
  {k:['9-block','nine block','9 block'], p:()=>BOOK.orgDesign.nineBlock},
  {k:['eliminate'], p:()=>BOOK.erie.eliminate},
  {k:['reduce'], p:()=>BOOK.erie.reduce},
  {k:['innovat'], p:()=>BOOK.erie.innovate},
  {k:['expand','expansion'], p:()=>BOOK.erie.expand},
  {k:['amend','apolog','repair','sponsor','service','recovery','sobriety'], p:()=>BOOK.amends},
  {k:['purpose'], p:()=>BOOK.buildingBlocks.purpose},
  {k:['safety','psycholog'], p:()=>BOOK.buildingBlocks.safety},
  {k:['feedback'], p:()=>BOOK.buildingBlocks.feedbackCulture},
  {k:['empower'], p:()=>BOOK.buildingBlocks.empowerment},
  {k:['diversity','strength'], p:()=>BOOK.buildingBlocks.diversity},
  {k:['learning','renewal'], p:()=>BOOK.buildingBlocks.learning},
  {k:['fun','connection'], p:()=>BOOK.buildingBlocks.funConnection},
  {k:['presence'], p:()=>BOOK.leadershipTraits.presence},
  {k:['coach'], p:()=>BOOK.leadershipTraits.coaching},
  {k:['critical conversation','conversation','clarity'], p:()=>BOOK.leadershipTraits.clarity},
  {k:['direction','strategy','vision','mission'], p:()=>BOOK.orgDesign.direction},
  {k:['execution','process'], p:()=>BOOK.orgDesign.execution},
  {k:['culture'], p:()=>BOOK.orgDesign.culture},
  {k:['availability','adoption','quadrant','function'], p:()=>BOOK.orgDesign.elasticity},
  {k:['willing'], p:()=>BOOK.principles.willingness.book},
  {k:['humility','humble','listen'], p:()=>BOOK.principles.humility.book},
  {k:['account','commitment','next step','boundary','success'], p:()=>BOOK.principles.accountability.book},
  {k:['trust'], p:()=>BOOK.principles.trust.book},
  {k:['role'], p:()=>BOOK.buildingBlocks.roles},
  {k:['family','career','health','spiritual','community','financ','growth','life'], p:()=>BOOK.lifeAlignment},
];

// Returns the book passage a single statement aligns with, checking the
// Personal Network role value first, then keyword rules, then a per-tool default.
function alignEntry(entry, tool, p){
  const hay=(entry.label+' '+entry.id).toLowerCase();
  const valLower=(entry.value||'').toLowerCase();
  if(hay.includes('role')){
    const rk=['contributor','partner','adversar'].find(r=>valLower.includes(r));
    if(rk) return BOOK.networkRoles[rk==='adversar'?'adversary':rk];
  }
  for(const rule of ALIGN_RULES){ if(rule.k.some(k=>hay.includes(k))) return rule.p(); }
  const defaults={
    'ERIE':BOOK.currentFuture,
    'Personal Network':BOOK.networkRoles.contributor,
    'Recovery and Amends':BOOK.amends,
    'Life Alignment Dashboard':BOOK.lifeAlignment,
    'Teaming':BOOK.buildingBlocks.purpose,
    'Organizational Design':BOOK.orgDesign.elasticity
  };
  return defaults[tool]||BOOK.principles[p].book;
}

function buildResponse(tool, question, context){
  const lower=question.toLowerCase();
  const scores=context.scores||{};
  const entries=context.entries||[];

  let p=principleFromScores(scores);
  if(lower.includes('trust'))p='trust';
  if(lower.includes('humility'))p='humility';
  if(lower.includes('willing'))p='willingness';
  if(lower.includes('account'))p='accountability';

  // Review ALL scores, not just the lowest — every dimension gets named.
  let scoresBlock='';
  const scoreEntries=Object.entries(scores).filter(([,v])=>typeof v==='number' && !isNaN(v) && v>0);
  if(scoreEntries.length){
    scoreEntries.sort((a,b)=>a[1]-b[1]);
    const lines=scoreEntries.map(([k,v],i)=>{
      const nice=k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase());
      const flag=i===0 && scoreEntries.length>1 ? ' — your lowest, usually the highest-leverage place to focus first' : '';
      return `• ${nice}: ${v}/10 (${level(v)})${flag}`;
    });
    scoresBlock=`Your scores across the board:\n${lines.join('\n')}\n\n`;
  }

  // Review ALL written statements and align each one back to the book —
  // never just a single statement. Repeated passages are cross-referenced
  // instead of reprinted so the response stays readable.
  let entriesBlock='';
  if(entries.length){
    const seen=new Map();
    const lines=entries.map(e=>{
      const passage=alignEntry(e, tool, p);
      let alignText;
      if(seen.has(passage)){
        alignText=`This aligns with the same book guidance as "${seen.get(passage)}" above.`;
      } else {
        seen.set(passage, e.label);
        alignText=passage;
      }
      return `• ${e.label}: "${truncate(e.value,160)}"\n  Book alignment: ${alignText}`;
    });
    entriesBlock=`What you wrote, each aligned back to the book:\n${lines.join('\n\n')}\n\n`;
  }

  const what=`What this may be showing: ${context.signal||'There is an opportunity to pause, name what is true, and choose one practical next step.'}`;
  const princ=`Most relevant WHAT Principle: ${p[0].toUpperCase()+p.slice(1)} — ${BOOK.principles[p].ask}`;
  const insight=bookInsight(tool, context, entries, p, question);
  const fromBook=insight ? `\n\nWhere to focus first, from the book: ${insight}` : '';

  const industryText=industryStatsText(tool);
  const fromIndustry=industryText ? `\n\n${industryText}` : '';

  const refl=context.reflection||'What would change if you approached this with greater Willingness, Humility, Accountability, and Trust?';

  const stepEntry=findEntry(entries,['next step','immediate next','one next','one next team action','repair','commitment','boundary']);
  let step = stepEntry ? `Based on what you already wrote, start here: "${truncate(stepEntry.value,220)}"` : (context.step ? `Consider building on this: "${truncate(context.step,220)}"` : 'Choose one specific action you can take in the next 24–72 hours, then define what successful progress will look like.');

  if(lower.includes('conversation')||lower.includes('say')||lower.includes('talk')) step='Have a focused conversation using this opening: "I want to better understand where we are, clarify expectations, and continue to develop trust and alignment."';
  if(lower.includes('boundary')){
    const b=findEntry(entries,['boundary']);
    step = b ? `Name the boundary positively, building on what you wrote: "${truncate(b.value,180)}"` : 'Name the boundary positively: "To support trust and consistency, here is what I can commit to, and here is what I need to clarify moving forward."';
  }
  if(lower.includes('next')||lower.includes('first')){
    step = stepEntry ? `Based on what you already wrote, start here: "${truncate(stepEntry.value,220)}"` : 'Start small: write the one conversation, commitment, or action that would create the most momentum within 72 hours.';
  }

  return `${scoresBlock}${entriesBlock}${what}\n\n${princ}${fromBook}${fromIndustry}\n\nReflection question: ${refl}\n\nPractical next step: ${step}\n\nPositive recommendation: Continue to develop this area by staying curious, clarifying expectations, and following through consistently.`;
}

function initAgent(tool, contextBuilder){
  window.__whatTool=tool;
  injectIndustryBar();
  injectBenchmarkBox(tool);
  const log=q('chatlog'), input=q('botinput'), send=q('sendbot'); if(!log||!input||!send)return;
  const add=(txt,cls)=>{const d=document.createElement('div'); d.className='msg '+cls; d.textContent=txt; log.appendChild(d); log.scrollTop=log.scrollHeight;};
  add('I am your WHAT Principle agent. Fill in the scores and reflections above, then ask me anything. Each time you ask, I review everything you have written and scored on this page and align each statement back to the book \u2014 so the more you fill in, the more complete the guidance gets.', 'assistant');
  send.onclick=()=>{
    const question=input.value.trim(); if(!question)return; add(question,'user'); input.value='';
    const built=contextBuilder()||{};
    built.entries = collectEntries();
    add(buildResponse(tool, question, built),'assistant');
  };
  input.addEventListener('keydown',e=>{if(e.key==='Enter')send.click();});

  const chips=q('botchips');
  if(chips){
    const starters=['What does my lowest score mean?','What conversation do I need to have?','What is one next step?','How do I hold this boundary?'];
    starters.forEach(s=>{
      const btn=document.createElement('button');
      btn.type='button'; btn.className='chip'; btn.textContent=s;
      btn.onclick=()=>{input.value=s; send.onclick();};
      chips.appendChild(btn);
    });
  }
}
window.addEventListener('input',()=>{savePage(); refreshSliders(); if(window.updateScores)updateScores();});
window.addEventListener('DOMContentLoaded',()=>{loadPage(); initScales(); refreshSliders(); injectIndustryBar(); if(window.updateScores)updateScores();});
