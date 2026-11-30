((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dH1(d){var x,w,v,u,t,s=A.a([],y.b)
for(x=J.a6(d),w=y.U,v=null;x.q();){u=x.gD(x)
t=u.c
if(t==null)t=u.a.fo()+"|"+u.b+"|"+A.p(u.x)
if(t!==v||s.length===0){s.push(new B.RI(u.a,u.b,u.x,A.a([],w)))
v=t}C.e.gaq(s).d.push(u)}return s},
agL(d){var x=A.J(d,"&","&amp;")
x=A.J(x,"<","&lt;")
return A.J(x,">","&gt;")},
dHT(a7,a8,a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",f="&",e="&amp;",d="<",a0="&lt;",a1=">",a2="&gt;",a3='</td><td class="n">',a4={},a5=new A.dH(""),a6='<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+B.agL(g)+"</title><style>body{font-family:sans-serif;font-size:12px;margin:16px}h1{font-size:18px;margin:0}table{width:100%;border-collapse:collapse;margin:6px 0 12px}td,th{border:1px solid #ccc;padding:4px 6px;text-align:right}th{background:#f3f3f3}.n{text-align:left;direction:ltr}.day{background:#e9f5ee;font-weight:bold}</style></head><body>"
a5.a=a6
a6+="<h1>"+B.agL(g)+" \xb7 "+B.agL(a9)+"</h1>"
a5.a=a6
a5.a=a6+("<div>"+B.agL("\u0645\u0646 "+B.d_X(a8)+" \u0625\u0644\u0649 "+B.d_X(b0))+"</div>")
a4.a=null
a4.b=a4.c=0
x=new B.cM4(a4,a5)
for(a6=a7.length,w=y.q,v=0,u=0,t=0;t<a7.length;a7.length===a6||(0,A.z)(a7),++t){s=a7[t]
r=s.a
q=A.aK(A.ag(r),A.af(r),A.aC(r),0,0,0,0)
r=a4.a
if(r!=null)r=!(q.a===r.a&&q.b===r.b&&q.c===r.c)
else r=!0
if(r){x.$0()
a4.a=q
a4.b=a4.c=0
r=C.ed[A.is(q)-1]
p=C.dg[A.af(q)-1]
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
r='<table><tr><th colspan="4">'+r+" "+A.ag(q)+"</th></tr><tr><th>"+p+"</th><th>"+o+"</th><th>"+n+"</th><th>"+A.J(m,a1,a2)+"</th></tr>"
a5.a+=r}for(r=A.d0(s.d,0,w),p=J.a6(r.a),o=r.b,r=new A.b3(p,o,A.r(r).i("b3<1>")),n=s.b;r.q();){m=r.c
m=m>=0?new A.B(o+m,p.gD(p)):A.a_(A.bq())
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
a5.a+=h}a4.c=a4.c+s.ga_E()
a4.b=a4.b+s.ga_x()
v+=s.ga_E()
u+=s.ga_x()}x.$0()
a6="<p><b>"+B.agL("\u0645\u062c\u0645\u0648\u0639 \u0627\u0644\u0641\u062a\u0631\u0629")+": "+A.v(v)+" / "+A.v(u)+" "+$.q().w+"</b></p></body></html>"
a6=a5.a+=a6
return A.aT5(a6.charCodeAt(0)==0?a6:a6)},
d_X(d){return""+A.ag(d)+"/"+C.f.ag(C.h.j(A.af(d)),2,"0")+"/"+C.f.ag(C.h.j(A.aC(d)),2,"0")},
dqw(){return new B.JM(null)},
RI:function RI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbd:function bbd(){},
bbc:function bbc(){},
cM4:function cM4(d,e){this.a=d
this.b=e},
JM:function JM(d){this.a=d},
aaX:function aaX(){var _=this
_.w=$
_.x="\u0627\u0644\u064a\u0648\u0645"
_.z=_.y=null
_.Q=!1
_.d=$
_.c=_.a=null},
bZ0:function bZ0(d){this.a=d},
bZ1:function bZ1(d,e){this.a=d
this.b=e},
bZ2:function bZ2(d,e){this.a=d
this.b=e},
bZ3:function bZ3(d){this.a=d},
bZ4:function bZ4(d,e){this.a=d
this.b=e},
bZ5:function bZ5(d,e){this.a=d
this.b=e},
bZ6:function bZ6(d){this.a=d},
bZ9:function bZ9(){},
bZa:function bZa(){},
bZb:function bZb(d,e){this.a=d
this.b=e},
bZc:function bZc(d,e,f){this.a=d
this.b=e
this.c=f},
bZ7:function bZ7(){},
bZ8:function bZ8(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[25],B)
D=c[58]
B.RI.prototype={
ga_E(){return C.e.b7(this.d,0,new B.bbd())},
ga_x(){return C.e.b7(this.d,0,new B.bbc())}}
B.JM.prototype={
X(){return new B.aaX()}}
B.aaX.prototype={
ga8y(){var x=this.gF().l(0,$.c8(),y.S).$0(),w=A.aK(A.ag(x),A.af(x),A.aC(x),0,0,0,0),v=w.d6(-864e8),u=y.T
return A.K(["\u0627\u0644\u064a\u0648\u0645",new A.eX(w,w,u),"\u0623\u0645\u0633",new A.eX(v,v,u),"\u0647\u0630\u0627 \u0627\u0644\u0634\u0647\u0631",new A.eX(A.aK(A.ag(x),A.af(x),1,0,0,0,0),w,u),"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0645\u0627\u0636\u064a",new A.eX(A.aK(A.ag(x),A.af(x)-1,1,0,0,0,0),A.aK(A.ag(x),A.af(x),0,0,0,0,0),u)],y.N,u)},
aA(){var x,w=this
w.aT()
x=w.ga8y().h(0,"\u0627\u0644\u064a\u0648\u0645")
x.toString
w.w=x
A.b6F(w.gbbT(),y.H)},
M2(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$M2=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.m(new B.bZ0(s))
v=3
p=s.gF()
o=p.l(0,$.cy(),y.e)
p=p.l(0,$.a2(),y.Y).d
n=s.w
n===$&&A.b()
x=6
return A.c(o.aF5(p,n.a,n.b),$async$M2)
case 6:r=e
if(s.c!=null)s.m(new B.bZ1(s,r))
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
p=A.R(l)
if(p instanceof A.an){q=p
if(s.c!=null)s.m(new B.bZ2(s,q))}else throw l
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.m(new B.bZ3(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$M2,w)},
M3(d){return this.bhH(d)},
bhH(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$M3=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=d==="custom"?3:5
break
case 3:t=u.gF().l(0,$.c8(),y.S).$0()
s=u.c
s.toString
r=A.aK(2024,1,1,0,0,0,0)
q=A.aK(A.ag(t),A.af(t),A.aC(t),0,0,0,0)
p=u.w
p===$&&A.b()
x=6
return A.c(A.to(s,r,null,p,q,null),$async$M3)
case 6:o=f
if(o==null||u.c==null){x=1
break}if(C.h.a5(o.b.dI(o.a).a,864e8)>366){u.c.V(y.I).f.av(C.kD)
x=1
break}u.m(new B.bZ4(u,o))
x=4
break
case 5:u.m(new B.bZ5(u,d))
case 4:x=7
return A.c(u.M2(),$async$M3)
case 7:case 1:return A.j(v,w)}})
return A.k($async$M3,w)},
M4(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n
var $async$M4=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=u.y
if(o==null){x=1
break}t=u.gF()
s=t.l(0,$.a2(),y.Y).e
r=u.w
r===$&&A.b()
q=B.dHT(o,r.a,s,r.b)
p=t.l(0,$.er(),y.L)
n=p.gim(p)
if(n){x=3
break}else e=n
x=4
break
case 3:x=5
return A.c(p.iT(q),$async$M4)
case 5:case 4:if(e){x=1
break}x=6
return A.c(A.no(C.cY,"\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",new B.bZ6(q)),$async$M4)
case 6:case 1:return A.j(v,w)}})
return A.k($async$M4,w)},
G(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d={},a0=f.y,a1=a0==null,a2=a1?e:C.e.b7(a0,0,new B.bZ9())
if(a2==null)a2=0
x=a1?e:C.e.b7(a0,0,new B.bZa())
if(x==null)x=0
d.a=null
a1=!a1
w=y.p
v=A.a([A.ck(e,e,e,C.fo,e,D.cUD,!a1||a0.length===0?e:f.gbbU(),e,e,e,"\u0637\u0628\u0627\u0639\u0629 / \u062d\u0641\u0638 PDF",e)],w)
u=A.ay(a3,C.aC,y.w).w
u=u.a.a>=1100?760:620
t=A.a([],w)
s=f.ga8y()
s=A.X(new A.bZ(s,A.r(s).i("bZ<1>")),y.N)
s.push("custom")
r=s.length
q=y.O
p=0
for(;p<s.length;s.length===r||(0,A.z)(s),++p){o=s[p]
t.push(A.ef(e,e,new A.e("journal-"+o,q),A.f(o==="custom"?"\u0641\u062a\u0631\u0629 \u0623\u062e\u0631\u0649":o,e,e,e,e,e,e,e),e,new B.bZb(f,o),f.x===o,e,e,e,e,e))}t=A.d2(C.aO,t,C.aR,6,6)
s=f.w
s===$&&A.b()
s=A.a([t,C.aq,A.f("\u0645\u0646 "+A.eN(s.a)+" \u0625\u0644\u0649 "+A.eN(f.w.b),e,e,e,e,C.ab,e,e),C.B],w)
if(f.Q)s.push(C.kq)
t=f.z
if(t!=null)s.push(A.f(t,e,e,e,e,C.cr,e,e))
if(a1&&!f.Q){a1=A.a([new A.bL(A.f(""+a0.length+" \u0642\u064a\u062f \xb7 \u0645\u062f\u064a\u0646 "+A.v(a2)+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(x)+" "+$.q().w,e,e,e,e,C.iL,e,e),C.al,e,D.cVL)],w)
if(a0.length===0)a1.push(D.bZL)
for(t=a0.length,p=0;p<a0.length;a0.length===t||(0,A.z)(a0),++p){n=a0[p]
r=A.a([],w)
q=d.a
if(q==null||!A.r2(q,n.a))C.e.v(r,A.a([new A.fU(new B.bZc(d,n,a0),e)],w))
q=A.a([A.f(n.b,e,e,e,e,C.ac,e,e)],w)
m=n.c
if((m==null?"":m).length!==0){m.toString
q.push(A.f(m,e,e,e,e,C.oF,e,e))}for(m=n.d,l=m.length,k=0;k<m.length;m.length===l||(0,A.z)(m),++k){j=m[k]
i=j.w
i=i==null?"":" \xb7 "+i
i=A.f(j.e+i,e,e,e,e,C.ez,e,e)
h=j.f
h=A.f(h===0?"":A.v(h),e,e,e,e,C.ez,C.fb,e)
g=j.r
q.push(new A.cI(C.aj,C.p,C.q,C.u,e,C.t,e,0,A.a([new A.bp(1,C.ad,i,e),new A.b4(90,e,h,e),new A.b4(90,e,A.f(g===0?"":A.v(g),e,e,e,e,C.av,C.fb,e),e)],w),e))}r.push(new A.M(C.dM,new A.bL(A.O(q,C.G,e,C.p,C.q,0,C.t),C.f3,e,e),e))
C.e.v(a1,r)}C.e.v(s,a1)}return A.bS(new A.da("\u062f\u0641\u062a\u0631 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",C.fi,C.ar,v,e),e,A.b6(!0,new A.cg(C.bI,e,e,new A.bn(new A.as(0,u,0,1/0),A.bK(s,e,e,C.eb,e,C.Q,!1),e),e),!0,C.H,!0,!0),e,e)}}
var z=a.updateTypes(["m(m,RI)","x<~>()"])
B.bbd.prototype={
$2(d,e){return d+e.f},
$S:528}
B.bbc.prototype={
$2(d,e){return d+e.r},
$S:528}
B.cM4.prototype={
$0(){var x,w='</td><td class="n">',v=this.a,u=v.a
if(u==null)return
x=this.b
v='<tr class="day"><td colspan="2">'+B.agL("\u0645\u062c\u0645\u0648\u0639 "+B.d_X(u))+w+A.v(v.c)+w+A.v(v.b)+"</td></tr></table>"
x.a+=v},
$S:0}
B.bZ0.prototype={
$0(){var x=this.a
x.Q=!0
x.z=null},
$S:0}
B.bZ1.prototype={
$0(){return this.a.y=B.dH1(this.b)},
$S:0}
B.bZ2.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.bZ3.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bZ4.prototype={
$0(){var x=this.a
x.x="custom"
x.w=this.b},
$S:0}
B.bZ5.prototype={
$0(){var x=this.a,w=this.b
x.x=w
w=x.ga8y().h(0,w)
w.toString
x.w=w},
$S:0}
B.bZ6.prototype={
$1(d){return $.CF().qE(this.a,null,d)},
$S:40}
B.bZ9.prototype={
$2(d,e){return d+e.ga_E()},
$S:z+0}
B.bZa.prototype={
$2(d,e){return d+e.ga_x()},
$S:z+0}
B.bZb.prototype={
$1(d){return this.a.M3(this.b)},
$S:4}
B.bZc.prototype={
$1(d){var x,w,v,u,t=null,s=this.a.a=this.b.a,r=A.a([],y.b)
for(x=this.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.z)(x),++v){u=x[v]
if(A.r2(u.a,s))r.push(u)}return new A.M(D.awr,A.f(A.eN(s)+" \xb7 \u0645\u062f\u064a\u0646 "+A.v(C.e.b7(r,0,new B.bZ7()))+" \xb7 \u062f\u0627\u0626\u0646 "+A.v(C.e.b7(r,0,new B.bZ8())),t,t,t,t,D.cmj,t,t),t)},
$S:203}
B.bZ7.prototype={
$2(d,e){return d+e.ga_E()},
$S:z+0}
B.bZ8.prototype={
$2(d,e){return d+e.ga_x()},
$S:z+0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.aaX.prototype,"gbbT","M2",1)
x(w,"gbbU","M4",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.RI,A.V)
w(A.iM,[B.bbd,B.bbc,B.bZ9,B.bZa,B.bZ7,B.bZ8])
w(A.hS,[B.cM4,B.bZ0,B.bZ1,B.bZ2,B.bZ3,B.bZ4,B.bZ5])
x(B.JM,A.iz)
x(B.aaX,A.iN)
w(A.h_,[B.bZ6,B.bZb,B.bZc])})()
A.hJ(b.typeUniverse,JSON.parse('{"JM":{"T":[],"n":[]},"aaX":{"a5":["JM"]}}'))
var y=(function rtii(){var x=A.a9
return{T:x("eX<b0>"),S:x("b0()"),e:x("xU"),b:x("y<RI>"),U:x("y<vW>"),p:x("y<n>"),q:x("vW"),w:x("hD"),N:x("d"),O:x("e<d>"),L:x("nF"),I:x("kH"),Y:x("e7?"),H:x("~")}})();(function constants(){D.awr=new A.aq(0,12,0,4)
D.czU=new A.A("\u0644\u0627 \u0642\u064a\u0648\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629.",null,C.ab,null,C.aD,null,null,null,null,null,null,null,null,null,null,null,null)
D.bZL=new A.M(C.aB,D.czU,null)
D.cmj=new A.N(!0,C.z,null,null,null,null,null,C.bM,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cUD=new A.e("journal-print",y.O)
D.cVL=new A.e("journal-total",y.O)})()};
(a=>{a["v/r5Ppx3jfX9Tdw5IAKVzKSM7Jc="]=a.current})($__dart_deferred_initializers__);