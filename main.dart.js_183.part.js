((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dJs(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a4(d),w=y.U,v=null;x.q();){u=x.gE(x)
t=u.c
if(t==null)t=u.a.fp()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.RQ(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gau(s).d.push(u)}return s},
agZ(d){var x=A.J(d,"&","&amp;")
x=A.J(x,"<","&lt;")
return A.J(x,">","&gt;")},
dKj(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dJ(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.agZ(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.agZ(g)+" \xb7 "+B.agZ(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.agZ("\u0645\u0646 "+B.d2f(a8)+" \u0625\u0644\u0649 "+B.d2f(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cOf(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.y)(a7),++t){s=a7[t]
r=s.a
q=A.aL(A.ag(r),A.af(r),A.aD(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.ee[A.iu(q)-1]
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
a5.a+=r}for(r=A.d0(s.d,0,w),p=J.a4(r.a),o=r.b,r=new A.b7(p,o,A.r(r).i("b7<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gE(p)):A.a1(A.bs())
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
a5.a+=h}a4.c=a4.c+s.ga_W()
a4.b=a4.b+s.ga_P()
v+=s.ga_W()
u+=s.ga_P()}x.$0()
a6="<p><b>"+B.agZ("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aTu(a6.charCodeAt(0)==0?a6:a6)},
d2f(d){return""+A.ag(d)+"/"+C.f.ag(C.h.j(A.af(d)),2,"0")+"/"+C.f.ag(C.h.j(A.aD(d)),2,"0")},
dsY(){return new B.JM(null)},
RQ:function RQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbt:function bbt(){},
bbs:function bbs(){},
cOf:function cOf(d,e){this.a=d
this.b=e},
JM:function JM(d){this.a=d},
ab8:function ab8(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
c_4:function c_4(d){this.a=d},
c_5:function c_5(d,e){this.a=d
this.b=e},
c_6:function c_6(d,e){this.a=d
this.b=e},
c_7:function c_7(d){this.a=d},
c_8:function c_8(d,e){this.a=d
this.b=e},
c_9:function c_9(d,e){this.a=d
this.b=e},
c_a:function c_a(d){this.a=d},
c_d:function c_d(){},
c_e:function c_e(){},
c_f:function c_f(d,e){this.a=d
this.b=e},
c_g:function c_g(d,e,f){this.a=d
this.b=e
this.c=f},
c_b:function c_b(){},
c_c:function c_c(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[57]
B.RQ.prototype={
ga_W(){return C.e.b5(this.d,0,new B.bbt())},
ga_P(){return C.e.b5(this.d,0,new B.bbs())}}
B.JM.prototype={
X(){return new B.ab8()}}
B.ab8.prototype={
ga8R(){var x=this.gF().l(0,$.ca(),y.S).$0(),w=A.aL(A.ag(x),A.af(x),A.aD(x),0,0,0,0),v=w.d1(-864e8),u=y.T
return A.I(["\u0627\u0644\u064a\u0648\u0645",new A.f_(w,w,u),"\u0623\u0645\u0633",new A.f_(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.f_(A.aL(A.ag(x),A.af(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.f_(A.aL(A.ag(x),A.af(x)-1,1,0,0,0,0),A.aL(A.ag(x),A.af(x),0,0,0,0,0),u)],y.N,u)},
aA(){var x,w=this
w.aT()
x=w.ga8R().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b71(w.gbcA(),y.H)},
Mb(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$Mb=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.c_4(s))
v=3
p=s.gF()
o=p.l(0,$.cx(),y.e)
p=p.l(0,$.a2(),y.Y).e
n=s.w
n===$&&A.b()
x=6
return A.c(o.aFx(p,n.a,n.b),$async$Mb)
case 6:r=e
if(s.c!=null)s.m(new B.c_5(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.Q(l)
if(p instanceof A.ak){q=p
if(s.c!=null)s.m(new B.c_6(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.c_7(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Mb,w)},
Mc(d){return this.bit(d)},
bit(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$Mc=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.ca(),y.S).$0()
s=u.c
s.toString
r=A.aL(2024,1,1,0,0,0,0)
q=A.aL(A.ag(t),A.af(t),A.aD(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.tp(s,r,null,p,q,null),$async$Mc)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a4(o.b.dI(o.a).a,864e8)>366){u.c.U(y.I).f.ap(C.kI)
x=1
break}u.m(new B.c_8(u,o))
x=4
break
case 5:u.m(new B.c_9(u,d))
case 4:x=7
return A.c(u.Mb(),$async$Mc)
case 7:case 1:return A.j(v,w)}})
return A.k($async$Mc,w)},
Md(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Md=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a2(),y.Y).f
r=u.w
r===$&&A.b()
q=B.dKj(o,r.a,s,r.b)
p=t.l(0,$.el(),y.L)
n=p.gio(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iU(q),$async$Md)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.np(C.d0,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.c_a(q)),$async$Md)
case 6:case 1:return A.j(v,w)}})
return A.k($async$Md,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b5(a0,0,new B.c_d())
if(a2==null)a2=0
x=a1?e:C.e.b5(a0,0,new B.c_e())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.cj(e,e,e,C.fu,e,D.cWi,!a1||a0.length===0?e:f.gbcB(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.ay(a3,C.aA,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga8R()
s=A.X(new A.c_(s,A.r(s).i("c_<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.y)(s),++p){o=s[p]
t.push(A.eg(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.c_f(f,o),f.x===o,e,e,e,e,e))}t=A.d4(C.aO,t,C.aR,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.ap,A.f("\u0645\u0646 "+A.eQ(s.a)+" \u0625\u0644\u0649 "+A.eQ(f.w.b),e,e,e,e,C.ac,e,e),C.B],w)
if(f.Q)s.push(C.kv)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.cm,e,e))
if(a1&&!f.Q){a1=A.a([new A.bL(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iO,e,e),C.ak,e,D.cXt)],w)
if(a0.length===0)a1.push(D.c_q)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.y)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.r7(q,n.a))C.e.v(r,A.a([new A.fU(new B.c_g(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.ad,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oI,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.y)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.eA,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.eA,C.fg,e)
g=j.r
q.push(new A.cB(C.ai,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bp(1,C.ae,i,e),new A.b_(90,e,h,e),new A.b_(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.av,C.fg,e),e)],w),e))}r.push(new A.M(C.dO,new A.bL(A.N(q,C.G,e,C.p,C.q,0,C.t),C.f8,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bN(new A.dc("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fo,C.as,v,e),e,A.b6(!0,new A.ce(C.bJ,e,e,new A.bo(new A.as(0,u,0,1/0),A.bH(s,e,e,C.ec,e,C.Q,!1),e),e),!0,C.F,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,RQ)","x<~>()"])
B.bbt.prototype={
$2(d,e){return d+e.f},
$S:532}
B.bbs.prototype={
$2(d,e){return d+e.r},
$S:532}
B.cOf.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.agZ("\u0645\u062c\u0645\u0648\u0639 "+B.d2f(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.c_4.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.c_5.prototype={
$0(){return this.a.y=B.dJs(this.b)},
$S:0}
B.c_6.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.c_7.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.c_8.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.c_9.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga8R().h(0,w)
w.toString
x.w=w},
$S:0}
B.c_a.prototype={
$1(d){return $.CH().qG(this.a,null,d)},
$S:41}
B.c_d.prototype={
$2(d,e){return d+e.ga_W()},
$S:z+0}
B.c_e.prototype={
$2(d,e){return d+e.ga_P()},
$S:z+0}
B.c_f.prototype={
$1(d){return this.a.Mc(this.b)},
$S:4}
B.c_g.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.y)(x),++v){u=x[v]
if(A.r7(u.a,s))r.push(u)}return new A.M(D.awV,A.f(A.eQ(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b5(r,0,new B.c_b()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b5(r,0,new B.c_c())),t,t,t,t,D.cnc,t,t),t)},
$S:208}
B.c_b.prototype={
$2(d,e){return d+e.ga_W()},
$S:z+0}
B.c_c.prototype={
$2(d,e){return d+e.ga_P()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ab8.prototype,"gbcA","Mb",1)
x(w,"gbcB","Md",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.RQ,A.W)
w(A.iP,[B.bbt,B.bbs,B.c_d,B.c_e,B.c_b,B.c_c])
w(A.hT,[B.cOf,B.c_4,B.c_5,B.c_6,B.c_7,B.c_8,B.c_9])
x(B.JM,A.ir)
x(B.ab8,A.iB)
w(A.h9,[B.c_a,B.c_f,B.c_g])})()
A.i6(b.typeUniverse,JSON.parse('{"JM":{"T":[],"n":[]},"ab8":{"a5":["JM"]}}'))
var y=(function rtii(){var x=A.aa
return{T:x("f_<b4>"),S:x("b4()"),e:x("vY"),b:x("A<RQ>"),U:x("A<w2>"),p:x("A<n>"),q:x("w2"),w:x("ho"),N:x("d"),O:x("e<d>"),L:x("nF"),I:x("kE"),Y:x("e7?"),H:x("~")}})();(function constants(){D.awV=new A.ap(0,12,0,4)
D.cB6=new A.z("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ac,null,C.aB,null,null,null,null,null,null,null,null,null,null,null,null)
D.c_q=new A.M(C.ax,D.cB6,null)
D.cnc=new A.O(!0,C.z,null,null,null,null,null,C.bN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cWi=new A.e("journal-print",y.O)
D.cXt=new A.e("journal-total",y.O)})()};
(a=>{a["SvDJHEUgliO7kGkvC/Cf5+IZoHI="]=a.current})($__dart_deferred_initializers__);