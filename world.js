(()=>{
const T=THREE, map=$('.map'),host=$('#world'),cam=$('#cam'),msg=$('#journey')
const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:true})||canvas.getContext('webgl',{antialias:true})
function software(){
 const ctx=canvas.getContext('2d',{alpha:false}),m=new T.Matrix4(),matrix=new T.Matrix4(),normal=new T.Matrix3(),viewMatrix=new T.Matrix4(),v=new T.Vector3(),n=new T.Vector3(),instance=new T.Matrix4()
 let w,h,img,depth,pix,cache,staticZ,cacheKey='',pixelRatio=1
 function draw(obj,world){
 const paint=obj.material.userData.paint,uv=obj.geometry.attributes.uv
 const g=obj.geometry,attr=g.attributes.position,idx=g.index?.array,mat=obj.material
 m.multiplyMatrices(viewMatrix,world);normal.getNormalMatrix(world)
 const positions=new Float32Array(attr.count*3),shades=new Float32Array(attr.count)
 const rgb=mat.color.clone().convertLinearToSRGB(),amb=sky.color.clone().convertLinearToSRGB().multiplyScalar(sky.intensity*.36),dir=sun.color.clone().convertLinearToSRGB().multiplyScalar(sun.intensity*.25)
 for(let i=0;i<attr.count;i++){
 v.fromBufferAttribute(attr,i).applyMatrix4(m)
 positions[i*3]=(1+v.x)*w*.5;positions[i*3+1]=(1-v.y)*h*.5;positions[i*3+2]=v.z
 n.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normal).normalize()
 shades[i]=Math.max(0,n.dot(lightDir))
 }
 for(let i=0;i<(idx?idx.length:attr.count);i+=3){
 let a=(idx?idx[i]:i)*3,b=(idx?idx[i+1]:i+1)*3,c=(idx?idx[i+2]:i+2)*3
 let x=positions[a],y=positions[a+1],z=positions[a+2],u=positions[b]-x,j=positions[b+1]-y,l=positions[c]-x,k=positions[c+1]-y,det=u*k-l*j
 if(det>=-.00001||(z< -1&&positions[b+2]< -1&&positions[c+2]< -1))continue
 let left=Math.max(0,Math.ceil(x+Math.min(0,u,l))),right=Math.min(w-1,Math.floor(x+Math.max(0,u,l))),top=Math.max(0,Math.ceil(y+Math.min(0,j,k))),bottom=Math.min(h-1,Math.floor(y+Math.max(0,j,k)))
 let lum=(shades[a/3]+shades[b/3]+shades[c/3])/3
 let R=Math.min(255,255*rgb.r*(mat.isMeshBasicMaterial?1:amb.r+lum*dir.r)),G=Math.min(255,255*rgb.g*(mat.isMeshBasicMaterial?1:amb.g+lum*dir.g)),B=Math.min(255,255*rgb.b*(mat.isMeshBasicMaterial?1:amb.b+lum*dir.b)),color=0xff000000|(B<<16)|(G<<8)|R
 const smooth=!paint&&!mat.isMeshBasicMaterial&&(g===geo.ball||g===geo.bead)
 let dz1=positions[b+2]-z,dz2=positions[c+2]-z
 for(let yy=top;yy<=bottom;yy++)for(let xx=left;xx<=right;xx++){
 let s=((xx-x)*k-(yy-y)*l)/det,t=((yy-y)*u-(xx-x)*j)/det
 if(s<-.00001||t<-.00001||s+t>1.00001)continue
 let id=yy*w+xx,zz=z+dz1*s+dz2*t
 if(zz>=-1&&zz<depth[id]){
 depth[id]=zz
 if(smooth){
 const k=shades[a/3]*(1-s-t)+shades[b/3]*s+shades[c/3]*t
 pix[id]=0xff000000|Math.min(255,255*rgb.r*(amb.r+k*dir.r))|(Math.min(255,255*rgb.g*(amb.g+k*dir.g))<<8)|(Math.min(255,255*rgb.b*(amb.b+k*dir.b))<<16)
 }
 else if(!paint)pix[id]=color
 else{
 const wa=1-s-t,A=a/3,B=b/3,D=c/3
 const U=uv.getX(A)*wa+uv.getX(B)*s+uv.getX(D)*t,V=uv.getY(A)*wa+uv.getY(B)*s+uv.getY(D)*t
 const col=paint[Math.min(511,Math.max(0,(1-V)*512|0))*1024+Math.min(1023,Math.max(0,U*1024|0))]
 const lighting=shades[A]*wa+shades[B]*s+shades[D]*t
 const L=channel=>Math.min(1.06,amb[channel]+lighting*dir[channel]+.128)
 pix[id]=0xff000000|Math.min(255,(col&255)*L('r'))|(Math.min(255,((col>>8)&255)*L('g'))<<8)|(Math.min(255,((col>>16)&255)*L('b'))<<16)
 }
}
 }
 }
 }
 let lightDir
 return {setPixelRatio(ratio){pixelRatio=Math.min(Math.max(1.24,ratio),1.6)},setSize(width,height){
 w=canvas.width=Math.round(width*pixelRatio);h=canvas.height=Math.round(height*pixelRatio)
 img=ctx.createImageData(w,h);pix=new Uint32Array(img.data.buffer);depth=new Float32Array(w*h);cacheKey=''
 },render(scene,cam){
 if(!w)return
 scene.updateMatrixWorld();viewMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);lightDir=sun.position.clone().normalize()
 let key=[mode,portrait,bearing.toFixed(3),focus.toFixed(3),tx.toFixed(3),tz.toFixed(3)].join()
 if(key!==cacheKey){
 pix.fill(0xffd2c041);depth.fill(Infinity);if(!portrait)draw(sea,sea.matrixWorld)
 else stage.traverseVisible(o=>{if(o.isMesh)draw(o,o.matrixWorld)})
 scene.children.forEach(o=>{if(o.isInstancedMesh&&o.visible)for(let i=0;i<o.count;i++){o.getMatrixAt(i,instance);draw(o,matrix.multiplyMatrices(o.matrixWorld,instance))}})
 cache=pix.slice();staticZ=depth.slice();cacheKey=key
 }else{pix.set(cache);depth.set(staticZ)}
 for(const item of scene.children)if(item!==stage&&item!==sea&&!item.isInstancedMesh&&item.visible)item.traverseVisible(o=>{if(o.isMesh)draw(o,o.matrixWorld)})
 ctx.putImageData(img,0,0)
 }}
}

