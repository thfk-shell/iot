/* 교과서 Ⅲ 벡터: 중단원 확인하기(p.130~131, p.152~153, p.172~173) · 대단원 평가하기(p.178~179) */
{const R=G.R,A=G.add.bind(G);
const HEX=(s)=>({A:[-s,0,0],B:[-s/2,-s*.866,0],C:[s/2,-s*.866,0],D:[s,0,0],E:[s/2,s*.866,0],F:[-s/2,s*.866,0]});
const HSEG=[['A','B','e'],['B','C','e'],['C','D','e'],['D','E','e'],['E','F','e'],['F','A','e']];
const OCT={A:[0,0,1.6],F:[0,0,-1.6],B:[0,-1.6,0],D:[0,1.6,0],C:[1.6,0,0],E:[-1.6,0,0]};
const OSEG=[['A','B','e'],['A','C','e'],['A','D','e'],['A','E','e'],['F','B','e'],['F','C','e'],['F','D','h'],['F','E','h'],['B','C','e'],['C','D','e'],['D','E','h'],['E','B','h']];

/* ===== Ⅲ-1 벡터의 연산 p.130~131 ===== */
A({id:'t31-01',set:'t31',no:'01',lv:1,tags:['벡터의 크기'],key:'4, 5',
q:R`<p>\(\overline{AB}=3,\ \overline{BC}=4\)인 직사각형 ABCD에서 다음 벡터의 크기를 구하시오. ⑴ \(\vec{AD}\) ⑵ \(\vec{AC}\)</p>`,ans:R`⑴ 4 ⑵ 5`,
concept:[[R`벡터의 크기`,R`\(|\vec{AB}|\) = 선분 AB의 길이`,'p.117']],
steps:[[R`⑴`,R`<p>\(|\vec{AD}|=\overline{AD}=\overline{BC}=4\).</p>`],[R`⑵`,R`<p>\(|\vec{AC}|=\sqrt{3^2+4^2}=5\).</p>`]]});

A({id:'t31-02',set:'t31',no:'02',lv:1,tags:['벡터의 덧셈·뺄셈'],key:R`\(\vec{AC}\), \(\vec{CB}\)`,
q:R`<p>다음을 간단히 하시오. ⑴ \(\vec{AB}+\vec{BC}\) ⑵ \(\vec{DB}-\vec{AC}+\vec{AD}\)</p>`,ans:R`⑴ \(\vec{AC}\) ⑵ \(\vec{CB}\)`,
concept:[[R`꼬리 물기`,R`\(\vec{AB}+\vec{BC}=\vec{AC}\) (앞 벡터의 끝 = 뒤 벡터의 시작)`,'p.119'],[R`빼기는 거꾸로 더하기`,R`\(-\vec{AC}=\vec{CA}\)`,'p.121']],
steps:[[R`⑴`,R`<p>꼬리 물기: \(\vec{AB}+\vec{BC}=\vec{AC}\).</p>`],[R`⑵`,R`<p>\(-\vec{AC}=\vec{CA}\)로 바꾸고 순서를 바꿔 꼬리를 물게:</p>\[\vec{CA}+\vec{AD}+\vec{DB}=\vec{CB}\]`]]});

A({id:'t31-03',set:'t31',no:'03',lv:1,tags:['직육면체','벡터의 분해'],key:R`\(\vec a-\vec b\), \(\vec a-\vec b-\vec c\)`,
q:R`<p>직육면체 ABCD-EFGH에서 \(\vec{AB}=\vec a,\ \vec{AD}=\vec b,\ \vec{AE}=\vec c\)라고 할 때, 다음 벡터를 \(\vec a,\vec b,\vec c\)로 나타내시오. ⑴ \(\vec{DB}\) ⑵ \(\vec{HB}\)</p>`,ans:R`⑴ \(\vec a-\vec b\) ⑵ \(\vec a-\vec b-\vec c\)`,
fig:{p:{A:[0,0,0],B:[3,0,0],C:[3,2,0],D:[0,2,0],E:[0,0,-1.6],F:[3,0,-1.6],G:[3,2,-1.6],H:[0,2,-1.6]},seg:[['A','B','c'],['B','C','e'],['C','D','e'],['D','A','c'],['B','F','e'],['C','G','e'],['D','H','e'],['F','G','e'],['G','H','e'],['A','E','c'],['E','F','h'],['E','H','h'],['D','B','a'],['H','B','k']]},
cap:'파랑 실선 = a, b, c',
steps:[[R`⑴`,R`<p>\(\vec{DB}=\vec{DA}+\vec{AB}=-\vec b+\vec a\).</p>`],[R`⑵`,R`<p>H에서 B로: H → D → A → B. \(\vec{HD}=-\vec c\) (아래에서 위로), \(\vec{DA}=-\vec b\), \(\vec{AB}=\vec a\).</p>\[\vec{HB}=\vec a-\vec b-\vec c\]<span class="why">"끝 − 시작"으로 해도 돼: \(\vec{HB}=\vec{AB}-\vec{AH}=\vec a-(\vec b+\vec c)\).</span>`]]});

A({id:'t31-04',set:'t31',no:'04',lv:1,tags:['벡터의 실수배'],key:R`\(\vec a-2\vec b\), \(-3\vec b+3\vec c\)`,
q:R`<p>다음을 간단히 하시오. ⑴ \(3(\vec a-2\vec b)+2(-\vec a+2\vec b)\) ⑵ \(\frac34(2\vec a-3\vec b+\vec c)-\frac34(2\vec a+\vec b-3\vec c)\)</p>`,ans:R`⑴ \(\vec a-2\vec b\) ⑵ \(-3\vec b+3\vec c\)`,
steps:[[R`⑴`,R`<p>문자식처럼: \(3\vec a-6\vec b-2\vec a+4\vec b=\vec a-2\vec b\).</p>`],[R`⑵`,R`<p>\(\frac34\)로 묶기: \(\frac34\{(2\vec a-3\vec b+\vec c)-(2\vec a+\vec b-3\vec c)\}=\frac34(-4\vec b+4\vec c)=-3\vec b+3\vec c\).</p>`]]});

A({id:'t31-05',set:'t31',no:'05',lv:1,tags:['정육각형','벡터의 크기'],key:R`\(\sqrt3\)`,
q:R`<p>한 변의 길이가 1인 정육각형 ABCDEF에서 벡터 \(\vec{BF}\)의 크기를 구하시오.</p>`,ans:R`\(\sqrt3\)`,
fig:{flat:true,box:[-1.5,1.5,-1.2,1.2],p:HEX(1),lp:{A:'w',D:'e',B:'s',C:'s'},seg:[...HSEG,['B','F','k']]},
steps:[[R`삼각형 ABF`,R`<p>정육각형의 한 내각은 \(120^\circ\). △ABF는 \(\overline{AB}=\overline{AF}=1\), \(\angle A=120^\circ\).</p>`],[R`코사인법칙`,R`\[\overline{BF}^2=1+1-2\cos120^\circ=3\Rightarrow|\vec{BF}|=\sqrt3\]`]]});

A({id:'t31-06',set:'t31',no:'06',lv:1,tags:['정육각형','벡터의 분해'],key:R`\(-\vec a+\vec b\), \(-2\vec a-2\vec b\)`,
q:R`<p>정육각형 ABCDEF에서 세 대각선 AD, BE, CF의 교점을 O라 하고, \(\vec{OA}=\vec a,\ \vec{OC}=\vec b\)라고 할 때, 다음 벡터를 \(\vec a,\vec b\)로 나타내시오. ⑴ \(\vec{AC}\) ⑵ \(\vec{BE}\)</p>`,ans:R`⑴ \(-\vec a+\vec b\) ⑵ \(-2\vec a-2\vec b\)`,
fig:{flat:true,box:[-1.5,1.5,-1.2,1.2],p:Object.assign(HEX(1),{O:[0,0,0]}),lp:{A:'w',D:'e',B:'s',C:'s',O:'n'},seg:[...HSEG,['O','A','c'],['O','C','c'],['O','B','a'],['A','C','k'],['B','E','a']]},
steps:[[R`⑴`,R`<p>\(\vec{AC}=\vec{OC}-\vec{OA}=\vec b-\vec a\).</p>`],[R`⑵`,R`<p>정육각형은 정삼각형 6개 → OABC는 마름모, \(\vec{OB}=\vec{OA}+\vec{OC}=\vec a+\vec b\).</p><p>\(\vec{BE}=2\vec{BO}=-2(\vec a+\vec b)\).</p>`]]});

A({id:'t31-07',set:'t31',no:'07',lv:1,tags:['사면체','벡터의 분해'],key:R`\(-2\vec a+\vec b+\vec c\)`,
q:R`<p>정사면체 OABC에서 \(\vec{OA}=\vec a,\ \vec{OB}=\vec b,\ \vec{OC}=\vec c\)라고 할 때, 벡터 \(\vec{AC}+\vec{AB}\)를 \(\vec a,\vec b,\vec c\)로 나타내시오.</p>`,ans:R`\(-2\vec a+\vec b+\vec c\)`,
steps:[[R`끝 − 시작`,R`<p>\(\vec{AC}=\vec c-\vec a\), \(\vec{AB}=\vec b-\vec a\). 더하면 \(-2\vec a+\vec b+\vec c\).</p>`]]});

A({id:'t31-08',set:'t31',no:'08',lv:2,tags:['벡터의 평행'],key:'2',
q:R`<p>서로 평행하지 않고 영벡터가 아닌 두 벡터 \(\vec a,\vec b\)에 대하여 \(\vec p=\vec a-2\vec b,\ \vec q=3\vec a+\vec b,\ \vec r=-\vec a+k\vec b\)일 때, 두 벡터 \(\vec p+\vec q,\ -\vec q+\vec r\)이 서로 평행하도록 하는 실수 \(k\)의 값을 구하시오.</p>`,ans:'2',
concept:[[R`평행 조건`,R`\(\vec u\parallel\vec v\) ⇔ \(\vec v=t\vec u\). \(\vec a,\vec b\)가 평행하지 않으면 계수끼리 비교 가능`,'p.125']],
steps:[[R`두 벡터 계산`,R`<p>\(\vec p+\vec q=4\vec a-\vec b\), \(-\vec q+\vec r=-4\vec a+(k-1)\vec b\).</p>`],[R`계수 비교`,R`<p>\(-4\vec a+(k-1)\vec b=t(4\vec a-\vec b)\) → \(t=-1\), \(k-1=1\) → \(k=2\).</p>`]]});

A({id:'t31-09',set:'t31',no:'09',lv:1,tags:['무게중심','벡터의 분해'],key:R`\(\frac23\)`,
q:R`<p>삼각형 ABC의 무게중심을 G라고 하자. 두 실수 \(k, l\)에 대하여 \(\vec{AG}=k\vec{AB}+l\vec{AC}\)일 때, \(k+l\)의 값을 구하시오.</p>`,ans:R`\(\frac23\)`,
steps:[[R`중선 이용`,R`<p>BC의 중점 M: \(\vec{AM}=\frac12(\vec{AB}+\vec{AC})\). G는 AM을 2 : 1로 나누니</p>\[\vec{AG}=\frac23\vec{AM}=\frac13\vec{AB}+\frac13\vec{AC}\]<p>\(k+l=\frac23\).</p>`]]});

A({id:'t31-10',set:'t31',no:'10',lv:2,tags:['정팔면체','벡터의 덧셈'],key:R`\(\vec{AF}\), \(2\sqrt2\)`,
q:R`<p>한 모서리의 길이가 2인 정팔면체 ABCDEF에서 벡터 \(\vec{AB}+\vec{AE}+\vec{BC}\)를 간단히 하고, 그 크기를 구하시오.</p>`,ans:R`\(\vec{AF}\), 크기 \(2\sqrt2\)`,
fig:{p:Object.assign({},OCT,{O:[0,0,0]}),seg:[...OSEG,['A','F','k'],['C','E','a']]},
cap:'A 위, F 아래, 가운데 정사각형 BCDE',
steps:[[R`꼬리 물기`,R`<p>\(\vec{AB}+\vec{BC}=\vec{AC}\). 그래서 식 \(=\vec{AC}+\vec{AE}\).</p>`],[R`평행사변형`,R`<p>CE의 중점 O는 정팔면체의 중심. \(\vec{AC}+\vec{AE}=2\vec{AO}=\vec{AF}\).</p>`],[R`크기`,R`<p>\(\overline{AF}\)는 정사각형 ABFD의 대각선 → \(2\sqrt2\).</p>`]]});

A({id:'t31-11',set:'t31',no:'11',lv:2,tags:['벡터의 등식','평행사변형'],key:'평행사변형',
q:R`<p>사각형 ABCD와 이 사각형 내부의 한 점 O에 대하여 \(\vec{AO}+\vec{CO}=\vec{BO}+\vec{DO}\)가 성립할 때, 사각형 ABCD는 어떤 사각형인지 말하시오.</p>`,ans:'평행사변형',
steps:[[R`이항`,R`<p>\(\vec{AO}-\vec{BO}=\vec{DO}-\vec{CO}\).</p>`],[R`정리`,R`<p>\(\vec{AO}-\vec{BO}=\vec{AO}+\vec{OB}=\vec{AB}\), \(\vec{DO}-\vec{CO}=\vec{DO}+\vec{OC}=\vec{DC}\).</p><p>\(\vec{AB}=\vec{DC}\) → 한 쌍의 대변이 평행하고 길이가 같아 → <b>평행사변형</b>.</p>`]]});

A({id:'t31-12',set:'t31',no:'12',lv:2,tags:['세 점이 한 직선 위'],key:'4',
q:R`<p>삼각형 OAB에서 \(\vec{OA}=\vec a,\ \vec{OB}=\vec b\)라고 하자. \(\vec{OC}=k\vec a-3\vec b\)를 만족시키는 점 C가 직선 AB 위에 있을 때, 실수 \(k\)의 값을 구하시오.</p>`,ans:'4',
concept:[[R`직선 AB 위의 점`,R`\(\vec{OC}=s\vec{OA}+t\vec{OB}\)이고 \(s+t=1\)`,'p.128']],
steps:[[R`계수의 합 = 1`,R`<p>C가 직선 AB 위 → \(\vec{OC}=(1-t)\vec a+t\vec b\) 꼴 → 계수의 합이 1.</p><p>\(k+(-3)=1\) → \(k=4\).</p><span class="why">\(\vec{AC}=t\vec{AB}\)에서 \(\vec{OC}-\vec a=t(\vec b-\vec a)\)를 정리하면 나와.</span>`]]});

A({id:'t31-13',set:'t31',no:'13',lv:2,tags:['내분점','벡터의 분해'],key:R`\(\frac13\vec a+\frac13\vec b\)`,
q:R`<p>삼각형 ABC에서 두 변 AB, BC를 1 : 2로 내분하는 점을 각각 P, Q라고 하자. \(\vec{AB}=\vec a,\ \vec{AC}=\vec b\)라고 할 때, 벡터 \(\vec{PQ}\)를 \(\vec a,\vec b\)로 나타내시오.</p>`,ans:R`\(\frac13\vec a+\frac13\vec b\)`,
steps:[[R`쪼개기`,R`\[\vec{PQ}=\vec{PB}+\vec{BQ}=\frac23\vec{AB}+\frac13\vec{BC}=\frac23\vec a+\frac13(\vec b-\vec a)=\frac13\vec a+\frac13\vec b\]`]]});

A({id:'t31-14',set:'t31',no:'14',lv:2,tags:['사면체','중점'],key:R`\(-\frac12\vec a+\frac12\vec b+\frac12\vec c\)`,
q:R`<p>정사면체 OABC에서 두 모서리 OA, BC의 중점을 각각 M, N이라고 하자. \(\vec{OA}=\vec a,\ \vec{OB}=\vec b,\ \vec{OC}=\vec c\)라고 할 때, 벡터 \(\vec{MN}\)을 \(\vec a,\vec b,\vec c\)로 나타내시오.</p>`,ans:R`\(-\frac12\vec a+\frac12\vec b+\frac12\vec c\)`,
steps:[[R`끝 − 시작`,R`<p>\(\vec{OM}=\frac12\vec a\), \(\vec{ON}=\frac12(\vec b+\vec c)\).</p>\[\vec{MN}=\vec{ON}-\vec{OM}=-\frac12\vec a+\frac12\vec b+\frac12\vec c\]`]]});

A({id:'t31-15',set:'t31',no:'15',lv:2,tags:['힘의 평형','평행사변형'],key:R`\(2\sqrt3\)`,
q:R`<p>O 지점에 놓인 물체를 잡아당기는 세 힘 \(\vec{OA},\vec{OB},\vec{OC}\)가 작용하고 있다. \(|\vec{OA}|=2,\ |\vec{OB}|=4,\ \angle AOB=120^\circ\)이고, 이 물체가 움직이지 않는다고 할 때, 벡터 \(\vec{OC}\)의 크기를 구하시오.</p>`,ans:R`\(2\sqrt3\)`,
concept:[[R`힘의 평형`,R`움직이지 않음 ⇔ \(\vec{OA}+\vec{OB}+\vec{OC}=\vec0\)`,'p.129']],
steps:[[R`식 세우기`,R`<p>\(\vec{OC}=-(\vec{OA}+\vec{OB})\) → \(|\vec{OC}|=|\vec{OA}+\vec{OB}|\).</p>`],[R`평행사변형 대각선`,R`<p>평행사변형 OADB에서 \(\vec{OD}=\vec{OA}+\vec{OB}\). \(\angle OBD=180^\circ-120^\circ=60^\circ\), \(\overline{BD}=2,\ \overline{OB}=4\):</p>\[\overline{OD}^2=16+4-2\cdot4\cdot2\cos60^\circ=12\Rightarrow|\vec{OC}|=2\sqrt3\]<span class="why">내적으로: \(|\vec{OA}+\vec{OB}|^2=4+16+2\cdot2\cdot4\cos120^\circ=12\).</span>`]]});

/* ===== Ⅲ-2 벡터의 성분과 내적 p.152~153 ===== */
A({id:'t32-01',set:'t32',no:'01',lv:1,tags:['위치벡터','내분점'],key:R`\(\frac35\vec a+\frac25\vec b\)`,
q:R`<p>두 점 A, B의 위치벡터를 각각 \(\vec a,\vec b\)라 할 때, 선분 AB를 2 : 3으로 내분하는 점의 위치벡터를 \(\vec a,\vec b\)로 나타내시오.</p>`,ans:R`\(\frac35\vec a+\frac25\vec b\)`,
steps:[[R`공식`,R`\[\frac{2\vec b+3\vec a}{5}=\frac35\vec a+\frac25\vec b\]<span class="why">2 : 3이면 B에 2, A에 3. (먼 쪽 끝에 큰 수가 붙어)</span>`]]});

A({id:'t32-02',set:'t32',no:'02',lv:1,tags:['성분','크기'],key:R`\(2\sqrt{10}\), 6`,
q:R`<p>다음 두 점 A, B에 대하여 벡터 \(\vec{AB}\)를 성분으로 나타내고, 그 크기를 구하시오. ⑴ A(−1, 4), B(5, 2) ⑵ A(2, −1, 5), B(−2, 3, 3)</p>`,ans:R`⑴ (6, −2), \(2\sqrt{10}\) ⑵ (−4, 4, −2), 6`,
steps:[[R`⑴`,R`<p>\(\vec{AB}=B-A=(6,-2)\), 크기 \(\sqrt{36+4}=2\sqrt{10}\).</p>`],[R`⑵`,R`<p>\(\vec{AB}=(-4,4,-2)\), 크기 \(\sqrt{16+16+4}=6\).</p>`]]});

A({id:'t32-03',set:'t32',no:'03',lv:1,tags:['내적 (성분)'],key:'4, 8',
q:R`<p>다음 두 벡터의 내적을 구하시오. ⑴ \(\vec a=(-2,5),\ \vec b=(3,2)\) ⑵ \(\vec a=(1,-4,2),\ \vec b=(-6,-2,3)\)</p>`,ans:R`⑴ 4 ⑵ 8`,
concept:[[R`성분으로 내적`,R`같은 자리끼리 곱해서 더해`,'p.144']],
steps:[[R`⑴`,R`<p>\(-6+10=4\).</p>`],[R`⑵`,R`<p>\(-6+8+6=8\).</p>`]]});

A({id:'t32-04',set:'t32',no:'04',lv:1,tags:['두 벡터가 이루는 각'],key:R`\(45^\circ\), \(30^\circ\)`,
q:R`<p>다음 두 벡터가 이루는 각의 크기를 구하시오. ⑴ \(\vec a=(3,1),\ \vec b=(1,2)\) ⑵ \(\vec a=(1,-1,0),\ \vec b=(2,-1,1)\)</p>`,ans:R`⑴ \(45^\circ\) ⑵ \(30^\circ\)`,
concept:[[R`두 벡터가 이루는 각`,R`\(\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}\) (\(0^\circ\le\theta\le180^\circ\), 절댓값 없음!)`,'p.147']],
steps:[[R`⑴`,R`\[\cos\theta=\frac{3+2}{\sqrt{10}\sqrt5}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2}\Rightarrow45^\circ\]`],[R`⑵`,R`\[\cos\theta=\frac{2+1+0}{\sqrt2\sqrt6}=\frac{3}{2\sqrt3}=\frac{\sqrt3}{2}\Rightarrow30^\circ\]`]],
trap:R`두 <b>벡터</b>의 각은 \(0^\circ\sim180^\circ\)라 절댓값을 씌우지 않아. 두 <b>직선</b>의 각과 구별!`});

A({id:'t32-05',set:'t32',no:'05',lv:1,tags:['성분 계산'],key:'(−13, −1)',
q:R`<p>세 벡터 \(\vec a=(3,-1),\ \vec b=(1,2),\ \vec c=(-2,5)\)에 대하여 벡터 \(3(\vec a-2\vec b)+2(\vec c-2\vec a)\)를 성분으로 나타내시오.</p>`,ans:'(−13, −1)',
steps:[[R`먼저 정리`,R`<p>\(3\vec a-6\vec b+2\vec c-4\vec a=-\vec a-6\vec b+2\vec c\).</p>`],[R`대입`,R`\[(-3-6-4,\ 1-12+10)=(-13,-1)\]`]]});

A({id:'t32-06',set:'t32',no:'06',lv:1,tags:['벡터의 상등'],key:'(3, −1)',
q:R`<p>세 점 A(−4, 3), B(−2, 4), C(1, −2)에 대하여 \(\vec{AB}=\vec{CD}\)를 만족시키는 점 D의 좌표를 구하시오.</p>`,ans:'(3, −1)',
steps:[[R`풀기`,R`<p>\(\vec{AB}=(2,1)\). \(D-C=(2,1)\) → D\((3,-1)\).</p>`]]});

A({id:'t32-07',set:'t32',no:'07',lv:1,tags:['내적'],key:'0',
q:R`<p>두 벡터 \(\vec a=(1,2,-1),\ \vec b=(1,-1,-2)\)에 대하여 \((\vec a+\vec b)\cdot(\vec a-\vec b)\)를 구하시오.</p>`,ans:'0',
steps:[[R`합차공식`,R`<p>\((\vec a+\vec b)\cdot(\vec a-\vec b)=|\vec a|^2-|\vec b|^2=6-6=0\).</p>`]]});

A({id:'t32-08',set:'t32',no:'08',lv:1,tags:['두 벡터가 이루는 각'],key:R`\(60^\circ\)`,
q:R`<p>두 벡터 \(\vec a=(1,0,1),\ \vec b=(0,-1,-1)\)에 대하여 두 벡터 \(\vec a-2\vec b,\ -2\vec a-3\vec b\)가 이루는 각의 크기를 구하시오.</p>`,ans:R`\(60^\circ\)`,
steps:[[R`성분`,R`<p>\(\vec a-2\vec b=(1,2,3)\), \(-2\vec a-3\vec b=(-2,3,1)\).</p>`],[R`각`,R`\[\cos\theta=\frac{-2+6+3}{\sqrt{14}\sqrt{14}}=\frac12\Rightarrow60^\circ\]`]]});

A({id:'t32-09',set:'t32',no:'09',lv:2,tags:['내분점','위치벡터'],key:R`\(-\frac34\vec a+\frac12\vec b\)`,
q:R`<p>삼각형 AOB에서 \(\vec{OA}=\vec a,\ \vec{OB}=\vec b\)라고 하자. 선분 AB를 2 : 1로 내분하는 점을 P, 선분 OP를 3 : 1로 내분하는 점을 Q라고 할 때, 벡터 \(\vec{AQ}\)를 \(\vec a,\vec b\)로 나타내시오.</p>`,ans:R`\(-\frac34\vec a+\frac12\vec b\)`,
steps:[[R`P, Q`,R`<p>\(\vec{OP}=\frac{\vec a+2\vec b}{3}\), \(\vec{OQ}=\frac34\vec{OP}=\frac{\vec a+2\vec b}{4}\).</p>`],[R`AQ`,R`\[\vec{AQ}=\vec{OQ}-\vec a=-\frac34\vec a+\frac12\vec b\]`]]});

A({id:'t32-10',set:'t32',no:'10',lv:1,tags:['수직','내적'],key:'−5',
q:R`<p>두 벡터 \(\vec a=(-2,0),\ \vec b=(2,3)\)에 대하여 두 벡터 \(2\vec a+\vec b,\ k\vec a+4\vec b\)가 서로 수직일 때, 실수 \(k\)의 값을 구하시오.</p>`,ans:'−5',
steps:[[R`성분`,R`<p>\(2\vec a+\vec b=(-2,3)\), \(k\vec a+4\vec b=(8-2k,12)\).</p>`],[R`내적 = 0`,R`<p>\(-2(8-2k)+36=4k+20=0\) → \(k=-5\).</p>`]]});

A({id:'t32-11',set:'t32',no:'11',lv:2,tags:['크기의 제곱','내적'],key:R`\(60^\circ\)`,
q:R`<p>두 벡터 \(\vec a,\vec b\)에 대하여 \(|\vec a|=2,\ |\vec b|=3,\ |3\vec a-\vec b|=3\sqrt3\)이 성립할 때, 두 벡터 \(\vec a,\vec b\)가 이루는 각의 크기를 구하시오.</p>`,ans:R`\(60^\circ\)`,
concept:[[R`크기는 제곱해서 전개`,R`\(|3\vec a-\vec b|^2=9|\vec a|^2-6\vec a\cdot\vec b+|\vec b|^2\)`,'p.145']],
steps:[[R`제곱 전개`,R`\[27=36-6\vec a\cdot\vec b+9\Rightarrow\vec a\cdot\vec b=3\]`],[R`각`,R`\[\cos\theta=\frac{3}{2\cdot3}=\frac12\Rightarrow60^\circ\]`]]});

A({id:'t32-12',set:'t32',no:'12',lv:2,tags:['수직','증명'],key:'풀이 참조',
q:R`<p>사면체 OABC에서 \(\vec{OA}\perp\vec{BC},\ \vec{OB}\perp\vec{CA}\)이면 \(\vec{OC}\perp\vec{AB}\)임을 보이시오.</p>`,ans:'풀이 참조 (증명)',
steps:[[R`위치벡터로`,R`<p>\(\vec{OA}=\vec a,\ \vec{OB}=\vec b,\ \vec{OC}=\vec c\).</p>`],[R`조건 두 개`,R`<p>\(\vec a\cdot(\vec c-\vec b)=0\) → \(\vec a\cdot\vec c=\vec a\cdot\vec b\) ……①</p><p>\(\vec b\cdot(\vec a-\vec c)=0\) → \(\vec a\cdot\vec b=\vec b\cdot\vec c\) ……②</p>`],[R`결론`,R`<p>\(\vec{OC}\cdot\vec{AB}=\vec c\cdot(\vec b-\vec a)=\vec b\cdot\vec c-\vec a\cdot\vec c\). ①, ②에서 둘 다 \(\vec a\cdot\vec b\)와 같으니 0 → \(\vec{OC}\perp\vec{AB}\).</p>`]]});

A({id:'t32-13',set:'t32',no:'13',lv:2,tags:['크기의 최솟값','완전제곱'],key:R`\(\frac{\sqrt{17}}{3}\)`,
q:R`<p>두 벡터 \(\vec a=(1,1,0),\ \vec b=(2,-1,2)\)와 실수 \(k\)에 대하여 \(|\vec a+k\vec b|\)의 최솟값을 구하시오.</p>`,ans:R`\(\frac{\sqrt{17}}{3}\)`,
steps:[[R`성분`,R`<p>\(\vec a+k\vec b=(1+2k,\ 1-k,\ 2k)\).</p>`],[R`제곱`,R`\[|\vec a+k\vec b|^2=(1+2k)^2+(1-k)^2+4k^2=9k^2+2k+2=9\left(k+\tfrac19\right)^2+\tfrac{17}{9}\]`],[R`최솟값`,R`<p>\(k=-\frac19\)일 때 \(\sqrt{\frac{17}{9}}=\frac{\sqrt{17}}{3}\).</p>`]]});

A({id:'t32-14',set:'t32',no:'14',lv:2,tags:['정육각형','크기'],key:R`\(2\sqrt{13}\)`,
q:R`<p>한 변의 길이가 2인 정육각형 ABCDEF에서 \(|\vec{AC}+\vec{AD}|\)의 값을 구하시오.</p>`,ans:R`\(2\sqrt{13}\)`,
fig:{flat:true,box:[-2.6,2.6,-2.1,2.1],p:HEX(2),lp:{A:'w',D:'e',B:'s',C:'s'},seg:[...HSEG,['A','C','k'],['A','D','k']]},
cap:'∠CAD = 30°',
steps:[[R`길이와 각`,R`<p>\(|\vec{AC}|=2\sqrt3\), \(|\vec{AD}|=4\) (지름), \(\angle CAD=30^\circ\) (∠ACD = 90°인 직각삼각형).</p>`],[R`제곱`,R`\[|\vec{AC}+\vec{AD}|^2=12+2\cdot2\sqrt3\cdot4\cos30^\circ+16=12+24+16=52\]<p>\(\sqrt{52}=2\sqrt{13}\).</p>`]]});

A({id:'t32-15',set:'t32',no:'15',lv:2,tags:['정사면체','내적'],key:R`\(\frac58\)`,
q:R`<p>한 모서리의 길이가 1인 정사면체 OABC에서 두 모서리 AB, BC의 중점을 각각 M, N이라고 할 때, \(\vec{OM}\cdot\vec{ON}\)을 구하시오.</p>`,ans:R`\(\frac58\)`,
steps:[[R`중점`,R`<p>\(\vec{OM}=\frac12(\vec a+\vec b)\), \(\vec{ON}=\frac12(\vec b+\vec c)\).</p>`],[R`전개`,R`\[\vec{OM}\cdot\vec{ON}=\frac14(\vec a\cdot\vec b+\vec a\cdot\vec c+|\vec b|^2+\vec b\cdot\vec c)\]<p>정사면체: 두 모서리 사이 각 \(60^\circ\) → 서로 다른 두 벡터의 내적 \(=1\cdot1\cdot\frac12\).</p>\[=\frac14\left(\frac12+\frac12+1+\frac12\right)=\frac58\]`]]});

/* ===== Ⅲ-3 도형의 방정식 p.172~173 ===== */
A({id:'t33-01',set:'t33',no:'01',lv:1,tags:['직선의 방정식'],key:'방향벡터 꼴',
q:R`<p>다음 직선의 방정식을 구하시오.<br>⑴ 점 (−1, 2)를 지나고 방향벡터가 \(\vec u=(2,3)\)인 직선<br>⑵ 두 점 A(2, 1, 5), B(0, 2, 1)을 지나는 직선</p>`,
ans:R`⑴ \(\frac{x+1}{2}=\frac{y-2}{3}\) ⑵ \(\frac{x-2}{-2}=y-1=\frac{z-5}{-4}\)`,
concept:[[R`직선의 방정식`,R`점 \((x_1,y_1,z_1)\), 방향벡터 \((u_1,u_2,u_3)\): \(\frac{x-x_1}{u_1}=\frac{y-y_1}{u_2}=\frac{z-z_1}{u_3}\)`,'p.156']],
steps:[[R`⑴`,R`<p>\(\frac{x+1}{2}=\frac{y-2}{3}\).</p>`],[R`⑵`,R`<p>방향벡터 \(\vec{AB}=(-2,1,-4)\), 점 A를 지나니</p>\[\frac{x-2}{-2}=\frac{y-1}{1}=\frac{z-5}{-4}\]<span class="why">분모가 1이면 생략해서 \(y-1\)로 써. 방향벡터를 (2, −1, 4)로 써도 같은 직선이야.</span>`]]});

A({id:'t33-02',set:'t33',no:'02',lv:1,tags:['두 직선이 이루는 각'],key:R`\(45^\circ\), \(60^\circ\)`,
q:R`<p>다음 두 직선이 이루는 각의 크기를 구하시오.<br>⑴ \(\frac{x-1}{-2}=\frac{y+2}{3},\ \frac{x+3}{5}=1-y\)<br>⑵ \(\frac{x+2}{-1}=\frac{y+1}{3}=\frac{z}{-2},\ \frac{x-1}{-3}=\frac{y-2}{2}=z+4\)</p>`,ans:R`⑴ \(45^\circ\) ⑵ \(60^\circ\)`,
concept:[[R`두 직선이 이루는 각`,R`\(\cos\theta=\dfrac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}\)`,'p.158']],
steps:[[R`⑴`,R`<p>\(1-y=\frac{y-1}{-1}\) → \(\vec v=(5,-1)\), \(\vec u=(-2,3)\).</p>\[\cos\theta=\frac{|-10-3|}{\sqrt{13}\sqrt{26}}=\frac{13}{13\sqrt2}=\frac{\sqrt2}{2}\Rightarrow45^\circ\]`],[R`⑵`,R`<p>\(\vec u=(-1,3,-2)\), \(\vec v=(-3,2,1)\).</p>\[\cos\theta=\frac{|3+6-2|}{\sqrt{14}\sqrt{14}}=\frac12\Rightarrow60^\circ\]`]],
trap:R`\(1-y\), \(z+4\)처럼 분모가 안 보이면 방향 성분이 −1, 1이야.`});

A({id:'t33-03',set:'t33',no:'03',lv:1,tags:['평면의 방정식','법선벡터'],key:R`\(3x-y+2z-9=0\), \(y+3=0\)`,
q:R`<p>다음 평면의 방정식을 구하시오.<br>⑴ 점 (1, 2, 4)를 지나고 법선벡터가 \(\vec n=(3,-1,2)\)인 평면<br>⑵ 점 (4, −3, 1)을 지나고 \(y\)축에 수직인 평면</p>`,ans:R`⑴ \(3x-y+2z-9=0\) ⑵ \(y+3=0\)`,
concept:[[R`평면의 방정식`,R`\(a(x-x_1)+b(y-y_1)+c(z-z_1)=0\)`,'p.160']],
steps:[[R`⑴`,R`<p>\(3(x-1)-(y-2)+2(z-4)=0\) → \(3x-y+2z-9=0\).</p>`],[R`⑵`,R`<p>\(y\)축에 수직 → 법선벡터 (0, 1, 0): \(y-(-3)=0\) → \(y+3=0\).</p>`]]});

A({id:'t33-04',set:'t33',no:'04',lv:1,tags:['점과 평면 사이 거리'],key:R`\(\frac{\sqrt{14}}{2}\), \(\frac13\)`,
q:R`<p>다음 점과 평면 사이의 거리를 구하시오. ⑴ (1, 3, 2), \(3x-2y-z-2=0\) ⑵ 원점, \(2x-y-2z+1=0\)</p>`,ans:R`⑴ \(\frac{\sqrt{14}}{2}\) ⑵ \(\frac13\)`,
concept:[[R`점과 평면 사이 거리`,R`\(\dfrac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}\)`,'p.165']],
steps:[[R`⑴`,R`\[\frac{|3-6-2-2|}{\sqrt{9+4+1}}=\frac{7}{\sqrt{14}}=\frac{\sqrt{14}}{2}\]`],[R`⑵`,R`\[\frac{|1|}{\sqrt{4+1+4}}=\frac13\]`]]});

A({id:'t33-05',set:'t33',no:'05',lv:1,tags:['평행한 직선'],key:'−1',
q:R`<p>점 (1, −3)을 지나고 직선 \(x+3=\frac{2-y}{4}\)에 평행한 직선이 점 (\(k\), 5)를 지날 때, 실수 \(k\)의 값을 구하시오.</p>`,ans:'−1',
steps:[[R`방향벡터`,R`<p>\(\frac{2-y}{4}=\frac{y-2}{-4}\) → 방향벡터 (1, −4).</p>`],[R`직선과 대입`,R`<p>\(\frac{x-1}{1}=\frac{y+3}{-4}\). \(y=5\): \(x-1=\frac{8}{-4}=-2\) → \(k=-1\).</p>`]]});

A({id:'t33-06',set:'t33',no:'06',lv:1,tags:['직선과 좌표평면의 교점'],key:'(−1, 3, 0)',
q:R`<p>두 점 A(2, −3, 6), B(−3, 7, −4)를 지나는 직선이 \(xy\)평면과 만나는 점의 좌표를 구하시오.</p>`,ans:'(−1, 3, 0)',
steps:[[R`매개변수`,R`<p>\(\vec{AB}=(-5,10,-10)\): 직선 위의 점 \((2-5t,\ -3+10t,\ 6-10t)\).</p>`],[R`z = 0`,R`<p>\(6-10t=0\) → \(t=\frac35\) → \((2-3,\ -3+6,\ 0)=(-1,3,0)\).</p>`]]});

A({id:'t33-07',set:'t33',no:'07',lv:1,tags:['평행한 직선'],key:'−12',
q:R`<p>좌표평면에서 두 직선 \(\frac{x+2}{a}=\frac{y-1}{a-6},\ \frac{x-3}{2}=\frac{y+5}{3}\)이 서로 평행할 때, 실수 \(a\)의 값을 구하시오. (단, \(a(a-6)\ne0\))</p>`,ans:'−12',
steps:[[R`방향벡터 평행`,R`<p>\((a,\ a-6)\parallel(2,3)\) → \(3a=2(a-6)\) → \(a=-12\).</p>`]]});

A({id:'t33-08',set:'t33',no:'08',lv:2,tags:['두 직선이 이루는 각'],key:'2',
q:R`<p>\(a>\frac12\)인 실수 \(a\)에 대하여 두 직선 \(x+3=\frac ya=z-1,\ \frac{x-4}{a}=y+1=2-z\)가 이루는 각의 크기가 \(60^\circ\)일 때, \(a\)의 값을 구하시오.</p>`,ans:'2',
steps:[[R`방향벡터`,R`<p>\(\vec u=(1,a,1)\), \(2-z=\frac{z-2}{-1}\) → \(\vec v=(a,1,-1)\).</p>`],[R`식`,R`\[\frac12=\frac{|a+a-1|}{\sqrt{a^2+2}\sqrt{a^2+2}}=\frac{2a-1}{a^2+2}\quad(a>\tfrac12)\]<p>\(a^2+2=4a-2\) → \((a-2)^2=0\) → \(a=2\).</p>`]]});

A({id:'t33-09',set:'t33',no:'09',lv:2,tags:['평면에 내린 수선의 발'],key:'(3, 0, 1)',
q:R`<p>점 (2, 3, −1)에서 평면 \(x-3y+2z-5=0\)에 내린 수선의 발의 좌표를 구하시오.</p>`,ans:'(3, 0, 1)',
steps:[[R`수선 = 법선 방향`,R`<p>수선의 발 H \(=(2+t,\ 3-3t,\ -1+2t)\) (법선벡터 (1, −3, 2) 방향).</p>`],[R`평면에 대입`,R`<p>\((2+t)-3(3-3t)+2(-1+2t)-5=14t-14=0\) → \(t=1\) → H(3, 0, 1).</p>`]]});

A({id:'t33-10',set:'t33',no:'10',lv:2,tags:['직선과 평면이 이루는 각'],key:'2',
q:R`<p>직선 \(\frac{x+3}{2}=4-y=z+1\)과 평면 \(x+y+az+3=0\)이 이루는 각의 크기가 \(30^\circ\)일 때, 상수 \(a\)의 값을 구하시오.</p>`,ans:'2',
concept:[[R`직선과 평면이 이루는 각`,R`방향벡터 \(\vec u\)와 법선벡터 \(\vec n\)이 이루는 각이 \(90^\circ-\theta\) → \(\sin\theta=\dfrac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}\)`,'p.164']],
steps:[[R`벡터`,R`<p>\(\vec u=(2,-1,1)\), \(\vec n=(1,1,a)\).</p>`],[R`sin으로`,R`\[\sin30^\circ=\frac{|2-1+a|}{\sqrt6\sqrt{a^2+2}}=\frac12\Rightarrow4(a+1)^2=6(a^2+2)\]<p>\(2a^2-8a+8=0\) → \(a=2\).</p>`]],
trap:R`직선과 <b>평면</b>의 각은 법선과의 각의 여각 → <b>sin</b>을 써.`});

A({id:'t33-11',set:'t33',no:'11',lv:2,tags:['구의 벡터방정식','직선과 구'],key:'12',
q:R`<p>두 점 A(5, −2, 3), B(−5, 2, −3)에 대하여 \(\vec{AP}\cdot\vec{BP}=0\)을 만족시키는 점 P가 나타내는 도형과 직선 \(x=\frac{y-1}{-2}=\frac{z-1}{2}\)이 만나는 두 점을 C, D라고 할 때, 선분 CD의 길이를 구하시오.</p>`,ans:'12',
steps:[[R`도형`,R`<p>AP ⊥ BP → AB를 지름으로 하는 구. 중심 = 원점, 반지름 \(=\sqrt{25+4+9}=\sqrt{38}\).</p>`],[R`교점`,R`<p>직선 위의 점 \((t,\ 1-2t,\ 1+2t)\) 대입: \(t^2+(1-2t)^2+(1+2t)^2=9t^2+2=38\) → \(t=\pm2\).</p><p>C(2, −3, 5), D(−2, 5, −3).</p>`],[R`거리`,R`\[\sqrt{16+64+64}=12\]`]]});

A({id:'t33-12',set:'t33',no:'12',lv:1,tags:['구와 평면','단면'],key:R`\(9\pi\)`,
q:R`<p>점 A(2, −4, 1)에 대하여 \(|\vec{AP}|=5\)를 만족시키는 점 P가 나타내는 도형과 평면 \(2x-y-2z+6=0\)이 만나서 생기는 원의 넓이를 구하시오.</p>`,ans:R`\(9\pi\)`,
steps:[[R`중심에서 평면까지`,R`<p>구: 중심 A, 반지름 5. \(d=\frac{|4+4-2+6|}{3}=4\).</p>`],[R`단면 반지름`,R`<p>\(\sqrt{25-16}=3\) → 넓이 \(9\pi\).</p>`]]});

A({id:'t33-13',set:'t33',no:'13',lv:2,tags:['직선에 내린 수선의 발'],key:'(1, −2, 2)',
q:R`<p>점 A(1, −1, 5)에서 직선 \(x-2=\frac{y-1}{3}=1-z\)에 내린 수선의 발의 좌표를 구하시오.</p>`,ans:'(1, −2, 2)',
steps:[[R`직선 위의 점`,R`<p>\(=t\)로 두면 H\((t+2,\ 3t+1,\ 1-t)\), 방향벡터 \(\vec u=(1,3,-1)\).</p>`],[R`AH ⊥ u`,R`<p>\(\vec{AH}=(t+1,\ 3t+2,\ -t-4)\). \(\vec{AH}\cdot\vec u=t+1+9t+6+t+4=11t+11=0\) → \(t=-1\).</p><p>H(1, −2, 2).</p>`]]});

A({id:'t33-14',set:'t33',no:'14',lv:2,tags:['구와 평면','최대·최소'],key:'13',
q:R`<p>점 A(1, 0, −2)에 대하여 \(|\vec{AP}|=1\)을 만족시키는 점 P와 평면 \(x-2y+3z-9=0\) 사이의 거리의 최댓값과 최솟값의 곱을 구하시오.</p>`,ans:'13',
steps:[[R`중심에서 평면까지`,R`<p>P는 중심 A, 반지름 1인 구 위. \(d=\frac{|1-0-6-9|}{\sqrt{14}}=\sqrt{14}\).</p>`],[R`최대·최소`,R`<p>\((\sqrt{14}+1)(\sqrt{14}-1)=13\).</p>`]]});

A({id:'t33-15',set:'t33',no:'15',lv:3,tags:['반사','법선벡터','평면의 방정식'],key:R`\(\frac13\), \(x+2y+z-9=0\)`,
q:R`<p>평면으로 이루어진 거울이 있다. 점 A(1, 3, −1)을 지나 이 거울에 입사되는 빛이 거울 위의 점 B(2, 4, −1)에서 반사되어 점 C(2, 1, −4)를 지날 때, 다음 물음에 답하시오.<br>⑴ \(|\vec{BA}|=|k\vec{BC}|\)인 양수 \(k\)의 값을 구하시오.<br>⑵ ⑴에서 구한 \(k\)에 대하여 두 벡터 \(\vec{BA},\ k\vec{BC}\)를 이용하여 거울을 나타내는 평면의 방정식을 구하시오.</p>`,ans:R`⑴ \(\frac13\) ⑵ \(x+2y+z-9=0\)`,
concept:[[R`반사의 법칙`,R`입사각 = 반사각 → 같은 길이의 \(\vec{BA}\)와 \(\vec{BC'}\)의 합은 법선 방향 (마름모의 대각선)`,'']],
steps:[[R`⑴`,R`<p>\(\vec{BA}=(-1,-1,0)\), \(|\vec{BA}|=\sqrt2\). \(\vec{BC}=(0,-3,-3)\), \(|\vec{BC}|=3\sqrt2\) → \(k=\frac13\).</p>`],[R`⑵ 법선벡터`,R`<p>\(\vec{BA}\)와 \(\frac13\vec{BC}\)는 길이가 같고 거울 법선과 같은 각을 이뤄 → 합이 법선 방향:</p>\[\vec{BA}+\tfrac13\vec{BC}=(-1,-1,0)+(0,-1,-1)=(-1,-2,-1)\]`],[R`⑵ 평면`,R`<p>법선 (1, 2, 1), 점 B를 지남: \((x-2)+2(y-4)+(z+1)=0\) → \(x+2y+z-9=0\).</p>`]]});

/* ===== Ⅲ 대단원 평가하기 p.178~179 ===== */
A({id:'t3d-01',set:'t3d',no:'01',lv:1,tags:['서로 같은 벡터','정팔면체'],key:'④',
q:R`<p>정팔면체 ABCDEF(A 위, F 아래, 가운데 B, C, D, E)에서 다음 중 벡터 \(\vec{AC}\)와 크기가 같고 방향이 반대인 것은?</p>`,ch:[R`\(\vec{AB}\)`,R`\(\vec{DE}\)`,R`\(\vec{EA}\)`,R`\(\vec{FE}\)`,R`\(\vec{FD}\)`],ans:R`④ \(\vec{FE}\)`,
fig:{p:{A:[0,0,1.6],F:[0,0,-1.6],B:[0,-1.6,0],D:[0,1.6,0],C:[1.6,0,0],E:[-1.6,0,0]},seg:[...OSEG,['A','C','k'],['F','E','c']]},
cap:'ACFE는 정사각형 → AC와 FE는 평행, 반대 방향',
steps:[[R`정사각형 찾기`,R`<p>A, C, F, E는 한 평면 위의 정사각형 (A–C–F–E 순서). 마주 보는 변 AC와 EF는 평행하고 길이가 같아.</p>`],[R`방향`,R`<p>\(\vec{AC}\)는 위(A)에서 아래(C)로 내려가고, \(\vec{FE}\)는 아래(F)에서 위(E)로 올라가 → 반대 방향. 답 ④.</p><span class="why">\(\vec{EF}=\vec{AC}\)(같은 방향), 그래서 \(\vec{FE}=-\vec{AC}\).</span>`]]});

A({id:'t3d-02',set:'t3d',no:'02',lv:1,tags:['벡터의 덧셈·뺄셈'],key:'⑤',
q:R`<p>서로 다른 세 점 A, B, C에 대하여 다음 중 옳지 <u>않은</u> 것은?</p>`,ch:[R`\(\vec{AB}+\vec{BC}=\vec{AC}\)`,R`\(\vec{AB}+\vec{BA}=\vec0\)`,R`\(\vec{CB}+\vec{AC}=\vec{AB}\)`,R`\(\vec{AC}-\vec{AB}=\vec{BC}\)`,R`\(\vec{BC}-\vec{CA}=\vec{AB}\)`],ans:'⑤',
steps:[[R`하나씩`,R`<p>① 꼬리 물기 ✓ ② 왕복 ✓ ③ \(\vec{AC}+\vec{CB}=\vec{AB}\) ✓ ④ 끝 − 시작 (시점 A): \(\vec{BC}\) ✓</p><p>⑤ \(\vec{BC}-\vec{CA}=\vec{BC}+\vec{AC}\) → 꼬리 물기가 안 돼. 맞는 식은 \(\vec{BC}-\vec{BA}=\vec{AC}\). → 옳지 않음.</p>`]]});

A({id:'t3d-03',set:'t3d',no:'03',lv:1,tags:['내적 (성분)'],key:'3',
q:R`<p>두 벡터 \(\vec a=(1,k,2),\ \vec b=(2-k,3,1)\)에 대하여 \(\vec a\cdot\vec b=10\)일 때, 실수 \(k\)의 값을 구하시오.</p>`,ans:'3',
steps:[[R`계산`,R`<p>\((2-k)+3k+2=2k+4=10\) → \(k=3\).</p>`]]});

A({id:'t3d-04',set:'t3d',no:'04',lv:1,tags:['벡터의 평행'],key:'①',
q:R`<p>두 벡터 \(\vec a=(x+6,\ 6,\ 2y-5),\ \vec b=(2,4,-2)\)가 서로 평행할 때, 실수 \(x, y\)에 대하여 \(x+y\)의 값은?</p>`,ch:['−2','−1','0','1','2'],ans:'① −2',
steps:[[R`실수배`,R`<p>\(\vec a=t\vec b\): \(y\)성분 \(6=4t\) → \(t=\frac32\).</p><p>\(x+6=3\) → \(x=-3\), \(2y-5=-3\) → \(y=1\). \(x+y=-2\).</p>`]]});

A({id:'t3d-05',set:'t3d',no:'05',lv:1,tags:['내분점','벡터의 분해'],key:'③',
q:R`<p>직사각형 OABC(O 왼쪽 아래, A 오른쪽 아래, B 오른쪽 위, C 왼쪽 위)에서 선분 CB를 3 : 2로 내분하는 점을 P라고 할 때, \(\vec{OP}=m\vec{OA}+n\vec{OC}\)를 만족시키는 실수 \(m, n\)에 대하여 \(m+n\)의 값은?</p>`,ch:[R`\(\frac65\)`,R`\(\frac75\)`,R`\(\frac85\)`,R`\(\frac95\)`,'2'],ans:R`③ \(\frac85\)`,
fig:{flat:true,box:[-.6,5.6,-.6,3.6],p:{O:[0,0,0],A:[5,0,0],B:[5,3,0],C:[0,3,0],P:[3,3,0]},lp:{O:'sw',A:'se',B:'ne',C:'nw',P:'n'},seg:[['O','A','e'],['A','B','e'],['B','C','e'],['C','O','e'],['O','P','k']]},
steps:[[R`쪼개기`,R`<p>\(\vec{OP}=\vec{OC}+\vec{CP}=\vec{OC}+\frac35\vec{CB}=\vec{OC}+\frac35\vec{OA}\).</p><p>\(m=\frac35,\ n=1\) → \(m+n=\frac85\).</p>`]]});

A({id:'t3d-06',set:'t3d',no:'06',lv:2,tags:['정육각형','벡터의 분해'],key:R`\(-3\vec a+2\vec b\)`,
q:R`<p>정육각형 ABCDEF(A 맨 위, 시계 반대 방향으로 B, C, D, E, F)에서 \(\vec{AB}=\vec a,\ \vec{AC}=\vec b\)라 할 때, 벡터 \(\vec{AE}\)를 두 벡터 \(\vec a,\vec b\)로 나타내시오.</p>`,ans:R`\(-3\vec a+2\vec b\)`,
fig:{flat:true,box:[-1.4,1.4,-1.3,1.3],p:{A:[0,1,0],B:[-.866,.5,0],C:[-.866,-.5,0],D:[0,-1,0],E:[.866,-.5,0],F:[.866,.5,0],O:[0,0,0]},lp:{A:'n',B:'w',C:'w',D:'s',E:'e',F:'e',O:'e'},seg:[['A','B','c'],['B','C','e'],['C','D','e'],['D','E','e'],['E','F','e'],['F','A','e'],['A','C','c'],['A','E','k'],['A','O','a']]},
steps:[[R`\(\vec{AF}\)를 먼저`,R`<p>중심 O. \(\vec{AO}=\vec{AB}+\vec{AF}\) (마름모), \(\vec{BC}=\vec{AO}\).</p><p>\(\vec b=\vec{AC}=\vec{AB}+\vec{BC}=\vec a+(\vec a+\vec{AF})\) → \(\vec{AF}=\vec b-2\vec a\).</p>`],[R`\(\vec{AE}\)`,R`<p>\(\vec{FE}=\vec{AO}=\vec a+\vec{AF}\). 그래서</p>\[\vec{AE}=\vec{AF}+\vec{FE}=\vec a+2\vec{AF}=\vec a+2\vec b-4\vec a=-3\vec a+2\vec b\]`]]});

A({id:'t3d-07',set:'t3d',no:'07',lv:2,tags:['수직','내적','각'],key:R`\(60^\circ\)`,
q:R`<p>두 벡터 \(\vec a,\vec b\)에 대하여 \(|\vec a|=2|\vec b|\)이고, 두 벡터 \(\vec a+\vec b\)와 \(2\vec a-5\vec b\)가 서로 수직일 때, 두 벡터 \(\vec a,\vec b\)가 이루는 각의 크기를 구하시오. (단, \(\vec a\ne\vec0\))</p>`,ans:R`\(60^\circ\)`,
steps:[[R`내적 = 0`,R`\[2|\vec a|^2-3\vec a\cdot\vec b-5|\vec b|^2=8|\vec b|^2-3\vec a\cdot\vec b-5|\vec b|^2=0\Rightarrow\vec a\cdot\vec b=|\vec b|^2\]`],[R`각`,R`\[\cos\theta=\frac{|\vec b|^2}{2|\vec b|\cdot|\vec b|}=\frac12\Rightarrow60^\circ\]`]]});

A({id:'t3d-08',set:'t3d',no:'08',lv:2,tags:['직선의 방정식','좌표평면과의 교점'],key:'7',
q:R`<p>점 (−4, 1, 3)을 지나고 직선 \(\frac{x+1}{-2}=\frac y6=\frac{z-2}{3}\)에 평행한 직선이 \(xy\)평면, \(yz\)평면과 만나는 점을 각각 A, B라고 할 때, 선분 AB의 길이를 구하시오.</p>`,ans:'7',
steps:[[R`직선`,R`<p>\((-4-2t,\ 1+6t,\ 3+3t)\).</p>`],[R`A, B`,R`<p>\(z=0\): \(t=-1\) → A(−2, −5, 0). \(x=0\): \(t=-2\) → B(0, −11, −3).</p>`],[R`거리`,R`\[\sqrt{4+36+9}=7\]`]]});

A({id:'t3d-09',set:'t3d',no:'09',lv:2,tags:['수선의 발','평면의 방정식'],key:'15',
q:R`<p>점 (3, 2, −1)에서 평면 \(2x+ay+bz+c=0\)에 내린 수선의 발의 좌표가 (1, 3, −4)일 때, 상수 \(a, b, c\)에 대하여 \(a+b+c\)의 값을 구하시오.</p>`,ans:'15',
steps:[[R`수선 ∥ 법선`,R`<p>(3, 2, −1) − (1, 3, −4) = (2, −1, 3) ∥ (2, \(a\), \(b\)) → \(a=-1,\ b=3\).</p>`],[R`발이 평면 위`,R`<p>\(2-3-12+c=0\) → \(c=13\). \(a+b+c=15\).</p>`]]});

A({id:'t3d-10',set:'t3d',no:'10',lv:2,tags:['평면과 구의 접함'],key:R`\(x+2y-2z+9=0\), \(x+2y-2z-3=0\)`,
q:R`<p>평면 \(x+2y-2z-5=0\)에 평행하고 구 \((x-1)^2+(y+2)^2+z^2=4\)에 접하는 평면의 방정식을 모두 구하시오.</p>`,ans:R`\(x+2y-2z+9=0\), \(x+2y-2z-3=0\)`,
steps:[[R`평행한 평면`,R`<p>\(x+2y-2z+d=0\).</p>`],[R`접함: 거리 = 반지름`,R`\[\frac{|1-4-0+d|}{3}=2\Rightarrow|d-3|=6\Rightarrow d=9\text{ 또는 }-3\]`]]});

A({id:'t3d-11',set:'t3d',no:'11',lv:2,tags:['구의 벡터방정식','겉넓이'],key:'③',
q:R`<p>두 점 A(1, 2, 1), B(3, 0, 2)의 위치벡터와 점 P의 위치벡터를 각각 \(\vec a,\vec b,\vec p\)라고 하자. \(|\vec p|^2-2\vec p\cdot\vec a+|\vec a|^2=|\vec b-\vec a|^2\)을 만족시키는 점 P가 나타내는 도형의 겉넓이는?</p>`,ch:[R`\(4\pi\)`,R`\(16\pi\)`,R`\(36\pi\)`,R`\(64\pi\)`,R`\(100\pi\)`],ans:R`③ \(36\pi\)`,
steps:[[R`완전제곱`,R`<p>좌변 \(=|\vec p-\vec a|^2\). 그래서 \(|\vec p-\vec a|=|\vec b-\vec a|\) → 중심 A, 반지름 \(\overline{AB}=\sqrt{4+4+1}=3\)인 구.</p>`],[R`겉넓이`,R`<p>\(4\pi\cdot9=36\pi\).</p>`]]});

A({id:'t3d-12',set:'t3d',no:'12',lv:2,tags:['넓이의 비','위치벡터','서술형'],key:'15',
q:R`<p>삼각형 ABC의 내부의 한 점을 O라고 할 때, \(3\vec{OA}+5\vec{OB}+4\vec{OC}=\vec0\)가 성립한다. 삼각형 ABC의 넓이가 36일 때, 삼각형 AOC의 넓이를 구하시오.</p>`,ans:'15',
concept:[[R`넓이의 비`,R`\(a\vec{OA}+b\vec{OB}+c\vec{OC}=\vec0\)이면 \(\triangle OBC:\triangle OCA:\triangle OAB=a:b:c\)`,'']],
steps:[[R`O의 위치 찾기`,R`<p>\(\vec{OB}\)를 시점 A로 바꾸면 \(\vec{AO}=\frac{5\vec{AB}+4\vec{AC}}{12}=\frac{9}{12}\cdot\frac{5\vec{AB}+4\vec{AC}}{9}\).</p><p>\(\frac{5\vec{AB}+4\vec{AC}}{9}=\vec{AD}\): D는 BC를 4 : 5로 내분, \(\vec{AO}=\frac34\vec{AD}\).</p>`],[R`넓이`,R`<p>△ADC \(=\frac59\cdot36=20\) (DC : BC = 5 : 9). △AOC \(=\frac34\triangle ADC=15\).</p><span class="why">공식으로 바로: △AOC는 B의 계수 5에 대응 → \(\frac{5}{3+5+4}\cdot36=15\).</span>`]]});

A({id:'t3d-13',set:'t3d',no:'13',lv:2,tags:['직선과 구','판별식','서술형'],key:'5',
q:R`<p>직선 \(x-2=\frac{y-1}{2}=z-a\)와 구 \((x-2)^2+(y-1)^2+z^2=5\)가 서로 다른 두 점에서 만나도록 하는 정수 \(a\)의 개수를 구하시오.</p>`,ans:'5',
steps:[[R`대입`,R`<p>\(=t\): \((2+t,\ 1+2t,\ a+t)\) → \(t^2+4t^2+(a+t)^2=5\) → \(6t^2+2at+a^2-5=0\).</p>`],[R`두 점 ⇔ 판별식 > 0`,R`\[\frac D4=a^2-6(a^2-5)=30-5a^2>0\Rightarrow a^2<6\]<p>정수 \(a=-2,-1,0,1,2\) → 5개.</p><span class="why">거리로 풀어도 돼: 구의 중심 (2, 1, 0)과 직선 사이 거리 < \(\sqrt5\).</span>`]]});
}
