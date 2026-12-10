/* 학습지 (4) 공간도형 · (5) 공간좌표 · (6) 벡터 · (7) 25년 11월 수능 */
{const R=G.R,A=G.add.bind(G);
const PL=(x0,x1,y0,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]];

/* ---------- 학습지 (4) ---------- */
A({id:'ws4-1',set:'ws4',no:'1',lv:2,tags:['두 직선이 이루는 각','좌표 잡기','지름의 원주각'],key:'①',
q:R`<p>좌표공간에서 평면 \(\alpha\) 위에 \(\overline{AB}=5\)인 두 점 A, B와 직선 AB를 포함하고 평면 \(\alpha\)와 수직인 평면 위에 선분 AB를 지름으로 하는 원 \(O\)가 있다. 평면 \(\alpha\) 위의 점 C와 원 \(O\) 위의 점 D에 대하여 삼각형 ABC는 정삼각형이고, \(\overline{BD}=\sqrt5\)일 때, 직선 AC와 직선 BD가 이루는 각의 크기를 \(\theta\)라 하자. \(\cos\theta\)의 값은?</p>`,
ch:[R`\(\frac{\sqrt5}{10}\)`,R`\(\frac{\sqrt6}{10}\)`,R`\(\frac{\sqrt7}{10}\)`,R`\(\frac{\sqrt2}{5}\)`,R`\(\frac{3}{10}\)`],ans:R`① \(\frac{\sqrt5}{10}\)`,
fig:{p:{A:[0,0,0],B:[5,0,0],C:[2.5,-4.33,0],D:[4,0,2],"D'":[4,0,0]},
 poly:[[PL(-1.5,6.5,-6,2,0),'pl'],[['A','B','C'],'fa']],circ:[{c:[2.5,0,0],n:[0,1,0],r:2.5,s:'e'}],
 seg:[['A','B','e'],['A','C','e'],['B','C','e'],['B','D','k'],['A','D','a'],['D',"D'",'a']],lab:{'α':[-1,-5.4,0]}},
cap:'원 O는 평면 α에 수직으로 서 있어 · 보조선 AD ⊥ BD',
concept:[[R`지름의 원주각`,R`지름의 양 끝과 원 위의 점이 만드는 각은 \(90^\circ\).`,'중학교'],[R`두 직선이 이루는 각`,R`방향벡터 \(\vec u,\vec v\)로 \(\cos\theta=\dfrac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}\). 꼬인 위치여도 똑같이 계산해. (절댓값 → 예각)`,'p.158'],[R`좌표 잡기`,R`서로 수직인 두 평면이 나오면 하나를 \(xy\)평면, 다른 하나를 \(xz\)평면으로 잡으면 편해.`,'']],
given:[R`\(\overline{AB}=5\) (원의 지름)`,R`원이 있는 평면 ⊥ 평면 \(\alpha\)`,R`△ABC 정삼각형 (평면 \(\alpha\) 위)`,R`\(\overline{BD}=\sqrt5\)`],find:R`직선 AC와 직선 BD가 이루는 각의 \(\cos\)`,
hints:[R`AB가 지름이니 \(\angle ADB=90^\circ\). 그러면 \(\overline{AD}\)가 바로 나와.`,R`좌표: A(0,0,0), B(5,0,0), \(\alpha\) = \(xy\)평면, 원의 평면 = \(xz\)평면. D\((x,0,z)\).`],
steps:[
[R`AD 길이 구하기`,R`<p>AB가 원의 지름이고 D가 원 위의 점 → \(\angle ADB=90^\circ\).</p>\[\overline{AD}=\sqrt{\overline{AB}^2-\overline{BD}^2}=\sqrt{25-5}=2\sqrt5\]`],
[R`좌표 잡기`,R`<p>A(0, 0, 0), B(5, 0, 0)으로 두고 평면 \(\alpha\)를 \(xy\)평면으로 잡아.</p><p>원 \(O\)는 직선 AB(= \(x\)축)를 포함하고 \(\alpha\)에 수직인 평면 → \(xz\)평면 위에 있어. 그래서 D\((x,0,z)\), \(z>0\)으로 놓을 수 있어.</p><span class="why">왜 이렇게? 두 평면이 수직이면 "바닥 + 벽"처럼 좌표축 두 개로 표현할 수 있어. 계산이 훨씬 쉬워져.</span>`],
[R`D의 좌표 구하기`,R`\[\overline{AD}^2:\ x^2+z^2=20,\qquad\overline{BD}^2:\ (x-5)^2+z^2=5\]<p>위 식에서 아래 식을 빼면 \(10x-25=15\) → \(x=4\). 그러면 \(z^2=20-16=4\) → \(z=2\).</p><p>D(4, 0, 2).</p>`],
[R`C의 좌표`,R`<p>C는 \(xy\)평면 위, AB를 한 변으로 하는 정삼각형의 꼭짓점. AB의 중점 \(x=\frac52\)에서 높이 \(\frac{\sqrt3}{2}\cdot5\)만큼:</p>\[C\left(\tfrac52,\ -\tfrac{5\sqrt3}{2},\ 0\right)\]<span class="why">C가 \(y>0\) 쪽이어도 답은 같아. 각의 cos에 절댓값을 씌우니까.</span>`],
[R`방향벡터로 cos 구하기`,R`\[\vec{AC}=\left(\tfrac52,-\tfrac{5\sqrt3}{2},0\right),\qquad\vec{BD}=(4-5,\,0,\,2-0)=(-1,0,2)\]\[\vec{AC}\cdot\vec{BD}=-\tfrac52,\quad|\vec{AC}|=5,\quad|\vec{BD}|=\sqrt5\]\[\cos\theta=\frac{|-\frac52|}{5\cdot\sqrt5}=\frac{1}{2\sqrt5}=\frac{\sqrt5}{10}\]`]],
trap:R`두 직선이 이루는 각은 항상 \(0^\circ\sim90^\circ\). 내적이 음수가 나와도 <b>절댓값</b>을 씌워.`,
vary:R`BD 길이를 바꾸면 D 좌표만 다시 계산. "직선 AD와 BC가 이루는 각"처럼 다른 쌍을 물을 수도 있어. 핵심 두 개: <b>지름의 원주각 = 90°</b>, <b>두 직선의 각 = 방향벡터 내적의 절댓값</b>.`});

A({id:'ws4-2',set:'ws4',no:'2',lv:3,tags:['내접원','코사인법칙','최대·최소','삼수선'],key:'13',
q:R`<p>\(\overline{BC}=\overline{BD}=6,\ \overline{CD}=4\)인 삼각형 BCD를 밑면으로 하는 사면체 ABCD에 대하여 삼각형 BCD에 내접하는 원을 \(O\)라 하자. 점 A에서 평면 BCD에 내린 수선의 발이 원 \(O\)의 중심이고 \(\overline{AC}=2\sqrt5\)일 때, 원 \(O\) 위의 점 P에 대하여 \(\cos(\angle PAB)\)의 최댓값은 \(\frac{q}{p}\sqrt2\)이다. \(p+q\)의 값을 구하시오. (단, \(p\)와 \(q\)는 서로소인 자연수이다.)</p>`,
ans:'13',
fig:{p:{A:[0,1.414,3.742],B:[0,5.657,0],C:[-2,0,0],D:[2,0,0],I:[0,1.414,0],P:[0,2.828,0],N:[0,0,0]},
 poly:[[['B','C','D'],'fb']],circ:[{c:[0,1.414,0],n:[0,0,1],r:1.414,s:'k'}],
 seg:[['B','C','e'],['C','D','e'],['B','D','e'],['A','B','e'],['A','C','e'],['A','D','e'],['A','I','a'],['A','P','a'],['P','B','a'],['I','C','a']]},
cap:'빨간 원 = 내접원 O · P가 B에 가장 가까울 때',
concept:[[R`내접원의 반지름`,R`\(r=\dfrac{\text{넓이}}{\text{둘레의 절반}}\) (넓이 \(=\frac12 r\times\)둘레)`,'중학교'],[R`수선과 피타고라스`,R`AI ⊥ 평면 BCD이면 AI는 평면 위의 모든 직선과 수직 → \(\overline{AX}^2=\overline{AI}^2+\overline{IX}^2\)`,'p.77'],[R`코사인법칙`,R`\(\cos A=\dfrac{b^2+c^2-a^2}{2bc}\)`,'수학Ⅰ']],
given:[R`△BCD: \(\overline{BC}=\overline{BD}=6,\ \overline{CD}=4\) (이등변)`,R`A에서 내린 수선의 발 = 내접원의 중심 I`,R`\(\overline{AC}=2\sqrt5\)`],find:R`\(\cos\angle PAB\)의 최댓값`,
hints:[R`내접원 반지름 \(r\)부터. 그다음 \(\overline{CI}\)를 구해 피타고라스로 \(\overline{AI}\).`,R`P가 원 위 어디에 있든 \(\overline{AP}=\sqrt{\overline{AI}^2+r^2}\)로 <b>일정</b>. 그러면 코사인법칙에서 바뀌는 건 \(\overline{PB}\) 하나뿐.`],
steps:[
[R`밑면 삼각형 분석`,R`<p>CD의 중점을 N이라 하자. 이등변이니 BN ⊥ CD.</p>\[\overline{BN}=\sqrt{36-4}=4\sqrt2,\quad\text{넓이}=\tfrac12\cdot4\cdot4\sqrt2=8\sqrt2\]<p>둘레의 절반 \(=\frac{6+6+4}{2}=8\) → \(r=\frac{8\sqrt2}{8}=\sqrt2\).</p>`],
[R`내심 I의 위치`,R`<p>이등변삼각형의 내심은 대칭축 BN 위. N에서 \(r=\sqrt2\)만큼 올라간 곳이야 (내접원은 CD에 N에서 접해).</p>\[\overline{IN}=\sqrt2,\quad\overline{CI}=\sqrt{\overline{CN}^2+\overline{IN}^2}=\sqrt{4+2}=\sqrt6,\quad\overline{BI}=4\sqrt2-\sqrt2=3\sqrt2\]`],
[R`높이 AI`,R`<p>AI ⊥ 평면 BCD → AI ⊥ IC:</p>\[\overline{AI}=\sqrt{\overline{AC}^2-\overline{CI}^2}=\sqrt{20-6}=\sqrt{14}\]`],
[R`AP, AB 길이`,R`<p>P는 원 위 → \(\overline{IP}=\sqrt2\). AI ⊥ IP이니</p>\[\overline{AP}=\sqrt{14+2}=4\ (\text{항상 일정!}),\qquad\overline{AB}=\sqrt{14+18}=4\sqrt2\]`],
[R`코사인법칙으로 식 세우기`,R`\[\cos\angle PAB=\frac{\overline{AP}^2+\overline{AB}^2-\overline{PB}^2}{2\cdot\overline{AP}\cdot\overline{AB}}=\frac{16+32-\overline{PB}^2}{32\sqrt2}\]<p>분자에서 \(\overline{PB}^2\)를 빼니까 <b>\(\overline{PB}\)가 가장 작을 때</b> cos가 가장 커.</p>`],
[R`PB의 최솟값`,R`<p>원 밖의 점 B에서 원 위의 점까지 거리의 최솟값 = (중심까지 거리) − (반지름):</p>\[\overline{PB}_{\min}=3\sqrt2-\sqrt2=2\sqrt2\]<span class="why">B, I를 잇는 직선이 원과 만나는 가까운 쪽 점이 P일 때야. (그림의 P)</span>`],
[R`답`,R`\[\cos\angle PAB=\frac{48-8}{32\sqrt2}=\frac{40}{32\sqrt2}=\frac{5}{4\sqrt2}=\frac{5\sqrt2}{8}\]<p>\(p=8,\ q=5\) → \(p+q=13\).</p><span class="why">다른 방법: N을 원점으로 C(−2,0,0), D(2,0,0), B(0,4√2,0), A(0,√2,√14), P(√2cos t, √2+√2 sin t, 0)로 두면 \(\vec{AP}\cdot\vec{AB}=6\sin t+14\), 최댓값 20 → \(\cos=\frac{20}{4\cdot4\sqrt2}\). 같은 답.</span>`]],
trap:R`AP가 일정하다는 걸 못 보면 변수 두 개(AP, PB)가 움직이는 것처럼 보여서 막혀.`,
vary:R`최솟값을 물으면: \(\overline{PB}_{\max}=3\sqrt2+\sqrt2=4\sqrt2\) → \(\cos=\frac{48-32}{32\sqrt2}=\frac{\sqrt2}{4}\). 변 길이가 바뀌어도 순서(내접원 반지름 → 높이 → AP 일정 → PB 최소·최대)는 같아.`});

