((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dHY(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a5(d),w=y.U,v=null;x.q();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fp()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.RL(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gaq(s).d.push(u)}return s},
agR(d){var x=A.J(d,"&","&amp;")
x=A.J(x,"<","&lt;")
return A.J(x,">","&gt;")},
dIP(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dH(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.agR(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.agR(g)+" \xb7 "+B.agR(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.agR("\u0645\u0646 "+B.d0M(a8)+" \u0625\u0644\u0649 "+B.d0M(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cMQ(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aL(A.ag(r),A.af(r),A.aD(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.ee[A.it(q)-1]
p=C.di[A.af(q)-1]
r=A.J(r+"\u060c "+A.aD(q)+" "+p,f,e)
r=A.J(r,d,a0)
r=A.J(r,a1,a2)
p=A.J("\u0627\u0644\u0628\u064a\u0627\u0646",f,e)
p=A.J(p,d,a0)
p=A.J(p,a1,a2)
o=A.J("\u0627\u0644\u062d\u0633\u0627\u0628",f,e)
o=A.J(o,d,a0)
o=A.J(o,a1,a2)
n=A.J("\u0645\u062f\u064a\u0646",f,e)
n=A.J(n,d,a0)
n=A.J(n,a1,a2)
m=A.J("\u062f\u0627\u0626\u0646",f,e)
m=A.J(m,d,a0)
r='<table><tr><th colspan="4">'+r+" "+A.ag(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.J(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d0(s.d,0,w),p=J.a5(r.a),o=r.b,r=new A.b6(p,o,A.r(r).i("b6<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a1(A.bq())
l=m.b
if(m.a===0){m=A.J(n,f,e)
m=A.J(m,d,a0)
m=A.J(m,a1,a2)}else m=""
k=A.J(l.e,f,e)
k=A.J(k,d,a0)
k=A.J(k,a1,a2)
j=l.w
if(j==null)j=""
else{j=A.J(j,f,e)
j=A.J(j,d,a0)
j=" \xb7 "+A.J(j,a1,a2)}i=l.f
i=i===0?"":A.v(i)
h=l.r
h=h===0?"":A.v(h)
h="<tr><td>"+m+"</td><td>"+k+j+a3+i+a3+h+"</td></tr>"
a5.a+=h}a4.c=a4.c+s.ga_J()
a4.b=a4.b+s.ga_C()
v+=s.ga_J()
u+=s.ga_C()}x.$0()
a6="<p><b>"+B.agR("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aTk(a6.charCodeAt(0)==0?a6:a6)},
d0M(d){return""+A.ag(d)+"/"+C.f.ag(C.h.j(A.af(d)),2,"0")+"/"+C.f.ag(C.h.j(A.aD(d)),2,"0")},
drr(){return new B.JM(null)},
RL:function RL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbq:function bbq(){},
bbp:function bbp(){},
cMQ:function cMQ(d,e){this.a=d
this.b=e},
JM:function JM(d){this.a=d},
ab1:function ab1(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
bZp:function bZp(d){this.a=d},
bZq:function bZq(d,e){this.a=d
this.b=e},
bZr:function bZr(d,e){this.a=d
this.b=e},
bZs:function bZs(d){this.a=d},
bZt:function bZt(d,e){this.a=d
this.b=e},
bZu:function bZu(d,e){this.a=d
this.b=e},
bZv:function bZv(d){this.a=d},
bZy:function bZy(){},
bZz:function bZz(){},
bZA:function bZA(d,e){this.a=d
this.b=e},
bZB:function bZB(d,e,f){this.a=d
this.b=e
this.c=f},
bZw:function bZw(){},
bZx:function bZx(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[58]
B.RL.prototype={
ga_J(){return C.e.b7(this.d,0,new B.bbq())},
ga_C(){return C.e.b7(this.d,0,new B.bbp())}}
B.JM.prototype={
X(){return new B.ab1()}}
B.ab1.prototype={
ga8E(){var x=this.gF().l(0,$.c8(),y.S).$0(),w=A.aL(A.ag(x),A.af(x),A.aD(x),0,0,0,0),v=w.d6(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.eZ(w,w,u),"\u0623\u0645\u0633",new A.eZ(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eZ(A.aL(A.ag(x),A.af(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eZ(A.aL(A.ag(x),A.af(x)-1,1,0,0,0,0),A.aL(A.ag(x),A.af(x),0,0,0,0,0),u)],y.N,u)},
aA(){var x,w=this
w.aT()
x=w.ga8E().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b6S(w.gbc6(),y.H)},
M4(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$M4=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.n(new B.bZp(s))
v=3
p=s.gF()
o=p.l(0,$.cy(),y.e)
p=p.l(0,$.a2(),y.Y).d
n=s.w
n===$&&A.b()
x=6
return A.c(o.aFd(p,n.a,n.b),$async$M4)
case 6:r=e
if(s.c!=null)s.n(new B.bZq(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.Q(l)
if(p instanceof A.ak){q=p
if(s.c!=null)s.n(new B.bZr(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.n(new B.bZs(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$M4,w)},
M5(d){return this.bhW(d)},
bhW(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$M5=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.c8(),y.S).$0()
s=u.c
s.toString
r=A.aL(2024,1,1,0,0,0,0)
q=A.aL(A.ag(t),A.af(t),A.aD(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.to(s,r,null,p,q,null),$async$M5)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dI(o.a).a,864e8)>366){u.c.V(y.I).f.av(C.kE)
x=1
break}u.n(new B.bZt(u,o))
x=4
break
case 5:u.n(new B.bZu(u,d))
case 4:x=7
return A.c(u.M4(),$async$M5)
case 7:case 1:return A.j(v,w)}})
return A.k($async$M5,w)},
M6(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$M6=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a2(),y.Y).e
r=u.w
r===$&&A.b()
q=B.dIP(o,r.a,s,r.b)
p=t.l(0,$.er(),y.L)
n=p.gim(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iT(q),$async$M6)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.np(C.d_,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.bZv(q)),$async$M6)
case 6:case 1:return A.j(v,w)}})
return A.k($async$M6,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b7(a0,0,new B.bZy())
if(a2==null)a2=0
x=a1?e:C.e.b7(a0,0,new B.bZz())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ck(e,e,e,C.ft,e,D.cVs,!a1||a0.length===0?e:f.gbc7(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.az(a3,C.aC,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga8E()
s=A.X(new A.bZ(s,A.r(s).i("bZ<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.eg(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.bZA(f,o),f.x===o,e,e,e,e,e))}t=A.d2(C.aO,t,C.aR,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.aq,A.f("\u0645\u0646 "+A.eP(s.a)+" \u0625\u0644\u0649 "+A.eP(f.w.b),e,e,e,e,C.ac,e,e),C.B],w)
if(f.Q)s.push(C.kr)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.cm,e,e))
if(a1&&!f.Q){a1=A.a([new A.bL(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iN,e,e),C.ak,e,D.cWB)],w)
if(a0.length===0)a1.push(D.c_8)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.r4(q,n.a))C.e.v(r,A.a([new A.fU(new B.bZB(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.ab,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oI,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.eA,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.eA,C.fg,e)
g=j.r
q.push(new A.cH(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bp(1,C.ad,i,e),new A.b0(90,e,h,e),new A.b0(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.av,C.fg,e),e)],w),e))}r.push(new A.M(C.dN,new A.bL(A.O(q,C.H,e,C.p,C.q,0,C.t),C.f8,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bN(new A.da("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fn,C.ar,v,e),e,A.b7(!0,new A.cf(C.bJ,e,e,new A.bn(new A.as(0,u,0,1/0),A.bJ(s,e,e,C.ec,e,C.Q,!1),e),e),!0,C.F,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,RL)","x<~>()"])
B.bbq.prototype={
$2(d,e){return d+e.f},
$S:528}
B.bbp.prototype={
$2(d,e){return d+e.r},
$S:528}
B.cMQ.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.agR("\u0645\u062c\u0645\u0648\u0639 "+B.d0M(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.bZp.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.bZq.prototype={
$0(){return this.a.y=B.dHY(this.b)},
$S:0}
B.bZr.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.bZs.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bZt.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.bZu.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga8E().h(0,w)
w.toString
x.w=w},
$S:0}
B.bZv.prototype={
$1(d){return $.CG().qF(this.a,null,d)},
$S:40}
B.bZy.prototype={
$2(d,e){return d+e.ga_J()},
$S:z+0}
B.bZz.prototype={
$2(d,e){return d+e.ga_C()},
$S:z+0}
B.bZA.prototype={
$1(d){return this.a.M5(this.b)},
$S:4}
B.bZB.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.r4(u.a,s))r.push(u)}return new A.M(D.awK,A.f(A.eP(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b7(r,0,new B.bZw()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b7(r,0,new B.bZx())),t,t,t,t,D.cmT,t,t),t)},
$S:204}
B.bZw.prototype={
$2(d,e){return d+e.ga_J()},
$S:z+0}
B.bZx.prototype={
$2(d,e){return d+e.ga_C()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ab1.prototype,"gbc6","M4",1)
x(w,"gbc7","M6",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.RL,A.V)
w(A.iN,[B.bbq,B.bbp,B.bZy,B.bZz,B.bZw,B.bZx])
w(A.hU,[B.cMQ,B.bZp,B.bZq,B.bZr,B.bZs,B.bZt,B.bZu])
x(B.JM,A.iA)
x(B.ab1,A.iO)
w(A.h_,[B.bZv,B.bZA,B.bZB])})()
A.hK(b.typeUniverse,JSON.parse('{"JM":{"T":[],"n":[]},"ab1":{"a6":["JM"]}}'))
var y=(function rtii(){var x=A.a9
return{T:x("eZ<b1>"),S:x("b1()"),e:x("xX"),b:x("y<RL>"),U:x("y<vY>"),p:x("y<n>"),q:x("vY"),w:x("hE"),N:x("d"),O:x("e<d>"),L:x("nG"),I:x("kH"),Y:x("e9?"),H:x("~")}})();(function constants(){D.awK=new A.aq(0,12,0,4)
D.cAC=new A.A("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ac,null,C.aA,null,null,null,null,null,null,null,null,null,null,null,null)
D.c_8=new A.M(C.az,D.cAC,null)
D.cmT=new A.N(!0,C.z,null,null,null,null,null,C.bN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cVs=new A.e("journal-print",y.O)
D.cWB=new A.e("journal-total",y.O)})()};
(a=>{a["B3wOeX2nkC6tNJYaS1jNxUs4/24="]=a.current})($__dart_deferred_initializers__);