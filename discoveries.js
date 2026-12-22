// Each entry keeps its position so shared result numbers survive future editions.
const discoveries = (() => {
  'use strict';
  const lives = [
    ['Kyoto','You run a stationery shop that opens at eleven. The woman upstairs leaves persimmons at your door. You have a bicycle, a slightly overweight cat and Wednesdays off.',29],
    ['Copenhagen','You sell flowers from a blue cargo bike. On the way home you leave the last bunch on a bench. Someone has started leaving you coffee there.',8],
    ['Edinburgh','Your bookshop has two armchairs. Every Thursday two strangers come in, read for an hour and leave together. This has been going on for nine years.',29],
    ['Jeju','You make ceramic bowls in an old tangerine shed. The crooked ones stay in your kitchen. Your friends all reckon these are the good ones.',15],
    ['Penang','Your café has eight seats and a very loose opening time. The man from the next shop lets himself in at seven to make you both kopi.',10],
    ['Menton','You bake lemon tarts. On warm days you take the long way home along the seawall, carrying a box marked “slightly imperfect”.',8],
    ['Skye','You look after a lighthouse. A seal with one white eyebrow turns up most evenings. You tell her what came in the post.',5],
    ['Naxos','You mend fishing nets by the harbour and feed eleven cats. The ferry timetable has a photo of you on it. You’re in the background, holding a twelfth cat.',2],
    ['Taipei','You subtitle old films. Sometimes you slip a phrase your grandmother used to say into a scene. Your sister always catches it.',23],
    ['Lisbon','You drive the first tram up the hill. A small boy in striped pyjamas waves from the third floor. You ring the bell twice for him.',12],
    ['Singapore','You run a secondhand record shop upstairs in Katong. At four, the uncle downstairs brings up two curry puffs and asks for the same Teresa Teng song.',21],
    ['Hobart','You restore wooden boats. Every boat gets a tiny brass plate with the name of someone who taught you something. Your old art teacher is on a very fine dinghy.',22],
    ['Paris','You tune pianos in apartments with impossible staircases. Your favourite client pays partly in peach jam and always lets you finish the song.',17],
    ['Uji','You grow tea on a hillside. Your work trousers have a pocket sewn especially for a little radio. You know every word to the traffic report in Osaka.',5],
    ['Reykjavík','You keep the keys to a neighbourhood swimming pool. The steam rises pink in the morning. You swim the first two lengths alone.',30],
    ['Melbourne','You repair film cameras. Customers sometimes bring back the first photo they took. You’ve wallpapered the darkroom door with them.',28],
    ['Vancouver','You lead very short walks through very tall trees. Your longest tour travelled 300 metres. There was a particularly good mushroom.',7],
    ['Hoi An','You tailor linen shirts in a yellow house. Every shirt has a secret inside pocket just big enough for a love letter or some emergency snack money.',26],
    ['Bergen','You give the weather report on local radio. You’ve come up with forty different ways to say rain. Today it’s the kind that suits a good book.',22],
    ['Bangkok','You paint signs for neighbourhood shops. Every sign has a tiny mango hidden somewhere in the lettering. Children keep a list.',18],
    ['Vienna','You work in a silent reading room. At closing time you walk from table to table, gently waking the same three regulars.',3],
    ['Tainan','You make breakfast in a shop with no menu. The first customer is always a woman finishing the night shift. You save her the best corner piece.',8],
    ['Montréal','You host the midnight phone-in. On Tuesdays people call to describe their dreams. Last week two callers described the same yellow house.',17],
    ['Luang Prabang','You ferry people across the river. Once a week your niece takes over and you get to sit at the front with your feet in the water.',22],
    ['Florence','You bind books by hand. A cabinet in the back is full of things found between pages. Today you found a pressed violet and a very old bus ticket.',13]
  ];
  const exhibits = [
    ['The Good Spoon','Stainless steel, circa 2008','One of fourteen apparently identical spoons in the drawer. The only one its owner will use. On loan until breakfast.',15],
    ['The Chair','Beech, cotton, yesterday’s jeans','A transitional habitat for clothes too clean for the wash and too worn for the wardrobe. The chair itself was last seen in June.',24],
    ['A Bag of Bags','Polythene, various dates','The outer bag is considered particularly good and must never be used. The inner bags are also considered particularly good.',18],
    ['The Permanent Dent','Cotton and seven years of naps','A precise impression of one sleeping head. Restored by hand each morning and promptly recreated by the cat.',3],
    ['The Missing Half','One sock, provenance disputed','Its partner was last seen entering a washing machine in 2017. The search continues every time the fitted sheets are changed.',28],
    ['The Small Box','Corrugated cardboard, free with delivery','Selected by the resident cat over a purpose-built bed costing $89. The artist is currently inside and has declined an interview.',25],
    ['Sunday, 4.17 pm','Sunlight on a tiled floor','The last recorded moment of the weekend before somebody mentioned Monday. Please stand in the warm patch for as long as you like.',10],
    ['The Backup Key','Brass and faded red string','Moved to a very safe place in 2012. The object on display is a replica.',4],
    ['The Unsent Postcard','Paper and excellent intentions','Purchased on the first day of a trip. Written on the plane home. Now lives in the very same flat as the intended recipient.',26],
    ['The Last Five Minutes','An alarm clock, repeatedly postponed','First exhibited at 7.00 am. Shown again by popular demand at 7.05, 7.10 and 7.15.',1]
  ];
  const suppers = [
    ['Taipei','8.17 pm','Braised pork rice|Garlic greens|Winter melon tea','A fan rattles above your plastic stool. Whatever the next table ordered smells incredible.'],
    ['Sapporo','6.03 pm','Miso ramen|Extra butter|A cold glass of water','Snow is piling up on the bicycles outside. You take off your glasses and wait for them to clear.'],
    ['George Town','7.22 pm','Char kway teow|Iced barley|Cendol for two','You’ve found a table under the awning. The rain begins just as the last plate lands.'],
    ['Naples','9.14 pm','Margherita pizza|Fried courgette flowers|Lemon granita','A scooter squeezes past your table. The waiter folds the paper tablecloth around the last two slices for you.'],
    ['Singapore','10.42 pm','Prata kosong|Egg prata|Teh halia','Two friends have dragged over another table. Somebody is still in their office shoes. Nobody is going home yet.'],
    ['Seoul','8.45 pm','Kimchi jjigae|Steamed egg|Purple rice','Your coat is draped over a stool. The stew keeps bubbling long after it arrives.'],
    ['Hanoi','7.09 pm','Bún chả|Crab spring rolls|Iced lime soda','You can see the cook fanning the charcoal from your seat. A small dog has parked itself on your shoe.'],
    ['Istanbul','6.56 pm','Grilled sea bass|Shepherd’s salad|Tea in a tulip glass','The last ferry leaves a line of white foam across the water. The waiter brings another glass of tea.'],
    ['Paris','8.01 pm','French onion soup|Warm bread|Pear tart','Your tiny table wobbles. Somebody folds a metro ticket under one leg. It works.'],
    ['Bangkok','9.32 pm','Basil chicken over rice|Crispy fried egg|Mango sticky rice','The cook cracks an egg into a smoking wok. You hear the edges crisp up from across the street.']
  ];
  const films = [
    ['I Was Going to Go Out','Drama · 12 min','At nine she makes ambitious plans. By three she’s back in her pyjamas.','I have never felt so represented.',1],
    ['The Last Bus to Bed','Thriller · 8 min','A passenger closes her eyes for one stop and wakes up outside the depot.','The driver deserves an award.',12],
    ['One More Chapter','Epic · 183 min','Time slips away as a reader negotiates with her alarm clock.','Saw it twice. Slept through work.',29],
    ['A Cat on My Good Chair','Documentary · 47 min','One woman stands in her own living room for the entire film.','A remarkable performance by the chair.',25],
    ['Five More Minutes','Sequel · 5 min','A sleepy commuter returns to the dream she left unfinished.','The ending felt alarmingly familiar.',3],
    ['The Laundry Can Wait','Suspense · 28 min','A mysterious beep comes from the kitchen every three minutes. Neither flatmate investigates.','An extraordinary use of silence.',22],
    ['We Should Catch Up Soon','Romance · 4 years','Two adults attempt to find a weekend when both are free.','Still waiting for a release date.',17],
    ['The Last Clean Mug','Western · 17 min','Two sleepy strangers approach the office pantry from opposite ends.','The tension is steeped to perfection.',10],
    ['Nobody Told Me There Would Be People','Horror · 23 min','A small gathering turns out to include friends of friends.','Watched from behind a cushion.',23],
    ['The Disappearing Weekend','Mystery · 48 hours','A detective wakes up on Monday with only a croissant receipt to go on.','Where did Saturday go?',8],
    ['The Emotional Support Bottle','Road movie · 51 min','A man retraces his entire commute in search of a very specific tumbler.','A surprisingly moving reunion.',2],
    ['I’ll Start on Monday','Fantasy · 90 min','The inhabitants of a quiet town discover that every morning is Sunday.','Already looking at property there.',13]
  ];
  const rooms=[
    ['101','Above the bakery','Warm bread and a very late breakfast.'],
    ['204','Salt on the windowsill','Leave the balcony doors open tonight.'],
    ['307','The rain cabin','A downpour is scheduled for every afternoon.'],
    ['404','Do not disturb','Nobody knows where to find you.'],
    ['505','Under the eaves','All of Paris, just below your pillow.']
  ];
  const atlas = new Image();
  atlas.src='art/views.webp';
  const view = (ctx,n,x,y,w,h) => {
    if(!atlas.naturalWidth)return;
    const sw=atlas.naturalWidth/3,sh=atlas.naturalHeight/2;
    const a=Math.min(sw*.94,sh*.94*w/h),b=a*h/w;
    ctx.drawImage(atlas,sw*(n%3+.5)-a/2,sh*(Math.floor(n/3)+.5)-b/2,a,b,x,y,w,h);
  };

  function open({id,add,button,box,choose,result,pngPreview,art,cleanup}) {
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const random=n=>Math.floor(Math.random()*n);
    const node=(tag,cls,text='')=>{const el=add(tag,text);el.className=cls;return el};
    function strip(label,action){
      const btn=button(label,action);
      btn.className='turn';
      return btn;
    }
    function deck(list,btn,paint){
      let i=choose(list.length);
      const show=()=>{result(i);paint(list[i],i)};
      show();
      let remaining=[];
      strip(btn,()=>{
        if(!remaining.length)remaining=list.map((_,j)=>j).filter(j=>j!==i);
        i=remaining.splice(random(remaining.length),1)[0];
        show();
      });
    }
    function textBlock(parent,tag,cls,str){
      const el=document.createElement(tag);
      el.className=cls;el.textContent=str;parent.append(el);return el;
    }
    function vignette(parent,n){
      const img=art(n).cloneNode(true);
      img.className='vignette'; img.alt='';parent.append(img);
    }
    function printable(file,label,width,height){
      const sheet=add('canvas');sheet.width=width;sheet.height=height;
      const ctx=sheet.getContext('2d');
      if(!ctx){sheet.remove();add('p','Please try another browser for the image.');return;}
      const save=node('a','primary',label);save.download=file+'.png';
      const publish=pngPreview(sheet,save);
      const line=(text,y,font,max=width-94,x=width/2)=>{
        ctx.font=font;ctx.textAlign='center';ctx.fillText(text,x,y,max);
      };
      return {ctx,line,publish,save};
    }
    if(id===13 || id===15 || id===18){
      const card=node('article','print-card '+({13:'letter',15:'exhibit',18:'receipt'})[id]);
      card.setAttribute('aria-live','polite');
      const put=(tag,cls,str)=>textBlock(card,tag,cls,str);
      if(id===13)deck(lives,'Try another life',([city,story,n])=>{
        card.replaceChildren();vignette(card,n);put('small','','In another life, you live in');
        put('h3','',city);put('p','',story);
      });
      if(id===15){
        const key='sleepfolio-vol01-exhibits';
        let saved=new Set(),current;
        try{saved=new Set(JSON.parse(localStorage.getItem(key))||[])}catch{}
        const fav=button('',()=>{
          saved.has(current)?saved.delete(current):saved.add(current);
          try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
          refresh();
        });
        const album=node('details','album');
        const heading=textBlock(album,'summary','','');
        const list=textBlock(album,'div','display-case','');
        function refresh(){
          fav.textContent=saved.has(current)?'Remove from my shelf':'Keep on my shelf';
          album.hidden=!saved.size;
          heading.textContent='My shelf · '+saved.size+' of '+exhibits.length;
          list.replaceChildren();
          exhibits.forEach((entry,j)=>{
            if(saved.has(j))textBlock(list,'button','',entry[0]).onclick=()=>display(entry,j);
          });
        }
        let i=choose(exhibits.length);
        function display([name,material,copy,n],j){
          current=i=j;result(i);
          card.replaceChildren();
          put('small','','Exhibit '+String(j+1).padStart(3,'0')+'   /   Ordinary things');
          vignette(card,n);put('h3','',name);put('em','',material);put('p','',copy);refresh();
        }
        display(exhibits[i],i);
        strip('Next exhibit',()=>{i=(i+1)%exhibits.length;display(exhibits[i],i)});
        box.append(fav,album);
      }
      if(id===18)deck(suppers,'Take me somewhere else',([city,time,menu,story])=>{
        card.replaceChildren();put('small','','TABLE 01   /   '+time);put('h3','',city);
        put('div','menu',menu.split('|').join('\n'));put('p','',story);put('small','','ON THE HOUSE');
      });
    }
    if(id===23){
      const paper=printable('Pocket-cinema','Download ticket',1000,1170);
      if(!paper)return;
      const {ctx:c,line,publish,save}=paper;
      box.querySelector('.keepsake').classList.add('poster');
      let redraw;
      deck(films,'Another screening',([title,genre,story,quote,n],i)=>{
        const img=art(n);
        redraw=()=>{
          c.fillStyle='#6d242f';c.fillRect(0,0,1000,1170);
          c.lineWidth=3;c.strokeStyle='#e9bd7c';c.strokeRect(22,22,956,1126);
          c.fillStyle='#ffe5b4';line('T H E    P O C K E T    C I N E M A',90,'32px Georgia');
          if(img.naturalWidth)c.drawImage(img,310,128,380,357);
          line(title,575,'bold 68px Georgia');line(genre,637,'italic 44px Georgia');
          const words=story.split(' ');let row='',y=725;
          c.font='39px Georgia';
          for(const word of words){
            if(c.measureText(row+word).width>860){line(row,y,'39px Georgia');row='';y+=49;}
            row+=word+' ';
          }
          line(row,y,'39px Georgia');
          line('“'+quote+'”',927,'italic 39px Georgia',886);
          c.fillStyle='#ffe5b4';c.fillRect(24,980,952,166);
          c.fillStyle='#6d242f';line('ADMIT ONE   /   ROW '+String.fromCharCode(65+i%6)+'   /   SEAT '+(i+1)+'   /   9.15 PM',1057,'34px monospace');
          line('sleepfolio.',1114,'bold 36px Georgia');
          publish([title,genre,story,quote].join('. '));
        };
        redraw();
        if(!img.complete)img.addEventListener('load',()=>redraw(),{once:true});
      });
      box.append(save);
    }
    if(id===4){
      const personal=node('input','guest');
      personal.type='text';personal.placeholder='Guest name (optional)';personal.maxLength=24;
      personal.setAttribute('aria-label','Guest name');
      const paper=printable('Room-key','Download wallpaper',1080,2340);
      if(!paper)return;
      const {ctx:c,line,publish,save}=paper;
      const selector=node('select','room-list');
      selector.setAttribute('aria-label','Choose your room');
      rooms.forEach(([num,name],i)=>selector.add(new Option(num+' · '+name,i)));
      selector.value=choose(rooms.length);
      box.prepend(selector);
      function draw(){
        if(!selector.isConnected)return;
        const i=+selector.value,[num,name,copy]=rooms[i];
        result(i);
        if(!atlas.naturalWidth)return;
        c.fillStyle='#38293d';c.fillRect(0,0,1080,2340);
        view(c,i,0,435,1080,1080);
        const shade=c.createLinearGradient(0,435,0,1515);
        shade.addColorStop(0,'#38293d');shade.addColorStop(.25,'#38293d00');
        shade.addColorStop(.8,'#38293d00');shade.addColorStop(1,'#38293d');
        c.fillStyle=shade;c.fillRect(0,435,1080,1080);
        c.fillStyle='#f8da9e';c.beginPath();c.arc(540,1485,122,0,2*Math.PI);c.fill();
        c.strokeStyle=c.fillStyle='#38293d';c.lineWidth=4;c.beginPath();c.arc(540,1485,111,0,2*Math.PI);c.stroke();
        line('ROOM',1465,'28px monospace');line(num,1548,'bold 86px Georgia');
        c.fillStyle='#f8da9e';line(name,1730,'italic 82px Georgia');
        line(copy,1825,'44px Georgia');line(personal.value.trim()||'Registered guest',1950,'54px Georgia');
        line('H O T E L    S L E E P F O L I O',2100,'32px Georgia');
        publish('Room '+num+' · '+name+'. '+copy);
      }
      selector.onchange=personal.oninput=draw;draw();
      if(!atlas.complete)atlas.addEventListener('load',draw,{once:true});
      if(!atlas.naturalWidth){
        save.setAttribute('aria-disabled','true');
        const failed=()=>{
          if(selector.isConnected)box.replaceChildren('The rooms couldn’t load. Please refresh to try again.');
        };
        if(atlas.complete)failed();
        else atlas.addEventListener('error',failed,{once:true});
      }
    }
    if(id===11||id===19){
      const fog=id===11;
      const scene=node('div','vista');
      const background=add('canvas'),surface=add('canvas');
      for(const el of [background,surface]){el.width=840;el.height=650;scene.append(el)}
      const b=background.getContext('2d'),c=surface.getContext('2d');
      if(!b||!c){scene.remove();add('p','This scene needs a browser with canvas support.');return}
      const W=840,H=650;
      let place=fog?2:5;
      function scenery(){
        if(atlas.naturalWidth)view(b,place,0,0,W,H);
        else if(art(place+1).naturalWidth)b.drawImage(art(place+1),0,0,W,H);
      }
      scenery();
      if(!atlas.complete)atlas.addEventListener('load',scenery,{once:true});
      function point(e){
        const r=surface.getBoundingClientRect();
        return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
      }
      if(fog){
        surface.setAttribute('aria-label','Draw on the misted window or press Wipe clean');
        function mist(alpha){
          c.fillStyle='rgba(220,231,226,'+alpha+')';c.fillRect(0,0,W,H);
          for(let i=0;i<1200*alpha;i++){
            const x=random(W),y=random(H),r=1+Math.random()*4;
            c.fillStyle='#697e8d42';c.beginPath();c.ellipse(x,y,r,r*1.4,0,0,7);c.fill();
            c.fillStyle='#ffffffac';c.fillRect(x-1,y-r,2,2);
          }
        }
        function reset(){c.clearRect(0,0,W,H);mist(.86)}
        reset();let prev=null,last=0;
        function wipe(e){
          const p=point(e);
          last=performance.now();
          c.save();c.globalCompositeOperation='destination-out';
          c.lineWidth=53;c.lineCap='round';c.shadowBlur=12;c.shadowColor='#000';
          c.beginPath();c.moveTo(...(prev||p));c.lineTo(p[0]+.01,p[1]);c.stroke();c.restore();
          prev=p;
        }
        surface.onpointerdown=e=>{surface.setPointerCapture(e.pointerId);prev=null;wipe(e)};
        surface.onpointermove=e=>{if(surface.hasPointerCapture(e.pointerId))wipe(e)};
        surface.onlostpointercapture=()=>prev=null;
        const row=node('div','scene-controls');
        row.append(button('Wipe clean',()=>{c.clearRect(0,0,W,H);last=performance.now()}),
          button('Fog up',reset),button('Next view',()=>{place=(place+1)%5;scenery();reset()}));
        if(!reduce){
          const timer=setInterval(()=>{if(last&&performance.now()-last>2700){mist(.027);if(performance.now()-last>13700){last=0;reset()}}},160);
          cleanup(()=>clearInterval(timer));
        }
      }else{
        surface.setAttribute('aria-label','Aquarium. Tap anywhere to feed the fish.');
        const fish=['#ff944a','#ffe49a','#fc7763','#72dece','#ffb350','#ffedc5'].map((color,i)=>({
          color,x:100+i*120,y:140+(i*117)%350,scale:.65+(i%3)*.23,dir:i%2?1:-1
        }));
        let target=null,tick=0,frame,then=0;
        function oval(x,y,w,h,fill,angle=0){
          c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fillStyle=fill;c.fill();
        }
        function paint(now){
          const dt=Math.min(2,(now-then)/16.67);then=now;tick+=dt;
          c.clearRect(0,0,W,H);
          for(let i=0;i<19;i++){
            const y=H-(tick*(1+i%3*.23)+i*169)%H;
            const x=110+(i*127)%630+13*Math.sin(y/50);
            oval(x,y,3+i%7,3+i%7,'#cefff742');oval(x-2,y-2,2,2,'#fff9');
          }
          if(target){
            for(let i=0;i<6;i++)oval(target.x+i*12-30,target.y+9*Math.sin(i*4),5,5,'#ffe4a2');
            if(tick-target.time>182)target=null;
          }
          fish.forEach((f,i)=>{
            const t=tick*.034+i*9;
            if(target){
              const dx=target.x+70*Math.cos(i*1.05)-f.x,dy=target.y+58*Math.sin(i*1.05)-f.y;
              if(Math.abs(dx)>4)f.dir=Math.sign(dx);
              const ratio=reduce?1:Math.min(.05,6/Math.hypot(dx,dy))*dt;
              f.x+=dx*ratio;f.y+=dy*ratio;
            }else{
              f.x+=f.dir*dt*(1.3+Math.sin(t*.5)*.6);
              f.y+=dt*(.55*Math.cos(t*.6)+(155+i*56-f.y)*.006);
              if(f.x>W-60)f.dir=-1;
              if(f.x<60)f.dir=1;
            }
            c.save();c.translate(f.x,f.y+6*Math.sin(t));c.scale(f.dir*f.scale,f.scale);
            c.rotate(.08*Math.sin(t));c.fillStyle=f.color;
            c.beginPath();c.moveTo(-22,0);c.lineTo(-68,Math.sin(t*3)*7-27);
            c.quadraticCurveTo(-58,0,-68,Math.sin(t*3)*7+27);c.closePath();c.fill();
            oval(-6,-17,22,12,'#ffb766',.3);
            oval(0,0,46,26,f.color);c.save();c.clip();
            for(let j=-24;j<=12;j+=18)oval(j,-8,5,34,i%2?'#324f66ad':'#fff4d1',.18);
            c.restore();oval(-7,8,18,8,'#b53f365e',-.3);
            oval(29,-4,7,7,'#fff4d1');oval(31,-4,4,4,'#14364b');c.restore();
          });
          if(!reduce)frame=requestAnimationFrame(paint);
        }
        function feed([x,y]){
          target={x:Math.max(130,Math.min(W-130,x)),y:Math.max(115,Math.min(H-115,y)),time:tick};
          if(reduce)paint(then);
        }
        surface.onclick=e=>feed(point(e));
        const row=node('div','scene-controls');
        row.append(button('Feed the fish',()=>feed([random(W),random(H)])),
          button('Lights out',e=>{
            const night=scene.classList.toggle('night');
            e.currentTarget.textContent=night?'Lights on':'Lights out';
          }));
        paint(0);cleanup(()=>cancelAnimationFrame(frame));
      }
    }
    if(id===21){
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio){add('p','Your browser can’t play these sounds.');return}
      let audio;
      const keys=node('div','soundboard'),status=node('output','sound-note');
      function stop(){
        if(audio){audio.close().catch(()=>{});audio=null}
        status.textContent='';
      }
      cleanup(stop);
      function play(label,i){
        stop();
        try{
          audio=new Audio();
          const ac=audio;
          audio.resume().catch(()=>{if(ac===audio)status.textContent='Check your audio settings.'});
          const start=ac.currentTime+.04;
          function sound(offset,hz,duration,level=.075,type='sine',end=hz){
            const when=start+offset;
            const osc=ac.createOscillator(),gain=ac.createGain();
            osc.type=type;osc.frequency.setValueAtTime(hz,when);
            osc.frequency.exponentialRampToValueAtTime(end,when+duration);
            gain.gain.setValueAtTime(0,when);gain.gain.linearRampToValueAtTime(level,when+.005);
            gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
            osc.connect(gain).connect(ac.destination);osc.start(when);osc.stop(when+duration);
          }
          if(i===0)for(let j=0;j<2;j++)for(let k=0;k<8;k++){
            sound(j*1.25+k*.08,840,.28);sound(j*1.25+k*.08+.04,1060,.26);
          }
          if(i===1){
            [697,852,770,941,697].forEach((hz,j)=>{
              sound(j*.15,hz,.23);sound(j*.15,[1336,1209,1477][j%3],.23);
            });
            sound(.8,1850,1.2,.04,'square',2100);
            for(let j=0;j<90;j++)sound(1.25+j*.013,340+random(2100),.045,.03,'sawtooth');
          }
          if(i===2){
            for(const offset of [0,.2,.32,.53,.79,.92,1.1]){
              sound(offset,860,.045,.09,'square',140);sound(offset+.05,330,.09,.07,'triangle',98);
            }
            sound(1.27,1490,1.2);sound(1.28,3010,.8,.028);
          }
          if(i===3){
            for(let j=0;j<4;j++)sound(j*.095,720,.12,.05,'triangle',1450);
            sound(.62,620,.13,.16,'sawtooth',61);sound(.72,280,.09,.12,'square',76);
            sound(.9,186,.75,.04,'sawtooth',411);
          }
          if(i===4)for(let j=0;j<3;j++)for(let k=0;k<24;k++){
            sound(j*.69+k*.022,260+((k*19)%90),.056,.065,'sawtooth',155);
          }
          if(i===5)[392,587,784,740,494,587].forEach((hz,j)=>{
            sound(j*.17,hz,1.65,.13);sound(j*.17,hz*2,1.2,.025);
          });
          status.textContent=label;
        }catch{stop();status.textContent='Couldn’t start audio in this browser.'}
      }
      ['Landline','Dial-up','Typewriter','Film camera','Dot matrix','Start-up'].forEach((label,i)=>{
        keys.append(button(label,()=>play(label,i)));
      });
      strip('Stop sound',stop);
    }
  }
  return {open};
})();