A({id:'ws4-3',set:'ws4',no:'3',lv:2,tags:['삼수선 정리','이면각','무게중심'],key:'⑤',
q:R`<p>좌표공간에 직선 \(l\)을 포함하는 두 평면 \(\alpha,\beta\)가 있다. 평면 \(\alpha\) 위의 점 A와 평면 \(\beta\) 위의 점 B, 직선 \(l\) 위의 두 점 C, D가 다음 조건을 만족시킨다.</p><div class="box">(가) 삼각형 ACD는 한 변의 길이가 12인 정삼각형이다.<br>(나) 점 B에서 평면 \(\alpha\)에 내린 수선의 발은 삼각형 ACD의 무게중심이다.</div><p>두 평면 \(\alpha,\beta\)가 이루는 각의 크기가 \(\frac{\pi}{4}\)일 때, 선분 AB의 길이는?</p>`,
ch:[R`\(2\sqrt{11}\)`,R`\(4\sqrt3\)`,R`\(2\sqrt{13}\)`,R`\(2\sqrt{14}\)`,R`\(2\sqrt{15}\)`],ans:R`⑤ \(2\sqrt{15}\)`,
fig:{p:{A:[0,-10.39,0],C:[-6,0,0],D:[6,0,0],G:[0,-3.46,0],M:[0,0,0],B:[0,-3.46,3.46]},
 poly:[[PL(-8,8,-12,1.5,0),'pl'],[[[-8,0,0],[8,0,0],[8,-6,6],[-8,-6,6]],'pl2'],[['A','C','D'],'fa']],
 seg:[['A','C','e'],['A','D','e'],['C','D','e'],['A','B','k'],['B','G','a'],['G','M','a'],['B','M','a'],['A','G','a']],lab:{'α':[-7,-11,0],'β':[-7,-5,5],'l':[8.6,0,0]}},
cap:'삼수선: BG ⊥ α, GM ⊥ l → BM ⊥ l',
concept:[[R`삼수선의 정리`,R`평면 밖의 점 P, 평면 위의 점 O, 평면 위의 직선 \(l\) 위의 점 H에 대해 \(\overline{PO}\perp\alpha,\ \overline{OH}\perp l\Rightarrow\overline{PH}\perp l\).`,'p.78'],[R`두 평면이 이루는 각 (이면각)`,R`교선 위의 한 점에서 각 평면 위에 교선과 수직인 반직선을 그어 생기는 각.`,'p.81'],[R`무게중심`,R`중선을 꼭짓점에서부터 2 : 1로 나눠.`,'중학교']],
given:[R`정삼각형 ACD, 한 변 12, CD는 교선 \(l\) 위`,R`B에서 \(\alpha\)에 내린 수선의 발 = 무게중심 G`,R`\(\alpha\)와 \(\beta\)가 이루는 각 \(45^\circ\)`],find:R`\(\overline{AB}\)`,
hints:[R`CD의 중점 M. 중선 AM 위에 G가 있고 \(\overline{AG}:\overline{GM}=2:1\).`,R`BG ⊥ \(\alpha\), GM ⊥ CD → 삼수선으로 BM ⊥ CD. 그래서 \(\angle BMG\)가 이면각 \(45^\circ\).`],
steps:[
[R`정삼각형 길이`,R`<p>높이 \(\overline{AM}=\frac{\sqrt3}{2}\cdot12=6\sqrt3\). 무게중심은 2 : 1로 나누니</p>\[\overline{AG}=4\sqrt3,\qquad\overline{GM}=2\sqrt3\]`],
[R`이면각 찾기 (삼수선)`,R`<p>① \(\overline{BG}\perp\alpha\) (조건 나)</p><p>② \(\overline{GM}\perp\overline{CD}\) (정삼각형의 중선은 밑변과 수직)</p><p>→ 삼수선의 정리: \(\overline{BM}\perp\overline{CD}\).</p><p>교선 CD 위의 점 M에서 \(\alpha\) 위에 GM, \(\beta\) 위에 BM이 모두 CD와 수직 → \(\angle BMG\)가 두 평면이 이루는 각 \(=45^\circ\).</p><span class="why">이면각은 "교선에 수직인 두 선" 사이의 각이어야 해. 삼수선이 그 수직을 보장해 줘.</span>`],
[R`BG 구하기`,R`<p>△BGM은 \(\angle BGM=90^\circ\), \(\angle BMG=45^\circ\)인 직각이등변삼각형:</p>\[\overline{BG}=\overline{GM}=2\sqrt3\]`],
[R`AB 구하기`,R`<p>BG ⊥ \(\alpha\)이니 BG ⊥ AG (AG는 \(\alpha\) 위의 선):</p>\[\overline{AB}=\sqrt{\overline{AG}^2+\overline{BG}^2}=\sqrt{48+12}=\sqrt{60}=2\sqrt{15}\]`]],
trap:R`\(\angle BAG\)나 \(\angle BCG\)를 이면각으로 착각하기 쉬워. 이면각은 반드시 교선 위의 점(M)에서!`,
vary:R`각을 \(\frac{\pi}{3}\)으로: \(\overline{BG}=2\sqrt3\tan60^\circ=6\) → \(\overline{AB}=\sqrt{48+36}=2\sqrt{21}\). "B에서 직선 \(l\)까지의 거리(= \(\overline{BM}\))"를 물으면 \(\overline{BM}=2\sqrt6\).`});

A({id:'ws4-4',set:'ws4',no:'4',lv:3,tags:['정사영','이면각','직선과 평면이 이루는 각'],key:'⑤',
q:R`<p>좌표공간에서 서로 다른 두 평면 \(\alpha,\beta\)의 교선 위의 점 A에 접하고 반지름의 길이가 \(2\sqrt3\)인 원 \(C\)가 평면 \(\alpha\) 위에 있다. 원 \(C\) 위의 두 점 B, C에 대하여 삼각형 ABC가 정삼각형이고, 삼각형 ABC의 평면 \(\beta\) 위로의 정사영의 넓이가 \(3\sqrt3\)이다. 직선 AB가 평면 \(\beta\)와 이루는 각의 크기를 \(\theta\)라 할 때, \(\cos\theta\)의 값은?</p>`,
ch:[R`\(\frac{\sqrt{15}}{9}\)`,R`\(\frac{\sqrt2}{3}\)`,R`\(\frac{\sqrt{21}}{9}\)`,R`\(\frac{2\sqrt6}{9}\)`,R`\(\frac{\sqrt3}{3}\)`],ans:R`⑤ \(\frac{\sqrt3}{3}\)`,
fig:{p:{A:[0,0,0],B:[3,5.196,0],C:[-3,5.196,0],"B'":[3,.577,1.633],"C'":[-3,.577,1.633]},
 poly:[[PL(-5,5,-1,8,0),'pl'],[[[-5,-.333,-.943],[5,-.333,-.943],[5,2.333,6.6],[-5,2.333,6.6]],'pl2'],[['A','B','C'],'fa'],[['A',"B'","C'"],'fb']],
 circ:[{c:[0,3.464,0],n:[0,0,1],r:3.464,s:'e'}],seg:[[[-5,0,0],[5,0,0],'e'],['A','B','k'],['B','C','e'],['A','C','e'],['B',"B'",'a'],['A',"B'",'a'],["B'","C'",'a'],['C',"C'",'a']],lab:{'α':[-4.4,7.4,0],'β':[-4.4,2.1,6]}},
cap:'B에서 β에 내린 수선 BB′ · 빨간 삼각형 = 정사영',
concept:[[R`정사영의 넓이`,R`\(S'=S\cos\varphi\) (\(\varphi\): 두 평면이 이루는 각)`,'p.84'],[R`직선과 평면이 이루는 각`,R`직선 위의 점 B에서 평면에 내린 수선의 발 B′ → \(\angle BAB'\). \(\sin\theta=\dfrac{\overline{BB'}}{\overline{AB}}\).`,'p.82'],[R`접선과 반지름`,R`원의 접선은 접점을 지나는 반지름(지름)과 수직.`,'중학교']],
given:[R`원 \(C\): 반지름 \(2\sqrt3\), 교선에 A에서 접함`,R`△ABC 정삼각형 (원에 내접)`,R`정사영 넓이 \(3\sqrt3\)`],find:R`직선 AB와 평면 \(\beta\)가 이루는 각의 \(\cos\)`,
hints:[R`반지름 \(R\)인 원에 내접하는 정삼각형의 한 변 \(=\sqrt3R=6\). 넓이와 정사영 넓이로 두 평면이 이루는 각 \(\varphi\)를 먼저.`,R`B에서 \(\beta\)까지 거리 \(=\)(B에서 교선까지 거리)\(\times\sin\varphi\).`],
steps:[
[R`정삼각형 크기`,R`<p>외접원 반지름 \(R=2\sqrt3\)이면 한 변 \(=\sqrt3R=6\), 넓이 \(=\frac{\sqrt3}{4}\cdot36=9\sqrt3\).</p><span class="why">정삼각형에서 외접원 반지름 = 높이의 \(\frac23\). 높이 \(3\sqrt3\)의 \(\frac23=2\sqrt3\) ✓</span>`],
[R`두 평면이 이루는 각 \(\varphi\)`,R`\[\cos\varphi=\frac{3\sqrt3}{9\sqrt3}=\frac13,\qquad\sin\varphi=\sqrt{1-\tfrac19}=\frac{2\sqrt2}{3}\]`],
[R`B에서 교선까지 거리`,R`<p>원이 교선에 A에서 접함 → A를 지나는 지름이 교선과 수직. 정삼각형의 높이(A에서 BC로)가 바로 이 지름 위에 있어.</p><p>그래서 BC ∥ 교선이고, B에서 교선까지 거리 = 정삼각형의 높이 \(=3\sqrt3\).</p>`],
[R`B에서 평면 \(\beta\)까지 거리`,R`<p>B에서 교선에 내린 수선의 길이가 \(3\sqrt3\)이고 이 수선은 \(\alpha\) 위에서 교선과 수직 → \(\beta\)와 \(\varphi\)의 각을 이뤄.</p>\[\overline{BB'}=3\sqrt3\cdot\sin\varphi=3\sqrt3\cdot\frac{2\sqrt2}{3}=2\sqrt6\]`],
[R`\(\theta\) 구하기`,R`\[\sin\theta=\frac{\overline{BB'}}{\overline{AB}}=\frac{2\sqrt6}{6}=\frac{\sqrt6}{3},\qquad\cos\theta=\sqrt{1-\frac69}=\frac{\sqrt3}{3}\]`]],
trap:R`\(\cos\theta\)를 \(\cos\varphi=\frac13\)로 착각하면 안 돼. 직선 AB는 교선과 수직이 아니라서 각이 달라.`,
vary:R`"직선 BC가 평면 \(\beta\)와 이루는 각"을 물으면? BC ∥ 교선 → \(\beta\)와 평행 → 각 0, \(\cos=1\). 정사영 넓이를 바꾸면 \(\cos\varphi\)만 바뀌어.`});

