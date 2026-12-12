/* 기초 연습 문제 생성기 — 웹 해설집(index.html)의 DT를 그대로 가져옴. 인쇄용이라 난수 씨앗을 고정해 매번 같은 문제가 나와. */
window.DRILL=(function(Math){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const nz=(a,b)=>{let v;do{v=ri(a,b)}while(!v);return v};const pick=a=>a[ri(0,a.length-1)];
const pt=v=>`(${v.join(', ')})`;
const sq=n=>{let o=1,r=n;for(let i=2;i*i<=r;i++)while(r%(i*i)===0){o*=i;r/=i*i}return r===1?String(o):(o===1?'':o)+'√'+r};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;p/=g;q/=g;return q===1?String(p):`${p}/${q}`};
const DT={
 par:{n:'포물선 초점·준선',g(){const p=nz(-5,5);const vert=Math.random()<.5;const k=4*p;const t=(k>0?'':'−')+Math.abs(k);
  if(!vert)return{q:`포물선 y² = ${t}x 의 초점의 좌표를 (a, b), 준선의 방정식을 x = k라 할 때, a, b, k의 값은?`,f:['a','b','k'],a:[p,0,-p],s:`4p = ${k} → p = ${p}. 초점 (p, 0) = (${p}, 0), 준선 x = −p = ${-p}`};
  return{q:`포물선 x² = ${t}y 의 초점의 좌표를 (a, b), 준선의 방정식을 y = k라 할 때, a, b, k의 값은?`,f:['a','b','k'],a:[0,p,-p],s:`4p = ${k} → p = ${p}. 초점 (0, p) = (0, ${p}), 준선 y = −p = ${-p}`}}},
 ell:{n:'타원 초점',g(){const[A2,B2]=pick([[25,9],[25,16],[169,25],[100,36],[16,7],[9,5],[36,20],[49,24],[12,3],[18,2]]);const swap=Math.random()<.5;const c2=A2-B2;
  const eq=swap?`x²/${B2} + y²/${A2} = 1`:`x²/${A2} + y²/${B2} = 1`;
  return{q:`타원 ${eq} 의 두 초점 사이의 거리는?`,f:['거리'],a:[2*Math.sqrt(c2)],s:`큰 분모 − 작은 분모 = c²: ${A2} − ${B2} = ${c2} → c = ${sq(c2)}, 초점은 ${swap?'y':'x'}축 위 (큰 분모 쪽). 거리 2c = 2×${sq(c2)}`}}},
 hyp:{n:'쌍곡선 점근선·초점',g(){const[A2,B2]=pick([[9,16],[16,9],[4,5],[1,3],[3,1],[9,7],[4,12],[25,11],[8,1],[5,4]]);const neg=Math.random()<.5;
  const eq=`${A2===1?'x²':'x²/'+A2} − ${B2===1?'y²':'y²/'+B2} = ${neg?'−1':'1'}`;const c2=A2+B2;
  return{q:`쌍곡선 ${eq} 의 점근선 중 기울기가 양수인 것의 기울기 m과, 초점의 좌표 (±c, 0) 또는 (0, ±c)의 c는?`,f:['m','c'],a:[Math.sqrt(B2/A2),Math.sqrt(c2)],s:`점근선 y = ±(√${B2}/√${A2})x (우변이 −1이어도 점근선은 같아). c² = a² + b² = ${A2} + ${B2} = ${c2} → c = ${sq(c2)}, 초점은 ${neg?'y':'x'}축 위`}}},
 sym:{n:'대칭이동',g(){const P=[nz(-6,6),nz(-6,6),nz(-6,6)];const T=pick([['xy평면',[1,1,-1]],['yz평면',[-1,1,1]],['zx평면',[1,-1,1]],['x축',[1,-1,-1]],['y축',[-1,1,-1]],['z축',[-1,-1,1]],['원점',[-1,-1,-1]]]);const A=P.map((v,i)=>v*T[1][i]);
  return{q:`점 P${pt(P)}를 ${T[0]}에 대하여 대칭이동한 점의 좌표는?`,f:['x','y','z'],a:A,s:`${T[0]} 대칭: ${T[0].includes('평면')?'그 평면에 없는 문자':T[0]==='원점'?'모든 좌표':'그 축 문자를 뺀 나머지'}의 부호가 바뀌어 → ${pt(A)}`}}},
 foot:{n:'수선의 발',g(){const P=[nz(-6,6),nz(-6,6),nz(-6,6)];const T=pick([['xy평면',[1,1,0]],['yz평면',[0,1,1]],['zx평면',[1,0,1]],['x축',[1,0,0]],['y축',[0,1,0]],['z축',[0,0,1]]]);const A=P.map((v,i)=>v*T[1][i]);
  return{q:`점 P${pt(P)}에서 ${T[0]}에 내린 수선의 발의 좌표는?`,f:['x','y','z'],a:A,s:`${T[0]} 위의 점은 ${T[0].includes('평면')?'빠진 문자가 0':'그 축 문자만 남고 나머지 0'} → ${pt(A)}`}}},
 dist:{n:'두 점 사이 거리',g(){const A=[ri(-5,5),ri(-5,5),ri(-5,5)],B=A.map(v=>v+ri(-5,5));if(A.join()===B.join())B[0]+=3;const d=A.map((v,i)=>B[i]-v),s2=d.reduce((a,b)=>a+b*b,0);
  return{q:`두 점 A${pt(A)}, B${pt(B)} 사이의 거리는?`,f:['AB'],a:[Math.sqrt(s2)],s:`√(${d.map(x=>x<0?`(${x})²`:x+'²').join(' + ')}) = √${s2}${sq(s2)==='√'+s2?'':' = '+sq(s2)}`}}},
 div:{n:'내분점',g(){const[m,n]=pick([[1,1],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]]),k=m+n;const A=[ri(-5,5),ri(-5,5),ri(-5,5)],d=[nz(-3,3),nz(-3,3),nz(-3,3)];const B=A.map((v,i)=>v+k*d[i]),P=A.map((v,i)=>v+m*d[i]);
  return{q:`두 점 A${pt(A)}, B${pt(B)}를 잇는 선분 AB를 ${m} : ${n}${[0,3,6].includes(n%10)?'으로':'로'} 내분하는 점의 좌표는?`,f:['x','y','z'],a:P,s:`(${m}B + ${n}A) / ${k} 를 좌표마다 계산 → ${pt(P)}`}}},
 cent:{n:'무게중심',g(){const G=[ri(-4,4),ri(-4,4),ri(-4,4)],A=[ri(-6,6),ri(-6,6),ri(-6,6)],B=[ri(-6,6),ri(-6,6),ri(-6,6)],C=G.map((g,i)=>3*g-A[i]-B[i]);
  return{q:`세 점 A${pt(A)}, B${pt(B)}, C${pt(C)}를 꼭짓점으로 하는 삼각형의 무게중심의 좌표는?`,f:['x','y','z'],a:G,s:`세 점의 좌표를 더해서 3으로 나눠 → ${pt(G)}`}}},
 sph:{n:'구의 중심·반지름',g(){const c=[ri(-4,4),ri(-4,4),ri(-4,4)],r=ri(1,6),D=c[0]**2+c[1]**2+c[2]**2-r*r;const tm=(k,v)=>k?(k>0?` + ${k}${v}`:` − ${-k}${v}`):'';
  return{q:`구 x² + y² + z²${tm(-2*c[0],'x')}${tm(-2*c[1],'y')}${tm(-2*c[2],'z')}${D?(D>0?' + '+D:' − '+(-D)):''} = 0 의 중심의 좌표와 반지름의 길이는?`,f:['x','y','z','r'],a:[...c,r],s:`완전제곱: (x${c[0]?(c[0]>0?'−'+c[0]:'+'+(-c[0])):''})² + (y${c[1]?(c[1]>0?'−'+c[1]:'+'+(-c[1])):''})² + (z${c[2]?(c[2]>0?'−'+c[2]:'+'+(-c[2])):''})² = ${r*r} → 중심 ${pt(c)}, 반지름 ${r}`}}},
 proj:{n:'정사영',g(){const th=pick([[30,'√3/2',Math.sqrt(3)/2],[45,'√2/2',Math.SQRT1_2],[60,'1/2',.5]]);if(Math.random()<.5){const L=ri(2,12);return{q:`길이가 ${L}인 선분 AB와 평면 α가 이루는 각의 크기가 ${th[0]}°일 때, 선분 AB의 평면 α 위로의 정사영의 길이는?`,f:['길이'],a:[L*th[2]],s:`${L} × cos ${th[0]}° = ${L} × ${th[1]}`}}
  const S=ri(2,12)*2;return{q:`넓이가 ${S}인 삼각형이 있는 평면과 평면 β가 이루는 각의 크기가 ${th[0]}°일 때, 이 삼각형의 평면 β 위로의 정사영의 넓이는?`,f:['넓이'],a:[S*th[2]],s:`${S} × cos ${th[0]}° = ${S} × ${th[1]}`}}},
 plane:{n:'평면 평행·수직',g(){const n1=[nz(-3,3),nz(-3,3),nz(-3,3)];const par=Math.random()<.5;if(par){const k=pick([2,-2,3]);const n2=n1.map(v=>v*k);
  return{q:`두 평면 ${n1[0]}x + ${n1[1]}y + ${n1[2]}z + 1 = 0, ${n2[0]}x + ay + ${n2[2]}z + 7 = 0 이 평행할 때, 상수 a의 값은?`.replace(/\+ -/g,'− '),f:['a'],a:[n2[1]],s:`법선벡터가 평행: (${n2[0]}, a, ${n2[2]}) = ${k} × (${n1.join(', ')}) → a = ${n2[1]}`}}
  const b0=nz(-3,3),c0=nz(-3,3);const a=-(n1[1]*b0+n1[2]*c0)/n1[0];
  return{q:`두 평면 ${n1[0]}x + ${n1[1]}y + ${n1[2]}z = 0, ax + ${b0}y + ${c0}z + 2 = 0 이 수직일 때, 상수 a의 값은?`.replace(/\+ -/g,'− '),f:['a'],a:[a],s:`법선벡터 내적 = 0: ${n1[0]}a + (${n1[1]})(${b0}) + (${n1[2]})(${c0}) = 0 → a = ${frac(-(n1[1]*b0+n1[2]*c0),n1[0])}`}}},
 ang:{n:'두 직선의 각',g(){const pr=pick([[[1,2],[3,1]],[[1,3],[2,-1]],[[2,1],[1,3]],[[1,1],[1,0]],[[1,0],[1,1]],[[3,1],[1,2]],[[1,-1],[3,1]],[[2,-1],[1,1]]]);const[u,v]=pr;const dot=Math.abs(u[0]*v[0]+u[1]*v[1]),uu=u[0]**2+u[1]**2,vv=v[0]**2+v[1]**2;const L=(w,p)=>{const X=`x ${p[0]<0?'+ '+(-p[0]):'− '+p[0]}`,Y=`y ${p[1]<0?'+ '+(-p[1]):'− '+p[1]}`,sd=(t,c)=>c===1?t:c===-1?`−(${t})`:`(${t})/${c}`;return w[1]===0?`y = ${p[1]}`:w[0]===0?`x = ${p[0]}`:`${sd(X,w[0])} = ${sd(Y,w[1])}`};const p1=[ri(1,4),ri(1,4)],p2=[ri(-4,-1),ri(1,4)];
  return{q:`좌표평면에서 두 직선 ${L(u,p1)}, ${L(v,p2)} 에 대하여 두 직선이 이루는 각의 크기를 θ라 할 때, cos θ의 값은?`,f:['cos θ'],a:[dot/Math.sqrt(uu*vv)],s:`방향벡터 (${u}), (${v}) → cos θ = |${u[0]*v[0]+u[1]*v[1]}| / (√${uu} × √${vv}) = ${dot}/√${uu*vv}`}}}
};
return DT})(Object.assign(Object.create(Math),{random:(()=>{let a=20261214;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()}));
