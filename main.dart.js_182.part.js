((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dGa(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a6(d),w=y.U,v=null;x.q();){u=x.gD(x)
t=u.c
if(t==null)t=u.a.fn()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.RG(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gaq(s).d.push(u)}return s},
agE(d){var x=A.L(d,"&","&amp;")
x=A.L(x,"<","&lt;")
return A.L(x,">","&gt;")},
dH1(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dN(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.agE(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.agE(g)+" \xb7 "+B.agE(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.agE("\u0645\u0646 "+B.d_5(a8)+" \u0625\u0644\u0649 "+B.d_5(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cLv(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aK(A.ag(r),A.af(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.e9[A.io(q)-1]
p=C.df[A.af(q)-1]
r=A.L(r+"\u060c "+A.aC(q)+" "+p,f,e)
r=A.L(r,d,a0)
r=A.L(r,a1,a2)
p=A.L("\u0627\u0644\u0628\u064a\u0627\u0646",f,e)
p=A.L(p,d,a0)
p=A.L(p,a1,a2)
o=A.L("\u0627\u0644\u062d\u0633\u0627\u0628",f,e)
o=A.L(o,d,a0)
o=A.L(o,a1,a2)
n=A.L("\u0645\u062f\u064a\u0646",f,e)
n=A.L(n,d,a0)
n=A.L(n,a1,a2)
m=A.L("\u062f\u0627\u0626\u0646",f,e)
m=A.L(m,d,a0)
r='<table><tr><th colspan="4">'+r+" "+A.ag(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.L(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d2(s.d,0,w),p=J.a6(r.a),o=r.b,r=new A.b7(p,o,A.r(r).i("b7<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.C(o+m,p.gD(p)):A.a_(A.bt())
l=m.b
if(m.a===0){m=A.L(n,f,e)
m=A.L(m,d,a0)
m=A.L(m,a1,a2)}else m=""
k=A.L(l.e,f,e)
k=A.L(k,d,a0)
k=A.L(k,a1,a2)
j=l.w
if(j==null)j=""
else{j=A.L(j,f,e)
j=A.L(j,d,a0)
j=" \xb7 "+A.L(j,a1,a2)}i=l.f
i=i===0?"":A.v(i)
h=l.r
h=h===0?"":A.v(h)
h="<tr><td>"+m+"</td><td>"+k+j+a3+i+a3+h+"</td></tr>"
a5.a+=h}a4.c=a4.c+s.ga_C()
a4.b=a4.b+s.ga_v()
v+=s.ga_C()
u+=s.ga_v()}x.$0()
a6="<p><b>"+B.agE("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aSZ(a6.charCodeAt(0)==0?a6:a6)},
d_5(d){return""+A.ag(d)+"/"+C.f.ah(C.h.j(A.af(d)),2,"0")+"/"+C.f.ah(C.h.j(A.aC(d)),2,"0")},
dpH(){return new B.JJ(null)},
RG:function RG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bb5:function bb5(){},
bb4:function bb4(){},
cLv:function cLv(d,e){this.a=d
this.b=e},
JJ:function JJ(d){this.a=d},
aaQ:function aaQ(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
bYS:function bYS(d){this.a=d},
bYT:function bYT(d,e){this.a=d
this.b=e},
bYU:function bYU(d,e){this.a=d
this.b=e},
bYV:function bYV(d){this.a=d},
bYW:function bYW(d,e){this.a=d
this.b=e},
bYX:function bYX(d,e){this.a=d
this.b=e},
bYY:function bYY(d){this.a=d},
bZ0:function bZ0(){},
bZ1:function bZ1(){},
bZ2:function bZ2(d,e){this.a=d
this.b=e},
bZ3:function bZ3(d,e,f){this.a=d
this.b=e
this.c=f},
bYZ:function bYZ(){},
bZ_:function bZ_(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[58]
B.RG.prototype={
ga_C(){return C.e.b7(this.d,0,new B.bb5())},
ga_v(){return C.e.b7(this.d,0,new B.bb4())}}
B.JJ.prototype={
X(){return new B.aaQ()}}
B.aaQ.prototype={
ga8s(){var x=this.gF().m(0,$.cb(),y.S).$0(),w=A.aK(A.ag(x),A.af(x),A.aC(x),0,0,0,0),v=w.d6(-864e8),u=y.T
return A.J(["\u0627\u0644\u064a\u0648\u0645",new A.eW(w,w,u),"\u0623\u0645\u0633",new A.eW(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eW(A.aK(A.ag(x),A.af(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eW(A.aK(A.ag(x),A.af(x)-1,1,0,0,0,0),A.aK(A.ag(x),A.af(x),0,0,0,0,0),u)],y.N,u)},
aw(){var x,w=this
w.aT()
x=w.ga8s().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b6x(w.gbbM(),y.H)},
M1(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$M1=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.l(new B.bYS(s))
v=3
p=s.gF()
o=p.m(0,$.cx(),y.e)
p=p.m(0,$.a2(),y.Y).d
n=s.w
n===$&&A.b()
x=6
return A.c(o.aF0(p,n.a,n.b),$async$M1)
case 6:r=e
if(s.c!=null)s.l(new B.bYT(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.R(l)
if(p instanceof A.ap){q=p
if(s.c!=null)s.l(new B.bYU(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.l(new B.bYV(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$M1,w)},
M2(d){return this.bhA(d)},
bhA(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$M2=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().m(0,$.cb(),y.S).$0()
s=u.c
s.toString
r=A.aK(2024,1,1,0,0,0,0)
q=A.aK(A.ag(t),A.af(t),A.aC(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.tn(s,r,null,p,q,null),$async$M2)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dI(o.a).a,864e8)>366){u.c.V(y.I).f.aC(C.kB)
x=1
break}u.l(new B.bYW(u,o))
x=4
break
case 5:u.l(new B.bYX(u,d))
case 4:x=7
return A.c(u.M1(),$async$M2)
case 7:case 1:return A.j(v,w)}})
return A.k($async$M2,w)},
M3(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$M3=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.m(0,$.a2(),y.Y).e
r=u.w
r===$&&A.b()
q=B.dH1(o,r.a,s,r.b)
p=t.m(0,$.eD(),y.L)
n=p.giZ(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.jr(q),$async$M3)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.p1(C.da,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.bYY(q)),$async$M3)
case 6:case 1:return A.j(v,w)}})
return A.k($async$M3,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b7(a0,0,new B.bZ0())
if(a2==null)a2=0
x=a1?e:C.e.b7(a0,0,new B.bZ1())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ck(e,e,e,C.fn,e,D.cTR,!a1||a0.length===0?e:f.gbbN(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.ax(a3,C.aB,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga8s()
s=A.X(new A.bY(s,A.r(s).i("bY<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.ef(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.bZ2(f,o),f.x===o,e,e,e,e,e))}t=A.d0(C.aO,t,C.aR,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.ap,A.f("\u0645\u0646 "+A.eR(s.a)+" \u0625\u0644\u0649 "+A.eR(f.w.b),e,e,e,e,C.ab,e,e),C.B],w)
if(f.Q)s.push(C.ko)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.cv,e,e))
if(a1&&!f.Q){a1=A.a([new A.bK(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iL,e,e),C.al,e,D.cUX)],w)
if(a0.length===0)a1.push(D.bZv)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.r1(q,n.a))C.e.v(r,A.a([new A.fV(new B.bZ3(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.ac,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oB,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.ex,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.ex,C.fa,e)
g=j.r
q.push(new A.cH(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bo(1,C.ad,i,e),new A.b4(90,e,h,e),new A.b4(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.ax,C.fa,e),e)],w),e))}r.push(new A.M(C.dK,new A.bK(A.O(q,C.G,e,C.p,C.q,0,C.t),C.f1,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bS(new A.da("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fh,C.aq,v,e),e,A.b3(!0,new A.cg(C.bH,e,e,new A.bn(new A.as(0,u,0,1/0),A.bJ(s,e,e,C.e7,e,C.Q,!1),e),e),!0,C.H,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,RG)","x<~>()"])
B.bb5.prototype={
$2(d,e){return d+e.f},
$S:335}
B.bb4.prototype={
$2(d,e){return d+e.r},
$S:335}
B.cLv.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.agE("\u0645\u062c\u0645\u0648\u0639 "+B.d_5(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.bYS.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.bYT.prototype={
$0(){return this.a.y=B.dGa(this.b)},
$S:0}
B.bYU.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.bYV.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bYW.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.bYX.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga8s().h(0,w)
w.toString
x.w=w},
$S:0}
B.bYY.prototype={
$1(d){return $.OF().ul(this.a,null,d)},
$S:46}
B.bZ0.prototype={
$2(d,e){return d+e.ga_C()},
$S:z+0}
B.bZ1.prototype={
$2(d,e){return d+e.ga_v()},
$S:z+0}
B.bZ2.prototype={
$1(d){return this.a.M2(this.b)},
$S:4}
B.bZ3.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.r1(u.a,s))r.push(u)}return new A.M(D.awf,A.f(A.eR(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b7(r,0,new B.bYZ()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b7(r,0,new B.bZ_())),t,t,t,t,D.clV,t,t),t)},
$S:208}
B.bYZ.prototype={
$2(d,e){return d+e.ga_C()},
$S:z+0}
B.bZ_.prototype={
$2(d,e){return d+e.ga_v()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aaQ.prototype,"gbbM","M1",1)
x(w,"gbbN","M3",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.RG,A.V)
w(A.iK,[B.bb5,B.bb4,B.bZ0,B.bZ1,B.bYZ,B.bZ_])
w(A.hP,[B.cLv,B.bYS,B.bYT,B.bYU,B.bYV,B.bYW,B.bYX])
x(B.JJ,A.iv)
x(B.aaQ,A.iL)
w(A.h0,[B.bYY,B.bZ2,B.bZ3])})()
A.hI(b.typeUniverse,JSON.parse('{"JJ":{"T":[],"n":[]},"aaQ":{"a5":["JJ"]}}'))
var y=(function rtii(){var x=A.a9
return{T:x("eW<b0>"),S:x("b0()"),e:x("xS"),b:x("y<RG>"),U:x("y<vV>"),p:x("y<n>"),q:x("vV"),w:x("hC"),N:x("d"),O:x("e<d>"),L:x("nA"),I:x("kG"),Y:x("e7?"),H:x("~")}})();(function constants(){D.awf=new A.ar(0,12,0,4)
D.czm=new A.A("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aD,null,null,null,null,null,null,null,null,null,null,null,null)
D.bZv=new A.M(C.aC,D.czm,null)
D.clV=new A.N(!0,C.z,null,null,null,null,null,C.bL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cTR=new A.e("journal-print",y.O)
D.cUX=new A.e("journal-total",y.O)})()};
(a=>{a["eJbBYOX7nKftQ4u/3qr87wH2RBY="]=a.current})($__dart_deferred_initializers__);