A({id:'ws4-5',set:'ws4',no:'5',lv:3,tags:['정사영','수직인 두 평면','타원의 접선','융합'],key:'①',
q:R`<p>\(\overline{AB}=2\sqrt6,\ \overline{BC}=2\sqrt{15},\ \overline{CD}=2\sqrt{10}\)인 사면체 ABCD에 대하여 선분 BC의 중점을 M이라 하자. 삼각형 AMD는 \(\angle MAD=\frac{\pi}{2}\)인 직각삼각형이고 직선 BC는 평면 AMD와 수직이다. 선분 DM 위의 두 점 F, F′을 초점으로 하고 장축의 길이가 4인 타원 \(C\)가 삼각형 BCD의 각 변에 모두 접할 때, 선분 FF′의 평면 ABC 위로의 정사영의 길이는?</p>`,
ch:[R`\(\frac65\)`,R`\(\frac75\)`,R`\(\frac85\)`,R`\(\frac95\)`,'2'],ans:R`① \(\frac65\)`,
fig:{p:{A:[1.8,0,2.4],B:[0,3.873,0],C:[0,-3.873,0],D:[5,0,0],M:[0,0,0],F:[3,0,0],"F'":[1,0,0]},
 poly:[[['B','C','D'],'fb']],curve:[[G.ell(2,0,2,1.732),'k']],
 seg:[['A','B','e'],['A','C','e'],['A','D','e'],['B','C','e'],['B','D','e'],['C','D','e'],['D','M','e'],['A','M','a'],['F',[1.08,0,1.44],'a'],["F'",[.36,0,.48],'a'],[[1.08,0,1.44],[.36,0,.48],'k']]},
cap:'타원은 밑면 BCD 위 · FF′의 정사영은 직선 AM 위로',
concept:[[R`직선과 평면의 수직`,R`직선이 평면과 수직이면 평면 위의 모든 직선과 수직.`,'p.76'],[R`타원의 접선 (기울기 \(m\))`,R`\(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\)에서 \(y=mx\pm\sqrt{a^2m^2+b^2}\)`,'교과서 Ⅰ'],[R`정사영의 길이`,R`\(l'=l\cos\theta\)`,'p.83']],
given:[R`BC ⊥ 평면 AMD, M은 BC의 중점`,R`\(\angle MAD=90^\circ\)`,R`타원: 초점 F, F′ ∈ DM, 장축 4, △BCD의 세 변에 접함`],find:R`FF′의 평면 ABC 위로의 정사영 길이`,
hints:[R`BC ⊥ AM, BC ⊥ DM → AB = AC, DB = DC (수직이등분). 피타고라스로 AM, DM, AD.`,R`타원은 DM에 대칭, BC에 접하니 M이 꼭짓점. 장축 4 → 중심은 M에서 2. BD에 접할 조건으로 \(b\).`],
steps:[
[R`길이 구하기`,R`<p>BC ⊥ 평면 AMD → BC ⊥ AM, BC ⊥ DM. \(\overline{BM}=\sqrt{15}\).</p>\[\overline{AM}=\sqrt{24-15}=3,\quad\overline{DM}=\sqrt{40-15}=5,\quad\overline{AD}=\sqrt{25-9}=4\]<span class="why">AM ⊥ BM이니 직각삼각형 ABM에서 피타고라스. \(\overline{AB}=2\sqrt6\)이면 \(\overline{AB}^2=24\).</span>`],
[R`밑면 BCD에 좌표 잡기`,R`<p>평면 BCD에서 M을 원점, MD를 \(x\)축으로: M(0,0), D(5,0), B(0,\(\sqrt{15}\)), C(0,\(-\sqrt{15}\)).</p><p>타원은 BC(\(y\)축)에 접하고 초점이 \(x\)축 위 → M이 왼쪽 꼭짓점, \(a=2\), 중심 (2, 0):</p>\[\frac{(x-2)^2}{4}+\frac{y^2}{b^2}=1\]`],
[R`BD에 접할 조건`,R`<p>직선 BD: \(y=-\frac{\sqrt{15}}{5}x+\sqrt{15}\). 중심을 원점으로 옮기면(\(X=x-2\)):</p>\[y=-\frac{\sqrt{15}}{5}X+\frac{3\sqrt{15}}{5}\]<p>기울기 \(m=-\frac{\sqrt{15}}{5}\)인 접선의 \(y\)절편은 \(\pm\sqrt{a^2m^2+b^2}\):</p>\[\left(\frac{3\sqrt{15}}{5}\right)^2=4\cdot\frac{15}{25}+b^2\Rightarrow\frac{135}{25}=\frac{60}{25}+b^2\Rightarrow b^2=3\]`],
[R`FF′ 길이`,R`<p>\(c^2=a^2-b^2=4-3=1\) → \(c=1\), \(\overline{FF'}=2\). (F(3,0), F′(1,0))</p>`],
[R`평면 ABC로의 정사영`,R`<p>평면 ABC는 BC를 포함하고, BC ⊥ 평면 AMD → <b>평면 ABC ⊥ 평면 AMD</b>.</p><p>FF′은 DM 위 → 평면 AMD 안에 있어. 평면 AMD 안의 선분을 평면 ABC에 정사영하면 교선 AM 위로 떨어지고, 각은 DM과 AM 사이의 각:</p>\[\cos\angle DMA=\frac{\overline{AM}}{\overline{DM}}=\frac35\]`],
[R`답`,R`\[2\times\frac35=\frac65\]`]],
trap:R`"평면 ABC 위로" 정사영할 때 각을 \(\angle ADM\)로 잡는 실수 주의. 교선 AM과 DM이 이루는 각이야.`,
vary:R`장축 길이를 바꾸거나 "평면 ABD 위로의 정사영"으로 바꿀 수 있어. BC ⊥ 평면 → 그 평면과 수직인 평면 찾기가 열쇠.`});

/* ---------- 학습지 (5) ---------- */
A({id:'ws5-1',set:'ws5',no:'1',lv:1,tags:['수선의 발','대칭이동','두 점 사이 거리'],key:'③',
q:R`<p>좌표공간의 점 A(3, \(a\), 1)에서 \(x\)축에 내린 수선의 발을 B, 점 A를 \(yz\)평면에 대하여 대칭이동한 점을 C라 하자. \(\overline{AB}=\overline{AC}\)일 때, 양수 \(a\)의 값은?</p>`,
ch:[R`\(\sqrt{31}\)`,R`\(\sqrt{33}\)`,R`\(\sqrt{35}\)`,R`\(\sqrt{37}\)`,R`\(\sqrt{39}\)`],ans:R`③ \(\sqrt{35}\)`,
fig:{p:{A:[3,5.916,1],B:[3,0,0],C:[-3,5.916,1],O:[0,0,0]},poly:[[[[0,-1,-1],[0,7,-1],[0,7,2.5],[0,-1,2.5]],'pl2']],
 seg:[[[-4,0,0],[5,0,0],'h'],[[0,-1,0],[0,7,0],'h'],[[0,0,-1],[0,0,3],'h'],['A','B','k'],['A','C','k'],[[3,5.916,0],'A','a'],[[3,5.916,0],'B','a']],lab:{x:[5.4,0,0],y:[0,7.4,0],z:[0,0,3.3],'yz평면':[0,6.5,2.3]}},
cap:'B: x축 위 수선의 발 · C: yz평면 대칭',
concept:[[R`축 위로 내린 수선의 발`,R`\(x\)축이면 \(x\)만 남겨: \((a,b,c)\to(a,0,0)\)`,'p.91'],[R`좌표평면 대칭`,R`\(yz\)평면 대칭이면 \(x\)만 부호 반대: \((a,b,c)\to(-a,b,c)\)`,'p.92'],[R`두 점 사이 거리`,R`\(\sqrt{(\Delta x)^2+(\Delta y)^2+(\Delta z)^2}\)`,'p.93']],
steps:[
[R`B와 C 좌표`,R`<p>B: \(x\)축 위 → \(y,z\)를 0으로: B(3, 0, 0).</p><p>C: \(yz\)평면 대칭 → \(x\)만 부호 반대: C(−3, \(a\), 1).</p>`],
[R`거리 계산`,R`\[\overline{AB}=\sqrt{0^2+a^2+1^2}=\sqrt{a^2+1},\qquad\overline{AC}=\sqrt{6^2+0+0}=6\]`],
[R`방정식`,R`<p>\(a^2+1=36\) → \(a^2=35\) → \(a=\sqrt{35}\) (양수).</p>`]],
trap:R`"\(yz\)평면 대칭"은 \(y,z\)는 그대로, <b>나머지 \(x\)</b>만 부호가 바뀌어. 이름에 없는 좌표가 바뀐다고 기억!`,
vary:R`"\(xy\)평면에 내린 수선의 발", "\(zx\)평면 대칭", "원점 대칭"으로 바꾸기 딱 좋아. 기초 연습의 대칭이동을 10번 돌리면 끝.`});