const r=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true}):software(),scene=new T.Scene(),camera=new T.OrthographicCamera(-11,11,8,-8,.1,125)
host.append(canvas)
const pi=Math.PI,S=Math.sin,C=Math.cos,vec=(...v)=>new T.Vector3(...v)
let seed=47;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const ground=group(scene), geo={ball:new T.SphereGeometry(1,14,10),rock:new T.DodecahedronGeometry(1),box:new T.BoxGeometry(),cone:new T.ConeGeometry(1,1,12),disc:new T.CylinderGeometry(1,1,1,24),tent:new T.CylinderGeometry(.68,1,1,14)},mats={}
function mesh(p,t,c,x,y,z,w,h,d){let mat=mats[c]??=c[0]=='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.93})
let m=new T.Mesh(geo[t],mat);m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m}
const ball=(p,...a)=>mesh(p,'ball',...a),box=(p,...a)=>mesh(p,'box',...a),rock=(p,...a)=>mesh(p,'rock',...a),disc=(p,...a)=>mesh(p,'disc',...a),cone=(p,...a)=>mesh(p,'cone',...a)
const tan='#f3bf81',wood='#955437',dark='#382534',cream='#fff3cf',pink='#ff8077',red='#d74b39',leaf='#398356',gold='#ffbb31',skin='#ffcd9b',sand='#ffdc94',grass='#9fce58'
function shade(p,x,z,w,d,y=.055){return disc(p,'#799f48',x,y,z,w,.014,d)}
function rod(p,c,a,b,s){let v=vec(...a),u=vec(...b),l=u.clone().sub(v),m=disc(p,c,...v.lerp(u,.5).toArray(),s,l.length(),s);m.quaternion.setFromUnitVectors(vec(0,1,0),l.normalize());return m}
let sky=new T.HemisphereLight(0xfffafa,0xffe3d1,1.8),sun=new T.DirectionalLight(0xffefd0,2);sun.position.set(-7,14,7);scene.add(sky,sun)
let sea=box(scene,'#31c1c9',0,-.63,0,160,.1,160)
scene.background=new T.Color(0x72dbed)
const island=(c,x,y,z,w,d,h)=>disc(ground,c,x,y-h/2,z,w,h,d)
// The wall map looks south across Corner Inlet. Keep the two shores separate,
// widen the walking area for the couple, and compress the drives between towns.
const points=[[-22,-1],[-16,0],[-15,1.4],[-13.3,1.75],[-12.3,3.4],[-10.2,4.4],[-9.3,4.15],[-8.7,5.23],[-7.3,5.16],[-6.4,5.95],[-5.2,5.33],[-4.6,5.76],[-3.65,5.28],[-2.2,5.78],[-1.5,5.14],[-.5,5.56],[.2,4.4],[.1,3.43],[1.12,2.42],[1.07,1.35],[.17,.85],[1.18,-.42],[1,-1.4],[.16,-1.85],[-2.36,-1.36],[-4.31,-2.1],[-6.3,-1.98],[-8.42,-1.33],[-9.83,-1.81],[-10.31,-2.72],[-9.17,-3.62],[-7.02,-4.48],[-5.84,-4.39],[-4.38,-5.53],[-1.42,-5.97],[-1.67,-6.85],[-.69,-7.44],[-.83,-8.47],[.4,-8.11],[1.31,-9.28],[2.17,-9.48],[2.44,-10.36],[3.36,-9.99],[4.17,-10.69],[4.6,-9.98],[5.28,-10.34],[6.12,-9.28],[5.69,-8.06],[5.07,-7.86],[6.94,-6.7],[6.27,-6.18],[6.05,-5.5],[6.67,-4.57],[6.08,-4.29],[6.15,-3.55],[7.11,-3.06],[6.12,-2.58],[5.64,-1.14],[5.93,-.6],[5.15,.18],[5.1,1.95],[6.22,3.72],[7.63,4.53],[9.4,4.94],[11.1,4.48],[12.7,3.42],[13.3,2.16],[13,1.25],[13.9,.95],[15,1.86],[16,1.23],[18,1.6],[22,0],[22,20],[-22,20]]
function inside(x,z){let inLand=false;for(let i=0,j=points.length-1;i<points.length;j=i++){
let [a,b]=points[i],[c,d]=points[j];if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inLand=!inLand}return inLand}
const outline=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
for(let [c,h,b] of [['#aacf60',-.11,.11],[sand,-.32,.36],['#75e3c8',-.52,.57],['#50d6c7',-.64,.76]]){
let g=new T.ExtrudeGeometry(outline,{depth:.02,bevelSegments:2,bevelThickness:b*.76,bevelSize:b,curveSegments:2})
g.rotateX(-pi/2);let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));m.position.y=h;ground.add(m)}
const stops={checkout:[3.49,3.42],coterie:[13.32,9.36],melbourne:[15.44,9.81],pantry:[11.48,8.87],fish:[5.09,8.97],junction:[2.63,7.66],gurney:[-.98,7.92],foster:[-4,8.46],bakery:[-9.8,7.44],hide:[-8.01,5.9],port:[-13.49,3.08],jetty:[-11.96,.19],wine:[6.69,6.86],home:[3.49,3.42],wild:[2.37,-.71],forest:[3.12,-3.04],lilly:[2.38,-4.65],board:[.28,-4.3],squeak:[5.56,-5.29],picnic:[5.76,-3.34],tidal:[4.02,-6.2],point:[6.11,-6.8],ham:[3.49,3.42],norman:[4.57,-7.43]}
const routes=[],adj={}
function road(a,b,via=[],type='road'){
 const path=[stops[a],...via,stops[b]],cost=path.slice(1).reduce((sum,p,i)=>sum+dist(p,path[i]),0)
 routes.push({path,type})
 ;(adj[a]??=[]).push({b,path,cost});(adj[b]??=[]).push({b:a,path:[...path].reverse(),cost})
}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
road('pantry','coterie')
road('coterie','melbourne')
road('pantry','fish',[[9.5,9.26],[7.8,8.57]])
road('fish','wine',[[5.47,7.8]])
road('fish','junction',[[3.56,8.84]])
road('junction','gurney',[[.45,7.57]])
road('gurney','foster',[[-2.74,8.13]])
road('foster','bakery',[[-6.2,8.53],[-7.9,8.01]])
road('bakery','hide',[[-8.79,6.17]],'trail')
road('bakery','port',[[-11.92,6.17],[-13.04,5.06]])
road('port','jetty',[[-13.12,1.28],[-12.62,.55]],'pier')
road('junction','home',[[2,5.76],[2.22,4.34]])
road('home','wild',[[3.04,2.23],[3.27,1.06]])
road('wild','forest',[[2.75,-1.73]])
road('forest','lilly',[[2.21,-3.8]],'trail')
road('lilly','board',[[1.4,-5.1],[.59,-4.91]],'board')
road('forest','squeak',[[4.19,-3.58],[4.55,-4.64]])
road('squeak','picnic',[[5.2,-4.61],[5.62,-4.04]],'trail')
road('squeak','tidal',[[4.39,-5.56]],'trail')
road('tidal','point',[[4.76,-6.45],[5.44,-6.32]],'trail')
road('tidal','norman',[[3.56,-6.93]],'trail')
road('norman','point',[[5.14,-7.06]],'trail')
const pathDots=[]
for(let {path,type} of routes)for(let i=1;i<path.length;i++){
 const [x,z]=path[i-1],[u,v]=path[i],l=dist(path[i-1],path[i]),theta=Math.atan2(u-x,v-z)
 const pier=type==='pier',plank=pier||type==='board',w=pier?.93:plank?.73:type==='trail'?.48:.67
 let count=Math.ceil(l/(plank?.18:.24))
 for(let j=0;j<count;j++){
  const a=x+(u-x)*j/count,b=z+(v-z)*j/count
  pathDots.push([a,b])
  if(plank){
   box(ground,j%2?tan:'#dfa16c',a,.083,b,w,.14,l/count+.021).rotation.y=theta
   if(j%4===0)for(let s of [-1,1])disc(ground,wood,a+s*w*.46*C(theta),-.11,b-s*w*.46*S(theta),.056,1.09,.056)
  }else{
   disc(ground,'#e0ac65',a,.014,b,w*.57,.027,w*.57)
   disc(ground,'#ffdb95',a,.033,b,w*.47,.022,w*.47)
  }
 }
}
for(const [x,z] of Object.values(stops))disc(ground,'#ffda91',x,.036,z,.53,.035,.47)
for(const [x,z,w,h] of [[5.49,-3.4,.83,.75],[5.7,-5.36,.77,.93],[4.86,-7.79,.61,.49]]){
 island(sand,x,.025,z,w,h,.43)
}
for(const [x,z,w,h] of [[-14.2,-1.1,1.84,.53],[-11.29,-1.86,.74,.43],[-10.6,1.54,.58,.27],[-8.2,3.03,.51,.19],[-5.35,4.13,.3,.21],[-2.75,1.04,.87,.34],[-3.8,.61,.43,.23],[-4.65,.39,.25,.14],[-1.28,3.55,.48,.32],[8.85,-6.72,.45,.35],[9.9,-8.35,.36,.81],[7.61,-2.17,.43,.28],[5.97,-11.07,.4,.28],[-3.49,-6.99,.47,.26]]){
 island('#86ecd7',x,-.45,z,w+.27,h+.23,.34);island(sand,x,-.23,z,w+.08,h+.08,.4);rock(ground,'#87b762',x,-.17,z,w,.47,h)
 for(let j=0;j<3;j++)rock(ground,'#969b82',x+rand()*w*.96-w*.5,.011,z,.13+rand()*.26,.17+rand()*.31,.17+rand()*.19)
}
for(let [x,z,s] of [[-8.72,-2.56,.76],[-7.26,-3.09,1.04],[-5.6,-3.31,.89],[-4.23,-4.08,1.29],[-2.45,-4.51,1.04],[-.08,-6.71,1.24],[1.51,-7.63,1.29],[2.84,-8.78,.95],[4.55,-9.35,.68],[13.93,2.58,.84],[-6.58,10.82,.9],[-14.6,7.72,1.2]]){
 for(let i=-1;i<=1;i++)rock(ground,i===0?'#578b66':'#72a450',x+i*s*.66,.02,z+.24*i,1.14*s,(1.91-.72*Math.abs(i))*s,s*.93)
 rock(ground,'#95b58c',x,s*1.36,z,.63*s,.63*s,.62*s)
}
for(let j=0;j<1100;j++){
 let x=rand()*32-16,z=rand()*23-10.5
 if(!inside(x,z)||!inside(x+.27,z+.28)||!inside(x-.31,z-.24)||pathDots.some(p=>dist(p,[x,z])<1.02))continue
 const forest=z<-1.98||x>12.5||x< -13.8||z>10
 if(forest&&rand()<.56){tree(x,z,.28+rand()*.37);continue}
 if(rand()<.47)continue
 let s=.052+rand()*.075
 rock(ground,'#5ca147',x,.052,z,s,.157,s)
 ball(ground,[cream,gold,pink,'#f49bde'][j%4],x,.157,z,s,s,s)
}
for(let [a,b] of [[6.39,-4.57],[6.66,-6.81],[7.05,-3.06],[5.72,-1.11],[3.96,-7.56],[5.5,-8.37],[1.46,-8.96],[-.86,-6.36],[-9.79,-2.35],[-7.42,-1.96]]){
 for(let i=0;i<5;i++){let w=.17+rand()*.39;rock(ground,['#a39b90','#c5b9aa','#92897f'][i%3],a+.79*rand()-.35,.03,b+.78*rand()-.37,w,w*1.07,w*.94)}
}
function tree(x,z,s){let p=group(ground,x,0,z);p.scale.setScalar(s);shade(p,.14,-.12,.72,.49);disc(p,wood,0,.63,0,.157,1.25,.157)
let colors=['#227a54','#3b9955','#61b54c','#82ca53']
if(rand()>.56){for(let j=0;j<3;j++)cone(p,colors[j],0,1.02+j*.43,0,.85-.16*j,1.28,.85-.16*j)}
else{for(let j=0;j<4;j++)rock(p,colors[j],j==1?-.31:j==2?.35:0,1.12+j*.23,0,.71-j*.057,.69,.66-j*.05)}}
for(const [a,b] of [[-.6,-4],[-1,-3.32],[.36,-3.45],[1.43,-3.35],[-1.3,-5.29],[1.2,-5.94],[2.36,-6.15],[2.89,-5.5],[3.78,-4.69],[.2,-5.39],[.63,-6.54],[1.91,-6.89],[-.72,-4.71]])tree(a,b,.4+rand()*.17)
function hut(x,z,winery,size,roofColor){
let p=group(ground,x,0,z);p.rotation.y=winery?.28:-.32;p.scale.setScalar(size)
shade(p,0,0,1.85,1.34)
box(p,winery?cream:'#edad69',0,.8,0,2.68,1.52,1.92)
box(p,wood,0,.19,1.11,3,.29,.55)
for(let n of [-1,1]){
let roof=box(p,roofColor,n*.78,1.91,0,1.95,.18,2.53);roof.rotation.z=-n*.51
for(let i=-5;i<=5;i++)box(p,roofColor,n*.78,2,i*.24,1.87,.06,.065).rotation.z=-n*.51
box(p,wood,n*.87,.97,1,.58,.66,.12)
box(p,'!#ffe293',n*.87,.99,1.07,.47,.51,.03)
box(p,wood,n*.87,.98,1.1,.054,.53,.04)
box(p,wood,n*1.27,.86,1.18,.09,1.51,.1)}
box(p,winery?leaf:'#307774',0,.86,1.02,.63,1.19,.1);ball(p,gold,.18,.8,1.1,.05,.05,.05)
box(p,wood,.94,2.24,-.5,.34,1.04,.4)
box(p,tan,.94,2.78,-.5,.44,.17,.49)
box(p,winery?cream:'#edad69',0,1.5,0,1.38,1.38,1.92).rotation.z=pi/4
return p
}
function scope(a,b){let p=group(ground,a,0,b)
for(let i=0;i<3;i++){let f=i*pi*2/3;rod(p,wood,[.44*C(f),.04,.44*S(f)],[0,1,0],.054)}
disc(p,dark,0,1.13,0,.28,.52,.28);disc(p,cream,0,1.51,0,.215,.28,.215);disc(p,'#48718a',0,1.68,0,.19,.08,.19)}
const bakery=hut(-10.65,6.17,false,.7,'#bf4740'),pantry=hut(11.75,7.24,true,.72,'#288d78')
hut(-4.25,7.01,false,.51,'#527995')
hut(-1.47,6.65,true,.62,'#c97531')
hut(4.59,2.58,false,.55,'#3c6879')
hut(6.05,5.81,true,.58,'#d05e41')
hut(5.54,10.35,true,.4,'#789848')
for(const b of [bakery,pantry]){
 for(let i=-4;i<=4;i++){
  let c=i%2?cream:b===bakery?'#ec5650':'#58b89b'
  box(b,c,i*.279,1.4,1.31,.28,.07,.72).rotation.x=.26
  ball(b,c,i*.279,1.31,1.64,.139,.139,.066)
 }
}
ball(bakery,pink,0,2.02,1.17,.432,.34,.14)
for(let n of [-1,1]){
 cone(bakery,pink,n*.27,2.31,1.14,.14,.33,.11)
 ball(bakery,dark,n*.175,2.08,1.3,.048,.06,.029)
}
ball(bakery,'#ec5757',0,1.946,1.313,.149,.093,.044)
for(let n of [-1,1])ball(bakery,dark,n*.055,1.944,1.36,.021,.03,.014)
for(let i=0;i<3;i++)for(let j=0;j<6;j++){
 let x=7.36+j*.389,z=5.62+i*.374
 disc(ground,wood,x,.226,z,.035,.49,.035);rock(ground,leaf,x,.42,z,.251,.23,.19);ball(ground,'#763b8c',x,.41,z+.164,.094,.103,.085)
}
for(let i=0;i<4;i++){
 let x=-3.22+i*.54,z=6.96+.19*C(i*2.6)
 disc(ground,wood,x,.33,z,.066,.69,.063);ball(ground,leaf,x,.81,z,.441,.51,.398)
 for(let n of [-1,1])ball(ground,red,x+.18*n,.89+.15*n,z+.32,.1,.105,.1)
}
const hide=group(ground,-7.44,0,5.46)
hide.rotation.y=-.3
box(hide,wood,0,.49,0,1.48,.77,.77);box(hide,dark,0,.73,.4,1.27,.18,.05)
box(hide,'#3b7d68',0,1,0,1.75,.14,1.09).rotation.x=-.133
for(let i=0;i<5;i++)box(hide,tan,-.66+i*.33,.49,.435,.041,.82,.044)
for(let [x,z] of [[-7.82,4.4],[-6.88,4.75],[-8.97,4.11]]){
 const p=group(ground,x,-.413,z)
 for(let n of [-1,1])disc(p,'#e99643',n*.069,.234,0,.021,.43,.02)
 ball(p,cream,0,.468,0,.15,.146,.3);rod(p,cream,[0,.46,.15],[0,.84,.18],.061)
 ball(p,cream,0,.89,.18,.13,.129,.141)
 ball(p,dark,.048,.918,.302,.026,.026,.026)
 cone(p,gold,0,.873,.435,.069,.34,.069).rotation.x=pi/2
}
scope(2.19,3.49)
const shadeTent=group(ground,6.041,0,-5.94);shadeTent.scale.setScalar(.61)
for(let i=0;i<12;i++){let a=i*pi/6,b=a+pi/6,p=new T.Mesh(new T.CylinderGeometry(.03,1.06,.56,3,1,true,a,b-a),mats[i%2?cream:'#dd6648']);p.position.set(0,1.49,0);shadeTent.add(p)}
disc(shadeTent,wood,0,.74,0,.045,1.48,.045)
for(let j=0;j<6;j++)box(shadeTent,j%2?pink:cream,.26,.07,.62+j*.151,.93,.05,.151)
const beacon=group(ground,3.98,-.17,-10.07)
beacon.scale.setScalar(.72)
rock(beacon,'#a49186',0,.08,0,1.22,.7,1.12)
for(let j=0;j<5;j++)disc(beacon,j%2?red:cream,0,.72+j*.4,0,.57-j*.044,.42,.57-j*.044)
disc(beacon,dark,0,2.61,0,.55,.14,.55);disc(beacon,'!#ffed86',0,2.95,0,.35,.62,.35);cone(beacon,red,0,3.42,0,.57,.41,.57)
// Paint the faces in local spherical coordinates. Front meridian is u = .25.
// Keeping ink and highlights in one texture prevents floating eyes in profile.
const faces=[]
geo.plush=new T.SphereGeometry(1,32,24)
geo.bead=new T.SphereGeometry(1,9,7)
const bead=(p,...args)=>mesh(p,'bead',...args)
const ink='#38212a',butter='#fff1cd',melon='#f55760',mint='#199e89'
function paintFace(kind,tone,closed){
 const sheet=document.createElement('canvas')
 sheet.width=1024;sheet.height=512
 const ctx=sheet.getContext('2d',{willReadFrequently:!gl})
 ctx.fillStyle=tone;ctx.fillRect(0,0,1024,512)
 ctx.translate(256,256);ctx.scale(2/3,2/3)
 function dot(x,y,w,h,c,r=0){
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,r,0,2*pi);ctx.fill()
 }
 function stroke(path,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(new Path2D(path))}
 function fill(path,c){ctx.fillStyle=c;ctx.fill(new Path2D(path))}
 const human=kind==='andrew'||kind==='siri',girl=kind==='siri',bird=kind==='emu',roo=kind==='roo',bear=kind==='wombat'
 if(bird){
  for(let n of [-1,1]){dot(127*n,28,124,114,'#4c8392');dot(108*n,17,86,90,'#a8dee0')}
  dot(0,104,134,68,'#80bdc4')
 }else if(!human){
  dot(0,94,bear?114:130,83,bear?'#f1c79c':'#ffebc9')
  for(let n of [-1,1])dot(83*n,86,58,52,bear?'#f1c79c':'#ffebc9')
  if(roo){
   for(let n of [-1,1])dot(n*109,-55,35,13,'#ffe2b4',n*.17)
  }
 }
 for(const n of [-1,1]){
  const bx=n*(human?152:163),by=human?68:63
  dot(bx,by,48,28,human?'#ff9a87':bird?'#ff9390':bear?'#ce7764':'#f58167')
  dot(bx-9,by-5,10,5,human?'#ffc0a4':'#ffb698')
  if(human){
   ctx.save();ctx.scale(n,1)
   stroke('M 67 -53 Q 96 -73 121 -54',girl?'#733a2c':'#47262c',girl?9:13)
   ctx.restore()
  }
  const ex=n*(human?96:bird?103:bear?124:111),ey=human?14:bird?6:14
  ctx.save();ctx.translate(ex,ey)
  ctx.scale(human?1:bear?.77:.84,human?1:bear?.64:.79)
  if(closed)stroke('M-32 5 Q 0 -25 32 5',ink,12)
  else{
   if(girl){ctx.save();ctx.scale(n,1);stroke('M19 -26 Q35 -23 45 -38 M22 -12 Q40 -9 49 -20',ink,9);ctx.restore()}
   dot(0,0,35,47,'#fff5db')
   const iris=ctx.createLinearGradient(0,-30,0,44)
   iris.addColorStop(0,'#231725');iris.addColorStop(.65,'#422334');iris.addColorStop(1,bird?'#186e78':'#9a5233')
   dot(-n*2,-2,32,45,iris)
   dot(-n*2,-6,24,31,'#271924')
   dot(-11,-21,10,12,'#fffdf5')
   dot(11,15,5,5,'#ffefd0')
  }
  ctx.restore()
 }
 if(human){
  fill('M-16 51 Q-20 47 -12 41 L-2 33 Q1 30 6 35 L17 49 Q18 54 11 55 L-10 55 Q-15 55 -16 51','#df7253')
  if(girl){
   fill('M-40 77 Q0 87 40 77 Q36 117 0 118 Q-34 116 -40 77','#6d2c32')
   fill('M-24 105 Q1 86 25 105 Q0 125 -24 105','#ff8280')
  }else stroke('M-38 80 Q-6 115 37 77',ink,10)
 }else if(!bird){
  stroke('M0 87 L0 108 M-38 108 Q-23 128 0 108 Q23 128 38 108','#663632',8)
  if(bear)for(let n of [-1,1])dot(n*117,-44,25,10,'#ffd3a3',n*.15)
 }
 const tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.98,emissiveMap:tex,emissive:0x242024})
 if(!gl)mat.userData.paint=new Uint32Array(ctx.getImageData(0,0,1024,512).data.buffer)
 return mat
}
function face(p,kind,tone,w,h,d){
 const open=paintFace(kind,tone,false),closed=paintFace(kind,tone,true)
 const m=new T.Mesh(geo.plush,open)
 p.add(m);m.scale.set(w,h,d)
 faces.push({open,closed,m,period:3.2+faces.length*.31,offset:faces.length*1.33})
}
function daisy(p,x,y,z,size,c=butter){
 const g=group(p,x,y,z);g.scale.setScalar(size)
 for(let i=0;i<5;i++){let a=i*2*pi/5;bead(g,c,.56*S(a),.56*C(a),0,.36,.51,.23).rotation.z=-a}
 bead(g,'#ffb327',0,0,.18,.39,.39,.25)
 return g
}
function bow(p,x,y,z,s){
 const g=group(p,x,y,z);g.scale.setScalar(s)
 for(let n of [-1,1]){
  ball(g,melon,n*.133,0,0,.159,.136,.088).rotation.z=n*.36
  bead(g,'#ff9489',n*.142,.039,.065,.084,.028,.024).rotation.z=n*.3
  ball(g,'#d73650',n*.102,-.117,-.044,.069,.157,.037).rotation.z=n*.54
 }
 ball(g,'#ff7570',0,0,.062,.078,.091,.066)
 return g
}
// Continuous underlayer beneath the individually sculpted locks. The rim
// rolls back inside the face, so a turn of the head cannot reveal a seam.
function hairLining(head,hair,girl){
 const shell=new T.SphereGeometry(1,64,20)
 const pos=shell.attributes.position
 const edge=[[0,.369],[.29,.352],[.64,.316],[.91,.264],[1.05,.13],[1.22,-.056],[1.43,.004],[1.62,-.025],[1.87,-.25],[2.35,-.413],[pi,-.454]]
 for(let i=0;i<pos.count;i++){
  const a=Math.atan2(pos.getX(i),pos.getZ(i)),theta=Math.abs(a)
  let j=1
  while(theta>edge[j][0])j++
  const [u,y0]=edge[j-1],[v,y1]=edge[j],t=(theta-u)/(v-u)
  const y=y0+(y1-y0)*t*t*(3-2*t)
  const row=Math.floor(i/65)
  const arc=Math.acos(y/.706)*Math.min(row/17,1)
  const k=[1,.962,.852,0][Math.max(0,row-17)]
  pos.setXYZ(i,.798*S(a)*S(arc)*k,.706*C(arc)*k,.706*C(a)*S(arc)*k)
 }
 shell.computeVertexNormals()
 head.add(new T.Mesh(shell,mats[hair]))
 if(girl){
  // Connect the long side locks across the nape.
  mesh(head,'plush',hair,0,-.296,-.446,.69,.525,.267)
 }
}
function person(girl){
 const root=group(scene),p=group(root),suit=girl?'#ffb727':mint,hair=girl?'#562c29':'#32212a',tone=girl?'#ffcfaa':'#f8bd8f',limbs=[]
 disc(root,'#b68c57',0,.061,0,.5,.012,.335)
 // Little rounded shoes with soles, socks, a contrasting trim and mitts.
 for(let n of [-1,1]){
  const leg=group(p,.156*n,.555,0),arm=group(p,n*.304,1.02,0)
  limbs.push([leg,arm,n])
  disc(leg,tone,0,-.127,0,.105,.27,.105)
  disc(leg,butter,0,-.247,0,.114,.159,.114)
  disc(leg,girl?melon:mint,0,-.206,0,.116,.029,.116)
  ball(leg,'#663832',0,-.431,.056,.153,.065,.226)
  ball(leg,girl?melon:'#af5e37',0,-.371,.056,.155,.125,.225)
  bead(leg,butter,0,-.282,.126,.091,.015,.039)
  if(!girl)mesh(leg,'tent','#345467',0,.013,0,.163,.226,.18)
  ball(arm,tone,0,-.26,0,.113,.23,.117)
  ball(arm,tone,0,-.44,.012,.128,.135,.141)
  bead(arm,tone,-n*.102,-.427,.055,.058,.067,.06)
  ball(arm,suit,0,-.135,0,.151,.175,.153)
  disc(arm,butter,0,-.215,0,.138,.045,.139)
  arm.rotation.z=n*.37
 }
 mesh(p,'tent',suit,0,.804,0,girl?.461:.361,.59,girl?.346:.303)
 disc(p,girl?butter:'#155e64',0,.539,0,girl?.455:.362,.055,girl?.342:.305)
 ball(p,butter,0,1.063,.132,.25,.114,.141)
 if(girl){
  for(let j=-2;j<=2;j++){
   let a=j*.583
   daisy(p,.408*S(a),.679+.067*(j%2),.316*C(a),.059).rotation.y=a
  }
  bow(p,0,1.013,.271,.46)
 }else{
  for(let n of [-1,1])rod(p,'#643f2d',[n*.25,1.073,.137],[n*.162,.759,.36],.028)
  box(p,'#342d41',0,.747,.32,.404,.247,.141)
  box(p,'#e1c9ad',0,.866,.325,.416,.054,.146)
  box(p,'#342d41',.11,.912,.326,.094,.055,.076)
  for(let [c,z,r] of [[butter,.4,.115],['#302732',.425,.091],['#49809a',.45,.062]])disc(p,c,0,.748,z,r,.039,r).rotation.x=pi/2
  bead(p,'!#ffffff',-.018,.771,.473,.018,.018,.012)
 }
 // Backpacks make the pair recognisable from the trail camera too.
 const bag=group(p,0,.825,-.289)
 ball(bag,girl?'#c05546':'#9d5330',0,0,0,.319,.31,.178)
 ball(bag,girl?'#f67d66':'#d98c46',0,.093,-.065,.314,.214,.146)
 bead(bag,'#ffda73',0,-.02,-.2,.051,.052,.025)
 if(girl)daisy(bag,0,.145,-.203,.074).rotation.y=pi
 const head=group(p,0,1.713,.036)
 mesh(head,'plush',hair,0,.059,-.123,.786,.705,.661)
 hairLining(head,hair,girl)
 face(head,girl?'siri':'andrew',tone,.76,.653,.665)
 for(let n of [-1,1]){
  ball(head,tone,n*.731,-.059,.024,.122,.156,.115)
  bead(head,'#e68b6a',n*.762,-.066,.106,.062,.088,.039)
  if(girl)bead(head,'#ffcf52',n*.757,-.187,.117,.044,.057,.053)
  ball(head,hair,n*.633,.181,.217,.125,.345,.201).rotation.z=n*.27
  if(girl){
   ball(head,hair,n*.567,-.26,-.22,.212,.538,.314).rotation.z=n*.075
   ball(head,hair,n*.579,-.565,-.209,.206,.225,.261)
  }
 }
 // Sculpted side-swept bangs leave brows and the whole eye contour clear.
 for(const [xx,yy,w,h,rot] of (girl?
  [[-.445,.369,.235,.094,.83],[-.206,.439,.329,.124,.45],[.36,.406,.317,.112,-.54],[.559,.343,.206,.106,-.9]]:
  [[-.51,.351,.224,.102,.92],[-.326,.406,.27,.113,.62],[-.049,.429,.273,.129,.63],[.208,.443,.22,.125,.57],[.482,.379,.233,.115,-.76]])){
   const zz=.665*Math.sqrt(Math.max(.1,1-(xx/.76)**2-(yy/.653)**2))
   ball(head,hair,xx,yy,zz,w,h,.128).rotation.set(-.22,xx*.78,rot)
 }
 if(girl){
  // A straw sunhat, coral sash and a tiny flower tucked into the ribbon.
  const hat=group(head,.04,.556,-.098);hat.rotation.set(-.19,0,-.085)
  ball(hat,'#e8a348',0,-.015,0,.911,.084,.842)
  ball(hat,'#ffdb87',0,.028,0,.919,.088,.856)
  ball(hat,'#ffce72',0,.133,0,.675,.328,.613)
  disc(hat,melon,0,.17,0,.683,.142,.623)
  disc(hat,'#ffc16a',0,.247,0,.64,.028,.578)
  bow(hat,.595,.16,.376,1.12).rotation.set(0,.54,-.23)
  daisy(head,-.565,.221,.429,.123).rotation.y=-.58
 }else{
  // Fill the roots just beneath the peak so the gold panel stays hidden.
  mesh(head,"plush",hair,0,.474,.456,.478,.118,.139)
  // Two-tone soft field cap with a short curved peak and leaf badge.
  const hat=group(head,-.025,.465,-.079);hat.rotation.set(-.17,0,.059)
  ball(hat,'#18998a',0,.043,0,.735,.376,.681)
  ball(hat,'#ffda88',0,.062,.223,.641,.363,.499)
  ball(hat,'#137e70',0,-.034,.441,.677,.069,.491)
  bead(hat,'#126959',0,.43,.105,.087,.05,.083)
  for(const n of [-1,1])ball(hat,n<0?'#1c775b':'#61ad4c',n*.067,.171,.704,.056,.109,.031).rotation.z=-n*.69
  rod(hat,leaf,[0,.051,.715],[0,.131,.715],.013)
  for(let n of [-1,1])bead(hat,'#ffdb82',n*.631,.105,-.368,.04,.041,.034)
 }
 return {root,p,limbs,head}
}
let people=[person(false),person(true)]
const animals=[]
function littleNose(h,z,w,c='#37262a'){
 ball(h,c,0,-.108,z,w,.104,w*.68)
 bead(h,'#986d61',-w*.31,-.065,z+w*.587,w*.25,.017,.012)
}
function ear(h,n,x,y,c,long){
 const p=group(h,n*x,y,-.103);p.rotation.z=-n*(long?.32:.56)
 const w=long?.132:.18,k=long?.356:.185
 ball(p,c,0,0,0,w,k,.119)
 ball(p,long?'#fc9686':'#eb997c',0,.008,.066,w*.63,k*.78,.07)
 return p
}
for(let i=0;i<3;i++){
 const a=group(scene,...[[-4.75,.065,-2.35],[-3.225,.065,-1.96],[-1.766,.065,-2.64]][i])
 const h=group(a,0,[1.838,.757,1.617][i],[.126,.276,.157][i])
 const ears=[]
 animals.push({a,h,ears})
 shade(a,0,0,.535,.387,.004)
 if(i===0){
  // Emu: long blue neck, three-toed feet, scalloped feathers and a tousled crest.
  const c='#52433a'
  for(let n of [-1,1]){
   disc(a,'#735042',n*.165,.344,0,.062,.64,.06)
   for(let j=-1;j<=1;j++)bead(a,'#735042',n*.169+.061*j,.053,.109,.051,.061,.17).rotation.y=j*.46
  }
  ball(a,c,0,.868,-.118,.478,.494,.519)
  ball(a,'#6d5547',0,.929,-.051,.45,.469,.466)
  for(let j=-3;j<=3;j++){
   let q=j*.43
   ball(a,j%2?'#92725a':'#a88566',.386*S(q),.868,-.071+.396*C(q),.129,.228,.11).rotation.z=.17*j
  }
  ball(a,'#40687a',0,1.38,.104,.18,.49,.178)
  ball(a,'#68c3c5',0,1.386,.216,.128,.352,.096)
  face(h,'emu','#354054',.502,.478,.427)
  for(let j=-1;j<=1;j++)ball(h,j===0?'#374057':'#586178',j*.111,.426,-.04,.09,.216-(j+1)*.019,.096).rotation.z=.62-j*.44
  ball(h,'#b56433',0,-.133,.441,.173,.068,.154)
  ball(h,'#ffb33e',0,-.079,.439,.185,.081,.177)
  for(let n of [-1,1])bead(h,'#853f28',n*.068,-.052,.597,.017,.012,.011)
 }else if(i===1){
  const c='#a56a49'
  ball(a,'#8c573d',0,.401,-.104,.59,.378,.582)
  for(let n of [-1,1]){
   for(let j of [-1,1])ball(a,'#664035',n*.334,.164,j*.297,.149,.169,.195)
   ears.push(ear(h,n,.412,.376,c,false))
  }
  ball(a,'#e85242',0,.395,.218,.585,.161,.429)
  bow(a,.43,.346,.55,.697).rotation.z=-.37
  face(h,'wombat',c,.649,.522,.513)
  littleNose(h,.505,.151)
  for(let j=-1;j<=1;j++)bead(h,'#814a35',j*.094,.445,.056,.072,.113,.064).rotation.z=.7-j*.31
 }else{
  const c='#d78548'
  const tail=group(a,.24,.301,-.23);tail.scale.x=.79
  ball(tail,c,.351,-.044,-.292,.174,.169,.603).rotation.set(.226,-.864,0)
  ball(tail,'#8c4834',.807,.049,-.663,.102,.088,.184).rotation.y=-.864
  ball(a,c,0,.815,0,.426,.654,.365)
  ball(a,'#ffdfab',0,.785,.16,.37,.564,.242)
  for(let n of [-1,1]){
   ball(a,c,n*.326,.454,-.085,.237,.36,.275)
   ball(a,'#9a4e32',n*.279,.106,.175,.148,.107,.36)
   ball(a,c,n*.334,.926,.221,.107,.246,.123).rotation.set(-.43,0,n*.244)
   bead(a,'#9a4e32',n*.29,.762,.329,.099,.105,.113)
   ears.push(ear(h,n,.319,.546,c,true))
  }
  face(h,'roo',c,.565,.511,.493);littleNose(h,.486,.093)
  for(let j=0;j<2;j++)bead(h,'#a65b32',j*.095-.046,.463,.076,.072,.109,.075).rotation.z=.49
  daisy(h,-.395,.315,.15,.129)
  const joey=group(a,0,.789,.415)
  for(let n of [-1,1]){
   bead(joey,c,n*.115,.16,0,.052,.111,.061).rotation.z=-n*.41
   bead(joey,ink,n*.073,.019,.165,.021,.031,.021)
  }
  ball(joey,'#f0a965',0,0,0,.19,.165,.173)
  bead(joey,butter,0,-.044,.149,.083,.067,.053)
  bead(joey,ink,0,-.028,.202,.031,.023,.023)
  ball(a,'#efac64',0,.528,.319,.28,.186,.209)
  ball(a,'#ffe0ac',0,.617,.415,.279,.083,.155)
 }
}
// Batch fixed scenery so that only moving parts need individual updates.
ground.updateMatrixWorld(true)
let batches=new Map()
ground.traverse(m=>{if(m.isMesh){let key=m.geometry.uuid+m.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(m)}})
for(let ms of batches.values()){let o=new T.InstancedMesh(ms[0].geometry,ms[0].material,ms.length);ms.forEach((m,i)=>o.setMatrixAt(i,m.matrixWorld));scene.add(o)}
scene.remove(ground)
let ripples=[],stars=[]
for(let j=0;j<195;j++){let x=rand()*40-20,z=rand()*30-15;if(!inside(x,z))ripples.push(box(scene,'#9af6e1',x,-.546,z,.2+rand()*.7,.02,.046))}
for(let i=0;i<50;i++)stars.push(ball(scene,'!#fffcb3',rand()*30-15,rand()*3+.5,rand()*22-11,.04,.04,.04))
let boat=group(scene,-6.4,-.5,2.3)
ball(boat,red,0,0,0,.81,.26,.35);disc(boat,wood,0,.87,0,.032,1.77,.032)
cone(boat,cream,0,1.11,0,.63,1.38,.089)
const heart=group(scene)
for(let n of [-1,1])ball(heart,'!#ff4f64',n*.094,0,0,.139,.211,.095).rotation.z=-n*.68
let x=stops.pantry[0],z=stops.pantry[1],yaw=0,zoom=1,focus=1,tx=0,tz=0,last=0,phase=0
let rc=new T.Raycaster(),plane=new T.Plane(vec(0,1,0),0),screen=vec(),pinInfo=[],aspect=1,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function resize(){

let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return
aspect=w/h;r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.setSize(w,h,false)
}
// A separate coastal photo spot keeps the normal trail and the walkers' location intact.
const stage=group(scene),backdrops=[],skyPuffs=[],skyStars=[]
function panel(color,y,z,height){
 const m=box(stage,'!'+color,0,y,z,35,height,.04)
 m.material=m.material.clone();backdrops.push(m);return m
}
panel('#96dffd',2.9,-7,12)
panel('#45caca',-1.33,-5.9,2.44)
const orb=ball(stage,'!#fff8b7',1.76,1.48,-5.54,.37,.37,.37)
for(const [xx,yy,k] of [[-1.94,1.25,.78],[.21,1.81,.64],[2.44,1.21,.6],[-.63,1,.39],[.96,1.18,.25]]){
 const puff=group(stage,xx,yy,-5.21);skyPuffs.push(puff)
 puff.scale.setScalar(k)
 for(const [cx,cy,sz] of [[-.34,.005,.211],[-.105,.115,.32],[.237,.043,.26],[.45,-.005,.124]])ball(puff,'!#fff9ea',cx,cy,0,sz*1.29,sz*.86,.11)
}
for(let j=0;j<38;j++){
 let xx=rand()*7-3.5,yy=.029+rand()*2.69,s=.01+rand()*.021
 skyStars.push(ball(stage,'!#ffefad',xx,yy,-5.12,s,s,.02))
}
for(let i=0;i<22;i++){
 const v=-.55+rand()*.34
 ball(stage,'!#c1f8dd',-3+rand()*6,v,-5.1,.069+rand()*.156,.01,.02)
}
for(let n of [-1,1]){
 ball(stage,'#66b6a6',n*3.26,-.298,-5,1.95,.641,.19)
 ball(stage,'#4d9484',n*3.83,-.363,-4.78,1.88,.711,.29)
 ball(stage,'#92ce62',n*3.86,-.342,-3.77,2.33,.483,.42)
 for(let j=0;j<8;j++){
  let ax=n*(2.1+rand()*1.12)
  ball(stage,j%2?'#80be50':'#55a858',ax,.05,-1.47+rand()*.34,.36,.16+rand()*.37,.26)
 }
 for(let j=0;j<9;j++){
  let xx=n*(1.41+rand()*1.53),zz=-.78+rand()*.43
  const sprig=group(stage,xx,.12+rand()*.25,zz)
  disc(sprig,'#61a64a',0,-.16,0,.019,.325,.018)
  bead(sprig,'#519f49',.054,-.112,0,.098,.041,.044).rotation.z=.51
  daisy(sprig,0,0,0,.054+rand()*.061,[butter,melon,'#ffc03b'][j%3])
 }
}
box(stage,'#a0d55b',0,-.13,2.43,17,.25,9.18)
box(stage,'#91c84d',0,-1.86,2.42,17,3.55,.07)
disc(stage,'#ffe5a5',0,.006,.03,2.63,.017,1.26)
for(let j=0;j<34;j++){
 let xx=-2.5+rand()*5,zz=.46+rand()*.61
 disc(stage,j%2?'#f7c57e':'#fff1c6',xx,.02,zz,.026+rand()*.049,.008,.029)
}
function stageMode(n){
 sky.intensity=n?[1.77,1.75,1.66][mode]:[1.72,1.42,1.17][mode]
 sun.intensity=n?[1.78,2.15,1.96][mode]:[1.82,2.29,1.67][mode]
 stage.visible=!!n
 sea.visible=boat.visible=!n
 for(const o of scene.children)if(o.isInstancedMesh)o.visible=!n
 for(const o of ripples)o.visible=!n
 for(const o of stars)o.visible=!n&&mode!==0
 backdrops[0].material.color.set(['#9fddf6','#ffbb97','#263661'][mode])
 backdrops[1].material.color.set(['#37c5ca','#629eaf','#295183'][mode])
 for(const o of skyPuffs)o.visible=mode!==2
 for(const o of skyStars)o.visible=mode===2
 orb.material=mats[mode===2?'!#fff9ea':'!#fff8b7']
}
let bearing=0,heading=0,portrait=0
function pose(n){
 if(n)stopTrip()
 cancel();portrait=n;stageMode(n);map.classList.toggle('portrait',!!n)
 for(const [i,b] of [...document.querySelectorAll('#shots button')].entries())b.setAttribute('aria-pressed',String(i+1===n))
}
$('#portraits').onclick=()=>pose(1)
document.querySelectorAll('#shots button').forEach((b,i)=>b.onclick=()=>pose(i===2?0:i+1))

