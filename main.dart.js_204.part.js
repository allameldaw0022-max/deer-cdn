((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dSM(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a4(d),w=y.U,v=null;x.n();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fl()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.Sn(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gau(s).d.push(u)}return s},
ahZ(d){var x=A.K(d,"&","&amp;")
x=A.K(x,"<","&lt;")
return A.K(x,">","&gt;")},
dTF(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dK(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.ahZ(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.ahZ(g)+" \xb7 "+B.ahZ(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.ahZ("\u0645\u0646 "+B.daW(a8)+" \u0625\u0644\u0649 "+B.daW(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cW7(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aH(A.ac(r),A.ab(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.dT[A.i9(q)-1]
p=C.d8[A.ab(q)-1]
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
r='<table><tr><th colspan="4">'+r+" "+A.ac(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.K(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d_(s.d,0,w),p=J.a4(r.a),o=r.b,r=new A.b4(p,o,A.t(r).i("b4<1>")),n=s.b;r.n();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a3(A.by())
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
a5.a+=h}a4.c=a4.c+s.ga18()
a4.b=a4.b+s.ga11()
v+=s.ga18()
u+=s.ga11()}x.$0()
a6="<p><b>"+B.ahZ("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.u(v)+" / "+A.u(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aV4(a6.charCodeAt(0)==0?a6:a6)},
daW(d){return""+A.ac(d)+"/"+C.f.ai(C.h.j(A.ab(d)),2,"0")+"/"+C.f.ai(C.h.j(A.aC(d)),2,"0")},
dC8(){return new B.Kb(null)},
Sn:function Sn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdp:function bdp(){},
bdo:function bdo(){},
cW7:function cW7(d,e){this.a=d
this.b=e},
Kb:function Kb(d){this.a=d},
ac0:function ac0(){var _=this
_.Q=$
_.as="\u0627\u0644\u064a\u0648\u0645"
_.ax=_.at=null
_.ay=!1
_.d=$
_.c=_.a=null},
c2y:function c2y(d){this.a=d},
c2z:function c2z(d,e){this.a=d
this.b=e},
c2A:function c2A(d,e){this.a=d
this.b=e},
c2B:function c2B(d){this.a=d},
c2C:function c2C(d,e){this.a=d
this.b=e},
c2D:function c2D(d,e){this.a=d
this.b=e},
c2E:function c2E(d){this.a=d},
c2H:function c2H(){},
c2I:function c2I(){},
c2J:function c2J(d,e){this.a=d
this.b=e},
c2K:function c2K(d,e,f){this.a=d
this.b=e
this.c=f},
c2F:function c2F(){},
c2G:function c2G(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[26],B)
D=c[59]
B.Sn.prototype={
ga18(){return C.e.b1(this.d,0,new B.bdp())},
ga11(){return C.e.b1(this.d,0,new B.bdo())}}
B.Kb.prototype={
a_(){return new B.ac0()}}
B.ac0.prototype={
gaa5(){var x=this.gF().l(0,$.bR(),y.S).$0(),w=A.aH(A.ac(x),A.ab(x),A.aC(x),0,0,0,0),v=w.co(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.eR(w,w,u),"\u0623\u0645\u0633",new A.eR(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eR(A.aH(A.ac(x),A.ab(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eR(A.aH(A.ac(x),A.ab(x)-1,1,0,0,0,0),A.aH(A.ac(x),A.ab(x),0,0,0,0,0),u)],y.N,u)},
av(){var x,w=this
w.eh()
x=w.gaa5().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.Q=x
A.b8Y(w.gbeT(),y.H)},
MW(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$MW=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:if(s.c!=null)s.q(new B.c2y(s))
v=3
p=s.gF()
o=p.l(0,$.ci(),y.e)
p=p.l(0,$.V(),y.Y).w
n=s.Q
n===$&&A.b()
x=6
return A.c(o.aHg(p,n.a,n.b),$async$MW)
case 6:r=e
if(s.c!=null)s.q(new B.c2z(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.O(l)
if(p instanceof A.af){q=p
if(s.c!=null)s.q(new B.c2A(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.q(new B.c2B(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$MW,w)},
MX(d){return this.bl4(d)},
bl4(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$MX=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.bR(),y.S).$0()
s=u.c
s.toString
r=A.aH(2024,1,1,0,0,0,0)
q=A.aH(A.ac(t),A.ab(t),A.aC(t),0,0,0,0)
p=u.Q
p===$&&A.b()
x=6
return A.c(A.r4(s,r,null,p,q,null),$async$MX)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a7(o.b.dJ(o.a).a,864e8)>366){u.c.P(y.I).f.ae(C.kM)
x=1
break}if(u.c!=null)u.q(new B.c2C(u,o))
x=4
break
case 5:if(u.c!=null)u.q(new B.c2D(u,d))
case 4:x=7
return A.c(u.MW(),$async$MX)
case 7:case 1:return A.j(v,w)}})
return A.k($async$MX,w)},
MY(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$MY=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.at
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.V(),y.Y).x
r=u.Q
r===$&&A.b()
q=B.dTF(o,r.a,s,r.b)
p=t.l(0,$.ed(),y.L)
n=p.ghe(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iZ(q),$async$MY)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.m2(C.cH,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c2E(q)),$async$MY)
case 6:case 1:return A.j(v,w)}})
return A.k($async$MY,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.at,a1=a0==null,a2=a1?e:C.e.b1(a0,0,new B.c2H())
if(a2==null)a2=0
x=a1?e:C.e.b1(a0,0,new B.c2I())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.cj(e,e,e,C.eR,e,D.d16,!a1||a0.length===0?e:f.gbeU(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.av(a3,C.av,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.gaa5()
s=A.a1(new A.c5(s,A.t(s).i("c5<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.dN(e,e,new A.d("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c2J(f,o),f.as===o,e,e,e,e,e))}t=A.cY(C.aJ,t,C.aL,6,6)
s=f.Q
s===$&&A.b()
s=A.a([t,C.ao,A.f("\u0645\u0646 "+A.eh(s.a)+" \u0625\u0644\u0649 "+A.eh(f.Q.b),e,e,e,e,C.ab,e,e),C.A],w)
if(f.ay)s.push(C.ky)
t=f.ax
if(t!=null)s.push(A.f(t,e,e,e,e,C.ch,e,e))
if(a1&&!f.ay){a1=A.a([new A.bM(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.u(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(x)+" "+$.q().w,e,e,e,e,C.iV,e,e),C.ak,e,D.d2o)],w)
if(a0.length===0)a1.push(D.c1h)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.rp(q,n.a))C.e.v(r,A.a([new A.h2(new B.c2K(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.aa,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.jN,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.e9,e,e)
h=j.f
h=A.f(h===0?"":A.u(h),e,e,e,e,C.e9,C.fk,e)
g=j.r
q.push(new A.cD(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bl(1,C.ae,i,e),new A.b2(90,e,h,e),new A.b2(90,e,A.f(g===0?"":A.u(g),e,e,e,e,C.au,C.fk,e),e)],w),e))}r.push(new A.L(C.dQ,new A.bM(A.N(q,C.G,e,C.p,C.q,0,C.t),C.fd,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bG(new A.dc("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fr,C.aw,v,e),e,A.aU(!0,new A.bZ(C.bC,e,e,new A.be(new A.aq(0,u,0,1/0),A.bx(s,e,e,C.e3,e,C.O,!1),e),e),!0,C.C,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,Sn)","y<~>()"])
B.bdp.prototype={
$2(d,e){return d+e.f},
$S:530}
B.bdo.prototype={
$2(d,e){return d+e.r},
$S:530}
B.cW7.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.ahZ("\u0645\u062c\u0645\u0648\u0639 "+B.daW(u))+w+A.u(v.c)+w+A.u(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c2y.prototype={
$0(){var x=this.a
x.ay=!0
x.ax=null},
$S:0}
B.c2z.prototype={
$0(){return this.a.at=B.dSM(this.b)},
$S:0}
B.c2A.prototype={
$0(){return this.a.ax=this.b.a},
$S:0}
B.c2B.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.c2C.prototype={
$0(){var x=this.a
x.as="custom"
x.Q=this.b},
$S:0}
B.c2D.prototype={
$0(){var x=this.a,w=this.b
x.as=w
w=x.gaa5().h(0,w)
w.toString
x.Q=w},
$S:0}
B.c2E.prototype={
$1(d){return $.tD().nh(this.a,null,d)},
$S:38}
B.c2H.prototype={
$2(d,e){return d+e.ga18()},
$S:z+0}
B.c2I.prototype={
$2(d,e){return d+e.ga11()},
$S:z+0}
B.c2J.prototype={
$1(d){return this.a.MX(this.b)},
$S:4}
B.c2K.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.rp(u.a,s))r.push(u)}return new A.L(D.axP,A.f(A.eh(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.u(C.e.b1(r,0,new B.c2F()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.u(C.e.b1(r,0,new B.c2G())),t,t,t,t,D.cpu,t,t),t)},
$S:222}
B.c2F.prototype={
$2(d,e){return d+e.ga18()},
$S:z+0}
B.c2G.prototype={
$2(d,e){return d+e.ga11()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ac0.prototype,"gbeT","MW",1)
x(w,"gbeU","MY",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Sn,A.a_)
w(A.iL,[B.bdp,B.bdo,B.c2H,B.c2I,B.c2F,B.c2G])
w(A.hU,[B.cW7,B.c2y,B.c2z,B.c2A,B.c2B,B.c2C,B.c2D])
x(B.Kb,A.im)
x(B.ac0,A.il)
w(A.h3,[B.c2E,B.c2J,B.c2K])})()
A.hZ(b.typeUniverse,JSON.parse('{"Kb":{"S":[],"n":[]},"ac0":{"a6":["Kb"]}}'))
var y=(function rtii(){var x=A.a8
return{T:x("eR<b1>"),S:x("b1()"),e:x("qf"),b:x("A<Sn>"),U:x("A<wf>"),p:x("A<n>"),q:x("wf"),w:x("hq"),N:x("e"),O:x("d<e>"),L:x("n4"),I:x("km"),Y:x("e2?"),H:x("~")}})();(function constants(){D.axP=new A.as(0,12,0,4)
D.cEm=new A.w("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aB,null,null,null,null,null,null,null,null,null,null,null,null)
D.c1h=new A.L(C.aq,D.cEm,null)
D.cpu=new A.R(!0,C.z,null,null,null,null,null,C.bP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.d16=new A.d("journal-print",y.O)
D.d2o=new A.d("journal-total",y.O)})()};
(a=>{a["MS4czuQB99QMizG7yeTaZzLLrFM="]=a.current})($__dart_deferred_initializers__);