A({id:'ws5-2',set:'ws5',no:'2',lv:1,tags:['수선의 발','직각삼각형','cos'],key:'①',
q:R`<p>좌표공간의 점 A(3, \(a\), 5)에 대하여 점 A에서 \(x\)축에 내린 수선의 발을 B, 점 A에서 \(xy\)평면에 내린 수선의 발을 C라 하자. 세 점 A, B, C가 \(\cos(\angle AOB)=\frac{\sqrt2}{2}\cos(\angle COB)\)를 만족시킬 때, 양수 \(a\)의 값은? (단, O는 원점이다.)</p>`,
ch:['4',R`\(\sqrt{19}\)`,R`\(\sqrt{22}\)`,'5',R`\(2\sqrt7\)`],ans:'① 4',
fig:{p:{A:[3,4,5],B:[3,0,0],C:[3,4,0],O:[0,0,0]},poly:[[PL(-1,5,-1,6,0),'pl']],
 seg:[[[-1,0,0],[5,0,0],'h'],[[0,-1,0],[0,6,0],'h'],[[0,0,0],[0,0,6],'h'],['O','A','k'],['O','C','k'],['O','B','e'],['A','B','a'],['C','B','a'],['A','C','a']],lab:{x:[5.4,0,0],y:[0,6.4,0],z:[0,0,6.3]}},
cap:'∠OBA = ∠OBC = 90°',
concept:[[R`수선의 발`,R`\(x\)축 위: \((a,0,0)\), \(xy\)평면 위: \((a,b,0)\)`,'p.91'],[R`직각삼각형의 cos`,R`\(\cos=\dfrac{\text{밑변}}{\text{빗변}}\)`,'']],
steps:[
[R`좌표와 길이`,R`<p>B(3, 0, 0), C(3, \(a\), 0).</p>\[\overline{OB}=3,\quad\overline{OA}=\sqrt{9+a^2+25}=\sqrt{34+a^2},\quad\overline{OC}=\sqrt{9+a^2}\]`],
[R`직각 확인`,R`<p>AB는 \(x\)축과 수직(B가 수선의 발) → \(\angle OBA=90^\circ\). CB도 \(x\)축과 수직 → \(\angle OBC=90^\circ\).</p>\[\cos\angle AOB=\frac{3}{\sqrt{34+a^2}},\qquad\cos\angle COB=\frac{3}{\sqrt{9+a^2}}\]`],
[R`식 풀기`,R`\[\frac{3}{\sqrt{34+a^2}}=\frac{\sqrt2}{2}\cdot\frac{3}{\sqrt{9+a^2}}\]<p>양변 제곱: \(\frac{1}{34+a^2}=\frac{1}{2(9+a^2)}\) → \(18+2a^2=34+a^2\) → \(a^2=16\) → \(a=4\).</p>`]],
vary:R`계수 \(\frac{\sqrt2}{2}\)를 바꾸거나 수선의 발을 \(y\)축·\(yz\)평면으로 바꿔도 같은 흐름.`});

A({id:'ws5-3',set:'ws5',no:'3',lv:2,tags:['좌표 잡기','내분점','무게중심'],key:'③',
q:R`<p>\(\overline{AB}=3,\ \overline{AD}=4,\ \overline{AE}=6\)인 직육면체 ABCD-EFGH가 있다. 선분 AC를 2 : 1로 내분하는 점을 P, 삼각형 AFH의 무게중심을 Q라 할 때, 선분 PQ의 길이는?</p>`,
ch:[R`\(\frac{11}{3}\)`,'4',R`\(\frac{13}{3}\)`,R`\(\frac{14}{3}\)`,'5'],ans:R`③ \(\frac{13}{3}\)`,
fig:{p:{A:[0,0,0],B:[3,0,0],C:[3,4,0],D:[0,4,0],E:[0,0,-6],F:[3,0,-6],G:[3,4,-6],H:[0,4,-6],P:[2,2.667,0],Q:[1,1.333,-4]},
 poly:[[['A','F','H'],'fa']],seg:[['A','B','e'],['B','C','e'],['C','D','e'],['D','A','e'],['B','F','e'],['C','G','e'],['D','H','e'],['F','G','e'],['G','H','e'],['A','E','h'],['E','F','h'],['E','H','h'],['A','C','a'],['A','F','e'],['A','H','e'],['F','H','e'],['P','Q','k']]},
cap:'A를 원점으로 좌표 · 빨강 = PQ',
concept:[[R`내분점`,R`\(m:n\) 내분점 \(=\dfrac{mB+nA}{m+n}\) (A에서 B 쪽으로)`,'p.95'],[R`무게중심`,R`세 꼭짓점 좌표의 평균`,'p.96']],
hints:[R`직육면체는 무조건 좌표! A를 원점, AB·AD·AE를 세 축 방향으로.`],
steps:[
[R`좌표 잡기`,R`<p>A(0,0,0), B(3,0,0), D(0,4,0), E(0,0,−6)으로 두면 (아래로 6)</p><p>C(3,4,0), F(3,0,−6), H(0,4,−6).</p><span class="why">E를 (0,0,6)으로 잡아도 돼. 길이는 똑같이 나와.</span>`],
[R`P (AC를 2 : 1 내분)`,R`\[P=\frac{2C+1\cdot A}{3}=\left(\frac{6}{3},\frac{8}{3},0\right)=\left(2,\frac83,0\right)\]`],
[R`Q (무게중심)`,R`\[Q=\frac{A+F+H}{3}=\left(\frac{3}{3},\frac{4}{3},\frac{-12}{3}\right)=\left(1,\frac43,-4\right)\]`],
[R`거리`,R`\[\overline{PQ}=\sqrt{1^2+\left(\frac43\right)^2+4^2}=\sqrt{1+\frac{16}{9}+16}=\sqrt{\frac{169}{9}}=\frac{13}{3}\]`]],
trap:R`2 : 1 내분점은 \(\frac{2C+A}{3}\) (C 쪽 가중치가 2). \(\frac{2A+C}{3}\)로 쓰면 1 : 2 내분점이야.`,
vary:R`내분 비율(1 : 2), 삼각형(BDE, CFH…), 크기를 바꾸면 끝. 좌표만 잡으면 계산 문제야.`});

A({id:'ws5-4',set:'ws5',no:'4',lv:2,tags:['구의 방정식','이면각','삼수선 정리'],key:'④',
q:R`<p>좌표공간에 구 \(S: x^2+y^2+(z-1)^2=25\)가 있다. 구 \(S\)가 \(z\)축과 만나는 점 중 \(z\)좌표가 양수인 점을 A라 하고, 구 \(S\)와 \(xy\)평면이 만나서 생기는 원을 \(C\)라 할 때, 원 \(C\) 위의 서로 다른 두 점 P, Q에 대하여 평면 APQ가 \(xy\)평면과 이루는 각의 크기를 \(\theta\)라 하자. 삼각형 APQ가 정삼각형일 때, \(\cos\theta\)의 값은?</p>`,
ch:[R`\(\frac{\sqrt2}{2}\)`,R`\(\frac{\sqrt3}{3}\)`,R`\(\frac12\)`,R`\(\frac{\sqrt5}{5}\)`,R`\(\frac{\sqrt6}{6}\)`],ans:R`④ \(\frac{\sqrt5}{5}\)`,
fig:{p:{A:[0,0,6],O:[0,0,0],N:[3,0,0],P:[3,3.873,0],Q:[3,-3.873,0]},
 sph:[{c:[0,0,1],r:5}],poly:[[['A','P','Q'],'fa']],circ:[{c:[0,0,0],n:[0,0,1],r:4.899,s:'e'}],
 seg:[['A','P','e'],['A','Q','e'],['P','Q','e'],['O','N','a'],['A','N','a'],['A','O','a'],[[0,0,-4.5],[0,0,7],'h']]},
cap:'∠ANO가 두 평면이 이루는 각',
concept:[[R`구와 좌표평면의 교선`,R`\(z=0\)을 대입하면 원의 방정식`,'p.100'],[R`삼수선의 정리`,R`AO ⊥ 평면, ON ⊥ PQ → AN ⊥ PQ`,'p.78'],[R`이면각`,R`교선 PQ 위의 점 N에서 수직인 두 선 AN, ON 사이의 각`,'p.81']],
hints:[R`A(0,0,6). 원 \(C\): \(x^2+y^2=24\), 중심 O. A가 원의 중심 바로 위에 있으니 \(\overline{AP}=\overline{AQ}\)는 항상 같아.`,R`PQ의 중점 N: ON ⊥ PQ, AN ⊥ PQ (삼수선) → \(\angle ANO=\theta\).`],
steps:[
[R`A와 원 C`,R`<p>\(z\)축 위: \(x=y=0\) → \((z-1)^2=25\) → \(z=6\) (양수). A(0,0,6).</p><p>\(xy\)평면: \(z=0\) → \(x^2+y^2+1=25\) → \(x^2+y^2=24\). 반지름 \(2\sqrt6\), 중심 O.</p>`],
[R`정삼각형의 한 변`,R`<p>AO ⊥ \(xy\)평면 → \(\overline{AP}^2=\overline{AO}^2+\overline{OP}^2=36+24=60\).</p><p>정삼각형이니 \(\overline{PQ}=\overline{AP}=2\sqrt{15}\).</p>`],
[R`ON 길이`,R`<p>PQ의 중점 N. 원의 중심에서 현에 내린 수선은 현을 이등분 → ON ⊥ PQ.</p>\[\overline{ON}=\sqrt{\overline{OP}^2-\overline{PN}^2}=\sqrt{24-15}=3\]`],
[R`이면각`,R`<p>AO ⊥ 평면, ON ⊥ PQ → 삼수선의 정리로 AN ⊥ PQ. 그래서 \(\theta=\angle ANO\).</p>\[\tan\theta=\frac{\overline{AO}}{\overline{ON}}=\frac63=2\Rightarrow\overline{AN}=\sqrt{36+9}=3\sqrt5\Rightarrow\cos\theta=\frac{3}{3\sqrt5}=\frac{\sqrt5}{5}\]`]],
vary:R`"삼각형 APQ의 \(xy\)평면 위로의 정사영의 넓이" → \(15\sqrt3\times\frac{\sqrt5}{5}=3\sqrt{15}\). 구의 중심이나 반지름을 바꿔도 같은 흐름.`});