const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
function mixLevel(){let u=clamp((focus-1.4)/3.4,0,1);return u*u*(3-2*u)}
function view(){
if(portrait){
 const pets=portrait===2
 const half=Math.max(pets?2.77:2.18,2*aspect)
 camera.left=-half;camera.right=half;camera.top=half/aspect;camera.bottom=-camera.top
 camera.position.set(0,7.68,37.53)
 camera.lookAt(0,1.27,0);camera.near=29
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 return
}

let close=mixLevel()
let width=(Math.max(16.6,12.65*aspect)*(1-close)+Math.max(10.1,9.9*aspect)*close)/focus
camera.left=-width;camera.right=width;camera.top=width/aspect;camera.bottom=-camera.top
let pitch=Math.atan2(33,20)*(1-close)+.405*close
let targetY=1.56*close, targetZ=tz-.26*(1-close),radius=38*C(pitch)
camera.position.set(tx+radius*S(bearing),targetY+38*S(pitch),targetZ+radius*C(bearing))
camera.lookAt(tx,targetY,targetZ)
camera.near=.1+35.45*close
camera.updateProjectionMatrix();camera.updateMatrixWorld()
map.classList.toggle('closeup',focus>2.4);map.classList.toggle('zoomed',focus>1.07)

let nearest=null,range=2.8
if(focus>2.4)for(const [el,,[a,b]] of pinInfo){
 const d=Math.hypot(x-a,z-b)
 if(d<range){range=d;nearest=el}
}
for(let [el,pos] of pinInfo){
el.classList.toggle('nearby',el===nearest)
if(focus>2.4){el.hidden=el!==nearest;continue}
screen.copy(pos).project(camera)
let u=(1+screen.x)*50,v=(1-screen.y)*50
el.style.left=Math.min(84,Math.max(16,u))+'%';el.style.top=Math.max(7,v)+'%';el.hidden=u<0||u>100||v>93||v< -3
}
}
const pad=$('#pad'),inputs=new Map(),directions={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}
const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}
let pulse=null,remaining=0
function paintPad(){
 for(const b of pad.querySelectorAll('button[data-dir]'))b.classList.toggle('active',[...inputs.values()].includes(b.dataset.dir))
}
function cancel(){inputs.clear();remaining=0;pulse=null;paintPad()}
window.stopWalking=cancel
function start(id,dir){
 stopTrip()
 if(portrait)pose(0)
 if(document.querySelector("dialog[open]"))return
 inputs.set(id,dir);remaining=.42;pulse=dir;paintPad()
}
function release(id){if(inputs.delete(id))paintPad()}
for(const b of pad.querySelectorAll('button[data-dir]')){
 b.onpointerdown=e=>{
  if(e.button!==0)return
  e.preventDefault();b.setPointerCapture(e.pointerId);start(e.pointerId,b.dataset.dir)
 }
 b.onpointerup=b.onlostpointercapture=e=>release(e.pointerId)
 b.onpointercancel=e=>{release(e.pointerId);pulse=null}
 b.oncontextmenu=e=>e.preventDefault()
 b.onclick=e=>{if(e.detail===0&&!inputs.size){stopTrip();remaining=.42;pulse=b.dataset.dir}}
}
window.addEventListener('keydown',e=>{
 if(document.querySelector("dialog[open]")||!keys[e.key]||e.altKey||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 if(!e.repeat)start(e.key,keys[e.key])
})
window.addEventListener('keyup',e=>release(e.key))
window.addEventListener('blur',cancel)
document.addEventListener('visibilitychange',cancel)
function walk(dt){
 let dx=0,dz=0
 const dirs=new Set(inputs.values())
 if(!dirs.size&&pulse)dirs.add(pulse)
 for(let dir of dirs){dx+=directions[dir][0];dz+=directions[dir][1]}
 let length=Math.hypot(dx,dz)
 if(!length)return false
 heading=yaw=Math.atan2(dx,dz)
 const distance=Math.min(inputs.size?Infinity:remaining,dt*(3.9-2.1*mixLevel()),.38)
 remaining-=distance
 if(remaining<=0)pulse=null
 let moved=false
 const onLand=(a,b)=>(inside(a,b)&&Math.abs(a)<15.7&&b<11.1)||pathDots.some(q=>dist(q,[a,b])<.51)
 for(let i=0;i<4;i++){
  let u=x+dx*distance/length/4,v=z+dz*distance/length/4
  if(dx&&onLand(u,z)){x=u;moved=true}
  if(dz&&onLand(x,v)){z=v;moved=true}
 }
 if(moved)phase+=dt*12
 return moved
}
// The manual controls and the replay use the same character rigs.
// Dijkstra on the road and trail junctions keeps the journey on land.
function pathTo(k){
 const target=k==='ham'||k==='checkout'?'home':k
 let near=Object.keys(adj).sort((a,b)=>dist([x,z],stops[a])-dist([x,z],stops[b]))[0]
 let costs={[near]:0},paths={[near]:[stops[near]]},left=new Set(Object.keys(adj))
 while(left.size){
  let a=[...left].sort((a,b)=>(costs[a]??Infinity)-(costs[b]??Infinity))[0]
  if(a===target)return paths[a]
  left.delete(a)
  for(const {b,cost,path} of adj[a])if(costs[a]+cost<(costs[b]??Infinity)){
   costs[b]=costs[a]+cost;paths[b]=paths[a].concat(path.slice(1))
  }
 }
 return [stops[target]]
}
const bar=$('#replay'),run=$('#run'),next=$('#next'),prev=$('#prev')
let trip=null,cursor=0,arrived=true
const crumbs=Array.from({length:52},()=>{let o=disc(scene,'!#f57149',0,.21,0,.105,.041,.105);o.visible=false;return o})
function paintTrip(){
 const paused=trip?.paused,running=trip?.continuous&&!paused
 const label=running?'Pause':paused?'Resume':cursor===0?'Play trip':'Play'
 run.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+(running?'M4 3h4v14H4zM12 3h4v14h-4z':'M4 2 18 10 4 18Z')+'"/></svg>'+label
 const v=diary[cursor]
 const viewing=mode===0&&v.d===day
 run.title=running?'Pause trip':paused?'Resume trip':'Play from '+(v.d===day?brief[v.k]:'Day '+(day+1))
 $('#status').innerHTML=viewing?'<small>Day '+(v.d+1)+' · '+(23+v.d)+' Dec'+(!arrived&&trip?' · On our way':'')+'</small>'+brief[v.k]:'<small>Day '+(day+1)+' · '+(23+day)+' Dec</small>'+brief[v.d===day?v.k:diary.find(a=>a.d===day).k]
 prev.disabled=cursor===0;next.disabled=cursor===diary.length-1
 for(const el of document.querySelectorAll('.pin,.entry'))el.classList.toggle('current',viewing&&(el.dataset.stop||el.dataset.key)===v.k)
}
function stopTrip(){
 trip=null
 for(const o of crumbs)o.visible=false
 paintTrip()
}
window.stopTrip=stopTrip
function setLeg(i){
 cursor=i
 const {k,d}=diary[i]
 if(day!==d||mode!==0){day=d;mode=0;render()}
 const line=[[x,z],...pathTo(k)]
 let total=0
 const lengths=line.map((p,i)=>{if(i)total+=dist(p,line[i-1]);return total})
 const duration=reduce?0:total<.05?0:Math.min(5.2,Math.max(1.05,total/4.15))
 Object.assign(trip,{line,total,lengths,duration,time:0})
 arrived=false
 paintTrip()
}
function sampleRoute(leg,amount){
 const {line,total,lengths}=leg
 let d=Math.min(amount,total),i=1
 while(i<line.length-1&&lengths[i]<=d)i++
 const a=line[i-1],b=line[i],w=(d-lengths[i-1])/(lengths[i]-lengths[i-1]||1)
 return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w]
}
function goTrip(kind,index){

 if(portrait)pose(0)
 cancel();setZoom(1)
 if(innerWidth<=850)$('.map').scrollIntoView({behavior:reduce?'instant':'smooth',block:'nearest'})
 const first=kind==='all'?0:kind==='day'?diary.findIndex(v=>v.d===day):index??cursor
 if(first<0)return
 const continuous=kind==='all'||kind==='from'
 trip={paused:false,continuous,end:continuous?diary.length-1:first}
 if(kind==='all'){x=stops.pantry[0];z=stops.pantry[1]}
 setLeg(first)
}
window.goTrip=goTrip
run.onclick=()=>{
 if(!trip){
  const first=diary[cursor].d===day?cursor:diary.findIndex(v=>v.d===day)
  goTrip('from',first)
 }else{
  if(trip.continuous)trip.paused=!trip.paused
  else{trip.continuous=true;trip.end=diary.length-1}
  paintTrip()
 }
}
$('#restart').onclick=()=>goTrip('all')
next.onclick=()=>goTrip('single',Math.min(cursor+1,diary.length-1))
prev.onclick=()=>goTrip('single',Math.max(cursor-1,0))
function advance(dt){
 if(!trip||trip.paused||document.hidden||portrait||document.querySelector("dialog[open]"))return false
 trip.time+=dt
 let u=trip.duration?Math.min(trip.time/trip.duration,1):1
 let at=trip.total*(u-.6*S(2*pi*u)/(2*pi))
 const [a,b]=sampleRoute(trip,at)
 if(u<1)yaw=Math.atan2(a-x,b-z)
 x=a;z=b
 if(!arrived){
  for(let i=0;i<crumbs.length;i++){
   const o=crumbs[i],d=at-.9-i*.49
   o.visible=d>0&&!reduce
   if(o.visible){let [a,b]=sampleRoute(trip,d);o.position.set(a,.205,b)}
  }
 }
 if(u<1){phase+=dt*13;return true}
 if(!arrived){arrived=true;heading=0;paintTrip()}
 if(trip.time>=trip.duration+(reduce?2.6:1.9)){
  if(cursor<trip.end)setLeg(cursor+1)
  else stopTrip()
 }
 return false
}

