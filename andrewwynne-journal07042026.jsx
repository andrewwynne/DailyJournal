import { useState, useEffect } from "react";

const SEED = {
  stm: "Getting control of the immediate planning and organisation of the day-to-day coaching and meeting rhythm of my coaching practice, so I can set aside focused time to intentionally plan the strategy and goals I want to achieve this year",
  entries: {
    "2026-03-04": {
      q1: "I am finding it harder than I initially thought to catch up and cover off all of the ongoing client meetings and meeting planning. This leaves me feeling a little flustered and less present than I would like to be.",
      q2: "I want to really \"grow up\" into a mature and resilient practice, that is able to adopt technology to leverage my ability to be present for the leaders I serve. Technology that allows me to efficiently power through the admin required to conduct my monthly business, and leave me resourced to focus my energy and attention on my clients.",
      q3: "Write an operational plan for the next two months (March and April) that includes all the key items I need to organise. Review my meeting schedule and ensure I streamline this as far as possible.",
      q4: "I had an opportunity to speak with Adaire, and share some support with him in this really difficult time. And I had a good coaching session with both Tim and Garth. I especially enjoyed my conversation with Garth. It's not always that we are able to have a deeper conversation. Finished with a great call with Filippa and new expert Shelly, and a walk with Anne-Marie.",
      saved: "2026-03-04T10:18:21.062Z"
    },
    "2026-03-05": {
      q1: "My quiet excitement. I am alive and loaded at the most amazing time. There is fear, but it's a motivating fear. It's calling me to learn and grow.",
      q2: "Time and space to assimilate the energy and emerging future I feel and sense around me. And to use that time to distil and share the wisdom.",
      q3: "Keep working on the plan to get the day-to-day under control, so I can continue to make time for learning and using the new tools available",
      q4: "Quiet time I spent reflecting whilst listening to a podcast this morning. Great Zoom meeting with a new expert speaker Neryl East. 3 productive coaching sessions with clients this afternoon, and really glad Kate is finding support inside KPMG. Finished off the workday with a solid strength training session, and now heading home for dinner with the family.",
      saved: "2026-03-05T08:23:27.323Z"
    },
    "2026-03-06": {
      q1: "I notice how even after years of work on this topic, I am still drawn \"to fix\" issues my clients and loved ones face. The tragedy that Adaire has recently faced with the tragic loss of his son outlines this. And spending time reflecting has been really powerful. Holding the tension between \"doing nothing\", and \"sharing tools and resources to help fix him\" is really beautiful...",
      q2: "I want to lean in to each of these circumstances with authenticity. To use each moment and situation to challenge myself to be completely authentic.",
      q3: "Deepen my practice of being present to the real need or requirement of each meeting I have today. Kateesha. Nell. Haydn. Bernard. Anne-Marie. Chris K.",
      q4: "I had some positive calls early in the day, Kateesha Hembrow, Andrew Wheeler, and with Nell at Vistage regarding a potential new member for my CE group. I had a really exciting meeting with Haydn Simmons. It was a relaxing day, and left me feeling positive. The cherry on the cake was feedback from Bernard that when he had spoken to Michael Henderson, he had shared he was in awe of the presence I exhibited when we had met together in person whilst I was recently in New Zealand.",
      saved: "2026-03-06T11:59:04.065Z"
    },
    "2026-03-09": {
      q1: "Starting off in a wobbly place this morning. I got caught up trying to deploy the new version of this code prior to starting my journal, and 60 minutes later, I am more confused than I was earlier, and haven't begun my journal. So what do I notice? Keep it simple, stay focused on the work, and not the shiny stuff.",
      q2: "I want to really make the next two days count. I have the space and time to get grounded and ready for the next two weeks of delivery. I am excited to make this count. And to make it count, today it's important to have strong, decisive meetings with both Michael and Filippa.",
      q3: "Develop a clear vision to communicate to both Michael Henderson and Filippa Akari at our meetings today.",
      q4: "The vision worked. Both meetings were very positive, especially with Michael, which was positive beyond my expectations. This was the best thing today, and I am grateful and excited.",
      saved: "2026-03-09T09:00:00.000Z"
    },
    "2026-03-10": {
      q1: "Woke refreshed even though it was a slightly broken night for sleep. A disciplined day of focused work to break off any feelings of being behind or disorganised. Excited to have a clear calendar day ahead of me. This will give me the chance to focus, plan and create the meetings for the groups in March and beyond.",
      q2: "A day of quiet and little distraction, so I can achieve the planning I intend to complete. Time to enjoy the sun after the rain. Some quiet time with Anne-Marie to talk and plan.",
      q3: "This is a Vistage day. Lock it down. Complete the process of documenting these meeting days to set me up for clarity in future months.",
      q4: "A great day. Plenty of focus. I documented a mindmap of all the detailed actions of preparing a great Vistage meeting day. Re-wrote the member guide including integrating \"best practice\" on host business presentations from Cindy McDaniel's presentation at ChairWorld. Secured and briefed the expert for the CE24 meeting, briefed the host for the SB meeting, sent a request for information for all three group retreats. Finally, from a health and wellbeing perspective, I had a call with my GP who shared very positive results from a set of recent tests I had done to proactively screen my heart and cardiovascular condition, and managed a solid run to wrap up the day. Now for dinner prep with Alex, and one more burst of work before bed!",
      saved: "2026-03-10T09:00:00.000Z"
    },
    "2026-03-11": {
      q1: "Noticing a beautiful calmness this morning. I woke early, and rather than using audiobooks or podcasts to calm my mind, I used breathwork to centre. And after I rose, a mindfulness practice sitting on the deck listening to bird song whilst observing breath.",
      q2: "To trust my intuition. To allow myself to manifest and bring into being what I am gradually realising I am here to do.",
      q3: "Continue this journey. I can feel the deepening. This is coming from attending to what matters, using intentional planning, and staying focused on my STM.",
      q4: "Great call with Glenda, and happy to have been able to follow up with Haydn. Great coaching call with Samuel. I enjoyed getting in a good gym session, and I was glad I met Jonathan Mamaril too. A great day. Good work, done well, for the right reasons.",
      saved: "2026-03-11T09:00:00.000Z"
    },
    "2026-03-12": {
      q1: "I am feeling grounded, present and settled. I have been enjoying the mindfulness practice as I wake each morning. As I have focused on my body and sensations, I have become aware of just how grateful I am for my fitness and health. Both physical and mental.",
      q2: "To bring this presence and centredness into my meetings and engagements today. And to continue applying myself to the planning and follow-through in preparing for the meeting days in the coming weeks.",
      q3: "Contract with Katrina. Present a plan, and get her agreement so we can begin our work together.",
      q4: "Two of the best coaching sessions this month? At least the best with each of the clients! Matt S was amazing. We are really getting into what has been keeping him \"stuck\". I was really touched by his vulnerability. And the time with Kate L was also really wonderful. She is already starting to shift, opening up, listening and learning. I would love to believe the business owners would sensing how she is growing. Followed up with a focused gym session, and a great meeting with Lucas at his offices. Made a tasty dinner, and shared with the whole family!",
      saved: "2026-03-12T09:00:00.000Z"
    },
    "2026-03-13": {
      q1: "Another full and busy day ahead, with an early start to meet with Joel. I am looking forward to a great day. I notice how I am growing! My coaching is evolving rapidly and powerfully. I am so excited for what lies ahead.",
      q2: "I want to keep doing what I am doing. Every day, I am accomplishing more, and getting more clarity on who I am, what I am committed to, and what I am capable of.",
      q3: "Integrate what I am learning and reading about on the fringes with the powerful coaching I am delivering. I want to write short, powerful insights and share each week.",
      q4: "Another two amazing coaching sessions today. Joel and I are really getting into the developmental journey. Bryce is too. And then a personal meeting with Glenda. She is wonderful, and I am gutted she probably won't be a client. That was a blind steer by Vistage. But I am proud of how I showed up, and kept her needs ahead of my own which is a core value I have. And now looking forward to a relaxed evening to celebrate an amazing week.",
      saved: "2026-03-13T09:00:00.000Z"
    }
  }
};