A({id:'ws5-5',set:'ws5',no:'5',lv:2,tags:['벡터의 연산','성분','좌표 잡기'],key:'③',
q:R`<p>\(\angle C=90^\circ\)이고 \(\overline{BC}=2\overline{AC}\)인 삼각형 ABC에서 \(|3\vec{BA}-2\vec{BC}+\vec{AC}|=4\)일 때, \(|\vec{CB}-\vec{CA}+\vec{AB}|\)의 값은?</p>`,
ch:[R`\(\sqrt{10}\)`,R`\(2\sqrt5\)`,R`\(2\sqrt{10}\)`,R`\(4\sqrt5\)`,R`\(4\sqrt{10}\)`],ans:R`③ \(2\sqrt{10}\)`,
fig:{flat:true,box:[-3.6,1,-.8,2.2],p:{C:[0,0,0],A:[0,1.414,0],B:[-2.828,0,0]},lp:{C:'se',B:'sw'},seg:[['C','A','e'],['C','B','e'],['A','B','k']]},
cap:'C(0,0), A(0,a), B(−2a,0)으로 좌표',
concept:[[R`벡터의 뺄셈`,R`\(\vec{OB}-\vec{OA}=\vec{AB}\) (시점이 같으면 "끝 − 처음")`,'p.121'],[R`성분으로 크기`,R`\(\vec v=(p,q)\)이면 \(|\vec v|=\sqrt{p^2+q^2}\)`,'p.133']],
hints:[R`\(\vec{CB}-\vec{CA}=\vec{AB}\)! 그러니 구하는 값은 \(|2\vec{AB}|\).`],
steps:[
[R`구하는 식 간단히`,R`<p>시점이 C로 같으니 \(\vec{CB}-\vec{CA}=\vec{AB}\). 그래서</p>\[\vec{CB}-\vec{CA}+\vec{AB}=2\vec{AB}\]`],
[R`좌표 잡기`,R`<p>C(0, 0), A(0, \(a\)), B(\(-2a\), 0) (\(\overline{BC}=2\overline{AC}\)).</p>\[\vec{BA}=(2a,a),\quad\vec{BC}=(2a,0),\quad\vec{AC}=(0,-a)\]`],
[R`조건으로 \(a\)`,R`\[3\vec{BA}-2\vec{BC}+\vec{AC}=(6a-4a+0,\ 3a-0-a)=(2a,2a)\]<p>크기 \(2\sqrt2a=4\) → \(a=\sqrt2\).</p>`],
[R`답`,R`\[|2\vec{AB}|=2\sqrt{(2a)^2+a^2}=2\sqrt5a=2\sqrt{10}\]`]],
trap:R`\(\vec{BA}\)는 B에서 A로: A − B. 순서 거꾸로 쓰면 부호가 다 틀려.`});

A({id:'ws5-6',set:'ws5',no:'6',lv:1,tags:['평면의 방정식','법선벡터','평행'],key:'1',
q:R`<p>두 평면 \(\alpha: 2x+ay+6z+1=0,\ \beta: x-y+bz+2=0\)이 서로 평행할 때, 두 상수 \(a,b\)에 대하여 \(a+b\)의 값은?</p>`,
ans:'1',
concept:[[R`평면의 법선벡터`,R`\(ax+by+cz+d=0\)의 법선벡터는 \((a,b,c)\)`,'p.160'],[R`두 평면의 평행·수직`,R`평행 ⇔ 법선벡터가 평행 (\(\vec n_1=k\vec n_2\)), 수직 ⇔ \(\vec n_1\cdot\vec n_2=0\)`,'p.162']],
steps:[
[R`법선벡터`,R`<p>\(\vec n_1=(2,a,6)\), \(\vec n_2=(1,-1,b)\).</p>`],
[R`평행 조건`,R`<p>\((2,a,6)=k(1,-1,b)\) → \(x\)성분에서 \(k=2\). 그러면 \(a=-2\), \(6=2b\) → \(b=3\).</p>`],
[R`일치하지 않는지 확인`,R`<p>\(\beta\)를 2배 하면 \(2x-2y+6z+4=0\). \(\alpha\)는 상수항이 1이라 다른 평면 → 평행 ✓</p><p>\(a+b=-2+3=1\).</p>`]],
vary:R`"수직일 때"로 바꾸면 \(2-a+6b=0\). 두 평면이 이루는 각(p.163)도 법선벡터로 구해.`});

A({id:'ws5-7',set:'ws5',no:'7',lv:1,tags:['직선의 방정식','방향벡터','두 직선이 이루는 각'],key:R`\(\frac{\sqrt2}{2}\)`,
q:R`<p>좌표평면에서 두 직선 \(\frac{x-1}{3}=1-y,\ 2x+y+3=0\)이 이루는 예각의 크기를 \(\theta\)라 할 때, \(\sin\theta\)의 값은?</p>`,
ans:R`\(\frac{\sqrt2}{2}\)`,
fig:{flat:true,box:[-6,4,-4,5],p:{_X:[-2.6,2.2,0]},curve:[[[[-6,3.333,0],[4,0,0]],'k'],[[[-3.5,4,0],[.5,-4,0]],'c']],lab:{'θ':[-1.9,1.5,0]}},
cap:'두 직선은 45°로 만나',
concept:[[R`직선의 방정식 (방향벡터)`,R`\(\frac{x-x_1}{u_1}=\frac{y-y_1}{u_2}\)의 방향벡터는 \((u_1,u_2)\)`,'p.152'],[R`두 직선이 이루는 각`,R`\(\cos\theta=\dfrac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}\)`,'p.158']],
hints:[R`부호 함정: \(1-y=\frac{y-1}{-1}\). 그래서 방향벡터는 (3, −1).`],
steps:[
[R`첫 번째 직선 방향벡터`,R`<p>\(1-y=\dfrac{y-1}{-1}\)이니 \(\dfrac{x-1}{3}=\dfrac{y-1}{-1}\) → \(\vec u=(3,-1)\).</p>`],
[R`두 번째 직선 방향벡터`,R`<p>\(y=-2x-3\): 기울기 −2 → \(x\)가 1 늘 때 \(y\)가 2 줄어 → \(\vec v=(1,-2)\).</p>`],
[R`cos → sin`,R`\[\cos\theta=\frac{|3\cdot1+(-1)(-2)|}{\sqrt{10}\sqrt5}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2}\Rightarrow\theta=45^\circ,\ \sin\theta=\frac{\sqrt2}{2}\]`]],
trap:R`\(1-y\)를 보고 방향벡터를 (3, 1)로 쓰면 틀려. 분모 꼴로 바꾸는 습관!`});

/* ---------- 학습지 (6) 벡터 ---------- */
A({id:'ws6-1',set:'ws6',no:'1',lv:2,tags:['벡터의 연산','위치벡터','좌표 잡기'],key:'③',
q:R`<p>그림과 같이 \(\overline{AB}=5,\ \overline{AC}=4,\ \angle C=90^\circ\)인 삼각형 ABC의 내부의 점 P가 \(\vec{PA}+4\vec{PB}+5\vec{PC}=\vec0\)를 만족시킨다. \(|\vec{AP}|\)의 값은?</p>`,
ch:[R`\(\frac{2\sqrt{85}}{5}\)`,R`\(\sqrt{14}\)`,R`\(\frac{6\sqrt{10}}{5}\)`,R`\(\frac{\sqrt{370}}{5}\)`,R`\(\frac{2\sqrt{95}}{5}\)`],ans:R`③ \(\frac{6\sqrt{10}}{5}\)`,
fig:{flat:true,box:[-3.8,1,-.7,4.6],p:{A:[0,4,0],B:[-3,0,0],C:[0,0,0],P:[-1.2,.4,0]},lp:{C:'se',B:'sw',P:'sw'},seg:[['A','B','e'],['B','C','e'],['C','A','e'],['A','P','k']]},
cap:'C(0,0), A(0,4), B(−3,0)',
concept:[[R`시점을 하나로 맞추기`,R`\(\vec{PA}=\vec{A}-\vec{P}\)처럼 모든 벡터를 "원점 기준 위치벡터"로 바꾸면 식이 일차방정식이 돼.`,'p.127'],[R`성분과 크기`,R`\(|(p,q)|=\sqrt{p^2+q^2}\)`,'p.133']],
given:[R`\(\overline{AB}=5,\ \overline{AC}=4,\ \angle C=90^\circ\) → \(\overline{BC}=3\)`,R`\(\vec{PA}+4\vec{PB}+5\vec{PC}=\vec0\)`],find:R`\(|\vec{AP}|\)`,
hints:[R`\(\vec{PA}=\vec A-\vec P\) 꼴로 다 바꾸면 \(\vec P=\frac{\vec A+4\vec B+5\vec C}{10}\).`],
steps:[
[R`P를 위치벡터로`,R`<p>각 벡터를 "끝 − 처음"으로:</p>\[(\vec A-\vec P)+4(\vec B-\vec P)+5(\vec C-\vec P)=\vec0\Rightarrow10\vec P=\vec A+4\vec B+5\vec C\]`],
[R`좌표 잡기`,R`<p>직각인 C를 원점으로: C(0, 0), A(0, 4), B(−3, 0). (\(\overline{BC}=\sqrt{25-16}=3\))</p>`],
[R`P의 좌표`,R`\[P=\frac{(0,4)+4(-3,0)+5(0,0)}{10}=\frac{(-12,\,4)}{10}=(-1.2,\ 0.4)\]`],
[R`답`,R`\[\vec{AP}=(-1.2,\ 0.4-4)=(-1.2,-3.6),\quad|\vec{AP}|=\sqrt{1.44+12.96}=\sqrt{14.4}=\frac{12}{\sqrt{10}}=\frac{6\sqrt{10}}{5}\]<span class="why">다른 방법: \(\vec{AP}=\frac{4\vec{AB}+5\vec{AC}}{10}\)으로 바꿔 크기를 내적으로 구해도 돼. \(\vec{AB}\cdot\vec{AC}=|\vec{AB}||\vec{AC}|\cos A=5\cdot4\cdot\frac45=16\).</span>`]],
trap:R`\(\vec{PA}=\vec P-\vec A\)로 쓰면 부호가 뒤집혀. "끝(A) − 처음(P)".`,
vary:R`계수(1, 4, 5)만 바꿔 나올 가능성이 커. 계수 합으로 나누는 것만 기억해: \(\vec P=\frac{a\vec A+b\vec B+c\vec C}{a+b+c}\).`});

