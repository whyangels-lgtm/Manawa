/* MANAWA personalised sequencing, independent of the ready-made catalogue.
   An explicit movement position and equipment list are used rather than the old
   display categories or generic "prop" labels. No automatic chair/wall practice. */
(function(root){
  'use strict';
  const defs = [];
  // position, intensity, one-side, required equipment, planned hold cap, names
  function add(position, level, paired, props, cap, ids) {
    for (const id of ids.split(' ').filter(Boolean)) defs.push({id,position,level,paired,props,cap});
  }
  add('standing',0,false,[],90,'mountain-pose mountain-with-overhead-reach standing-side-to-side-reach standing-hip-circles standing-arm-circles standing-hip-hinge wide-stance-sway standing-chest-opener star-pose');
  add('standing',0,true,[],90,'standing-side-stretch standing-shoulder-stretch standing-triceps-stretch');
  add('standing',1,false,[],45,'chair-pose goddess-pose standing-forward-fold half-lift');
  add('standing',1,true,[],60,'warrior-i warrior-ii reverse-warrior triangle-pose extended-side-angle crescent-lunge tree-pose revolved-lunge-preparation warrior-iii-preparation skandasana-preparation triangle-hand-on-hip humble-warrior-preparation');
  add('standing',1,true,['blocks'],60,'pyramid-pose');
  add('standing',1,false,['blocks'],90,'wide-leg-forward-fold supported-squat supported-garland-squat');
  add('kneeling',0,false,[],75,'tabletop-pose cat-cow tabletop-rock-back forearm-tabletop child-s-pose kneeling-seat high-kneeling');
  add('kneeling',0,false,['bolster'],150,'wide-knee-child-s-pose puppy-pose');
  add('kneeling',0,true,[],75,'thread-the-needle side-child-s-pose gate-pose low-lunge-side-reach low-lunge half-split kneeling-open-twist');
  add('kneeling',0,false,['blocks'],90,'hero-pose-supported');
  add('kneeling',1,true,[],45,'bird-dog kneeling-side-plank');
  add('kneeling',1,true,['blocks'],75,'lizard-pose-preparation');
  add('kneeling',1,true,['blocks','blanket'],75,'supported-pigeon-preparation');
  add('kneeling',1,false,[],45,'downward-facing-dog kneeling-chest-opener forearm-plank-preparation puppy-prayer-variation');
  add('prone',0,false,[],100,'sphinx-pose crocodile-rest prone-shoulder-extension');
  add('prone',0,true,[],100,'half-frog-rest');
  add('prone',0,false,['bolster'],150,'sphinx-with-bolster prone-savasana');
  add('prone',1,false,[],45,'locust-preparation cobra-pose');
  add('prone',1,true,[],45,'prone-bent-knee-leg-lift prone-quad-stretch');
  add('seated',0,false,[],150,'easy-seat shoulder-rolls seated-cat-cow seated-wrist-circles staff-pose bound-angle seated-wide-angle seated-knees-hug seated-cross-leg-fold');
  add('seated',0,false,['blanket'],160,'seated-meditation-with-support');
  add('seated',0,false,['blocks'],120,'seated-wide-leg-fold');
  add('seated',0,false,[],120,'seated-forward-fold');
  add('seated',0,true,[],120,'seated-side-bend seated-twist head-to-knee-pose wrist-flexor-stretch seated-half-butterfly marichi-twist-preparation');
  add('seated',0,true,['strap'],90,'seated-cow-face-arms-preparation');
  add('seated',1,false,[],40,'boat-preparation reverse-tabletop');
  add('side',0,true,[],100,'side-lying-twist');
  add('side',0,false,['bolster'],180,'side-lying-rest side-lying-savasana seated-side-lying-rest');
  add('side',0,true,['bolster'],150,'supported-side-bend-on-bolster');
  add('side',1,true,[],45,'side-lying-clam side-lying-leg-lift');
  add('supine',0,false,[],150,'constructive-rest constructive-rest-with-breath pelvic-tilts windshield-wipers both-knees-to-chest happy-baby-variation reclined-cactus-arms');
  add('supine',0,true,[],150,'knee-to-chest reclined-figure-four supine-hamstring-stretch supported-knee-hug reclined-crescent');
  add('supine',0,true,['strap'],150,'reclined-hand-to-big-toe');
  add('supine',0,true,['bolster'],180,'supine-twist supported-supine-twist');
  add('supine',0,false,['bolster'],180,'supported-fish reclined-bound-angle reclined-butterfly-with-support supported-savasana-with-bolster supported-corpse-pose-with-eye-pillow calves-on-bolster');
  add('supine',0,false,['blanket'],180,'reclined-chest-opener');
  add('supine',0,false,['blocks'],90,'supported-bridge');
  add('supine',1,false,[],60,'supine-marching bridge-pose');
  add('supine',0,false,[],300,'savasana');

  // v33: visually checked mat-based additions and restored poses.
  add("kneeling",0,false,["bolster"],150,"supported-child-s-pose");
  add("standing",0,true,[],65,"standing-prayer-twist");
  add("standing",1,true,[],40,"revolved-chair-preparation");
  add("standing",0,true,[],75,"standing-calf-stretch");
  add("standing",1,true,[],40,"standing-knee-hug-balance");
  add("kneeling",1,false,[],35,"knees-down-high-plank");
  add("kneeling",1,false,[],35,"dolphin-preparation");
  add("kneeling",1,true,["blocks"],55,"low-lunge-twist-preparation");
  add("kneeling",0,false,[],35,"kneeling-toe-stretch");
  add("kneeling",0,false,[],90,"extended-puppy-mat");
  add("seated",0,true,[],65,"seated-neck-release-mat");
  add("seated",0,true,[],85,"bharadvaja-twist");
  add("seated",0,true,[],100,"deer-pose");
  add("seated",0,true,[],90,"seated-figure-four-mat");
  add("seated",0,false,[],110,"butterfly-forward-fold");
  add("seated",0,true,[],80,"revolved-head-to-knee-preparation");
  add("seated",0,true,[],80,"seated-wide-leg-side-bend");
  add("supine",0,false,[],150,"reclined-butterfly-mat");
  add("supine",0,true,[],120,"supine-twist-mat");
  add("supine",0,true,[],100,"half-happy-baby");
  add("supine",0,true,["strap"],90,"reclined-strap-side-stretch");
  add("supine",1,false,[],40,"dead-bug-preparation");
  add("seated",0,true,["bolster"],150,"supported-belly-twist");
  add("side",0,true,["strap"],65,"side-lying-quad-strap");
  const byId=new Map(defs.map(d=>[d.id,d]));
  // Only these compatible, ordered chains are repeated side-by-side. Balance
  // poses, independent mobility exercises and cooling holds remain separate.
  const flowChains=[
    {key:'warrior-chain',position:'standing',ids:['warrior-ii','reverse-warrior','extended-side-angle','triangle-pose'],
      reset:'Ease out, straighten the knees, return your feet to a stable neutral stance, then set up the opposite side.'},
    {key:'lunge-chain',position:'kneeling',ids:['low-lunge','low-lunge-side-reach','low-lunge-twist-preparation','half-split'],
      reset:'Bring your hands to the mat, gently return to hands and knees, then bring the other foot forward.'}
  ];
  const flowMembers=new Set(flowChains.flatMap(c=>c.ids));

  const routes = {
    restful: ['seated','side','supine'],
    gentle: ['seated','kneeling','prone','side','supine'],
    steady: ['standing','kneeling','prone','seated','side','supine']
  };
  // Selection within each position follows this intentional progression.
  const order={
    standing:'mountain-pose mountain-with-overhead-reach standing-arm-circles standing-shoulder-stretch standing-triceps-stretch standing-chest-opener standing-prayer-twist standing-side-to-side-reach standing-side-stretch standing-crescent-side-bend standing-hip-circles wide-stance-sway standing-hip-hinge standing-calf-stretch star-pose chair-pose revolved-chair-preparation goddess-pose skandasana-preparation warrior-i crescent-lunge warrior-ii reverse-warrior extended-side-angle triangle-pose triangle-hand-on-hip revolved-lunge-preparation humble-warrior-preparation tree-pose standing-knee-hug-balance warrior-iii-preparation pyramid-pose wide-leg-forward-fold supported-squat supported-garland-squat standing-forward-fold half-lift',
    kneeling:'high-kneeling kneeling-seat kneeling-toe-stretch hero-pose-supported kneeling-chest-opener tabletop-pose cat-cow tabletop-rock-back downward-facing-dog dolphin-preparation bird-dog kneeling-open-twist thread-the-needle forearm-tabletop knees-down-plank knees-down-high-plank forearm-plank-preparation kneeling-side-plank low-lunge low-lunge-hands-on-thigh low-lunge-side-reach low-lunge-twist-preparation half-split lizard-pose-preparation gate-pose supported-pigeon-preparation puppy-pose extended-puppy-mat puppy-prayer-variation side-child-s-pose wide-knee-child-s-pose supported-child-s-pose child-s-pose',
    prone:'crocodile-rest sphinx-pose sphinx-with-bolster cobra-pose prone-shoulder-extension locust-preparation gentle-locust prone-bent-knee-leg-lift prone-quad-stretch half-frog-rest prone-savasana',
    seated:'easy-seat seated-meditation-with-support shoulder-rolls seated-neck-release-mat seated-wrist-circles wrist-flexor-stretch seated-cat-cow seated-side-bend seated-twist bharadvaja-twist marichi-twist-preparation seated-cow-face-arms-preparation seated-knees-hug seated-figure-four-mat boat-preparation reverse-tabletop staff-pose deer-pose seated-half-butterfly head-to-knee-pose revolved-head-to-knee-preparation bound-angle butterfly-forward-fold seated-wide-angle seated-wide-leg-side-bend seated-wide-leg-fold seated-forward-fold seated-cross-leg-fold supported-belly-twist',
    side:'side-lying-clam side-lying-leg-lift side-lying-quad-strap side-lying-twist supported-side-bend-on-bolster side-lying-rest seated-side-lying-rest side-lying-savasana',
    supine:'constructive-rest pelvic-tilts windshield-wipers supine-marching dead-bug-preparation bridge-pose supported-bridge knee-to-chest supported-knee-hug both-knees-to-chest reclined-figure-four supine-hamstring-stretch reclined-hand-to-big-toe reclined-strap-side-stretch happy-baby-variation half-happy-baby reclined-crescent crossed-ankle-twist supine-twist supine-twist-mat supported-supine-twist reclined-butterfly-mat reclined-bound-angle reclined-butterfly-with-support reclined-cactus-arms reclined-chest-opener supported-fish constructive-rest-with-breath calves-on-bolster supported-corpse-pose-with-eye-pillow supported-savasana-with-bolster savasana'
  };
  const positionCue = {
    'standing>kneeling':'Soften your knees, hinge forward and lower one knee at a time onto the mat, using your hands for support.',
    'standing>seated':'Lower carefully to a seat using your hands or available support.',
    'standing>side':'Lower carefully to a seat, then ease onto your side.',
    'standing>supine':'Lower carefully to a seat, roll onto your side and then onto your back.',
    'kneeling>prone':'From hands and knees, lower gently onto your front.',
    'kneeling>seated':'Shift back and lower your hips to a comfortable seat.',
    'kneeling>side':'Lower your hips to a seat, then ease onto your side.',
    'kneeling>supine':'Lower your hips to a seat, then roll onto your side and back.',
    'prone>seated':'Roll gently onto your side and use your hands to come to a comfortable seat.',
    'prone>side':'Roll gently from your front onto your side.',
    'prone>supine':'Roll gently onto your side and then onto your back.',
    'seated>kneeling':'Turn carefully onto your hands and knees.',
    'seated>prone':'Turn onto hands and knees and lower gently onto your front.',
    'seated>side':'Use your hands to lower slowly onto your side.',
    'seated>supine':'Lower onto your side, then roll onto your back.',
    'side>supine':'Roll slowly onto your back.'
  };
  // Alternatives are near-identical movement families. Allow only one per
  // custom practice (except necessary warm-up / finishing movement).
  const aliases=[
    'standing-side-to-side-reach standing-side-stretch standing-crescent-side-bend',
    'supported-squat supported-garland-squat',
    'standing-hip-hinge standing-forward-fold',
    'kneeling-seat hero-pose-supported',
    'low-lunge low-lunge-hands-on-thigh',
    'child-s-pose supported-child-s-pose wide-knee-child-s-pose',
    'puppy-pose puppy-prayer-variation extended-puppy-mat',
    'sphinx-pose sphinx-with-bolster cobra-pose',
    'locust-preparation gentle-locust prone-shoulder-extension',
    'side-lying-rest seated-side-lying-rest side-lying-savasana',
    'seated-wide-angle seated-wide-leg-fold seated-wide-leg-side-bend',
    'seated-half-butterfly head-to-knee-pose revolved-head-to-knee-preparation',
    'seated-twist bharadvaja-twist marichi-twist-preparation',
    'constructive-rest constructive-rest-with-breath',
    'knee-to-chest supported-knee-hug',
    'supine-hamstring-stretch reclined-hand-to-big-toe reclined-strap-side-stretch',
    'supine-twist supported-supine-twist crossed-ankle-twist supine-twist-mat',
    'reclined-bound-angle reclined-butterfly-with-support reclined-butterfly-mat',
    'savasana supported-savasana-with-bolster supported-corpse-pose-with-eye-pillow calves-on-bolster',
    'bound-angle butterfly-forward-fold',
    'happy-baby-variation half-happy-baby',
    'reclined-figure-four seated-figure-four-mat',
    'prone-quad-stretch side-lying-quad-strap',
    'forearm-plank-preparation knees-down-high-plank',
    'supine-marching dead-bug-preparation',
    'standing-prayer-twist revolved-chair-preparation',
    'bridge-pose supported-bridge'
  ];
  const alias=new Map();aliases.forEach((s,i)=>s.split(' ').forEach(id=>alias.set(id,'family-'+i)));
  const rank=(p)=>{const i=(order[p.position]||'').split(' ').indexOf(p.id);return i<0?999:i};
  function build({state, poses, templates=[], previous=[], recordings=null, rng=Math.random}) {
    const lookup=new Map(poses.map(p=>[p.id,p]));
    const budget=Number(state.duration)*60;
    if(!Number.isFinite(budget)||budget<120) return null;
    const quiet=['sleepy','unsettled','tender'].includes(state.feeling);
    const steady=state.intensity==='steady'&&!quiet;
    const flow=steady&&state.feeling==='energised';
    const route=quiet?routes.restful:steady?routes.steady:routes.gentle;
    const available=new Set(state.props||[]), excluded=new Set(state.excluded||[]);
    const prior=new Set(previous);
    const eligible=d=>{let p=d&&lookup.get(d.id);return p&&!p.archived&&(!recordings||recordings.has(p.audioFile||p.id))&&!excluded.has(d.id)&&d.level<=Number(steady)&&d.props.every(x=>available.has(x));};
    const template=templates.map(t=>({t,s:4*Number(t.feeling?.includes(state.feeling))+2*Number(t.intensity===state.intensity)-Math.abs((t.minutes||15)-state.duration)/30+rng()})).sort((a,b)=>b.s-a.s)[0]?.t;
    const bias=new Set(template?.poses||[]);
    const seen=new Set(), seenFamilies=new Set(), selected=[];
    let total=0;
    const weight=d=> (bias.has(d.id)?1.6:0)-(prior.has(d.id)?3:0)+rng()*2.8;
    const choose=(d,seconds,phase,required=false)=>{
      if(!eligible(d)||seen.has(d.id)||seenFamilies.has(alias.get(d.id)||d.id)) return false;
      let cost=seconds*(d.paired?2:1);
      if(total+cost>budget) return false;
      seen.add(d.id);seenFamilies.add(alias.get(d.id)||d.id);selected.push({...d,seconds,phase,required});
      total+=cost;
      return true;
    };
    const rest=(quiet&&available.has('bolster')?['supported-savasana-with-bolster','savasana','constructive-rest','calves-on-bolster','supported-corpse-pose-with-eye-pillow','constructive-rest-with-breath','reclined-cactus-arms']:['savasana','constructive-rest','supported-savasana-with-bolster','constructive-rest-with-breath','supported-corpse-pose-with-eye-pillow','calves-on-bolster','reclined-cactus-arms']).map(x=>byId.get(x)).find(eligible);
    if(!rest) return null;
    const restTime=Math.min(300,Math.max(60,Math.round(budget*(quiet?.18:.12))));
    choose(rest,restTime,'Final rest',true);
    const start=(steady?['mountain-pose','mountain-with-overhead-reach']:['easy-seat','seated-meditation-with-support','staff-pose','bound-angle']).map(x=>byId.get(x)).find(d=>eligible(d)&&!seen.has(d.id));
    if(start)choose(start,30,'Warm-up',true);
    // Vinyasa-inspired practice uses a compatible sequence on one side,
    // then mirrors the entire sequence. Preflight the complete block so an
    // exclusion, missing recording or short session never creates a half block.
    let actualFlow=false;
    const chosenChains=new Map();
    if(flow){
      const coreIds=['standing-forward-fold','half-lift','downward-facing-dog'];
      const coreReady=coreIds.every(id=>eligible(byId.get(id)));
      const maxPerChain=budget<=300?2:budget<=900?3:4;
      const flowHold=budget<=300?20:25;
      for(const chain of flowChains){
        // A five-minute practice needs just one complete bilateral block.
        if(budget<=300&&actualFlow)break;
        if(!eligible(byId.get(chain.ids[0])))continue;
        // Vary the compatible follow-on shapes between practices, retaining
        // their original movement order and always keeping the anchor first.
        const followers=chain.ids.slice(1).filter(id=>eligible(byId.get(id)))
          .map(id=>({id,score:weight(byId.get(id))}))
          .sort((a,b)=>b.score-a.score).slice(0,maxPerChain-1).map(x=>x.id);
        const ids=chain.ids.filter((id,i)=>i===0||followers.includes(id));
        if(ids.length<2)continue;
        // Reserve time for the descent if there is room. A kneeling block
        // without the descent is still possible via the position transition cue.
        const coreReserve=!actualFlow&&coreReady&&budget-total>=2*ids.length*flowHold+45?45:0;
        const cost=ids.length*2*flowHold;
        if(total+cost+coreReserve>budget)continue;
        // Members are distinct, have different alias families, and are not
        // already selected by warm-up or final rest.
        if(ids.some(id=>seen.has(id)||seenFamilies.has(alias.get(id)||id)))continue;
        for(const id of ids){
          choose(byId.get(id),flowHold,'Flow',true);
          selected.at(-1).flowBlock=chain.key;
        }
        chosenChains.set(chain.key,chain);
        actualFlow=true;
        if(coreReserve){
          for(const id of coreIds)choose(byId.get(id),15,'Flow',true);
        }
      }
      if(actualFlow&&total+20<=budget)choose(byId.get('mountain-with-overhead-reach'),20,'Warm-up',true);
    }
    const short=budget<=300;
    const positions=route.filter(p=>!short||p===(steady?'standing':'seated')||p==='supine'||(steady&&p==='kneeling'));
    const pool=defs.filter(d=>eligible(d)&&positions.includes(d.position)&&!seen.has(d.id)&&(!actualFlow||!flowMembers.has(d.id)));
    const minHold=quiet?45:25;
    const maxSteps=Math.max(3,Math.round((budget-restTime)/(quiet?85:55)));
    // Pick within positions proportionally, with enough floor and rest work.
    const ratio=quiet?{seated:.30,side:.18,supine:.52}:steady?{standing:.33,kneeling:.24,prone:.09,seated:.11,side:.07,supine:.16}:{seated:.28,kneeling:.23,prone:.12,side:.10,supine:.27};
    const addMore=(d)=>choose(d,Math.min(d.cap,minHold),d.position==='supine'||d.position==='side'?'Cool-down':'Main practice');
    const lockedStanding=actualFlow;
    for(const pos of positions) {
      const desired=Math.max(1,Math.round(maxSteps*(ratio[pos]||0)));
      const list=pool.filter(d=>d.position===pos).map(d=>({d,s:weight(d)})).sort((a,b)=>b.s-a.s);
      let count=selected.filter(d=>d.position===pos&&d.phase!=='Final rest').length;
      for(const {d} of list){
        if(count>=desired) break;
        if(lockedStanding&&pos==='standing'&&['standing-hip-hinge','wide-leg-forward-fold','supported-squat','supported-garland-squat'].includes(d.id))continue;
        if(addMore(d)) count++;
      }
    }
    // Long practices gain additional distinct shapes rather than recurring poses.
    const fill=pool.map(d=>({d,s:weight(d)})).sort((a,b)=>b.s-a.s);
    for(const {d} of fill){
      if(selected.length>=maxSteps+2||total>=budget*.75)break;
      if(lockedStanding&&d.position==='standing'&&['standing-hip-hinge','wide-leg-forward-fold','supported-squat','supported-garland-squat'].includes(d.id))continue;
      addMore(d);
    }
    if(selected.length<3) return null;
    // Allocate remaining time up to pose-specific caps, keeping both sides equal.
    // If caps are reached, choose more unused poses before shortening.
    const extend=()=>{
      let moved=false;
      for(const d of selected){
        const n=d.paired?2:1, room=Math.min(d.cap-d.seconds, Math.floor((budget-total)/n),5);
        if(room>0){d.seconds+=room;total+=n*room;moved=true;}
      }
      return moved;
    };
    while(total<budget&&extend()){}
    for(const {d} of fill){
      if(budget-total<minHold)break;
      if(addMore(d))while(total<budget&&extend()){}
    }
    const seq=selected.filter(d=>d.phase!=='Final rest').sort((a,b)=>route.indexOf(a.position)-route.indexOf(b.position)||rank(a)-rank(b));
    // A start on the back must not be followed by a rise to standing/seat.
    if(!start&&seq.length===0)return null;
    seq.push(selected.find(d=>d.phase==='Final rest'));
    const steps=[];let lastPosition=null;
    const emittedBlocks=new Set();
    const transitionTo=position=>lastPosition&&lastPosition!==position
      ?(positionCue[lastPosition+'>'+position]||'Release the previous shape slowly before moving into the next.')+' ':'';
    const stepBase=d=>({id:d.id,position:d.position,seconds:d.seconds,phase:d.phase,props:d.props.slice()});
    for(const d of seq){
      if(d.flowBlock){
        if(emittedBlocks.has(d.flowBlock))continue;
        emittedBlocks.add(d.flowBlock);
        const chain=chosenChains.get(d.flowBlock);
        // Do not let rank-sorted non-chain poses slip between the two sides.
        const members=chain.ids.map(id=>seq.find(p=>p.id===id&&p.flowBlock===chain.key)).filter(Boolean);
        for(const [si,side] of ['right','left'].entries()){
          for(const [i,member] of members.entries()){
            const p=lookup.get(member.id);
            const first=i===0;
            const prefix=first
              ?(si?chain.reset+' ':transitionTo(member.position))+'Begin the '+side+'-side flow, with your '+side+' foot forward. '
              :'Keep your '+side+' foot forward as you move gently into the next shape. ';
            steps.push({...stepBase(member),title:p.name+' · '+side,side,
              phase:'Flow · '+side+' side',flowBlock:chain.key,
              flowEdge:first?(si?'switch':'start'):'continue',
              cue:prefix+(p.steps||p.summary||p.name)});
            lastPosition=member.position;
          }
        }
        continue;
      }
      const p=lookup.get(d.id), prefix=transitionTo(d.position);
      // Reverse Warrior requires the Warrior II setup even outside a flow.
      const text=(d.id==='reverse-warrior'?'Set up a comfortable Warrior II stance first. ':'')+(p.steps||p.summary||p.name);
      const base=stepBase(d);
      if(d.paired){
        for(const [i,side] of ['right','left'].entries())steps.push({...base,title:p.name+' · '+side,side,cue:(i?'Ease out and change sides. ':prefix)+(d.id==='reclined-crescent'?'Curve gently toward your '+side+' side. ':'Practise on the '+side+' side. ')+text});
      }else steps.push({...base,cue:prefix+text});
      lastPosition=d.position;
    }
    return {id:'manawa-custom',templateId:template?.id,label:'Custom sequence',title:'Your personalised MANAWA sequence',description:(quiet?'Gentle, settling mat practice':actualFlow?'Gentle breath-led Vinyasa-inspired flow · complete each connected side before switching':steady?'Steady Hatha-inspired mat practice':'Gentle mobility and Hatha-inspired mat practice')+(total<budget?' · Shorter practice to avoid repetition':''),steps,seconds:total,budget};
  }
  root.MANAWA_PERSONALISED={build,defs,positionCue,routes};
})(typeof window!=='undefined'?window:globalThis);