const DAYS         = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS       = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const Q_KEYS       = ['q1','q2','q3','q4'];
const Q_LABELS     = ["What do you notice?","What do you want?","What's the one thing?","What's the best thing that happened?"];
const Q_TAGS       = ['Be Present','Be Clear','Be Focused','Be Open-Hearted'];
const Q_SUBS       = ['Be present. Stop being distracted.','Tap into what matters most. Stop denying yourself.','Claim the most important thing. Stop trying to do it all.','Celebrate the day. Stop and savour the good.'];
const Q_PH         = ["Notice your thoughts, feelings, physical state, or what's around you right now…","What do you most want — today, this week, in your STM, in your life…","The single most important thing I'll do today is…","Be specific — name the person, moment, or realisation you're grateful for…"];
const C            = { navy:'#0e1e3f', navyMid:'#1a3466', navyLight:'#2a4a7f', pale:'#c8daf0', yellow:'#f5c200', white:'#ffffff', offWhite:'#f5f3ef', grey:'#9a9a9a' };

const todayKey     = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const dateKey      = d  => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const formatDate   = s  => { const [y,m,d]=s.split('-').map(Number),dt=new Date(y,m-1,d); return `${DAYS[dt.getDay()]}, ${d} ${MONTHS[m-1]} ${y}`; };
const trunc        = (s,n) => s&&s.length>n?s.slice(0,n)+'…':(s||'');
const getWeekNum   = d => { const dt=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),day=dt.getUTCDay()||7; dt.setUTCDate(dt.getUTCDate()+4-day); const y1=new Date(Date.UTC(dt.getUTCFullYear(),0,1)); return Math.ceil((((dt-y1)/86400000)+1)/7); };
const getWeekKey   = d => `${d.getFullYear()}-W${String(getWeekNum(d)).padStart(2,'0')}`;
const getMondayOf  = d => { const dt=new Date(d),dow=dt.getDay()===0?7:dt.getDay(); dt.setDate(dt.getDate()-(dow-1)); dt.setHours(0,0,0,0); return dt; };
const getWdKeys    = monday => { const k=[]; for(let i=0;i<5;i++){const d=new Date(monday);d.setDate(monday.getDate()+i);k.push(dateKey(d));} return k; };
const getWeekEntries = (entries,monday) => { const out=[]; getWdKeys(monday).forEach(k=>{if(entries[k]){const d=new Date(k);out.push({day:DAYS[d.getDay()],key:k,...entries[k]});}}); return out; };
const getAvailableWeeks = entries => {
  const today=new Date(),weekMap={};
  weekMap[getWeekKey(today)]=getMondayOf(today);
  Object.keys(entries).forEach(k=>{const d=new Date(k);weekMap[getWeekKey(d)]=getMondayOf(d);});
  return Object.entries(weekMap).sort((a,b)=>b[1]-a[1]).map(([wk,monday])=>{
    const friday=new Date(monday); friday.setDate(monday.getDate()+4);
    const isCurrent=wk===getWeekKey(today);
    const label=isCurrent
      ?`This week (${monday.getDate()} ${MONTHS_SHORT[monday.getMonth()]} – ${friday.getDate()} ${MONTHS_SHORT[friday.getMonth()]})`
      :`${monday.getDate()} ${MONTHS_SHORT[monday.getMonth()]} – ${friday.getDate()} ${MONTHS_SHORT[friday.getMonth()]} ${friday.getFullYear()}`;
    return {wk,monday,label,isCurrent};
  });
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&family=DM+Serif+Display:ital@0;1&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  textarea{transition:border-color 0.2s,background 0.2s;outline:none;font-family:inherit;}
  textarea:focus{border-color:rgba(245,194,0,0.45)!important;background:rgba(255,255,255,0.09)!important;}
  textarea::placeholder{color:rgba(255,255,255,0.25);}
  input{font-family:inherit;outline:none;}
  input::placeholder{color:rgba(255,255,255,0.25);}
  select{appearance:none;-webkit-appearance:none;font-family:inherit;}
  button{transition:opacity 0.15s;cursor:pointer;font-family:inherit;}
  button:hover{opacity:0.82;}
  @keyframes spin{to{transform:rotate(360deg);}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
  .fu{animation:fadeUp 0.3s ease forwards;}
  ::-webkit-scrollbar{width:5px;}
  ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.12);border-radius:3px;}
