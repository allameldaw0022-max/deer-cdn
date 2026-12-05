((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dNm(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a6(d),w=y.U,v=null;x.q();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fg()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.S6(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gav(s).d.push(u)}return s},
ahu(d){var x=A.K(d,"&","&amp;")
x=A.K(x,"<","&lt;")
return A.K(x,">","&gt;")},
dOe(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dJ(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.ahu(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.ahu(g)+" \xb7 "+B.ahu(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.ahu("\u0645\u0646 "+B.d63(a8)+" \u0625\u0644\u0649 "+B.d63(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cRV(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.y)(a7),++t){s=a7[t]
r=s.a
q=A.aI(A.af(r),A.ag(r),A.aD(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.ef[A.iz(q)-1]
p=C.dj[A.ag(q)-1]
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
a5.a+=r}for(r=A.d1(s.d,0,w),p=J.a6(r.a),o=r.b,r=new A.b7(p,o,A.r(r).i("b7<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a2(A.bw())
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
a5.a+=h}a4.c=a4.c+s.ga0i()
a4.b=a4.b+s.ga0b()
v+=s.ga0i()
u+=s.ga0b()}x.$0()
a6="<p><b>"+B.ahu("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aUa(a6.charCodeAt(0)==0?a6:a6)},
d63(d){return""+A.af(d)+"/"+C.f.ag(C.h.j(A.ag(d)),2,"0")+"/"+C.f.ag(C.h.j(A.aD(d)),2,"0")},
dwM(){return new B.K_(null)},
S6:function S6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bc9:function bc9(){},
bc8:function bc8(){},
cRV:function cRV(d,e){this.a=d
this.b=e},
K_:function K_(d){this.a=d},
abw:function abw(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
c0h:function c0h(d){this.a=d},
c0i:function c0i(d,e){this.a=d
this.b=e},
c0j:function c0j(d,e){this.a=d
this.b=e},
c0k:function c0k(d){this.a=d},
c0l:function c0l(d,e){this.a=d
this.b=e},
c0m:function c0m(d,e){this.a=d
this.b=e},
c0n:function c0n(d){this.a=d},
c0q:function c0q(){},
c0r:function c0r(){},
c0s:function c0s(d,e){this.a=d
this.b=e},
c0t:function c0t(d,e,f){this.a=d
this.b=e
this.c=f},
c0o:function c0o(){},
c0p:function c0p(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[26],B)
D=c[60]
B.S6.prototype={
ga0i(){return C.e.b3(this.d,0,new B.bc9())},
ga0b(){return C.e.b3(this.d,0,new B.bc8())}}
B.K_.prototype={
X(){return new B.abw()}}
B.abw.prototype={
ga9e(){var x=this.gF().l(0,$.bX(),y.S).$0(),w=A.aI(A.af(x),A.ag(x),A.aD(x),0,0,0,0),v=w.cz(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.f0(w,w,u),"\u0623\u0645\u0633",new A.f0(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.f0(A.aI(A.af(x),A.ag(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.f0(A.aI(A.af(x),A.ag(x)-1,1,0,0,0,0),A.aI(A.af(x),A.ag(x),0,0,0,0,0),u)],y.N,u)},
az(){var x,w=this
w.aS()
x=w.ga9e().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b7I(w.gbdk(),y.H)},
Mj(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$Mj=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.c0h(s))
v=3
p=s.gF()
o=p.l(0,$.cv(),y.e)
p=p.l(0,$.a1(),y.Y).f
n=s.w
n===$&&A.b()
x=6
return A.c(o.aG5(p,n.a,n.b),$async$Mj)
case 6:r=e
if(s.c!=null)s.m(new B.c0i(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.Q(l)
if(p instanceof A.ah){q=p
if(s.c!=null)s.m(new B.c0j(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.c0k(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Mj,w)},
Mk(d){return this.bjj(d)},
bjj(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$Mk=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.bX(),y.S).$0()
s=u.c
s.toString
r=A.aI(2024,1,1,0,0,0,0)
q=A.aI(A.af(t),A.ag(t),A.aD(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.tw(s,r,null,p,q,null),$async$Mk)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dJ(o.a).a,864e8)>366){u.c.T(y.I).f.am(C.kK)
x=1
break}u.m(new B.c0l(u,o))
x=4
break
case 5:u.m(new B.c0m(u,d))
case 4:x=7
return A.c(u.Mj(),$async$Mk)
case 7:case 1:return A.j(v,w)}})
return A.k($async$Mk,w)},
Ml(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Ml=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a1(),y.Y).r
r=u.w
r===$&&A.b()
q=B.dOe(o,r.a,s,r.b)
p=t.l(0,$.em(),y.L)
n=p.gio(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iU(q),$async$Ml)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.nx(C.d0,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c0n(q)),$async$Ml)
case 6:case 1:return A.j(v,w)}})
return A.k($async$Ml,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b3(a0,0,new B.c0q())
if(a2==null)a2=0
x=a1?e:C.e.b3(a0,0,new B.c0r())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ck(e,e,e,C.fv,e,D.cYB,!a1||a0.length===0?e:f.gbdl(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.av(a3,C.at,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga9e()
s=A.a0(new A.c1(s,A.r(s).i("c1<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.y)(s),++p){o=s[p]
t.push(A.eh(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c0s(f,o),f.x===o,e,e,e,e,e))}t=A.d_(C.aN,t,C.aQ,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.ar,A.f("\u0645\u0646 "+A.eT(s.a)+" \u0625\u0644\u0649 "+A.eT(f.w.b),e,e,e,e,C.ab,e,e),C.A],w)
if(f.Q)s.push(C.kx)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.ck,e,e))
if(a1&&!f.Q){a1=A.a([new A.bI(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iQ,e,e),C.ai,e,D.cZO)],w)
if(a0.length===0)a1.push(D.c07)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.y)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.re(q,n.a))C.e.v(r,A.a([new A.fW(new B.c0t(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.a9,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oI,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.y)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.eB,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.eB,C.fg,e)
g=j.r
q.push(new A.cC(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bi(1,C.ae,i,e),new A.b1(90,e,h,e),new A.b1(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.ax,C.fg,e),e)],w),e))}r.push(new A.M(C.dO,new A.bI(A.N(q,C.G,e,C.p,C.q,0,C.t),C.f8,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bG(new A.de("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fp,C.av,v,e),e,A.aX(!0,new A.cc(C.bK,e,e,new A.bd(new A.aq(0,u,0,1/0),A.bs(s,e,e,C.ed,e,C.Q,!1),e),e),!0,C.E,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,S6)","x<~>()"])
B.bc9.prototype={
$2(d,e){return d+e.f},
$S:539}
B.bc8.prototype={
$2(d,e){return d+e.r},
$S:539}
B.cRV.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.ahu("\u0645\u062c\u0645\u0648\u0639 "+B.d63(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c0h.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.c0i.prototype={
$0(){return this.a.y=B.dNm(this.b)},
$S:0}
B.c0j.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.c0k.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.c0l.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.c0m.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga9e().h(0,w)
w.toString
x.w=w},
$S:0}
B.c0n.prototype={
$1(d){return $.CQ().qH(this.a,null,d)},
$S:39}
B.c0q.prototype={
$2(d,e){return d+e.ga0i()},
$S:z+0}
B.c0r.prototype={
$2(d,e){return d+e.ga0b()},
$S:z+0}
B.c0s.prototype={
$1(d){return this.a.Mk(this.b)},
$S:4}
B.c0t.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.y)(x),++v){u=x[v]
if(A.re(u.a,s))r.push(u)}return new A.M(D.ax8,A.f(A.eT(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b3(r,0,new B.c0o()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b3(r,0,new B.c0p())),t,t,t,t,D.cnZ,t,t),t)},
$S:190}
B.c0o.prototype={
$2(d,e){return d+e.ga0i()},
$S:z+0}
B.c0p.prototype={
$2(d,e){return d+e.ga0b()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.abw.prototype,"gbdk","Mj",1)
x(w,"gbdl","Ml",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.S6,A.X)
w(A.iF,[B.bc9,B.bc8,B.c0q,B.c0r,B.c0o,B.c0p])
w(A.hP,[B.cRV,B.c0h,B.c0i,B.c0j,B.c0k,B.c0l,B.c0m])
x(B.K_,A.ib)
x(B.abw,A.iw)
w(A.fX,[B.c0n,B.c0s,B.c0t])})()
A.hS(b.typeUniverse,JSON.parse('{"K_":{"S":[],"n":[]},"abw":{"a4":["K_"]}}'))
var y=(function rtii(){var x=A.aa
return{T:x("f0<b3>"),S:x("b3()"),e:x("rx"),b:x("A<S6>"),U:x("A<w8>"),p:x("A<n>"),q:x("w8"),w:x("hk"),N:x("d"),O:x("e<d>"),L:x("nN"),I:x("kk"),Y:x("dY?"),H:x("~")}})();(function constants(){D.ax8=new A.as(0,12,0,4)
D.cCd=new A.z("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aC,null,null,null,null,null,null,null,null,null,null,null,null)
D.c07=new A.M(C.ao,D.cCd,null)
D.cnZ=new A.P(!0,C.z,null,null,null,null,null,C.bO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cYB=new A.e("journal-print",y.O)
D.cZO=new A.e("journal-total",y.O)})()};
(a=>{a["HHmFswRGDR3FFGsTTNDkipjw2E8="]=a.current})($__dart_deferred_initializers__);