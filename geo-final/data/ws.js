/* 학습지 (1) 이차곡선 · (2) 평가원·수능 · (3) 접선 */
{const R=G.R,A=G.add.bind(G);

A({id:'ws1-1',set:'ws1',no:'1',lv:1,tags:['포물선','준선','평행이동'],key:'⑤',
q:R`<p>두 포물선 \(y^2+12a=12x\), \((y-1)^2=-8x\)의 준선이 일치할 때, 상수 \(a\)의 값은?</p>`,
ch:['1','2','3','4','5'],ans:R`⑤ 5`,
concept:[[R`포물선 \(y^2=4px\)`,R`초점 \((p,0)\), 준선 \(x=-p\). 꼭짓점은 원점.`,'교과서 Ⅰ'],[R`평행이동`,R`\((y-n)^2=4p(x-m)\)은 \(y^2=4px\)를 \(x\)축으로 \(m\), \(y\)축으로 \(n\)만큼 옮긴 것. 꼭짓점 \((m,n)\), 준선 \(x=m-p\).`,'교과서 Ⅰ']],
given:[R`포물선 ① \(y^2+12a=12x\)`,R`포물선 ② \((y-1)^2=-8x\)`,R`두 준선이 같은 직선`],find:R`\(a\)`,
hints:[R`두 식을 모두 \((y-n)^2=4p(x-m)\) 꼴로 바꿔. 그러면 \(p\)와 꼭짓점이 보여.`],
steps:[
[R`포물선 ①을 표준형으로 바꾸기`,R`<p>\(y^2+12a=12x\)에서 \(12a\)를 오른쪽으로 넘기면</p>\[y^2=12x-12a=12(x-a)\]<p>\(12=4p\)이니까 \(p=3\), 꼭짓점은 \((a,0)\).</p><span class="why">왜? \(y^2=12x\)를 \(x\)축 방향으로 \(a\)만큼 평행이동한 모양이야. 괄호 안이 \(x-a\)이면 오른쪽으로 \(a\)만큼 간 거야.</span>`],
[R`포물선 ①의 준선`,R`<p>\(y^2=12x\)의 준선은 \(x=-3\). 이걸 오른쪽으로 \(a\)만큼 옮기면</p>\[x=a-3\]`],
[R`포물선 ②의 준선`,R`<p>\((y-1)^2=-8x=4\cdot(-2)\cdot x\) → \(p=-2\). 꼭짓점 \((0,1)\).</p><p>\(y^2=-8x\)의 준선은 \(x=-p=2\). \(y\)축 방향으로 1만큼 옮겨도 세로선 \(x=2\)는 그대로야.</p><span class="why">왜? 준선 \(x=2\)는 세로 직선이라 위아래로 움직여도 변하지 않아.</span>`],
[R`두 준선이 같다`,R`\[a-3=2\quad\Rightarrow\quad a=5\]`]],
trap:R`\(p\)가 음수면 포물선은 왼쪽으로 열리고, 준선은 오른쪽(\(x=-p>0\))에 있어. 부호를 꼭 확인해.`,
vary:R`준선 대신 "초점이 일치할 때"로 바꿀 수 있어: ①의 초점 \((a+3,0)\), ②의 초점 \((-2,1)\). \(y\)좌표가 다르니 그 경우는 불가능하다는 것까지 생각해 봐.`});

A({id:'ws1-2',set:'ws1',no:'2',lv:2,tags:['포물선의 정의','평행이동','사다리꼴'],key:'②',
q:R`<p>포물선 \(y^2=4(x-3)\)의 초점을 \(F_1\), 포물선 \(y^2=-12(x+3)\)의 초점을 \(F_2\)라 하자. 양수 \(k\)에 대하여 직선 \(y=k\)가 두 포물선과 만나는 점을 각각 P, Q라 하자. 사각형 \(PQF_2F_1\)의 둘레의 길이가 \(\frac{92}{3}\)일 때, 사각형 \(PQF_2F_1\)의 넓이는?</p>`,
ch:['40',R`\(\frac{128}{3}\)`,R`\(\frac{136}{3}\)`,'48',R`\(\frac{152}{3}\)`],ans:R`② \(\frac{128}{3}\)`,
fig:{flat:true,box:[-10,10,-6,7],p:{P:[7,4,0],Q:[-4.333,4,0],F1:[4,0,0],F2:[-6,0,0]},lp:{F1:'s',F2:'s',Q:'nw'},curve:[[G.par(3,0,1,-6.5,6.5),'e'],[G.par(-3,0,-3,-7,7),'e']],poly:[[['P','Q','F2','F1'],'fa']],seg:[['P','Q','k'],['Q','F2','k'],['P','F1','k'],['F2','F1','k'],[[2,-6,0],[2,7,0],'a'],[[0.02,-6,0],[0.02,7,0],'a'],['P',[2,4,0],'a']]},
cap:'파란 점선 = 두 준선 (x=2, x=0)',
concept:[[R`포물선의 정의`,R`포물선 위의 점에서 <b>초점까지 거리 = 준선까지 거리</b>.`,'교과서 Ⅰ'],[R`평행이동한 포물선`,R`\(y^2=4p(x-m)\): 초점 \((m+p,0)\), 준선 \(x=m-p\).`,'교과서 Ⅰ']],
given:[R`\(y^2=4(x-3)\): \(p=1\), 꼭짓점 \((3,0)\)`,R`\(y^2=-12(x+3)\): \(p=-3\), 꼭짓점 \((-3,0)\)`,R`P, Q는 직선 \(y=k\) 위`,R`둘레 \(=\frac{92}{3}\)`],find:R`사각형 \(PQF_2F_1\)의 넓이`,
hints:[R`\(\overline{PF_1}\), \(\overline{QF_2}\)를 직접 구하지 말고 <b>준선까지의 거리</b>로 바꿔.`,R`PQ와 \(F_2F_1\)이 둘 다 가로선이야 → 사다리꼴. 높이는 \(k\).`],
steps:[
[R`초점과 준선 찾기`,R`<p>\(y^2=4(x-3)\): \(4p=4\)라서 \(p=1\). 초점 \(F_1(4,0)\), 준선 \(x=2\).</p><p>\(y^2=-12(x+3)\): \(4p=-12\)라서 \(p=-3\). 초점 \(F_2(-6,0)\), 준선 \(x=0\).</p><span class="why">초점 = (꼭짓점 \(x\)좌표 + \(p\)), 준선 = (꼭짓점 \(x\)좌표 − \(p\)).</span>`],
[R`정의로 두 변을 바꾸기`,R`<p>P의 \(x\)좌표를 \(x_P\), Q의 \(x\)좌표를 \(x_Q\)라 하면</p>\[\overline{PF_1}=x_P-2,\qquad \overline{QF_2}=0-x_Q=-x_Q\]<span class="why">왜? 포물선 위의 점은 초점까지 거리와 준선까지 거리가 같아. P에서 준선 \(x=2\)까지 가로 거리는 \(x_P-2\), Q에서 준선 \(x=0\)까지는 \(-x_Q\)(Q는 왼쪽에 있어서 \(x_Q<0\)).</span>`],
[R`둘레 식 세우기`,R`<p>\(\overline{PQ}=x_P-x_Q\), \(\overline{F_2F_1}=4-(-6)=10\). 그래서</p>\[(x_P-2)+(x_P-x_Q)+(-x_Q)+10=2(x_P-x_Q)+8=\frac{92}{3}\]\[x_P-x_Q=\frac{34}{3}\]`],
[R`\(k\) 구하기`,R`<p>\(y=k\)를 대입: \(x_P=\frac{k^2}{4}+3\), \(x_Q=-\frac{k^2}{12}-3\).</p>\[x_P-x_Q=\frac{k^2}{4}+\frac{k^2}{12}+6=\frac{k^2}{3}+6=\frac{34}{3}\]<p>\(\frac{k^2}{3}=\frac{16}{3}\) → \(k^2=16\) → \(k=4\).</p>`],
[R`사다리꼴 넓이`,R`<p>PQ ∥ \(F_2F_1\) (둘 다 가로선)이니까 사다리꼴이고, 높이는 \(k=4\).</p>\[\frac{1}{2}\left(\frac{34}{3}+10\right)\times4=\frac12\cdot\frac{64}{3}\cdot4=\frac{128}{3}\]`]],
trap:R`\(\overline{QF_2}\)를 \(x_Q\)로 쓰면 음수가 나와. 거리는 항상 양수: \(-x_Q\).`,
vary:R`둘레 값을 바꾸면 \(k\)만 바뀌어. 예: 둘레가 32면 \(2(x_P-x_Q)=24\), \(\frac{k^2}{3}=6\), \(k=3\sqrt2\).`});

A({id:'ws1-3',set:'ws1',no:'3',lv:2,tags:['타원의 정의','수직이등분선'],key:'②',
q:R`<p>\(x\)좌표가 음수인 점 F를 한 초점으로 하는 타원 \(\frac{x^2}{25}+\frac{y^2}{9}=1\) 위의 제1사분면의 점 P에 대하여 \(\overline{PF}+\overline{PO}=10\)이다. 점 P의 \(y\)좌표는? (단, 점 O는 원점이다.)</p>`,
ch:[R`\(\frac{6\sqrt5}{5}\)`,R`\(\frac{3\sqrt{21}}{5}\)`,R`\(\frac{3\sqrt{22}}{5}\)`,R`\(\frac{3\sqrt{23}}{5}\)`,R`\(\frac{6\sqrt6}{5}\)`],ans:R`② \(\frac{3\sqrt{21}}{5}\)`,
fig:{flat:true,box:[-6,6,-3.8,4],p:{F:[-4,0,0],"F'":[4,0,0],O:[0,0,0],P:[2,2.75,0]},lp:{F:'s',"F'":'s',O:'sw'},curve:[[G.ell(0,0,5,3),'e']],seg:[['P','F','k'],['P','O','k'],['P',"F'",'a'],[[2,-3.8,0],[2,4,0],'a']]},
cap:'P는 OF′의 수직이등분선 x=2 위',
concept:[[R`타원의 정의`,R`\(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\) 위의 점은 \(\overline{PF}+\overline{PF'}=2a\).`,'교과서 Ⅰ'],[R`초점`,R`\(c^2=a^2-b^2\)`,'교과서 Ⅰ'],[R`수직이등분선`,R`두 점에서 거리가 같은 점은 그 두 점을 잇는 선분의 수직이등분선 위에 있어.`,'']],
given:[R`\(a=5,\ b=3\)`,R`F는 왼쪽 초점`,R`\(\overline{PF}+\overline{PO}=10\)`],find:R`P의 \(y\)좌표`,
hints:[R`\(10=2a\)야. 타원의 정의 \(\overline{PF}+\overline{PF'}=10\)과 비교해 봐.`],
steps:[
[R`초점 구하기`,R`<p>\(c^2=25-9=16\) → \(c=4\). F\((-4,0)\), 다른 초점 F′\((4,0)\).</p>`],
[R`정의와 조건 비교`,R`<p>타원의 정의: \(\overline{PF}+\overline{PF'}=2a=10\).</p><p>조건: \(\overline{PF}+\overline{PO}=10\).</p><p>두 식을 빼면 \(\overline{PF'}=\overline{PO}\).</p>`],
[R`P의 위치`,R`<p>P는 O\((0,0)\)와 F′\((4,0)\)에서 거리가 같으니 선분 OF′의 수직이등분선 \(x=2\) 위에 있어.</p>`],
[R`\(y\)좌표 계산`,R`<p>타원에 \(x=2\) 대입:</p>\[\frac{4}{25}+\frac{y^2}{9}=1\Rightarrow y^2=9\cdot\frac{21}{25}\Rightarrow y=\frac{3\sqrt{21}}{5}\ (y>0)\]`]],
trap:R`10을 보고 "장축 길이"임을 떠올리는 게 핵심. 그냥 거리 공식으로 풀면 계산이 매우 복잡해져.`,
vary:R`\(\overline{PF}+\overline{PO}\) 대신 \(\overline{PF}+\overline{PA}=10\) (A는 다른 점)으로 바꾸면 "\(\overline{PF'}=\overline{PA}\)" → P는 F′A의 수직이등분선 위.`});

A({id:'ws1-4',set:'ws1',no:'4',lv:3,tags:['타원의 정의','지름의 원주각','피타고라스'],key:'③',
q:R`<p>\(0\lt k\lt 4\)인 상수 \(k\)에 대하여 두 초점이 F, F′인 타원 \(\frac{x^2}{16}+\frac{y^2}{k^2}=1\)과 두 점 F, F′을 지름의 양 끝점으로 하는 원 \(x^2+y^2=k^2\)이 있다. 타원 위의 제1사분면의 점 P에 대하여 선분 PF′이 원과 만나는 점 중 F′이 아닌 점을 Q라 하자. \(\overline{QF'}=5\)일 때, 삼각형 PF′F의 넓이는? (단, \(\overline{PF}<\overline{PF'}\))</p>`,
ch:[R`\(2\sqrt7\)`,R`\(\frac{7\sqrt7}{3}\)`,R`\(\frac{8\sqrt7}{3}\)`,R`\(3\sqrt7\)`,R`\(\frac{10\sqrt7}{3}\)`],ans:R`③ \(\frac{8\sqrt7}{3}\)`,
fig:{flat:true,box:[-5,5,-3.4,3.6],p:{"F'":[-2.828,0,0],F:[2.828,0,0],P:[1.886,2.495,0],Q:[1.592,2.339,0],O:[0,0,0]},lp:{"F'":'sw',F:'se',Q:'w',P:'ne',O:'s'},curve:[[G.ell(0,0,4,2.828),'e'],[G.ell(0,0,2.828,2.828),'e2']],seg:[["F'",'P','k'],['P','F','k'],["F'",'F','e'],['Q','F','a']]},
cap:'∠F′QF = 90° (지름의 원주각)',
concept:[[R`타원의 정의`,R`\(\overline{PF}+\overline{PF'}=2a=8\)`,'교과서 Ⅰ'],[R`타원의 초점`,R`\(c^2=a^2-b^2\)`,'교과서 Ⅰ'],[R`지름의 원주각`,R`지름의 양 끝과 원 위의 점이 만드는 각은 90°.`,'중학교']],
given:[R`\(a=4,\ b=k\)`,R`원 \(x^2+y^2=k^2\)의 지름이 FF′ → 반지름 \(k\)가 곧 \(c\)`,R`\(\overline{QF'}=5\)`],find:R`△PF′F의 넓이`,
hints:[R`원의 반지름 \(k\)가 \(c\)와 같아야 해. \(c^2=16-k^2\)이니 \(k^2\)을 구할 수 있어.`,R`FF′이 지름 → ∠F′QF = 90°. 그러면 FQ가 삼각형 PF′F의 높이야.`],
steps:[
[R`\(k\) 구하기`,R`<p>원의 지름이 FF′이니 반지름 \(k=c\). \(c^2=16-k^2\)에 넣으면 \(k^2=16-k^2\) → \(k^2=8\), \(c=2\sqrt2\).</p><p>\(\overline{FF'}=2c=4\sqrt2\).</p>`],
[R`직각 찾기`,R`<p>Q는 지름 FF′을 가진 원 위의 점 → \(\angle F'QF=90^\circ\).</p>\[\overline{FQ}=\sqrt{\overline{FF'}^2-\overline{QF'}^2}=\sqrt{32-25}=\sqrt7\]`],
[R`\(\overline{PF}\)를 미지수로`,R`<p>\(\overline{PF}=m\)이라 하면 타원의 정의로 \(\overline{PF'}=8-m\).</p><p>Q는 선분 PF′ 위이므로 \(\overline{PQ}=\overline{PF'}-\overline{QF'}=3-m\).</p>`],
[R`직각삼각형 PQF에 피타고라스`,R`\[m^2=(3-m)^2+(\sqrt7)^2=9-6m+m^2+7\Rightarrow 6m=16\Rightarrow m=\frac83\]<p>그래서 \(\overline{PF'}=8-\frac83=\frac{16}{3}\). (\(\overline{PF}<\overline{PF'}\) ✓)</p>`],
[R`넓이`,R`<p>밑변 PF′, 높이 FQ (FQ ⊥ PF′):</p>\[\frac12\times\frac{16}{3}\times\sqrt7=\frac{8\sqrt7}{3}\]`]],
trap:R`원의 방정식이 \(x^2+y^2=k^2\)인데 "FF′이 지름"이라는 조건에서 \(k=c\)를 놓치면 문제가 안 풀려.`,
vary:R`\(\overline{QF'}\) 값을 바꿀 수 있어. 예: \(\overline{QF'}=4\)이면 \(\overline{FQ}=4\), \(m^2=(4-m)^2+16\) → \(m=4\)인데 그러면 \(\overline{PF}=\overline{PF'}\)이라 조건 위반. 값이 바뀌면 조건 확인까지!`});

A({id:'ws1-5',set:'ws1',no:'5',lv:2,tags:['쌍곡선','점근선','평행이동'],key:'③',
q:R`<p>중심이 A이고 두 초점이 F, F′인 쌍곡선 \(\frac{(x-a)^2}{3}-\frac{(y-b)^2}{9}=1\)의 한 점근선의 방정식이 \(y=\sqrt3x\)이다. 이 쌍곡선의 다른 한 점근선을 \(l\)이라 할 때, 직선 \(l\)이 \(y\)축과 만나는 점을 B라 하자. 삼각형 OAB의 넓이가 \(3\sqrt3\)일 때, 삼각형 FF′O의 넓이는? (단, \(a>0,\ b>0\), O는 원점)</p>`,
ch:[R`\(4\sqrt3\)`,R`\(5\sqrt3\)`,R`\(6\sqrt3\)`,R`\(7\sqrt3\)`,R`\(8\sqrt3\)`],ans:R`③ \(6\sqrt3\)`,
fig:{flat:true,box:[-4,8,-2,8.5],p:{O:[0,0,0],A:[1.732,3,0],B:[0,6,0],F:[5.196,3,0],"F'":[-1.732,3,0]},lp:{O:'sw',B:'w',A:'s',F:'n',"F'":'n'},curve:[[G.hyp(1.732,3,1.732,3,1,1.7),'e'],[G.hyp(1.732,3,1.732,3,-1,1.7),'e']],seg:[[[-1.3,-2.25,0],[4.9,8.5,0],'e2'],[[-1.3,8.25,0],[5.8,-4,0],'e2'],['O','A','k'],['A','B','k'],['O','B','k'],['F',"F'",'a'],['O','F','a'],['O',"F'",'a']]},
cap:'두 점근선은 중심 A에서 만나',
concept:[[R`쌍곡선 \(\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\)`,R`점근선 \(y=\pm\frac{b}{a}x\), 초점 \((\pm c,0)\), \(c^2=a^2+b^2\).`,'교과서 Ⅰ'],[R`평행이동`,R`중심이 \((a,b)\)로 가면 점근선도 \((a,b)\)를 지나: \(y-b=\pm\frac{\,3\,}{\sqrt3}(x-a)\).`,'교과서 Ⅰ']],
given:[R`가로 반축 \(\sqrt3\), 세로 반축 3 → 기울기 \(\pm\frac{3}{\sqrt3}=\pm\sqrt3\)`,R`한 점근선 \(y=\sqrt3x\) (원점을 지남)`,R`△OAB 넓이 \(3\sqrt3\)`],find:R`△FF′O의 넓이`,
hints:[R`점근선 \(y-b=\sqrt3(x-a)\)가 \(y=\sqrt3x\)와 같으려면 \(b=\sqrt3a\).`],
steps:[
[R`점근선 두 개 쓰기`,R`<p>중심 A\((a,b)\)를 지나고 기울기 \(\pm\sqrt3\):</p>\[y-b=\sqrt3(x-a),\qquad y-b=-\sqrt3(x-a)\]`],
[R`\(b\)를 \(a\)로 나타내기`,R`<p>첫 번째가 \(y=\sqrt3x\)이려면 \(y=\sqrt3x-\sqrt3a+b\)에서 \(-\sqrt3a+b=0\) → \(b=\sqrt3a\).</p>`],
[R`점 B 구하기`,R`<p>다른 점근선 \(l\): \(y=-\sqrt3x+\sqrt3a+b=-\sqrt3x+2\sqrt3a\). \(x=0\)이면 B\((0,2\sqrt3a)\).</p>`],
[R`△OAB 넓이로 \(a\)`,R`<p>OB를 밑변(\(y\)축 위)으로 보면 높이는 A의 \(x\)좌표 \(a\).</p>\[\frac12\cdot2\sqrt3a\cdot a=\sqrt3a^2=3\sqrt3\Rightarrow a^2=3,\ a=\sqrt3,\ b=3\]`],
[R`초점과 넓이`,R`<p>\(c^2=3+9=12\) → \(c=2\sqrt3\). 중심 A\((\sqrt3,3)\)에서 좌우로 \(c\)만큼: \(\overline{FF'}=4\sqrt3\), 두 초점은 직선 \(y=3\) 위.</p>\[\triangle FF'O=\frac12\cdot4\sqrt3\cdot3=6\sqrt3\]<span class="why">O에서 직선 \(y=3\)까지 거리가 높이 3이야.</span>`]],
trap:R`쌍곡선은 \(c^2=a^2+b^2\) (더하기!). 타원 \(c^2=a^2-b^2\)과 헷갈리지 마.`,
vary:R`넓이 조건을 바꾸면 \(a\)만 바뀌어. 초점이 \(y\)축 위에 있는 쌍곡선(\(=-1\))으로 바꾸면 점근선 기울기는 같지만 초점 방향이 세로가 돼.`});

A({id:'ws1-6',set:'ws1',no:'6',lv:3,tags:['쌍곡선의 정의','코사인법칙'],key:'②',
q:R`<p>두 초점이 F, F′인 쌍곡선 \(x^2-\frac{y^2}{3}=1\) 위의 제1사분면에 있는 점 P에 대하여 선분 PF′이 쌍곡선과 제2사분면에서 만나는 점을 Q라 하자. \(\overline{PF}=\overline{QF'}+1\)일 때, \(\overline{PF'}+\overline{PF}\)의 값은? (단, \(\overline{PF}<\overline{PF'}\))</p>`,
ch:[R`\(1+2\sqrt6\)`,R`\(1+3\sqrt3\)`,R`\(2+2\sqrt6\)`,R`\(2+3\sqrt3\)`,R`\(3+2\sqrt6\)`],ans:R`② \(1+3\sqrt3\)`,
fig:{flat:true,box:[-4,4,-3,3.4],p:{F:[2,0,0],"F'":[-2,0,0],P:[1.549,2.049,0],Q:[-1.049,.549,0]},lp:{F:'s',"F'":'s',Q:'nw'},curve:[[G.hyp(0,0,1,1.732,1,1.4),'e'],[G.hyp(0,0,1,1.732,-1,1.4),'e']],seg:[["F'",'P','k'],['P','F','k'],['Q','F','a'],["F'",'F','e2']]},
cap:'△PF′F와 △QF′F는 ∠F′을 공유',
concept:[[R`쌍곡선의 정의`,R`\(|\overline{PF}-\overline{PF'}|=2a\). 오른쪽 가지 위의 점은 F′까지가 더 멀어서 \(\overline{PF'}-\overline{PF}=2a\).`,'교과서 Ⅰ'],[R`코사인법칙`,R`\(\cos C=\dfrac{a^2+b^2-c^2}{2ab}\)`,'수학Ⅰ']],
given:[R`\(a=1,\ b=\sqrt3\) → \(c=2\), F\((2,0)\), F′\((-2,0)\)`,R`P: 오른쪽 가지, Q: 왼쪽 가지, Q는 선분 PF′ 위`,R`\(\overline{PF}=\overline{QF'}+1\)`],find:R`\(\overline{PF'}+\overline{PF}\)`,
hints:[R`\(\overline{QF'}=t\)로 두고 나머지 길이(\(\overline{PF},\overline{PF'},\overline{QF}\))를 모두 \(t\)로 나타내.`,R`△PF′F와 △QF′F는 ∠PF′F를 같이 써. 두 삼각형에서 각각 코사인법칙으로 \(\cos\)을 구해 같다고 놓아.`],
steps:[
[R`초점과 \(2a\)`,R`<p>\(c^2=1+3=4\) → \(c=2\), \(\overline{FF'}=4\), \(2a=2\).</p>`],
[R`길이를 \(t\)로`,R`<p>\(\overline{QF'}=t\)라 하자.</p><ul><li>조건: \(\overline{PF}=t+1\)</li><li>P(오른쪽 가지): \(\overline{PF'}=\overline{PF}+2=t+3\)</li><li>Q(왼쪽 가지): F 쪽이 더 멀어서 \(\overline{QF}=\overline{QF'}+2=t+2\)</li></ul><span class="why">왼쪽 가지 위의 점은 F′에 더 가까워. 그래서 \(\overline{QF}-\overline{QF'}=2\).</span>`],
[R`△PF′F에서 \(\cos(\angle F')\)`,R`\[\cos F'=\frac{(t+3)^2+4^2-(t+1)^2}{2\cdot4\cdot(t+3)}=\frac{4t+24}{8(t+3)}=\frac{t+6}{2(t+3)}\]`],
[R`△QF′F에서 같은 각`,R`<p>Q가 선분 PF′ 위에 있으니 같은 각이야.</p>\[\cos F'=\frac{t^2+4^2-(t+2)^2}{2\cdot4\cdot t}=\frac{12-4t}{8t}=\frac{3-t}{2t}\]`],
[R`방정식 풀기`,R`\[\frac{t+6}{t+3}=\frac{3-t}{t}\Rightarrow t^2+6t=9-t^2\Rightarrow 2t^2+6t-9=0\]\[t=\frac{-6+\sqrt{36+72}}{4}=\frac{-3+3\sqrt3}{2}\quad(t>0)\]`],
[R`답`,R`\[\overline{PF'}+\overline{PF}=(t+3)+(t+1)=2t+4=-3+3\sqrt3+4=1+3\sqrt3\]`]],
trap:R`Q는 왼쪽 가지라서 정의식의 방향이 P와 반대야: \(\overline{QF}-\overline{QF'}=2\).`,
vary:R`조건을 \(\overline{PF}=\overline{QF'}+2\) 같은 식으로 바꿔도 같은 방법(미지수 하나 → 같은 각 코사인 두 번)으로 풀려.`});

/* ---------- 학습지 (2) ---------- */
A({id:'ws2-1',set:'ws2',no:'25',lv:1,tags:['타원','초점'],key:'④',
q:R`<p><span class="src">26학년도 9월 평가원</span></p><p>두 초점이 \(F(c,0),\ F'(-c,0)\ (c>0)\)이고 단축의 길이가 6인 타원이 점 \((4,\sqrt5)\)를 지날 때, 선분 FF′의 길이는? [3점]</p>`,
ch:[R`\(4\sqrt2\)`,R`\(4\sqrt3\)`,R`\(6\sqrt2\)`,R`\(6\sqrt3\)`,R`\(8\sqrt2\)`],ans:R`④ \(6\sqrt3\)`,
concept:[[R`타원 \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a>b)\)`,R`장축 \(2a\), 단축 \(2b\), \(c^2=a^2-b^2\).`,'교과서 Ⅰ']],
given:[R`단축 \(2b=6\) → \(b=3\)`,R`점 \((4,\sqrt5)\)를 지남`],find:R`\(\overline{FF'}=2c\)`,
steps:[
[R`\(b\) 구하기`,R`<p>단축 길이 \(2b=6\) → \(b=3\). 타원: \(\frac{x^2}{a^2}+\frac{y^2}{9}=1\).</p>`],
[R`점 대입`,R`\[\frac{16}{a^2}+\frac{5}{9}=1\Rightarrow\frac{16}{a^2}=\frac49\Rightarrow a^2=36\]`],
[R`\(c\) 구하기`,R`<p>\(c^2=36-9=27\) → \(c=3\sqrt3\). \(\overline{FF'}=2c=6\sqrt3\).</p>`]],
trap:R`\(\overline{FF'}\)은 \(c\)가 아니라 \(2c\)!`});

A({id:'ws2-2',set:'ws2',no:'27',lv:2,tags:['포물선의 정의','접선','수직'],key:'③',
q:R`<p><span class="src">26학년도 9월 평가원</span></p><p>양수 \(p\)에 대하여 포물선 \(y^2=4px\) 위에 있는 제1사분면 위의 점 중 초점까지의 거리가 \(3p\)인 점을 A라 하자. 포물선 위의 점 A에서의 접선을 \(l\)이라 할 때, 직선 \(l\)이 \(y\)축과 만나는 점을 B, 직선 \(l\)과 수직이고 점 A를 지나는 직선이 \(y\)축과 만나는 점을 C라 하자. 삼각형 ACB의 넓이가 \(16\sqrt2\)일 때, \(p\)의 값은? [3점]</p>`,
ch:[R`\(\frac{2\sqrt3}{3}\)`,R`\(\sqrt3\)`,R`\(\frac{4\sqrt3}{3}\)`,R`\(\frac{5\sqrt3}{3}\)`,R`\(2\sqrt3\)`],ans:R`③ \(\frac{4\sqrt3}{3}\)`,
fig:{flat:true,box:[-4,10,-3,14.5],p:{A:[4.619,6.532,0],B:[0,3.266,0],C:[0,13.064,0],F:[2.309,0,0]},lp:{B:'w',C:'w',F:'s'},curve:[[G.par(0,0,2.309,-3,8.3),'e']],poly:[[['A','B','C'],'fa']],seg:[[[-4,.4,0],[10,10.3,0],'e2'],['A','C','k'],['A','B','k'],['A','F','a'],['A',[-2.309,6.532,0],'a'],[[-2.309,-3,0],[-2.309,14.5,0],'a']]},
cap:'AF = A에서 준선까지 거리 = 3p',
concept:[[R`포물선의 정의`,R`초점까지 거리 = 준선 \(x=-p\)까지 거리`,'교과서 Ⅰ'],[R`포물선 위의 점에서의 접선`,R`\(y^2=4px\) 위의 점 \((x_1,y_1)\)에서: \(y_1y=2p(x+x_1)\)`,'교과서 Ⅰ'],[R`수직인 두 직선`,R`기울기의 곱 \(=-1\)`,'']],
given:[R`\(\overline{AF}=3p\)`,R`B: 접선의 \(y\)절편, C: 법선(수직선)의 \(y\)절편`,R`△ACB \(=16\sqrt2\)`],find:R`\(p\)`,
hints:[R`\(\overline{AF}=3p\)를 "준선까지 거리 \(x_A+p\)"로 바꾸면 A의 좌표가 바로 나와.`],
steps:[
[R`A의 좌표`,R`<p>정의: \(\overline{AF}=x_A+p=3p\) → \(x_A=2p\). \(y_A^2=4p\cdot2p=8p^2\) → \(y_A=2\sqrt2p\).</p>`],
[R`접선 \(l\)과 B`,R`<p>접선 공식 \(y_1y=2p(x+x_1)\):</p>\[2\sqrt2p\,y=2p(x+2p)\Rightarrow y=\frac{1}{\sqrt2}x+\sqrt2p\]<p>B\((0,\sqrt2p)\), 기울기 \(\frac{1}{\sqrt2}\).</p>`],
[R`수직선과 C`,R`<p>기울기 \(-\sqrt2\) (곱이 −1), A를 지남:</p>\[y-2\sqrt2p=-\sqrt2(x-2p)\Rightarrow y\text{절편}=2\sqrt2p+2\sqrt2p=4\sqrt2p\]<p>C\((0,4\sqrt2p)\).</p>`],
[R`넓이`,R`<p>BC를 밑변(\(y\)축 위): \(\overline{BC}=4\sqrt2p-\sqrt2p=3\sqrt2p\), 높이 = A의 \(x\)좌표 \(2p\).</p>\[\frac12\cdot3\sqrt2p\cdot2p=3\sqrt2p^2=16\sqrt2\Rightarrow p^2=\frac{16}{3},\ p=\frac{4\sqrt3}{3}\]`]],
vary:R`"초점까지 거리 \(3p\)" → "\(5p\)"로 바꾸면 \(x_A=4p\)부터 같은 순서.`});

A({id:'ws2-3',set:'ws2',no:'29',lv:3,tags:['쌍곡선의 정의','타원의 정의','정삼각형','닮음'],key:'60',
q:R`<p><span class="src">26학년도 9월 평가원</span></p><p>두 초점이 \(F(c,0),\ F'(-c,0)\ (c>0)\)인 쌍곡선 \(\frac{x^2}{16}-\frac{y^2}{b^2}=1\ (b>0)\)이 있다. 점 \(P(0,p)\ (p>0)\)에 대하여 이 쌍곡선과 두 선분 PF, PF′이 만나는 점을 각각 A, B라 할 때, 두 초점이 A, B인 타원이 두 점 F, P를 지난다. 점 P를 지나고 \(x\)축에 평행한 직선이 직선 AF′과 만나는 점을 C라 하자. \(\angle APF'=\angle APC\)일 때, 삼각형 ACP의 둘레의 길이를 구하시오. [4점]</p>`,
ans:'60',
fig:{flat:true,box:[-12,28,-4,16],p:{P:[0,13.856,0],F:[8,0,0],"F'":[-8,0,0],A:[5,5.196,0],B:[-5,5.196,0],C:[26.667,13.856,0]},lp:{P:'n',F:'s',"F'":'s',B:'w',A:'e',C:'n'},curve:[[G.hyp(0,0,4,6.928,1,1.6),'e'],[G.hyp(0,0,4,6.928,-1,1.6),'e'],[G.ell(0,5.196,10,8.66),'a']],seg:[['P','F','e'],['P',"F'",'e'],["F'",'F','e'],['P','C','k'],["F'",'C','k'],['B','F','a']],poly:[[['A','C','P'],'fb']]},
cap:'△PF′F는 정삼각형, △CPA ∽ △F′FA',
concept:[[R`쌍곡선의 정의`,R`\(|\overline{PF}-\overline{PF'}|=2a=8\)`,'교과서 Ⅰ'],[R`타원의 정의`,R`타원 위의 두 점에서 두 초점까지 거리의 합은 같아.`,'교과서 Ⅰ'],[R`엇각`,R`평행선과 한 직선이 만드는 엇각은 같아.`,'중학교'],[R`코사인법칙`,R`\(a^2=b^2+c^2-2bc\cos A\)`,'수학Ⅰ']],
given:[R`\(a=4\) → \(2a=8\)`,R`A ∈ PF, B ∈ PF′ (대칭)`,R`타원(초점 A, B)이 F, P를 지남`,R`PC ∥ \(x\)축, \(\angle APF'=\angle APC\)`],find:R`△ACP의 둘레`,
hints:[R`타원 조건: \(\overline{AF}+\overline{BF}=\overline{AP}+\overline{BP}\). 대칭이라 \(\overline{AP}=\overline{BP}\), 그리고 B는 왼쪽 가지라 \(\overline{BF}=\overline{BF'}+8=\overline{AF}+8\).`,R`각 조건: PC ∥ FF′이니 \(\angle APC=\angle PFF'\) (엇각). 그런데 \(\angle APF'=\angle FPF'\). 이등변삼각형 PFF′에서 꼭지각 = 밑각 → 정삼각형!`],
steps:[
[R`타원 조건 정리`,R`<p>타원 위의 두 점 F, P에서 두 초점 A, B까지 거리의 합이 같아:</p>\[\overline{AF}+\overline{BF}=\overline{AP}+\overline{BP}\]<p>y축 대칭이라 \(\overline{AP}=\overline{BP}\), \(\overline{BF'}=\overline{AF}\). B는 왼쪽 가지 → \(\overline{BF}=\overline{BF'}+8=\overline{AF}+8\).</p>\[2\overline{AF}+8=2\overline{AP}\Rightarrow\overline{AP}=\overline{AF}+4\]`],
[R`각 조건 → 정삼각형`,R`<p>PC ∥ \(F'F\)이므로 엇각: \(\angle APC=\angle PFF'\).</p><p>A가 PF 위라서 \(\angle APF'=\angle FPF'\). 조건에 의해 \(\angle FPF'=\angle PFF'\).</p><p>△PFF′은 \(\overline{PF}=\overline{PF'}\)인 이등변삼각형이라 \(\angle PFF'=\angle PF'F\). 세 각이 모두 같아 → <b>정삼각형</b>, 한 변 \(2c\).</p>`],
[R`길이를 \(c\)로`,R`<p>\(\overline{AP}+\overline{AF}=\overline{PF}=2c\), \(\overline{AP}=\overline{AF}+4\) → \(\overline{AF}=c-2\), \(\overline{AP}=c+2\).</p><p>A는 오른쪽 가지: \(\overline{AF'}=\overline{AF}+8=c+6\).</p>`],
[R`△AFF′에 코사인법칙 (∠F = 60°)`,R`\[(c+6)^2=(c-2)^2+(2c)^2-2(c-2)(2c)\cos60^\circ=3c^2+4\]\[c^2+12c+36=3c^2+4\Rightarrow c^2-6c-16=0\Rightarrow c=8\]<p>그래서 \(\overline{AF}=6,\ \overline{AP}=10,\ \overline{AF'}=14,\ \overline{FF'}=16\).</p>`],
[R`닮음으로 △ACP`,R`<p>PC ∥ F′F이므로 △CPA ∽ △F′FA (맞꼭지각 + 엇각). 닮음비 \(\overline{PA}:\overline{FA}=10:6=5:3\).</p>\[\overline{CP}=16\cdot\frac53=\frac{80}{3},\quad\overline{CA}=14\cdot\frac53=\frac{70}{3}\]`],
[R`둘레`,R`\[\frac{80}{3}+\frac{70}{3}+10=50+10=60\]`]],
trap:R`B는 왼쪽 가지 위의 점이야. 정의식 방향(\(\overline{BF}-\overline{BF'}=8\))을 반대로 쓰면 다 틀려.`,
vary:R`\(\frac{x^2}{16}\) 대신 \(\frac{x^2}{9}\)이면 \(2a=6\)으로 바뀌고 같은 순서로 풀면 돼. 핵심은 "각 조건 → 정삼각형"이라는 발견.`});

A({id:'ws2-4',set:'ws2',no:'24',lv:1,tags:['포물선','평행이동','준선'],key:'①',
q:R`<p><span class="src">26학년도 수능</span></p><p>포물선 \(y^2=12(x-2)\)의 초점과 준선 사이의 거리는? [3점]</p>`,ch:['6','7','8','9','10'],ans:'① 6',
concept:[[R`포물선 \(y^2=4px\)`,R`초점 \((p,0)\), 준선 \(x=-p\) → 거리 \(2|p|\). 평행이동해도 거리는 그대로.`,'교과서 Ⅰ']],
steps:[[R`\(p\) 구하기`,R`<p>\(4p=12\) → \(p=3\).</p>`],[R`거리`,R`<p>꼭짓점 \((2,0)\) 기준: 초점 \((5,0)\), 준선 \(x=-1\). 거리 \(=5-(-1)=6=2p\).</p><span class="why">평행이동은 모양을 그대로 옮기는 거라 초점과 준선 사이 거리는 변하지 않아.</span>`]]});

A({id:'ws2-5',set:'ws2',no:'26',lv:2,tags:['쌍곡선','접선','초점'],key:'②',
q:R`<p><span class="src">26학년도 수능</span></p><p>양수 \(a\)에 대하여 두 초점이 F, F′인 쌍곡선 \(\frac{x^2}{a^2}-\frac{y^2}{a^2}=-1\) 위의 점 \((a,\sqrt2a)\)에서의 접선이 \(y\)축과 만나는 점을 P라 하자. \(\overline{PF}\times\overline{PF'}=8\)일 때, \(a\)의 값은? [3점]</p>`,
ch:[R`\(\sqrt3\)`,R`\(\frac{4\sqrt3}{3}\)`,R`\(\frac{5\sqrt3}{3}\)`,R`\(2\sqrt3\)`,R`\(\frac{7\sqrt3}{3}\)`],ans:R`② \(\frac{4\sqrt3}{3}\)`,
fig:{flat:true,box:[-4,4,-4,4],p:{T:[1.2,1.697,0],P:[0,.849,0],F:[0,1.697,0],"F'":[0,-1.697,0]},lp:{P:'w',F:'w',"F'":'w',T:'e'},curve:[[G.hypV(0,0,1.2,1.2,1,1.5),'e'],[G.hypV(0,0,1.2,1.2,-1,1.5),'e']],seg:[[[-3,-1.272,0],[4,3.677,0],'k']]},
cap:'우변이 −1 → 초점이 y축 위 (그림은 a=1.2 예시)',
concept:[[R`우변이 −1인 쌍곡선`,R`\(\frac{x^2}{a^2}-\frac{y^2}{b^2}=-1\): 초점 \((0,\pm c)\), \(c^2=a^2+b^2\).`,'교과서 Ⅰ'],[R`쌍곡선 위의 점에서의 접선`,R`\(\frac{x_1x}{a^2}-\frac{y_1y}{b^2}=-1\) (우변 그대로)`,'교과서 Ⅰ']],
given:[R`\(b=a\)`,R`접점 \((a,\sqrt2a)\)`,R`\(\overline{PF}\times\overline{PF'}=8\)`],find:R`\(a\)`,
steps:[
[R`초점`,R`<p>\(c^2=a^2+a^2=2a^2\) → \(c=\sqrt2a\). 우변이 −1이라 초점은 \(y\)축 위: F\((0,\sqrt2a)\), F′\((0,-\sqrt2a)\).</p>`],
[R`접선과 P`,R`\[\frac{a\cdot x}{a^2}-\frac{\sqrt2a\cdot y}{a^2}=-1\Rightarrow x-\sqrt2y=-a\]<p>\(x=0\)이면 \(y=\frac{a}{\sqrt2}\). P\(\left(0,\frac{a}{\sqrt2}\right)\).</p>`],
[R`곱 계산`,R`\[\overline{PF}\cdot\overline{PF'}=\left(\sqrt2a-\frac{a}{\sqrt2}\right)\left(\sqrt2a+\frac{a}{\sqrt2}\right)=2a^2-\frac{a^2}{2}=\frac{3a^2}{2}=8\]<p>\(a^2=\frac{16}{3}\) → \(a=\frac{4\sqrt3}{3}\).</p>`]],
trap:R`접선 공식의 우변도 −1. 1로 쓰면 접선이 틀려.`});

A({id:'ws2-6',set:'ws2',no:'29',lv:3,tags:['포물선의 정의','타원의 정의','대칭'],key:'360',
q:R`<p><span class="src">26학년도 수능</span></p><p>초점이 \(F(p,0)\ (p>0)\)이고 준선이 \(x=-p\)인 포물선 위의 점 중 제1사분면에 있는 점 A에서 포물선의 준선에 내린 수선의 발을 H라 하고, 두 초점이 \(x\)축 위에 있고 세 점 F, A, H를 지나는 타원의 \(x\)좌표가 양수인 초점을 B라 하자. 삼각형 AHB의 둘레의 길이가 \(p+27\), 넓이가 \(2p+12\)일 때, 선분 HF의 길이를 \(k\)라 하자. \(k^2\)의 값을 구하시오. [4점]</p>`,
ans:'360',
fig:{flat:true,box:[-18,12,-8,9],p:{A:[1,6,0],H:[-9,6,0],F:[9,0,0],B:[7.26,0,0],"B'":[-15.26,0,0]},lp:{B:'s',F:'se',"B'":'s',H:'nw'},curve:[[G.par(0,0,9,-8,9),'e'],[G.ell(-4,0,13,6.5),'e']],poly:[[['A','H','B'],'fa']],seg:[[[-9,-8,0],[-9,9,0],'e2'],['A','H','k'],['H','B','k'],['B','A','k'],['H','F','a'],['A',"B'",'a']]},
cap:'HB = AB′ (타원의 대칭), 타원 중심 x=−4',
concept:[[R`포물선의 정의`,R`\(\overline{AF}=\overline{AH}\)`,'교과서 Ⅰ'],[R`타원의 정의와 대칭`,R`타원 위의 점: 두 초점까지 거리 합 \(=2a\). 타원은 중심을 지나는 세로선에 대해 좌우 대칭.`,'교과서 Ⅰ']],
given:[R`AH는 가로선 (A, H의 \(y\)좌표 같음)`,R`타원이 F\((p,0)\), A, H를 지나고 초점은 \(x\)축 위`,R`둘레 \(p+27\), 넓이 \(2p+12\)`],find:R`\(k^2=\overline{HF}^2\)`,
hints:[R`A와 H는 높이가 같은 타원 위의 두 점 → 타원의 중심은 A, H의 가운데 세로선 위. F는 \(x\)축 위의 타원 위 점 → 꼭짓점!`,R`HB를 대칭으로 AB′(B′은 다른 초점)으로 바꾸면 \(\overline{HB}+\overline{BA}=2a\).`],
steps:[
[R`타원의 중심과 장축`,R`<p>A\((x_A,y_A)\), H\((-p,y_A)\)가 같은 높이 → 타원 중심의 \(x\)좌표 \(x_0=\frac{x_A-p}{2}\).</p><p>F\((p,0)\)는 \(x\)축(장축) 위의 타원 위 점 → 오른쪽 꼭짓점. 그래서 \(a=p-x_0=\frac{3p-x_A}{2}\).</p>`],
[R`둘레를 정의로`,R`<p>다른 초점 B′. 대칭으로 \(\overline{HB}=\overline{AB'}\). 그래서 \(\overline{HB}+\overline{BA}=\overline{AB'}+\overline{AB}=2a\).</p><p>\(\overline{AH}=x_A+p\) (A에서 준선까지 거리).</p>\[(x_A+p)+2a=(x_A+p)+(3p-x_A)=4p=p+27\Rightarrow p=9\]`],
[R`넓이로 A`,R`<p>밑변 AH, 높이 \(y_A\): \(\frac12(x_A+9)y_A=30\). 포물선 \(y^2=36x\)라서 \(y_A=6\sqrt{x_A}\).</p>\[(x_A+9)\sqrt{x_A}=10\Rightarrow x_A=1\ (\text{대입하면 }10\cdot1=10)\]<p>A\((1,6)\), H\((-9,6)\).</p>`],
[R`\(k^2\)`,R`<p>F\((9,0)\)이므로</p>\[k^2=\overline{HF}^2=18^2+6^2=324+36=360\]`]],
trap:R`둘레에서 \(x_A\)가 지워지는 게 포인트. 지워지지 않으면 \(a\)를 잘못 구한 거야.`,
vary:R`둘레·넓이 값이 바뀌면 \(p\)와 A가 바뀌어. "타원의 장축 길이를 구하시오"로 물으면 \(2a=3p-x_A=26\).`});

/* ---------- 학습지 (3) 접선 ---------- */
A({id:'ws3-1',set:'ws3',no:'1',lv:2,tags:['포물선의 접선','기울기가 주어진 접선','수직'],key:'④',
q:R`<p>포물선 \(y^2=4x\) 위의 제1사분면에 있는 점 A에서의 접선을 \(l\)이라 하자. 직선 \(l\)과 직선 \(x=-6\)이 만나는 점을 B라 하고, 직선 \(l\)에 수직이면서 점 A를 지나는 직선이 직선 \(x=-6\)과 만나는 점을 C라 하자. 직선 \(l\)의 기울기가 \(\frac12\)일 때, 삼각형 ABC의 넓이는?</p>`,
ch:['122','123','124','125','126'],ans:'④ 125',
fig:{flat:true,box:[-8,10,-4,26],p:{A:[4,4,0],B:[-6,-1,0],C:[-6,24,0]},lp:{B:'w',C:'w'},curve:[[G.par(0,0,1,-4,6.2),'e']],poly:[[['A','B','C'],'fa']],seg:[[[-6,-4,0],[-6,26,0],'e2'],[[-8,-2,0],[10,7,0],'e'],['A','C','k'],['A','B','k'],['A',[-6,4,0],'a']]},
cap:'밑변 BC는 x=−6 위, 높이 = 4−(−6)',
concept:[[R`기울기가 \(m\)인 포물선의 접선`,R`\(y^2=4px\)에서 \(y=mx+\frac{p}{m}\). 접점은 \(\left(\frac{p}{m^2},\frac{2p}{m}\right)\).`,'교과서 Ⅰ'],[R`수직`,R`기울기의 곱 −1`,'']],
given:[R`\(p=1\)`,R`접선 기울기 \(\frac12\)`],find:R`△ABC 넓이`,
steps:[
[R`접선 \(l\)과 A`,R`<p>\(y=mx+\frac{p}{m}=\frac12x+2\). 접점 \(\left(\frac{1}{1/4},\frac{2}{1/2}\right)=(4,4)\).</p><span class="why">확인: \(y^2=4x\)에 \((4,4)\) 대입 → \(16=16\) ✓</span>`],
[R`B`,R`<p>\(x=-6\): \(y=-3+2=-1\) → B\((-6,-1)\).</p>`],
[R`C`,R`<p>A를 지나고 기울기 −2: \(y-4=-2(x-4)\). \(x=-6\)이면 \(y=4+20=24\) → C\((-6,24)\).</p>`],
[R`넓이`,R`<p>밑변 \(\overline{BC}=25\), 높이 = A에서 \(x=-6\)까지 \(=10\).</p>\[\frac12\cdot25\cdot10=125\]`]],
vary:R`기울기를 1로 바꾸면 접선 \(y=x+1\), A\((1,2)\)로 같은 순서.`});

A({id:'ws3-2',set:'ws3',no:'2',lv:2,tags:['포물선의 접선','기울기가 주어진 접선'],key:'①',
q:R`<p>포물선 \(y^2=16x\) 위의 제1사분면에 있는 점 P에서의 접선 \(l\)과 포물선 \(y^2=ax\ (a<0)\) 위의 제2사분면에 있는 점 Q에서의 접선 \(m\)이 점 A(0, 2)에서 만난다. 두 직선 \(l, m\)이 \(x\)축과 만나는 점을 각각 B, C라 할 때, 삼각형 ABC의 넓이가 \(\frac73\)이다. 상수 \(a\)의 값은?</p>`,
ch:['−12','−11','−10','−9','−8'],ans:'① −12',
fig:{flat:true,box:[-5,5,-3,7],p:{A:[0,2,0],P:[1,4,0],Q:[-1.333,4,0],B:[-1,0,0],C:[1.333,0,0]},lp:{A:'w',B:'s',C:'s',Q:'nw'},curve:[[G.par(0,0,4,-3,7),'e'],[G.par(0,0,-3,-3,7),'e']],poly:[[['A','B','C'],'fa']],seg:[[[-2.5,-3,0],[2.5,7,0],'k'],[[3.75,-3,0],[-3.75,7,0],'k']]},
cap:'두 접선이 모두 A(0,2)를 지나',
concept:[[R`기울기가 \(m\)인 접선`,R`\(y^2=4px\): \(y=mx+\frac{p}{m}\)`,'교과서 Ⅰ']],
given:[R`\(y^2=16x\): \(p=4\)`,R`\(y^2=ax\): \(p=\frac a4\)`,R`두 접선 모두 \(y\)절편 2`,R`△ABC \(=\frac73\)`],find:R`\(a\)`,
hints:[R`\(y=mx+\frac pm\)의 \(y\)절편이 \(\frac pm\)이야. 이게 2가 되도록 \(m\)을 정해.`],
steps:[
[R`접선 \(l\)`,R`<p>\(\frac{4}{m}=2\) → \(m=2\). \(l: y=2x+2\), B\((-1,0)\).</p>`],
[R`접선 \(m\)`,R`<p>\(p=\frac a4\): \(\frac{a/4}{m}=2\) → 기울기 \(\frac a8\). \(m: y=\frac a8x+2\), \(x\)절편 C\(\left(-\frac{16}{a},0\right)\).</p><span class="why">\(a<0\)이니 \(-\frac{16}{a}>0\): C는 오른쪽.</span>`],
[R`넓이`,R`<p>\(\overline{BC}=-\frac{16}{a}+1\), 높이 2:</p>\[\frac12\cdot2\cdot\left(1-\frac{16}{a}\right)=\frac73\Rightarrow-\frac{16}{a}=\frac43\Rightarrow a=-12\]`]]});

A({id:'ws3-3',set:'ws3',no:'3',lv:2,tags:['타원의 접선','정삼각형'],key:'②',
q:R`<p>타원 \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\) 위의 제2사분면에 있는 점 A에서의 접선이 \(y\)축과 만나는 점을 B라 하자. 삼각형 AOB가 정삼각형이고 그 넓이가 \(\sqrt3\)일 때, 타원의 두 초점 사이의 거리는? (단, \(a>b>0\)이고, O는 원점이다.)</p>`,
ch:[R`\(2\sqrt2\)`,'4',R`\(2\sqrt6\)`,R`\(4\sqrt2\)`,R`\(2\sqrt{10}\)`],ans:'② 4',
fig:{flat:true,box:[-3.2,3.2,-2,3],p:{A:[-1.732,1,0],B:[0,2,0],O:[0,0,0]},lp:{A:'nw',B:'e',O:'se'},curve:[[G.ell(0,0,2.449,1.414),'e']],poly:[[['A','O','B'],'fa']],seg:[[[-3.2,.152,0],[3.2,3.848,0],'k'],['A','O','e'],['O','B','e']]},
concept:[[R`정삼각형 넓이`,R`한 변 \(s\): \(\frac{\sqrt3}{4}s^2\)`,''],[R`타원 위의 점에서의 접선`,R`\(\frac{x_1x}{a^2}+\frac{y_1y}{b^2}=1\)`,'교과서 Ⅰ']],
given:[R`△AOB 정삼각형, 넓이 \(\sqrt3\)`,R`B는 접선의 \(y\)절편`],find:R`\(2c\)`,
steps:[
[R`정삼각형 크기`,R`<p>\(\frac{\sqrt3}{4}s^2=\sqrt3\) → \(s=2\). B\((0,2)\).</p>`],
[R`A의 좌표`,R`<p>OB가 \(y\)축 위 길이 2인 변, A는 제2사분면: A\((-\sqrt3,1)\).</p><span class="why">정삼각형의 높이 \(\frac{\sqrt3}{2}\cdot2=\sqrt3\)이 \(x\)방향, OB의 중점 높이 1.</span>`],
[R`접선이 B를 지난다`,R`<p>A에서의 접선: \(\frac{-\sqrt3x}{a^2}+\frac{y}{b^2}=1\). B\((0,2)\) 대입: \(\frac{2}{b^2}=1\) → \(b^2=2\).</p>`],
[R`A가 타원 위`,R`\[\frac{3}{a^2}+\frac12=1\Rightarrow a^2=6\]<p>\(c^2=6-2=4\) → \(c=2\), 두 초점 사이 거리 4.</p>`]]});

A({id:'ws3-4',set:'ws3',no:'4',lv:2,tags:['타원의 접선','평행'],key:'23',
q:R`<p>두 점 F(3, 0), F′(−3, 0)을 초점으로 하는 타원 \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a>b>0)\) 위의 제2사분면에 있는 점 P에서의 접선을 \(l\)이라 하자. 타원이 \(y\)축과 만나는 점 중에서 \(y\)좌표가 양수인 점을 Q라 할 때, 두 점 F′, Q를 지나는 직선은 직선 \(l\)과 평행하다. 직선 \(l\)이 \(x\)축과 만나는 점의 \(x\)좌표가 −5일 때, \(a^2+b^2\)의 값을 구하시오.</p>`,
ans:'23',
fig:{flat:true,box:[-6,5,-3.5,4.5],p:{P:[-3.2,1.587,0],Q:[0,2.646,0],"F'":[-3,0,0],F:[3,0,0]},lp:{P:'nw',Q:'ne',"F'":'s',F:'s'},curve:[[G.ell(0,0,4,2.646),'e']],seg:[[[-6,-.882,0],[0,4.41,0],'k'],[[-5.5,-2.205,0],[1.6,4.057,0],'a']]},
cap:'빨강: 접선 l, 파랑: F′Q (평행)',
concept:[[R`타원 위의 점에서의 접선`,R`\(\frac{x_1x}{a^2}+\frac{y_1y}{b^2}=1\)`,'교과서 Ⅰ'],[R`평행`,R`기울기가 같다`,''],[R`초점`,R`\(c^2=a^2-b^2\)`,'교과서 Ⅰ']],
given:[R`\(c=3\) → \(a^2-b^2=9\)`,R`Q\((0,b)\), F′Q의 기울기 \(\frac b3\)`,R`\(l\)의 \(x\)절편 −5`],find:R`\(a^2+b^2\)`,
steps:[
[R`접선의 \(x\)절편`,R`<p>P\((x_1,y_1)\)에서 접선 \(\frac{x_1x}{a^2}+\frac{y_1y}{b^2}=1\). \(y=0\)이면 \(x=\frac{a^2}{x_1}=-5\) → \(x_1=-\frac{a^2}{5}\).</p>`],
[R`기울기 조건`,R`<p>접선 기울기 \(=-\frac{x_1}{a^2}\cdot\frac{b^2}{y_1}=\frac15\cdot\frac{b^2}{y_1}\). 이게 \(\frac b3\)과 같아야 → \(y_1=\frac{3b}{5}\).</p>`],
[R`P가 타원 위`,R`\[\frac{x_1^2}{a^2}+\frac{y_1^2}{b^2}=\frac{a^2}{25}+\frac{9}{25}=1\Rightarrow a^2=16\]<p>\(b^2=16-9=7\), \(a^2+b^2=23\).</p>`]],
trap:R`접선의 기울기는 \(-\frac{b^2x_1}{a^2y_1}\). 식을 \(y=\) 꼴로 정리하면서 부호 실수 조심.`});

A({id:'ws3-5',set:'ws3',no:'5',lv:2,tags:['쌍곡선의 접선','평행선 사이 거리'],key:'⑤',
q:R`<p>\(0\lt k\lt 1\)인 상수 \(k\)에 대하여 쌍곡선 \(x^2-\frac{y^2}{k}=1\) 위의 점과 직선 \(x-y=0\) 사이의 거리의 최솟값이 \(\frac14\)일 때, \(k\)의 값은?</p>`,
ch:[R`\(\frac58\)`,R`\(\frac{11}{16}\)`,R`\(\frac34\)`,R`\(\frac{13}{16}\)`,R`\(\frac78\)`],ans:R`⑤ \(\frac78\)`,
fig:{flat:true,box:[-4,4,-4,4],p:{T:[2.828,2.475,0]},lp:{T:'se'},curve:[[G.hyp(0,0,1,.935,1,2.1),'e'],[G.hyp(0,0,1,.935,-1,2.1),'e']],seg:[[[-4,-4,0],[4,4,0],'e2'],[[-3.646,-4,0],[4,4.354,0],'a'],[[-3.646,-4,0],[4.354,4,0],'k']]},
cap:'기울기 1인 접선(빨강)과 y=x 사이 거리가 최솟값',
concept:[[R`기울기가 \(m\)인 쌍곡선의 접선`,R`\(\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\): \(y=mx\pm\sqrt{a^2m^2-b^2}\)`,'교과서 Ⅰ'],[R`평행한 두 직선 사이 거리`,R`\(y=x\)와 \(y=x+n\) 사이 거리 \(=\frac{|n|}{\sqrt2}\)`,'']],
given:[R`\(a^2=1,\ b^2=k\)`,R`점근선 기울기 \(\sqrt k<1\) → 쌍곡선은 \(y=x\)와 만나지 않아`],find:R`\(k\)`,
hints:[R`곡선 위 점과 직선 사이 최소 거리는 "그 직선과 평행한 접선"의 접점에서 생겨.`],
steps:[
[R`기울기 1인 접선`,R`\[y=x\pm\sqrt{1\cdot1-k}=x\pm\sqrt{1-k}\]`],
[R`두 평행선 사이 거리`,R`\[\frac{\sqrt{1-k}}{\sqrt{1^2+1^2}}=\frac14\Rightarrow\sqrt{1-k}=\frac{\sqrt2}{4}\Rightarrow1-k=\frac18\]<p>\(k=\frac78\).</p>`]],
vary:R`직선을 \(x-2y=0\)으로 바꾸면 기울기 \(\frac12\)인 접선 \(y=\frac12x\pm\sqrt{\frac14-k}\)를 써. 점근선 기울기와 비교해 만나는지 먼저 확인!`});
}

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