`;

// ── SHARED UI ────────────────────────────────────────────────────────────────
const SLabel = ({c}) => <div style={{fontSize:11,fontWeight:700,letterSpacing:'2.5px',textTransform:'uppercase',color:C.yellow,marginBottom:12}}>{c}</div>;
const Btn = ({onClick,children,ghost,small}) => (
  <button onClick={onClick} style={{display:'inline-flex',alignItems:'center',gap:7,fontSize:small?13:14,fontWeight:ghost?400:700,padding:small?'9px 15px':'12px 22px',borderRadius:8,border:ghost?'1px solid rgba(255,255,255,0.18)':'none',background:ghost?'transparent':C.yellow,color:ghost?C.pale:C.navy}}>
    {children}
  </button>
);
const Divider = ({label}) => (
  <div style={{display:'flex',alignItems:'center',gap:14,margin:'22px 0',color:'rgba(255,255,255,0.2)',fontSize:11,letterSpacing:'2px',textTransform:'uppercase'}}>
    <div style={{flex:1,height:1,background:'rgba(255,255,255,0.08)'}}/>{label}<div style={{flex:1,height:1,background:'rgba(255,255,255,0.08)'}}/>
  </div>
);

// ── TODAY TAB ────────────────────────────────────────────────────────────────
// Defined OUTSIDE App so it never remounts on re-render
function TodayTab({ entries, draft, setDraft, focusQ, setFocusQ, saveEntry, stm }) {
  const today = new Date();
  const h = today.getHours();
  const dow = today.getDay();
  const greeting = h < 12 ? 'Good morning.' : h < 17 ? 'Good afternoon.' : 'Good evening.';

  return (
    <div className="fu">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:34,flexWrap:'wrap',gap:14}}>
        <div>
          <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:'clamp(24px,5vw,40px)',lineHeight:1.1,marginBottom:6}}>{greeting}</div>
          <div style={{fontSize:13,fontWeight:300,color:C.grey,maxWidth:420}}>{trunc(stm,70)}</div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center',paddingTop:4}}>
          {[1,2,3,4,5].map(i=>{
            const d=new Date(today); d.setDate(today.getDate()+(i-dow));
            const k=dateKey(d);
            const bg=entries[k]?C.yellow:(i===dow?C.white:'rgba(255,255,255,0.15)');
            return <div key={i} style={{width:8,height:8,borderRadius:'50%',background:bg}}/>;
          })}
        </div>
      </div>

      {Q_KEYS.slice(0,3).map((k,i) => (
        <div key={k} style={{background:focusQ===k?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.03)',border:focusQ===k?'1px solid rgba(245,194,0,0.3)':'1px solid rgba(255,255,255,0.08)',borderRadius:14,padding:'24px 28px',marginBottom:14}}>
          <div style={{fontSize:10,fontWeight:700,letterSpacing:'2.5px',textTransform:'uppercase',color:C.yellow,marginBottom:6}}>{Q_TAGS[i]}</div>
          <div style={{fontSize:17,fontWeight:500,marginBottom:5,lineHeight:1.35}}>{Q_LABELS[i]}</div>
          <div style={{fontSize:13,fontWeight:300,fontStyle:'italic',color:C.grey,marginBottom:13,lineHeight:1.5}}>{Q_SUBS[i]}</div>
          <textarea
            value={draft[k]}
            placeholder={Q_PH[i]}
            onChange={e => setDraft(prev => ({...prev, [k]: e.target.value}))}
            onFocus={() => setFocusQ(k)}
            onBlur={() => setFocusQ(null)}
            style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,color:C.white,fontSize:15,fontWeight:300,padding:'12px 15px',resize:'vertical',lineHeight:1.65,minHeight:i===2?70:88}}
          />
        </div>
      ))}

      <Divider label="later today"/>

      <div style={{background:focusQ==='q4'?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.03)',border:focusQ==='q4'?'1px solid rgba(245,194,0,0.3)':'1px solid rgba(255,255,255,0.08)',borderRadius:14,padding:'24px 28px',marginBottom:14}}>
        <div style={{fontSize:10,fontWeight:700,letterSpacing:'2.5px',textTransform:'uppercase',color:C.yellow,marginBottom:6}}>{Q_TAGS[3]}</div>
        <div style={{fontSize:17,fontWeight:500,marginBottom:5,lineHeight:1.35}}>{Q_LABELS[3]}</div>
        <div style={{fontSize:13,fontWeight:300,fontStyle:'italic',color:C.grey,marginBottom:13,lineHeight:1.5}}>{Q_SUBS[3]}</div>
        <textarea
          value={draft.q4}
          placeholder={Q_PH[3]}
          onChange={e => setDraft(prev => ({...prev, q4: e.target.value}))}
          onFocus={() => setFocusQ('q4')}
          onBlur={() => setFocusQ(null)}
          style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,color:C.white,fontSize:15,fontWeight:300,padding:'12px 15px',resize:'vertical',lineHeight:1.65,minHeight:88}}
        />
      </div>

      <div style={{display:'flex',gap:12,marginTop:22,flexWrap:'wrap'}}>
        <Btn onClick={saveEntry}>Save today's entry ✓</Btn>
        <Btn ghost onClick={() => setDraft({q1:'',q2:'',q3:'',q4:''})}>Clear</Btn>
      </div>
    </div>
  );
}

// ── WEEK TAB ─────────────────────────────────────────────────────────────────
function WeekTab({ entries, stm, selWeek, setSelWeek, aiState, aiData, aiErr, generateInsights, clearInsights, copyEmail }) {
  const availableWeeks = getAvailableWeeks(entries);
  const selected = availableWeeks.find(w => w.wk === selWeek) || availableWeeks[0];
  if (!selected) return null;
  const { monday, isCurrent } = selected;
  const friday = new Date(monday); friday.setDate(monday.getDate()+4);
  const we = getWeekEntries(entries, monday);
  const count = we.length;
  const wn = getWeekNum(monday);

  const AI_THEMES = [
    {key:'patterns',    label:'Emerging Patterns',      color:'#f5c200'},
    {key:'tensions',    label:'Tensions Worth Naming',   color:'#7eb8e8'},
    {key:'stm_progress',label:'Progress on Your STM',   color:'#6fcf97'},
    {key:'energy',      label:'Energy & Emotional Tone', color:'#e8a07e'},
  ];

  return (
    <div className="fu">
      <div style={{marginBottom:22}}>
        <SLabel c="Reviewing week"/>
        <div style={{position:'relative',display:'inline-block',minWidth:280}}>
          <select value={selWeek||''} onChange={e => setSelWeek(e.target.value)}
            style={{width:'100%',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.18)',borderRadius:8,color:C.white,fontSize:14,padding:'11px 40px 11px 16px',cursor:'pointer'}}>
            {availableWeeks.map(w => <option key={w.wk} value={w.wk} style={{background:'#1a3466',color:C.white}}>{w.label}</option>)}
          </select>
          <div style={{position:'absolute',right:14,top:'50%',transform:'translateY(-50%)',pointerEvents:'none',color:C.yellow,fontSize:12}}>▾</div>
        </div>
      </div>

      <div style={{background:'linear-gradient(135deg,#1a3466,#2a4a7f)',borderRadius:16,padding:'28px 32px',marginBottom:26,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:-40,right:-40,width:160,height:160,background:'rgba(245,194,0,0.06)',borderRadius:'50%',pointerEvents:'none'}}/>
        <div style={{fontSize:11,letterSpacing:'3px',textTransform:'uppercase',color:C.yellow,marginBottom:7,fontWeight:700}}>Week {wn} {isCurrent?'· Current':'· Past'}</div>
        <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:27,marginBottom:7}}>{monday.getDate()} {MONTHS[monday.getMonth()]} – {friday.getDate()} {MONTHS[friday.getMonth()]} {friday.getFullYear()}</div>
        <div style={{fontSize:14,fontWeight:300,color:C.pale}}>{count} {count===1?'entry':'entries'} · <em>{trunc(stm,52)}</em></div>
      </div>

      {count < 3 ? (
        <div style={{background:'rgba(245,194,0,0.05)',border:'1px solid rgba(245,194,0,0.2)',borderRadius:16,padding:'28px 32px',marginBottom:26,textAlign:'center'}}>
          <div style={{fontSize:24,marginBottom:12}}>✦</div>
          <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:21,marginBottom:10}}>AI Insights unlock at 3 entries</div>
          <div style={{fontSize:14,fontWeight:300,color:C.pale,lineHeight:1.7,maxWidth:360,margin:'0 auto 14px'}}>
            {isCurrent ? `Complete ${3-count} more ${3-count===1?'entry':'entries'} this week to unlock.` : `This week only has ${count} ${count===1?'entry':'entries'} — AI insights need at least 3.`}
          </div>
          <div style={{fontSize:12,color:C.grey}}>{count} of 3 entries</div>
        </div>
      ) : aiState==='idle' ? (
        <div style={{background:'rgba(245,194,0,0.05)',border:'1px solid rgba(245,194,0,0.2)',borderRadius:16,padding:'28px 32px',marginBottom:26}}>
          <SLabel c="AI Coaching Insights"/>
          <div style={{fontSize:15,fontWeight:300,color:C.pale,lineHeight:1.7,marginBottom:20}}>{count} entries ready. Your AI coach will analyse patterns, tensions, STM progress, and energy shifts.</div>
          <Btn onClick={() => generateInsights(we)}>Generate my insights ✦</Btn>
        </div>
      ) : aiState==='loading' ? (
        <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(245,194,0,0.2)',borderRadius:16,padding:'28px 32px',marginBottom:26,display:'flex',flexDirection:'column',alignItems:'center',gap:16,paddingTop:42,paddingBottom:42}}>
          <div style={{width:38,height:38,borderRadius:'50%',border:'3px solid rgba(245,194,0,0.15)',borderTopColor:C.yellow,animation:'spin 0.9s linear infinite'}}/>
          <div style={{fontSize:14,fontWeight:300,color:C.pale,fontStyle:'italic'}}>Your coach is reading your week…</div>
        </div>
      ) : aiState==='error' ? (
        <div style={{background:'rgba(245,194,0,0.05)',border:'1px solid rgba(245,194,0,0.2)',borderRadius:16,padding:'28px 32px',marginBottom:26}}>
          <SLabel c="AI insights unavailable"/>
          <div style={{fontSize:14,fontWeight:300,color:C.pale,marginBottom:10}}>Could not generate insights right now.</div>
          <div style={{background:'rgba(0,0,0,0.25)',borderRadius:8,padding:'10px 14px',marginBottom:16}}><span style={{fontSize:12,color:'#e8a07e',fontFamily:'monospace'}}>{aiErr}</span></div>
          <Btn ghost onClick={() => generateInsights(we)}>↺ Try again</Btn>
        </div>
      ) : aiData ? (
        <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(245,194,0,0.25)',borderRadius:16,padding:'28px 32px',marginBottom:26}}>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:22}}>
            <div style={{background:C.yellow,color:C.navy,fontSize:10,fontWeight:800,letterSpacing:'1.5px',textTransform:'uppercase',padding:'4px 10px',borderRadius:20}}>AI Coach</div>
            <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:20}}>Your weekly insights</div>
          </div>
          {AI_THEMES.map((t,idx) => (
            <div key={t.key} style={{borderBottom:idx<AI_THEMES.length-1?'1px solid rgba(255,255,255,0.07)':'none',padding:'16px 0',paddingTop:idx===0?0:16}}>
              <div style={{fontSize:10,fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:t.color,marginBottom:8,display:'flex',alignItems:'center',gap:8}}>
                <div style={{width:7,height:7,borderRadius:'50%',background:t.color,flexShrink:0}}/>{t.label}
              </div>
              <div style={{fontSize:15,fontWeight:300,color:C.offWhite,lineHeight:1.8}}>{aiData[t.key]}</div>
            </div>
          ))}
          {aiData.questions?.length > 0 && (
            <div style={{marginTop:20}}>
              <SLabel c="Questions to sit with"/>
              {aiData.questions.map((q,i) => (
                <div key={i} style={{background:'rgba(245,194,0,0.06)',border:'1px solid rgba(245,194,0,0.15)',borderRadius:10,padding:'13px 18px 13px 36px',marginBottom:9,fontSize:15,color:C.pale,fontWeight:300,lineHeight:1.6,fontStyle:'italic',position:'relative'}}>
                  <span style={{position:'absolute',left:13,top:14,color:C.yellow,fontWeight:800,fontStyle:'normal',fontSize:14}}>?</span>{q}
                </div>
              ))}
            </div>
          )}
          <div style={{marginTop:18}}><Btn ghost small onClick={clearInsights}>↺ Regenerate</Btn></div>
        </div>
      ) : null}

      {count > 0 && [{label:'What you noticed',key:'q1'},{label:'What you wanted',key:'q2'},{label:'Your one thing each day',key:'q3'},{label:'The best of this week',key:'q4'}].map(s => {
        const rows = we.filter(e => e[s.key]); if (!rows.length) return null;
        return (
          <div key={s.key} style={{marginBottom:26}}>
            <SLabel c={s.label}/>
            {rows.map(e => (
              <div key={e.key} style={{background:'rgba(255,255,255,0.04)',borderLeft:'3px solid #f5c200',borderRadius:'0 10px 10px 0',padding:'13px 17px',marginBottom:9}}>
                <div style={{fontSize:11,fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',color:C.grey,marginBottom:5}}>{e.day}</div>
                <div style={{fontSize:15,fontWeight:300,color:C.offWhite,lineHeight:1.7}}>{e[s.key]}</div>
              </div>
            ))}
          </div>
        );
      })}

      {count > 0 && <div style={{display:'flex',gap:12,marginTop:8}}><Btn onClick={() => copyEmail(we,wn,monday)}>Copy for Outlook email ✉</Btn></div>}
    </div>
  );
}

// ── HISTORY TAB ──────────────────────────────────────────────────────────────
function HistoryTab({ entries }) {
  const keys = Object.keys(entries).sort((a,b) => b.localeCompare(a));
  return (
    <div className="fu">
      <div style={{fontSize:11,fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:C.yellow,marginBottom:14}}>Your entries</div>
      <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:'clamp(26px,5vw,42px)',lineHeight:1.1,marginBottom:30}}>Everything you've written.</div>
      {!keys.length ? <div style={{color:C.grey,fontSize:15}}>No entries yet.</div> : keys.map(key => (
        <div key={key} style={{marginBottom:26}}>
          <div style={{fontSize:11,fontWeight:700,letterSpacing:'2px',textTransform:'uppercase',color:C.yellow,marginBottom:11}}>{formatDate(key)}</div>
          {Q_KEYS.map((q,i) => entries[key][q] ? (
            <div key={q} style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:10,padding:'13px 17px',marginBottom:7}}>
              <div style={{fontSize:11,fontWeight:600,letterSpacing:'1.5px',textTransform:'uppercase',color:C.grey,marginBottom:5}}>{Q_LABELS[i]}</div>
              <div style={{fontSize:14,fontWeight:300,color:C.offWhite,lineHeight:1.65}}>{entries[key][q]}</div>
            </div>
          ) : null)}
        </div>
      ))}
    </div>
  );
}

// ── SETTINGS TAB ─────────────────────────────────────────────────────────────
function SettingsTab({ stm, stmEdit, setStmEdit, saveStm, exportJSON, importJSON, showToast }) {
  const handleFile = e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => importJSON(ev.target.result);
    reader.readAsText(file);
  };
  return (
    <div className="fu">
      <div style={{fontSize:11,fontWeight:700,letterSpacing:'3px',textTransform:'uppercase',color:C.yellow,marginBottom:14}}>Settings</div>
      <div style={{fontFamily:"'DM Serif Display',Georgia,serif",fontSize:'clamp(26px,5vw,42px)',lineHeight:1.1,marginBottom:30}}>Your journal preferences.</div>

      {[
        { label:'Your Something That Matters', hint:'Update or refine your STM at any time. Each new draft gets you closer.', content: (
          <>
            <textarea value={stmEdit} onChange={e=>setStmEdit(e.target.value)} placeholder="My Something That Matters is…"
              style={{width:'100%',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,color:C.white,fontSize:15,fontWeight:300,padding:'12px 15px',resize:'vertical',lineHeight:1.65,minHeight:88}}/>
            <div style={{marginTop:14}}><Btn onClick={saveStm}>Save STM</Btn></div>
          </>
        )},
        { label:'Weekly Summary Email', hint:"Generate AI insights in the Weekly Review tab, then click 'Copy for Outlook' — your full summary is formatted and ready to paste.", content: (
          <div style={{fontSize:13,color:C.grey,fontStyle:'italic'}}>Best sent to yourself on Saturday or Sunday as a weekly ritual.</div>
        )},
        { label:'Export & Import', hint:'Export your entries as a JSON backup. Import a previous backup to restore entries.', content: (
          <>
            <div style={{marginBottom:14}}><Btn ghost onClick={exportJSON}>Export all entries (JSON)</Btn></div>
            <div style={{fontSize:13,fontWeight:600,color:C.pale,marginBottom:10}}>Import from file</div>
            <input type="file" accept=".json" onChange={handleFile}
              style={{fontSize:13,color:C.pale,background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:8,padding:'10px 14px',width:'100%',cursor:'pointer'}}/>
          </>
        )},
      ].map(block => (
        <div key={block.label} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:12,padding:'22px 26px',marginBottom:16}}>
          <SLabel c={block.label}/>
          <div style={{fontSize:14,fontWeight:300,color:C.pale,lineHeight:1.65,marginBottom:14}}>{block.hint}</div>
          {block.content}
        </div>
      ))}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const today = new Date();

  const [tab,     setTab]     = useState('today');
  const [stm,     setStm]     = useState(SEED.stm);
  const [stmEdit, setStmEdit] = useState(SEED.stm);
  const [entries, setEntries] = useState(SEED.entries);
  const [draft,   setDraft]   = useState({q1:'',q2:'',q3:'',q4:''});
  const [focusQ,  setFocusQ]  = useState(null);
  const [aiCache, setAiCache] = useState({});
  const [aiState, setAiState] = useState('idle');
  const [aiData,  setAiData]  = useState(null);
  const [aiErr,   setAiErr]   = useState('');
  const [toast,   setToast]   = useState({msg:'',show:false});
  const [selWeek, setSelWeek] = useState(null);

  // Load today's entry into draft on mount + set default week
  useEffect(() => {
    const e = entries[todayKey()];
    if (e) setDraft({q1:e.q1||'',q2:e.q2||'',q3:e.q3||'',q4:e.q4||''});
    const weeks = getAvailableWeeks(entries);
    const withEntries = weeks.find(w => getWeekEntries(entries, w.monday).length > 0);
    setSelWeek(withEntries ? withEntries.wk : weeks[0].wk);
  }, []);

  // Sync AI cache when selected week changes
  useEffect(() => {
    if (!selWeek) return;
    if (aiCache[selWeek]) { setAiData(aiCache[selWeek]); setAiState('done'); }
    else { setAiState('idle'); setAiData(null); }
  }, [selWeek]);

  const showToast = msg => { setToast({msg,show:true}); setTimeout(()=>setToast(t=>({...t,show:false})),3000); };

  const saveEntry = () => {
    if (!draft.q1&&!draft.q2&&!draft.q3&&!draft.q4) { showToast('Write something first.'); return; }
    const key = todayKey();
    setEntries(e => ({...e, [key]: {...draft, saved: new Date().toISOString()}}));
    const wk = getWeekKey(today);
    setAiCache(c => { const n={...c}; delete n[wk]; return n; });
    if (tab==='week' && selWeek===wk) { setAiState('idle'); setAiData(null); }
    showToast('Entry saved ✓');
  };

  const saveStm = () => { setStm(stmEdit); showToast('STM updated.'); };

  const exportJSON = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({stm,entries,exported:new Date().toISOString()},null,2)],{type:'application/json'}));
    a.download = `andrewwynne-journal-${todayKey()}.json`;
    a.click();
  };

  const importJSON = text => {
    try {
      const data = JSON.parse(text);
      if (data.entries) {
        setEntries(prev => ({...prev, ...data.entries}));
        if (data.stm) { setStm(data.stm); setStmEdit(data.stm); }
        showToast('Entries imported ✓');
      } else { showToast('Invalid file format.'); }
    } catch { showToast('Could not parse file.'); }
  };

  const copyEmail = (we, wn, monday) => {
    const friday = new Date(monday); friday.setDate(monday.getDate()+4);
    const lines = [];
    lines.push('ANDREWWYNNE — WEEKLY JOURNAL SUMMARY');
    lines.push(`Week ${wn} · ${monday.getDate()} ${MONTHS[monday.getMonth()]} – ${friday.getDate()} ${MONTHS[friday.getMonth()]} ${friday.getFullYear()}`);
    lines.push(`Something That Matters: ${stm||'Not set'}\n`);
    if (aiData) {
      lines.push('─── AI COACHING INSIGHTS ───\n');
      const lbls = {patterns:'EMERGING PATTERNS',tensions:'TENSIONS WORTH NAMING',stm_progress:'PROGRESS ON YOUR STM',energy:'ENERGY & EMOTIONAL TONE'};
      ['patterns','tensions','stm_progress','energy'].forEach(k => lines.push(`${lbls[k]}\n${aiData[k]}\n`));
      if (aiData.questions?.length) { lines.push('QUESTIONS TO SIT WITH'); aiData.questions.forEach(q => lines.push(`? ${q}`)); lines.push(''); }
    }
    lines.push("─── THIS WEEK'S ENTRIES ───\n");
    Q_KEYS.forEach((k,i) => { const rows=we.filter(e=>e[k]); if(!rows.length)return; lines.push(Q_LABELS[i].toUpperCase()); rows.forEach(e=>lines.push(`${e.day}: ${e[k]}`)); lines.push(''); });
    navigator.clipboard.writeText(lines.join('\n')).then(()=>showToast('Copied! Paste into Outlook.')).catch(()=>showToast('Copy failed — try again.'));
  };

  const generateInsights = async we => {
    setAiState('loading'); setAiErr('');
    const journalText = we.map(e => {
      const lines = [];
      if (e.q1) lines.push(`  What I noticed: ${e.q1}`);
      if (e.q2) lines.push(`  What I wanted: ${e.q2}`);
      if (e.q3) lines.push(`  My one thing: ${e.q3}`);
      if (e.q4) lines.push(`  Best thing: ${e.q4}`);
      return `${e.day}:\n${lines.join('\n')}`;
    }).join('\n\n');

    const prompt = `You are an executive coach — trusted, warm, direct, gently challenging. You don't flatter or hedge. You notice what matters and name it with care.

