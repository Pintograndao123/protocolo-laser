/* LASER • Estúdio de movimento. Ilustrações articuladas em SVG, sem rede.
 * As vistas representam o padrão; escala e profundidade são ilustrativas.
 * Cada definição amostra a mesma pose para miniatura, relógio e reprodução manual. */
(function (root) {
  'use strict';
  const NS='http://www.w3.org/2000/svg', A={}, SEQ={}, aliases={'5C':'5A','6C':'6A','8C':'8A','8C2':'8B2'};
  const counts={'1A':7,'1B':6,'1C':5,'2A':5,'2B':5,'2C':5,'3A':7,'3B':6,'3C':6,'4A':5,'4B':5,'4C':5,'5A':5,'5B':5,'6A':5,'6B1':4,'6B2':3,'7A':5,'7B':5,'7C':5,'8A':4,'8B1':3,'8B2':3};
  const clamp=t=>Math.min(1,Math.max(0,t)), ease=t=>t*t*(3-2*t);
  const d=Math.PI/180, sin=a=>Math.sin(a*d),cos=a=>Math.cos(a*d);
  const move=([x,y],dx,dy)=>[x+dx,y+dy], ray=([x,y],a,l)=>[x+l*cos(a),y+l*sin(a)];
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const safe=(x,m)=>Math.sqrt(Math.max(0,m*m-x*x)), angle=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/d;
  const fixed=n=>Number(n.toFixed(2)), xy=p=>p.map(fixed).join(' ');
  // Cinemática plana com extremidade fixa: o contato não desliza ao estender a cadeia.
  function bend(p,q,sign,u=41,v=40) {
    const x=q[0]-p[0],y=q[1]-p[1],m=Math.max(.01,Math.hypot(x,y));
    const l=Math.max(0,Math.min(m,(m*m+u*u-v*v)/(2*m)));
    const k=sign*safe(l,u);
    return [p[0]+(l*x+k*y)/m,p[1]+(l*y-k*x)/m];
  }
  // t = deslocamento da pose, q = fração percorrida do ciclo inteiro.
  function pose(id,n,t,q=0) {
    let o={front:false,wall:null,focus:'hip',contacts:[],ground:true,headTilt:0};
    const spine=(h,a,l=52,front=false)=>{
      o.hip=h;o.torso=a;o.sh=ray(h,a-90,l);o.front=front;
      o.hipN=front?ray(h,a,8):h;o.hipF=front?ray(h,a,-8):move(h,-2,-1);
      o.shN=front?ray(o.sh,a,16):o.sh;o.shF=front?ray(o.sh,a,-16):move(o.sh,-2,-1);
    };
    const leg=(s,ank,knee=1,toe=0)=>{
      if(toe>0&&toe<110){
        const surface=Math.max(13*sin(toe)+6*cos(toe),16*sin(toe)+4*cos(toe),17*sin(toe)+2*cos(toe));
        const gap=200-ank[1]-surface;
        if(Math.abs(gap)<4||gap<0)ank=[ank[0],200-surface];
      }else if(toe<0&&toe>=-90&&ank[1]>=193){
        ank=[ank[0],200-(6*cos(toe)-4*sin(toe))];
      }
      o['ank'+s]=ank;o['knee'+s]=Array.isArray(knee)?knee:bend(o['hip'+s],ank,knee);
      o['foot'+s]=toe;o['toe'+s]=ray(ank,toe,14);
    };
    const arm=(s,hand,elbow=-1,palm=null)=>{
      o['hand'+s]=hand;o['elb'+s]=Array.isArray(elbow)?elbow:bend(o['sh'+s],hand,elbow,28,26);
      o['palm'+s]=palm;
    };
    const both=(f)=>{f('F',-5);f('N',0)};
    const contact=(x,y=200)=>o.contacts.push([x,y]);
    const foot=(x)=>{both((s,z)=>leg(s,[x+z,194]));contact(x+4)};
    const rest=(s,z)=>arm(s,move(o.hip,6+z,0),move(o.sh,-5+z,27));
    const reach=(s,z)=>arm(s,move(o.sh,51+z,3),move(o.sh,27+z,4));
    const chest=(s,z)=>arm(s,move(o.sh,13+z,8),move(o.sh,19+z,26));
    const brace=(s,x,y)=>{arm(s,[x-4,y],-1,-90);contact(x,y-3)};
    const isPistol=id==='1A'&&n>=6;
    if(id==='1A'&&n===4) { // Cossaco, vista anterior.
      spine([125+48*t,130+35*t],-6*t,51,true);
      leg('N',[180,194],move(o.hipN,12+6*t,32-18*t),0);
      leg('F',[70,194],lerp(o.hipF,[70,194],.49),180);
      arm('N',move(o.sh,4,13),move(o.sh,27,20));
      arm('F',move(o.sh,-4,13),move(o.sh,-27,20));contact(180);contact(70);
    } else if(id==='1A'||id==='deep') {
      let x=127-21*t, a=5+32*t;
      spine([x,114+(n===1?39:50)*t],a);
      leg('N',[130,194]);contact(134);o.headTilt=-a*.55;
      if(isPistol) {let h=ray(o.hipF,49-50*t,81);leg('F',h,lerp(o.hipF,h,.505),-35-50*t)}
      else if(n===5)leg('F',move(o.hipF,-43,-6+28*t),move(o.hipF,-11,38-7*t),75);
      else {leg('F',[122,194]);contact(124)}
      both(reach);
      if(n===1||n===6){o.wall=n===1?180:201;brace(n===1?'N':'F',o.wall,94);chest(n===1?'F':'N',0)}
    } else if(id==='1B'||id==='step') {
      const u=n===3?ease(clamp(t*2.3)):1, v=n===3?ease(clamp((t-.31)/.69)):t;
      let rear=151-82*u;
      spine([151-27*u-7*v,114+10*u+29*v],6+9*v);
      leg('N',[157,194]);leg('F',[rear,194-8*u-Math.sin(u*Math.PI)*6],1,39*u);contact(160);
      if(n!==3||u===1)contact(rear+13);
      both(chest);o.headTilt=-5;
      if(n===1||n===6||id==='step'){o.wall=183;brace('N',183,90)}
    } else if(id==='1C'&&n%2===1) {
      const a=-(n===1?24:n===3?52:43)*t;
      spine(ray([138,194],a-90,41),a);
      both((s,z)=>{leg(s,[98+z,194],[138+z,194],180);if(n===5)arm(s,ray(o.sh,a-90,52),ray(o.sh,a-90,27));else chest(s,z)});
      contact(138);contact(100);o.focus='sh';
    } else if(id==='1C') {
      let a=-3-(n===2?23:35)*t,k=ray([126,185],-84+51*t,40);
      spine(ray(k,a-90,41),a);both((s,z)=>leg(s,[126+z,185],move(k,z,0),34));contact(139);
      both(chest);o.wall=170;brace('N',170,91);o.focus='kneeN';
    } else if(id==='2A'||(id==='2C'&&n!==1)||id==='7C'&&n===1) {
      const open=id==='2C',straight=id==='2A'?n>=2:open&&n>=3,crunch=id==='7C';
      spine([138,189],-90+(crunch?25:14)*t);o.headTilt=crunch?15*t:0;
      both((s,z)=>{leg(s,[straight?218+z:188+z,194],straight?[179+z,190]:1,straight?-66:0);
        const ex=crunch?0:o.sh[0]+(open?8:22)+z;
        if(crunch||n===5&&s==='F')arm(s,move(o.sh,15+z,-10),move(o.sh,29+z,-16));
        else arm(s,[ex,169],[ex,195],-90);
      });contact(138);if(!crunch)contact(o.elbN[0]);o.focus='sh';
    } else if(id==='2C') { // Y, T, W em planta.
      spine([125,116],0,51,true);o.ground=false;o.prone=true;
      both((s,z)=>{let j=s==='N'?1:-1;leg(s,[125+j*14,194],[125+j*11,155],90);
        const sh=o['sh'+s],i=Math.min(2,Math.floor(q*3)),r=q*3-i,b=ease(clamp((r-.72)/.28)),angles=[-52,0,32,-52],a=angles[i]+(angles[i+1]-angles[i])*b,m=[0,0,1][i]+[0,1,-1][i]*b;
        const e=move(sh,j*27*cos(a),27*sin(a));const h=move(e,j*((1-m)*25*cos(a)+m*8),(1-m)*25*sin(a)-m*24);
        arm(s,h,e)});o.focus='handN';
    } else if(id==='2B') {
      spine([110,189],3-7*t);leg('F',[189,194],[148,188],-75);
      const k=move(o.hip,37-19*t,-15-21*t),ank=[k[0]+safe(194-k[1],40),194];
      leg('N',ank,k);arm('F',[77,196],-1,180);arm('N',move(k,-6,8),-1,0);contact(109);o.focus='elbN';
    } else if((id==='3A'||id==='3C')&&n===1) {
      const ext=id==='3C',a=12+(ext?7:11)*t;
      spine(ray([80,194],a-90,80),a);foot(80);o.wall=160;
      both((s,z)=>{const y=(ext?29:76)+z;
        const hand=[156,y];arm(s,hand,ext?lerp([130,60],[155,59],t):-1,-90)});
      contact(160,ext?29:76);o.focus='sh';
    } else if(id==='3A'||id==='3C'||id==='6B1') {
      let knees=(id==='6B1'?n%2===1:n===2||id==='3C'&&n===5);
      let sphinx=id==='3C'&&n>=5,planche=id==='3A'&&n===6,one=id==='3A'&&n===7;
      if(id==='6B1'&&n<3)t=0;
      const base=knees?[80,194]:[42,184],l=knees?41:81;
      const a=90-Math.asin((base[1]-((planche?150:sphinx?151:143)+(sphinx?17:planche?20:29)*t))/(l+52))/d;
      spine(ray(base,a-90,l),a);o.focus='sh';
      both((s,z)=>{
        if(knees)leg(s,move(base,-35+z,-18),move(base,z,0),122);
        else {let anchor=move(base,z,0);leg(s,anchor,lerp(anchor,o['hip'+s],.495),67)}
        const hand=[(knees?166:167)+(sphinx?24:planche?-21:0)+(id==='3C'?z*.45:z),196];
        if(one&&s==='F')arm(s,move(o.hip,0,-10),move(o.sh,-23,-14));
        else if(sphinx)arm(s,hand,lerp(move(o.sh,10,26),move(hand,-26,0),t),0);
        else if(id==='3A'&&n===5&&s==='F')arm(s,move(hand,29,-4),lerp(o.sh,move(hand,29,-4),.53),0);
        else if(planche)arm(s,hand,move(o.sh,-15-11*t,24-13*t),0);
        else arm(s,hand,-1,0);
      });
      contact(knees?80:50);contact(o.handN[0]+4);o.headTilt=-3;
    } else if(id==='3B') {
      const a=116+(n===1?9:18)*t;
      spine([113+10*t,120+9*t],a);o.focus='sh';
      both((s,z)=>{leg(s,[79+z,191],1,12);arm(s,[163+z,196],-1,0)});contact(166);contact(85);
    } else if(id==='4A'||id==='4C') {
      const ham=id==='4C',unilateral=ham?n>=4:n>=3,walk=ham&&n===2;
      const a=-90-(ham?(n===1?17:14):30)*(walk?1:t);
      let anchor=[80,188];
      spine(ray(anchor,a+90,52),a);o.headTilt=-90-a;
      both((s,z)=>{
        let x=ham?195+(n>=3?9:0):169;
        if(walk)x=168+32*t;
        const st=walk?Math.sin(6*Math.PI*t+(s==='F'?Math.PI:0)):0;
        if(unilateral&&s==='F') {
          const k=ray(o.hip,ham?-30:-58,41);
          leg(s,ray(k,ham?-30:5,40),k,-80)
        } else leg(s,[x+z+(walk?2*st:0),194-Math.max(0,st)*3],1,ham?-55:0);
        arm(s,[130+z,196],[107+z,195],0);
      });contact(80);if(!walk)contact(o.ankN[0]+2);
    } else if(id==='4B') {
      const a=5+(n===1?55:69)*t;
      spine([130-19*t,115+5*t],a);
      leg('N',[136,194]);contact(139);
      if(n===1){leg('F',[128,194]);both(chest)}
      else {
        const ank=ray(o.hipF,118+56*t,77);leg('F',ank,lerp(o.hipF,ank,.5),72);
        both((s,z)=>{const v=n>=4?a-90:90;arm(s,ray(o['sh'+s],v,52),ray(o['sh'+s],v,27))});
        if(n===2){o.wall=196;brace('F',196,95)}
      }o.focus='sh';
    } else if(id==='5A') {
      const a=(5+Math.min(n,4)*3)*t;
      spine(ray([112,194],a-90,79),a,52,true);o.wall=152+Math.min(n,4)*6;
      leg('N',[120,194],lerp([120,194],o.hipN,.51),0);leg('F',[104,194],lerp([104,194],o.hipF,.51),180);
      arm('F',move(o.hipF,-4,2),move(o.shF,-3,27));
      const elbow=[o.wall-5,o.sh[1]+13+13*t];
      arm('N',move(elbow,-13,-7+8*t),elbow,177);contact(o.wall,elbow[1]);contact(110);o.focus='sh';
    } else if(id==='5B') {
      const a=-(6+Math.min(n,3)*3)*t;
      spine(ray([129,194],a-90,80),a);foot(129);o.wall=91;
      both((s,z)=>{const e=[Math.max(96,o.sh[0]-21)+z*.35,o.sh[1]+3+z];
        if(s==='F'&&n===5)rest(s,z);else arm(s,move(e,1,-25),e,-90)
      });o.focus='sh';
    } else if(id==='6A') {
      spine([101,114],-1);o.wall=88;leg('F',[100,194]);contact(104);
      const k=ray(o.hip,25-60*t,41);leg('N',ray(k,88+13*t,40),k,20);
      both((s,z)=>{if(n===5&&s==='F')rest(s,z);else arm(s,move(k,-9+z,6),-1,-20)});
      o.focus='kneeN';
    } else if(id==='6B2') {
      spine([125,114],0);foot(125);rest('F',-5);arm('N',[136,43],[160,60],-90);o.focus='handN';
    } else if(id==='7A') {
      if(n<=2){
        spine([136,189],-90);const side=q>=.5?'F':'N';
        both((s,z)=>{let v=s===side?t:0,k=ray(o.hip,-90+(n===1?64:80)*v,41);
          leg(s,ray(k,-(n===1?18:10)*v,40),k,-20);
          const h=ray(o.sh,-90-78*(s!==side?t:0),53);arm(s,h,lerp(o.sh,h,.5))});
        contact(136);o.focus='ankN';
      }else {
        let a=n===5?Math.sin(q*Math.PI*2)*7:0;
        spine([135,187],-72+a);o.headTilt=12;
        both((s,z)=>{let k=ray(o.hip,(n===3?-61:-16)+a,41);leg(s,ray(k,(n===3?4:-16)+a,40),k,-15);
          let h=ray(o.sh,(n===3?0:-174)+a,53);arm(s,h,lerp(o.sh,h,.51))});contact(136);
      }
    } else if(id==='7B'){
      const u=n===3||n===5?t:1,h=[122,180-16*u],ank=n===1?[45,194]:[44,194];
      spine(h,73-6*u,52,true);o.headTilt=0;
      const k=n===1?[84,194]:lerp(h,ank,.52);
      leg('N',ank,k,180);
      const a= n>=4 ? [68,110] : move(ank,1,-11);
      leg('F',a,lerp(o.hipF,a,.5),n>=4?-148:180);
      arm('N',[198,196],[177,195],0);
      arm('F',move(o.hip,-2,-11),move(o.sh,-28,-29));contact(174);contact(n===1?84:44);o.focus='hip';
    } else if(id==='7C') {
      let rev=n===2,vup=n===4,sit=n===5;
      spine(sit?[126,177]:[135,189-(rev?12*t:0)],sit?7:rev?-90-13*t:vup?-80+44*t:-90);
      both((s,z)=>{
        const k=ray(o.hip,(sit?-38:rev?-85-28*t:-7-(vup?52:73)*t),41);
        const a=ray(k,sit?44:rev?-32*t:angle(o.hip,k),40);leg(s,a,k,-32);
        if(sit)arm(s,[121+z,196],[132+z,165],0);
        else if(vup){let h=ray(o.sh,-158+139*t,52);arm(s,h,lerp(o.sh,h,.51))}
        else arm(s,[134+z,196],[111+z,195],0);
      });contact(sit?124:vup?135:86);o.focus=rev?'hip':'ankN';
    } else if(id==='8A'||id==='8B1') {
      const b=id==='8B1',a=b?9:17;
      const anchor=[108+6*t,194-10*t];spine(ray(anchor,a-90,b?73:80),a);o.wall=b?171:188;
      both((s,z)=>{if(s==='F'&&n>1)leg(s,move(anchor,-16,-22),1,60);
        else leg(s,move(anchor,z,0),b?1:lerp(o.hip,move(anchor,z,0),.5),42*t);
        brace(s,o.wall,78+z)});contact(121);o.focus='ankN';
    } else if(id==='8B2') {
      const dist=13+n*11;spine([100,194-safe(dist,81)],0);o.wall=88;
      both((s,z)=>{let ank=[100+dist+z,194];leg(s,ank,lerp(o['hip'+s],ank,.505),-37*t);rest(s,z)});contact(100+dist-2);o.focus='toeN';
    } else if(id==='side'){
      const j=Math.floor(q*4)%4,u=ease((q*4)%1),base=[0,1,1,0,0];
      const xR=144+27*(base[j]+(base[j+1]-base[j])*u),xL=98+27*([0,0,1,1][j]+[0,1,0,-1][j]*u);
      spine([(xR+xL)/2,123],0,52,true);both((s,z)=>{const i=s==='N',v=i?1:-1;
        leg(s,[i?xR:xL,194-(i===(j%2===0)?4*Math.sin(u*Math.PI):0)],v,i?0:180);
        arm(s,move(o.sh,v*7,16),move(o.sh,v*25,25))});
    } else {
      spine([125,114],3);
      both((s,z)=>{const m=Math.max(0,Math.sin(q*2*Math.PI+(s==='F'?Math.PI:0)));
        const k=ray(o.hip,84-70*m,41);
        leg(s,ray(k,91,40),k,0);const v=Math.sin(q*2*Math.PI+(s==='F'?Math.PI:0)),e=ray(o.sh,90+32*v,27);
        arm(s,ray(e,16+43*v,25),e)});o.focus='kneeN';
    }
    o.head=ray(o.sh,o.torso+o.headTilt-90,17);
    return o;
  }
  function sequence(id,n) {
    const still=(id==='7A'&&n>=3)||(id==='7B'&&![3,5].includes(n))||id==='6B2'||id==='6B1'&&n<=2||id==='7C'&&n===5||id==='deep';
    if(still)return [['B',2.5,'Inspire sem perder a posição'],['B',3,'Solte o ar devagar']];
    if(id==='march'||id==='side')return [['A',.7,'Um lado'],['B',.7,'Outro lado']];
    if(id==='2C'&&n===1) return [['A',2.6,'Afaste em Y'],['B',2.6,'Abra em T'],['A',2.6,'Dobre em W']];
    if(id==='7A')return [['AB',3,'Estenda os opostos'],['B',.6,'Controle a lombar'],['BA',1.6,'Volte'],['AB',3,'Alterne os lados'],['B',.6,'Controle a lombar'],['BA',1.6,'Volte']];
    let up=['2A','2B','2C','4A','4C','6A','7B','7C','8A','8B1','8B2'].includes(id);
    let start=up?'Prepare':'Ajuste a base',go=up?'Suba com controle':'Desça com controle',pause='Estabilize',back=up?'Desça devagar':'Suba com firmeza';
    let ta=.45,tg=up?1.2:2.6,tp=.8,tb=up?2.7:1.15;
    if(n===3&&['1A','2A'].includes(id)||n===4&&['1B','2C','4A'].includes(id))tp=3;
    if(id==='1B'&&n===5)tg=4;
    if(id==='1C')go=n%2?'Incline em bloco':'Avance os joelhos';
    if(id==='2B'){go='Reme contra a perna';back='Resista na volta';tg=3;tb=n===5?5:3;tp=n===4?3:.7}
    if(id==='3A'&&n===1||id==='3C'&&n===1){go='Aproxime da parede';back='Empurre a parede'}
    if(id==='3A'&&n===4||id==='3B'&&n===5||id==='4B'&&n===4||id==='5A'&&n===4)tp=2;
    if(id==='3B'&&n===4||id==='4B')tg=3;
    if(id==='4A'){go='Eleve o quadril';tp=[2,4].includes(n)?3:2;tb=2}
    if(id==='4B'){go='Recue o quadril';back='Volte em bloco'}
    if(id==='4C'&&n===2){go='Afaste os calcanhares';back='Aproxime de novo';tg=tb=3}
    if(id==='4C'&&n===5)tp=3;
    if(id==='5A'||id==='5B'){go='Incline até a parede';back='Pressione com o cotovelo';tg=3}
    if(id==='6A'){go='Puxe com os braços';tg=tb=3}
    if(id==='8B2'){go='Eleve as pontas';tg=1;tb=1.7}
    if(id==='8A'||id==='8B1'){start='Calcanhares no solo';ta=n===3?3:2;tg=1;tp=1;tb=2}
    const seq=[['A',ta,start],['AB',tg,go],['B',tp,pause],['BA',tb,back]];
    if(id==='1B'&&n===6||id==='3B'&&n===6||id==='4A'&&n===5||id==='4B'&&n===5||id==='5A'&&n===5||id==='8A'&&n===4)
      seq.splice(3,0,['BH',.85,'Volte até a metade'],['HB',.9,'Repita a meia amplitude']);
    return seq;
  }
  const keyFor=(id,n)=>id+':'+n;
  function register(id,n) {
    const key=keyFor(id,n);
    SEQ[key]=sequence(id,n);
    A[key]={seq:key,pose:(t,q)=>pose(id,n,t,q),id,n};
    A[key].a=A[key].pose(0);A[key].b=A[key].pose(1);
    return key;
  }
  Object.entries(counts).forEach(([id,max])=>{for(let n=1;n<=max;n++)register(id,n)});
  function chave(id,nivel=1){
    if(id==='faiscaA'||id==='faiscaC')return 'joelhoAlto';
    if(id==='faiscaB')return 'passosLaterais';
    if(id==='selo0')return 'agachamentoFundo';
    const key=aliases[id]||id;
    return counts[key]?keyFor(key,Math.min(counts[key],Math.max(1,Math.trunc(nivel)||1))):A[id]?id:null;
  }
  A.agachamentoFundo=A[register('deep',2)];A.joelhoAlto=A[register('march',1)];A.passosLaterais=A[register('side',1)];
  const old={agachamento:'1A:2',pistol:'1A:7',afundo:'1B:2',nordico:'1C:1',sissy:'1C:2',viuva:'2A:1',ytw:'2C:1',remada:'2B:1',flexao:'3A:3',pike:'3B:1',ponte:'4A:1',stiff:'4B:3',ponteIsquio:'4C:1',lateralParede:'5A:1',posteriorParede:'5B:1',roscaPerna:'6A:1',prancha:'6B1:2',pescoco:'6B2:1',deadbug:'7A:1',canoa:'7A:4',pranchaLateral:'7B:2',elevacaoPernas:'7C:3',panturrilha:'8A:1',soleo:'8B1:1',tibial:'8B2:1'};
  Object.entries(old).forEach(([k,v])=>{A[k]=A[v]});
  let serial=0;
  function el(tag,props,parent){
    const e=document.createElementNS(NS,tag);
    for(const [k,v] of Object.entries(props||{}))e.setAttribute(k,v);
    if(parent)parent.appendChild(e);
    return e;
  }
  const group=(e,opt)=>el('g',opt,e);
  const path=(e,d,fill,props)=>el('path',{d,fill,...props},e);
  const line=(e,d,color,width,opacity=1,props)=>path(e,d,'none',{stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',opacity,...props});
  const place=(g,p,a=0,x=1,y=1)=>g.setAttribute('transform','translate('+xy(p)+') rotate('+fixed(a)+') scale('+fixed(x)+' '+fixed(y)+')');
  const bone=(g,p,q,length)=>place(g,p,angle(p,q)-90,1,Math.hypot(p[0]-q[0],p[1]-q[1])/length);
  function palette(svg){
    const defs=el('defs',{},svg),id='lx'+(++serial)+'-',p={};
    const gradients={
      skin:['#ae533c','#df8c5f','#f8b87e','#ffcc96','#e18b5a'],
      brown:['#663836','#87483c','#b2664d','#cf8159','#9c553e'],
      top:['#983c2a','#e15332','#ff744c','#ff9967','#d44726'],
      shorts:['#111a25','#253141','#425064','#2f3b4b','#1b2432'],
      shoe:['#d5ccb9','#fcf6e8','#ede5d6','#b5b0a8'],
      far:['#151c27','#222b37','#303a48','#1a2330'],
      light:['#fff7e8','#f1d9be','#e3b590','#ffcfb0'],
      floor:['#79645900','#baa89755','#f9ede3a8','#baa89755','#79645900']
    };
    for(const [name,colors] of Object.entries(gradients)){
      let g=el('linearGradient',{id:id+name,x1:0,y1:0,x2:1,y2:0},defs);
      colors.forEach((color,i)=>el('stop',{offset:i/(colors.length-1),'stop-color':color.slice(0,7),'stop-opacity':color.length>7?parseInt(color.slice(-2),16)/255:1},g));
      p[name]='url(#'+id+name+')';
    }
    let shadow=el('radialGradient',{id:id+'shadow'},defs);
    el('stop',{offset:0,'stop-color':'#080c12','stop-opacity':.58},shadow);
    el('stop',{offset:1,'stop-color':'#080c12','stop-opacity':0},shadow);p.shadow='url(#'+id+'shadow)';
    return p;
  }
  // Peças desenhadas no próprio eixo longitudinal do segmento. O contorno modela
  // quadríceps, panturrilha e deltoide; a pose não usa linhas de palito.
  function legs(parent,p,far) {
    const skin=far?p.brown:p.skin,cloth=far?p.far:p.shorts;
    const l=group(parent),b=group(l),u=group(l),f=group(l);
    path(b,'M-5 -3 C-7 1 -7 8 -7 13 C-7 19 -4 24 -3 36 Q-3 41 0 41 Q4 41 3 36 L5 12 Q7 4 5 -3 Z',skin);
    path(b,'M-5 6 Q-7 15 -3 22 L-1 28 Q-1 20 -2 17 Q1 11 -5 6','#763527',{opacity:.28});
    line(b,'M4 6 Q4 17 2 29','#ffe0af',1.1,.47);
    path(b,'M-3.6 28 L3.8 28 L3.3 40 L-3.6 40Z',far?'#8c8e90':'#f4ece0');
    line(b,'M-3.5 30 L3.6 30','#253443',1.05);
    line(b,'M-3.5 32 L3.6 32','#ff6e47',1);
    path(u,'M-9 -4 C-11 1 -10 17 -8 24 Q-7 29 -5 40 Q0 47 5.5 41 C6 33 10 27 10 13 Q11 -4 6 -6 Z',skin);
    path(u,'M-8 18 Q-6 27 -3 37 Q-5 29 1 23 L6 16 Z','#793e2d',{opacity:.26});
    path(u,'M3 35 Q9 28 8 19 Q5 30 3 35','#ffe1a7',{opacity:.45});
    path(u,'M-9 -6 C-16 0 -9 14 -11 23 Q-1 26 10 24 L10 9 Q11 -5 6 -7 Q-1 -13 -9 -6Z',cloth,{stroke:'#687383','stroke-width':.55});
    line(u,'M-7 -2 Q-5 12 -6 22','#758697',1.3,.56);
    path(u,'M-10 21 L-1 21 L-4 25 L-10.5 24 Z',far?'#b74e36':'#ff754c');
    path(u,'M-4 3 L4 8 L7 6 L1 12 Z','#111722',{opacity:.42});
    path(f,'M-4 -3 Q1 -1 4 -4 L8 -1 L15 1 Q18 2 16 5 L13 6 L-4 6 Q-7 5 -4 -3 Z',far?'#a2998e':p.shoe,{stroke:'#273040','stroke-width':.65});
    line(f,'M-4.4 4.4 Q8 5.4 16 3.5','#273040',1.05);
    path(f,'M-4 -2 L-1 2 L8 1 L1 3 L-4 3 Z','#ff7148');
    for(let x=4;x<9;x+=2)line(f,'M'+x+' -1 l-1 2','#434958',.65);
    return{u,b,f};
  }
  function arms(parent,p,far) {
    const g=group(parent),a=group(g),b=group(g),h=group(g),skin=far?p.brown:p.skin;
    path(a,'M-5 -4 Q-10 1 -7 10 L-5 23 Q-5 32 1 31 Q6 31 6 22 C10 11 7 1 5 -4 Q0 -8 -5 -4Z',skin);
    path(a,'M-7 7 Q-3 12 -4 24 Q-1 17 2 14Z','#713430',{opacity:.32});
    path(a,'M-8 10 Q1 14 8 10 L8 3 Q7 -7 -1 -7 Q-9 -7 -8 10Z',far?'#b84b30':p.top);
    line(a,'M-8 10 Q1 14 8 10','#ffbe90',.9,.8);
    line(a,'M6 13 Q8 17 4 24','#ffdb9a',1.2,.6);
    path(b,'M-4 -1 C-7 4 -6 8 -4 14 L-2.7 25 Q0 29 3 25 C3 18 7 10 5 5 Q4 -3 0 -4 Q-3 -4 -4 -1Z',skin);
    path(b,'M-4 2 C-6 7 -3 15 -1 18 L-1 12 Z','#823d2b',{opacity:.37});
    line(b,'M3 5 Q5 11 2 16','#ffdfa9',.95,.55);
    if(!far) {
      path(b,'M-3 19 H4 V23 H-3Z','#1b222e');
      el('rect',{x:-1,y:18,width:5,height:5,rx:1.4,fill:'#222937',stroke:'#849197','stroke-width':.65},b);
      line(b,'M.3 20.5 h2','#ff9264',.9);
    }
    path(h,'M-2 -1 Q1 -3 4 -1 L6 0 L10 1 Q12 3 10 3.5 L1 3.8 Q-2 4 -2 -1Z',skin);
    line(h,'M-1 0 Q3 -3 6 -2',far?'#995038':'#e69c6c',2.6);
    line(h,'M6 2 h4','#7c4736',.6,.7);
    return {a,b,h};
  }
  function athlete(e,p,front,prone){
    const farLeg=legs(e,p,true),farArm=arms(e,p,true),core=group(e);
    const w=front?1.48:1;
    path(core,'M-10 -8 Q-9 -17 -12 -32 C-15 -42 -12 -56 -6 -57 L5 -56 C11 -55 16 -44 13 -36 Q9 -22 11 -7 L2 -2 Z',p.top,{stroke:'#ff946b','stroke-width':.85});
    path(core,'M-11 -46 Q-4 -35 -5 -24 L-9 -8 L3 -11 Q-4 -15 1 -28 Q5 -38 -11 -46Z','#a22c23',{opacity:.43});
    line(core,'M-11 -43 Q-8 -23 -8 -13','#ffc190',1.1,.55);
    path(core,'M-8 -15 L2 -12 L9 -21 L2 -17 Z','#8a2d24',{opacity:.4});
    path(core,'M-11 -11 Q0 -8 11 -10 L11 -3 Q11 11 -1 10 Q-14 10 -11 -11Z',p.shorts);
    line(core,'M-11 -10 Q0 -7 10 -9','#ffb288',1.5);
    line(core,'M4 -46 l4 -2 l-2 4 l-4 2 Z','#fff7df',.9,.96);
    const neck=path(e,'',p.skin);
    const head=group(e);
    if(front) {
      path(head,'M-9 0 Q-10 -12 0 -12 Q11 -11 9 0 L7 6 L3 11 H-3 L-7 6Z',p.skin);
      path(head,'M-9 2 Q-14 -11 -5 -13 Q6 -18 11 -8 L9 3 L6 -3 Q1 -2 -5 -5 L-8 3Z','#241c21');
      if(prone)el('ellipse',{rx:10,ry:11,fill:'#352a29'},head);
      else {
        line(head,'M-6 0 L-3 .6 M3 .6 L6 0','#502d27',1.3);
        line(head,'M0 1 L-1 4 L1 4','#9d5139',.9);
        line(head,'M-2 7 L2 7','#733c2e',1.1);
      }
    } else {
      path(head,'M-7 5 Q-11 -1 -7 -8 Q-1 -14 7 -7 L8 -1 L10 3 L8 4 Q8 11 5 11 L1 10 L-5 5Z',p.skin);
      path(head,'M-7 5 Q-12 0 -10 -8 Q-8 -13 0 -13 C6 -13 9 -12 11 -9 L8 -6 L3 -6 L1 0 L-3 2 L-5 6Z','#231e22');
      path(head,'M-9 -6 Q-6 -13 6 -11 Q1 -10 -4 -6 Z','#5b4640');
      path(head,'M-1 5 Q5 8 8 6 L8 8 Q8 12 4 11 L1 10 Z','#64392c');
      el('ellipse',{cx:-1,cy:1,rx:2,ry:2.7,fill:'#d58156'},head);
      line(head,'M-1 1 Q-1 -1 0 1','#8a4939',.8);
      line(head,'M4 -1 L7 -.6 M5 1 L6 1','#462d28',1.1);
      line(head,'M6 6 L8 6','#633527',.9);
    }
    const nearLeg=legs(e,p,false),nearArm=arms(e,p,false);
    return function draw(o){
      place(core,o.hip,o.torso,w,Math.hypot(o.sh[0]-o.hip[0],o.sh[1]-o.hip[1])/52);
      place(head,o.head,o.torso+o.headTilt);
      const start=ray(o.sh,o.torso-90,2);
      neck.setAttribute('d','M'+xy(ray(start,o.torso,-5))+' L'+xy(ray(o.head,o.torso,-4))+' L'+xy(ray(o.head,o.torso,4))+' L'+xy(ray(start,o.torso,6))+' Z');
      for(const [s,l,a] of [['F',farLeg,farArm],['N',nearLeg,nearArm]]){
        const k=o['knee'+s],ank=o['ank'+s],elb=o['elb'+s],hand=o['hand'+s];
        bone(l.u,o['hip'+s],k,41);bone(l.b,k,ank,40);
        place(l.f,ank,o['foot'+s]===180?0:o['foot'+s],o['foot'+s]===180?-1:1);
        bone(a.a,o['sh'+s],elb,28);bone(a.b,elb,hand,26);
        place(a.h,hand,o['palm'+s]??angle(elb,hand));
      }
    };
  }
  let pending=0, estatico=false;
  const active=new Set();
  const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const e of entries){const f=e.target.__fig;if(f){f.visible=e.isIntersecting;f.last=null}}
    schedule()
  }):null;
  function schedule(){
    if(!pending&&typeof requestAnimationFrame==='function'&&[...active].some(f=>f.visible&&!f.pausada))pending=requestAnimationFrame(frame);
  }
  function frame(ts) {
    pending=0;
    for(const f of active){
      if(f.c.isConnected===false){f.destroy();continue}
      if(!f.visible||f.pausada)continue;
      if(f.last!==null&&ts-f.last<(f.opts.player?30:55))continue;
      if(f.last!==null)f.clock=(f.clock+Math.min(220,ts-f.last)*f.rate*.001)%f.total;
      f.last=ts;f.quadro(f.clock);
    }
    schedule()
  }
  function montar(container,key,opts={}){
    if(container.__fig?.destroy)container.__fig.destroy();
    const def=A[key], seq=def?SEQ[def.seq]:[],total=seq.reduce((s,p)=>s+p[1],0);
    const f={key,def,c:container,opts,seq,total,pa:def?.a,pb:def?.b,visible:true,
      pausada:!!(opts.paused||opts.reduced||estatico&&!opts.forcarAnimacao),clock:0,rate:1,last:null,fase:-1};
    container.__fig=f;
    container.innerHTML='';
    f.destroy=()=>{f.pausada=true;active.delete(f);
      if(container.__fig===f){if(io)io.unobserve(container);delete container.__fig}};
    if(!def)return f;
    let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
    const samples=[];
    for(let i=0;i<=20;i++){
      const o=def.pose(i/20,i/20);samples.push(o);
      for(const name of ['head','sh','hip','kneeN','kneeF','elbN','elbF','handN','handF','ankN','ankF','toeN','toeF']){
        const point=o[name];minX=Math.min(minX,point[0]);minY=Math.min(minY,point[1]);maxX=Math.max(maxX,point[0]);maxY=Math.max(maxY,point[1]);
      }
      if(o.wall!=null){minX=Math.min(minX,o.wall);maxX=Math.max(maxX,o.wall)}
      if(o.ground)maxY=Math.max(200,maxY);
    }
    const center=(minX+maxX)/2, ratio=opts.player?1.6:1.2;
    let height=Math.max(maxY-minY+28,(maxX-minX+45)/ratio), width=height*ratio;
    const x=center-width/2,y=(minY+maxY-height)/2-5;
    const svg=el('svg',{viewBox:[x,y,width,height].map(fixed).join(' '),class:'fig-svg','aria-hidden':'true',preserveAspectRatio:'xMidYMid meet',focusable:'false'},container);
    f.svg=svg;
    const p=palette(svg);
    const base=group(svg),o=def.a;
    if(o.ground){
      const shadow=el('ellipse',{cx:center,cy:203,rx:Math.min(width*.45,(maxX-minX)*.72+14),ry:7,fill:p.shadow},base);
      line(base,'M'+x+' 200 h'+width,p.floor,1.3);
      if(opts.player)for(let i=-6;i<=6;i++){const tx=center+i*13;
        if(tx>x+3&&tx<x+width-3)line(base,'M'+tx+' 201 l-3 3','#d2bca3',.65,.28)}
    }
    if(o.wall!=null){
      const sign=o.wall>center?1:-1;
      const tx=o.wall;
      path(base,'M'+tx+' '+y+' L'+tx+' 200 h'+(sign*8)+' V'+y+'Z','#99a1ad',{opacity:.14});
      line(base,'M'+tx+' '+y+' V200','#c5c9c6',1.6,.8);
      for(let yy=y+9;yy<193;yy+=8)line(base,'M'+tx+' '+yy+' l'+(sign*7)+' 6','#a7aeb3',.65,.45);
    }
    const guide=opts.player&&o.ground&&Math.hypot(def.a[o.focus][0]-def.b[o.focus][0],def.a[o.focus][1]-def.b[o.focus][1])>7;
    const ghost=group(svg);
    if(guide){
      const tracing=samples.map((r,i)=>(i?'L':'M')+xy(r[r.focus])).join(' ');
      line(ghost,tracing,'#ff946e',1.25,.68,{'stroke-dasharray':'2 3'});
      for(const r of [def.a,def.b])el('circle',{cx:r[r.focus][0],cy:r[r.focus][1],r:2.6,fill:'#ff946e',opacity:.64},ghost);
    }
    const draw=athlete(svg,p,o.front,o.prone);
    const marks=group(svg);
    const stamps=[];
    let dot;
    if(opts.player){
      dot=group(svg);
      el('circle',{r:4.1,fill:'#1b2430',stroke:'#ffe7c8','stroke-width':.9,opacity:.82},dot);
      el('circle',{r:2,fill:'#ff855d'},dot);
    }
    f.desenhar=o=>{
      draw(o);
      if(dot)place(dot,o[o.focus]);
      if(opts.player){
        while(stamps.length<o.contacts.length)stamps.push(line(marks,'M-5 0 H5','#ff8d66',1.8));
        stamps.forEach((s,i)=>{s.setAttribute('visibility',o.contacts[i]?'visible':'hidden');if(o.contacts[i])place(s,o.contacts[i],o.contacts[i][1]===200?0:90)});
      }
    };
    f.quadro=t=>{
      let time=t<0?0:t>=total?total-.000001:t,acc=0;
      for(let i=0;i<seq.length;i++){
        const [kind,dur,label]=seq[i];
        if(time<acc+dur||i===seq.length-1){
          const k=clamp((time-acc)/dur),u=ease(k);
          let v={A:0,B:1,AB:u,BA:1-u,BH:1-u*.5,HB:.5+u*.5}[kind];
          f.desenhar(def.pose(v,time/total));
          if(i!==f.fase){
            f.fase=i;if(opts.onFase)opts.onFase(i,label,kind,dur);
          }
          const event={i,rotulo:label,progresso:k,fracao:t===total?1:time/total,paused:f.pausada};
          if(opts.onTick)opts.onTick(event);
          return event;
        }
        acc+=dur;
      }
    };
    f.play=()=>{if(io)io.observe(container);f.pausada=false;f.last=null;f.quadro(f.clock);active.add(f);schedule()};
    f.pause=()=>{if(io)io.unobserve(container);f.pausada=true;f.last=null;active.delete(f);f.quadro(f.clock)};
    f.seek=fraction=>{f.clock=clamp(Number(fraction)||0)*total;f.last=null;return f.quadro(f.clock)};
    f.speed=v=>{f.rate=Math.max(.15,Math.min(3,Number(v)||1));return f.rate};
    if(f.pausada&&!opts.player){f.desenhar(f.pb);return f}
    if(io&&!f.pausada)io.observe(container);
    f.quadro(0);
    if(!f.pausada){active.add(f);schedule()}
    return f;
  }
  function demonstrar(container,props={}) {
    return montar(container,props.key||chave(props.id,props.nivel),{...props,player:true});
  }
  root.LASER_FIG={montar,demonstrar,chave,ANIM:A,SEQ,solve:o=>o,parar:c=>c?.__fig?.destroy(),estatico(v){estatico=!!v}};
})(typeof globalThis!=='undefined'?globalThis:this);
