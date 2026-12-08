((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dn1(d,e,f){var y,x,w,v,u,t="rest.no."+e,s=d.dO(t)
if(s==null)s=""
y=""+A.ad(f)+"-"+B.f.ag(B.h.j(A.af(f)),2,"0")+"-"+B.f.ag(B.h.j(A.aD(f)),2,"0")
x=y+":"
if(B.f.ac(s,x)){w=A.es(B.f.b7(s,y.length+1),null)
v=w==null?0:w}else v=0
u=v+1
d.a.b6("insert into meta(key, value) values (?, ?) on conflict(key) do update set value = excluded.value",[t,x+u])
return u}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[35],C)
D=c[75]
var z=a.updateTypes([]);(function constants(){D.ah4=new A.e("line-qty",A.a8("e<d>"))})()};
(a=>{a["VbQt0hKBIhKxs+NmEsVJ/J7vqfQ="]=a.current})($__dart_deferred_initializers__);