Your client journals daily using four reflective questions:
1. "What do you notice?" (Be Present)
2. "What do you want?" (Be Clear)
3. "What's the one thing?" (Be Focused)
4. "What's the best thing that happened?" (Be Open-Hearted)

Their Something That Matters (STM): "${stm||'Not yet specified'}"

This week's entries:
${journalText}

Return ONLY a valid JSON object — no preamble, no markdown fences:
{
  "patterns": "2-3 sentences on the most significant emerging patterns. Specific and grounded in their actual words.",
  "tensions": "2-3 sentences on contradictions or things being circled or avoided. Honest and direct.",
  "stm_progress": "2-3 sentences on progress toward their STM. Name both movement and stalling honestly.",
  "energy": "2-3 sentences on emotional tone and energy shifts across the week.",
  "questions": ["Specific coaching question 1","Specific coaching question 2","Specific coaching question 3"]
}`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {'Content-Type':'application/json','anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
        body: JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,messages:[{role:'user',content:prompt}]})
      });
      if (!res.ok) { const t=await res.text().catch(()=>''); throw new Error(`API error ${res.status}${t?': '+t.slice(0,160):''}`); }
      const data = await res.json();
      const text = (data.content||[]).map(b=>b.text||'').join('');
      const match = text.replace(/```json|```/g,'').trim().match(/\{[\s\S]*\}/);
      if (!match) throw new Error('Unexpected response format — please try again.');
      const parsed = JSON.parse(match[0]);
      setAiCache(c => ({...c, [selWeek]: parsed}));
      setAiData(parsed); setAiState('done');
    } catch(err) { setAiErr(err.message||'Unknown error'); setAiState('error'); }
  };

  const clearInsights = () => {
    setAiCache(c => { const n={...c}; delete n[selWeek]; return n; });
    setAiData(null); setAiState('idle');
  };

  return (
    <>
      <style>{css}</style>
      <div style={{fontFamily:"'DM Sans','Helvetica Neue',sans-serif",background:C.navy,minHeight:'100vh',color:C.white,position:'relative'}}>
        <div style={{position:'fixed',inset:0,background:'radial-gradient(ellipse 80% 60% at 10% 20%,rgba(26,52,102,0.6),transparent 60%),radial-gradient(ellipse 60% 80% at 90% 80%,rgba(42,74,127,0.3),transparent 60%)',pointerEvents:'none',zIndex:0}}/>

        <div style={{position:'relative',zIndex:10,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'20px 36px',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
          <div style={{fontWeight:500,fontSize:20,letterSpacing:'-0.5px'}}>andrew<span style={{color:C.yellow}}>wynne</span></div>
          <div style={{fontSize:13,fontWeight:300,color:C.pale}}>{DAYS[today.getDay()]}, {today.getDate()} {MONTHS[today.getMonth()]} {today.getFullYear()}</div>
        </div>

        <div style={{position:'relative',zIndex:10,display:'flex',padding:'0 36px',borderBottom:'1px solid rgba(255,255,255,0.08)',overflowX:'auto'}}>
          {[['today','Today'],['week','Weekly Review'],['history','Entries'],['settings','Settings']].map(([id,label]) => (
            <button key={id} onClick={() => setTab(id)} style={{background:'none',border:'none',fontSize:13,fontWeight:tab===id?600:400,color:tab===id?C.white:C.grey,padding:'12px 16px',borderBottom:tab===id?`2px solid ${C.yellow}`:'2px solid transparent',whiteSpace:'nowrap'}}>
              {label}
            </button>
          ))}
        </div>

        <div style={{position:'relative',zIndex:10,maxWidth:700,margin:'0 auto',padding:'40px 24px 80px'}}>
          {tab==='today' && (
            <TodayTab
              entries={entries} draft={draft} setDraft={setDraft}
              focusQ={focusQ} setFocusQ={setFocusQ}
              saveEntry={saveEntry} stm={stm}
            />
          )}
          {tab==='week' && (
            <WeekTab
              entries={entries} stm={stm} selWeek={selWeek} setSelWeek={setSelWeek}
              aiState={aiState} aiData={aiData} aiErr={aiErr}
              generateInsights={generateInsights} clearInsights={clearInsights}
              copyEmail={copyEmail}
            />
          )}
          {tab==='history' && <HistoryTab entries={entries}/>}
          {tab==='settings' && (
            <SettingsTab
              stm={stm} stmEdit={stmEdit} setStmEdit={setStmEdit}
              saveStm={saveStm} exportJSON={exportJSON} importJSON={importJSON}
              showToast={showToast}
            />
          )}
        </div>

        <div style={{position:'fixed',bottom:26,left:'50%',transform:`translateX(-50%) translateY(${toast.show?0:80}px)`,background:C.yellow,color:C.navy,fontSize:14,fontWeight:700,padding:'11px 22px',borderRadius:40,zIndex:200,transition:'transform 0.35s cubic-bezier(0.34,1.56,0.64,1)',whiteSpace:'nowrap',pointerEvents:'none'}}>
          {toast.msg}
        </div>
      </div>
    </>
  );
}