A({id:'ws6-2',set:'ws6',no:'2',lv:3,tags:['벡터의 연산','내분점','원과 점 사이 거리','최대·최소'],key:'60',
q:R`<p>좌표평면에서 \(\overline{AB}=6,\ \overline{AD}=5\)인 직사각형 ABCD와 선분 AB를 지름으로 하는 원 C가 있다. 원 C 위의 점 P에 대하여 \(|3\vec{PA}+12\vec{PD}|\)의 최댓값과 최솟값을 각각 \(M, m\)이라 할 때, \(M-2m\)의 값을 구하시오.</p>`,
ans:'60',
fig:{flat:true,box:[-4.2,6.4,-7,1.2],p:{A:[0,0,0],B:[0,-6,0],C:[5,-6,0],D:[5,0,0],O:[0,-3,0],E:[4,0,0],P:[-2.4,-4.8,0]},lp:{A:'nw',B:'sw',C:'se',D:'ne',O:'w',E:'n',P:'sw'},curve:[[G.ell(0,-3,3,3),'e']],seg:[['A','B','e'],['B','C','e'],['C','D','e'],['D','A','e'],['P','E','k'],['O','E','a']]},
cap:'E: AD를 4 : 1로 내분 · P가 E에서 가장 멀 때',
concept:[[R`계수 묶기 (내분점)`,R`\(m\vec{PA}+n\vec{PD}=(m+n)\vec{PE}\), E는 AD를 \(n:m\)으로 내분하는 점`,'p.127'],[R`원 위의 점과 한 점 사이 거리`,R`최대 = (중심까지 거리) + \(r\), 최소 = (중심까지 거리) − \(r\) (점이 원 밖일 때)`,'']],
given:[R`\(\overline{AB}=6\) → 원 반지름 3, 중심 O(AB의 중점)`,R`\(\overline{AD}=5\)`],find:R`\(M-2m\)`,
hints:[R`\(3\vec{PA}+12\vec{PD}=15\cdot\dfrac{3\vec{PA}+12\vec{PD}}{15}=15\vec{PE}\). E는 AD 위의 어떤 점?`],
steps:[
[R`벡터 하나로 묶기`,R`<p>계수 합 \(3+12=15\):</p>\[3\vec{PA}+12\vec{PD}=15\cdot\frac{3\vec{PA}+12\vec{PD}}{15}=15\vec{PE},\qquad\vec E=\frac{3\vec A+12\vec D}{15}=\frac{\vec A+4\vec D}{5}\]<p>E는 선분 AD를 <b>4 : 1</b>로 내분하는 점 → \(\overline{AE}=4\).</p><span class="why">\(\frac{\vec A+4\vec D}{5}\)은 D 쪽 가중치가 4 → A에서 D쪽으로 \(\frac45\) 지점.</span>`],
[R`OE 거리`,R`<p>O는 AB의 중점 → \(\overline{AO}=3\). AO ⊥ AE (직사각형의 꼭짓점 A):</p>\[\overline{OE}=\sqrt{3^2+4^2}=5\]<p>\(5>3\)이니 E는 원 밖.</p>`],
[R`\(|\vec{PE}|\)의 최대·최소`,R`<p>최대 \(=5+3=8\), 최소 \(=5-3=2\). (P가 직선 OE 위에 있을 때)</p>`],
[R`답`,R`<p>\(M=15\cdot8=120\), \(m=15\cdot2=30\).</p>\[M-2m=120-60=60\]`]],
trap:R`\(\vec E=\frac{3\vec A+12\vec D}{15}\)에서 AE : ED를 3 : 12로 착각하지 마. 가중치가 큰 쪽(D)에 가까워: AE : ED = 12 : 3 = 4 : 1.`,
vary:R`계수를 \(|\vec{PA}+4\vec{PD}|\)처럼 바꾸면 E는 같고 곱하는 수만 5. 직사각형 크기를 바꾸면 OE가 바뀌어.`});

A({id:'ws6-3',set:'ws6',no:'3',lv:1,tags:['벡터의 평행','성분','크기'],key:'⑤',
q:R`<p>두 벡터 \(\vec a=(2,-1),\ \vec b=(-3,4)\)에 대하여 벡터 \(\vec c\)가 다음 조건을 만족시킨다.</p><div class="box">(가) 두 벡터 \(2\vec a+\vec b,\ \vec c\)는 서로 평행하다.<br>(나) \(|\vec c|=|\vec a-\vec b|\)</div><p>벡터 \(\vec c\)의 모든 성분의 곱은?</p>`,
ch:['12','14','16','18','20'],ans:'⑤ 20',
concept:[[R`벡터의 평행`,R`\(\vec c\parallel\vec v\) ⇔ \(\vec c=t\vec v\) (\(t\ne0\))`,'p.125'],[R`성분 계산`,R`성분끼리 더하고 빼고 실수배`,'p.133']],
steps:[
[R`\(2\vec a+\vec b\)`,R`<p>\(2(2,-1)+(-3,4)=(4-3,\,-2+4)=(1,2)\).</p>`],
[R`\(\vec c\)를 \(t\)로`,R`<p>평행하니 \(\vec c=t(1,2)=(t,2t)\).</p>`],
[R`크기 조건`,R`<p>\(\vec a-\vec b=(5,-5)\), \(|\vec a-\vec b|^2=50\).</p>\[|\vec c|^2=t^2+4t^2=5t^2=50\Rightarrow t^2=10\]`],
[R`답`,R`<p>성분의 곱 \(=t\cdot2t=2t^2=20\).</p><span class="why">\(t=\pm\sqrt{10}\) 둘 다 곱은 20으로 같아.</span>`]]});

A({id:'ws6-4',set:'ws6',no:'4',lv:2,tags:['내적','수직','크기'],key:'③',
q:R`<p>서로 수직인 두 벡터 \(\vec a,\vec b\)에 대하여 \(\vec a\cdot(\vec a-\vec b)+\vec b\cdot(\vec b-\vec a)=25,\ |\vec a||\vec a+\vec b|=15\)일 때, \(|\vec a||\vec b|\)의 값은?</p>`,
ch:['8','10','12','14','16'],ans:'③ 12',
concept:[[R`수직이면 내적 0`,R`\(\vec a\perp\vec b\) ⇔ \(\vec a\cdot\vec b=0\)`,'p.144'],[R`크기의 제곱 전개`,R`\(|\vec a+\vec b|^2=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2\)`,'p.142']],
steps:[
[R`첫 번째 식 전개`,R`\[|\vec a|^2-\vec a\cdot\vec b+|\vec b|^2-\vec a\cdot\vec b=|\vec a|^2+|\vec b|^2-2\vec a\cdot\vec b\]<p>수직 → \(\vec a\cdot\vec b=0\) → \(|\vec a|^2+|\vec b|^2=25\).</p>`],
[R`\(|\vec a+\vec b|\)`,R`\[|\vec a+\vec b|^2=|\vec a|^2+0+|\vec b|^2=25\Rightarrow|\vec a+\vec b|=5\]`],
[R`각각의 크기`,R`<p>\(|\vec a|\cdot5=15\) → \(|\vec a|=3\). \(|\vec b|^2=25-9=16\) → \(|\vec b|=4\).</p><p>\(|\vec a||\vec b|=12\).</p><span class="why">직각삼각형 3 : 4 : 5 모양이야.</span>`]]});

A({id:'ws6-5',set:'ws6',no:'5',lv:2,tags:['벡터의 평행','지름의 원주각','내적','좌표 잡기'],key:'⑤',
q:R`<p>그림과 같이 한 변의 길이가 4인 정삼각형 ABC와 선분 AC를 지름으로 하는 반원이 한 평면 위에 있다. 반원의 호 AC 위의 점 P가 \(\vec{AB}=k\vec{PC}\)를 만족시킬 때, \(k\times\vec{PA}\cdot\vec{PB}\)의 값은? (단, \(k\)는 상수이고, 반원의 호는 삼각형 ABC와 두 점 A, C에서만 만난다.)</p>`,
ch:['16','18','20','22','24'],ans:'⑤ 24',
fig:{flat:true,box:[-.8,5.8,-.8,4.2],p:{B:[0,0,0],C:[4,0,0],A:[2,3.464,0],P:[5,1.732,0],M:[3,1.732,0]},lp:{B:'sw',C:'s',A:'n',P:'e',M:'w'},curve:[[G.arc(3,1.732,2,-60,120),'e']],seg:[['A','B','k'],['B','C','e'],['C','A','e'],['P','C','k'],['P','A','a'],['P','B','a']]},
cap:'PC ∥ AB, ∠APC = 90°',
concept:[[R`평행한 벡터`,R`\(\vec{AB}=k\vec{PC}\) → 두 선분이 평행`,'p.125'],[R`지름의 원주각`,R`\(\angle APC=90^\circ\)`,'중학교'],[R`내적 (성분)`,R`\((a,b)\cdot(c,d)=ac+bd\)`,'p.141']],
hints:[R`PC ∥ AB이고 \(\angle APC=90^\circ\). 정삼각형이라 \(\angle ACP=\angle CAB=60^\circ\) (엇각) → \(\overline{PC}=4\cos60^\circ=2\).`],
steps:[
[R`P의 위치 (기하로)`,R`<p>PC ∥ AB → 엇각으로 \(\angle ACP=\angle BAC=60^\circ\).</p><p>AC가 지름이라 \(\angle APC=90^\circ\). 직각삼각형 APC에서</p>\[\overline{PC}=4\cos60^\circ=2,\qquad\overline{PA}=4\sin60^\circ=2\sqrt3\]`],
[R`\(k\) 구하기`,R`<p>\(|\vec{AB}|=4=|k|\cdot2\) → \(|k|=2\). 방향: \(\vec{AB}\)는 A에서 아래 왼쪽, \(\vec{PC}\)도 P에서 C로 아래 왼쪽 → 같은 방향, \(k=2\).</p>`],
[R`좌표로 확인`,R`<p>B(0,0), C(4,0), A(2, \(2\sqrt3\)). \(\vec{PC}=\frac12\vec{AB}=(-1,-\sqrt3)\) → P \(=C-(-1,-\sqrt3)=(5,\sqrt3)\).</p>`],
[R`내적`,R`\[\vec{PA}=(-3,\sqrt3),\quad\vec{PB}=(-5,-\sqrt3),\quad\vec{PA}\cdot\vec{PB}=15-3=12\]<p>\(k\times12=24\).</p>`]],
trap:R`\(k\)의 부호! 두 벡터가 같은 방향이면 양수, 반대 방향이면 음수.`,
vary:R`\(\vec{AB}=k\vec{PC}\) 대신 \(\vec{BC}=k\vec{PA}\)처럼 바꿀 수 있어. "평행 → 엇각 → 지름의 원주각" 순서.`});

