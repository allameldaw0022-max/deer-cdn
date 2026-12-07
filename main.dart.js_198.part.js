((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dOr(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a5(d),w=y.U,v=null;x.q();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fh()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Sc(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gav(s).d.push(u)}return s},
ahD(d){var x=A.K(d,"&","&amp;")
x=A.K(x,"<","&lt;")
return A.K(x,">","&gt;")},
dPj(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dK(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.ahD(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.ahD(g)+" \xb7 "+B.ahD(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.ahD("\u0645\u0646 "+B.d70(a8)+" \u0625\u0644\u0649 "+B.d70(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cSF(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aJ(A.ad(r),A.af(r),A.aD(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.ef[A.iB(q)-1]
p=C.dj[A.af(q)-1]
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
r='<table><tr><th colspan="4">'+r+" "+A.ad(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.K(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d2(s.d,0,w),p=J.a5(r.a),o=r.b,r=new A.b7(p,o,A.r(r).i("b7<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a2(A.by())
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
a5.a+=h}a4.c=a4.c+s.ga0o()
a4.b=a4.b+s.ga0h()
v+=s.ga0o()
u+=s.ga0h()}x.$0()
a6="<p><b>"+B.ahD("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aUr(a6.charCodeAt(0)==0?a6:a6)},
d70(d){return""+A.ad(d)+"/"+C.f.ag(C.h.j(A.af(d)),2,"0")+"/"+C.f.ag(C.h.j(A.aD(d)),2,"0")},
dxP(){return new B.K5(null)},
Sc:function Sc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bco:function bco(){},
bcn:function bcn(){},
cSF:function cSF(d,e){this.a=d
this.b=e},
K5:function K5(d){this.a=d},
abF:function abF(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
c0N:function c0N(d){this.a=d},
c0O:function c0O(d,e){this.a=d
this.b=e},
c0P:function c0P(d,e){this.a=d
this.b=e},
c0Q:function c0Q(d){this.a=d},
c0R:function c0R(d,e){this.a=d
this.b=e},
c0S:function c0S(d,e){this.a=d
this.b=e},
c0T:function c0T(d){this.a=d},
c0W:function c0W(){},
c0X:function c0X(){},
c0Y:function c0Y(d,e){this.a=d
this.b=e},
c0Z:function c0Z(d,e,f){this.a=d
this.b=e
this.c=f},
c0U:function c0U(){},
c0V:function c0V(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[26],B)
D=c[59]
B.Sc.prototype={
ga0o(){return C.e.b3(this.d,0,new B.bco())},
ga0h(){return C.e.b3(this.d,0,new B.bcn())}}
B.K5.prototype={
X(){return new B.abF()}}
B.abF.prototype={
ga9k(){var x=this.gF().l(0,$.bX(),y.S).$0(),w=A.aJ(A.ad(x),A.af(x),A.aD(x),0,0,0,0),v=w.cz(-864e8),u=y.T
return A.H(["\u0627\u0644\u064a\u0648\u0645",new A.f0(w,w,u),"\u0623\u0645\u0633",new A.f0(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.f0(A.aJ(A.ad(x),A.af(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.f0(A.aJ(A.ad(x),A.af(x)-1,1,0,0,0,0),A.aJ(A.ad(x),A.af(x),0,0,0,0,0),u)],y.N,u)},
az(){var x,w=this
w.aS()
x=w.ga9k().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b7X(w.gbdw(),y.H)},
Mk(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$Mk=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.c0N(s))
v=3
p=s.gF()
o=p.l(0,$.cp(),y.e)
p=p.l(0,$.a_(),y.Y).w
n=s.w
n===$&&A.b()
x=6
return A.c(o.aGe(p,n.a,n.b),$async$Mk)
case 6:r=e
if(s.c!=null)s.m(new B.c0O(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.Q(l)
if(p instanceof A.ah){q=p
if(s.c!=null)s.m(new B.c0P(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.c0Q(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Mk,w)},
Ml(d){return this.bjw(d)},
bjw(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$Ml=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.bX(),y.S).$0()
s=u.c
s.toString
r=A.aJ(2024,1,1,0,0,0,0)
q=A.aJ(A.ad(t),A.af(t),A.aD(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.ty(s,r,null,p,q,null),$async$Ml)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dJ(o.a).a,864e8)>366){u.c.S(y.I).f.ak(C.kJ)
x=1
break}u.m(new B.c0R(u,o))
x=4
break
case 5:u.m(new B.c0S(u,d))
case 4:x=7
return A.c(u.Mk(),$async$Ml)
case 7:case 1:return A.j(v,w)}})
return A.k($async$Ml,w)},
Mm(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Mm=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a_(),y.Y).x
r=u.w
r===$&&A.b()
q=B.dPj(o,r.a,s,r.b)
p=t.l(0,$.ee(),y.L)
n=p.ghF(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iU(q),$async$Mm)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.mP(C.cU,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c0T(q)),$async$Mm)
case 6:case 1:return A.j(v,w)}})
return A.k($async$Mm,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b3(a0,0,new B.c0W())
if(a2==null)a2=0
x=a1?e:C.e.b3(a0,0,new B.c0X())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ck(e,e,e,C.fa,e,D.cZe,!a1||a0.length===0?e:f.gbdx(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.aw(a3,C.at,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga9k()
s=A.a1(new A.c1(s,A.r(s).i("c1<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.eb(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c0Y(f,o),f.x===o,e,e,e,e,e))}t=A.d_(C.aN,t,C.aQ,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.as,A.f("\u0645\u0646 "+A.eG(s.a)+" \u0625\u0644\u0649 "+A.eG(f.w.b),e,e,e,e,C.ab,e,e),C.A],w)
if(f.Q)s.push(C.kw)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.ck,e,e))
if(a1&&!f.Q){a1=A.a([new A.bI(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iR,e,e),C.ai,e,D.d_t)],w)
if(a0.length===0)a1.push(D.c0l)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.ri(q,n.a))C.e.v(r,A.a([new A.fW(new B.c0Z(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.a9,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oJ,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.eB,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.eB,C.fh,e)
g=j.r
q.push(new A.cD(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bi(1,C.ae,i,e),new A.b1(90,e,h,e),new A.b1(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.av,C.fh,e),e)],w),e))}r.push(new A.M(C.dO,new A.bI(A.N(q,C.G,e,C.p,C.q,0,C.t),C.f8,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bF(new A.dc("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fq,C.aw,v,e),e,A.aW(!0,new A.ca(C.bK,e,e,new A.bd(new A.aq(0,u,0,1/0),A.bs(s,e,e,C.ed,e,C.P,!1),e),e),!0,C.E,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Sc)","x<~>()"])
B.bco.prototype={
$2(d,e){return d+e.f},
$S:482}
B.bcn.prototype={
$2(d,e){return d+e.r},
$S:482}
B.cSF.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.ahD("\u0645\u062c\u0645\u0648\u0639 "+B.d70(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c0N.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.c0O.prototype={
$0(){return this.a.y=B.dOr(this.b)},
$S:0}
B.c0P.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.c0Q.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.c0R.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.c0S.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga9k().h(0,w)
w.toString
x.w=w},
$S:0}
B.c0T.prototype={
$1(d){return $.zD().pD(this.a,null,d)},
$S:39}
B.c0W.prototype={
$2(d,e){return d+e.ga0o()},
$S:z+0}
B.c0X.prototype={
$2(d,e){return d+e.ga0h()},
$S:z+0}
B.c0Y.prototype={
$1(d){return this.a.Ml(this.b)},
$S:4}
B.c0Z.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.ri(u.a,s))r.push(u)}return new A.M(D.axe,A.f(A.eG(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b3(r,0,new B.c0U()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b3(r,0,new B.c0V())),t,t,t,t,D.cok,t,t),t)},
$S:212}
B.c0U.prototype={
$2(d,e){return d+e.ga0o()},
$S:z+0}
B.c0V.prototype={
$2(d,e){return d+e.ga0h()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.abF.prototype,"gbdw","Mk",1)
x(w,"gbdx","Mm",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Sc,A.Y)
w(A.iF,[B.bco,B.bcn,B.c0W,B.c0X,B.c0U,B.c0V])
w(A.hP,[B.cSF,B.c0N,B.c0O,B.c0P,B.c0Q,B.c0R,B.c0S])
x(B.K5,A.ic)
x(B.abF,A.iy)
w(A.fX,[B.c0T,B.c0Y,B.c0Z])})()
A.hS(b.typeUniverse,JSON.parse('{"K5":{"S":[],"n":[]},"abF":{"a4":["K5"]}}'))
var y=(function rtii(){var x=A.a9
return{T:x("f0<b3>"),S:x("b3()"),e:x("q8"),b:x("A<Sc>"),U:x("A<wc>"),p:x("A<n>"),q:x("wc"),w:x("hk"),N:x("d"),O:x("e<d>"),L:x("nP"),I:x("kk"),Y:x("dY?"),H:x("~")}})();(function constants(){D.axe=new A.ar(0,12,0,4)
D.cCF=new A.y("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aD,null,null,null,null,null,null,null,null,null,null,null,null)
D.c0l=new A.M(C.am,D.cCF,null)
D.cok=new A.P(!0,C.z,null,null,null,null,null,C.bO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cZe=new A.e("journal-print",y.O)
D.d_t=new A.e("journal-total",y.O)})()};
(a=>{a["D89uRy9l5CZcePMa92tS+lAMrEg="]=a.current})($__dart_deferred_initializers__);