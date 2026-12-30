((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dVk(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a4(d),w=y.U,v=null;x.n();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fl()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Sv(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gau(s).d.push(u)}return s},
aih(d){var x=A.J(d,"&","&amp;")
x=A.J(x,"<","&lt;")
return A.J(x,">","&gt;")},
dWf(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dP(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.aih(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.aih(g)+" \xb7 "+B.aih(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.aih("\u0645\u0646 "+B.ddf(a8)+" \u0625\u0644\u0649 "+B.ddf(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cYc(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aH(A.ad(r),A.ac(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.dW[A.ig(q)-1]
p=C.d9[A.ac(q)-1]
r=A.J(r+"\u060c "+A.aC(q)+" "+p,f,e)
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
r='<table><tr><th colspan="4">'+r+" "+A.ad(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.J(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d2(s.d,0,w),p=J.a4(r.a),o=r.b,r=new A.b5(p,o,A.t(r).i("b5<1>")),n=s.b;r.n();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a3(A.bA())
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
i=i===0?"":A.u(i)
h=l.r
h=h===0?"":A.u(h)
h="<tr><td>"+m+"</td><td>"+k+j+a3+i+a3+h+"</td></tr>"
a5.a+=h}a4.c=a4.c+s.ga1t()
a4.b=a4.b+s.ga1m()
v+=s.ga1t()
u+=s.ga1m()}x.$0()
a6="<p><b>"+B.aih("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.u(v)+" / "+A.u(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aVt(a6.charCodeAt(0)==0?a6:a6)},
ddf(d){return""+A.ad(d)+"/"+C.f.af(C.h.j(A.ac(d)),2,"0")+"/"+C.f.af(C.h.j(A.aC(d)),2,"0")},
dEC(){return new B.Kj(null)},
Sv:function Sv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdR:function bdR(){},
bdQ:function bdQ(){},
cYc:function cYc(d,e){this.a=d
this.b=e},
Kj:function Kj(d){this.a=d},
ach:function ach(){var _=this
_.Q=$
_.as="\u0627\u0644\u064a\u0648\u0645"
_.ax=_.at=null
_.ay=!1
_.d=$
_.c=_.a=null},
c3G:function c3G(d){this.a=d},
c3H:function c3H(d,e){this.a=d
this.b=e},
c3I:function c3I(d,e){this.a=d
this.b=e},
c3J:function c3J(d){this.a=d},
c3K:function c3K(d,e){this.a=d
this.b=e},
c3L:function c3L(d,e){this.a=d
this.b=e},
c3M:function c3M(d){this.a=d},
c3P:function c3P(){},
c3Q:function c3Q(){},
c3R:function c3R(d,e){this.a=d
this.b=e},
c3S:function c3S(d,e,f){this.a=d
this.b=e
this.c=f},
c3N:function c3N(){},
c3O:function c3O(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[27],B)
D=c[63]
B.Sv.prototype={
ga1t(){return C.e.b_(this.d,0,new B.bdR())},
ga1m(){return C.e.b_(this.d,0,new B.bdQ())}}
B.Kj.prototype={
a_(){return new B.ach()}}
B.ach.prototype={
gaap(){var x=this.gF().l(0,$.bR(),y.S).$0(),w=A.aH(A.ad(x),A.ac(x),A.aC(x),0,0,0,0),v=w.co(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.eW(w,w,u),"\u0623\u0645\u0633",new A.eW(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eW(A.aH(A.ad(x),A.ac(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eW(A.aH(A.ad(x),A.ac(x)-1,1,0,0,0,0),A.aH(A.ad(x),A.ac(x),0,0,0,0,0),u)],y.N,u)},
av(){var x,w=this
w.ei()
x=w.gaap().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.Q=x
A.b9p(w.gbfv(),y.H)},
N6(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$N6=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:if(s.c!=null)s.p(new B.c3G(s))
v=3
p=s.gF()
o=p.l(0,$.cf(),y.e)
p=p.l(0,$.U(),y.Y).x
n=s.Q
n===$&&A.b()
x=6
return A.c(o.aHE(p,n.a,n.b),$async$N6)
case 6:r=e
if(s.c!=null)s.p(new B.c3H(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.O(l)
if(p instanceof A.ab){q=p
if(s.c!=null)s.p(new B.c3I(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c3J(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$N6,w)},
N7(d){return this.blL(d)},
blL(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$N7=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.bR(),y.S).$0()
s=u.c
s.toString
r=A.aH(2024,1,1,0,0,0,0)
q=A.aH(A.ad(t),A.ac(t),A.aC(t),0,0,0,0)
p=u.Q
p===$&&A.b()
x=6
return A.c(A.rc(s,r,null,p,q,null),$async$N7)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a7(o.b.dL(o.a).a,864e8)>366){u.c.O(y.I).f.aa(C.kQ)
x=1
break}if(u.c!=null)u.p(new B.c3K(u,o))
x=4
break
case 5:if(u.c!=null)u.p(new B.c3L(u,d))
case 4:x=7
return A.c(u.N6(),$async$N7)
case 7:case 1:return A.j(v,w)}})
return A.k($async$N7,w)},
N8(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$N8=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.at
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.U(),y.Y).y
r=u.Q
r===$&&A.b()
q=B.dWf(o,r.a,s,r.b)
p=t.l(0,$.ee(),y.L)
n=p.gh9(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iL(q),$async$N8)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.lF(C.cJ,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c3M(q)),$async$N8)
case 6:case 1:return A.j(v,w)}})
return A.k($async$N8,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.at,a1=a0==null,a2=a1?e:C.e.b_(a0,0,new B.c3P())
if(a2==null)a2=0
x=a1?e:C.e.b_(a0,0,new B.c3Q())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ci(e,e,e,C.eV,e,D.d2J,!a1||a0.length===0?e:f.gbfw(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.av(a3,C.av,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.gaap()
s=A.a1(new A.c2(s,A.t(s).i("c2<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.dG(e,e,new A.d("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c3R(f,o),f.as===o,e,e,e,e,e))}t=A.cS(C.aJ,t,C.aK,6,6)
s=f.Q
s===$&&A.b()
s=A.a([t,C.al,A.f("\u0645\u0646 "+A.ek(s.a)+" \u0625\u0644\u0649 "+A.ek(f.Q.b),e,e,e,e,C.ab,e,e),C.A],w)
if(f.ay)s.push(C.kC)
t=f.ax
if(t!=null)s.push(A.f(t,e,e,e,e,C.cj,e,e))
if(a1&&!f.ay){a1=A.a([new A.bL(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.u(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(x)+" "+$.q().w,e,e,e,e,C.j_,e,e),C.ak,e,D.d40)],w)
if(a0.length===0)a1.push(D.c1x)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.ry(q,n.a))C.e.v(r,A.a([new A.h4(new B.c3S(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.aa,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.id,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.ea,e,e)
h=j.f
h=A.f(h===0?"":A.u(h),e,e,e,e,C.ea,C.f4,e)
g=j.r
q.push(new A.cB(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bk(1,C.ae,i,e),new A.b2(90,e,h,e),new A.b2(90,e,A.f(g===0?"":A.u(g),e,e,e,e,C.as,C.f4,e),e)],w),e))}r.push(new A.L(C.dT,new A.bL(A.M(q,C.E,e,C.p,C.q,0,C.t),C.fg,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bG(new A.dg("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fs,C.aw,v,e),e,A.aU(!0,new A.bT(C.bD,e,e,new A.be(new A.aq(0,u,0,1/0),A.by(s,e,e,C.e4,e,C.L,!1),e),e),!0,C.D,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Sv)","x<~>()"])
B.bdR.prototype={
$2(d,e){return d+e.f},
$S:552}
B.bdQ.prototype={
$2(d,e){return d+e.r},
$S:552}
B.cYc.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.aih("\u0645\u062c\u0645\u0648\u0639 "+B.ddf(u))+w+A.u(v.c)+w+A.u(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c3G.prototype={
$0(){var x=this.a
x.ay=!0
x.ax=null},
$S:0}
B.c3H.prototype={
$0(){return this.a.at=B.dVk(this.b)},
$S:0}
B.c3I.prototype={
$0(){return this.a.ax=this.b.a},
$S:0}
B.c3J.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.c3K.prototype={
$0(){var x=this.a
x.as="custom"
x.Q=this.b},
$S:0}
B.c3L.prototype={
$0(){var x=this.a,w=this.b
x.as=w
w=x.gaap().h(0,w)
w.toString
x.Q=w},
$S:0}
B.c3M.prototype={
$1(d){return $.rg().my(this.a,null,d)},
$S:36}
B.c3P.prototype={
$2(d,e){return d+e.ga1t()},
$S:z+0}
B.c3Q.prototype={
$2(d,e){return d+e.ga1m()},
$S:z+0}
B.c3R.prototype={
$1(d){return this.a.N7(this.b)},
$S:4}
B.c3S.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.ry(u.a,s))r.push(u)}return new A.L(D.ay3,A.f(A.ek(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.u(C.e.b_(r,0,new B.c3N()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(C.e.b_(r,0,new B.c3O())),t,t,t,t,D.cpS,t,t),t)},
$S:196}
B.c3N.prototype={
$2(d,e){return d+e.ga1t()},
$S:z+0}
B.c3O.prototype={
$2(d,e){return d+e.ga1m()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ach.prototype,"gbfv","N6",1)
x(w,"gbfw","N8",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Sv,A.a0)
w(A.iq,[B.bdR,B.bdQ,B.c3P,B.c3Q,B.c3N,B.c3O])
w(A.hx,[B.cYc,B.c3G,B.c3H,B.c3I,B.c3J,B.c3K,B.c3L])
x(B.Kj,A.i7)
x(B.ach,A.i6)
w(A.fD,[B.c3M,B.c3R,B.c3S])})()
A.hX(b.typeUniverse,JSON.parse('{"Kj":{"S":[],"n":[]},"ach":{"a6":["Kj"]}}'))
var y=(function rtii(){var x=A.a7
return{T:x("eW<b1>"),S:x("b1()"),e:x("qj"),b:x("A<Sv>"),U:x("A<wj>"),p:x("A<n>"),q:x("wj"),w:x("hk"),N:x("e"),O:x("d<e>"),L:x("n6"),I:x("k9"),Y:x("dW?"),H:x("~")}})();(function constants(){D.ay3=new A.ar(0,12,0,4)
D.cFa=new A.w("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.az,null,null,null,null,null,null,null,null,null,null,null,null)
D.c1x=new A.L(C.ao,D.cFa,null)
D.cpS=new A.R(!0,C.z,null,null,null,null,null,C.bQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.d2J=new A.d("journal-print",y.O)
D.d40=new A.d("journal-total",y.O)})()};
(a=>{a["0ohMIk55m5ValwveCNDFbsv27JY="]=a.current})($__dart_deferred_initializers__);