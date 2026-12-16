((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dQp(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a4(d),w=y.U,v=null;x.p();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fa()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Sg(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gav(s).d.push(u)}return s},
ahC(d){var x=A.K(d,"&","&amp;")
x=A.K(x,"<","&lt;")
return A.K(x,">","&gt;")},
dRi(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dH(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.ahC(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.ahC(g)+" \xb7 "+B.ahC(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.ahC("\u0645\u0646 "+B.d9_(a8)+" \u0625\u0644\u0649 "+B.d9_(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cUn(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aK(A.af(r),A.ae(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.e_[A.iq(q)-1]
p=C.dd[A.ae(q)-1]
r=A.K(r+"\u060c "+A.aC(q)+" "+p,f,e)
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
a5.a+=r}for(r=A.d1(s.d,0,w),p=J.a4(r.a),o=r.b,r=new A.b7(p,o,A.t(r).i("b7<1>")),n=s.b;r.p();){m=r.c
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
i=i===0?"":A.u(i)
h=l.r
h=h===0?"":A.u(h)
h="<tr><td>"+m+"</td><td>"+k+j+a3+i+a3+h+"</td></tr>"
a5.a+=h}a4.c=a4.c+s.ga0H()
a4.b=a4.b+s.ga0A()
v+=s.ga0H()
u+=s.ga0A()}x.$0()
a6="<p><b>"+B.ahC("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.u(v)+" / "+A.u(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aUu(a6.charCodeAt(0)==0?a6:a6)},
d9_(d){return""+A.af(d)+"/"+C.f.ah(C.h.j(A.ae(d)),2,"0")+"/"+C.f.ah(C.h.j(A.aC(d)),2,"0")},
dzM(){return new B.K7(null)},
Sg:function Sg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcK:function bcK(){},
bcJ:function bcJ(){},
cUn:function cUn(d,e){this.a=d
this.b=e},
K7:function K7(d){this.a=d},
abF:function abF(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
c1t:function c1t(d){this.a=d},
c1u:function c1u(d,e){this.a=d
this.b=e},
c1v:function c1v(d,e){this.a=d
this.b=e},
c1w:function c1w(d){this.a=d},
c1x:function c1x(d,e){this.a=d
this.b=e},
c1y:function c1y(d,e){this.a=d
this.b=e},
c1z:function c1z(d){this.a=d},
c1C:function c1C(){},
c1D:function c1D(){},
c1E:function c1E(d,e){this.a=d
this.b=e},
c1F:function c1F(d,e,f){this.a=d
this.b=e
this.c=f},
c1A:function c1A(){},
c1B:function c1B(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[26],B)
D=c[59]
B.Sg.prototype={
ga0H(){return C.e.b4(this.d,0,new B.bcK())},
ga0A(){return C.e.b4(this.d,0,new B.bcJ())}}
B.K7.prototype={
Y(){return new B.abF()}}
B.abF.prototype={
ga9A(){var x=this.gF().l(0,$.bS(),y.S).$0(),w=A.aK(A.af(x),A.ae(x),A.aC(x),0,0,0,0),v=w.ci(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.f4(w,w,u),"\u0623\u0645\u0633",new A.f4(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.f4(A.aK(A.af(x),A.ae(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.f4(A.aK(A.af(x),A.ae(x)-1,1,0,0,0,0),A.aK(A.af(x),A.ae(x),0,0,0,0,0),u)],y.N,u)},
aA(){var x,w=this
w.aT()
x=w.ga9A().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b8h(w.gbdS(),y.H)},
Mx(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$Mx=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.c1t(s))
v=3
p=s.gF()
o=p.l(0,$.cm(),y.e)
p=p.l(0,$.V(),y.Y).w
n=s.w
n===$&&A.b()
x=6
return A.c(o.aGs(p,n.a,n.b),$async$Mx)
case 6:r=e
if(s.c!=null)s.m(new B.c1u(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.O(l)
if(p instanceof A.ad){q=p
if(s.c!=null)s.m(new B.c1v(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.c1w(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Mx,w)},
My(d){return this.bjY(d)},
bjY(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$My=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.bS(),y.S).$0()
s=u.c
s.toString
r=A.aK(2024,1,1,0,0,0,0)
q=A.aK(A.af(t),A.ae(t),A.aC(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.tB(s,r,null,p,q,null),$async$My)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a6(o.b.dF(o.a).a,864e8)>366){u.c.P(y.I).f.af(C.kK)
x=1
break}u.m(new B.c1x(u,o))
x=4
break
case 5:u.m(new B.c1y(u,d))
case 4:x=7
return A.c(u.Mx(),$async$My)
case 7:case 1:return A.j(v,w)}})
return A.k($async$My,w)},
Mz(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Mz=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.V(),y.Y).x
r=u.w
r===$&&A.b()
q=B.dRi(o,r.a,s,r.b)
p=t.l(0,$.e9(),y.L)
n=p.gh8(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iA(q),$async$Mz)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.lZ(C.cE,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c1z(q)),$async$Mz)
case 6:case 1:return A.j(v,w)}})
return A.k($async$Mz,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b4(a0,0,new B.c1C())
if(a2==null)a2=0
x=a1?e:C.e.b4(a0,0,new B.c1D())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.cl(e,e,e,C.eQ,e,D.d_A,!a1||a0.length===0?e:f.gbdT(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.aw(a3,C.at,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga9A()
s=A.a1(new A.c1(s,A.t(s).i("c1<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.ee(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c1E(f,o),f.x===o,e,e,e,e,e))}t=A.d5(C.aO,t,C.aQ,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.ap,A.f("\u0645\u0646 "+A.eE(s.a)+" \u0625\u0644\u0649 "+A.eE(f.w.b),e,e,e,e,C.ac,e,e),C.A],w)
if(f.Q)s.push(C.kx)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.ch,e,e))
if(a1&&!f.Q){a1=A.a([new A.bO(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.u(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(x)+" "+$.q().w,e,e,e,e,C.jK,e,e),C.al,e,D.d0Q)],w)
if(a0.length===0)a1.push(D.c0D)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.rl(q,n.a))C.e.v(r,A.a([new A.fZ(new B.c1F(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.aa,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.kP,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.ep,e,e)
h=j.f
h=A.f(h===0?"":A.u(h),e,e,e,e,C.ep,C.fh,e)
g=j.r
q.push(new A.cC(C.ai,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bk(1,C.ae,i,e),new A.b2(90,e,h,e),new A.b2(90,e,A.f(g===0?"":A.u(g),e,e,e,e,C.av,C.fh,e),e)],w),e))}r.push(new A.M(C.dX,new A.bO(A.N(q,C.F,e,C.p,C.q,0,C.t),C.fu,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bI(new A.dc("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fo,C.aw,v,e),e,A.aU(!0,new A.c5(C.bJ,e,e,new A.be(new A.aq(0,u,0,1/0),A.bv(s,e,e,C.ee,e,C.O,!1),e),e),!0,C.C,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Sg)","w<~>()"])
B.bcK.prototype={
$2(d,e){return d+e.f},
$S:417}
B.bcJ.prototype={
$2(d,e){return d+e.r},
$S:417}
B.cUn.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.ahC("\u0645\u062c\u0645\u0648\u0639 "+B.d9_(u))+w+A.u(v.c)+w+A.u(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c1t.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.c1u.prototype={
$0(){return this.a.y=B.dQp(this.b)},
$S:0}
B.c1v.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.c1w.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.c1x.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.c1y.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga9A().h(0,w)
w.toString
x.w=w},
$S:0}
B.c1z.prototype={
$1(d){return $.tC().n7(this.a,null,d)},
$S:37}
B.c1C.prototype={
$2(d,e){return d+e.ga0H()},
$S:z+0}
B.c1D.prototype={
$2(d,e){return d+e.ga0A()},
$S:z+0}
B.c1E.prototype={
$1(d){return this.a.My(this.b)},
$S:4}
B.c1F.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.rl(u.a,s))r.push(u)}return new A.M(D.axl,A.f(A.eE(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.u(C.e.b4(r,0,new B.c1A()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(C.e.b4(r,0,new B.c1B())),t,t,t,t,D.coL,t,t),t)},
$S:187}
B.c1A.prototype={
$2(d,e){return d+e.ga0H()},
$S:z+0}
B.c1B.prototype={
$2(d,e){return d+e.ga0A()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.abF.prototype,"gbdS","Mx",1)
x(w,"gbdT","Mz",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Sg,A.a0)
w(A.iJ,[B.bcK,B.bcJ,B.c1C,B.c1D,B.c1A,B.c1B])
w(A.hQ,[B.cUn,B.c1t,B.c1u,B.c1v,B.c1w,B.c1x,B.c1y])
x(B.K7,A.ig)
x(B.abF,A.iC)
w(A.h_,[B.c1z,B.c1E,B.c1F])})()
A.hV(b.typeUniverse,JSON.parse('{"K7":{"S":[],"n":[]},"abF":{"a6":["K7"]}}'))
var y=(function rtii(){var x=A.a8
return{T:x("f4<b3>"),S:x("b3()"),e:x("qd"),b:x("A<Sg>"),U:x("A<wh>"),p:x("A<n>"),q:x("wh"),w:x("hn"),N:x("d"),O:x("e<d>"),L:x("n1"),I:x("kj"),Y:x("e_?"),H:x("~")}})();(function constants(){D.axl=new A.ar(0,12,0,4)
D.cDr=new A.y("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ac,null,C.aF,null,null,null,null,null,null,null,null,null,null,null,null)
D.c0D=new A.M(C.an,D.cDr,null)
D.coL=new A.Q(!0,C.z,null,null,null,null,null,C.bT,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.d_A=new A.e("journal-print",y.O)
D.d0Q=new A.e("journal-total",y.O)})()};
(a=>{a["3DNDPiUvGUfwdUSlw0UvCHmOLP0="]=a.current})($__dart_deferred_initializers__);