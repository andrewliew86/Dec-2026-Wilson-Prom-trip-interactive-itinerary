const $=s=>document.querySelector(s), modal=$('dialog'),set=(s,h)=>$(s).innerHTML=h
let day=0,mode=0,found=[]
try{found=JSON.parse(localStorage.promPals||'[]')}catch{}
if(!found.includes(1)&&!localStorageFlag())found.push(1)
function localStorageFlag(){try{return localStorage.promEdited==='yes'}catch{return false}}
const link=(label,url)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>'
const route=(place,label='Open in Maps')=>link(label,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place+', Victoria, Australia'))
const park='https://www.parks.vic.gov.au/places-to-see/parks/wilsons-promontory-national-park'
const weather=link('Tidal River forecast','https://www.bom.gov.au/places/vic/tidal-river/forecast/')+link('Park conditions & closures',park)
const wildlife=['Emu','Kangaroo','Wombat']
const times=['1:14','1:14','1:15','1:15','1:16']
const cottage='Black Cockatoo Cottages, 60 Foley Rd, Yanakie'
const norman='Norman Beach Car Park, Tidal River'
const squeaky='Squeaky Beach Car Park, Wilsons Promontory'
const trails={
 tidal:['4.3 km','136 m','Clockwise loop',norman,'https://www.alltrails.com/trail/australia/victoria/tidal-overlook-circuit-2?p=-1&sh=bor5ri&utm_medium=trail_share&utm_source=alltrails_virality'],
 picnic:['4.2 km','72 m','Out and back',squeaky],
 point:['5.5 km','134 m','Out and back',norman,'https://www.alltrails.com/trail/australia/victoria/pillar-point-track?p=-1&sh=bor5ri&utm_medium=trail_share&utm_source=alltrails_virality']
}
const captures={ambermoon:'24 Dec · 9:25 pm',cloudmoon:'24 Dec · 9:27 pm',vela:'25 Dec · 4:39 am'}
const spots={
ambermoon:['Christmas Eve supermoon','The Moon glowed orange through the clouds. We could still see the dark patches on its surface.','50% 50%'],
cloudmoon:['Clouds over the Moon','Two minutes later, the clouds had covered most of the Moon. Just a bright arc and a ribbon of orange light peeked through.','50% 50%'],
vela:['Vela supernova remnant','By Christmas morning the Seestar had collected 122 minutes of light. Look for the fine red threads running through the stars.','50% 50%'],
light:['South East Point','You found the lighthouse! It marks the far southeast of the Prom. The long timber jetty on the opposite side of Corner Inlet is in Port Welshpool.','96% 74%',link('Parks Victoria map','https://www.parks.vic.gov.au/-/media/project/pv/main/parks/documents/visitor-guides-and-publications/wilsons-promontory-national-park/wilsons-promontory-national-park-map-overview.pdf')],
pantry:['Trulli Pantry','Our first stop was on Whitelaw Street in Meeniyan. From here the road south led us to the Prom and our first wildlife stop.','10% 12%',route('Trulli Pantry, 82 Whitelaw Street, Meeniyan')],
gurney:['Gurneys Cidery','After the walk from Squeaky Beach to Picnic Bay we headed back up to the hills near Foster for lunch at Gurneys.','10% 12%',route('Gurneys Cidery, Foster')+link('Gurneys Cidery','https://gurneyscider.com.au/visit-us')],
ham:['Christmas ham','Two walks before Christmas lunch. From Tidal Overlook to Pillar Point, then time for ham together.','87% 38%','<p>Our Christmas lunch is marked at the cottage as a keepsake.</p>'],
bakery:['Red Pig Historic Bakery','Boxing Day started in Toora, at the historic bakery on Stanley Street. Next stop, the bird hide by Corner Inlet.','10% 12%',route('Red Pig Historic Bakery, Toora')],
hide:['Toora Bird Hide','We went birdwatching on the edge of Corner Inlet. The hide is at the end of Toora Jetty Road.','86% 15%',route('Toora Bird Hide, Toora')+link('About the hide','https://visitsouthgippsland.com.au/place/toora/toora-bird-hide/')],
jetty:['Port Welshpool Long Jetty','We finished our Boxing Day outing on the Port Welshpool waterfront, where the long jetty curves out across the water.','96% 74%',route('Long Jetty, Port Welshpool')],
lilly:['Lilly Pilly Gully Nature Walk','We traded the coastal views for a shady walk through the forest. The nature walk leads into warm temperate rainforest.','46% 72%',route('Lilly Pilly Gully Car Park, Wilsons Promontory')+link('Nature walk details','https://www.parks.vic.gov.au/places-to-see/sites/lilly-pilly-gully-nature-walk')],
board:['Rainforest boardwalk','A little timber path through the green heart of Lilly Pilly Gully. This was part of our nature walk, before we headed to Fish Creek for lunch.','55% 66%',route('Lilly Pilly Gully Car Park, Wilsons Promontory')],
wild:['Prom Wildlife Walk','We spotted kangaroos on our first day! Look for our little mob on the map near Yanakie, or open Portraits to see the wildlife up close.','86% 15%',route('Prom Wildlife Walk, Wilsons Promontory')],
squeak:['Squeaky Beach','Our Christmas Eve walk started on the white quartz sand at Squeaky Beach. We followed the coast over Leonard Point to Picnic Bay.','27% 49%',route(squeaky)],
picnic:['Picnic Bay','The walk from Squeaky Beach took us over Leonard Point, with a beach at each end and headland views in between. The distance here includes the return walk.','18% 55%'],
tidal:['Tidal Overlook Circuit','Our first Christmas Day walk climbed the headland between Norman and Leonard Bays. We followed it with a second walk to Pillar Point.','46% 72%'],
point:['Pillar Point Track','Our second Christmas Day walk took us out towards the granite lookout over Norman and Squeaky Beaches and the offshore islands.','45% 87%'],
wine:['Waratah Hills Vineyard','After the rainforest and boardwalk, we had lunch together among the vines at Waratah Hills in Fish Creek.','10% 12%',route('Waratah Hills Vineyard, 20 Cottmans Road, Fish Creek')+link('Waratah Hills','https://www.waratahhills.com.au/')],
home:['Black Cockatoo Cottages','Our base for five nights on Foley Road in Yanakie, between the hills and the Prom. This is where we set up the Seestar.','87% 38%',route(cottage)],
checkout:['Black Cockatoo Cottages','We packed up the Seestar and checked out of our cottage in Yanakie.','87% 38%',route(cottage)],
coterie:['The Coterie','Our only stop on the way back to Melbourne was The Coterie in Korumburra.','10% 12%',route('The Coterie, Korumburra')+link('Café details','https://visitsouthgippsland.com.au/place/korumburra/the-coterie/')],
melbourne:['Melbourne','Home again, with a camera roll full of the Prom and one very stubborn cloud.','87% 38%',`<button class=primary onclick="viewMemory('wild')">Open our trip album</button>`],
cloud:['Clouded out','No new images tonight. Our little cloud had other plans.','50% 12%'],
memories:['Our favourite moments','Back in Melbourne, pick a favourite photo each. Did a wombat steal the show, or did the Milky Way win?','86% 15%',`<button class=primary onclick="pals()">Our wildlife checklist</button>`],
photos:['Our trip album','Five nights at the Prom, four cloudy skies and one Christmas Eve to remember.','50% 6%',`<button class=primary onclick="viewMemory('wild')">Open our trip album</button>`],
sun:['Solar transit watch','', '97% 43%'],
date:['Sunset on the porch','Trade favourite moments of the day over a cool drink. Look west for the last light, then turn off porch lights before imaging.','87% 37%'],
prep:['Set up the Seestar','At the cottage, put the tripod on solid ground away from footsteps. Check radar, wind and cloud. Skip storms and bring the scope in if it’s wet. Remove the solar filter only once the Sun has set.','97% 48%',weather],
smc:['NGC 346','South-southwest · 52° falling to 42°. Find the bright star-forming patch within the Small Magellanic Cloud. Try 60–90 minutes.','24% 20%'],
n44:['N44 superbubble','South · about 60°. Search NGC 1929 in the Large Magellanic Cloud. Give this little bubble 90–120 minutes, then crop the stack together.','63% 8%'],
trio:['Three nebulae in Carina','Southeast · 39–58°. Frame the glowing clouds near NGC 3572, NGC 3576 and NGC 3603 together. Centre on RA 11h 13m, Dec −60° 50′. Aim for two hours.','48% 8%'],
cliff:['Gum 31 & NGC 3324','Southeast · 43–63°. Spend two hours on the curved rim around NGC 3324. Find the edge that contains Webb’s Cosmic Cliffs.','55% 7%'],
banana:['NGC 3199','Southeast · 45–65°. Try 90–120 minutes to trace the crescent of the Banana Nebula.','42% 6%'],
thor:['Thor’s Helmet','North · about 60°. Search NGC 2359. Stack for 90–120 minutes. If moonlight washes out the bubble, switch to Carina.','65% 8%'],
galaxy:['Fornax galaxy pair','High in the west. Frame NGC 1365 and NGC 1399 together. Try 45–60 minutes if the sky is clear. Moonlight will reduce contrast.','34% 7%'],
milky:['Southern Milky Way','Wide camera · Milky Way mode. From the garden, face southeast towards Vela and Carina. Try a tree silhouette as twilight fades. The bright galactic core is below the horizon.','50% 6%'],
kit:['Our garden observatory','All sessions are at the cottage. Use the S30 Pro telephoto camera in Stargazing mode for nebulae. Start with 30 s in EQ, try 60 s only if tracking is steady. Check the LP setting after each GoTo. Save FITS files.','98% 45%']
}
// Stops in the order Andrew and Siri visited them.
const plans=[
[
 ['Pantry treats & kangaroos','Meeniyan|pantry','Kangaroo spotting|wild'],
 ['Squeaky sand & cider','Start of the walk|squeak','Over Leonard Point|picnic','Lunch · Foster|gurney'],
 ['Christmas on the coast','First walk · Tidal River|tidal','Second walk|point','Christmas lunch|ham'],
 ['From the bakery to the bay','Toora|bakery','Birdwatching|hide','Port Welshpool|jetty'],
 ['Rainforest to vineyard','Nature walk|lilly','In the rainforest|board','Lunch · Fish Creek|wine'],
 ['Homeward bound','Check out · Yanakie|checkout','Korumburra|coterie','Home again|melbourne']
],
null,
Array.from({length:6},(_,i)=>i===1?['Supermoon night',...Object.keys(captures).map(k=>captures[k]+'|'+k)]:i===5?['Back in Melbourne','Our trip album|photos']:['Clouded out','No images tonight|cloud'])
]
const notes=[
 'From the pantry in Meeniyan to kangaroos in the grass at the Prom. Day one of our Christmas getaway.',
 'Two beaches, one headland and lunch in the hills. The 4.2 km includes the walk back.',
 'Two Christmas walks and a ham lunch. Together the two routes add up to 9.8 km.',
 'We followed the coast east from Toora to the long, curving jetty at Port Welshpool.',
 'The boardwalk was part of our Lilly Pilly walk. Then we headed to Waratah Hills for lunch.',
 'One stop at The Coterie in Korumburra, then all the way home to Melbourne.'
]
const moon=['8:11','9:15','10:06','10:47','11:20']
const sunIcon='<circle cx="12" cy="12" r="5" fill="#ffbb35"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
const icons=[sunIcon,'<path fill="#fc9874" d="M5 15a7 7 0 0 1 14 0"/><path d="M2 15h20M5 19h14M9 22h6M12 2v3M2 6l3 3m17-3-3 3"/>','<path fill="#ffdf81" d="M19 17A10 10 0 0 1 8 3a10 10 0 1 0 11 14Z"/><path d="M18 3v6m-3-3h6"/>']
set('nav',['Day','Night'].map((n,i)=>'<button onclick="selectMode('+(2*i)+')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+icons[i*2]+'</svg>'+n+'</button>').join(''))
set('#days',['Wed','Thu','Fri','Sat','Sun','Mon'].map((s,i)=>'<button onclick="selectDate('+i+')">'+s+'<strong>'+(23+i)+'</strong></button>').join(''))
const diary=plans[0].flatMap(([title,...entries],d)=>entries.map(e=>({d,k:e.split('|')[1]})))
const brief={ambermoon:'Supermoon',cloudmoon:'Moon & clouds',vela:'Vela',pantry:'Trulli Pantry',wild:'Kangaroos',squeak:'Squeaky Beach',picnic:'Picnic Bay',gurney:'Gurneys',tidal:'Tidal Overlook',point:'Pillar Point',ham:'Christmas ham',bakery:'Red Pig Bakery',hide:'Bird hide',jetty:'Long Jetty',lilly:'Lilly Pilly',board:'Boardwalk',wine:'Waratah Hills',home:'Our cottage',checkout:'Check out',coterie:'The Coterie',melbourne:'Melbourne',cloud:'Clouded out',memories:'Our memories',photos:'Our photos',date:'Sunset',prep:'Seestar',light:'Lighthouse',milky:'Milky Way',trio:'Carina trio',smc:'NGC 346',n44:'N44',cliff:'Gum 31',banana:'NGC 3199',thor:'Thor’s Helmet',galaxy:'Fornax pair',kit:'Seestar'}
const motifs={pantry:'🥖',wild:'🦘',gurney:'🍎',ham:'🎄',bakery:'🥐',hide:'🪶',jetty:'⚓',wine:'🍇',lilly:'🌿',board:'🌱'}
function mapPins(keys){
 const sky=mode===2&&day===1
 const extra=mode===0&&day<5?['home','light','jetty'].filter(k=>!keys.includes(k)):[]
 const here=keys.includes('ham')?extra.filter(k=>k!=='home'):extra
 const picture=[[18,24],[80,29],[18,58],[82,56],[48,84],[48,10]]
 return [...new Set([...keys,...here])].slice(0,6).map((k,i)=>{
  let id=sky?['skyWest','skyEast','skySouth','home'][i]:k
  if(sky&&k==='kit')id='home'
  return [...picture[i],id,k,brief[k]||spots[k][0]]
 })
}
function selectDate(d){
 window.stopTrip?.()
 day=d;render()
 if(!mode)window.goTrip?.('day')
}
function selectMode(n){window.stopTrip?.();mode=n;render()}
const grumbles=['I got here first!','','All I want for Christmas is the whole sky.','Boxing Day? I’m still on duty.','One last night. One last sulk.']
function stormCard(){
return `<div class="grump"><svg viewBox="0 0 230 136" aria-label="A very cross little cloud with pink cheeks" role="img">
<path fill="#ffe297" d="M165 8q-9 37 31 33Q156 71 144 33Q139 14 165 8"/>
<path fill="#ffdf84" d="m38 25 4 10 10 4-10 4-4 10-4-10-10-4 10-4zm163 53 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
<g class="pout" stroke="#494467" stroke-width="4" stroke-linecap="round">
<path fill="#c4bdeb" d="M70 108a27 27 0 0 1 0-54 43 43 0 0 1 82-5 31 31 0 1 1 9 59Z"/>
<path stroke="none" fill="#f7f6ff" d="M48 85q-3-27 26-28c8-48 65-44 76-4q39 2 37 34-9 12-35 9H73q-20 0-25-11"/>
<path d="m85 59 18 8m22 0 18-8M107 87q7-9 15 0" fill="none"/>
<path stroke-width="8" d="M96 73v2m37-2v2"/>
<path stroke="#ffacb2" stroke-width="7" d="M78 82h9m55 0h9"/>
<path stroke="#ff858e" d="M164 27q9 2 8 9m12-11q-8 2-8 10m-12 5q9-2 8 8m12-8q-8-1-8 8"/>
</g></svg><b>“${grumbles[day]}”</b><p>Too cloudy for photos tonight.</p></div>`
}
function render(){
 document.body.className=mode===0?'day':'night'
 for(let [s,n] of [['nav',mode/2],['#days',day]])[...$(s).children].forEach((b,i)=>b.setAttribute('aria-pressed',i==n))
 const [title,...events]=plans[mode][day]
 set('#title',title)
 const supernight=day===1&&mode===2
 set('#chapter',supernight?'24–25 Dec · Seestar S30 Pro':mode===0?'Day '+(day+1)+' · Our memories':day===5?'28 Dec · Home':'Night '+(day+1)+' · At the cottage')
 // Position on the picture map, with a matching landmark in the 3D world.
 const spotsToday=events.map(e=>e.split('|')[1])
 const dots=mapPins(spotsToday)
 set('#pins',dots.map(([x,y,landmark,k,t])=>`<button class="pin${mode===0&&spotsToday.includes(k)?' planned':''}" data-stop="${k}" data-landmark="${landmark}" style="left:${x}%;top:${y}%" onclick="openSpot('${k}')">${t}</button>`).join(''))
 set('#entries',events.map(e=>{
  let [t,k]=e.split('|'),[name,,pos]=spots[k],walk=trails[k]
  let when=t==='SUN'?times[day]+' pm · Optional':t

  const stats=k==='lilly'?'<span class=stats>5.2 km return · 1½ hrs</span>':walk?`<span class="stats">${walk[0]} · 1–2 hrs · ${walk[1]} gain</span>`:''
  return `<button class=entry data-key="${k}" onclick="openSpot('${k}')"><span aria-hidden=true class="stamp ${motifs[k]?'motif':''}" style="--pos:${pos};${captures[k]?`background:#050505 url(${memories[k][0]}) center / ${k==='vela'?'cover':'155% auto'} no-repeat`:''}">${motifs[k]||''}</span><span><small>${when}</small><b>${name}</b>${stats}</span><span class=plus>+</span></button>`
 }).join(''))
 const cloudy=mode===2&&!supernight&&day<5
 if(cloudy)set('#entries',stormCard())
 set('#note',mode===0?notes[day]+(day===1?` <button onclick="selectMode(2)">See our supermoon night</button>`:''):supernight?'Two minutes between Moon photos. By Christmas morning, 122 minutes of light from Vela.':day===5?'Six days, five nights and ten photos.':`<button onclick="selectDate(1)">Revisit our Christmas Eve photos</button>`)

 window.refreshIsland?.();set('#lights',Array.from({length:mode==2?33:9},(_,i)=>'<i style="left:'+((i*37+3)%96)+'%;top:'+((i*17+4)%94)+'%;animation-delay:-'+i*.37+'s">✦</i>').join(''))
}
function filter(k){return k==='galaxy'?'LP off':k==='milky'?'Wide angle':'LP on'}
function show(tag,name,desc,extra='',key){
 window.stopWalking?.()
 set('#tag',tag);set('#content','<h3>'+name+'</h3>'+snapshot(key)+'<p>'+desc+'</p>'+extra)
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function openSpot(k){ details(k) }
function details(k){
 if(k==='cloud')return show('Night '+(day+1),'Clouded out','',stormCard())
 let [name,desc,,more='']=spots[k],sky=['trio','banana','thor','n44','smc','cliff','galaxy','milky'].includes(k)
 if(trails[k]){
  const [km,rise,type,start,url]=trails[k]
  desc=`<b>${km} · 1–2 hours · ${rise} gain</b><br>${type}<br><br><b>Start at ${start}</b><br>${desc}`
  more=(url?link('View route on AllTrails',url):'')+route(start,'Car park in Maps')+link('Park conditions & closures',park)
 }
 if(k==='wild')more='<button class=primary onclick="pals()">Our wildlife checklist</button>'+more
 if(k==='sun'){
 desc='Solar noon near Tidal River is about '+times[day]+' pm on '+(day+23)+' December. Try a full-disc sunspot picture if clear. An ISS crossing is a separate event. Check the exact setup location and local time again on the day. No crossing is confirmed.'
 more='<p><b>Before aiming at the Sun</b>, secure the intact S30 Pro front solar filter as instructed by ZWO. The LP filter alone is unsafe. Use Solar mode. Never look directly at the Sun.</p>'+link('Check ISS transit predictions','https://transit-finder.com/')
 }
 if(k==='milky')desc+=day<3?' Bright moonlight tonight. Try Saturday or Sunday instead.':' Finish before '+moon[day]+' pm moonrise.'
 if(sky)more='<button class=primary onclick="openSpot(\'kit\')">Seestar setup</button>'
 if(k==='kit')more+='<p>More targets if the north is clear, midnight–2 am with LP on. Rosette reaches 46° and Monkey Head only 30°. Both are close to the bright Moon early in the trip.</p>'
 if(k==='photos'||k==='home')more+=`<button class=primary onclick="viewMemory('ambermoon')">Supermoon night photos</button>`
 if(k==='home')more+='<button class=primary onclick="openSpot(\'sun\')">Solar watch</button><button class=check onclick="openSpot(\'kit\')">Seestar setup</button>'
 const index=diary.findIndex(v=>v.k===k)
 if(index>=0&&window.goTrip)more=`<button class="primary" onclick="modal.close();goTrip('single',${index})">Visit on the 3D map</button>`+more
 if(captures[k])more='<button class=primary onclick="viewMemory(\''+k+'\')">Open photo album</button>'
 show(captures[k]?captures[k]+' · Seestar S30 Pro':sky?'Imaging plan · '+filter(k):index>=0?'Day '+(diary[index].d+1)+' · '+(23+diary[index].d)+' December':'Our adventure',name,desc,more,k)
}
function counter(){set('#count','Pals '+found.length+'/3')}
function pals(){show('Wildlife Walk',found.length===3?'All three spotted!':'Our wildlife pals','Tap each animal we spot. Saved on this device when storage is available.',wildlife.map((v,i)=>'<button class=check aria-pressed="'+found.includes(i)+'" onclick="togglePal('+i+')">'+(found.includes(i)?'✓ ':'○ ')+v+'</button>').join(''))}
function togglePal(i){found=found.includes(i)?found.filter(x=>x!==i):found.concat(i);try{localStorage.promPals=JSON.stringify(found);localStorage.promEdited="yes"}catch{}counter();pals()}
$('#book').onclick=pals
$('#info').onclick=()=>show('Our trip','Six days at the Prom','Choose a date or play our whole trip. Open Night on 24 December for the supermoon and Vela. The route home is illustrated and distances are compressed.')
$('#us').onclick=()=>show('For Siri, with love','My favourite view is us.','Two sun hats, one little telescope and Christmas ham after two walks. My favourite part was doing it all with you. ♥','<p class=script>Andrew</p>')
$('#share').onclick=()=>show('For the two of us','Take the map along','Save a self-contained copy and send it to Siri. Open the HTML file in a web browser. The itinerary and map work offline, and each device keeps its own sightings.',location.protocol==='file:'?'Send this file directly.':'<a href="Our-Prom.html" download>Save our map</a><button class=primary onclick="sendCopy(this)">Share a copy</button>')
async function sendCopy(btn){try{const file=new File([await (await fetch('Our-Prom.html')).blob()],'Our-Prom.html',{type:'text/html'});if(!navigator.canShare?.({files:[file]}))throw Error();await navigator.share({files:[file],title:'Our Wilsons Prom adventure'})}catch(e){if(e.name!='AbortError')btn.textContent='Use Save our map above to share manually'}}
$('.close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()}
const memories={
 wild:['memory-wild.jpeg','Kangaroos standing in tall grass under a grey sky'],
 squeak:['memory-squeak.jpeg','Orange-streaked granite boulders on the white sand at Squeaky Beach'],
 home:['memory-home.webp','A row of pink and grey galahs feeding on the lawn at Black Cockatoo Cottages'],
 ambermoon:['memory-ambermoon.jpeg','Orange supermoon with thin clouds crossing its face at 9:25 pm'],
 cloudmoon:['memory-cloudmoon.jpeg','Dark clouds covering the orange Moon at 9:27 pm'],
 vela:['memory-vela.jpeg','Red filaments of the Vela supernova remnant among stars on Christmas morning'],
 tidal:['memory-tidal.webp','Siri faces the mountains at Tidal Overlook, making a heart with her hands above her head'],
 hide:['memory-hide.jpeg','Mangroves reflected in the shallow water at Toora Bird Hide'],
 board:['memory-board.jpeg','Sunlit tree ferns beside the Lilly Pilly Gully boardwalk'],
 wine:['memory-wine.jpeg','Green vines under gathering clouds at Waratah Hills Vineyard']
}
const albumKeys=Object.keys(memories)
function snapshot(key){
 const k=key==='checkout'?'home':key
 if(!memories[k])return ''
 const [src,alt]=memories[k]
 return `<button class="snapshot" onclick="viewMemory('${k}')" aria-label="Open photo of ${spots[k][0]}"><img src="${src}" alt="${alt}"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></span></button>`
}
const paperImage=$('#paper img'),wall=[paperImage.getAttribute('src'),paperImage.alt]
function viewMemory(k){
 const i=albumKeys.indexOf(k),n=albumKeys.length
 const [src,alt]=memories[k]||wall
 const dlg=$('#photo')
 dlg.classList.remove('big')
 $('#photoSize').textContent='Enlarge'
 $('#photo .script').textContent=i<0?'Our wall map':spots[k][0]+(captures[k]?' · '+captures[k]:'')
 $('#photoClose').setAttribute('aria-label',i<0?'Close wall map':'Close photo')
 $('#album').hidden=i<0
 $('#albumIndex').textContent=(i+1)+' / '+n
 $('#beforePhoto').onclick=()=>viewMemory(albumKeys[(i+n-1)%n])
 $('#afterPhoto').onclick=()=>viewMemory(albumKeys[(i+1)%n])
 paperImage.alt=alt
 paperImage.src=src
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=$('#paper').scrollLeft=$('#paper').scrollTop=0
}
$('#mural').onclick=()=>viewMemory()

$('#photoClose').onclick=()=>$('#photo').close()
$('#photoSize').onclick=()=>{
 const big=$('#photo').classList.toggle('big')
 $('#photoSize').textContent=big?'Fit photo':'Enlarge'
}
counter();render()

$('#fold').onclick=()=>{
 const collapsed=$('.layout').classList.toggle('folded')
 $('#schedule').hidden=collapsed
 $('#fold').setAttribute('aria-expanded',String(!collapsed))
 if(collapsed&&innerWidth<=850) $('.layout').scrollIntoView({block:'nearest'})
}
