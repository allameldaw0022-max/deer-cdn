((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dUS(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a4(d),w=y.U,v=null;x.n();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fl()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Su(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gau(s).d.push(u)}return s},
aie(d){var x=A.J(d,"&","&amp;")
x=A.J(x,"<","&lt;")
return A.J(x,">","&gt;")},
dVM(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dN(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.aie(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.aie(g)+" \xb7 "+B.aie(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.aie("\u0645\u0646 "+B.dcS(a8)+" \u0625\u0644\u0649 "+B.dcS(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cXT(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aH(A.ad(r),A.ac(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.dU[A.ie(q)-1]
p=C.d8[A.ac(q)-1]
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
a5.a+=r}for(r=A.d0(s.d,0,w),p=J.a4(r.a),o=r.b,r=new A.b5(p,o,A.t(r).i("b5<1>")),n=s.b;r.n();){m=r.c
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
a5.a+=h}a4.c=a4.c+s.ga1m()
a4.b=a4.b+s.ga1f()
v+=s.ga1m()
u+=s.ga1f()}x.$0()
a6="<p><b>"+B.aie("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.u(v)+" / "+A.u(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aVn(a6.charCodeAt(0)==0?a6:a6)},
dcS(d){return""+A.ad(d)+"/"+C.f.af(C.h.j(A.ac(d)),2,"0")+"/"+C.f.af(C.h.j(A.aC(d)),2,"0")},
dEa(){return new B.Kf(null)},
Su:function Su(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdM:function bdM(){},
bdL:function bdL(){},
cXT:function cXT(d,e){this.a=d
this.b=e},
Kf:function Kf(d){this.a=d},
ace:function ace(){var _=this
_.Q=$
_.as="\u0627\u0644\u064a\u0648\u0645"
_.ax=_.at=null
_.ay=!1
_.d=$
_.c=_.a=null},
c3p:function c3p(d){this.a=d},
c3q:function c3q(d,e){this.a=d
this.b=e},
c3r:function c3r(d,e){this.a=d
this.b=e},
c3s:function c3s(d){this.a=d},
c3t:function c3t(d,e){this.a=d
this.b=e},
c3u:function c3u(d,e){this.a=d
this.b=e},
c3v:function c3v(d){this.a=d},
c3y:function c3y(){},
c3z:function c3z(){},
c3A:function c3A(d,e){this.a=d
this.b=e},
c3B:function c3B(d,e,f){this.a=d
this.b=e
this.c=f},
c3w:function c3w(){},
c3x:function c3x(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[27],B)
D=c[63]
B.Su.prototype={
ga1m(){return C.e.b_(this.d,0,new B.bdM())},
ga1f(){return C.e.b_(this.d,0,new B.bdL())}}
B.Kf.prototype={
a_(){return new B.ace()}}
B.ace.prototype={
gaai(){var x=this.gF().l(0,$.bR(),y.S).$0(),w=A.aH(A.ad(x),A.ac(x),A.aC(x),0,0,0,0),v=w.co(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.eV(w,w,u),"\u0623\u0645\u0633",new A.eV(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eV(A.aH(A.ad(x),A.ac(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eV(A.aH(A.ad(x),A.ac(x)-1,1,0,0,0,0),A.aH(A.ad(x),A.ac(x),0,0,0,0,0),u)],y.N,u)},
av(){var x,w=this
w.ei()
x=w.gaai().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.Q=x
A.b9k(w.gbfn(),y.H)},
N3(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$N3=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:if(s.c!=null)s.q(new B.c3p(s))
v=3
p=s.gF()
o=p.l(0,$.cf(),y.e)
p=p.l(0,$.U(),y.Y).x
n=s.Q
n===$&&A.b()
x=6
return A.c(o.aHz(p,n.a,n.b),$async$N3)
case 6:r=e
if(s.c!=null)s.q(new B.c3q(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.O(l)
if(p instanceof A.ab){q=p
if(s.c!=null)s.q(new B.c3r(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.q(new B.c3s(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$N3,w)},
N4(d){return this.blD(d)},
blD(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$N4=A.h(function(e,f){if(e===1)return A.i(f,w)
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
return A.c(A.r8(s,r,null,p,q,null),$async$N4)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a7(o.b.dL(o.a).a,864e8)>366){u.c.O(y.I).f.ab(C.kP)
x=1
break}if(u.c!=null)u.q(new B.c3t(u,o))
x=4
break
case 5:if(u.c!=null)u.q(new B.c3u(u,d))
case 4:x=7
return A.c(u.N3(),$async$N4)
case 7:case 1:return A.j(v,w)}})
return A.k($async$N4,w)},
N5(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$N5=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.at
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.U(),y.Y).y
r=u.Q
r===$&&A.b()
q=B.dVM(o,r.a,s,r.b)
p=t.l(0,$.ed(),y.L)
n=p.gh9(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iL(q),$async$N5)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.lF(C.cI,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c3v(q)),$async$N5)
case 6:case 1:return A.j(v,w)}})
return A.k($async$N5,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.at,a1=a0==null,a2=a1?e:C.e.b_(a0,0,new B.c3y())
if(a2==null)a2=0
x=a1?e:C.e.b_(a0,0,new B.c3z())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.cg(e,e,e,C.eT,e,D.d2j,!a1||a0.length===0?e:f.gbfo(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.av(a3,C.av,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.gaai()
s=A.a1(new A.c5(s,A.t(s).i("c5<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.dI(e,e,new A.d("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c3A(f,o),f.as===o,e,e,e,e,e))}t=A.cZ(C.aJ,t,C.aL,6,6)
s=f.Q
s===$&&A.b()
s=A.a([t,C.am,A.f("\u0645\u0646 "+A.ej(s.a)+" \u0625\u0644\u0649 "+A.ej(f.Q.b),e,e,e,e,C.ac,e,e),C.A],w)
if(f.ay)s.push(C.kB)
t=f.ax
if(t!=null)s.push(A.f(t,e,e,e,e,C.ci,e,e))
if(a1&&!f.ay){a1=A.a([new A.bL(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.u(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(x)+" "+$.q().w,e,e,e,e,C.iY,e,e),C.ak,e,D.d3B)],w)
if(a0.length===0)a1.push(D.c1n)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.ru(q,n.a))C.e.v(r,A.a([new A.h4(new B.c3B(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.aa,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.jN,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.e9,e,e)
h=j.f
h=A.f(h===0?"":A.u(h),e,e,e,e,C.e9,C.fl,e)
g=j.r
q.push(new A.cA(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bk(1,C.ae,i,e),new A.b2(90,e,h,e),new A.b2(90,e,A.f(g===0?"":A.u(g),e,e,e,e,C.as,C.fl,e),e)],w),e))}r.push(new A.L(C.dR,new A.bL(A.M(q,C.E,e,C.p,C.q,0,C.t),C.fe,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bG(new A.df("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fr,C.aw,v,e),e,A.aU(!0,new A.bT(C.bC,e,e,new A.bg(new A.aq(0,u,0,1/0),A.by(s,e,e,C.e3,e,C.M,!1),e),e),!0,C.D,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Su)","x<~>()"])
B.bdM.prototype={
$2(d,e){return d+e.f},
$S:516}
B.bdL.prototype={
$2(d,e){return d+e.r},
$S:516}
B.cXT.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.aie("\u0645\u062c\u0645\u0648\u0639 "+B.dcS(u))+w+A.u(v.c)+w+A.u(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c3p.prototype={
$0(){var x=this.a
x.ay=!0
x.ax=null},
$S:0}
B.c3q.prototype={
$0(){return this.a.at=B.dUS(this.b)},
$S:0}
B.c3r.prototype={
$0(){return this.a.ax=this.b.a},
$S:0}
B.c3s.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.c3t.prototype={
$0(){var x=this.a
x.as="custom"
x.Q=this.b},
$S:0}
B.c3u.prototype={
$0(){var x=this.a,w=this.b
x.as=w
w=x.gaai().h(0,w)
w.toString
x.Q=w},
$S:0}
B.c3v.prototype={
$1(d){return $.rc().my(this.a,null,d)},
$S:37}
B.c3y.prototype={
$2(d,e){return d+e.ga1m()},
$S:z+0}
B.c3z.prototype={
$2(d,e){return d+e.ga1f()},
$S:z+0}
B.c3A.prototype={
$1(d){return this.a.N4(this.b)},
$S:4}
B.c3B.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.ru(u.a,s))r.push(u)}return new A.L(D.axV,A.f(A.ej(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.u(C.e.b_(r,0,new B.c3w()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(C.e.b_(r,0,new B.c3x())),t,t,t,t,D.cpI,t,t),t)},
$S:205}
B.c3w.prototype={
$2(d,e){return d+e.ga1m()},
$S:z+0}
B.c3x.prototype={
$2(d,e){return d+e.ga1f()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ace.prototype,"gbfn","N3",1)
x(w,"gbfo","N5",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Su,A.a0)
w(A.iq,[B.bdM,B.bdL,B.c3y,B.c3z,B.c3w,B.c3x])
w(A.hw,[B.cXT,B.c3p,B.c3q,B.c3r,B.c3s,B.c3t,B.c3u])
x(B.Kf,A.i6)
x(B.ace,A.i5)
w(A.fD,[B.c3v,B.c3A,B.c3B])})()
A.hX(b.typeUniverse,JSON.parse('{"Kf":{"S":[],"n":[]},"ace":{"a6":["Kf"]}}'))
var y=(function rtii(){var x=A.a7
return{T:x("eV<b1>"),S:x("b1()"),e:x("qi"),b:x("A<Su>"),U:x("A<wj>"),p:x("A<n>"),q:x("wj"),w:x("hk"),N:x("e"),O:x("d<e>"),L:x("n5"),I:x("k6"),Y:x("dU?"),H:x("~")}})();(function constants(){D.axV=new A.ar(0,12,0,4)
D.cEV=new A.w("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ac,null,C.aA,null,null,null,null,null,null,null,null,null,null,null,null)
D.c1n=new A.L(C.ao,D.cEV,null)
D.cpI=new A.R(!0,C.z,null,null,null,null,null,C.bP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.d2j=new A.d("journal-print",y.O)
D.d3B=new A.d("journal-total",y.O)})()};
(a=>{a["Wkn6APkPDBuTVRr1uQUkhAo0TOI="]=a.current})($__dart_deferred_initializers__);