A({id:'ws6-6',set:'ws6',no:'6',lv:2,tags:['내적','중점','최대·최소'],key:'③',
q:R`<p>좌표평면에 \(\overline{AB}=\overline{AC}=5,\ \overline{BC}=8\)인 이등변삼각형 ABC가 있다. 점 A를 중심으로 하고 선분 BC에 접하는 원을 C라 할 때, 원 C 위를 움직이는 점 P에 대하여 \(\vec{PB}\cdot\vec{PC}\)의 최댓값은?</p>`,
ch:['12','16','20','24','28'],ans:'③ 20',
fig:{flat:true,box:[-5,5,-1,6.6],p:{A:[0,3,0],B:[-4,0,0],C:[4,0,0],M:[0,0,0],P:[0,6,0]},lp:{B:'sw',C:'se',M:'s',P:'n'},curve:[[G.ell(0,3,3,3),'e']],seg:[['A','B','e'],['A','C','e'],['B','C','e'],['P','M','k'],['P','B','a'],['P','C','a']]},
cap:'M = BC의 중점 · PM이 가장 길 때',
concept:[[R`중점을 이용한 내적`,R`M이 BC의 중점이면 \(\vec{PB}\cdot\vec{PC}=|\vec{PM}|^2-|\vec{MB}|^2\)`,'p.141'],[R`원 위의 점과 한 점 사이 최대 거리`,R`(중심까지 거리) + \(r\)`,'']],
hints:[R`\(\vec{PB}=\vec{PM}+\vec{MB}\), \(\vec{PC}=\vec{PM}-\vec{MB}\) (\(\vec{MC}=-\vec{MB}\)). 곱하면 합차공식!`],
steps:[
[R`삼각형 정보`,R`<p>BC의 중점 M. 이등변이라 AM ⊥ BC, \(\overline{AM}=\sqrt{25-16}=3\).</p><p>원은 BC에 접하니 반지름 = A에서 BC까지 거리 = 3.</p>`],
[R`내적을 PM으로`,R`\[\vec{PB}\cdot\vec{PC}=(\vec{PM}+\vec{MB})\cdot(\vec{PM}-\vec{MB})=|\vec{PM}|^2-|\vec{MB}|^2=|\vec{PM}|^2-16\]`],
[R`PM의 최댓값`,R`<p>M은 원 위의 점(접점)이야. 원 위의 두 점 사이 거리 최대 = 지름 = 6.</p><span class="why">\(\overline{AM}=3=r\)이라 M이 원 위에 있어. 중심까지 거리 + r = 3 + 3 = 6과 같은 결과.</span>`],
[R`답`,R`<p>\(36-16=20\).</p>`]],
trap:R`좌표로 P\((3\cos t, 3+3\sin t)\)를 넣어도 되지만 계산이 길어. 중점 공식이 훨씬 빨라.`,
vary:R`최솟값을 물으면 \(\overline{PM}=0\) (P = M) → \(-16\).`});

A({id:'ws6-7',set:'ws6',no:'7',lv:3,tags:['내적','원의 벡터방정식','접선','점과 직선 사이 거리'],key:'②',
q:R`<p>좌표평면 위의 세 점 O(0, 0), A(0, 1), B(4, 5)에 대하여 \((\vec{OP}-\vec{OA})\cdot(\vec{OP}-\vec{OB})=0\)을 만족시키는 점 P가 나타내는 도형을 \(S\)라 하자. 0이 아닌 실수 \(t\)에 대하여 직선 \(x-1=\frac{y}{t}\)가 도형 \(S\)와 오직 한 점에서 만나도록 하는 모든 실수 \(t\)의 값의 곱은?</p>`,
ch:[R`\(-\frac18\)`,R`\(-\frac17\)`,R`\(-\frac16\)`,R`\(-\frac15\)`,R`\(-\frac14\)`],ans:R`② \(-\frac17\)`,
fig:{flat:true,box:[-2,6.4,-1.6,6.6],p:{A:[0,1,0],B:[4,5,0],K:[2,3,0],_T:[1,0,0],_T2:[2.4,.2,0]},lp:{A:'w',K:'e'},curve:[[G.ell(2,3,2.828,2.828),'e']],seg:[['A','B','a'],[[-1.6,2.6,0],[2.6,-1.6,0],'k'],[[-1.5,-.357,0],[6.4,.771,0],'k']],lab:{'(1,0)':[1,-.9,0]}},
cap:'S = AB를 지름으로 하는 원 · 두 접선 (t = −1, 1/7)',
concept:[[R`원의 벡터방정식`,R`\((\vec p-\vec a)\cdot(\vec p-\vec b)=0\) ⇔ \(\vec{AP}\perp\vec{BP}\) ⇔ P는 AB를 지름으로 하는 원 위`,'p.148'],[R`원과 직선이 한 점에서 만남`,R`(중심과 직선 사이 거리) = 반지름 (접선)`,'수학 상'],[R`점과 직선 사이 거리`,R`\(\dfrac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}\)`,'수학 상']],
given:[R`\(\vec{AP}\cdot\vec{BP}=0\)`,R`직선 \(y=t(x-1)\): 점 (1, 0)을 지나고 기울기 \(t\)`],find:R`가능한 모든 \(t\)의 곱`,
hints:[R`\(\vec{OP}-\vec{OA}=\vec{AP}\). 내적 0 → \(\angle APB=90^\circ\) → 원!`],
steps:[
[R`도형 S`,R`<p>\(\vec{OP}-\vec{OA}=\vec{AP}\), \(\vec{OP}-\vec{OB}=\vec{BP}\). \(\vec{AP}\cdot\vec{BP}=0\) → AP ⊥ BP → P는 AB를 지름으로 하는 원 위 (A, B 포함).</p><p>중심 (2, 3), 반지름 \(\frac12\overline{AB}=\frac12\sqrt{16+16}=2\sqrt2\).</p>`],
[R`직선 정리`,R`<p>\(x-1=\frac yt\) → \(y=t(x-1)\) → \(tx-y-t=0\).</p>`],
[R`접할 조건`,R`\[\frac{|2t-3-t|}{\sqrt{t^2+1}}=2\sqrt2\Rightarrow(t-3)^2=8(t^2+1)\]\[t^2-6t+9=8t^2+8\Rightarrow7t^2+6t-1=0\]`],
[R`답`,R`<p>판별식 \(36+28>0\)이라 서로 다른 두 실근 (\(t=\frac17,\ -1\)), 둘 다 0이 아님.</p><p>근과 계수의 관계: 곱 \(=-\frac17\).</p>`]],
trap:R`원 위의 점 A, B도 \(\vec{AP}\cdot\vec{BP}=0\)을 만족해 (영벡터). S는 원 전체야.`,
vary:R`점 A, B를 바꾸거나 직선이 지나는 점을 바꿔도 "원 → 거리 = 반지름 → 이차방정식 → 근과 계수"는 같아.`});

/* ---------- 학습지 (7) 25년 11월 수능 ---------- */
A({id:'ws7-23',set:'ws7',no:'23',lv:1,tags:['벡터의 성분'],key:'③',
q:R`<p>두 벡터 \(\vec a=(4,1),\ \vec b=(-1,-1)\)에 대하여 \(\vec a+\vec b\)의 모든 성분의 합은? [2점]</p>`,ch:['1','2','3','4','5'],ans:'③ 3',
concept:[[R`벡터의 덧셈 (성분)`,R`같은 자리끼리 더해`,'p.133']],
steps:[[R`계산`,R`<p>\(\vec a+\vec b=(4-1,\ 1-1)=(3,0)\) → 성분의 합 \(3+0=3\).</p>`]]});

A({id:'ws7-25',set:'ws7',no:'25',lv:1,tags:['대칭이동','두 점 사이 거리'],key:'⑤',
q:R`<p>좌표공간의 점 A\(\left(3,-\frac32,-2\right)\)를 \(yz\)평면에 대하여 대칭이동한 점을 B, 점 A를 원점에 대하여 대칭이동한 점을 C라 할 때, 선분 BC의 길이는? [3점]</p>`,
ch:[R`\(\sqrt{21}\)`,R`\(\sqrt{22}\)`,R`\(\sqrt{23}\)`,R`\(2\sqrt6\)`,'5'],ans:'⑤ 5',
concept:[[R`대칭이동`,R`\(yz\)평면: \(x\)만 부호 반대 / 원점: 모두 부호 반대`,'p.92']],
steps:[
[R`B와 C`,R`<p>B\(\left(-3,-\frac32,-2\right)\), C\(\left(-3,\frac32,2\right)\).</p>`],
[R`거리`,R`\[\overline{BC}=\sqrt{0^2+3^2+4^2}=5\]`]]});

A({id:'ws7-27',set:'ws7',no:'27',lv:2,tags:['정사영','원기둥','넓이'],key:'④',
q:R`<p>지름의 길이가 5인 두 원 \(C_1, C_2\)를 두 밑면으로 하는 원기둥이 있고, 원 \(C_1\) 위의 \(\overline{AB}=5\)인 두 점 A, B와 원 \(C_2\) 위의 \(\overline{CD}=3\)인 두 점 C, D에 대하여 \(\overline{AD}=\overline{BC}\)이다. 점 D에서 원 \(C_1\)을 포함하는 평면에 내린 수선의 발을 H라 하자. 사각형 ABCD의 넓이가 삼각형 ABH의 넓이의 4배일 때, 이 원기둥의 높이는? [3점]</p>`,
ch:[R`\(3\sqrt2\)`,R`\(\sqrt{19}\)`,R`\(2\sqrt5\)`,R`\(\sqrt{21}\)`,R`\(\sqrt{22}\)`],ans:R`④ \(\sqrt{21}\)`,
fig:{p:{A:[-2.5,0,0],B:[2.5,0,0],H:[-1.5,2,0],"C'":[1.5,2,0],D:[-1.5,2,4.583],C:[1.5,2,4.583]},
 circ:[{c:[0,0,0],n:[0,0,1],r:2.5,s:'e'},{c:[0,0,4.583],n:[0,0,1],r:2.5,s:'e'}],poly:[[['A','B','C','D'],'fa'],[['A','B',"C'",'H'],'fb']],
 seg:[[[-2.5,0,0],[-2.5,0,4.583],'h'],[[2.5,0,0],[2.5,0,4.583],'h'],['A','B','e'],['B','C','k'],['C','D','k'],['D','A','k'],['A','H','e'],['B','H','e'],['D','H','a'],['C',"C'",'a'],['H',"C'",'a'],['B',"C'",'a']]},
cap:'□ABCD의 정사영 = □ABC′H',
concept:[[R`정사영의 넓이`,R`\(S'=S\cos\theta\)`,'p.84'],[R`원의 현`,R`중심에서 현까지 거리 \(=\sqrt{r^2-(\text{현}/2)^2}\)`,'중학교']],
hints:[R`AB = 5 = 지름. C, D를 아래 평면에 내린 C′, H는 원 \(C_1\) 위. AD = BC → AH = BC′ → □ABC′H는 등변사다리꼴.`,R`□ABCD를 아래 평면에 정사영하면 □ABC′H.`],
steps:[
[R`아래 사다리꼴`,R`<p>원 반지름 2.5, 길이 3인 현 HC′까지 중심에서 거리 \(=\sqrt{2.5^2-1.5^2}=2\). AB는 지름(중심을 지나) → 사다리꼴 높이 2.</p>\[\square ABC'H=\frac{5+3}{2}\times2=8,\qquad\triangle ABH=\frac12\times5\times2=5\]`],
[R`□ABCD 넓이`,R`<p>조건: \(\square ABCD=4\times5=20\).</p>`],
[R`□ABCD의 높이`,R`<p>□ABCD도 등변사다리꼴 (AB ∥ CD, AD = BC). 높이를 \(d\)라 하면 \(\frac{5+3}{2}d=20\) → \(d=5\).</p><p>사다리꼴의 높이는 (CD에서 AB까지 수직 거리) = \(\sqrt{2^2+h^2}\) (밑면에서 가로 2, 세로 원기둥 높이 \(h\)).</p>`],
[R`높이 h`,R`\[\sqrt{4+h^2}=5\Rightarrow h^2=21\Rightarrow h=\sqrt{21}\]<span class="why">정사영으로 확인: \(\cos\theta=\frac{8}{20}=\frac25=\frac{2}{5}\) (밑면 높이 2 / 실제 높이 5) ✓</span>`]],
vary:R`CD 길이, "4배" 비율, 지름을 바꿀 수 있어. 예: 4배 → 2배면 □ABCD = 10, \(\sqrt{4+h^2}=\frac{10}{4}\) → \(h^2=\frac94\).`});