function change(){

cancel()
const labels={
 pantry:[11.55,4.07],wild:[1.81,2.18],home:[1.35,5.15],light:[-.5,-11.5],
 squeak:[9.45,-6.68],picnic:[9.59,-3.26],gurney:[-1.64,9.67],
 tidal:[1.52,-8.18],point:[9.73,-6.48],ham:[5,5.21],
 bakery:[-9.42,9.62],hide:[-6.7,3.32],jetty:[-12.03,-3.23],
 lilly:[9.59,-3.48],board:[-1.35,-6.61],wine:[7.48,9.41],
 checkout:[4.9,5.08],coterie:[11.6,7.67],melbourne:[11.7,3.11],cloud:[0,-5.4],photos:[0,-5.4],
 date:[-5,-6.6],prep:[-1.27,6.02],skyWest:[-9,-5.97],skyEast:[8.43,-5.3],skySouth:[-9.27,6.9]
}
pinInfo=[...document.querySelectorAll('.pin')].map(el=>{
 const marker=el.dataset.landmark,[u,v]=labels[marker]||labels.home
 return [el,vec(u,0,v),stops[marker]||[u,v]]
})
paintTrip()
sky.color.set([0xfffafa,0xffc6ad,0xb0baff][mode]);sky.groundColor.set([0xffefdf,0xe6a689,0x806bba][mode])
sun.color.set([0xffefd0,0xffad73,0xa4bcff][mode]);sun.position.set(-7,[14,4,9][mode],7)
sea.material.color.set(['#31c1c9','#76a5bb','#153b76'][mode])
stageMode(portrait);view()
}
window.refreshIsland=change
let pinch=null,ignoreUntil=0
const distance=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
function setZoom(v){
 if(portrait)pose(0)
 zoom=clamp(v,1,5)
 $('#wide').disabled=zoom<=1
 $('#zoom').disabled=zoom>=5
}
map.addEventListener('touchstart',e=>{
 if(e.touches.length===2){pinch=[zoom,Math.max(1,distance(e))];e.preventDefault()}
},{passive:false})
map.addEventListener('touchmove',e=>{
 if(pinch&&e.touches.length===2){e.preventDefault();setZoom(pinch[0]*distance(e)/pinch[1])}
},{passive:false})
for(let event of ['touchend','touchcancel'])map.addEventListener(event,()=>{if(pinch){pinch=null;ignoreUntil=performance.now()+400}})
map.addEventListener('click',e=>{if(performance.now()<ignoreUntil){e.preventDefault();e.stopPropagation()}},true)
canvas.onwheel=e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*(e.deltaMode?.035:.0016)))}
canvas.onclick=e=>{
let rect=canvas.getBoundingClientRect()
rc.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},camera)
if(portrait===2)return
if(rc.intersectObjects(people.map(o=>o.root),true).length){cancel();$('#us').click();return}
if(mode!==2&&rc.intersectObject(beacon,true).length)openSpot('light')
}
$('#zoom').onclick=()=>setZoom(zoom*1.5)
$('#wide').onclick=()=>setZoom(zoom/1.5)
$('#overview').onclick=()=>setZoom(1)
new ResizeObserver(resize).observe(host)
function tick(now){
requestAnimationFrame(tick)
if(now-last<(gl?31:44))return
let dt=Math.max(0,Math.min((now-last)/1000,.22)),t=reduce?0:now*.001;last=now
let moving=!document.querySelector('dialog[open]')&&(trip?advance(dt):walk(dt))
let f=reduce?1:1-Math.exp(-dt*6)
focus+=(zoom-focus)*f
let close=mixLevel(),follow=clamp(1.85*(1-1/focus),0,1)
// Keep arrow directions consistent with the screen even in the close view.
bearing=0
tx=x*follow;tz=z*follow
let stride=moving&&!reduce?S(phase):0
people.forEach(({root,p,limbs,head},i)=>{
root.visible=portrait!==2
let size=portrait?1:.895+.105*close;root.scale.setScalar(size)
let side=(i?1:-1)*(.87+.06*close)*size
root.position.set(x+side*C(bearing),.16,z-side*S(bearing)+(i?.1:0))
p.rotation.y+=Math.atan2(S((moving?yaw:close>.64?heading:0)-p.rotation.y),C((moving?yaw:close>.64?heading:0)-p.rotation.y))*f
head.rotation.x=-(.758-.529*close)+.023*S(t*2+i)
head.rotation.y=.054*S(t*1.54+i)+(!moving?(i?-.076:.076):0)
head.rotation.z=(i?-.053:.053)+.025*S(t*1.92+i)
p.position.y=Math.abs(stride)*.115+.027*S(t*2+i)
if(portrait){
 root.position.set(i?.942:-.942,.035,0)
 p.rotation.y=i?-.1:.1;head.rotation.x=-.11
}
limbs.forEach(([leg,arm,n])=>{leg.rotation.x=stride*.57*n;arm.rotation.x=-stride*.47*n
 const clasp=portrait===1&&n===(i?-1:1)
 arm.rotation.z=n*(clasp?1.28:.37)
 arm.scale.y=clasp?1.33:1})
})
heart.position.set(x,3.17+.09*S(3*t),z);heart.visible=!moving&&close<.65&&!portrait
if(portrait===1){heart.visible=true;heart.position.set(0,2.795+.046*S(t*2.7),.13)}
animals.forEach(({a,h,ears},i)=>{
 a.visible=portrait!==1;a.scale.setScalar(portrait?1:.76)
 a.position.x=(portrait?[-1.704,-.29,1.14]:[.98,2,3.79])[i]
 a.position.z=(portrait?[0,.07,0]:[.39,.71,.21])[i]
 a.rotation.y=[.2,.04,-.244][i]+.122*S(t+i*3)
 a.position.y=.066+(i===2?.21*Math.pow(Math.max(0,S(2*t)),6):0)
 h.rotation.x=(portrait?-.15:-.684+.478*close)+.048*S(2.56*t+i)
 h.rotation.z=.098*S(t*1.66+i)
 h.rotation.y=.141*S(t*1.42+i)
 ears.forEach((ear,j)=>ear.rotation.x=.26*Math.pow(Math.max(0,C(t*2.7-i-j*.74)),14))
})
for(const {open,closed,m,offset,period} of faces)m.material=!reduce&&(t+offset)%period<.139?closed:open
boat.rotation.z=.09*S(t*2);boat.position.x=-6.4+.62*S(.43*t)
ripples.forEach((o,i)=>o.scale.x=.36+.27*S(t*1.6+i))
stars.forEach((o,i)=>o.scale.setScalar(.037+.032*S(t*2+i)))
view();r.render(scene,camera)

}
bar.hidden=false;cam.hidden=false;setZoom(1);cancel();resize();change();if(location.hash==='#portraits')pose(1);tick(100)
})()
