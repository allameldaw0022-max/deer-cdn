((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dDg(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a8(d),w=y.U,v=null;x.q();){u=x.gD(x)
t=u.c
if(t==null)t=u.a.fl()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Rr(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gar(s).d.push(u)}return s},
agi(d){var x=A.K(d,"&","&amp;")
x=A.K(x,"<","&lt;")
return A.K(x,">","&gt;")},
dE7(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dP(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.agi(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.agi(g)+" \xb7 "+B.agi(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.agi("\u0645\u0646 "+B.cXf(a8)+" \u0625\u0644\u0649 "+B.cXf(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cIP(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aJ(A.af(r),A.ag(r),A.aD(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.en[A.ix(q)-1]
p=C.dk[A.ag(q)-1]
r=A.K(r+"\u060c "+A.aD(q)+" "+p,f,e)
r=A.K(r,d,a0)
r=A.K(r,a1,a2)
p=A.K("\u0627\u0644\u0628\u064a\u0627\u0646",f,e)
p=A.K(p,d,a0)
p=A.K(p,a1,a2)
o=A.K("\u0627\u0644\u062d\u0633\u0627\u0628",f,e)
o=A.K(o,d,a0)
o=A.K(o,a1,a2)
n=A.K("\u0645\u062f\u064a\u0646",f,e)
n=A.K(n,d,a0)
n=A.K(n,a1,a2)
m=A.K("\u062f\u0627\u0626\u0646",f,e)
m=A.K(m,d,a0)
r='<table><tr><th colspan="4">'+r+" "+A.af(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.K(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d3(s.d,0,w),p=J.a8(r.a),o=r.b,r=new A.b6(p,o,A.r(r).i("b6<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gD(p)):A.Y(A.bs())
l=m.b
if(m.a===0){m=A.K(n,f,e)
m=A.K(m,d,a0)
m=A.K(m,a1,a2)}else m=""
k=A.K(l.e,f,e)
k=A.K(k,d,a0)
k=A.K(k,a1,a2)
j=l.w
if(j==null)j=""
else{j=A.K(j,f,e)
j=A.K(j,d,a0)
j=" \xb7 "+A.K(j,a1,a2)}i=l.f
i=i===0?"":A.v(i)
h=l.r
h=h===0?"":A.v(h)
h="<tr><td>"+m+"</td><td>"+k+j+a3+i+a3+h+"</td></tr>"
a5.a+=h}a4.c=a4.c+s.ga_g()
a4.b=a4.b+s.ga_9()
v+=s.ga_g()
u+=s.ga_9()}x.$0()
a6="<p><b>"+B.agi("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.cPU(a6.charCodeAt(0)==0?a6:a6)},
cXf(d){return""+A.af(d)+"/"+C.f.ah(C.h.j(A.ag(d)),2,"0")+"/"+C.f.ah(C.h.j(A.aD(d)),2,"0")},
dmO(){return new B.Jx(null)},
Rr:function Rr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bao:function bao(){},
ban:function ban(){},
cIP:function cIP(d,e){this.a=d
this.b=e},
Jx:function Jx(d){this.a=d},
aau:function aau(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
bX6:function bX6(d){this.a=d},
bX7:function bX7(d,e){this.a=d
this.b=e},
bX8:function bX8(d,e){this.a=d
this.b=e},
bX9:function bX9(d){this.a=d},
bXa:function bXa(d,e){this.a=d
this.b=e},
bXb:function bXb(d,e){this.a=d
this.b=e},
bXc:function bXc(d){this.a=d},
bXf:function bXf(){},
bXg:function bXg(){},
bXh:function bXh(d,e){this.a=d
this.b=e},
bXi:function bXi(d,e,f){this.a=d
this.b=e
this.c=f},
bXd:function bXd(){},
bXe:function bXe(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[57]
B.Rr.prototype={
ga_g(){return C.e.bb(this.d,0,new B.bao())},
ga_9(){return C.e.bb(this.d,0,new B.ban())}}
B.Jx.prototype={
X(){return new B.aau()}}
B.aau.prototype={
ga88(){var x=this.gF().l(0,$.cc(),y.S).$0(),w=A.aJ(A.af(x),A.ag(x),A.aD(x),0,0,0,0),v=w.d4(-864e8),u=y.T
return A.J(["\u0627\u0644\u064a\u0648\u0645",new A.eU(w,w,u),"\u0623\u0645\u0633",new A.eU(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eU(A.aJ(A.af(x),A.ag(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eU(A.aJ(A.af(x),A.ag(x)-1,1,0,0,0,0),A.aJ(A.af(x),A.ag(x),0,0,0,0,0),u)],y.N,u)},
aw(){var x,w=this
w.aT()
x=w.ga88().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b5Q(w.gbba(),y.H)},
LR(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$LR=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.bX6(s))
v=3
p=s.gF()
o=p.l(0,$.cW(),y.e)
p=p.l(0,$.a3(),y.Y).d
n=s.w
n===$&&A.b()
x=6
return A.c(o.aEB(p,n.a,n.b),$async$LR)
case 6:r=e
if(s.c!=null)s.m(new B.bX7(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.S(l)
if(p instanceof A.ar){q=p
if(s.c!=null)s.m(new B.bX8(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.bX9(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$LR,w)},
LS(d){return this.bgY(d)},
bgY(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$LS=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.cc(),y.S).$0()
s=u.c
s.toString
r=A.aJ(2024,1,1,0,0,0,0)
q=A.aJ(A.af(t),A.ag(t),A.aD(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.tj(s,r,null,p,q,null),$async$LS)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dI(o.a).a,864e8)>366){u.c.V(y.I).f.aK(C.kw)
x=1
break}u.m(new B.bXa(u,o))
x=4
break
case 5:u.m(new B.bXb(u,d))
case 4:x=7
return A.c(u.LR(),$async$LS)
case 7:case 1:return A.j(v,w)}})
return A.k($async$LS,w)},
LT(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$LT=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a3(),y.Y).e
r=u.w
r===$&&A.b()
q=B.dE7(o,r.a,s,r.b)
p=t.l(0,$.eQ(),y.L)
n=p.gjM(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.jC(q),$async$LT)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.q_(C.dl,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.bXc(q)),$async$LT)
case 6:case 1:return A.j(v,w)}})
return A.k($async$LT,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.bb(a0,0,new B.bXf())
if(a2==null)a2=0
x=a1?e:C.e.bb(a0,0,new B.bXg())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.cl(e,e,e,C.fD,e,D.cRA,!a1||a0.length===0?e:f.gbbb(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.az(a3,C.aC,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga88()
s=A.W(new A.bU(s,A.r(s).i("bU<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.ef(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.bXh(f,o),f.x===o,e,e,e,e,e))}t=A.d0(C.aQ,t,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.ar,A.f("\u0645\u0646 "+A.eP(s.a)+" \u0625\u0644\u0649 "+A.eP(f.w.b),e,e,e,e,C.ab,e,e),C.C],w)
if(f.Q)s.push(C.kj)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.cC,e,e))
if(a1&&!f.Q){a1=A.a([new A.bY(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iG,e,e),C.ao,e,D.cSD)],w)
if(a0.length===0)a1.push(D.bYD)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.qW(q,n.a))C.e.v(r,A.a([new A.fU(new B.bXi(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.ac,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.ow,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.eP,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.eP,C.f7,e)
g=j.r
q.push(new A.cT(C.am,C.p,C.r,C.u,e,C.t,e,0,A.a([new A.bq(1,C.ad,i,e),new A.b4(90,e,h,e),new A.b4(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.az,C.f7,e),e)],w),e))}r.push(new A.N(C.eD,new A.bY(A.P(q,C.H,e,C.p,C.r,0,C.t),C.f_,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bZ(new A.dp("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.ff,C.ap,v,e),e,A.b7(!0,new A.cn(C.bT,e,e,new A.bn(new A.aq(0,u,0,1/0),A.bN(s,e,e,C.ek,e,C.Q,!1),e),e),!0,C.G,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Rr)","y<~>()"])
B.bao.prototype={
$2(d,e){return d+e.f},
$S:414}
B.ban.prototype={
$2(d,e){return d+e.r},
$S:414}
B.cIP.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.agi("\u0645\u062c\u0645\u0648\u0639 "+B.cXf(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.bX6.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.bX7.prototype={
$0(){return this.a.y=B.dDg(this.b)},
$S:0}
B.bX8.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.bX9.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bXa.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.bXb.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga88().h(0,w)
w.toString
x.w=w},
$S:0}
B.bXc.prototype={
$1(d){return $.XU().w6(this.a,null,d)},
$S:49}
B.bXf.prototype={
$2(d,e){return d+e.ga_g()},
$S:z+0}
B.bXg.prototype={
$2(d,e){return d+e.ga_9()},
$S:z+0}
B.bXh.prototype={
$1(d){return this.a.LS(this.b)},
$S:4}
B.bXi.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.qW(u.a,s))r.push(u)}return new A.N(D.avI,A.f(A.eP(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.bb(r,0,new B.bXd()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.bb(r,0,new B.bXe())),t,t,t,t,D.ckM,t,t),t)},
$S:193}
B.bXd.prototype={
$2(d,e){return d+e.ga_g()},
$S:z+0}
B.bXe.prototype={
$2(d,e){return d+e.ga_9()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aau.prototype,"gbba","LR",1)
x(w,"gbbb","LT",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Rr,A.V)
w(A.iH,[B.bao,B.ban,B.bXf,B.bXg,B.bXd,B.bXe])
w(A.hO,[B.cIP,B.bX6,B.bX7,B.bX8,B.bX9,B.bXa,B.bXb])
x(B.Jx,A.is)
x(B.aau,A.iI)
w(A.h0,[B.bXc,B.bXh,B.bXi])})()
A.hK(b.typeUniverse,JSON.parse('{"Jx":{"T":[],"n":[]},"aau":{"a5":["Jx"]}}'))
var y=(function rtii(){var x=A.a9
return{T:x("eU<aZ>"),S:x("aZ()"),e:x("xJ"),b:x("x<Rr>"),U:x("x<vO>"),p:x("x<n>"),q:x("vO"),w:x("hz"),N:x("d"),O:x("e<d>"),L:x("ok"),I:x("kF"),Y:x("e4?"),H:x("~")}})();(function constants(){D.avI=new A.as(0,12,0,4)
D.cxO=new A.C("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aB,null,null,null,null,null,null,null,null,null,null,null,null)
D.bYD=new A.N(C.aE,D.cxO,null)
D.ckM=new A.M(!0,C.z,null,null,null,null,null,C.bO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cRA=new A.e("journal-print",y.O)
D.cSD=new A.e("journal-total",y.O)})()};
(a=>{a["RTg3NNO3edJcPR7OxowLrgT2AWo="]=a.current})($__dart_deferred_initializers__);