A({id:'ws7-28',set:'ws7',no:'28',lv:3,tags:['삼수선 정리','정사영','구','수직인 두 평면'],key:'④',
q:R`<p>\(\overline{AB}=\overline{CD}=4,\ \overline{BC}=\overline{BD}=2\sqrt5\)인 사면체 ABCD가 있고, 점 A에서 직선 CD에 내린 수선의 발 H에 대하여 두 평면 ABH와 BCD는 서로 수직이고 \(\overline{AH}=4\)이다. 삼각형 ABH의 무게중심을 G라 하고, 점 G를 중심으로 하고 평면 ACD에 접하는 구를 \(S\)라 하자. \(\angle APG=\frac{\pi}{2}\)인 구 \(S\) 위의 모든 점 P가 나타내는 도형을 \(T\)라 할 때, 도형 \(T\)의 평면 ABC 위로의 정사영의 넓이는? [4점]</p>`,
ch:[R`\(\frac{\pi}{7}\)`,R`\(\frac{\pi}{6}\)`,R`\(\frac{\pi}{5}\)`,R`\(\frac{\pi}{4}\)`,R`\(\frac{\pi}{3}\)`],ans:R`④ \(\frac{\pi}{4}\)`,
fig:{p:{A:[0,2,3.464],B:[0,4,0],C:[2,0,0],D:[-2,0,0],H:[0,0,0],G:[0,2,1.155],"A'":[0,2,0]},
 sph:[{c:[0,2,1.155],r:1.155}],circ:[{c:[0,2,1.732],n:[0,0,1],r:1,s:'k'}],
 seg:[['A','B','e'],['A','C','e'],['A','D','e'],['B','C','e'],['B','D','e'],['C','D','e'],['A','H','e'],['B','H','h'],['A',"A'",'a']]},
cap:'T(빨간 원)는 평면 BCD와 평행',
concept:[[R`삼수선의 정리`,R`수직 관계를 옮겨 주는 도구`,'p.78'],[R`정사영의 넓이`,R`\(S'=S\cos\theta\)`,'p.84'],[R`두 평면이 이루는 각 = 넓이 비`,R`\(\cos\theta=\dfrac{\text{정사영 넓이}}{\text{원래 넓이}}\)`,'p.84']],
hints:[R`평면 ABH ⊥ 평면 BCD, AH ⊥ CD → 삼수선으로 BH ⊥ CD. BC = BD니까 H는 CD의 중점.`,R`△ABH는 한 변 4인 정삼각형! 평면 ACD ⊥ 평면 ABH → 구의 반지름 = G에서 AH까지 거리. \(\angle APG=90^\circ\)인 P는 원을 그려.`],
steps:[
[R`H는 CD의 중점`,R`<p>A에서 평면 BCD에 내린 수선의 발 A′은 BH 위 (두 평면 ABH ⊥ BCD). AA′ ⊥ 평면, AH ⊥ CD → 삼수선으로 A′H ⊥ CD, 즉 BH ⊥ CD.</p><p>BC = BD인 이등변삼각형에서 꼭짓점 B의 수선의 발 → H는 CD의 중점: \(\overline{CH}=2\), \(\overline{BH}=\sqrt{20-4}=4\).</p>`],
[R`정삼각형 ABH`,R`<p>AB = AH = BH = 4 → 정삼각형. G는 무게중심 = 내심, \(\overline{AG}=\frac23\cdot2\sqrt3=\frac{4\sqrt3}{3}\).</p>`],
[R`구의 반지름`,R`<p>CD ⊥ BH, CD ⊥ AH → CD ⊥ 평면 ABH → 평면 ACD ⊥ 평면 ABH (교선 AH).</p><p>그래서 G에서 평면 ACD까지 거리 = G에서 직선 AH까지 거리 = 내접원 반지름 \(r=\frac{2\sqrt3}{3}\). 즉 \(\overline{AG}=2r\).</p>`],
[R`도형 T`,R`<p>\(\overline{GP}=r\), \(\overline{AG}=2r\), \(\angle APG=90^\circ\) → \(\overline{AP}=\sqrt3r\).</p><p>P에서 AG까지 거리 \(=\dfrac{\overline{AP}\cdot\overline{GP}}{\overline{AG}}=\dfrac{\sqrt3r\cdot r}{2r}=\dfrac{\sqrt3}{2}r=1\).</p><p>T는 AG를 축으로 하는 반지름 1인 원 (넓이 \(\pi\)), 원의 평면 ⊥ AG.</p>`],
[R`T의 평면 방향`,R`<p>AG는 정삼각형 ABH에서 A의 높이 위 → AG ⊥ BH, 그리고 AG는 평면 ABH 안 → AG ⊥ 평면 BCD (AA′와 같은 직선). 그래서 T의 평면 ∥ 평면 BCD.</p>`],
[R`평면 ABC와 BCD가 이루는 각`,R`<p>△ABC: AB = 4, AC = BC = \(2\sqrt5\) → 넓이 \(=\frac12\cdot4\cdot\sqrt{20-4}=8\).</p><p>A의 정사영 A′(BH의 중점) → △A′BC 넓이 \(=\frac12\cdot\overline{BA'}\cdot\overline{CH}=\frac12\cdot2\cdot2=2\).</p>\[\cos\theta=\frac28=\frac14\]`],
[R`답`,R`<p>\(\pi\times\frac14=\frac{\pi}{4}\).</p>`]],
trap:R`T를 구 S 전체로 착각하지 말 것. \(\angle APG=90^\circ\) 조건 때문에 원(곡선)이야.`,
vary:R`마지막 날 여유 있을 때만. "삼수선으로 수직 찾기 → 정삼각형 발견 → 두 평면 각은 넓이 비" 흐름은 다른 문제에도 그대로 쓰여.`});

A({id:'ws7-30',set:'ws7',no:'30',lv:3,tags:['내적','지름의 원주각','좌표 잡기'],key:'221',
q:R`<p>좌표평면에서 길이가 \(10\sqrt2\)인 선분 AB를 지름으로 하는 원 위의 두 점 P, Q가 \((\vec{PA}+\vec{PB})\cdot(\vec{PQ}+\vec{PB})=2|\vec{PQ}|^2\)을 만족시킨다. \(|\vec{PB}|=14\)일 때, \(|\vec{PA}\cdot\vec{QB}|=\frac{q}{p}\)이다. \(p+q\)의 값을 구하시오. (단, \(|\vec{QB}|>0\)이고, \(p\)와 \(q\)는 서로소인 자연수이다.) [4점]</p>`,
ans:'221',
fig:{flat:true,box:[-2,16,-6,9],p:{P:[0,0,0],B:[14,0,0],A:[0,2,0],Q:[13.44,3.92,0],K:[7,1,0]},lp:{P:'sw',B:'se',A:'nw',Q:'ne',K:'s'},curve:[[G.ell(7,1,7.071,7.071),'e']],seg:[['P','A','k'],['P','B','k'],['A','B','a'],['P','Q','e'],['Q','B','e']]},
cap:'P를 원점으로 · ∠APB = 90°',
concept:[[R`지름의 원주각`,R`AB가 지름 → \(\angle APB=90^\circ\)`,'중학교'],[R`성분으로 내적`,R`좌표를 잡으면 조건식이 방정식이 돼`,'p.141'],[R`원의 방정식`,R`세 점을 지나는 원`,'수학 상']],
hints:[R`\(|\vec{PA}|=\sqrt{200-196}=2\). P를 원점, PB를 \(x\)축으로.`,R`원: P, A, B를 지나 → \(x^2+y^2=14x+2y\). Q\((x,y)\)로 조건을 성분으로.`],
steps:[
[R`PA 길이`,R`<p>AB가 지름 → \(\angle APB=90^\circ\) → \(\overline{PA}=\sqrt{(10\sqrt2)^2-14^2}=\sqrt{200-196}=2\).</p>`],
[R`좌표 잡기`,R`<p>P(0,0), B(14,0), A(0,2). 원은 이 세 점을 지나: 중심 (7,1) → \(x^2+y^2=14x+2y\).</p>`],
[R`조건을 성분으로`,R`<p>Q\((x,y)\). \(\vec{PA}+\vec{PB}=(14,2)\), \(\vec{PQ}+\vec{PB}=(x+14,y)\).</p>\[14(x+14)+2y=2(x^2+y^2)=2(14x+2y)\Rightarrow14x+196+2y=28x+4y\Rightarrow7x+y=98\]`],
[R`Q 찾기`,R`<p>원 위: \(x^2+y^2=14x+2y=2(7x+y)=196\). \(y=98-7x\) 대입:</p>\[x^2+(98-7x)^2=196\Rightarrow50x^2-1372x+9408=0\Rightarrow(x-14)(25x-336)=0\]<p>\(x=14\)이면 Q = B (\(|\vec{QB}|=0\)) → 제외. Q\(\left(\frac{336}{25},\frac{98}{25}\right)\).</p>`],
[R`답`,R`\[\vec{QB}=\left(14-\tfrac{336}{25},\ -\tfrac{98}{25}\right)=\left(\tfrac{14}{25},-\tfrac{98}{25}\right),\quad\vec{PA}\cdot\vec{QB}=0+2\cdot\left(-\tfrac{98}{25}\right)=-\tfrac{196}{25}\]<p>\(\frac{q}{p}=\frac{196}{25}\) → \(p+q=221\).</p>`]],
vary:R`\(|\vec{PB}|\) 값을 바꾸거나 오른쪽을 \(3|\vec{PQ}|^2\)로 바꿀 수 있어. 흐름: 지름 → 직각 → P를 원점으로 좌표 → 조건을 성분으로.`});
}
