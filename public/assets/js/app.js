var wf=0,Ku=1,Af=2;var Ka=1,ql=2,Gr=3,ws=0,fn=1,pn=2,js=0,Hr=1,xi=2,ju=3,Qu=4,Rf=5;var Qs=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,Nf=201,Uf=202,Ff=203,eh=204,th=205,Of=206,Bf=207,zf=208,kf=209,Gf=210,Hf=211,Vf=212,Wf=213,Xf=214,ul=0,hl=1,dl=2,Pr=3,fl=4,pl=5,ml=6,gl=7,nh=0,qf=1,$f=2,Di=0,ih=1,sh=2,rh=3,ja=4,ah=5,oh=6,lh=7;var ch=300,ns=301,As=302,Qa=303,eo=304,_l=1e3,Ai=1001,xl=1002,Gt=1003,$l=1004;var uh=1005;var Cn=1006,Yf=1007;var er=1008;var Un=1009,hh=1010,dh=1011,Vr=1012,Yl=1013,vi=1014,Yn=1015,yi=1016,Zl=1017,Jl=1018,tr=1020,fh=35902,ph=35899,mh=1021,gh=1022,Mi=1023,Ci=1026,Ni=1027,Kl=1028,jl=1029,Rs=1030,Ql=1031;var ec=1033,to=33776,no=33777,io=33778,so=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,ro=37490,uc=37491,hc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,_c=37814,xc=37815,vc=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,Ec=37821,Tc=36492,wc=36494,Ac=36495,Rc=36283,Cc=36284,ao=36285,Pc=36286;var va=2300,vl=2301,ll=2302,Bu=2303,zu=2400,ku=2401,Gu=2402;var Zf=3200;var Ic=0,Jf=1,is="",en="srgb",ya="srgb-linear",Ma="linear",wt="srgb";var cl=7680;var Kf=519,jf=512,Qf=513,ep=514,_h=515,tp=516,np=517,xh=518,vh=519,ip=35044;var yh="300 es",ni=2e3,Ir=2001;function p0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var m0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(m0.Float16Array=Float16Array);function g0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sp(){let s=Sa("canvas");return s.style.display="block",s}var Gd={},Lr=null;function Mh(...s){let e="THREE."+s.shift();Lr?Lr("log",e,...s):console.log(e,...s)}function rp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ut(...s){s=rp(s);let e="THREE."+s.shift();if(Lr)Lr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ot(...s){s=rp(s);let e="THREE."+s.shift();if(Lr)Lr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ri(...s){let e=s.join(" ");e in Gd||(Gd[e]=!0,ut(...s))}function ap(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var op={[ul]:ul,[dl]:ml,[fl]:fl,[Pr]:pl,[hl]:hl,[ml]:dl,[gl]:gl,[pl]:Pr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hu=Math.PI/180,yl=180/Math.PI;function Wr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function _0(s,e){return(s%e+e)%e}function du(s,e,t){return(1-t)*s+t*e}function Lc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Sh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function v0(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Rh=class Rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var Be=Rh,Ii=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var z=Ch,fu=new z,Hd=new Ii,Ph=class Ph{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],S=i[4],y=i[7],E=i[2],b=i[5],_=i[8];return r[0]=a*x+o*v+l*E,r[3]=a*p+o*S+l*b,r[6]=a*m+o*y+l*_,r[1]=c*x+u*v+h*E,r[4]=c*p+u*S+h*b,r[7]=c*m+u*y+h*_,r[2]=d*x+f*v+g*E,r[5]=d*p+f*S+g*b,r[8]=d*m+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pu.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var ft=Ph,pu=new ft,Vd=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y0(){let s={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?Ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ya]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),s}var Mt=y0();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Sa("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M0=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(mu(i[a].image)):r.push(mu(i[a]))}else r=mu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function mu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var S0=0,gu=new z,Pn=class s extends Pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=Cn,a=er,o=Mi,l=Un,c=s.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Wr(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ch;Pn.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,E=(m+1)/2,b=(u+d)/4,_=(h+x)/4,M=(g+p)/4;return S>y&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=_/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var Nt=Ih,Sl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,p)}set(e,t,n,i,r,a,o,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b0,e,E0)}lookAt(e,t,n){let i=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),fs.crossVectors(n,Gn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),fs.crossVectors(n,Gn)),fs.normalize(),Lo.crossVectors(Gn,fs),i[0]=fs.x,i[4]=Lo.x,i[8]=Gn.x,i[1]=fs.y,i[5]=Lo.y,i[9]=Gn.y,i[2]=fs.z,i[6]=Lo.z,i[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],S=n[7],y=n[11],E=n[15],b=i[0],_=i[4],M=i[8],A=i[12],R=i[1],I=i[5],D=i[9],P=i[13],B=i[2],W=i[6],k=i[10],V=i[14],j=i[3],H=i[7],Y=i[11],_e=i[15];return r[0]=a*b+o*R+l*B+c*j,r[4]=a*_+o*I+l*W+c*H,r[8]=a*M+o*D+l*k+c*Y,r[12]=a*A+o*P+l*V+c*_e,r[1]=u*b+h*R+d*B+f*j,r[5]=u*_+h*I+d*W+f*H,r[9]=u*M+h*D+d*k+f*Y,r[13]=u*A+h*P+d*V+f*_e,r[2]=g*b+x*R+p*B+m*j,r[6]=g*_+x*I+p*W+m*H,r[10]=g*M+x*D+p*k+m*Y,r[14]=g*A+x*P+p*V+m*_e,r[3]=v*b+S*R+y*B+E*j,r[7]=v*_+S*I+y*W+E*H,r[11]=v*M+S*D+y*k+E*Y,r[15]=v*A+S*P+y*V+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*d,S=o*f-c*h,y=o*d-l*h,E=a*f-c*u,b=a*d-l*u,_=a*h-o*u;return t*(x*v-p*S+m*y)-n*(g*v-p*E+m*b)+i*(g*S-x*E+m*_)-r*(g*y-x*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,S=t*l-i*a,y=t*c-r*a,E=n*l-i*o,b=n*c-r*o,_=i*c-r*l,M=u*x-h*g,A=u*p-d*g,R=u*m-f*g,I=h*p-d*x,D=h*m-f*x,P=d*m-f*p,B=v*P-S*D+y*I+E*R-b*A+_*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return e[0]=(o*P-l*D+c*I)*W,e[1]=(i*D-n*P-r*I)*W,e[2]=(x*_-p*b+m*E)*W,e[3]=(d*b-h*_-f*E)*W,e[4]=(l*R-a*P-c*A)*W,e[5]=(t*P-i*R+r*A)*W,e[6]=(p*y-g*_-m*S)*W,e[7]=(u*_-d*y+f*S)*W,e[8]=(a*D-o*R+c*M)*W,e[9]=(n*R-t*D-r*M)*W,e[10]=(g*b-x*y+m*v)*W,e[11]=(h*y-u*b-f*v)*W,e[12]=(o*A-a*I-l*M)*W,e[13]=(t*I-n*A+i*M)*W,e[14]=(x*S-g*E-p*v)*W,e[15]=(u*E-h*S+d*v)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,p=a*h,m=o*h,v=l*c,S=l*u,y=l*h,E=n.x,b=n.y,_=n.z;return i[0]=(1-(x+m))*E,i[1]=(f+y)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+m))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(g+S)*_,i[9]=(p-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),l=gr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,h=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ni,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ni)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ir)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ni,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ni)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ir)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var At=Xl,gr=new z,fi=new At,b0=new z(0,0,0),E0=new z(1,1,1),fs=new z,Lo=new z,Gn=new z,Xd=new At,qd=new Ii,ji=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,$d=new z,_r=new Ii,Xi=new At,Do=new z,ua=new z,w0=new z,A0=new Ii,Yd=new z(1,0,0),Zd=new z(0,1,0),Jd=new z(0,0,1),Kd={type:"added"},R0={type:"removed"},xr={type:"childadded",child:null},_u={type:"childremoved",child:null},xu=!0,vu=!0,tn=class s extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new ji,n=new Ii,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new ft}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=xu,this.matrixWorldAutoUpdate=vu,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ua,Do,this.up):Xi.lookAt(Do,ua,this.up),this.quaternion.setFromRotationMatrix(Xi),i&&(Xi.extractRotation(i.matrixWorld),_r.setFromRotationMatrix(Xi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),xr.child=e,this.dispatchEvent(xr),xr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vu=e}};tn.DEFAULT_UP=new z(0,1,0);var Ji=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function yu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=_0(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yu(a,r,e+1/3),this.g=yu(a,r,e),this.b=yu(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Mt.workingToColorSpace(yn.copy(this),e),Math.round(yt(yn.r*255,0,255))*65536+Math.round(yt(yn.g*255,0,255))*256+Math.round(yt(yn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(yn.copy(this),t);let n=yn.r,i=yn.g,r=yn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=en){Mt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,i=yn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Gs),pi.s===0&&(pi.h=Gs.h),Gs.s===0&&(Gs.h=pi.h);let n=du(pi.h,Gs.h,t),i=du(pi.s,Gs.s,t),r=du(pi.l,Gs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ye;Ye.NAMES=lp;var Ea=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new z,qi=new z,Mu=new z,$i=new z,vr=new z,yr=new z,jd=new z,Su=new z,bu=new z,Eu=new z,Tu=new Nt,wu=new Nt,Au=new Nt,Ta=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mi.subVectors(e,t),i.cross(mi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mi.subVectors(i,t),qi.subVectors(n,t),Mu.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(qi),l=mi.dot(Mu),c=qi.dot(qi),u=qi.dot(Mu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Tu.setScalar(0),wu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,n),Au.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(wu,r.y),a.addScaledVector(Au,r.z),a}static isFrontFacing(e,t,n,i){return mi.subVectors(n,t),qi.subVectors(e,t),mi.cross(qi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;vr.subVectors(i,n),yr.subVectors(r,n),Su.subVectors(e,n);let l=vr.dot(Su),c=yr.dot(Su);if(l<=0&&c<=0)return t.copy(n);bu.subVectors(e,i);let u=vr.dot(bu),h=yr.dot(bu);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(vr,a);Eu.subVectors(e,r);let f=vr.dot(Eu),g=yr.dot(Eu);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(yr,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return jd.subVectors(r,i),o=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(jd,o);let m=1/(p+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Uo.subVectors(this.max,ha),Mr.subVectors(e.a,ha),Sr.subVectors(e.b,ha),br.subVectors(e.c,ha),!Ru(P0,Mr,Sr,br,Uo)))return!1;ps.subVectors(Sr,Mr),ms.subVectors(br,Sr),Hs.subVectors(Mr,br);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Hs.z,Hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Hs.z,0,-Hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Hs.y,Hs.x,0];return Ru(t,Mr,Sr,br,Uo)?(Fo.crossVectors(ps,ms),t=[Fo.x,Fo.y,Fo.z],Ru(t,Mr,Sr,br,Uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new z,new z,new z,new z,new z,new z,new z,new z],gi=new z,No=new Li,Mr=new z,Sr=new z,br=new z,ps=new z,ms=new z,Hs=new z,ha=new z,Uo=new z,Fo=new z,Vs=new z,P0=[1,0,0,0,1,0,0,0,1];function Ru(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vs.fromArray(s,r);let o=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var jt=new z,Oo=new Be,I0=0,hn=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):x0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v0(e,this.array)}};var wa=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},L0=new Li,da=new z,Cu=new z,Qi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Cu)),this.expandByPoint(da.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D0=0,ti=new At,Pu=new tn,Er=new z,Hn=new Li,fa=new Li,Ti=new z,Bo=new z,zo=new z,Bt=class s extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p0(e)?Aa:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,Hn.min),zo.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Bo.addVectors(Hn.min,fa.min),zo.addVectors(Hn.max,fa.max),Hn.expandByPoint(Bo),Hn.expandByPoint(zo)):(Hn.expandByPoint(fa.min),Hn.expandByPoint(fa.max))}Hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ti.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(e,c),Ti.add(Er)),i=Math.max(i,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new z,l[A]=new z;let u=new z,h=new z,d=new z,f=new Be,g=new Be,x=new Be,p=new z,m=new z;function v(A,R,I){c[A]=c[R]=c[I]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),d.sub(u),g.sub(f),x.sub(f);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(D),o[A].add(p),o[R].add(p),o[I].add(p),l[A].add(m),l[R].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,R=S.length;A<R;++A){let I=S[A],D=I.start,P=I.count;for(let B=D,W=Math.min(e.count,D+P);B<W;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new z,E=new z,b=new z,_=new z;function M(A){b.fromBufferAttribute(i,A),_.copy(b);let R=o[A];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,R);let D=E.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,R=n.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new hn(d,u,h)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Iu=new z,N0=new z,U0=new ft,_i=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Iu.subVectors(n,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Iu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),i=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},F0=0,es=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Hr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new z,Lu=new z,ko=new z,Go=new z,Fr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Lu.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(Lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=Go.dot(this.direction),l=-Go.dot(ko),c=Go.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Lu).addScaledVector(ko,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(u),_,M,A,R,I,D,P,B,W,k,V,j;if(y>=E&&y>=b?(A=l,D=h,W=g,j=m,l>=0?(_=c,M=u,R=d,I=f,P=x,B=p,k=v,V=S):(_=u,M=c,R=f,I=d,P=p,B=x,k=S,V=v)):E>=b?(A=c,D=d,W=x,j=v,c>=0?(_=u,M=l,R=f,I=h,P=p,B=g,k=S,V=m):(_=l,M=u,R=h,I=f,P=g,B=p,k=m,V=S)):(A=u,D=f,W=p,j=S,u>=0?(_=l,M=c,R=h,I=d,P=g,B=x,k=m,V=v):(_=c,M=l,R=d,I=h,P=x,B=g,k=v,V=m)),A===0)return null;let H=_/A,Y=M/A,_e=1/A,xe=R-H*D,We=I-Y*D,$=P-H*W,ve=B-Y*W,He=k-H*j,qe=V-Y*j,Ae=He*ve-qe*$,Xe=xe*qe-We*He,ht=$*We-ve*xe;if(i){if(Ae<0||Xe<0||ht<0)return null}else if((Ae<0||Xe<0||ht<0)&&(Ae>0||Xe>0||ht>0))return null;let Ke=Ae+Xe+ht;if(Ke===0)return null;let rt=_e*(Ae*D+Xe*W+ht*j);return(Ke>0?rt<0:rt>0)?null:this.at(rt/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new At,Ws=new Fr,Ho=new Qi,ef=new z,Vo=new z,Wo=new z,Xo=new z,tf=new z,nf=new z,sf=new z,qo=new Be,$o=new Be,Yo=new Be,Du=new Nt,Zo=new Nt,rf=new z,Jo=new z,un=class extends tn{constructor(e=new Bt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Zo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Du.fromBufferAttribute(a[c],t),o?Zo.addScaledVector(Du,h):Zo.addScaledVector(Du.sub(n),h))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Ho.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Ho,ef)===null||Ws.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,E=S;y<E;y+=3){let b=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);i=Ko(this,m,e,n,c,u,h,b,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);i=Ko(this,a,e,n,c,u,h,v,S,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,E=S;y<E;y+=3){let b=y,_=y+1,M=y+2;i=Ko(this,m,e,n,c,u,h,b,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,S=p+1,y=p+2;i=Ko(this,a,e,n,c,u,h,v,S,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function O0(s,e,t,n,i,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ws,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:s}}function Ko(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Vo),s.getVertexAttribute("position",l,Wo),s.getVertexAttribute("position",c,Xo);let u=O0(s,e,t,n,Vo,Wo,Xo,rf);if(u){let h=new z;Ta.getBarycoord(rf,Vo,Wo,Xo,h),i&&(s.getVertexAttribute("uv",o,qo),s.getVertexAttribute("uv",l,$o),s.getVertexAttribute("uv",c,Yo),u.uv=new Be().addScaledVector(qo,h.x).addScaledVector($o,h.y).addScaledVector(Yo,h.z)),r&&(s.getVertexAttribute("uv1",o,qo),s.getVertexAttribute("uv1",l,$o),s.getVertexAttribute("uv1",c,Yo),u.uv1=new Be().addScaledVector(qo,h.x).addScaledVector($o,h.y).addScaledVector(Yo,h.z)),a&&(s.getVertexAttribute("normal",o,tf),s.getVertexAttribute("normal",l,nf),s.getVertexAttribute("normal",c,sf),u.normal=new z().addScaledVector(tf,h.x).addScaledVector(nf,h.y).addScaledVector(sf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Ta.getNormal(Vo,Wo,Xo,d.normal),u.face=d,u.barycoord=h}return u}var Ra=class extends Pn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Gt,u=Gt,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new At,af=new At,jo=[],of=new Li,B0=new At,pa=new un,ma=new Qi,Pa=class extends un{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),of.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),ma.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Tr),af.multiplyMatrices(n,Tr),pa.matrixWorld=af,pa.raycast(e,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(i*this.count),i,this.count,Kl,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new Qi,z0=new Be(.5,.5),Qo=new z,_s=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,a=new _i){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(i[0].setComponents(c-a,f-u,m-g,E-v).normalize(),i[1].setComponents(c+a,f+u,m+g,E+v).normalize(),i[2].setComponents(c+o,f+h,m+x,E+S).normalize(),i[3].setComponents(c-o,f-h,m-x,E-S).normalize(),n)i[4].setComponents(l,d,p,y).normalize(),i[5].setComponents(c-l,f-d,m-p,E-y).normalize();else if(i[4].setComponents(c-l,f-d,m-p,E-y).normalize(),t===ni)i[5].setComponents(c+l,f+d,m+p,E+y).normalize();else if(t===Ir)i[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=z0.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qo.x=i.normal.x>0?e.max.x:e.min.x,Qo.y=i.normal.y>0?e.max.y:e.min.y,Qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new At,El=class s{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _s),n[i].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new _s),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var xs=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cf=new At,Hu=new Fr,el=new Qi,tl=new z,$s=class extends tn{constructor(e=new Bt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;cf.copy(i).invert(),Hu.copy(e.ray).applyMatrix4(cf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);tl.fromBufferAttribute(h,p),uf(tl,p,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)tl.fromBufferAttribute(h,g),uf(tl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uf(s,e,t,n,i,r,a){let o=Hu.distanceSqToPoint(s);if(o<t){let l=new z;Hu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends Pn{constructor(e=[],t=ns,n,i,r,a,o,l,c,u){super(e,t,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Pn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Pn{constructor(e,t,n=vi,i,r,a,o=Gt,l=Gt,c,u=Ci,h=1){if(u!==Ci&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends ts{constructor(e,t=vi,n=ns,i,r,a=Gt,o=Gt,l,c=Ci){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class s extends Bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(x,p,m,v,S,y,E,b,_,M,A){let R=y/_,I=E/M,D=y/2,P=E/2,B=b/2,W=_+1,k=M+1,V=0,j=0,H=new z;for(let Y=0;Y<k;Y++){let _e=Y*I-P;for(let xe=0;xe<W;xe++){let We=xe*R-D;H[x]=We*v,H[p]=_e*S,H[m]=B,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=b>0?1:-1,u.push(H.x,H.y,H.z),h.push(xe/_),h.push(1-Y/M),V+=1}}for(let Y=0;Y<M;Y++)for(let _e=0;_e<_;_e++){let xe=d+_e+W*Y,We=d+_e+W*(Y+1),$=d+(_e+1)+W*(Y+1),ve=d+(_e+1)+W*Y;l.push(xe,We,ve),l.push(We,$,ve),j+=6}o.addGroup(f,j,A),f+=j,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wn=class s extends Bt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=n*2+r,x=i+1,p=new z,m=new z;for(let v=0;v<=g;v++){let S=0,y=0,E=0,b=0;if(v<=n){let A=v/n,R=A*Math.PI/2;y=-u-e*Math.cos(R),E=e*Math.sin(R),b=-e*Math.cos(R),S=A*h}else if(v<=n+r){let A=(v-n)/r;y=-u+A*t,E=e,b=0,S=h+A*d}else{let A=(v-n-r)/n,R=A*Math.PI/2;y=u+e*Math.sin(R),E=e*Math.cos(R),b=e*Math.sin(R),S=h+d+A*h}let _=Math.max(0,Math.min(1,S/f)),M=0;v===0?M=-.5/i:v===g&&(M=.5/i);for(let A=0;A<=i;A++){let R=A/i,I=R*Math.PI*2,D=Math.sin(I),P=Math.cos(I);m.x=-E*P,m.y=y,m.z=E*D,o.push(m.x,m.y,m.z),p.set(-E*P,b,E*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,_)}if(v>0){let A=(v-1)*x;for(let R=0;R<i;R++){let I=A+R,D=A+R+1,P=v*x+R,B=v*x+R+1;a.push(I,D,P),a.push(D,B,P)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Yt=class s extends Bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,u=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qe=class s extends Bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],p=n/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let y=new z,E=new z,b=0,_=(t-e)/n;for(let M=0;M<=r;M++){let A=[],R=M/r,I=R*(t-e)+e;for(let D=0;D<=i;D++){let P=D/i,B=P*l+o,W=Math.sin(B),k=Math.cos(B);E.x=I*W,E.y=-R*n+p,E.z=I*k,h.push(E.x,E.y,E.z),y.set(W,_,k).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-R),A.push(g++)}x.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){let R=x[A][M],I=x[A+1][M],D=x[A+1][M+1],P=x[A][M+1];(e>0||A!==0)&&(u.push(R,I,P),b+=3),(t>0||A!==r-1)&&(u.push(I,D,P),b+=3)}c.addGroup(m,b,0),m+=b}function S(y){let E=g,b=new Be,_=new z,M=0,A=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=i;D++){let B=D/i*l+o,W=Math.cos(B),k=Math.sin(B);_.x=A*k,_.y=p*R,_.z=A*W,h.push(_.x,_.y,_.z),d.push(0,R,0),b.x=W*.5+.5,b.y=k*.5*R+.5,f.push(b.x,b.y),g++}for(let D=0;D<i;D++){let P=E+D,B=I+D;y===!0?u.push(B,B+1,P):u.push(B+1,B,P),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dn=class s extends Qe{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class s extends Bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new z,y=new z,E=new z;for(let b=0;b<t.length;b+=3)f(t[b+0],S),f(t[b+1],y),f(t[b+2],E),l(S,y,E,v)}function l(v,S,y,E){let b=E+1,_=[];for(let M=0;M<=b;M++){_[M]=[];let A=v.clone().lerp(y,M/b),R=S.clone().lerp(y,M/b),I=b-M;for(let D=0;D<=I;D++)D===0&&M===b?_[M][D]=A:_[M][D]=A.clone().lerp(R,D/I)}for(let M=0;M<b;M++)for(let A=0;A<2*(b-M)-1;A++){let R=Math.floor(A/2);A%2===0?(d(_[M][R+1]),d(_[M+1][R]),d(_[M][R])):(d(_[M][R+1]),d(_[M+1][R+1]),d(_[M+1][R]))}}function c(v){let S=new z;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new z;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=p(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;a.push(y,1-E)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],E=a[v+4],b=Math.max(S,y,E),_=Math.min(S,y,E);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let v=new z,S=new z,y=new z,E=new z,b=new Be,_=new Be,M=new Be;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),E.copy(v).add(S).add(y).divideScalar(3);let I=p(E);x(b,R+0,v,I),x(_,R+2,S,I),x(M,R+4,y,I)}}function x(v,S,y,E){E<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Be:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new At;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(yt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Xn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Or{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var hf=new z,df=new z,Nu=new bh,Uu=new bh,Fu=new bh,ys=class extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(df.subVectors(i[0],i[1]).add(i[0]),c=df);let h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(hf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Nu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,p),Uu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,p),Fu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Uu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Fu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Nu.calc(l),Uu.calc(l),Fu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function k0(s,e){let t=1-s;return t*t*e}function G0(s,e){return 2*(1-s)*s*e}function H0(s,e){return s*s*e}function _a(s,e,t,n){return k0(s,e)+G0(s,t)+H0(s,n)}function V0(s,e){let t=1-s;return t*t*t*e}function W0(s,e){let t=1-s;return 3*t*t*s*e}function X0(s,e){return 3*(1-s)*s*s*e}function q0(s,e){return s*s*s*e}function xa(s,e,t,n,i){return V0(s,e)+W0(s,t)+X0(s,n)+q0(s,i)}var Na=class extends Xn{constructor(e=new Be,t=new Be,n=new Be,i=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Be){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Xn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(e,i.x,r.x,a.x,o.x),xa(e,i.y,r.y,a.y,o.y),xa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Xn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Xn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Xn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,i.x,r.x,a.x),_a(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Xn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(_a(e,i.x,r.x,a.x),_a(e,i.y,r.y,a.y),_a(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(ff(o,l.x,c.x,u.x,h.x),ff(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Be().fromArray(i))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:ys,CubicBezierCurve:Na,CubicBezierCurve3:Al,EllipseCurve:Or,LineCurve:Ua,LineCurve3:Rl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba}),Pl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Cl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},za=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Fa(this.currentPoint.clone(),new Be(e,t),new Be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Na(this.currentPoint.clone(),new Be(e,t),new Be(n,i),new Be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Or(e,t,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zs=class extends za{constructor(e){super(e),this.uuid=Wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new za().fromJSON(i))}return this}};function $0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=cp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=j0(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let u=o,h=l;for(let d=t;d<i;d+=t){let f=s[d],g=s[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ka(r,a,t,o,l,c,0),a}function cp(s,e,t,n,i){let r;if(i===cg(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=pf(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=pf(a/n|0,s[a],s[a+1],r);return r&&Br(r,r.next)&&(Ha(r),r=r.next),r}function Js(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ka(s,e,t,n,i,r,a){if(!s)return;!a&&r&&ig(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Z0(s,n,i,r):Y0(s)){e.push(l.i,s.i,c.i),Ha(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=J0(Js(s),e),ka(s,e,t,n,i,r,2)):a===2&&K0(s,e,t,n,i,r):ka(Js(s),e,t,n,i,r,1);break}}}function Y0(s){let e=s.prev,t=s,n=s.next;if(kt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,r,a),h=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ga(i,o,r,l,a,c,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Z0(s,e,t,n){let i=s.prev,r=s,a=s.next;if(kt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(u,h,d),x=Math.max(o,l,c),p=Math.max(u,h,d),m=Vu(f,g,e,t,n),v=Vu(x,p,e,t,n),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=p&&S!==i&&S!==a&&ga(o,u,l,h,c,d,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&ga(o,u,l,h,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=p&&S!==i&&S!==a&&ga(o,u,l,h,c,d,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==a&&ga(o,u,l,h,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function J0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Br(n,i)&&hp(n,t,t.next,i)&&Ga(n,i)&&Ga(i,n)&&(e.push(n.i,t.i,i.i),Ha(t),Ha(t.next),t=s=i),t=t.next}while(t!==s);return Js(t)}function K0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ag(a,o)){let l=dp(a,o);a=Js(a,a.next),l=Js(l,l.next),ka(a,e,t,n,i,r,0),ka(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function j0(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=cp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(rg(c))}i.sort(Q0);for(let r=0;r<i.length;r++)t=eg(i[r],t);return t}function Q0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function eg(s,e){let t=tg(s,e);if(!t)return e;let n=dp(t,s);return Js(n,n.next),Js(t,t.next)}function tg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Br(s,t))return t;do{if(Br(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&up(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ga(t,s)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&ng(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function ng(s,e){return kt(s.prev,s,e.prev)<0&&kt(e.next,s,s.next)<0}function ig(s,e,t,n){let i=s;do i.z===0&&(i.z=Vu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sg(i)}function sg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Vu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function rg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function up(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ga(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&up(s,e,t,n,i,r,a,o)}function ag(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!og(s,e)&&(Ga(s,e)&&Ga(e,s)&&lg(s,e)&&(kt(s.prev,s,e.prev)||kt(s,e.prev,e))||Br(s,e)&&kt(s.prev,s,s.next)>0&&kt(e.prev,e,e.next)>0)}function kt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Br(s,e){return s.x===e.x&&s.y===e.y}function hp(s,e,t,n){let i=il(kt(s,e,t)),r=il(kt(s,e,n)),a=il(kt(t,n,s)),o=il(kt(t,n,e));return!!(i!==r&&a!==o||i===0&&nl(s,t,e)||r===0&&nl(s,n,e)||a===0&&nl(t,s,n)||o===0&&nl(t,e,n))}function nl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function il(s){return s>0?1:s<0?-1:0}function og(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ga(s,e){return kt(s.prev,s,s.next)<0?kt(s,e,s.next)>=0&&kt(s,s.prev,e)>=0:kt(s,e,s.prev)<0||kt(s,s.next,e)<0}function lg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function dp(s,e){let t=Wu(s.i,s.x,s.y),n=Wu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pf(s,e,t,n){let i=Wu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Xu=class{static triangulate(e,t,n=2){return $0(e,t,n)}},qs=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];mf(e),gf(n,e);let a=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,gf(n,t[l]);let o=Xu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function gf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Va=class s extends Bt{constructor(e=new Zs([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ug,S,y=!1,E,b,_,M;if(m){S=m.getSpacedPoints(u),y=!0,d=!1;let de=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,de),b=new z,_=new z,M=new z}d||(p=0,f=0,g=0,x=0);let A=o.extractPoints(c),R=A.shape,I=A.holes;!qs.isClockWise(R)&&(R=R.reverse());for(let de=0,Re=I.length;de<Re;de++){let pe=I[de];qs.isClockWise(pe)&&(I[de]=pe.reverse())}function P(de){let pe=10000000000000001e-36,Ne=de[0];for(let Ce=1;Ce<=de.length;Ce++){let Ze=Ce%de.length,ze=de[Ze],st=ze.x-Ne.x,pt=ze.y-Ne.y,mt=st*st+pt*pt,O=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Ne.x),Math.abs(Ne.y)),F=pe*O*O;if(mt<=F){de.splice(Ze,1),Ce--;continue}Ne=ze}}P(R),I.forEach(P);let B=I.length,W=R;for(let de=0;de<B;de++){let Re=I[de];R=R.concat(Re)}function k(de,Re,pe){return Re||ot("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Re,pe)}let V=R.length;function j(de,Re,pe){let Ne,Ce,Ze,ze=de.x-Re.x,st=de.y-Re.y,pt=pe.x-de.x,mt=pe.y-de.y,O=ze*ze+st*st,F=ze*mt-st*pt;if(Math.abs(F)>Number.EPSILON){let oe=Math.sqrt(O),ce=Math.sqrt(pt*pt+mt*mt),ee=Re.x-st/oe,be=Re.y+ze/oe,ue=pe.x-mt/ce,Pe=pe.y+pt/ce,C=((ue-ee)*mt-(Pe-be)*pt)/(ze*mt-st*pt);Ne=ee+ze*C-de.x,Ce=be+st*C-de.y;let T=Ne*Ne+Ce*Ce;if(T<=2)return new Be(Ne,Ce);Ze=Math.sqrt(T/2)}else{let oe=!1;ze>Number.EPSILON?pt>Number.EPSILON&&(oe=!0):ze<-Number.EPSILON?pt<-Number.EPSILON&&(oe=!0):Math.sign(st)===Math.sign(mt)&&(oe=!0),oe?(Ne=-st,Ce=ze,Ze=Math.sqrt(O)):(Ne=ze,Ce=st,Ze=Math.sqrt(O/2))}return new Be(Ne/Ze,Ce/Ze)}let H=[];for(let de=0,Re=W.length,pe=Re-1,Ne=de+1;de<Re;de++,pe++,Ne++)pe===Re&&(pe=0),Ne===Re&&(Ne=0),H[de]=j(W[de],W[pe],W[Ne]);let Y=[],_e,xe=H.concat();for(let de=0,Re=B;de<Re;de++){let pe=I[de];_e=[];for(let Ne=0,Ce=pe.length,Ze=Ce-1,ze=Ne+1;Ne<Ce;Ne++,Ze++,ze++)Ze===Ce&&(Ze=0),ze===Ce&&(ze=0),_e[Ne]=j(pe[Ne],pe[Ze],pe[ze]);Y.push(_e),xe=xe.concat(_e)}let We;if(p===0)We=qs.triangulateShape(W,I);else{let de=[],Re=[];for(let pe=0;pe<p;pe++){let Ne=pe/p,Ce=f*Math.cos(Ne*Math.PI/2),Ze=g*Math.sin(Ne*Math.PI/2)+x;for(let ze=0,st=W.length;ze<st;ze++){let pt=k(W[ze],H[ze],Ze);Xe(pt.x,pt.y,-Ce),Ne===0&&de.push(pt)}for(let ze=0,st=B;ze<st;ze++){let pt=I[ze];_e=Y[ze];let mt=[];for(let O=0,F=pt.length;O<F;O++){let oe=k(pt[O],_e[O],Ze);Xe(oe.x,oe.y,-Ce),Ne===0&&mt.push(oe)}Ne===0&&Re.push(mt)}}We=qs.triangulateShape(de,Re)}let $=We.length,ve=g+x;for(let de=0;de<V;de++){let Re=d?k(R[de],xe[de],ve):R[de];y?(_.copy(E.normals[0]).multiplyScalar(Re.x),b.copy(E.binormals[0]).multiplyScalar(Re.y),M.copy(S[0]).add(_).add(b),Xe(M.x,M.y,M.z)):Xe(Re.x,Re.y,0)}for(let de=1;de<=u;de++)for(let Re=0;Re<V;Re++){let pe=d?k(R[Re],xe[Re],ve):R[Re];y?(_.copy(E.normals[de]).multiplyScalar(pe.x),b.copy(E.binormals[de]).multiplyScalar(pe.y),M.copy(S[de]).add(_).add(b),Xe(M.x,M.y,M.z)):Xe(pe.x,pe.y,h/u*de)}for(let de=p-1;de>=0;de--){let Re=de/p,pe=f*Math.cos(Re*Math.PI/2),Ne=g*Math.sin(Re*Math.PI/2)+x;for(let Ce=0,Ze=W.length;Ce<Ze;Ce++){let ze=k(W[Ce],H[Ce],Ne);Xe(ze.x,ze.y,h+pe)}for(let Ce=0,Ze=I.length;Ce<Ze;Ce++){let ze=I[Ce];_e=Y[Ce];for(let st=0,pt=ze.length;st<pt;st++){let mt=k(ze[st],_e[st],Ne);y?Xe(mt.x,mt.y+S[u-1].y,S[u-1].x+pe):Xe(mt.x,mt.y,h+pe)}}}He(),qe();function He(){let de=i.length/3;if(d){let Re=0,pe=V*Re;for(let Ne=0;Ne<$;Ne++){let Ce=We[Ne];ht(Ce[2]+pe,Ce[1]+pe,Ce[0]+pe)}Re=u+p*2,pe=V*Re;for(let Ne=0;Ne<$;Ne++){let Ce=We[Ne];ht(Ce[0]+pe,Ce[1]+pe,Ce[2]+pe)}}else{for(let Re=0;Re<$;Re++){let pe=We[Re];ht(pe[2],pe[1],pe[0])}for(let Re=0;Re<$;Re++){let pe=We[Re];ht(pe[0]+V*u,pe[1]+V*u,pe[2]+V*u)}}n.addGroup(de,i.length/3-de,0)}function qe(){let de=i.length/3,Re=0;Ae(W,Re),Re+=W.length;for(let pe=0,Ne=I.length;pe<Ne;pe++){let Ce=I[pe];Ae(Ce,Re),Re+=Ce.length}n.addGroup(de,i.length/3-de,1)}function Ae(de,Re){let pe=de.length;for(;--pe>=0;){let Ne=pe,Ce=pe-1;Ce<0&&(Ce=de.length-1);for(let Ze=0,ze=u+p*2;Ze<ze;Ze++){let st=V*Ze,pt=V*(Ze+1),mt=Re+Ne+st,O=Re+Ce+st,F=Re+Ce+pt,oe=Re+Ne+pt;Ke(mt,O,F,oe)}}}function Xe(de,Re,pe){l.push(de),l.push(Re),l.push(pe)}function ht(de,Re,pe){rt(de),rt(Re),rt(pe);let Ne=i.length/3,Ce=v.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);it(Ce[0]),it(Ce[1]),it(Ce[2])}function Ke(de,Re,pe,Ne){rt(de),rt(Re),rt(Ne),rt(Re),rt(pe),rt(Ne);let Ce=i.length/3,Ze=v.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);it(Ze[0]),it(Ze[1]),it(Ze[3]),it(Ze[1]),it(Ze[2]),it(Ze[3])}function rt(de){i.push(l[de*3+0]),i.push(l[de*3+1]),i.push(l[de*3+2])}function it(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Cl[i.type]().fromJSON(i)),new s(n,e.options)}},ug={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Be(r,a),new Be(o,l),new Be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Be(a,1-l),new Be(c,1-h),new Be(d,1-g),new Be(x,1-m)]:[new Be(o,1-l),new Be(u,1-h),new Be(f,1-g),new Be(p,1-m)]}};function hg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ht=class s extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var dn=class s extends Bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*d-a;for(let S=0;S<c;S++){let y=S*h-r;g.push(y,-v,0),x.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),E=v+1+c*(m+1),b=v+1+c*m;f.push(S,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wa=class s extends Bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new z,g=new Be;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<i;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,S=v,y=v+n+1,E=v+n+2,b=v+1;o.push(S,y,b),o.push(y,E,b)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var lt=class s extends Bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new z,d=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let A=M/t,R=i+A*r;h.x=-b*Math.cos(R),h.y=E,h.z=b*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(A+_,1-S),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=u[m][v+1],y=u[m][v],E=u[m+1][v],b=u[m+1][v+1];(m!==0||a>0)&&f.push(S,y,b),(m!==n-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class s extends Bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new z,f=new z,g=new z;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=i;m++){let v=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){let m=(i+1)*x+p-1,v=(i+1)*(x-1)+p-1,S=(i+1)*(x-1)+p,y=(i+1)*x+p;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Xa=class s extends Bt{constructor(e=new Oa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new Be,u=new z,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function x(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),v(),m()}function p(S){u=e.getPointAt(S/t,u);let y=a.normals[S],E=a.binormals[S];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,M=Math.sin(_),A=-Math.cos(_);l.x=A*y.x+M*E.x,l.y=A*y.y+M*E.y,l.z=A*y.z+M*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let y=1;y<=i;y++){let E=(i+1)*(S-1)+(y-1),b=(i+1)*S+(y-1),_=(i+1)*S+y,M=(i+1)*(S-1)+y;g.push(E,b,M),g.push(b,_,M)}}function v(){for(let S=0;S<=t;S++)for(let y=0;y<=i;y++)c.x=S/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function nr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(_f(i))i.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(_f(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=nr(s[t]);for(let i in n)e[i]=n[i]}return e}function _f(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Eh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var fp={clone:nr,merge:Sn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new At().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ms=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ll=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function sl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ss=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ku:r=e,o=2*t-n;break;case Gu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:a=e,l=2*n-t;break;case Gu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+v*a[c+E]+S*a[l+E]+y*a[h+E];return r}},Ul=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Fl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends Ss{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(i-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*d+g*2,v=h[m],S=h[m+1],y=e*d+g*2,E=u[y],b=u[y+1],_=gg(n,t,v,E,i);r[g]=pp(_,x,S,b,p)}return r}};function pp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function mg(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function gg(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=pp(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=mg(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),sl(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break;case Bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;sl(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;sl(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&g0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,sl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function vf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=vl;var bs=class extends $n{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=va;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}};Bl.prototype.ValueTypeName="color";var zl=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}};zl.prototype.ValueTypeName="number";var kl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},qa=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends $n{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=va;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}};Gl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new Hl,Vl=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ks=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ou=new At,yf=new z,Mf=new z,$a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=new z,al=new Ii,wi=new z,Ya=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rl,al,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rl,al,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,wi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},gs=new z,Sf=new Be,bf=new Be,Mn=class extends Ya{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,bf),t.subVectors(bf,Sf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hu*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qu=class extends $a{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},ii=class extends zr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Za=class extends Ya{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$u=class extends $a{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ar=-90,Rr=1,kr=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mn(Ar,Rr,e,t);i.layers=this.layers,this.add(i);let r=new Mn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let a=new Mn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let o=new Mn(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let l=new Mn(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",_g=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",xg="[^"+Th.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",wh),yg=/(WCOD+)?/.source.replace("WCOD",xg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),bg=new RegExp("^"+vg+yg+Mg+Sg+"$"),Eg=["material","materials","bones","map"],ol=["__proto__","constructor","prototype"],Yu=class{constructor(e,t,n){let i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ol.includes(n)||ol.includes(t.objectIndex)||ol.includes(i)||ol.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Yu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var Ef=new At,Ja=class{constructor(e,t,n=0,i=1/0){this.ray=new Fr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,n=[]){return Zu(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zu(e[i],this,n,t);return n.sort(Tf),n}};function Tf(s,e){return s.distance-e.distance}function Zu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Zu(r[a],e,t,!0)}}var Lh=class Lh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Lh.prototype.isMatrix2=!0;var Ju=Lh;function Ah(s,e,t,n){let i=Tg(n);switch(t){case mh:return s*e;case Kl:return s*e/i.components*i.byteLength;case jl:return s*e/i.components*i.byteLength;case Rs:return s*e*2/i.components*i.byteLength;case Ql:return s*e*2/i.components*i.byteLength;case gh:return s*e*3/i.components*i.byteLength;case Mi:return s*e*4/i.components*i.byteLength;case ec:return s*e*4/i.components*i.byteLength;case to:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(s,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(s,8)*Math.max(e,8)/2;case rc:case ac:case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oc:case ro:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Tc:case wc:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ao:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(s){switch(s){case Un:case hh:return{byteLength:1,components:1};case Vr:case dh:case yi:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case vi:case Yl:case Yn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Op(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ag(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=s.HALF_FLOAT;else if(u instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let g=1;g<d.length;g++){let x=d[f],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let p=d[g];s.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,v_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,T_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,w_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,O_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:kg,iridescence_fragment:Gg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:$g,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Jg,common:Kg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Qg,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:r_,envmap_common_pars_fragment:a_,envmap_pars_fragment:o_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:v_,envmap_vertex:c_,fog_vertex:u_,fog_pars_vertex:h_,fog_fragment:d_,fog_pars_fragment:f_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:__,lights_pars_begin:x_,lights_toon_fragment:y_,lights_toon_pars_fragment:M_,lights_phong_fragment:S_,lights_phong_pars_fragment:b_,lights_physical_fragment:E_,lights_physical_pars_fragment:T_,lights_fragment_begin:w_,lights_fragment_maps:A_,lights_fragment_end:R_,lightprobes_pars_fragment:C_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:N_,map_pars_fragment:U_,map_particle_fragment:F_,map_particle_pars_fragment:O_,metalnessmap_fragment:B_,metalnessmap_pars_fragment:z_,morphinstance_vertex:k_,morphcolor_vertex:G_,morphnormal_vertex:H_,morphtarget_pars_vertex:V_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:$_,normal_pars_vertex:Y_,normal_vertex:Z_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:j_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ex,opaque_fragment:tx,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:ux,shadowmap_vertex:hx,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:_x,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:yx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:bx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:Lx,depth_vert:Dx,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:zx,linedashed_frag:kx,meshbasic_vert:Gx,meshbasic_frag:Hx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:$x,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:jx,meshtoon_vert:Qx,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:av},co=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ia(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new vs(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:js});r.uniforms.tEquirect.value=t;let a=new un(i,r),o=t.minFilter;return t.minFilter===er&&(t.minFilter=Cn),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kr(1,10,null),this._boxMesh=new un(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ns||e.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(s,e,t){return new co(s,{minFilter:er,generateMipmaps:e,type:yi,colorSpace:ya,depthBuffer:t})}function qr(s,e,t){return new Nn({name:s,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:fn,blending:js,depthTest:!1,depthWrite:!1})}function gp(s){return qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _p(s){return qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ov=256,xp=256,lv=512,Uh=class{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Lc(6/r),16),ov),o=Math.min(2*a,xp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=Cn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ns||e.mapping===As?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lc(i),xp),lv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cv(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ve={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Fi={basic:{uniforms:Sn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Sn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Sn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Sn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Sn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ye(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Sn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Sn([Ve.points,Ve.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Sn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Sn([Ve.common,Ve.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Sn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Sn([Ve.sprite,Ve.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Sn([Ve.common,Ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Sn([Ve.lights,Ve.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Fi.physical={uniforms:Sn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Dc={r:0,b:0,g:0},uv=new At,Bp=new ft;Bp.set(-1,0,0,0,1,0,0,0,1);function hv(s,e,t,n,i,r){let a=new Ye(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,g=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ns||_===As||_===Qa||_===eo)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=e.get(b)}return b}function p(E){let b=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let M=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==M){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new Uh(s)),_.renderTarget=g.fromTexture(b,M,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(E){let b=!1,_=x(E);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new un(new vs(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:nr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bp),c.material.toneMapped=Mt.getTransfer(_.colorSpace)!==wt,(u!==_||h!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new un(new dn(2,2),new Nn({name:"BackgroundMaterial",uniforms:nr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(Dc,Eh(s)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:m,addToRenderList:v,dispose:y}}function dv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(I,D,P,B,W){let k=!1,V=h(I,B,P,D);r!==V&&(r=V,c(r.object)),k=f(I,B,P,W),k&&g(I,B,P,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(I,D,P,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function h(I,D,P,B){let W=B.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let V=I.isInstancedMesh===!0?I.id:0,j=k[V];j===void 0&&(j={},k[V]=j);let H=j[P.id];H===void 0&&(H={},j[P.id]=H);let Y=H[W];return Y===void 0&&(Y=d(l()),H[W]=Y),Y}function d(I){let D=[],P=[],B=[];for(let W=0;W<t;W++)D[W]=0,P[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,D,P,B){let W=r.attributes,k=D.attributes,V=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let _e=W[H],xe=k[H];if(xe===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(xe=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(xe=I.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(I,D,P,B){let W={},k=D.attributes,V=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let _e=k[H];_e===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor));let xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),W[H]=xe,V++}r.attributes=W,r.attributesNum=V,r.index=B}function x(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function p(I){m(I,0)}function m(I,D){let P=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;P[I]=1,B[I]===0&&(s.enableVertexAttribArray(I),B[I]=1),W[I]!==D&&(s.vertexAttribDivisor(I,D),W[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,B=D.length;P<B;P++)D[P]!==I[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function S(I,D,P,B,W,k,V){V===!0?s.vertexAttribIPointer(I,D,P,W,k):s.vertexAttribPointer(I,D,P,B,W,k)}function y(I,D,P,B){x();let W=B.attributes,k=P.getAttributes(),V=D.defaultAttributeValues;for(let j in k){let H=k[j];if(H.location>=0){let Y=W[j];if(Y===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let _e=Y.normalized,xe=Y.itemSize,We=e.get(Y);if(We===void 0)continue;let $=We.buffer,ve=We.type,He=We.bytesPerElement,qe=ve===s.INT||ve===s.UNSIGNED_INT||Y.gpuType===Yl;if(Y.isInterleavedBufferAttribute){let Ae=Y.data,Xe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ht=Y.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ke=0;Ke<H.locationSize;Ke++)m(H.location+Ke,Ae.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ke=0;Ke<H.locationSize;Ke++)p(H.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ke=0;Ke<H.locationSize;Ke++)S(H.location+Ke,xe/H.locationSize,ve,_e,Xe*He,(ht+xe/H.locationSize*Ke)*He,qe)}else{if(Y.isInstancedBufferAttribute){for(let Ae=0;Ae<H.locationSize;Ae++)m(H.location+Ae,Y.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ae=0;Ae<H.locationSize;Ae++)S(H.location+Ae,xe/H.locationSize,ve,_e,xe*He,xe/H.locationSize*Ae*He,qe)}}else if(V!==void 0){let _e=V[j];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(H.location,_e);break;case 3:s.vertexAttrib3fv(H.location,_e);break;case 4:s.vertexAttrib4fv(H.location,_e);break;default:s.vertexAttrib1fv(H.location,_e)}}}}v()}function E(){A();for(let I in n){let D=n[I];for(let P in D){let B=D[P];for(let W in B){let k=B[W];for(let V in k)u(k[V].object),delete k[V];delete B[W]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let P in D){let B=D[P];for(let W in B){let k=B[W];for(let V in k)u(k[V].object),delete k[V];delete B[W]}}delete n[I.id]}function _(I){for(let D in n){let P=n[D];for(let B in P){let W=P[B];if(W[I.id]===void 0)continue;let k=W[I.id];for(let V in k)u(k[V].object),delete k[V];delete W[I.id]}}}function M(I){for(let D in n){let P=n[D],B=I.isInstancedMesh===!0?I.id:0,W=P[B];if(W!==void 0){for(let k in W){let V=W[k];for(let j in V)u(V[j].object),delete V[j];delete W[k]}delete P[B],Object.keys(P).length===0&&delete n[D]}}}function A(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function fv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Mi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Yn&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function mv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new _i,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=u(g,d,S,f);for(let E=0;E!==S;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var vp=256,gv=3,_v=20,zp=256,kp=16,xv=3,vv=new z,yv=new Ye,Oc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=vv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yv));let p=new kr(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vp,Lc(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===As?this._setSize(e.image.length===0?vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-gv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=Sv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Mv(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sv(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bv(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_v}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ev(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Qa||f===eo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new co(g.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Qa||f===eo,x=f===ns||f===As;if(g||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Oc(s)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Oc(s)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Qa?d.mapping=ns:f===eo&&(d.mapping=As),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Tv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ri("WebGLRenderer: "+n+" extension not supported."),i}}}function wv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function h(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,S=p.count>=65535?Aa:wa,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let _=x.array;m=x.version;for(let M=0,A=0;M<v;M+=3){let R=_[M+0],I=_[M+1],D=_[M+2];E[A++]=R,E[A++]=I,E[A++]=I,E[A++]=D,E[A++]=D,E[A++]=R}}else{m=p.version;for(let _=0,M=0;_<v;_+=3){let A=_+0,R=_+1,I=_+2;E[M++]=A,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=A}}y.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Av(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cv(s,e,t){let n=new WeakMap,i=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*h),_=new ba(b,y,E,h);_.type=Yn,_.needsUpdate=!0;let M=S*4;for(let R=0;R<h;R++){let I=p[R],D=m[R],P=v[R],B=y*E*4*R;for(let W=0;W<I.count;W++){let k=W*M;f===!0&&(i.fromBufferAttribute(I,W),b[B+k+0]=i.x,b[B+k+1]=i.y,b[B+k+2]=i.z,b[B+k+3]=0),g===!0&&(i.fromBufferAttribute(D,W),b[B+k+4]=i.x,b[B+k+5]=i.y,b[B+k+6]=i.z,b[B+k+7]=0),x===!0&&(i.fromBufferAttribute(P,W),b[B+k+8]=i.x,b[B+k+9]=i.y,b[B+k+10]=i.z,b[B+k+11]=P.itemSize===4?i.w:1)}}d={count:h,texture:_,size:new Be(y,E)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Pv(s,e,t,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Iv={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function Lv(s,e,t,n,i,r){let a=new Vn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Bt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let h=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new un(u,h),f=new Za(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,S=[],y=!1,E=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let M=0;M<S.length;M++){let A=S[M];A.setSize&&A.setSize(b,_)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,M=a.height;S.length>0&&o===null&&(o=new Vn(_,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(_,M,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&S.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new ts(_,M),r===!0&&(c.format=Ni,c.type=tr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<S.length;R++){let I=S[R];I.setSize&&I.setSize(_,M),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Di&&S.length===0)return!1;if(v=_,_!==null){let M=_.width,A=_.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,p=!0;let _=performance.now(),M=(_-E)/1e3;E=_;let A=a,R=o;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(b,R,A,M),D.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,h.defines={},Mt.getTransfer(g)===wt&&(h.defines.SRGB_TRANSFER="");let I=Iv[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Gp=new Pn,Hp=new ts(1,1),Vp=new La(1),Wp=new ba,Xp=new bl,qp=new Ia,yp=[],Mp=[],Sp=new Float32Array(16),bp=new Float32Array(9),Ep=new Float32Array(4);function $r(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=yp[i];if(r===void 0&&(r=new Float32Array(i),yp[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zc(s,e){let t=Mp[e];t===void 0&&(t=new Int32Array(e),Mp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function Ov(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ep.set(n),s.uniformMatrix2fv(this.addr,!1,Ep),sn(t,n)}}function Bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;bp.set(n),s.uniformMatrix3fv(this.addr,!1,bp),sn(t,n)}}function zv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Sp.set(n),s.uniformMatrix4fv(this.addr,!1,Sp),sn(t,n)}}function kv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function Wv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function $v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function kc(s){return s.version===0&&(s.compareFunction=vh,s.needsUpdate=!0),s}function Yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=kc(Hp):r=Gp,t.setTexture2D(e||r,i)}function Zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xp,i)}function Jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kc(Vp):r=qp,t.setTextureCube(e||r,i)}function Kv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Wp,i)}function jv(s){switch(s){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Gv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}function Qv(s,e){s.uniform1fv(this.addr,e)}function ey(s,e){let t=$r(e,this.size,2);s.uniform2fv(this.addr,t)}function ty(s,e){let t=$r(e,this.size,3);s.uniform3fv(this.addr,t)}function ny(s,e){let t=$r(e,this.size,4);s.uniform4fv(this.addr,t)}function iy(s,e){let t=$r(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sy(s,e){let t=$r(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ry(s,e){let t=$r(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ay(s,e){s.uniform1iv(this.addr,e)}function oy(s,e){s.uniform2iv(this.addr,e)}function ly(s,e){s.uniform3iv(this.addr,e)}function cy(s,e){s.uniform4iv(this.addr,e)}function uy(s,e){s.uniform1uiv(this.addr,e)}function hy(s,e){s.uniform2uiv(this.addr,e)}function dy(s,e){s.uniform3uiv(this.addr,e)}function fy(s,e){s.uniform4uiv(this.addr,e)}function py(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=kc(Hp):a=Gp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function my(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Xp,r[a])}function gy(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kc(Vp):a=qp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function _y(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Wp,r[a])}function xy(s){switch(s){case 5126:return Qv;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return uy;case 36294:return hy;case 36295:return dy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return _y}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Tp(s,e){s.seq.push(e),s.map[e.id]=e}function vy(s,e,t){let n=s.name,i=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Tp(t,c===void 0?new Fh(o,s,e):new Oh(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Bh(o),Tp(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vy(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function wp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var yy=37297,My=0;function Sy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ap=new ft;function by(s){Mt._getMatrix(Ap,Mt.workingColorSpace,s);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Ma:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rp(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sy(s.getShaderSource(e),o)}else return r}function Ey(s,e){let t=by(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ty={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ja]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function wy(s,e){let t=Ty[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new z;function Ay(){Mt.getLuminanceCoefficients(Nc);let s=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Cy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function lo(s){return s!==""}function Cp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(Iy,Ly)}function Ly(s,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(s){return s.replace(Dy,Ny)}function Ny(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Uy={[Ka]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Fy(s){return Uy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[As]:"ENVMAP_MODE_REFRACTION"};function By(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[nh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function ky(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zy[s.combine]||"ENVMAP_BLENDING_NONE"}function Gy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=By(t),h=ky(t),d=Ry(t),f=Cy(r),g=i.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(lo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(x=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?vt.tonemapping_pars_fragment:"",t.toneMapping!==Di?wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),a=zh(a),a=Cp(a,t),a=Pp(a,t),o=zh(o),o=Cp(o,t),o=Pp(o,t),a=Ip(a),o=Ip(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,S=m+p+o,y=wp(i,i.VERTEX_SHADER,v),E=wp(i,i.FRAGMENT_SHADER,S);i.attachShader(g,y),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(E)||"",B=I.trim(),W=D.trim(),k=P.trim(),V=!0,j=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,y,E);else{let H=Rp(i,y,"vertex"),Y=Rp(i,E,"fragment");ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+H+`
`+Y)}else B!==""?ut("WebGLProgram: Program Info Log:",B):(W===""||k==="")&&(j=!1);j&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:W,prefix:x},fragmentShader:{log:k,prefix:p}})}i.deleteShader(y),i.deleteShader(E),_=new Xr(i,g),M=Py(i,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(g,yy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Hy=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Hy++,this.code=e,this.usedTimes=0}};function Vy(s){return s===Rs||s===ro||s===ao}function Wy(s,e,t,n,i,r){let a=new Nr,o=new kh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,A,R,I,D){let P=R.fog,B=I.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||W,k),j=d[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&ut("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_e=Y!==void 0?Y.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let We,$,ve,He;if(j){let Fe=Fi[j];We=Fe.vertexShader,$=Fe.fragmentShader}else{We=_.vertexShader,$=_.fragmentShader;let Fe=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,Fe,ct),ve=Fe.id,He=ct.id}let qe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Xe=I.isInstancedMesh===!0,ht=I.isBatchedMesh===!0,Ke=!!_.map,rt=!!_.matcap,it=!!V,de=it&&V.isPMREMTexture===!0,Re=!!_.aoMap,pe=!!_.lightMap,Ne=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,Ze=!!_.displacementMap,ze=!!_.emissiveMap,st=!!_.metalnessMap,pt=!!_.roughnessMap,mt=_.anisotropy>0,O=_.clearcoat>0,F=_.diffuseRoughness>0,oe=_.dispersion>0,ce=_.retroreflectivity>0,ee=_.iridescence>0,be=_.sheen>0,ue=_.transmission>0,Pe=mt&&!!_.anisotropyMap,C=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,q=O&&!!_.clearcoatRoughnessMap,he=F&&!!_.diffuseRoughnessMap,ie=ee&&!!_.iridescenceMap,Ee=ee&&!!_.iridescenceThicknessMap,Ue=be&&!!_.sheenColorMap,se=be&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Te=!!_.specularColorMap,Ge=!!_.specularIntensityMap,N=ue&&!!_.transmissionMap,te=ue&&!!_.thicknessMap,me=!!_.gradientMap,Me=!!_.alphaMap,Oe=_.alphaTest>0,Ie=!!_.alphaHash,nt=!!_.extensions,ge=Di;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ge=s.toneMapping);let at=de?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$e={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:$,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:He,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ht,batchingColor:ht&&I._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&I.instanceColor!==null,instancingMorph:Xe&&I.morphTexture!==null,outputColorSpace:qe===null?s.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ke,matcap:rt,envMap:it,envMapMode:it&&V.mapping,envMapPMREM:de,envMapMaxLod:de?at.length-1:null,envMapSize:de?at[0].width:null,aoMap:Re,lightMap:pe,bumpMap:Ne,normalMap:Ce,displacementMap:Ze,emissiveMap:ze,normalMapObjectSpace:Ce&&_.normalMapType===Jf,normalMapTangentSpace:Ce&&_.normalMapType===Ic,packedNormalMap:Ce&&_.normalMapType===Ic&&Vy(_.normalMap.format),metalnessMap:st,roughnessMap:pt,anisotropy:mt,anisotropyMap:Pe,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:F,diffuseRoughnessMap:he,dispersion:oe,retroreflection:ce,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:Ee,sheen:be,sheenColorMap:Ue,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Te,specularIntensityMap:Ge,transmission:ue,transmissionMap:N,thicknessMap:te,gradientMap:me,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Oe,alphaHash:Ie,combine:_.combine,mapUv:Ke&&f(_.map.channel),aoMapUv:Re&&f(_.aoMap.channel),lightMapUv:pe&&f(_.lightMap.channel),bumpMapUv:Ne&&f(_.bumpMap.channel),normalMapUv:Ce&&f(_.normalMap.channel),displacementMapUv:Ze&&f(_.displacementMap.channel),emissiveMapUv:ze&&f(_.emissiveMap.channel),metalnessMapUv:st&&f(_.metalnessMap.channel),roughnessMapUv:pt&&f(_.roughnessMap.channel),anisotropyMapUv:Pe&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Te&&f(_.specularColorMap.channel),specularIntensityMapUv:Ge&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ce||mt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Ke||Me),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ke&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pn,flipSided:_.side===fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=d[_.type],A;if(M){let R=Fi[M];A=fp.clone(R.uniforms)}else A=_.uniforms;return A}function S(_,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new Gy(s,M,_,i),c.push(A),u.set(M,A)),A}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function Xy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function qy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Dp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Np(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(d,f,g,x,p,m);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):t.push(S)}function c(d,f,g,x,p,m){let v=o(d,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||qy),n.length>1&&n.sort(f||Dp),i.length>1&&i.sort(f||Dp)}function h(){for(let d=e,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function $y(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Np,s.set(n,[a])):i>=r.length?(a=new Np,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Yy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ye};break;case"SpotLight":t={position:new z,direction:new z,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Zy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Jy=0;function Ky(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jy(s){let e=new Yy,t=Zy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,r=new At,a=new At;function o(c){let u=0,h=0,d=0,f=0,g=0,x=0,p=0,m=0,v=0,S=0,y=0,E=0,b=0,_=0,M=0,A=0;c.sort(Ky);for(let I=0,D=c.length;I<D;I++){let P=c[I],B=P.color,W=P.intensity,k=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Rs?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*W,h+=B.g*W,d+=B.b*W;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Y=t.get(P);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=V;let _e=H.getViewportCount();for(let xe=0;xe<_e;xe++)n.sunShadowMatrix[x+xe]=H.getMatrix(xe),n.sunShadowCascade[x+xe]=H._cascadeData[xe];x+=_e,g++}n.sun[f]=j,f++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Y=t.get(P);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=j,p++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(B).multiplyScalar(W),j.distance=k,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[v]=j;let H=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,H.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=H.matrix,P.castShadow){let Y=t.get(P);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=V,_++}v++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(B).multiplyScalar(W),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=j,S++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let H=P.shadow,Y=t.get(P);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=j,m++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(W),j.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[y]=j,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=M,n.version=Jy++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),d++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Up(s){let e=new jy(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qy(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Up(s),e.set(i,[o])):r>=a.length?(o=new Up(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],iM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Fp=new At,oo=new z,Nh=new z;function sM(s,e,t){let n=new _s,i=new Be,r=new Be,a=new Nt,o=new Ll,l=new Dl,c={},u=t.maxTextureSize,h={[ws]:fn,[fn]:ws,[pn]:pn},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new un(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let m=this.type;this.render=function(b,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===ql&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ka);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=b.length;B<W;B++){let k=b[B],V=k.shadow;if(V===void 0){ut("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let j=V.getFrameExtents();i.multiply(j),r.copy(V.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/j.x),i.x=r.x*j.x,V.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/j.y),i.y=r.y*j.y,V.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Gr){if(k.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vn(i.x,i.y,{format:Rs,type:yi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new ts(i.x,i.y,Yn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Ci,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt}else k.isPointLight?(V.map=new co(i.x),V.map.depthTexture=new La(i.x,vi)):(V.map=new Vn(i.x,i.y),V.map.depthTexture=new ts(i.x,i.y,vi)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Ci,this.type===Ka?(V.map.depthTexture.compareFunction=H?xh:_h,V.map.depthTexture.minFilter=Cn,V.map.depthTexture.magFilter=Cn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Gt,V.map.depthTexture.magFilter=Gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let Y=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,M);let _e=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let xe=0;xe<Y;xe++){let We=V.getCamera(xe);if(k.isPointLight){let $=V.camera,ve=V.matrix,He=k.distance||$.far;He!==$.far&&($.far=He,$.updateProjectionMatrix()),oo.setFromMatrixPosition(k.matrixWorld),$.position.copy(oo),Nh.copy($.position),Nh.add(nM[xe]),$.up.copy(iM[xe]),$.lookAt(Nh),$.updateMatrixWorld(),ve.makeTranslation(-oo.x,-oo.y,-oo.z),Fp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Fp,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,xe),s.clear();else{xe===0&&(s.setRenderTarget(V.map),s.clear());let $=V.getViewport(xe);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}n=V.getFrustum(xe),y(_,M,We,k,_e,this.type)}V.isPointLightShadow!==!0&&this.type===Gr&&v(V,M),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(A,R,I)};function v(b,_){let M=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Vn(i.x,i.y,{format:Rs,type:yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,M,f,x,null)}function S(b,_,M,A){let R=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,P=_.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let W=B[P];W===void 0&&(W=R.clone(),B[P]=W,_.addEventListener("dispose",E)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,A===Gr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=M}return R}function y(b,_,M,A,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let B=e.update(b),W=b.material;if(Array.isArray(W)){let k=B.groups;for(let V=0,j=k.length;V<j;V++){let H=k[V],Y=W[H.materialIndex];if(Y&&Y.visible){let _e=S(b,Y,A,I);b.onBeforeShadow(s,b,_,M,B,_e,H),s.renderBufferDirect(M,null,B,_e,b,H),b.onAfterShadow(s,b,_,M,B,_e,H)}}}else if(W.visible){let k=S(b,W,A,I);b.onBeforeShadow(s,b,_,M,B,k,null),s.renderBufferDirect(M,null,B,k,b,null),b.onAfterShadow(s,b,_,M,B,k,null)}}let P=b.children;for(let B=0,W=P.length;B<W;B++)y(P[B],_,M,A,R,I)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let A=c[M],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function rM(s,e){function t(){let N=!1,te=new Nt,me=null,Me=new Nt(0,0,0,0);return{setMask:function(Oe){me!==Oe&&!N&&(s.colorMask(Oe,Oe,Oe,Oe),me=Oe)},setLocked:function(Oe){N=Oe},setClear:function(Oe,Ie,nt,ge,at){at===!0&&(Oe*=ge,Ie*=ge,nt*=ge),te.set(Oe,Ie,nt,ge),Me.equals(te)===!1&&(s.clearColor(Oe,Ie,nt,ge),Me.copy(te))},reset:function(){N=!1,me=null,Me.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,me=null,Me=null,Oe=null;return{setReversed:function(Ie){if(te!==Ie){let nt=e.get("EXT_clip_control");Ie?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),te=Ie;let ge=Oe;Oe=null,this.setClear(ge)}},getReversed:function(){return te},setTest:function(Ie){Ie?Ae(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(Ie){me!==Ie&&!N&&(s.depthMask(Ie),me=Ie)},setFunc:function(Ie){if(te&&(Ie=op[Ie]),Me!==Ie){switch(Ie){case ul:s.depthFunc(s.NEVER);break;case hl:s.depthFunc(s.ALWAYS);break;case dl:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case fl:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ie}},setLocked:function(Ie){N=Ie},setClear:function(Ie){Oe!==Ie&&(Oe=Ie,te&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){N=!1,me=null,Me=null,Oe=null,te=!1}}}function i(){let N=!1,te=null,me=null,Me=null,Oe=null,Ie=null,nt=null,ge=null,at=null;return{setTest:function($e){N||($e?Ae(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function($e){te!==$e&&!N&&(s.stencilMask($e),te=$e)},setFunc:function($e,Fe,ct){(me!==$e||Me!==Fe||Oe!==ct)&&(s.stencilFunc($e,Fe,ct),me=$e,Me=Fe,Oe=ct)},setOp:function($e,Fe,ct){(Ie!==$e||nt!==Fe||ge!==ct)&&(s.stencilOp($e,Fe,ct),Ie=$e,nt=Fe,ge=ct)},setLocked:function($e){N=$e},setClear:function($e){at!==$e&&(s.clearStencil($e),at=$e)},reset:function(){N=!1,te=null,me=null,Me=null,Oe=null,Ie=null,nt=null,ge=null,at=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,y=null,E=null,b=null,_=null,M=new Ye(0,0,0),A=0,R=!1,I=null,D=null,P=null,B=null,W=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let Y=null,_e={},xe=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),$=new Nt().fromArray(xe),ve=new Nt().fromArray(We);function He(N,te,me,Me){let Oe=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(N,Ie),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<me;nt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(te+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return Ie}let qe={};qe[s.TEXTURE_2D]=He(s.TEXTURE_2D,s.TEXTURE_2D,1),qe[s.TEXTURE_CUBE_MAP]=He(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[s.TEXTURE_2D_ARRAY]=He(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),qe[s.TEXTURE_3D]=He(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(s.DEPTH_TEST),a.setFunc(Pr),Ce(!1),Ze(Ku),Ae(s.CULL_FACE),pe(js);function Ae(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Xe(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function ht(N,te){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===te&&d[s.READ_FRAMEBUFFER]===te?!1:(s.bindFramebuffer(s.FRAMEBUFFER,te),d[s.DRAW_FRAMEBUFFER]=te,d[s.READ_FRAMEBUFFER]=te,!0):d[N]===te?!1:(s.bindFramebuffer(N,te),d[N]=te,!0)}function Ke(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function rt(N,te){let me=g,Me=!1;if(N){me=f.get(te),me===void 0&&(me=[],f.set(te,me));let Oe=N.textures;if(me.length!==Oe.length||me[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,nt=Oe.length;Ie<nt;Ie++)me[Ie]=s.COLOR_ATTACHMENT0+Ie;me.length=Oe.length,Me=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Me=!0);Me&&s.drawBuffers(me)}function it(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let de={[Qs]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[Pf]:s.FUNC_REVERSE_SUBTRACT};de[If]=s.MIN,de[Lf]=s.MAX;let Re={[Df]:s.ZERO,[Nf]:s.ONE,[Uf]:s.SRC_COLOR,[eh]:s.SRC_ALPHA,[Gf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Of]:s.DST_ALPHA,[Ff]:s.ONE_MINUS_SRC_COLOR,[th]:s.ONE_MINUS_SRC_ALPHA,[kf]:s.ONE_MINUS_DST_COLOR,[Bf]:s.ONE_MINUS_DST_ALPHA,[Hf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[Xf]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(N,te,me,Me,Oe,Ie,nt,ge,at,$e){if(N===js){p===!0&&(Xe(s.BLEND),p=!1);return}if(p===!1&&(Ae(s.BLEND),p=!0),N!==Rf){if(N!==m||$e!==R){if((v!==Qs||E!==Qs)&&(s.blendEquation(s.FUNC_ADD),v=Qs,E=Qs),$e)switch(N){case Hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xi:s.blendFunc(s.ONE,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ot("WebGLState: Invalid blending: ",N);break}else switch(N){case Hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ju:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",N);break}S=null,y=null,b=null,_=null,M.set(0,0,0),A=0,m=N,R=$e}return}Oe=Oe||te,Ie=Ie||me,nt=nt||Me,(te!==v||Oe!==E)&&(s.blendEquationSeparate(de[te],de[Oe]),v=te,E=Oe),(me!==S||Me!==y||Ie!==b||nt!==_)&&(s.blendFuncSeparate(Re[me],Re[Me],Re[Ie],Re[nt]),S=me,y=Me,b=Ie,_=nt),(ge.equals(M)===!1||at!==A)&&(s.blendColor(ge.r,ge.g,ge.b,at),M.copy(ge),A=at),m=N,R=!1}function Ne(N,te){N.side===pn?Xe(s.CULL_FACE):Ae(s.CULL_FACE);let me=N.side===fn;te&&(me=!me),Ce(me),N.blending===Hr&&N.transparent===!1?pe(js):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Me=N.stencilWrite;o.setTest(Me),Me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ae(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Ze(N){N!==wf?(Ae(s.CULL_FACE),N!==D&&(N===Ku?s.cullFace(s.BACK):N===Af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),D=N}function ze(N){N!==P&&(V&&s.lineWidth(N),P=N)}function st(N,te,me){N?(Ae(s.POLYGON_OFFSET_FILL),(B!==te||W!==me)&&(B=te,W=me,a.getReversed()&&(te=-te,me=-me),s.polygonOffset(te,me))):Xe(s.POLYGON_OFFSET_FILL)}function pt(N){N?Ae(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function mt(N){N===void 0&&(N=s.TEXTURE0+k-1),Y!==N&&(s.activeTexture(N),Y=N)}function O(N,te,me){me===void 0&&(Y===null?me=s.TEXTURE0+k-1:me=Y);let Me=_e[me];Me===void 0&&(Me={type:void 0,texture:void 0},_e[me]=Me),(Me.type!==N||Me.texture!==te)&&(Y!==me&&(s.activeTexture(me),Y=me),s.bindTexture(N,te||qe[N]),Me.type=N,Me.texture=te)}function F(){let N=_e[Y];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function ce(){try{s.compressedTexImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ee(){try{s.texSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function be(){try{s.texSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ue(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function Pe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function C(){try{s.texStorage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function q(){try{s.texImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function he(){try{s.texImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ie(N){return h[N]!==void 0?h[N]:s.getParameter(N)}function Ee(N,te){h[N]!==te&&(s.pixelStorei(N,te),h[N]=te)}function Ue(N){$.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function se(N){ve.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function ae(N,te){let me=c.get(te);me===void 0&&(me=new WeakMap,c.set(te,me));let Me=me.get(N);Me===void 0&&(Me=s.getUniformBlockIndex(te,N.name),s.uniformBlockBinding(te,Me,Me),me.set(N,Me))}function Te(N,te,me){let Oe=c.get(te).get(N);l[Oe]!==me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Oe,me),l[Oe]=me)}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,_e={},d={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,y=null,E=null,b=null,_=null,M=new Ye(0,0,0),A=0,R=!1,I=null,D=null,P=null,B=null,W=null,$.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Xe,bindFramebuffer:ht,getBoundFramebuffer:Ke,drawBuffers:rt,useProgram:it,setBlending:pe,setMaterial:Ne,setFlipSided:Ce,setCullFace:Ze,setLineWidth:ze,setPolygonOffset:st,setScissorTest:pt,activeTexture:mt,bindTexture:O,unbindTexture:F,compressedTexImage2D:oe,compressedTexImage3D:ce,texImage2D:q,texImage3D:he,pixelStorei:Ee,getParameter:ie,updateUBOMapping:ae,uniformBlockBinding:Te,texStorage2D:C,texStorage3D:T,texSubImage2D:ee,texSubImage3D:be,compressedTexSubImage2D:ue,compressedTexSubImage3D:Pe,scissor:Ue,viewport:se,reset:Ge}}function aM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return p?new OffscreenCanvas(C,T):Sa("canvas")}function v(C,T,q){let he=1,ie=Pe(C);if((ie.width>q||ie.height>q)&&(he=q/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ee=Math.floor(he*ie.width),Ue=Math.floor(he*ie.height);d===void 0&&(d=m(Ee,Ue));let se=T?m(Ee,Ue):d;return se.width=Ee,se.height=Ue,se.getContext("2d").drawImage(C,0,0,Ee,Ue),ut("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Ee+"x"+Ue+")."),se}else return"data"in C&&ut("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function S(C){return C.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,T,q,he,ie,Ee=!1){if(C!==null){if(s[C]!==void 0)return s[C];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ue;he&&(Ue=e.get("EXT_texture_norm16"),Ue||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===s.RED&&(q===s.FLOAT&&(se=s.R32F),q===s.HALF_FLOAT&&(se=s.R16F),q===s.UNSIGNED_BYTE&&(se=s.R8),q===s.UNSIGNED_SHORT&&Ue&&(se=Ue.R16_EXT),q===s.SHORT&&Ue&&(se=Ue.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(se=s.R8UI),q===s.UNSIGNED_SHORT&&(se=s.R16UI),q===s.UNSIGNED_INT&&(se=s.R32UI),q===s.BYTE&&(se=s.R8I),q===s.SHORT&&(se=s.R16I),q===s.INT&&(se=s.R32I)),T===s.RG&&(q===s.FLOAT&&(se=s.RG32F),q===s.HALF_FLOAT&&(se=s.RG16F),q===s.UNSIGNED_BYTE&&(se=s.RG8),q===s.UNSIGNED_SHORT&&Ue&&(se=Ue.RG16_EXT),q===s.SHORT&&Ue&&(se=Ue.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(se=s.RG8UI),q===s.UNSIGNED_SHORT&&(se=s.RG16UI),q===s.UNSIGNED_INT&&(se=s.RG32UI),q===s.BYTE&&(se=s.RG8I),q===s.SHORT&&(se=s.RG16I),q===s.INT&&(se=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(se=s.RGB8UI),q===s.UNSIGNED_SHORT&&(se=s.RGB16UI),q===s.UNSIGNED_INT&&(se=s.RGB32UI),q===s.BYTE&&(se=s.RGB8I),q===s.SHORT&&(se=s.RGB16I),q===s.INT&&(se=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),q===s.UNSIGNED_INT&&(se=s.RGBA32UI),q===s.BYTE&&(se=s.RGBA8I),q===s.SHORT&&(se=s.RGBA16I),q===s.INT&&(se=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&Ue&&(se=Ue.RGB16_EXT),q===s.SHORT&&Ue&&(se=Ue.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),T===s.RGBA){let ae=Ee?Ma:Mt.getTransfer(ie);q===s.FLOAT&&(se=s.RGBA32F),q===s.HALF_FLOAT&&(se=s.RGBA16F),q===s.UNSIGNED_BYTE&&(se=ae===wt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&Ue&&(se=Ue.RGBA16_EXT),q===s.SHORT&&Ue&&(se=Ue.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(C,T){let q;return C?T===null||T===vi||T===tr?q=s.DEPTH24_STENCIL8:T===Yn?q=s.DEPTH32F_STENCIL8:T===Vr&&(q=s.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===tr?q=s.DEPTH_COMPONENT24:T===Yn?q=s.DEPTH_COMPONENT32F:T===Vr&&(q=s.DEPTH_COMPONENT16),q}function M(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function A(C){let T=new WeakRef(C);n.get(C).__ref=T,g.add(T),x.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function I(C){P(C.target)}function D(C){B(C.target)}function P(C){C.removeEventListener("dispose",I),R(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function B(C){C.removeEventListener("dispose",D),R(C),j(C)}function W(){for(let C of g){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):P(T))}g.clear(),h.clear()}function k(C){let T=n.get(C);if(T.__webglInit===void 0)return;let q=C.source,he=f.get(q);if(he){let ie=he[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(C),Object.keys(he).length===0&&f.delete(q)}n.remove(C)}function V(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let q=C.source,he=f.get(q);delete he[T.__cacheKey],a.memory.textures--}function j(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&P(q),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let Ee=0;Ee<T.__webglFramebuffer[ie].length;Ee++)s.deleteFramebuffer(T.__webglFramebuffer[ie][Ee]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=C.textures;for(let ie=0,Ee=he.length;ie<Ee;ie++){let Ue=n.get(he[ie]);Ue.__webglTexture&&(s.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(he[ie])}n.remove(C)}let H=0;function Y(){H=0}function _e(){return H}function xe(C){H=C}function We(){let C=H;return C>=i.maxTextures&&ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){let q=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let he=C.image;if(he===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(q,C,T);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function He(C,T){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pe(q,C,T);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function qe(C,T){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){pe(q,C,T);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function Ae(C,T){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Ne(q,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let Xe={[_l]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[xl]:s.MIRRORED_REPEAT},ht={[Gt]:s.NEAREST,[$l]:s.NEAREST_MIPMAP_NEAREST,[uh]:s.NEAREST_MIPMAP_LINEAR,[Cn]:s.LINEAR,[Yf]:s.LINEAR_MIPMAP_NEAREST,[er]:s.LINEAR_MIPMAP_LINEAR},Ke={[jf]:s.NEVER,[vh]:s.ALWAYS,[Qf]:s.LESS,[_h]:s.LEQUAL,[ep]:s.EQUAL,[xh]:s.GEQUAL,[tp]:s.GREATER,[np]:s.NOTEQUAL};function rt(C,T){let q=T.magFilter,he=T.minFilter;if(T.type===Yn&&T.format!==Ci&&T.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((q!==Gt||he!==Gt&&he!==$l)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Gt,he=he!==Gt&&he!==Cn&&T.mipmaps.length>0?$l:Gt),s.texParameteri(C,s.TEXTURE_WRAP_S,Xe[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Xe[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Xe[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ht[q]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ht[he]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Gt||T.minFilter!==uh&&T.minFilter!==er||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(C,T){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),A(T));let he=T.source,ie=f.get(he);ie===void 0&&(ie={},f.set(he,ie));let Ee=$(T);if(Ee!==C.__cacheKey){ie[Ee]===void 0&&(ie[Ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[Ee].usedTimes++;let Ue=ie[C.__cacheKey];Ue!==void 0&&(ie[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&V(T)),C.__cacheKey=Ee,C.__webglTexture=ie[Ee].texture}return q}function de(C,T,q){return Math.floor(Math.floor(C/q)/T)}function Re(C,T,q,he){let Ee=C.updateRanges;if(Ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,he,T.data);else{Ee.sort((Ge,N)=>Ge.start-N.start);let Ue=0;for(let Ge=1;Ge<Ee.length;Ge++){let N=Ee[Ue],te=Ee[Ge],me=N.start+N.count,Me=de(te.start,T.width,4),Oe=de(N.start,T.width,4);te.start<=me+1&&Me===Oe&&de(te.start+te.count-1,T.width,4)===Me?N.count=Math.max(N.count,te.start+te.count-N.start):(++Ue,Ee[Ue]=te)}Ee.length=Ue+1;let se=t.getParameter(s.UNPACK_ROW_LENGTH),ae=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ge=0,N=Ee.length;Ge<N;Ge++){let te=Ee[Ge],me=Math.floor(te.start/4),Me=Math.ceil(te.count/4),Oe=me%T.width,Ie=Math.floor(me/T.width),nt=Me,ge=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,Oe,Ie,nt,ge,q,he,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,se),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function pe(C,T,q){let he=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=s.TEXTURE_3D);let ie=it(C,T),Ee=T.source;t.bindTexture(he,C.__webglTexture,s.TEXTURE0+q);let Ue=n.get(Ee);if(Ee.version!==Ue.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ge=Mt.getPrimaries(Mt.workingColorSpace),at=T.colorSpace===is?null:Mt.getPrimaries(T.colorSpace),$e=T.colorSpace===is||ge===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=v(T.image,!1,i.maxTextureSize);ae=ue(T,ae);let Te=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),N=b(T.internalFormat,Te,Ge,T.normalized,T.colorSpace,T.isVideoTexture);rt(he,T);let te,me=T.mipmaps,Me=T.isVideoTexture!==!0,Oe=Ue.__version===void 0||ie===!0,Ie=Ee.dataReady,nt=M(T,ae);if(T.isDepthTexture)N=_(T.format===Ni,T.type),Oe&&(Me?t.texStorage2D(s.TEXTURE_2D,1,N,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,N,ae.width,ae.height,0,Te,Ge,null));else if(T.isDataTexture)if(me.length>0){Me&&Oe&&t.texStorage2D(s.TEXTURE_2D,nt,N,me[0].width,me[0].height);for(let ge=0,at=me.length;ge<at;ge++)te=me[ge],Me?Ie&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,te.width,te.height,Te,Ge,te.data):t.texImage2D(s.TEXTURE_2D,ge,N,te.width,te.height,0,Te,Ge,te.data);T.generateMipmaps=!1}else Me?(Oe&&t.texStorage2D(s.TEXTURE_2D,nt,N,ae.width,ae.height),Ie&&Re(T,ae,Te,Ge)):t.texImage2D(s.TEXTURE_2D,0,N,ae.width,ae.height,0,Te,Ge,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,N,me[0].width,me[0].height,ae.depth);for(let ge=0,at=me.length;ge<at;ge++)if(te=me[ge],T.format!==Mi)if(Te!==null)if(Me){if(Ie)if(T.layerUpdates.size>0){let $e=Ah(te.width,te.height,T.format,T.type);for(let Fe of T.layerUpdates){let ct=te.data.subarray(Fe*$e/te.data.BYTES_PER_ELEMENT,(Fe+1)*$e/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Fe,te.width,te.height,1,Te,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,ae.depth,Te,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,N,te.width,te.height,ae.depth,0,te.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,ae.depth,Te,Ge,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,N,te.width,te.height,ae.depth,0,Te,Ge,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Oe&&t.texStorage2D(s.TEXTURE_2D,nt,N,me[0].width,me[0].height);for(let ge=0,at=me.length;ge<at;ge++)te=me[ge],T.format!==Mi?Te!==null?Me?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,te.width,te.height,Te,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,N,te.width,te.height,0,te.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ie&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,te.width,te.height,Te,Ge,te.data):t.texImage2D(s.TEXTURE_2D,ge,N,te.width,te.height,0,Te,Ge,te.data)}else if(T.isDataArrayTexture)if(Me){if(Oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,N,ae.width,ae.height,ae.depth),Ie)if(T.layerUpdates.size>0){let ge=Ah(ae.width,ae.height,T.format,T.type);for(let at of T.layerUpdates){let $e=ae.data.subarray(at*ge/ae.data.BYTES_PER_ELEMENT,(at+1)*ge/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,ae.width,ae.height,1,Te,Ge,$e)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,Ge,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,N,ae.width,ae.height,ae.depth,0,Te,Ge,ae.data);else if(T.isData3DTexture)Me?(Oe&&t.texStorage3D(s.TEXTURE_3D,nt,N,ae.width,ae.height,ae.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,Ge,ae.data)):t.texImage3D(s.TEXTURE_3D,0,N,ae.width,ae.height,ae.depth,0,Te,Ge,ae.data);else if(T.isFramebufferTexture){if(Oe)if(Me)t.texStorage2D(s.TEXTURE_2D,nt,N,ae.width,ae.height);else{let ge=ae.width,at=ae.height;for(let $e=0;$e<nt;$e++)t.texImage2D(s.TEXTURE_2D,$e,N,ge,at,0,Te,Ge,null),ge>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ge=s.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==ge){ge.appendChild(ae),h.add(T),ge.onpaint=ct=>{let Rt=ct.changedElements;for(let ln of h)Rt.includes(ln.image)&&(ln.needsUpdate=!0)},ge.requestPaint();return}let at;try{at=ge.getElementImageDefaultSize(ae)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ge.requestPaint();return}let $e=Math.ceil(at.width),Fe=Math.ceil(at.height);if($e===0||Fe===0)return;(Oe||C.__width!==$e||C.__height!==Fe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,$e,Fe,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=$e,C.__height=Fe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ae,{width:$e,height:Fe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(Me&&Oe){let ge=Pe(me[0]);t.texStorage2D(s.TEXTURE_2D,nt,N,ge.width,ge.height)}for(let ge=0,at=me.length;ge<at;ge++)te=me[ge],Me?Ie&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Te,Ge,te):t.texImage2D(s.TEXTURE_2D,ge,N,Te,Ge,te);T.generateMipmaps=!1}else if(Me){if(Oe){let ge=Pe(ae);t.texStorage2D(s.TEXTURE_2D,nt,N,ge.width,ge.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Ge,ae)}else t.texImage2D(s.TEXTURE_2D,0,N,Te,Ge,ae);S(T)&&T.mipmapsAutoUpdate===!0&&y(he),Ue.__version=Ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ne(C,T,q){if(T.image.length!==6)return;let he=it(C,T),ie=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+q);let Ee=n.get(ie);if(ie.version!==Ee.__version||he===!0){t.activeTexture(s.TEXTURE0+q);let Ue=Mt.getPrimaries(Mt.workingColorSpace),se=T.colorSpace===is?null:Mt.getPrimaries(T.colorSpace),ae=T.colorSpace===is||Ue===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Fe=0;Fe<6;Fe++)!Te&&!Ge?N[Fe]=v(T.image[Fe],!0,i.maxCubemapSize):N[Fe]=Ge?T.image[Fe].image:T.image[Fe],N[Fe]=ue(T,N[Fe]);let te=N[0],me=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),Oe=b(T.internalFormat,me,Me,T.normalized,T.colorSpace),Ie=T.isVideoTexture!==!0,nt=Ee.__version===void 0||he===!0,ge=ie.dataReady,at=M(T,te);rt(s.TEXTURE_CUBE_MAP,T);let $e;if(T.isDepthTexture){if(Oe=_(T.format===Ni,T.type),nt)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Oe,te.width,te.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Oe,te.width,te.height,0,me,Me,null)}else if(Te){Ie&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Oe,te.width,te.height);for(let Fe=0;Fe<6;Fe++){$e=N[Fe].mipmaps;for(let ct=0;ct<$e.length;ct++){let Rt=$e[ct];T.format!==Mi?me!==null?Ie?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,0,0,Rt.width,Rt.height,me,Rt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,Oe,Rt.width,Rt.height,0,Rt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,0,0,Rt.width,Rt.height,me,Me,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct,Oe,Rt.width,Rt.height,0,me,Me,Rt.data)}}}else{if($e=T.mipmaps,Ie&&nt){$e.length>0&&at++;let Fe=Pe(N[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,at,Oe,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(Ge){Ie?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,N[Fe].width,N[Fe].height,me,Me,N[Fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Oe,N[Fe].width,N[Fe].height,0,me,Me,N[Fe].data);for(let ct=0;ct<$e.length;ct++){let ln=$e[ct].image[Fe].image;Ie?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,0,0,ln.width,ln.height,me,Me,ln.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,Oe,ln.width,ln.height,0,me,Me,ln.data)}}else{Ie?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,me,Me,N[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Oe,me,Me,N[Fe]);for(let ct=0;ct<$e.length;ct++){let Rt=$e[ct];Ie?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,0,0,me,Me,Rt.image[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ct+1,Oe,me,Me,Rt.image[Fe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),Ee.__version=ie.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ce(C,T,q,he,ie,Ee){let Ue=r.convert(q.format,q.colorSpace),se=r.convert(q.type),ae=b(q.internalFormat,Ue,se,q.normalized,q.colorSpace),Te=n.get(T),Ge=n.get(q);if(Ge.__renderTarget=T,!Te.__hasExternalTextures){let N=Math.max(1,T.width>>Ee),te=Math.max(1,T.height>>Ee);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,Ee,ae,N,te,T.depth,0,Ue,se,null):t.texImage2D(ie,Ee,ae,N,te,0,Ue,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ee(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,ie,Ge.__webglTexture,0,ce(T)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,ie,Ge.__webglTexture,Ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(C,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let he=T.depthTexture,ie=he&&he.isDepthTexture?he.type:null,Ee=_(T.stencilBuffer,ie),Ue=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ee(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(T),Ee,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(T),Ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,C)}else{let he=T.textures;for(let ie=0;ie<he.length;ie++){let Ee=he[ie],Ue=r.convert(Ee.format,Ee.colorSpace),se=r.convert(Ee.type),ae=b(Ee.internalFormat,Ue,se,Ee.normalized,Ee.colorSpace);ee(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(T),ae,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(T),ae,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ae,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(C,T,q){let he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(T.depthTexture);ie.__renderTarget=T;let Ee=he?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||Ee.width!==T.width||Ee.height!==T.height)&&(Ee.width=T.width,Ee.height=T.height,T.depthTexture.needsUpdate=!0),he?Ae(T.depthTexture,0):ve(T.depthTexture,0);let Ue=ie.__webglTexture,se=ce(T),ae=he?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Te=T.depthTexture.format===Ni?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ci)ee(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,ae,Ue,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Te,ae,Ue,0);else if(T.depthTexture.format===Ni)ee(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,ae,Ue,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Te,ae,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(C){let T=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=he}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)ze(T.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],C,0):ze(T.__webglFramebuffer,C,0);else if(q){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=s.createRenderbuffer(),Ze(T.__webglDepthbuffer[he],C,!1);else{let ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Ee)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ze(T.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(C,T,q){let he=n.get(C);T!==void 0&&Ce(he.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&st(C)}function mt(C){let T=C.texture,q=n.get(C),he=n.get(T);C.addEventListener("dispose",D),A(C);let ie=C.textures,Ee=C.isWebGLCubeRenderTarget===!0,Ue=ie.length>1;if(Ue||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=T.version,a.memory.textures++),Ee){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let ae=0;ae<T.mipmaps.length;ae++)q.__webglFramebuffer[se][ae]=s.createFramebuffer()}else q.__webglFramebuffer[se]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)q.__webglFramebuffer[se]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let se=0,ae=ie.length;se<ae;se++){let Te=n.get(ie[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ee(C)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<ie.length;se++){let ae=ie[se];q.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Te=r.convert(ae.format,ae.colorSpace),Ge=r.convert(ae.type),N=b(ae.internalFormat,Te,Ge,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),te=ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,N,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,q.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),rt(s.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Ce(q.__webglFramebuffer[se][ae],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else Ce(q.__webglFramebuffer[se],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let se=0,ae=ie.length;se<ae;se++){let Te=ie[se],Ge=n.get(Te),N=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(N,Ge.__webglTexture),rt(N,Te),Ce(q.__webglFramebuffer,C,Te,s.COLOR_ATTACHMENT0+se,N,0),S(Te)&&y(N)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,he.__webglTexture),rt(se,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Ce(q.__webglFramebuffer[ae],C,T,s.COLOR_ATTACHMENT0,se,ae);else Ce(q.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,se,0);S(T)?y(se):T.mipmaps.length>0&&s.texParameteri(se,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&st(C)}function O(C){let T=C.textures;for(let q=0,he=T.length;q<he;q++){let ie=T[q];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let Ee=E(C),Ue=n.get(ie).__webglTexture;t.bindTexture(Ee,Ue),y(Ee),t.unbindTexture()}}}let F=[];function oe(C){if(C.samples>0){if(ee(C)===!1){let T=C.textures,q=C.width,he=C.height,ie=s.COLOR_BUFFER_BIT,Ee=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=n.get(C),se=T.length>1;if(se)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Te]);let Ge=n.get(T[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,q,he,0,0,q,he,ie,s.NEAREST),l===!0&&(F.length=0,F.push(s.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&F.push(Ee),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,F))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Te]);let Ge=n.get(T[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ce(C){return Math.min(i.maxSamples,C.samples)}function ee(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function be(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ue(C,T){let q=C.colorSpace,he=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==ya&&q!==is&&(Mt.getTransfer(q)===wt?(he!==Mi||ie!==Un)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",q)),T}function Pe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=Y,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=ve,this.setTexture2DArray=He,this.setTexture3D=qe,this.setTextureCube=Ae,this.rebindTextures=pt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ee,this.dispose=W}function oM(s,e){function t(n,i=is){let r,a=Mt.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return s.BYTE;if(n===dh)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===Yl)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===yi)return s.HALF_FLOAT;if(n===mh)return s.ALPHA;if(n===gh)return s.RGB;if(n===Mi)return s.RGBA;if(n===Ci)return s.DEPTH_COMPONENT;if(n===Ni)return s.DEPTH_STENCIL;if(n===Kl)return s.RED;if(n===jl)return s.RED_INTEGER;if(n===Rs)return s.RG;if(n===Ql)return s.RG_INTEGER;if(n===ec)return s.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===ro||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===wc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===ao||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Pi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Hh,m={},v=t.getContextAttributes(),S=null,y=null,E=[],b=[],_=new Be,M=null,A=null,R=new Mn;R.viewport=new Nt;let I=new Mn;I.viewport=new Nt;let D=[R,I],P=new Wl,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ve=E[$];return ve===void 0&&(ve=new Ur,E[$]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function($){let ve=E[$];return ve===void 0&&(ve=new Ur,E[$]=ve),ve.getGripSpace()},this.getHand=function($){let ve=E[$];return ve===void 0&&(ve=new Ur,E[$]=ve),ve.getHandSpace()};function k($){let ve=b.indexOf($.inputSource);if(ve===-1)return;let He=E[ve];He!==void 0&&(He.update($.inputSource,$.frame,c||a),He.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let $=0;$<E.length;$++){let ve=b[$];ve!==null&&(b[$]=null,E[$].disconnect(ve))}B=null,W=null,p.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(S),f=null,d=null,h=null,i=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),A!==null){let $=A.camera;$.fov=A.fov,$.zoom=A.zoom,$.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let He=null,qe=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,He=v.stencil?Ni:Ci,qe=v.stencil?tr:vi);let Xe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vn(d.textureWidth,d.textureHeight,{format:Mi,type:Un,depthTexture:new ts(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,He),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let He={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,He),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j($){for(let ve=0;ve<$.removed.length;ve++){let He=$.removed[ve],qe=b.indexOf(He);qe>=0&&(b[qe]=null,E[qe].disconnect(He))}for(let ve=0;ve<$.added.length;ve++){let He=$.added[ve],qe=b.indexOf(He);if(qe===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=b.length){b.push(He),qe=Xe;break}else if(b[Xe]===null){b[Xe]=He,qe=Xe;break}if(qe===-1)break}let Ae=E[qe];Ae&&Ae.connect(He)}}function H($,ve){ve===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ve.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ve=$.near,He=$.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(He=p.depthFar)),P.near=I.near=R.near=ve,P.far=I.far=R.far=He,(B!==P.near||W!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,W=P.far),P.layers.mask=$.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let qe=$.parent,Ae=P.cameras;H(P,qe);for(let Xe=0;Xe<Ae.length;Xe++)H(Ae[Xe],qe);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&$.isPerspectiveCamera&&(A={camera:$,fov:$.fov,zoom:$.zoom}),Y($,P,qe)};function Y($,ve,He){He===null?$.matrix.copy(ve.matrixWorld):($.matrix.copy(He.matrixWorld),$.matrix.invert(),$.matrix.multiply(ve.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ve.projectionMatrix),$.projectionMatrixInverse.copy(ve.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function($){return m[$]};let _e=null;function xe($,ve){if(u=ve.getViewerPose(c||a),g=ve,u!==null){let He=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let qe=!1;He.length!==P.cameras.length&&(P.cameras.length=0,qe=!0);for(let Ke=0;Ke<He.length;Ke++){let rt=He[Ke],it=null;if(f!==null)it=f.getViewport(rt);else{let Re=h.getViewSubImage(d,rt);it=Re.viewport,Ke===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let de=D[Ke];de===void 0&&(de=new Mn,de.layers.enable(Ke),de.viewport=new Nt,D[Ke]=de),de.matrix.fromArray(rt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(rt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(it.x,it.y,it.width,it.height),Ke===0&&(P.matrix.copy(de.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),qe===!0&&P.cameras.push(de)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ke=h.getDepthInformation(He[0]);Ke&&Ke.isValid&&Ke.texture&&p.init(Ke,i.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ke=0;Ke<He.length;Ke++){let rt=He[Ke].camera;if(rt){let it=m[rt];it||(it=new Da,m[rt]=it);let de=h.getCameraImage(rt);it.sourceTexture=de}}}}for(let He=0;He<E.length;He++){let qe=b[He],Ae=E[He];qe!==null&&Ae!==void 0&&Ae.update(qe,ve,c||a)}_e&&_e($,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let We=new Op;We.setAnimationLoop(xe),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},uM=new At,$p=new ft;$p.set(-1,0,0,0,1,0,0,0,1);function hM(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(uM.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($p),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dM(s,e,t,n){let i={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,S){let y=i[v.id];y===void 0&&(g(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",p));let E=S.program;n.updateUBOMapping(v,E);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=s.createBuffer(),y=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,_=y.length;b<_;b++){let M=y[b];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)u(M[A],b,A,E);else u(M,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,y,E){if(d(v,S,y,E)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let A=0;A<_.length;A++){let R=_[A],I=x(R,!0);h(R,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function h(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,E){let b=v.value,_=S+"_"+y;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let M=E[_],A=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(A=!0);return A}return f(b,E,_)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let S=v.uniforms,y=0,E=16;for(let _=0,M=S.length;_<M;_++){let A=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,I=A.length;R<I;R++){let D=A[R],P=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(S[_])||Array.isArray(D.value),W=y;for(let V=0,j=P.length;V<j;V++){let H=P[V],Y=x(H,B),_e=y%E,xe=_e%Y.boundary,We=_e+xe;y+=xe,We!==0&&E-We<Y.storage&&(y+=E-We),V===0&&(W=y),y+=Y.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((y-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let S=v.target;S.removeEventListener("dispose",p),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}var fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function pM(){return Ui===null&&(Ui=new Ra(fM,16,16,Rs,yi),Ui.name="DFG_LUT",Ui.minFilter=Cn,Ui.magFilter=Cn,Ui.wrapS=Ai,Ui.wrapT=Ai,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Bc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([ec,Ql,jl]),m=new Set([Un,vi,Vr,tr,Zl,Jl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,P=null,B=null,W=null;this._outputColorSpace=en;let k=0,V=0,j=null,H=-1,Y=null,_e=new Nt,xe=new Nt,We=null,$=new Ye(0),ve=0,He=t.width,qe=t.height,Ae=1,Xe=null,ht=null,Ke=new Nt(0,0,He,qe),rt=new Nt(0,0,He,qe),it=!1,de=new _s,Re=new El,pe=!1,Ne=!1,Ce=new At,Ze=new z,ze=new Nt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return j===null?Ae:1}let O=n;function F(w,G){return t.getContext(w,G)}let oe,ce,ee,be,ue,Pe,C,T,q,he,ie,Ee,Ue,se,ae,Te,Ge,N,te,me,Me,Oe,Ie;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),O===null){let G="webgl2";if(O=F(G,w),O===null)throw F(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ot("WebGLRenderer: "+w.message),w}function nt(){oe=new Tv(O),oe.init(),Me=new oM(O,oe),ce=new pv(O,oe,e,Me),ee=new rM(O,oe),ce.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),P=O.createFramebuffer(),B=O.createFramebuffer(),W=O.createFramebuffer(),be=new Rv(O),ue=new Xy,Pe=new aM(O,oe,ee,ue,ce,Me,be),C=new Ev(R),T=new Ag(O),Oe=new dv(O,T),q=new wv(O,T,be,Oe),he=new Pv(O,q,T,Oe,be),N=new Cv(O,ce,Pe),ae=new mv(ue),ie=new Wy(R,C,oe,ce,Oe,ae),Ee=new hM(R,ue),Ue=new $y,se=new Qy(oe),Ge=new hv(R,C,ee,he,g,l),Te=new sM(R,he,ce),Ie=new dM(O,be,ce,ee),te=new fv(O,oe,be),me=new Av(O,oe,be),be.programs=ie.programs,R.capabilities=ce,R.extensions=oe,R.properties=ue,R.renderLists=Ue,R.shadowMap=Te,R.state=ee,R.info=be}x!==Un&&(A=new Lv(x,t.width,t.height,o,i,r));let ge=new Vh(R,O);this.xr=ge,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w===void 0||w===Ae||(Ae=w,this.setSize(He,qe,!1))},this.getSize=function(w){return w.set(He,qe)},this.setSize=function(w,G,ne=!0){if(ge.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}He=w,qe=G,t.width=Math.floor(w*Ae),t.height=Math.floor(G*Ae),ne===!0&&(t.style.width=w+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(He*Ae,qe*Ae).floor()},this.setDrawingBufferSize=function(w,G,ne){He=w,qe=G,Ae=ne,t.width=Math.floor(w*ne),t.height=Math.floor(G*ne),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(x===Un){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_e)},this.getViewport=function(w){return w.copy(Ke)},this.setViewport=function(w,G,ne,Z){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,G,ne,Z),ee.viewport(_e.copy(Ke).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,G,ne,Z){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,G,ne,Z),ee.scissor(xe.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){ee.setScissorTest(it=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,ne=!0){let Z=0;if(w){let K=!1;if(j!==null){let ke=j.texture.format;K=p.has(ke)}if(K){let ke=j.texture.type,Je=m.has(ke),X=Ge.getClearColor(),J=Ge.getClearAlpha(),le=X.r,De=X.g,Le=X.b;Je?(v[0]=le,v[1]=De,v[2]=Le,v[3]=J,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=le,S[1]=De,S[2]=Le,S[3]=J,O.clearBufferiv(O.COLOR,0,S))}else Z|=O.COLOR_BUFFER_BIT}G&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),A!==null&&A.dispose(),Ge.dispose(),Ue.dispose(),se.dispose(),Pe.dispose(),ue.dispose(),C.dispose(),he.dispose(),q.dispose(),Oe.dispose(),Ie.dispose(),ie.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",we),ge.removeEventListener("sessionend",dt),gt.stop()};function at(w){w.preventDefault(),Mh("WebGLRenderer: Context Lost."),I=!0}function $e(){Mh("WebGLRenderer: Context Restored."),I=!1;let w=be.autoReset,G=Te.enabled,ne=Te.autoUpdate,Z=Te.needsUpdate,K=Te.type;nt(),be.autoReset=w,Te.enabled=G,Te.autoUpdate=ne,Te.needsUpdate=Z,Te.type=K}function Fe(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ct(w){let G=w.target;G.removeEventListener("dispose",ct),Rt(G)}function Rt(w){ln(w),ue.remove(w)}function ln(w){let G=ue.get(w).programs;G!==void 0&&(G.forEach(function(ne){ie.releaseProgram(ne)}),(w.isShaderMaterial||w.isNodeMaterial)&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,ne,Z,K,ke){G===null&&(G=st);let Je=K.isMesh&&K.matrixWorld.determinantAffine()<0,X=Po(w,G,ne,Z,K);ee.setMaterial(Z,Je);let J=ne.index,le=1;if(Z.wireframe===!0){if(J=q.getWireframeAttribute(ne),J===void 0)return;le=2}let De=ne.drawRange,Le=ne.attributes.position,ye=De.start*le,et=(De.start+De.count)*le;ke!==null&&(ye=Math.max(ye,ke.start*le),et=Math.min(et,(ke.start+ke.count)*le)),J!==null?(ye=Math.max(ye,0),et=Math.min(et,J.count)):Le!=null&&(ye=Math.max(ye,0),et=Math.min(et,Le.count));let Ut=et-ye;if(Ut<0||Ut===1/0)return;Oe.setup(K,Z,X,ne,J);let Dt,It=te;if(J!==null&&(Dt=T.get(J),It=me,It.setIndex(Dt)),K.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*mt()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(K.isLine){let _n=Z.linewidth;_n===void 0&&(_n=1),ee.setLineWidth(_n*mt()),K.isLineSegments?It.setMode(O.LINES):K.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else K.isPoints?It.setMode(O.POINTS):K.isSprite&&It.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))It.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let _n=K._multiDrawStarts,je=K._multiDrawCounts,Rn=K._multiDrawCount,Tt=J?T.get(J).bytesPerElement:1,zs=ue.get(Z).currentProgram.getUniforms();for(let xn=0;xn<Rn;xn++)zs.setValue(O,"_gl_DrawID",xn),It.render(_n[xn]/Tt,je[xn])}else if(K.isInstancedMesh)It.renderInstances(ye,Ut,K.count);else if(ne.isInstancedBufferGeometry){let _n=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,je=Math.min(ne.instanceCount,_n);It.renderInstances(ye,Ut,je)}else It.render(ye,Ut)};function Wi(w,G,ne,Z){D!==null&&w.isNodeMaterial&&D.setObject(Z,w),pe===!0&&ae.setState(w,ne,!1),w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,bi(w,G,Z),w.side=ws,w.needsUpdate=!0,bi(w,G,Z),w.side=pn):bi(w,G,Z)}this.compile=function(w,G,ne=null){ne===null&&(ne=w),D!==null&&D.renderStart(w,G,ne),b=se.get(ne),b.init(G),M.push(b),ne.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),w!==ne&&w.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Ne=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,Ne),pe===!0&&ae.setGlobalState(this.clippingPlanes,G),D!==null&&Te.render(b.state.shadowsArray,ne,G);let Z=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ke=K.material;if(ke)if(Array.isArray(ke))for(let Je=0;Je<ke.length;Je++){let X=ke[Je];Wi(X,ne,G,K),Z.add(X)}else Wi(ke,ne,G,K),Z.add(ke)}),b=M.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(w,G,ne=null){let Z=this.compile(w,G,ne);return new Promise(K=>{function ke(){if(Z.forEach(function(Je){let J=ue.get(Je).currentProgram;(J===void 0||J.isReady())&&Z.delete(Je)}),Z.size===0){K(w);return}setTimeout(ke,10)}oe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let U=null;function re(w){U&&U(w)}function we(){gt.stop()}function dt(){gt.start()}let gt=new Op;gt.setAnimationLoop(re),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(w){U=w,ge.setAnimationLoop(w),w===null?gt.stop():gt.start()},ge.addEventListener("sessionstart",we),ge.addEventListener("sessionend",dt),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(w,G);let ne=ge.enabled===!0&&ge.isPresenting===!0,Z=A!==null&&(j===null||ne)&&A.begin(R,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(G),G=ge.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,G,j),b=se.get(w,M.length),b.init(G),b.state.textureUnits=Pe.getTextureUnits(),M.push(b),Ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Re.setFromArrayCamera(G):de.setFromProjectionMatrix(Ce,ni,G.reversedDepth),Ne=this.localClippingEnabled,pe=ae.init(this.clippingPlanes,Ne),E=Ue.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Je=R.xr.getDepthSensingMesh();Je!==null&&St(Je,G,-1/0,R.sortObjects)}St(w,G,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Xe,ht),pt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,pt&&Ge.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ae.beginShadows();let K=b.state.shadowsArray;if(Te.render(K,w,G),pe===!0&&ae.endShadows(),(Z&&A.hasRenderPass())===!1){let Je=E.opaque,X=E.transmissive;if(b.setupLights(),G.isArrayCamera){let J=G.cameras;if(X.length>0)for(let le=0,De=J.length;le<De;le++){let Le=J[le];$t(Je,X,w,Le)}pt&&Ge.render(w);for(let le=0,De=J.length;le<De;le++){let Le=J[le];qt(E,w,Le,Le.viewport)}}else X.length>0&&$t(Je,X,w,G),pt&&Ge.render(w),qt(E,w,G)}j!==null&&V===0&&(Pe.updateMultisampleRenderTarget(j),Pe.updateRenderTargetMipmap(j)),Z&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,G),Oe.resetDefaultState(),H=-1,Y=null,M.pop(),M.length>0?(b=M[M.length-1],Pe.setTextureUnits(b.state.textureUnits),pe===!0&&ae.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function St(w,G,ne,Z){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Je=G.isArrayCamera?Re:de;if(!w.frustumCulled||w.intersectsFrustum(Je)){Z&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let X=he.update(w),J=w.material;J.visible&&E.push(w,X,J,ne,ze.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Je=G.isArrayCamera?Re:de;if(!w.frustumCulled||w.intersectsFrustum(Je)){let X=he.update(w),J=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(X.boundingSphere===null&&X.computeBoundingSphere(),ze.copy(X.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(J)){let le=X.groups;for(let De=0,Le=le.length;De<Le;De++){let ye=le[De],et=J[ye.materialIndex];et&&et.visible&&E.push(w,X,et,ne,ze.z,ye,G)}}else J.visible&&E.push(w,X,J,ne,ze.z,null,G)}}}let ke=w.children;for(let Je=0,X=ke.length;Je<X;Je++)St(ke[Je],G,ne,Z)}function qt(w,G,ne,Z){let{opaque:K,transmissive:ke,transparent:Je}=w;b.setupLightsView(ne),pe===!0&&ae.setGlobalState(R.clippingPlanes,ne),Z&&ee.viewport(_e.copy(Z)),K.length>0&&ui(K,G,ne),ke.length>0&&ui(ke,G,ne),Je.length>0&&ui(Je,G,ne),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function $t(w,G,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let ye=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Vn(1,1,{generateMipmaps:!0,type:ye?yi:Un,minFilter:er,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let ke=b.state.transmissionRenderTarget[Z.id],Je=Z.viewport||_e;ke.setSize(Je.z*R.transmissionResolutionScale,Je.w*R.transmissionResolutionScale);let X=R.getRenderTarget(),J=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(ke),R.getClearColor($),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),pt&&Ge.render(ne);let De=R.toneMapping;R.toneMapping=Di;let Le=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),pe===!0&&ae.setGlobalState(R.clippingPlanes,Z),ui(w,ne,Z),Pe.updateMultisampleRenderTarget(ke),Pe.updateRenderTargetMipmap(ke),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let et=0,Ut=G.length;et<Ut;et++){let Dt=G[et],{object:It,geometry:_n,material:je,group:Rn}=Dt;if(je.side===pn&&It.layers.test(Z.layers)){let Tt=je.side;je.side=fn,je.needsUpdate=!0,hi(It,ne,Z,_n,je,Rn),je.side=Tt,je.needsUpdate=!0,ye=!0}}ye===!0&&(Pe.updateMultisampleRenderTarget(ke),Pe.updateRenderTargetMipmap(ke))}R.setRenderTarget(X,J,le),R.setClearColor($,ve),Le!==void 0&&(Z.viewport=Le),R.toneMapping=De}function ui(w,G,ne){let Z=G.isScene===!0?G.overrideMaterial:null;for(let K=0,ke=w.length;K<ke;K++){let Je=w[K],{object:X,geometry:J,group:le}=Je,De=Je.material;De.allowOverride===!0&&Z!==null&&(De=Z),X.layers.test(ne.layers)&&hi(X,G,ne,J,De,le)}}function hi(w,G,ne,Z,K,ke){D!==null&&K.isNodeMaterial&&D.setObject(w,K),w.onBeforeRender(R,G,ne,Z,K,ke),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(R,G,ne,Z,w,ke),K.transparent===!0&&K.side===pn&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,K,w,ke),K.side=ws,K.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,K,w,ke),K.side=pn):R.renderBufferDirect(ne,G,Z,K,w,ke),w.onAfterRender(R,G,ne,Z,K,ke)}function hs(w){let G=0;for(let ne of w)ne.texture!==null&&G++;return G}function bi(w,G,ne){G.isScene!==!0&&(G=st);let Z=ue.get(w),K=b.state.lights,ke=b.state.shadowsArray,Je=K.state.version,X=ie.getParameters(w,K.state,ke,G,ne,b.state.lightProbeGridArray),J=ie.getProgramCacheKey(X),le=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let De=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=C.get(w.envMap||Z.environment,De),Z.envMapRotation=Z.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,le===void 0&&(w.addEventListener("dispose",ct),le=new Map,Z.programs=le,Z.programVariants=new Map);let Le=le.get(J);if(Le!==void 0){if(Z.currentProgram===Le&&Z.lightsStateVersion===Je)return pr(w,X),Le}else X.uniforms=ie.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,ne,X),w.onBeforeCompile(X,R),Le=ie.acquireProgram(X,J),le.set(J,Le),Z.uniforms=X.uniforms;let ye=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ye.clippingPlanes=ae.uniform),pr(w,X),Z.needsLights=uu(w),Z.lightsStateVersion=Je,Z.needsLights&&(ye.ambientLightColor.value=K.state.ambient,ye.sunLights.value=K.state.sun,ye.sunLightShadows.value=K.state.sunShadow,ye.directionalLights.value=K.state.directional,ye.directionalLightShadows.value=K.state.directionalShadow,ye.spotLights.value=K.state.spot,ye.spotLightShadows.value=K.state.spotShadow,ye.rectAreaLights.value=K.state.rectArea,ye.ltc_1.value=K.state.rectAreaLTC1,ye.ltc_2.value=K.state.rectAreaLTC2,ye.pointLights.value=K.state.point,ye.pointLightShadows.value=K.state.pointShadow,ye.hemisphereLights.value=K.state.hemi,ye.sunShadowMatrix.value=K.state.sunShadowMatrix,ye.sunShadowCascade.value=K.state.sunShadowCascade,ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ye.spotLightMatrix.value=K.state.spotLightMatrix,ye.spotLightMap.value=K.state.spotLightMap,ye.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=hs(b.state.lightProbeGridArray),Z.currentProgram=Le,Z.uniformsList=null,Le}function oa(w,G,ne,Z,K){let ke=ue.get(w),Je=ke.currentProgram.id+","+Z+","+K,X=ke.programVariants.get(Je);return X===void 0?(X=bi(w,G,ne),ke.programVariants.set(Je,X)):(ke.currentProgram=X,ke.uniformsList=null,ke.outputColorSpace=Z,ke.toneMapping=K),X}function la(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function pr(w,G){let ne=ue.get(w);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function Po(w,G,ne,Z,K){G.isScene!==!0&&(G=st),Pe.resetTextureUnits();let ke=G.fog,Je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,X=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Mt.workingColorSpace,J=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,le=C.get(Z.envMap||Je,J),De=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Le=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ye=!!ne.morphAttributes.position,et=!!ne.morphAttributes.normal,Ut=!!ne.morphAttributes.color,Dt=Di;Z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let It=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_n=It!==void 0?It.length:0,je=ue.get(Z),Rn=b.state.lights;if(pe===!0&&(Ne===!0||w!==Y)){let Ft=w===Y&&Z.id===H;ae.setState(Z,w,Ft)}let Tt=!1,zs=!1;Z.version===je.__version?je.needsLights&&je.lightsStateVersion!==Rn.state.version||K.isBatchedMesh&&je.batching===!1||!K.isBatchedMesh&&je.batching===!0||K.isBatchedMesh&&je.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&je.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&je.instancing===!1||!K.isInstancedMesh&&je.instancing===!0||K.isSkinnedMesh&&je.skinning===!1||!K.isSkinnedMesh&&je.skinning===!0||K.isInstancedMesh&&je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&je.instancingMorph===!1&&K.morphTexture!==null||je.envMap!==le||Z.fog===!0&&je.fog!==ke||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ae.numPlanes||je.numIntersection!==ae.numIntersection)||je.vertexAlphas!==De||je.vertexTangents!==Le||je.morphTargets!==ye||je.morphNormals!==et||je.morphColors!==Ut||je.morphTargetsCount!==_n||je.numLightProbeGrids!==hs(b.state.lightProbeGridArray)?Tt=!0:(je.outputColorSpace!==X||je.toneMapping!==Dt)&&(zs=!0):(Tt=!0,je.__version=Z.version);let xn=je.currentProgram;(Tt===!0||zs===!0)&&(xn=zs===!0?oa(Z,G,K,X,Dt):bi(Z,G,K),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,xn,je));let Io=!1,ds=!1,ks=!1,Et=xn.getUniforms(),cn=je.uniforms;if(ee.useProgram(xn.program)&&(Io=!0,ds=!0,ks=!0),Z.id!==H&&(H=Z.id,ds=!0),Io||Y!==w){ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(O,"projectionMatrix",w.projectionMatrix),Et.setValue(O,"viewMatrix",w.matrixWorldInverse);let Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(O,Ze.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,ds=!0,ks=!0)}if(je.needsLights&&(Rn.state.sunShadowMap.length>0&&Et.setValue(O,"sunShadowMap",Rn.state.sunShadowMap,Pe),Rn.state.directionalShadowMap.length>0&&Et.setValue(O,"directionalShadowMap",Rn.state.directionalShadowMap,Pe),Rn.state.spotShadowMap.length>0&&Et.setValue(O,"spotShadowMap",Rn.state.spotShadowMap,Pe),Rn.state.pointShadowMap.length>0&&Et.setValue(O,"pointShadowMap",Rn.state.pointShadowMap,Pe)),K.isSkinnedMesh){Et.setOptional(O,K,"bindMatrix"),Et.setOptional(O,K,"bindMatrixInverse");let Ft=K.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Et.setValue(O,"boneTexture",Ft.boneTexture,Pe))}K.isBatchedMesh&&(Et.setOptional(O,K,"batchingTexture"),Et.setValue(O,"batchingTexture",K._matricesTexture,Pe),Et.setOptional(O,K,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",K._indirectTexture,Pe),Et.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",K._colorsTexture,Pe));let di=ne.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&N.update(K,ne,xn),(ds||je.receiveShadow!==K.receiveShadow)&&(je.receiveShadow=K.receiveShadow,Et.setValue(O,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(cn.envMapIntensity.value=G.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=pM()),ds){if(Et.setValue(O,"toneMappingExposure",R.toneMappingExposure),je.needsLights&&zd(cn,ks),ke&&Z.fog===!0&&Ee.refreshFogUniforms(cn,ke),Ee.refreshMaterialUniforms(cn,Z,Ae,qe,b.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let Ft=y,Qt=0;for(let Ei of b.state.lightProbeGridArray)Ei.texture!==null&&(Ft.textures[Qt]=Ei.texture,Ft.min[Qt]=Ei.boundingBox.min,Ft.max[Qt]=Ei.boundingBox.max,Ft.resolution[Qt]=Ei.resolution,Ft.intensity[Qt]=Ei.intensity,Qt++);for(let Ei in Ft)Ft[Ei].length=Qt;cn.probesSH.value=Ft.textures,cn.probesMin.value=Ft.min,cn.probesMax.value=Ft.max,cn.probesResolution.value=Ft.resolution,cn.probesIntensity.value=Ft.intensity}Xr.upload(O,la(je),cn,Pe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Xr.upload(O,la(je),cn,Pe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(O,"center",K.center),Et.setValue(O,"modelViewMatrix",K.modelViewMatrix),Et.setValue(O,"normalMatrix",K.normalMatrix),Et.setValue(O,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Ft=Z.uniformsGroups;for(let Qt=0,Ei=Ft.length;Qt<Ei;Qt++){let kd=Ft[Qt];Ie.update(kd,xn),Ie.bind(kd,xn)}}return xn}function zd(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function uu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,G,ne){let Z=ue.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ue.get(w.texture).__webglTexture=G,ue.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let ne=ue.get(w);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,ne=0){j=w,k=G,V=ne;let Z=null,K=!1,ke=!1;if(w){let X=ue.get(w);if(X.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(O.FRAMEBUFFER,X.__webglFramebuffer),_e.copy(w.viewport),xe.copy(w.scissor),We=w.scissorTest,ee.viewport(_e),ee.scissor(xe),ee.setScissorTest(We),H=-1;return}else if(X.__webglFramebuffer===void 0)Pe.setupRenderTarget(w);else if(X.__hasExternalTextures)Pe.rebindTextures(w,ue.get(w.texture).__webglTexture,ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(X.__boundDepthTexture!==De){if(De!==null&&ue.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(w)}}let J=w.texture;(J.isData3DTexture||J.isDataArrayTexture||J.isCompressedArrayTexture)&&(ke=!0);let le=ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(le[G])?Z=le[G][ne]:Z=le[G],K=!0):w.samples>0&&Pe.useMultisampledRTT(w)===!1?Z=ue.get(w).__webglMultisampledFramebuffer:Array.isArray(le)?Z=le[ne]:Z=le,_e.copy(w.viewport),xe.copy(w.scissor),We=w.scissorTest}else _e.copy(Ke).multiplyScalar(Ae).round(),xe.copy(rt).multiplyScalar(Ae).round(),We=it;if(ne!==0&&(Z=P),ee.bindFramebuffer(O.FRAMEBUFFER,Z)&&ee.drawBuffers(w,Z),ee.viewport(_e),ee.scissor(xe),ee.setScissorTest(We),K){let X=ue.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,X.__webglTexture,ne)}else if(ke){let X=G;for(let J=0;J<w.textures.length;J++){let le=ue.get(w.textures[J]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+J,le.__webglTexture,ne,X)}}else if(w!==null&&ne!==0){let X=ue.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,X.__webglTexture,ne)}H=-1};function ca(w){let G=ue.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=ce.textureFormatReadable(w.format),G.__typeReadable=ce.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,ne,Z,K,ke,Je,X=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let J=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Je!==void 0&&(J=J[Je]),Array.isArray(J)&&(J=J[0]),J){let le=ee.getBoundFramebuffer(O.READ_FRAMEBUFFER);ee.bindFramebuffer(O.READ_FRAMEBUFFER,J);try{let De=w.textures[X],Le=De.format,ye=De.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+X);let et=ca(De);if(et.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Z&&ne>=0&&ne<=w.height-K&&O.readPixels(G,ne,Z,K,Me.convert(Le),Me.convert(ye),ke)}finally{ee.bindFramebuffer(O.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(w,G,ne,Z,K,ke,Je,X=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let J=ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Je!==void 0&&(J=J[Je]),Array.isArray(J)&&(J=J[0]),J)if(G>=0&&G<=w.width-Z&&ne>=0&&ne<=w.height-K){let le=ee.getBoundFramebuffer(O.READ_FRAMEBUFFER);ee.bindFramebuffer(O.READ_FRAMEBUFFER,J);let De=w.textures[X],Le=De.format,ye=De.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+X);let et=ca(De);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ut),O.bufferData(O.PIXEL_PACK_BUFFER,ke.byteLength,O.STREAM_READ),O.readPixels(G,ne,Z,K,Me.convert(Le),Me.convert(ye),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(O.READ_FRAMEBUFFER,le);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ap(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ke),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ut),O.deleteSync(Dt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,ne=0){let Z=Math.pow(2,-ne),K=Math.floor(w.image.width*Z),ke=Math.floor(w.image.height*Z),Je=G!==null?G.x:0,X=G!==null?G.y:0;Pe.setTexture2D(w,0),ee.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,ne,0,0,Je,X,K,ke),ee.unbindTexture()},this.copyTextureToTexture=function(w,G,ne=null,Z=null,K=0,ke=0){let Je,X,J,le,De,Le,ye,et,Ut,Dt=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(ne!==null)Je=ne.max.x-ne.min.x,X=ne.max.y-ne.min.y,J=ne.isBox3?ne.max.z-ne.min.z:1,le=ne.min.x,De=ne.min.y,Le=ne.isBox3?ne.min.z:0;else{let Et=Math.pow(2,-K);Je=Math.floor(w.width*Et),X=Math.floor(w.height*Et),w.isDataArrayTexture?J=Dt.depth:w.isData3DTexture?J=Math.floor(Dt.depth*Et):J=1,le=0,De=0,Le=0}Z!==null?(ye=Z.x,et=Z.y,Ut=Z.z):(ye=0,et=0,Ut=0);let It=Me.convert(G.format),_n=Me.convert(G.type),je;G.isData3DTexture?(Pe.setTexture3D(G,0),je=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Pe.setTexture2DArray(G,0),je=O.TEXTURE_2D_ARRAY):(Pe.setTexture2D(G,0),je=O.TEXTURE_2D),ee.activeTexture(O.TEXTURE0),ee.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),ee.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ee.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Rn=ee.getParameter(O.UNPACK_ROW_LENGTH),Tt=ee.getParameter(O.UNPACK_IMAGE_HEIGHT),zs=ee.getParameter(O.UNPACK_SKIP_PIXELS),xn=ee.getParameter(O.UNPACK_SKIP_ROWS),Io=ee.getParameter(O.UNPACK_SKIP_IMAGES);ee.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),ee.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),ee.pixelStorei(O.UNPACK_SKIP_PIXELS,le),ee.pixelStorei(O.UNPACK_SKIP_ROWS,De),ee.pixelStorei(O.UNPACK_SKIP_IMAGES,Le);let ds=w.isDataArrayTexture||w.isData3DTexture,ks=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let Et=ue.get(w),cn=ue.get(G),di=ue.get(Et.__renderTarget),Ft=ue.get(cn.__renderTarget);ee.bindFramebuffer(O.READ_FRAMEBUFFER,di.__webglFramebuffer),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Qt=0;Qt<J;Qt++)ds&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(w).__webglTexture,K,Le+Qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,ke,Ut+Qt)),O.blitFramebuffer(le,De,le+Je,De+X,ye,et,ye+Je,et+X,O.DEPTH_BUFFER_BIT,O.NEAREST);ee.bindFramebuffer(O.READ_FRAMEBUFFER,null),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||ue.has(w)){let Et=ue.get(w),cn=ue.get(G);ee.bindFramebuffer(O.READ_FRAMEBUFFER,B),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let di=0;di<J;di++)ds?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,K,Le+di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,K),ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,ke,Ut+di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,ke),K!==0?O.blitFramebuffer(le,De,le+Je,De+X,ye,et,ye+Je,et+X,O.COLOR_BUFFER_BIT,O.NEAREST):ks?O.copyTexSubImage3D(je,ke,ye,et,Ut+di,le,De,Je,X):O.copyTexSubImage2D(je,ke,ye,et,le,De,Je,X);ee.bindFramebuffer(O.READ_FRAMEBUFFER,null),ee.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ks?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(je,ke,ye,et,Ut,Je,X,J,It,_n,Dt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(je,ke,ye,et,Ut,Dt.width,Dt.height,J,It,Dt.data):O.texSubImage3D(je,ke,ye,et,Ut,Je,X,J,It,_n,Dt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ke,ye,et,Je,X,It,_n,Dt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ke,ye,et,Dt.width,Dt.height,It,Dt.data):O.texSubImage2D(O.TEXTURE_2D,ke,ye,et,Je,X,It,_n,Dt);ee.pixelStorei(O.UNPACK_ROW_LENGTH,Rn),ee.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt),ee.pixelStorei(O.UNPACK_SKIP_PIXELS,zs),ee.pixelStorei(O.UNPACK_SKIP_ROWS,xn),ee.pixelStorei(O.UNPACK_SKIP_IMAGES,Io),ke===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(je),ee.unbindTexture()},this.initRenderTarget=function(w){ue.get(w).__webglFramebuffer===void 0&&Pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Pe.setTextureCube(w,0):w.isData3DTexture?Pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Pe.setTexture2DArray(w,0):Pe.setTexture2D(w,0),ee.unbindTexture()},this.resetState=function(){k=0,V=0,j=null,ee.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function ss(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function nm(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var zn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},go={duration:.5,overwrite:!1,delay:0},rd,mn,zt,ri=1e8,Pt=1/ri,Kh=Math.PI*2,mM=Kh/4,gM=0,im=Math.sqrt,_M=Math.cos,xM=Math.sin,rn=function(e){return typeof e=="string"},Zt=function(e){return typeof e=="function"},as=function(e){return typeof e=="number"},jc=function(e){return typeof e>"u"},zi=function(e){return typeof e=="object"},Bn=function(e){return e!==!1},ad=function(){return typeof window<"u"},Gc=function(e){return Zt(e)||rn(e)},sm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},En=Array.isArray,vM=/random\([^)]+\)/g,yM=/,\s*/g,Yp=/(?:-?\.?\d|\.)+/gi,od=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ar=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Wh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ld=/[+-]=-?[.\d]+/,MM=/[^,'"\[\]\s]+/gi,SM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,Oi,jh,cd,Jn={},Xc={},rm,am=function(e){return(Xc=Jr(e,Jn))&&Tn},Qc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},_o=function(e,t){return!t&&console.warn(e)},om=function(e,t){return e&&(Jn[e]=t)&&Xc&&(Xc[e]=t)||Jn},xo=function(){return 0},bM={suppressEvents:!0,isStart:!0,kill:!1},Hc={suppressEvents:!0,kill:!1},EM={suppressEvents:!0},ud={},Ps=[],Qh={},lm,Fn={},Xh={},Zp=30,Vc=[],hd="",dd=function(e){var t=e[0],n,i;if(zi(t)||Zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Vc.length;i--&&!Vc[i].targetTest(t););n=Vc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new gd(e[i],n)))||e.splice(i,1);return e},Is=function(e){return e._gsap||dd(ai(e))[0]._gsap},fd=function(e,t,n){return(n=e[t])&&Zt(n)?e[t]():jc(n)&&e.getAttribute&&e.getAttribute(t)||n},In=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Vt=function(e){return Math.round(e*1e7)/1e7||0},or=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},TM=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},qc=function(){var e=Ps.length,t=Ps.slice(0),n,i;for(Qh={},Ps.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},pd=function(e){return!!(e._initted||e._startAt||e.add)},cm=function(e,t,n,i){Ps.length&&!mn&&qc(),e.render(t,n,i||!!(mn&&t<0&&pd(e))),Ps.length&&!mn&&qc()},um=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(MM).length<2?t:rn(e)?e.trim():e},hm=function(e){return e},Kn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},wM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Jr=function(e,t){for(var n in t)e[n]=t[n];return e},Jp=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=zi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},$c=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},fo=function(e){var t=e.parent||Wt,n=e.keyframes?wM(En(e.keyframes)):Kn;if(Bn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},AM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},dm=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=e[i],o;if(r)for(o=t[r];a&&a[r]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},eu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,a=t._next;r?r._next=a:e[n]===t&&(e[n]=a),a?a._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Ls=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ir=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},RM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ed=function(e,t,n,i){return e._startAt&&(mn?e._startAt.revert(Hc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},CM=function s(e){return!e||e._ts&&s(e.parent)},Kp=function(e){return e._repeat?Kr(e._tTime,e=e.duration()+e._rDelay)*e:0},Kr=function(e,t){var n=Math.floor(e=Vt(e/t));return e&&n===e?n-1:n},Yc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},tu=function(e){return e._end=Vt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},nu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Vt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),tu(e),n._dirty||ir(n,e)),e},fm=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Yc(e.rawTime(),t),(!t._dur||So(0,t.totalDuration(),n)-t._tTime>Pt)&&t.render(n,!0)),ir(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Pt}},Bi=function(e,t,n,i){return t.parent&&Ls(t),t._start=Vt((as(n)?n:!n&&Zc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Wt?si(e,n,t):e._time)+t._delay),t._end=Vt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),dm(e,t,"_first","_last",e._sort?"_start":0),Zc(t)||(e._recent=t),i||fm(e,t),e._ts<0&&nu(e,e._tTime),e},pm=function(e,t){return(Jn.ScrollTrigger||Qc("scrollTrigger",t))&&Jn.ScrollTrigger.create(t,e)},mm=function(e,t,n,i,r){if(vd(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&lm!==On.frame)return Ps.push(e),e._lazy=[r,i],1},PM=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Zc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},IM=function(e,t,n,i){var r=e.ratio,a=t<0||!t&&(!e._start&&PM(e)&&!(!e._initted&&Zc(e))||(e._ts<0||e._dp._ts<0)&&!Zc(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=So(0,e._tDur,t),u=Kr(l,o),e._yoyo&&u&1&&(a=1-a),u!==Kr(e._tTime,o)&&(r=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==r||mn||i||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&mm(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Pt:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&ed(e,t,n,!0),e._onUpdate&&!n&&Zn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Zn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Ls(e,1),!n&&!mn&&(Zn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},LM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},jr=function(e,t,n,i){var r=e._repeat,a=Vt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=r?r<0?1e10:Vt(a*(r+1)+e._rDelay*r):a,o>0&&!i&&nu(e,e._tTime=e._tDur*o),e.parent&&tu(e),n||ir(e.parent,e),e},jp=function(e){return e instanceof bn?ir(e):jr(e,e._dur)},DM={_start:0,endTime:xo,totalDuration:xo},si=function s(e,t,n){var i=e.labels,r=e._recent||DM,a=e.duration()>=ri?r.endTime(!1):e._dur,o,l,c;return rn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(En(n)?n[0]:n).totalDuration()),o>1?s(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},po=function(e,t,n){var i=as(t[1]),r=(i?2:1)+(e<2?0:1),a=t[r],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Bn(l.vars.inherit)&&l.parent;a.immediateRender=Bn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[r-1]}return new Kt(t[0],a,t[r+1])},Ds=function(e,t){return e||e===0?t(e):t},So=function(e,t,n){return n<e?e:n>t?t:n},gn=function(e,t){return!rn(e)||!(t=SM.exec(e))?"":t[1]},NM=function(e,t,n){return Ds(n,function(i){return So(e,t,i)})},td=[].slice,gm=function(e,t){return e&&zi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&zi(e[0]))&&!e.nodeType&&e!==Oi},UM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return rn(i)&&!t||gm(i,1)?(r=n).push.apply(r,ai(i)):n.push(i)})||n},ai=function(e,t,n){return zt&&!t&&zt.selector?zt.selector(e):rn(e)&&!n&&(jh||!Qr())?td.call((t||cd).querySelectorAll(e),0):En(e)?UM(e,n):gm(e)?td.call(e,0):e?[e]:[]},nd=function(e){return e=ai(e)[0]||_o("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ai(t,n.querySelectorAll?n:n===e?_o("Invalid scope")||cd.createElement("div"):e)}},_m=function(e){return e.sort(function(){return .5-Math.random()})},xm=function(e){if(Zt(e))return e;var t=zi(e)?e:{each:e},n=sr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,h=i;return rn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],h=i[1]),function(d,f,g){var x=(g||t).length,p=a[x],m,v,S,y,E,b,_,M,A;if(!p){if(A=t.grid==="auto"?0:(t.grid||[1,ri])[1],!A){for(_=-ri;_<(_=g[A++].getBoundingClientRect().left)&&A<x;);A<x&&A--}for(p=a[x]=[],m=l?Math.min(A,x)*u-.5:i%A,v=A===ri?0:l?x*h/A-.5:i/A|0,_=0,M=ri,b=0;b<x;b++)S=b%A-m,y=v-(b/A|0),p[b]=E=c?Math.abs(c==="y"?y:S):im(S*S+y*y),E>_&&(_=E),E<M&&(M=E);i==="random"&&_m(p),p.max=_-M,p.min=M,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(A>x?x-1:c?c==="y"?x/A:A:Math.max(A,x/A))||0)*(i==="edges"?-1:1),p.b=x<0?r-x:r,p.u=gn(t.amount||t.each)||0,n=n&&x<0?YM(n):n}return x=(p[d]-p.min)/p.max||0,Vt(p.b+(n?n(x):x)*p.v)+p.u}},id=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Vt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(as(n)?0:gn(n))}},vm=function(e,t){var n=En(e),i,r;return!n&&zi(e)&&(i=n=e.radius||ri,e.values?(e=ai(e.values),(r=!as(e[0]))&&(i*=i)):e=id(e.increment)),Ds(t,n?Zt(e)?function(a){return r=e(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=ri,u=0,h=e.length,d,f;h--;)r?(d=e[h].x-o,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-o),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:a,r||u===a||as(a)?u:u+gn(a)}:id(e))},ym=function(e,t,n,i){return Ds(En(e)?!t:n===!0?!!(n=0):!i,function(){return En(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},FM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,a){return a(r)},i)}},OM=function(e,t){return function(n){return e(parseFloat(n))+(t||gn(n))}},BM=function(e,t,n){return Sm(e,t,0,1,n)},Mm=function(e,t,n){return Ds(n,function(i){return e[~~t(i)]})},zM=function s(e,t,n){var i=t-e;return En(e)?Mm(e,s(0,e.length),t):Ds(n,function(r){return(i+(r-e)%i)%i+e})},kM=function s(e,t,n){var i=t-e,r=i*2;return En(e)?Mm(e,s(0,e.length-1),t):Ds(n,function(a){return a=(r+(a-e)%r)%r||0,e+(a>i?r-a:a)})},ea=function(e){return e.replace(vM,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(yM);return ym(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Sm=function(e,t,n,i,r){var a=t-e,o=i-n;return Ds(r,function(l){return n+((l-e)/a*o||0)})},GM=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var a=rn(e),o={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(En(e)&&!En(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(s(e[c-1],e[c]));h--,r=function(g){g*=h;var x=Math.min(d,~~g);return u[x](g-x)},n=t}else i||(e=Jr(En(e)?[]:{},e));if(!u){for(l in t)_d.call(o,e,l,"get",t[l]);r=function(g){return Sd(g,o)||(a?e.p:e)}}}return Ds(n,r)},Qp=function(e,t,n){var i=e.labels,r=ri,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Zn=function(e,t,n){var i=e.vars,r=i[t],a=zt,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ps.length&&qc(),o&&(zt=o),u=l?r.apply(c,l):r.call(c),zt=a,u},uo=function(e){return Ls(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mn),e.progress()<1&&Zn(e,"onInterrupt"),e},Zr,bm=[],Em=function(e){if(e)if(e=!e.name&&e.default||e,ad()||e.headless){var t=e.name,n=Zt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:xo,render:Sd,add:_d,kill:sS,modifier:iS,rawVars:0},a={targetTest:0,get:0,getSetter:iu,aliases:{},register:0};if(Qr(),e!==i){if(Fn[t])return;Kn(i,Kn($c(e,r),a)),Jr(i.prototype,Jr(r,$c(e,a))),Fn[i.prop=t]=i,e.targetTest&&(Vc.push(i),ud[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}om(t,i),e.register&&e.register(Tn,i,Ln)}else bm.push(e)},Lt=255,ho={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},qh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},Tm=function(e,t,n){var i=e?as(e)?[e>>16,e>>8&Lt,e&Lt]:0:ho.black,r,a,o,l,c,u,h,d,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ho[e])i=ho[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+r+r+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Lt,i&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Yp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=qh(l+1/3,r,a),i[1]=qh(l,r,a),i[2]=qh(l-1/3,r,a);else if(~e.indexOf("="))return i=e.match(od),n&&i.length<4&&(i[3]=1),i}else i=e.match(Yp)||ho.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/Lt,a=i[1]/Lt,o=i[2]/Lt,h=Math.max(r,a,o),d=Math.min(r,a,o),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===r?(a-o)/f+(a<o?6:0):h===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},wm=function(e){var t=[],n=[],i=-1;return e.split(rs).forEach(function(r){var a=r.match(ar)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},em=function(e,t,n){var i="",r=(e+i).match(rs),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!r)return e;if(r=r.map(function(d){return(d=Tm(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=wm(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(rs,"1").split(ar),h=c.length-1;o<h;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(rs),h=c.length-1;o<h;o++)i+=c[o]+r[o];return i+c[h]},rs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ho)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),HM=/hsl[a]?\(/,md=function(e){var t=e.join(" "),n;if(rs.lastIndex=0,rs.test(t))return n=HM.test(t),e[1]=em(e[1],n),e[0]=em(e[0],n,wm(e[1])),!0},vo,On=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,h,d,f,g=function x(p){var m=s()-i,v=p===!0,S,y,E,b;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,S=E-a,(S>0||v)&&(b=++h.frame,d=E-h.time*1e3,h.time=E=E/1e3,a+=S+(S>=r?0:r-S),y=1),v||(l=c(x)),y)for(f=0;f<o.length;f++)o[f](E,d,b,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){rm&&(!jh&&ad()&&(Oi=jh=window,cd=Oi.document||{},Jn.gsap=Tn,(Oi.gsapVersions||(Oi.gsapVersions=[])).push(Tn.version),am(Xc||Oi.GreenSockGlobals||!Oi.gsap&&Oi||{}),bm.forEach(Em)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,a-h.time*1e3+1|0)},vo=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),vo=0,c=xo},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){r=1e3/(p||240),a=h.time*1e3+r},add:function(p,m,v){var S=m?function(y,E,b,_){p(y,E,b,_),h.remove(S)}:p;return h.remove(p),o[v?"unshift":"push"](S),Qr(),S},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&f>=m&&f--},_listeners:o},h})(),Qr=function(){return!vo&&On.wake()},bt={},VM=/^[\d.\-M][\d.\-,\s]/,WM=/["']/g,XM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(WM,"").trim():+c,i=l.substr(o+1).trim();return t},qM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},$M=function(e){var t=(e+"").split("("),n=bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[XM(t[1])]:qM(e).split(",").map(um)):bt._CE&&VM.test(e)?bt._CE("",e):n},YM=function(e){return function(t){return 1-e(1-t)}},sr=function(e,t){return e&&(Zt(e)?e:bt[e]||$M(e))||t},lr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},a;return In(e,function(o){bt[o]=Jn[o]=r,bt[a=o.toLowerCase()]=n;for(var l in r)bt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=bt[o+"."+l]=r[l]}),r},Am=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},$h=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),a=r/Kh*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*xM((u-a)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Am(o);return r=Kh/r,l.config=function(c,u){return s(e,c,u)},l},Yh=function s(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Am(n);return i.config=function(r){return s(e,r)},i};In("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;lr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});bt.Linear.easeNone=bt.none=bt.Linear.easeIn;lr("Elastic",$h("in"),$h("out"),$h());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?s*o*o:o<n?s*Math.pow(o-1.5/e,2)+.75:o<i?s*(o-=2.25/e)*o+.9375:s*Math.pow(o-2.625/e,2)+.984375};lr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);lr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});lr("Circ",function(s){return-(im(1-s*s)-1)});lr("Sine",function(s){return s===1?1:-_M(s*mM)+1});lr("Back",Yh("in"),Yh("out"),Yh());bt.SteppedEase=bt.steps=Jn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,a=1-Pt;return function(o){return((i*So(0,a,o)|0)+r)*n}}};go.ease=bt["quad.out"];In("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return hd+=s+","+s+"Params,"});var gd=function(e,t){this.id=gM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:fd,this.set=t?t.getSetter:iu},yo=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,jr(this,+t.duration,1,1),this.data=t.data,zt&&(this._ctx=zt,zt.data.push(this)),vo||On.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,jr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Qr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(nu(this,n),!r._dp||r.parent||fm(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),cm(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Kp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Kp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Kr(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Yc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(So(-Math.abs(this._delay),o,r),i!==!1),tu(this),RM(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Qr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Pt,a;if(r)for(this._tTime-=Pt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Pt){r=!1;break}a=a._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Vt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Bi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Bn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Yc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=EM);var i=mn;return mn=n,pd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,jp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,jp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(si(this,n),Bn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Bn(i)),this._dur||(this._zTime=-Pt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Pt)},e.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Zt(n)?n:hm,l=function(){var u=i.then;i.then=null,r&&r(),Zt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){uo(this)},s})();Kn(yo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var bn=(function(s){nm(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Bn(n.sortChildren),Wt&&Bi(n.parent||Wt,ss(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&pm(ss(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,a){return po(0,arguments,this),this},t.from=function(i,r,a){return po(1,arguments,this),this},t.fromTo=function(i,r,a,o){return po(2,arguments,this),this},t.set=function(i,r,a){return r.duration=0,r.parent=this,fo(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Kt(i,r,si(this,a),1),this},t.call=function(i,r,a){return Bi(this,Kt.delayedCall(0,i,r),a)},t.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Kt(i,a,si(this,l)),this},t.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,fo(a).immediateRender=Bn(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},t.staggerFromTo=function(i,r,a,o,l,c,u,h){return o.startAt=a,fo(o).immediateRender=Bn(o.immediateRender),this.staggerTo(i,r,o,l,c,u,h)},t.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Vt(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,x,p,m,v,S,y,E,b,_;if(this!==Wt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),d=u,y=this._start,S=this._ts,m=!S,h&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(d=Vt(u%p),u===l?(x=this._repeat,d=c):(E=Vt(u/p),x=~~E,x&&x===E&&(d=c,x--),d>c&&(d=c)),E=Kr(this._tTime,p),!o&&this._tTime&&E!==x&&this._tTime-E*p-this._dur<=0&&(E=x),b&&x&1&&(d=c-d,_=1),x!==E&&!this._lock){var M=b&&E&1,A=M===(b&&x&1);if(x<E&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(_?0:Vt(x*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Zn(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,E=x),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=LM(this,Vt(o),Vt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!E&&(Zn(this,"onStart"),this._tTime!==u))return this;if(d>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,a),d!==this._time||!this._ts&&!m){v=0,g&&(u+=this._zTime=-Pt);break}}f=g}else{f=this._last;for(var R=i<0?i:d;f;){if(g=f._prev,(f._act||R<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,r,a||mn&&pd(f)),d!==this._time||!this._ts&&!m){v=0,g&&(u+=this._zTime=R?-Pt:Pt);break}}f=g}}if(v&&!r&&(this.pause(),v.render(d>=o?0:-Pt)._zTime=d>=o?1:-1,this._ts))return this._start=y,tu(this),this.render(i,r,a);this._onUpdate&&!r&&Zn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ls(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Zn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var a=this;if(as(r)||(r=si(this,r,i)),!(i instanceof yo)){if(En(i))return i.forEach(function(o){return a.add(o,r)}),this;if(rn(i))return this.addLabel(i,r);if(Zt(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Bi(this,i,r):this},t.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-ri);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Kt?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},t.remove=function(i){return rn(i)?this.removeLabel(i):Zt(i)?this.killTweensOf(i):(i.parent===this&&eu(this,i),i===this._recent&&(this._recent=this._last),ir(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Vt(On.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=si(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,a){var o=Kt.delayedCall(0,r||xo,a);return o.data="isPause",this._hasPause=1,Bi(this,o,si(this,i))},t.removePause=function(i){var r=this._first;for(i=si(this,i);r;)r._start===i&&r.data==="isPause"&&Ls(r),r=r._next},t.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Cs!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var a=[],o=ai(i),l=this._first,c=as(r),u;l;)l instanceof Kt?TM(l._targets,o)&&(c?(!Cs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,r){r=r||{};var a=this,o=si(a,i),l=r,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,g=Kt.to(a,Kn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Pt,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&jr(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,h||[])}},r));return d?g.render(0):g},t.tweenFromTo=function(i,r,a){return this.tweenTo(r,Kn({startAt:{time:si(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Qp(this,si(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Qp(this,si(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Vt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return ir(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ir(this)},t.totalDuration=function(i){var r=0,a=this,o=a._last,l=ri,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Bi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Vt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;jr(a,a===Wt&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Wt._ts&&(cm(Wt,Yc(i,Wt)),lm=On.frame),On.frame>=Zp){Zp+=zn.autoSleep||120;var r=Wt._first;if((!r||!r._ts)&&zn.autoSleep&&On._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||On.sleep()}}},e})(yo);Kn(bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var ZM=function(e,t,n,i,r,a,o){var l=new Ln(this._pt,e,t,0,1,Md,null,r),c=0,u=0,h,d,f,g,x,p,m,v;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ea(i)),a&&(v=[n,i],a(v,e,t),n=v[0],i=v[1]),d=n.match(Wh)||[];h=Wh.exec(i);)g=h[0],x=i.substring(c,h.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),g!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:g.charAt(1)==="="?or(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=Wh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(ld.test(i)||m)&&(l.e=0),this._pt=l,l},_d=function(e,t,n,i,r,a,o,l,c,u){Zt(i)&&(i=i(r||0,e,a));var h=e[t],d=n!=="get"?n:Zt(h)?c?e[t.indexOf("set")||!Zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Zt(h)?c?eS:Cm:yd,g;if(rn(i)&&(~i.indexOf("random(")&&(i=ea(i)),i.charAt(1)==="="&&(g=or(d,i)+(gn(d)||0),(g||g===0)&&(i=g))),!u||d!==i||sd)return!isNaN(d*i)&&i!==""?(g=new Ln(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?nS:Pm,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!h&&!(t in e)&&Qc(t,i),ZM.call(this,e,t,d,i,f,l||zn.stringFilter,c))},JM=function(e,t,n,i,r){if(Zt(e)&&(e=mo(e,r,t,n,i)),!zi(e)||e.style&&e.nodeType||En(e)||sm(e))return rn(e)?mo(e,r,t,n,i):e;var a={},o;for(o in e)a[o]=mo(e[o],r,t,n,i);return a},xd=function(e,t,n,i,r,a){var o,l,c,u;if(Fn[e]&&(o=new Fn[e]).init(r,o.rawVars?t[e]:JM(t[e],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Ln(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==Zr))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Cs,sd,vd=function s(e,t,n){var i=e.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=e._dur,x=e._startAt,p=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:p,S=e._overwrite==="auto"&&!rd,y=e.timeline,E=i.easeReverse||h,b,_,M,A,R,I,D,P,B,W,k,V,j;if(y&&(!d||!r)&&(r="none"),e._ease=sr(r,go.ease),e._rEase=E&&(sr(E)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||d&&!i.stagger){if(P=p[0]?Is(p[0]).harness:0,V=P&&i[P.prop],b=$c(i,ud),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!f?x.render(-1,!0):x.revert(u&&g?Hc:bM),x._lazy=0),a){if(Ls(e._startAt=Kt.set(p,Kn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!x&&Bn(l),startAt:null,delay:0,onUpdate:c&&function(){return Zn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn||!o&&!f)&&e._startAt.revert(Hc),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!x){if(t&&(o=!1),M=Kn({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Bn(l),immediateRender:o,stagger:0,parent:m},b),V&&(M[P.prop]=V),Ls(e._startAt=Kt.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn?e._startAt.revert(Hc):e._startAt.render(-1,!0)),e._zTime=t,!o)s(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Bn(l)||l&&!g,_=0;_<p.length;_++){if(R=p[_],D=R._gsap||dd(p)[_]._gsap,e._ptLookup[_]=W={},Qh[D.id]&&Ps.length&&qc(),k=v===p?_:v.indexOf(R),P&&(B=new P).init(R,V||b,e,k,v)!==!1&&(e._pt=A=new Ln(e._pt,R,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(H){W[H]=A}),B.priority&&(I=1)),!P||V)for(M in b)Fn[M]&&(B=xd(M,b,e,k,R,v))?B.priority&&(I=1):W[M]=A=_d.call(e,R,M,"get",b[M],k,v,0,i.stringFilter);e._op&&e._op[_]&&e.kill(R,e._op[_]),S&&e._pt&&(Cs=e,Wt.killTweensOf(R,W,e.globalTime(t)),j=!e.parent,Cs=0),e._pt&&l&&(Qh[D.id]=1)}I&&bd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,d&&t<=0&&y.render(ri,!0,!0)},KM=function(e,t,n,i,r,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return sd=1,e.vars[t]="+=0",vd(e,o),sd=0,l?_o(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=Jt(n)+gn(h.e)),h.b&&(h.b=u.s+gn(h.b))},jM=function(e,t){var n=e[0]?Is(e[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return t;r=Jr({},t);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},QM=function(e,t,n,i){var r=t.ease||i||"power1.inOut",a,o;if(En(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:r})},mo=function(e,t,n,i,r){return Zt(e)?e.call(t,n,i,r):rn(e)&&~e.indexOf("random(")?ea(e):e},Jc=hd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Rm={};In(Jc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Rm[s]=1});Jc=Jc.split(",");var Kt=(function(s){nm(e,s);function e(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:fo(i))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,x=l.defaults,p=l.scrollTrigger,m=i.parent||Wt,v=(En(n)||sm(n)?as(n[0]):"length"in i)?[n]:ai(n),S,y,E,b,_,M,A,R;if(o._targets=v.length?dd(v):_o("GSAP target "+n+" not found. https://gsap.com",!zn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||d||Gc(c)||Gc(u)){i=o.vars;var I=i.easeReverse||i.yoyoEase;if(S=o.timeline=new bn({data:"nested",defaults:x||{},targets:m&&m.data==="nested"?m.vars.targets:v}),S.kill(),S.parent=S._dp=ss(o),S._start=0,d||Gc(c)||Gc(u)){if(b=v.length,A=d&&xm(d),zi(d))for(_ in d)~Jc.indexOf(_)&&(R||(R={}),R[_]=d[_]);for(y=0;y<b;y++)E=$c(i,Rm),E.stagger=0,I&&(E.easeReverse=I),R&&Jr(E,R),M=v[y],E.duration=+mo(c,ss(o),y,M,v),E.delay=(+mo(u,ss(o),y,M,v)||0)-o._delay,!d&&b===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),S.to(M,E,A?A(y,M,v):0),S._ease=bt.none;S.duration()?c=u=0:o.timeline=0}else if(g){fo(Kn(S.vars.defaults,{ease:"none"})),S._ease=sr(g.ease||i.ease||"none");var D=0,P,B,W;if(En(g))g.forEach(function(k){return S.to(v,k,">")}),S.duration();else{E={};for(_ in g)_==="ease"||_==="easeEach"||QM(_,g[_],E,g.easeEach);for(_ in E)for(P=E[_].sort(function(k,V){return k.t-V.t}),D=0,y=0;y<P.length;y++)B=P[y],W={ease:B.e,duration:(B.t-(y?P[y-1].t:0))/100*c},W[_]=B.v,S.to(v,W,D),D+=W.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return f===!0&&!rd&&(Cs=ss(o),Wt.killTweensOf(v),Cs=0),Bi(m,ss(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(h||!c&&!g&&o._start===Vt(m._time)&&Bn(h)&&CM(ss(o))&&m.data!=="nested")&&(o._tTime=-Pt,o.render(Math.max(0,-u)||0)),p&&pm(ss(o),p),o}var t=e.prototype;return t.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Pt&&!u?l:i<Pt?0:i,d,f,g,x,p,m,v,S;if(!c)IM(this,i,r,a);else if(h!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,S=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,r,a);if(d=Vt(h%x),h===l?(g=this._repeat,d=c):(p=Vt(h/x),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),m=this._yoyo&&g&1,m&&(d=c-d),p=Kr(this._tTime,x),d===o&&!a&&this._initted&&g===p)return this._tTime=h,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==x&&this._initted&&(this._lock=a=1,this.render(Vt(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(mm(this,u?i:d,a,r,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var y=d<o;if(y!==this._inv){var E=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(y?-1:1)/E:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!r&&!p&&(Zn(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;S&&S.render(i<0?i:S._dur*S._ease(d/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&ed(this,i,r,a),Zn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&Zn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&ed(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ls(this,1),!r&&!(u&&!o)&&(h||o||m)&&(Zn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,a,o,l){vo||On.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||vd(this,c),u=this._ease(c/this._dur),KM(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(nu(this,0),this.parent||dm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?uo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Cs&&Cs.vars.overwrite!==!0)._first||uo(this),this.parent&&a!==this.timeline.totalDuration()&&jr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?ai(i):o,c=this._ptLookup,u=this._pt,h,d,f,g,x,p,m;if((!r||r==="all")&&AM(o,l))return r==="all"&&(this._pt=0),uo(this);for(h=this._op=this._op||[],r!=="all"&&(rn(r)&&(x={},In(r,function(v){return x[v]=1}),r=x),r=jM(o,r)),m=o.length;m--;)if(~l.indexOf(o[m])){d=c[m],r==="all"?(h[m]=r,g=d,f={}):(f=h[m]=h[m]||{},g=r);for(x in g)p=d&&d[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&eu(this,p,"_pt"),delete d[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&u&&uo(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return po(1,arguments)},e.delayedCall=function(i,r,a,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,r,a){return po(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,a){return Wt.killTweensOf(i,r,a)},e})(yo);Kn(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});In("staggerTo,staggerFrom,staggerFromTo",function(s){Kt[s]=function(){var e=new bn,t=td.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var yd=function(e,t,n){return e[t]=n},Cm=function(e,t,n){return e[t](n)},eS=function(e,t,n,i){return e[t](i.fp,n)},tS=function(e,t,n){return e.setAttribute(t,n)},iu=function(e,t){return Zt(e[t])?Cm:jc(e[t])&&e.setAttribute?tS:yd},Pm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},nS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Md=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Sd=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},iS=function(e,t,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(e,t,n),r=a},sS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?eu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},rS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},bd=function(e){for(var t=e._pt,n,i,r,a;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=r},Ln=(function(){function s(t,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||Pm,this.d=l||this,this.set=c||yd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=rS,this.m=n,this.mt=r,this.tween=i},s})();In(hd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ud[s]=1});Jn.TweenMax=Jn.TweenLite=Kt;Jn.TimelineLite=Jn.TimelineMax=bn;Wt=new bn({sortChildren:!1,defaults:go,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});zn.stringFilter=md;var rr=[],Wc={},aS=[],tm=0,oS=0,Zh=function(e){return(Wc[e]||aS).map(function(t){return t()})},Mo=function(){var e=Date.now(),t=[];e-tm>2&&(Zh("matchMediaInit"),rr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=Oi.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Zh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),tm=e,Zh("matchMedia"))},Im=(function(){function s(t,n){this.selector=n&&nd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=oS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Zt(n)&&(r=i,i=n,n=Zt);var a=this,o=function(){var c=zt,u=a.selector,h;return c&&c!==a&&c.data.push(a),r&&(a.selector=nd(r)),zt=a,h=i.apply(a,arguments),Zt(h)&&a._r.push(h),zt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,n===Zt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=zt;zt=null,n(this),zt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=rr.length;a--;)rr[a].id===this.id&&rr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Mo):o.removeEventListener("change",Mo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),lS=(function(){function s(t){this.contexts=[],this.scope=t,zt&&zt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){zi(n)||(n={matches:n});var a=new Im(0,r||this.scope),o=a.conditions={},l,c,u;zt&&!a.selector&&(a.selector=zt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Oi.matchMedia(n[c]),l&&(rr.indexOf(a)<0&&rr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Mo):l.addEventListener("change",Mo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Kc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Em(i)})},timeline:function(e){return new bn(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,n,i){rn(e)&&(e=ai(e)[0]);var r=Is(e||{}).get,a=n?hm:um;return n==="native"&&(n=""),e&&(t?a((Fn[t]&&Fn[t].get||r)(e,t,n,i)):function(o,l,c){return a((Fn[o]&&Fn[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=ai(e),e.length>1){var i=e.map(function(u){return Tn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var a=Fn[t],o=Is(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;Zr._pt=0,h.init(e,n?u+n:u,Zr,0,[e]),h.render(1,h),Zr._pt&&Sd(1,Zr)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=Tn.to(e,Kn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(t,l,c,u)};return a.tween=r,a},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=sr(e.ease,go.ease)),Jp(go,e||{})},config:function(e){return Jp(zn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Fn[o]&&!Jn[o]&&_o(t+" effect requires "+o+" plugin.")}),Xh[t]=function(o,l,c){return n(ai(o),Kn(l||{},r),c)},a&&(bn.prototype[t]=function(o,l,c){return this.add(Xh[t](o,zi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){bt[e]=sr(t)},parseEase:function(e,t){return arguments.length?sr(e,t):bt},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new bn(e),i,r;for(n.smoothChildTiming=Bn(e.smoothChildTiming),Wt.remove(n),n._dp=0,n._time=n._tTime=Wt._time,i=Wt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Bi(n,i,i._start-i._delay),i=r;return Bi(Wt,n,0),n},context:function(e,t){return e?new Im(e,t):zt},matchMedia:function(e){return new lS(e)},matchMediaRefresh:function(){return rr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Mo()},addEventListener:function(e,t){var n=Wc[e]||(Wc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Wc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:zM,wrapYoyo:kM,distribute:xm,random:ym,snap:vm,normalize:BM,getUnit:gn,clamp:NM,splitColor:Tm,toArray:ai,selector:nd,mapRange:Sm,pipe:FM,unitize:OM,interpolate:GM,shuffle:_m},install:am,effects:Xh,ticker:On,updateRoot:bn.updateRoot,plugins:Fn,globalTimeline:Wt,core:{PropTween:Ln,globals:om,Tween:Kt,Timeline:bn,Animation:yo,getCache:Is,_removeLinkedListItem:eu,reverting:function(){return mn},context:function(e){return e&&zt&&(zt.data.push(e),e._ctx=zt),zt},suppressOverwrites:function(e){return rd=e}}};In("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Kc[s]=Kt[s]});On.add(bn.updateRoot);Zr=Kc.to({},{duration:0});var cS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},uS=function(e,t){var n=e._targets,i,r,a;for(i in t)for(r=n.length;r--;)a=e._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=cS(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[r],i))},Jh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(rn(r)&&(l={},In(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}uS(o,r)}}}},Tn=Kc.registerPlugin({name:"attr",init:function(e,t,n,i,r){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Jh("roundProps",id),Jh("modifiers"),Jh("snap",vm))||Kc;Kt.version=bn.version=Tn.version="3.15.1";rm=1;ad()&&Qr();var hS=bt.Power0,dS=bt.Power1,fS=bt.Power2,pS=bt.Power3,mS=bt.Power4,gS=bt.Linear,_S=bt.Quad,xS=bt.Cubic,vS=bt.Quart,yS=bt.Quint,MS=bt.Strong,SS=bt.Elastic,bS=bt.Back,ES=bt.SteppedEase,TS=bt.Bounce,wS=bt.Sine,AS=bt.Expo,RS=bt.Circ;var Lm,Ns,na,Cd,dr,CS,Dm,Pd,PS=function(){return typeof window<"u"},ls={},hr=180/Math.PI,ia=Math.PI/180,ta=Math.atan2,Nm=1e8,Id=/([A-Z])/g,IS=/(left|right|width|margin|padding|x)/i,LS=/[\s,\(]\S/,ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Td=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},DS=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},NS=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},US=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},FS=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Hm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},OS=function(e,t,n){return e.style[t]=n},BS=function(e,t,n){return e.style.setProperty(t,n)},zS=function(e,t,n){return e._gsap[t]=n},kS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},GS=function(e,t,n,i,r){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},HS=function(e,t,n,i,r){var a=e._gsap;a[t]=n,a.renderTransform(r,a)},Xt="transform",kn=Xt+"Origin",VS=function s(e,t){var n=this,i=this.target,r=i.style,a=i._gsap;if(e in ls&&r){if(this.tfm=this.tfm||{},e!=="transform")e=ki[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=os(i,o)}):this.tfm[e]=a.x?a[e]:os(i,e),e===kn&&(this.tfm.zOrigin=a.zOrigin);else return ki.transform.split(",").forEach(function(o){return s.call(n,o,t)});if(this.props.indexOf(Xt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(kn,t,"")),e=Xt}(r||t)&&this.props.push(e,t,r[e])},Wm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},WS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,a;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Id,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Pd(),(!r||!r.isStart)&&!n[Xt]&&(Wm(n),i.zOrigin&&n[kn]&&(n[kn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Xm=function(e,t){var n={target:e,props:[],revert:WS,save:VS};return e._gsap||Tn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},qm,wd=function(e,t){var n=Ns.createElementNS?Ns.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ns.createElement(e);return n&&n.style?n:Ns.createElement(e)},jn=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Id,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,sa(t)||t,1)||""},Um="O,Moz,ms,Ms,Webkit".split(","),sa=function(e,t,n){var i=t||dr,r=i.style,a=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Um[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Um[a]:"")+e},Ad=function(){PS()&&window.document&&(Lm=window,Ns=Lm.document,na=Ns.documentElement,dr=wd("div")||{style:{}},CS=wd("div"),Xt=sa(Xt),kn=Xt+"Origin",dr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",qm=!!sa("perspective"),Pd=Tn.core.reverting,Cd=1)},Fm=function(e){var t=e.ownerSVGElement,n=wd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),na.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),na.removeChild(n),r},Om=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},$m=function(e){var t,n;try{t=e.getBBox()}catch{t=Fm(e),n=1}return t&&(t.width||t.height)||n||(t=Fm(e)),t&&!t.width&&!t.x&&!t.y?{x:+Om(e,["x","cx","x1"])||0,y:+Om(e,["y","cy","y1"])||0,width:0,height:0}:t},Ym=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&$m(e))},Fs=function(e,t){if(t){var n=e.style,i;t in ls&&t!==kn&&(t=Xt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Id,"-$1").toLowerCase())):n.removeAttribute(t)}},Us=function(e,t,n,i,r,a){var o=new Ln(e._pt,t,n,0,1,a?Vm:Hm);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Bm={deg:1,rad:1,turn:1},XS={grid:1,flex:1},Os=function s(e,t,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=dr.style,l=IS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",g,x,p,m;if(i===a||!r||Bm[i]||Bm[a])return r;if(a!=="px"&&!d&&(r=s(e,t,n,"px")),m=e.getCTM&&Ym(e),(f||a==="%")&&(ls[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],Jt(f?r/g*h:r/100*g);if(o[l?"width":"height"]=h+(d?a:i),x=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Ns||!x.appendChild)&&(x=Ns.body),p=x._gsap,p&&f&&p.width&&l&&p.time===On.time&&!p.uncache)return Jt(r/p.width*h);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,g=e[u],v?e.style[t]=v:Fs(e,t)}else(f||a==="%")&&!XS[jn(x,"display")]&&(o.position=jn(e,"position")),x===e&&(o.position="static"),x.appendChild(dr),g=dr[u],x.removeChild(dr),o.position="absolute";return l&&f&&(p=Is(x),p.time=On.time,p.width=x[u]),Jt(d?g*r/h:g&&r?h/g*r:0)},os=function(e,t,n,i){var r;return Cd||Ad(),t in ki&&t!=="transform"&&(t=ki[t],~t.indexOf(",")&&(t=t.split(",")[0])),ls[t]&&t!=="transform"?(r=To(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ru(jn(e,kn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=su[t]&&su[t](e,t,n)||jn(e,t)||fd(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Os(e,t,r,n)+n:r},qS=function(e,t,n,i){if(!n||n==="none"){var r=sa(t,e,1),a=r&&jn(e,r,1);a&&a!==n?(t=r,n=a):t==="borderColor"&&(n=jn(e,"borderTopColor"))}var o=new Ln(this._pt,e.style,t,0,1,Md),l=0,c=0,u,h,d,f,g,x,p,m,v,S,y,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=jn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=e.style[t],e.style[t]=i,i=jn(e,t)||i,x?e.style[t]=x:Fs(e,t)),u=[n,i],md(u),n=u[0],i=u[1],d=n.match(ar)||[],E=i.match(ar)||[],E.length){for(;h=ar.exec(i);)p=h[0],v=i.substring(l,h.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(x=d[c++]||"")&&(f=parseFloat(x)||0,y=x.substr((f+"").length),p.charAt(1)==="="&&(p=or(f,p)+y),m=parseFloat(p),S=p.substr((m+"").length),l=ar.lastIndex-S.length,S||(S=S||zn.units[t]||y,l===i.length&&(i+=S,o.e+=S)),y!==S&&(f=Os(e,t,x,S)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:m-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Vm:Hm;return ld.test(i)&&(o.e=0),this._pt=o,o},zm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$S=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=zm[n]||n,t[1]=zm[i]||i,t.join(" ")},YS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],ls[o]&&(l=1,o=o==="transformOrigin"?kn:Xt),Fs(n,o);l&&(Fs(n,Xt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",To(n,1),a.uncache=1,Wm(i)))}},su={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var a=e._pt=new Ln(e._pt,t,n,0,0,YS);return a.u=i,a.pr=-10,a.tween=r,e._props.push(n),1}}},Eo=[1,0,0,1,0,0],Zm={},Jm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},km=function(e){var t=jn(e,Xt);return Jm(t)?Eo:t.substr(7).match(od).map(Jt)},Ld=function(e,t){var n=e._gsap||Is(e),i=e.style,r=km(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Eo:r):(r===Eo&&!e.offsetParent&&e!==na&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,na.appendChild(e)),r=km(e),l?i.display=l:Fs(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):na.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Rd=function(e,t,n,i,r,a){var o=e._gsap,l=r||Ld(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,d=o.yOffset||0,f=l[0],g=l[1],x=l[2],p=l[3],m=l[4],v=l[5],S=t.split(" "),y=parseFloat(S[0])||0,E=parseFloat(S[1])||0,b,_,M,A;n?l!==Eo&&(_=f*p-g*x)&&(M=y*(p/_)+E*(-x/_)+(x*v-p*m)/_,A=y*(-g/_)+E*(f/_)-(f*v-g*m)/_,y=M,E=A):(b=$m(e),y=b.x+(~S[0].indexOf("%")?y/100*b.width:y),E=b.y+(~(S[1]||S[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&o.smooth?(m=y-c,v=E-u,o.xOffset=h+(m*f+v*x)-m,o.yOffset=d+(m*g+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[kn]="0px 0px",a&&(Us(a,o,"xOrigin",c,y),Us(a,o,"yOrigin",u,E),Us(a,o,"xOffset",h,o.xOffset),Us(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+E)},To=function(e,t){var n=e._gsap||new gd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=jn(e,kn)||"0",u,h,d,f,g,x,p,m,v,S,y,E,b,_,M,A,R,I,D,P,B,W,k,V,j,H,Y,_e,xe,We,$,ve;return u=h=d=x=p=m=v=S=y=0,f=g=1,n.svg=!!(e.getCTM&&Ym(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Xt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xt]!=="none"?l[Xt]:"")),i.scale=i.rotate=i.translate="none"),_=Ld(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",V=""):V=!t&&e.getAttribute("data-svg-origin"),Rd(e,V||c,!!V||n.originIsAbsolute,n.smooth!==!1,_)),E=n.xOrigin||0,b=n.yOrigin||0,_!==Eo&&(I=_[0],D=_[1],P=_[2],B=_[3],u=W=_[4],h=k=_[5],_.length===6?(f=Math.sqrt(I*I+D*D),g=Math.sqrt(B*B+P*P),x=I||D?ta(D,I)*hr:0,v=P||B?ta(P,B)*hr+x:0,v&&(g*=Math.abs(Math.cos(v*ia))),n.svg&&(u-=E-(E*I+b*P),h-=b-(E*D+b*B))):(ve=_[6],We=_[7],Y=_[8],_e=_[9],xe=_[10],$=_[11],u=_[12],h=_[13],d=_[14],M=ta(ve,xe),p=M*hr,M&&(A=Math.cos(-M),R=Math.sin(-M),V=W*A+Y*R,j=k*A+_e*R,H=ve*A+xe*R,Y=W*-R+Y*A,_e=k*-R+_e*A,xe=ve*-R+xe*A,$=We*-R+$*A,W=V,k=j,ve=H),M=ta(-P,xe),m=M*hr,M&&(A=Math.cos(-M),R=Math.sin(-M),V=I*A-Y*R,j=D*A-_e*R,H=P*A-xe*R,$=B*R+$*A,I=V,D=j,P=H),M=ta(D,I),x=M*hr,M&&(A=Math.cos(M),R=Math.sin(M),V=I*A+D*R,j=W*A+k*R,D=D*A-I*R,k=k*A-W*R,I=V,W=j),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,m=180-m),f=Jt(Math.sqrt(I*I+D*D+P*P)),g=Jt(Math.sqrt(k*k+ve*ve)),M=ta(W,k),v=Math.abs(M)>2e-4?M*hr:0,y=$?1/($<0?-$:$):0),n.svg&&(V=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Jm(jn(e,Xt)),V&&e.setAttribute("transform",V))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Jt(f),n.scaleY=Jt(g),n.rotation=Jt(x)+o,n.rotationX=Jt(p)+o,n.rotationY=Jt(m)+o,n.skewX=v+o,n.skewY=S+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[kn]=ru(c)),n.xOffset=n.yOffset=0,n.force3D=zn.force3D,n.renderTransform=n.svg?JS:qm?Km:ZS,n.uncache=0,n},ru=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ed=function(e,t,n){var i=gn(t);return Jt(parseFloat(t)+parseFloat(Os(e,"x",n+"px",i)))+i},ZS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Km(e,t)},cr="0deg",bo="0px",ur=") ",Km=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,x=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,S=n.zOrigin,y="",E=m==="auto"&&e&&e!==1||m===!0;if(S&&(h!==cr||u!==cr)){var b=parseFloat(u)*ia,_=Math.sin(b),M=Math.cos(b),A;b=parseFloat(h)*ia,A=Math.cos(b),a=Ed(v,a,_*A*-S),o=Ed(v,o,-Math.sin(b)*-S),l=Ed(v,l,M*A*-S+S)}p!==bo&&(y+="perspective("+p+ur),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(E||a!==bo||o!==bo||l!==bo)&&(y+=l!==bo||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ur),c!==cr&&(y+="rotate("+c+ur),u!==cr&&(y+="rotateY("+u+ur),h!==cr&&(y+="rotateX("+h+ur),(d!==cr||f!==cr)&&(y+="skew("+d+", "+f+ur),(g!==1||x!==1)&&(y+="scale("+g+", "+x+ur),v.style[Xt]=y||"translate(0, 0)"},JS=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,x=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,S=parseFloat(a),y=parseFloat(o),E,b,_,M,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ia,c*=ia,E=Math.cos(l)*h,b=Math.sin(l)*h,_=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(u*=ia,A=Math.tan(c-u),A=Math.sqrt(1+A*A),_*=A,M*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),E*=A,b*=A)),E=Jt(E),b=Jt(b),_=Jt(_),M=Jt(M)):(E=h,M=d,b=_=0),(S&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(S=Os(f,"x",a,"px"),y=Os(f,"y",o,"px")),(g||x||p||m)&&(S=Jt(S+g-(g*E+x*_)+p),y=Jt(y+x-(g*b+x*M)+m)),(i||r)&&(A=f.getBBox(),S=Jt(S+i/100*A.width),y=Jt(y+r/100*A.height)),A="matrix("+E+","+b+","+_+","+M+","+S+","+y+")",f.setAttribute("transform",A),v&&(f.style[Xt]=A)},KS=function(e,t,n,i,r){var a=360,o=rn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?hr:1),c=l-i,u=i+c+"deg",h,d;return o&&(h=r.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*Nm)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*Nm)%a-~~(c/a)*a)),e._pt=d=new Ln(e._pt,t,n,i,c,DS),d.e=u,d.u="deg",e._props.push(n),d},Gm=function(e,t){for(var n in t)e[n]=t[n];return e},jS=function(e,t,n){var i=Gm({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,h,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Xt]=t,o=To(n,1),Fs(n,Xt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xt],a[Xt]=t,o=To(n,1),a[Xt]=c);for(l in ls)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=gn(c),g=gn(u),h=f!==g?Os(n,l,c,g):parseFloat(c),d=parseFloat(u),e._pt=new Ln(e._pt,o,l,h,d-h,Td),e._pt.u=g||0,e._props.push(l));Gm(o,i)};In("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",a=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?s+o:"border"+o+s});su[e>1?"border"+s:s]=function(o,l,c,u,h){var d,f;if(arguments.length<4)return d=a.map(function(g){return os(o,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},a.forEach(function(g,x){return f[g]=d[x]=d[x]||d[(x-1)/2|0]}),o.init(l,f,h)}});var Dd={name:"css",register:Ad,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var a=this._props,o=e.style,l=n.vars.startAt,c,u,h,d,f,g,x,p,m,v,S,y,E,b,_,M,A;Cd||Ad(),this.styles=this.styles||Xm(e),M=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(Fn[x]&&xd(x,t,n,i,e,r)))){if(f=typeof u,g=su[x],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=ea(u)),g)g(this,e,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",rs.lastIndex=0,rs.test(c)||(p=gn(c),m=gn(u),m?p!==m&&(c=Os(e,x,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,i,r,0,0,x),a.push(x),M.push(x,0,o[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,e,r):l[x],rn(c)&&~c.indexOf("random(")&&(c=ea(c)),gn(c+"")||c==="auto"||(c+=zn.units[x]||gn(os(e,x))||""),(c+"").charAt(1)==="="&&(c=os(e,x))):c=os(e,x),d=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),x in ki&&(x==="autoAlpha"&&(d===1&&os(e,"visibility")==="hidden"&&h&&(d=0),M.push("visibility",0,o.visibility),Us(this,o,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),x!=="scale"&&x!=="transform"&&(x=ki[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in ls,S){if(this.styles.save(x),A=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=jn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=jn(e,"perspective"),R?e.style.perspective=R:Fs(e,"perspective")}h=parseFloat(u)}if(y||(E=e._gsap,E.renderTransform&&!t.parseTransform||To(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,y=this._pt=new Ln(this._pt,o,Xt,0,1,E.renderTransform,E,0,-1),y.dep=1),x==="scale")this._pt=new Ln(this._pt,E,"scaleY",E.scaleY,(v?or(E.scaleY,v+h):h)-E.scaleY||0,Td),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(kn,0,o[kn]),u=$S(u),E.svg?Rd(e,u,0,b,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Us(this,E,"zOrigin",E.zOrigin,m),Us(this,o,x,ru(c),ru(u)));continue}else if(x==="svgOrigin"){Rd(e,u,1,b,0,this);continue}else if(x in Zm){KS(this,E,x,d,v?or(d,v+u):u);continue}else if(x==="smoothOrigin"){Us(this,E,"smooth",E.smooth,u);continue}else if(x==="force3D"){E[x]=u;continue}else if(x==="transform"){jS(this,u,e);continue}}else x in o||(x=sa(x)||x);if(S||(h||h===0)&&(d||d===0)&&!LS.test(u)&&x in o)p=(c+"").substr((d+"").length),h||(h=0),m=gn(u)||(x in zn.units?zn.units[x]:p),p!==m&&(d=Os(e,x,c,m)),this._pt=new Ln(this._pt,S?E:o,x,d,(v?or(d,v+h):h)-d,!S&&(m==="px"||x==="zIndex")&&t.autoRound!==!1?FS:Td),this._pt.u=m||0,S&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=US):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=NS);else if(x in o)qS.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,i,r);else if(x!=="parseTransform"){Qc(x,u);continue}S||(x in o?M.push(x,0,o[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,c||e[x])),a.push(x)}}_&&bd(this)},render:function(e,t){if(t.tween._time||!Pd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:os,aliases:ki,getSetter:function(e,t,n){var i=ki[t];return i&&i.indexOf(",")<0&&(t=i),t in ls&&t!==kn&&(e._gsap.x||os(e,"x"))?n&&Dm===n?t==="scale"?kS:zS:(Dm=n||{})&&(t==="scale"?GS:HS):e.style&&!jc(e.style[t])?OS:~t.indexOf("-")?BS:iu(e,t)},core:{_removeProperty:Fs,_getMatrix:Ld}};Tn.utils.checkPrefix=sa;Tn.core.getStyleSaver=Xm;(function(s,e,t,n){var i=In(s+","+e+","+t,function(r){ls[r]=1});In(e,function(r){zn.units[r]="deg",Zm[r]=1}),ki[i[13]]=s+","+e,In(n,function(r){var a=r.split(":");ki[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");In("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){zn.units[s]="px"});Tn.registerPlugin(Dd);var an=Tn.registerPlugin(Dd)||Tn,AT=an.core.Tween;var wo=new z;function oi(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;wo.copy(e),wo[n]=0,wo.normalize();let c=.5*a/(a+o),u=1-wo.angleTo(s)/l;return Math.sign(wo[t])===1?u*c:o/(a+o)+c+c*(1-u)}var au=class s extends vs{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new z,p=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[v+0]=oi(x,c,"z","y",r,n),f[v+1]=1-oi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-oi(x,c,"z","y",r,n),f[v+1]=1-oi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-oi(x,c,"x","z",r,e),f[v+1]=oi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-oi(x,c,"x","z",r,e),f[v+1]=1-oi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-oi(x,c,"x","y",r,e),f[v+1]=1-oi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=oi(x,c,"x","y",r,e),f[v+1]=1-oi(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function ou(s=1){let e=s>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function li(s,e,t){return Math.max(e,Math.min(t,s))}function QS(s,e,t){return s+(e-s)*t}function Ao(s,e,t,n){return QS(s,e,1-Math.exp(-t*n))}function Q(s,e={}){return new Ms({color:s,roughness:.82,metalness:0,...e})}function Gi(s,e={}){return new Ct({color:s,...e})}function Se(s,e,t,n=.08,i=3){return new au(s,e,t,i,Math.min(n,s/2,e/2,t/2))}function L(s,e,t,n={}){let i=new un(e,t),{pos:r,rot:a,scale:o,cast:l,receive:c,name:u}=n;return r&&i.position.set(r[0],r[1],r[2]),a&&i.rotation.set(a[0],a[1],a[2]),o&&(Array.isArray(o)?i.scale.set(o[0],o[1],o[2]):i.scale.setScalar(o)),l!==void 0&&(i.castShadow=l),c!==void 0&&(i.receiveShadow=c),u&&(i.name=u),s.add(i),i}function tt(s,e={}){let t=new Ji,{pos:n,rot:i,scale:r,name:a}=e;return n&&t.position.set(n[0],n[1],n[2]),i&&t.rotation.set(i[0],i[1],i[2]),r!==void 0&&(Array.isArray(r)?t.scale.set(r[0],r[1],r[2]):t.scale.setScalar(r)),a&&(t.name=a),s&&s.add(t),t}function Qn(s,e,t,n,i){let r=new tn;return r.name="anchor:"+e,r.position.set(t,n,i),s.add(r),r}function fr(s="rgba(255,255,255,1)",e="rgba(255,255,255,0)",t=128){let n=document.createElement("canvas");n.width=n.height=t;let i=n.getContext("2d"),r=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);r.addColorStop(0,s),r.addColorStop(.35,s),r.addColorStop(1,e),i.fillStyle=r,i.fillRect(0,0,t,t);let a=new Ys(n);return a.colorSpace=en,a}function Nd(s,e,t=30,n=new z(1,0,0)){let i=new ys(s.map(u=>new z(u[0],u[1],u[2]))),r=[],a=[],o=[],l=n.clone().normalize();for(let u=0;u<=t;u++){let h=u/t,d=i.getPoint(h),f=typeof e=="function"?e(h):e,g=l.clone().multiplyScalar(f*.5);if(r.push(d.x-g.x,d.y-g.y,d.z-g.z),r.push(d.x+g.x,d.y+g.y,d.z+g.z),a.push(0,h,1,h),u<t){let x=u*2;o.push(x,x+1,x+2,x+1,x+3,x+2)}}let c=new Bt;return c.setAttribute("position",new xt(r,3)),c.setAttribute("uv",new xt(a,2)),c.setIndex(o),c.computeVertexNormals(),c}function jm(s,e,t,n="y",i=1){let r=s.attributes.position,a=new Float32Array(r.count*3),o=new Ye(e),l=new Ye(t),c=1/0,u=-1/0;for(let d=0;d<r.count;d++){let f=r.getComponent(d,n==="x"?0:n==="z"?2:1);c=Math.min(c,f),u=Math.max(u,f)}let h=new Ye;for(let d=0;d<r.count;d++){let f=r.getComponent(d,n==="x"?0:n==="z"?2:1),g=Math.pow(li((f-c)/(u-c||1),0,1),i);h.copy(o).lerp(l,g),a[d*3]=h.r,a[d*3+1]=h.g,a[d*3+2]=h.b}return s.setAttribute("color",new hn(a,3)),s}function Qm(){let s=tt(null,{name:"sky"}),e={uTop:{value:new Ye("#5aa7e0")},uMid:{value:new Ye("#a9d9f2")},uBottom:{value:new Ye("#ffdcb8")}},t=new un(new lt(110,32,20),new Nn({side:fn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBottom;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, -1.0, 1.0);
          vec3 col = mix(uBottom, uMid, smoothstep(-0.08, 0.28, h));
          col = mix(col, uTop, smoothstep(0.22, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }`}));t.renderOrder=-10,s.add(t);let n=380,i=new Float32Array(n*3),r=7,a=()=>(r=r*16807%2147483647,r/2147483647);for(let I=0;I<n;I++){let D=a()*Math.PI*2,P=Math.asin(.05+a()*.95),B=100;i[I*3]=Math.cos(P)*Math.cos(D)*B,i[I*3+1]=Math.sin(P)*B,i[I*3+2]=Math.cos(P)*Math.sin(D)*B}let o=new Bt;o.setAttribute("position",new hn(i,3));let l=new xs({size:1.5,map:fr("rgba(255,255,255,1)","rgba(255,255,255,0)",32),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,color:16774876,blending:xi,fog:!1}),c=new $s(o,l);c.frustumCulled=!1,s.add(c);let u=new z(-.46,.5,-.73).normalize(),h=new z(.42,.46,-.78).normalize(),d=fr("rgba(255,248,220,1)","rgba(255,240,200,0)",256),f=tt(s);f.position.copy(u.clone().multiplyScalar(92));let g=L(f,new dn(60,60),new Ct({map:d,transparent:!0,opacity:.85,depthWrite:!1,depthTest:!1,fog:!1,blending:xi}),{cast:!1,receive:!1});g.renderOrder=-8;let x=L(f,new Yt(9,40),Gi(16774358,{depthWrite:!1,depthTest:!1,fog:!1}),{cast:!1,receive:!1});x.renderOrder=-7,f.lookAt(0,0,0),L(f,new Yt(3.4,28),Gi(16771509,{transparent:!0,opacity:.55,depthWrite:!1,depthTest:!1,fog:!1}),{pos:[-2.4,1.8,.1],cast:!1,receive:!1});let p=tt(s);p.position.copy(h.clone().multiplyScalar(92)),p.lookAt(0,0,0);let m=L(p,new dn(34,34),new Ct({map:fr("rgba(200,214,255,1)","rgba(200,214,255,0)",128),transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1,blending:xi}),{cast:!1,receive:!1});m.renderOrder=-8;let v=L(p,new Yt(6,36),Gi(16775396,{transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}),{cast:!1,receive:!1});v.renderOrder=-7;let S=Gi(15327174,{transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1});[[-1.6,1.2,1.5],[1.8,-.6,1],[-.4,-2.2,.8],[2.2,2,.7]].forEach(([I,D,P])=>{let B=L(p,new Yt(P,16),S,{pos:[I,D,.05],cast:!1,receive:!1});B.renderOrder=-6});let y=new Ye("#5aa7e0"),E=new Ye("#a9d9f2"),b=new Ye("#ffdcb8"),_=new Ye("#101636"),M=new Ye("#2a2f6b"),A=new Ye("#6a4b86");function R(I){let D=1-I;e.uTop.value.copy(_).lerp(y,I),e.uMid.value.copy(M).lerp(E,I),e.uBottom.value.copy(A).lerp(b,I),l.opacity=Math.pow(D,1.4),f.visible=I>.03,g.material.opacity=.85*I,x.material.opacity=I,p.visible=D>.03,m.material.opacity=.8*D,v.material.opacity=D,S.opacity=D*.6,c.rotation.y=(1-I)*0}return{group:s,setDayFactor:R,update(I,D){c.rotation.y=D*.004,g.rotation.z=D*.02}}}var wn={hemiSky:14282751,hemiGround:12560270,hemi:1.05,sun:16773327,sunIntensity:2.35,windowEmissive:.55,windowColor:16770990,lantern:.9,fireflies:0,cloud:16775664,rockWarm:16777215},Hi={hemiSky:7305688,hemiGround:3813720,hemi:.62,sun:10466303,sunIntensity:1.05,windowEmissive:2.4,windowColor:16765315,lantern:2.8,fireflies:1,cloud:9080772,rockWarm:9410262};function e1(s,e,t){let n=tt(),i=Q(9133637,{roughness:.95}),r=L(n,new Qe(.17,.26,1.5,9),i,{pos:[0,.75,0],cast:!0,receive:!0});r.rotation.z=(s()-.5)*.09;let a=tt(n,{pos:[0,1.5,0]}),o=t.map(c=>Q(c,{roughness:.95,flatShading:!0}));return[{g:new Ht(.95,1),m:0,p:[0,.55,0],s:[1.05,.95,1]},{g:new Ht(.72,1),m:1,p:[.65,.42,.18],s:[1,.95,1]},{g:new Ht(.7,1),m:2,p:[-.6,.36,.1],s:[1,.95,1]},{g:new Ht(.62,1),m:1,p:[-.05,1.02,-.2],s:[1.05,.9,1]}].forEach(c=>{L(a,c.g,o[c.m],{pos:c.p,scale:c.s,cast:!0,receive:!0}).rotation.set(s()*3,s()*3,s()*3)}),n.scale.setScalar(e),{tree:n,canopyPivot:a,trunk:r}}function e0(s,e,t=1,n=5){let i=tt();for(let r=0;r<n;r++){let a=new Ht(.9+s()*.55,2),o=L(i,a,e,{pos:[(r-(n-1)/2)*.95+(s()-.5)*.3,(s()-.5)*.3,(s()-.5)*.6],scale:[1.25,.72,.95],cast:!1,receive:!1});o.rotation.y=s()*3}return L(i,new Ht(1.1,2),e,{pos:[0,-.2,0],scale:[2.4,.42,1.25],cast:!1,receive:!1}),i.scale.setScalar(t),i}function t0(s=1){return new Nn({transparent:!0,depthWrite:!1,side:pn,uniforms:{uTime:{value:0},uSpeed:{value:s},uOpacity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      uniform float uSpeed;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
        float flow = sin(vUv.y * 38.0 + uTime * 7.5 * uSpeed + vUv.x * 5.0) * 0.5 + 0.5;
        float flow2 = sin(vUv.y * 13.0 + uTime * 3.1 * uSpeed + 1.7) * 0.5 + 0.5;
        vec3 col = mix(vec3(0.48, 0.78, 0.94), vec3(0.93, 0.99, 1.0), flow * 0.55 + flow2 * 0.28);
        float bottomFade = 1.0 - smoothstep(0.66, 1.0, vUv.y);
        float topFade = smoothstep(0.0, 0.06, vUv.y);
        float alpha = (0.46 + flow * 0.36) * edge * bottomFade * topFade * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }`})}function n0(s){let{tier:e="high",shadows:t=!0,appearance:n={},reducedMotion:i=!1}=s,r=tt(null,{name:"islandEnv"}),a=tt(r,{name:"islandFloat"}),o=ou(20261),l=new Ks(wn.hemiSky,wn.hemiGround,wn.hemi);r.add(l);let c=new Ts(wn.sun,wn.sunIntensity);if(c.position.set(-6.5,11,7.5),c.castShadow=t,t){let X=e==="high"?2048:1024;c.shadow.mapSize.set(X,X),c.shadow.camera.left=-7.5,c.shadow.camera.right=7.5,c.shadow.camera.top=7.5,c.shadow.camera.bottom=-7.5,c.shadow.camera.near=1,c.shadow.camera.far=32,c.shadow.bias=-6e-4,c.shadow.normalBias=.025}r.add(c);let u=new Ts(11128831,.35);u.position.set(5,3,-6),r.add(u);let h=[],d=[],f=(X,J,le,De)=>{let Le=new Ye(le),ye=new Ye(De);h.push({obj:X,prop:J,day:Le,night:ye}),X[J].copy(Le)},g=(X,J,le,De)=>{d.push({obj:X,prop:J,day:le,night:De}),X[J]=le},x=Q(11107167,{roughness:1});L(a,new Qe(4.92,4.62,.52,36,2),x,{pos:[0,-.05,0],receive:!0,cast:!1});let p=Q(9420404,{roughness:.96});L(a,new Qe(5.22,5,.28,48,1),p,{pos:[0,.06,0],receive:!0,cast:!1});let m=Q(10340992,{roughness:1});L(a,new Yt(5.03,48),m,{pos:[0,.201,0],rot:[-Math.PI/2,0,0],receive:!0,cast:!1});let v=new Qe(4.62,.42,5.7,15,5,!1);{let X=v.attributes.position;for(let J=0;J<X.count;J++){let le=X.getX(J),De=X.getY(J),Le=X.getZ(J);if(Math.hypot(le,Le)>.01){let et=Math.atan2(Le,le),Ut=1+.1*Math.sin(et*3+De*1.1)+.055*Math.sin(et*5-De*2);X.setX(J,le*Ut),X.setZ(J,Le*Ut)}}v.computeVertexNormals(),jm(v,12881004,6967934,"y",.85)}let S=Q(16777215,{vertexColors:!0,roughness:.95,flatShading:!0}),y=L(a,v,S,{pos:[0,-3.14,0],cast:!1,receive:!0});y.renderOrder=0;let E=Q(9531532,{roughness:1,flatShading:!0});[[[.9,-5.3,.4],.65],[[-1,-5,-.4],.5],[[.1,-5.75,-.5],.42],[[2.4,-4,1.2],.5],[[-2.2,-3.8,-1],.55]].forEach(([X,J])=>{L(a,new Ht(1,0),E,{pos:X,scale:[J*.8,J*1.35,J*.8],cast:!1}).rotation.set(o()*3,o()*3,o()*3)});let _=fr("rgba(255,255,255,0.75)","rgba(255,255,255,0)",128),M=new Ct({map:_,transparent:!0,opacity:.28,depthWrite:!1});[[0,-6.6,0,7.5],[-4,-4.7,2.5,4.2],[4.5,-5,-1.5,4]].forEach(([X,J,le,De])=>{L(a,new dn(1,1),M,{pos:[X,J,le],scale:[De,De*.55,1],rot:[-Math.PI/2,0,0],cast:!1,receive:!1})});let A=tt(a),R=Q(6864088,{roughness:.22,metalness:.05,transparent:!0,opacity:.94});L(A,new Yt(1,42),R,{pos:[3.42,.207,.56],rot:[-Math.PI/2,0,0],scale:[.98,.7,1],receive:!0}),L(A,new Yt(1,36),Gi(10149104,{transparent:!0,opacity:.55}),{pos:[3.3,.212,.49],rot:[-Math.PI/2,0,0],scale:[.55,.34,1]});let I=Q(14139560,{roughness:.95,flatShading:!0});for(let X=0;X<11;X++){let J=.25+X/11*Math.PI*1.65,le=3.42+Math.cos(J)*.98*(.95+o()*.1),De=.56+Math.sin(J)*.72*(.95+o()*.1),Le=.1+o()*.075;L(A,new Ht(Le,0),I,{pos:[le,.25,De],scale:[1.25,.75,1],rot:[o()*3,o()*3,o()*3]})}let D=Q(7316579,{roughness:.9,side:pn});[[3.15,.6,.16],[3.6,.48,.12],[3.4,.78,.1]].forEach(([X,J,le])=>{L(A,new Yt(le,18,.5,Math.PI*1.8),D,{pos:[X,.222,J],rot:[-Math.PI/2,0,o()*3]})}),L(A,new Ht(.055,0),Q(16773878,{roughness:.6}),{pos:[3.15,.27,.6]});let P=t0(1),B=t0(1.35);B.uniforms.uOpacity.value=.6;let W=[[4.05,.225,.86],[4.5,.2,1.02],[4.78,-.25,1.14],[4.9,-1.7,1.2],[4.82,-3.6,1.26],[4.62,-5.15,1.32]],k=L(a,Nd(W,X=>.46+X*.12,34,new z(.85,0,.52)),P,{cast:!1,receive:!1});k.renderOrder=2;let V=L(a,Nd(W.map(([X,J,le])=>[X-.1,J+.01,le-.06]),.14,34,new z(.85,0,.52)),B,{cast:!1,receive:!1});V.renderOrder=3;let j=new Ct({map:_,transparent:!0,opacity:.42,depthWrite:!1});[[4.55,-5.25,1.35,2.6],[5.1,-5.05,1.2,2]].forEach(([X,J,le,De])=>{L(a,new dn(1,1),j,{pos:[X,J,le],scale:[De,De*.55,1],rot:[-Math.PI/2,0,0],cast:!1,receive:!1})});let H=Q(15917250,{roughness:.95});[[-.48,.3,.34,.36],[-.34,.72,.3,.3],[-.05,1.14,.32,.3],[-.32,1.58,.28,.28],[.05,2.02,.32,.3],[.32,2.48,.34,.3],[.42,2.94,.28,.26]].forEach(([X,J,le,De],Le)=>{L(a,new Qe(1,1,.06,17),Le%2?H:Q(15653304,{roughness:.95}),{pos:[X,.225,J],scale:[le,1,De],rot:[0,o()*3,0],receive:!0,cast:!1})});let _e=Q(16770472,{roughness:.4,emissive:16761707,emissiveIntensity:.9});g(_e,"emissiveIntensity",.55,2.6),f(_e,"color",16773320,16766090),[[-.95,.86],[.92,2.24]].forEach(([X,J],le)=>{L(a,new Qe(.035,.045,.52,7),Q(7166544,{roughness:.9}),{pos:[X,.45,J],cast:!0}),L(a,Se(.19,.22,.19,.06),_e,{pos:[X,.79,J],cast:!1}),L(a,new Dn(.17,.13,8),Q(7166544,{roughness:.9}),{pos:[X,.96,J],cast:!0})});let We=new ii(16758887,.9,5.5,2);We.position.set(-.1,1.15,1.5),r.add(We);let $=tt(a,{pos:[0,.2,-1.3]}),ve=Q(16246732,{roughness:.92}),He=Q(14995374,{roughness:.95}),qe=Q(14516321,{roughness:.88}),Ae=Q(12148809,{roughness:.9}),Xe=Q(9265224,{roughness:.9});L($,Se(2.95,2.02,2.2,.16,4),ve,{pos:[0,1.03,0],cast:!0,receive:!0}),L($,Se(3.07,.2,2.32,.08,2),He,{pos:[0,.12,0],cast:!1,receive:!0});let ht=new Zs;ht.moveTo(-1.48,0),ht.lineTo(1.48,0),ht.lineTo(0,1.34),ht.closePath();let Ke=new Va(ht,{depth:.2,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});L($,Ke,ve,{pos:[0,2.02,.92],cast:!0,receive:!0});let rt=L($,Ke,ve,{pos:[0,2.02,-1.12],cast:!1,receive:!0}),it=2.12,de=.735,Re=Math.cos(de)*it*.5,Ne=2.02+Math.sin(de)*it*.5+.02;[-1,1].forEach(X=>{L($,Se(it,.24,2.72,.12,4),qe,{pos:[X*Re,Ne,.02],rot:[0,0,-X*de],cast:!0,receive:!0})});let Ce=L($,new Qe(.14,.14,2.78,14),Ae,{pos:[0,3.4,.02],rot:[Math.PI/2,0,0],cast:!0});Ce.receiveShadow=!0,L($,Se(.4,1.15,.4,.08),Q(13137242,{roughness:.92}),{pos:[.93,2.92,-.48],cast:!0}),L($,Se(.54,.16,.54,.07),Q(11361865,{roughness:.92}),{pos:[.93,3.52,-.48],cast:!0});let Ze=tt($,{name:"door"});Ze.userData.hotspotId="door";let ze=1.13;L(Ze,Se(.88,1.45,.16,.3,4),Xe,{pos:[-.56,.78,ze-.02],cast:!0,receive:!0});let st=Q(4095365,{roughness:.72});L(Ze,Se(.68,1.26,.12,.26,4),st,{pos:[-.56,.73,ze+.06],cast:!0,receive:!0}),L(Ze,Se(.28,.34,.05,.08),Q(5083801,{roughness:.72}),{pos:[-.56,.96,ze+.13],cast:!1});let pt=Q(15975770,{roughness:.35,metalness:.35});L(Ze,new lt(.055,14,12),pt,{pos:[-.32,.72,ze+.16],cast:!0}),L(Ze,Se(1.06,.14,.5,.06),H,{pos:[-.56,.09,ze+.28],cast:!1,receive:!0});let mt=Q(wn.windowColor,{roughness:.45,emissive:16760672,emissiveIntensity:wn.windowEmissive});f(mt,"color",wn.windowColor,Hi.windowColor),g(mt,"emissiveIntensity",wn.windowEmissive,Hi.windowEmissive);let O=.62,F=1.2;L($,Se(.92,.86,.14,.2,3),Q(16313560,{roughness:.85}),{pos:[O,F,1.09],cast:!0,receive:!0}),L($,Se(.7,.64,.08,.14,3),mt,{pos:[O,F,1.165],cast:!1}),L($,Se(.055,.64,.06,.02),Q(15324596,{roughness:.9}),{pos:[O,F,1.2],cast:!1}),L($,Se(.7,.055,.06,.02),Q(15324596,{roughness:.9}),{pos:[O,F,1.2],cast:!1}),L($,Se(1.02,.14,.3,.06),Xe,{pos:[O,.67,1.24],cast:!0});let oe=[16029580,16765304,16167880,16770979];for(let X=0;X<5;X++){let J=O-.34+X*.17;L($,new Qe(.012,.012,.15,5),Q(7183452,{roughness:.9}),{pos:[J,.77,1.25],cast:!1}),L($,new Ht(.07,1),Q(oe[X%4],{roughness:.8}),{pos:[J,.86,1.26],cast:!1})}L($,new Qe(.3,.3,.12,26),Q(16313560,{roughness:.85}),{pos:[0,2.7,1.17],rot:[Math.PI/2,0,0],cast:!1}),L($,new Qe(.22,.22,.1,26),mt,{pos:[0,2.7,1.21],rot:[Math.PI/2,0,0],cast:!1}),L($,Se(.045,.44,.05,.02),Q(15324596,{roughness:.9}),{pos:[0,2.7,1.27],cast:!1}),L($,Se(.44,.045,.05,.02),Q(15324596,{roughness:.9}),{pos:[0,2.7,1.27],cast:!1}),L($,new Qe(.03,.03,.26,6),Q(7166544,{roughness:.9}),{pos:[-1.2,1.94,1.24],rot:[Math.PI/2,0,0],cast:!1}),L($,new lt(.12,14,12),_e,{pos:[-1.2,1.94,1.38],cast:!1});let ce=new ii(16759662,1,6,2);ce.position.set(.55,1.45,-.05),r.add(ce),Qn(a,"door",-.56,1.92,-.05);let be=[{pos:[-3.5,.18,-.95],scale:1.08,colors:[7315304,8565622,9684098]},{pos:[3.62,.18,-1.72],scale:1,colors:[7315304,8829050,10210183]},{pos:[-2.72,.18,2.14],scale:.74,colors:[8235373,9420157,10867085]},{pos:[1.86,.18,-3],scale:.76,colors:[7052136,8434039,9618051]}].map(X=>{let J=e1(o,X.scale,X.colors);return J.tree.position.set(...X.pos),J.tree.rotation.y=o()*6,J.phase=o()*6,a.add(J.tree),J}),ue=tt(a,{name:"mailbox",pos:[-2.35,.2,2.28]});ue.userData.hotspotId="mailbox",ue.rotation.y=.24,L(ue,Se(.13,.95,.13,.04),Xe,{pos:[0,.48,0],cast:!0}),L(ue,Se(.82,.5,.56,.22,4),Q(14908514,{roughness:.75}),{pos:[0,1.08,0],cast:!0}),L(ue,Se(.72,.13,.46,.06),Q(15965570,{roughness:.75}),{pos:[0,1.3,0],cast:!0}),L(ue,Se(.035,.36,.035,.015),Q(15975770,{roughness:.5}),{pos:[.38,1.18,.12],cast:!0}),L(ue,Se(.19,.1,.035,.02),Q(15975770,{roughness:.5}),{pos:[.46,1.33,.12],cast:!0}),L(ue,Se(.34,.045,.045,.02),Q(6113858,{roughness:.8}),{pos:[0,1.04,.29],cast:!1}),Qn(a,"mailbox",-2.35,1.85,2.28);let Pe=tt(a,{name:"radio",pos:[-1.76,.18,.78]});Pe.userData.hotspotId="radio";let C=Q(10909270,{roughness:.95});L(Pe,new Qe(.36,.42,.46,12),C,{pos:[0,.23,0],cast:!0,receive:!0}),L(Pe,new Qe(.37,.37,.05,14),Q(12948591,{roughness:.95}),{pos:[0,.47,0],cast:!1});let T=tt(Pe,{pos:[0,.47,0]});L(T,Se(.68,.46,.3,.11,4),Q(15510856,{roughness:.62}),{pos:[0,.28,0],cast:!0}),L(T,Se(.5,.3,.06,.1),Q(16306815,{roughness:.6}),{pos:[-.03,.3,.15],cast:!1});let q=Q(16773837,{roughness:.5});L(T,new Qe(.115,.115,.04,20),q,{pos:[-.16,.3,.185],rot:[Math.PI/2,0,0],cast:!1}),L(T,new Qe(.06,.06,.045,16),Q(14252888,{roughness:.6}),{pos:[-.16,.3,.2],rot:[Math.PI/2,0,0],cast:!1}),[.16,.28].forEach((X,J)=>L(T,Se(.22,.045,.045,.02),Q(9133887,{roughness:.8}),{pos:[.15,X,.17],cast:!1})),L(T,new lt(.045,12,10),Q(14252888,{roughness:.6}),{pos:[.25,.17,.18],cast:!1});let he=L(T,new Qe(.014,.018,.72,6),Q(7754817,{roughness:.8}),{pos:[.25,.72,-.05],rot:[.15,0,-.26],cast:!0}),ie=Gi(16773312,{transparent:!0,opacity:0}),Ee=L(T,new qn(.2,.016,8,32),ie,{pos:[.06,.92,.05],rot:[0,.4,0],cast:!1}),Ue=L(T,new qn(.29,.012,8,32),ie,{pos:[.06,.98,.05],rot:[0,.4,0],cast:!1});Qn(a,"radio",-1.76,1.72,.78);let se=tt(a,{name:"telescope",pos:[2.28,.2,2.42]});se.userData.hotspotId="telescope",se.rotation.y=-.35;let ae=Q(7756618,{roughness:.88});L(se,new Qe(.035,.05,1.15,7),ae,{pos:[.04,.55,.28],rot:[.32,0,-.06],cast:!0}),L(se,new Qe(.035,.05,1.15,7),ae,{pos:[-.16,.55,0],rot:[-.22,0,.2],cast:!0}),L(se,new Qe(.035,.05,1.15,7),ae,{pos:[.22,.55,-.02],rot:[-.16,0,-.24],cast:!0});let Te=tt(se,{pos:[0,1.22,.02],rot:[0,0,.58]});Te.rotation.z=.6,Te.rotation.y=-.15,L(Te,new Qe(.16,.2,1.05,18),Q(5602744,{roughness:.55}),{pos:[0,0,0],rot:[0,0,Math.PI/2],cast:!0}),L(Te,new Qe(.215,.19,.22,18),Q(15775565,{roughness:.55}),{pos:[.55,0,0],rot:[0,0,Math.PI/2],cast:!0}),L(Te,new Qe(.17,.17,.16,18),Q(3955084,{roughness:.55}),{pos:[-.56,0,0],rot:[0,0,Math.PI/2],cast:!0}),L(Te,new Qe(.07,.07,.2,12),Q(3955084,{roughness:.55}),{pos:[-.68,-.13,0],rot:[0,0,Math.PI/2],cast:!0}),L(Te,new Qe(.035,.035,.38,8),Q(15775565,{roughness:.55}),{pos:[.1,.22,0],cast:!0}),L(se,new lt(.1,14,12),Q(13998653,{roughness:.55}),{pos:[0,1.22,.02],cast:!0}),Qn(a,"telescope",2.3,2.05,2.42);let Ge=tt(a,{pos:[-2.55,.2,.3]});[8154070,15239532,5213589].forEach((X,J)=>{let le=L(Ge,Se(.52-J*.04,.11,.38-J*.02,.03),Q(X,{roughness:.85}),{pos:[J*.03,.06+J*.11,0],rot:[0,J*.25,0],cast:!0});le.receiveShadow=!0});let te=tt(a,{name:"cat",pos:[.86,.22,1.72],rot:[0,-.55,0]});te.userData.hotspotId="cat";let me=Q(15835997,{roughness:.9}),Me=Q(16769213,{roughness:.9}),Oe=Q(4865087,{roughness:.8});L(te,new lt(.3,18,14),me,{pos:[0,.23,0],scale:[1.25,.78,.9],cast:!0}),L(te,new lt(.21,16,12),Me,{pos:[.12,.25,.14],scale:[.9,.75,.6],cast:!1});let Ie=tt(te,{pos:[.33,.36,.16]});L(Ie,new lt(.2,18,14),me,{pos:[0,0,0],scale:[1,.92,.95],cast:!0}),L(Ie,new lt(.1,12,10),Me,{pos:[.1,-.05,.14],scale:[1,.72,.6],cast:!1});let nt=new Dn(.09,.19,4);[-1,1].forEach(X=>{L(Ie,nt,me,{pos:[X*.11,.17,-.01],rot:[0,.6,-X*.18],cast:!0}),L(Ie,new lt(.024,8,8),Oe,{pos:[X*.075,.03,.185],cast:!1})}),L(Ie,new lt(.018,8,8),Q(15764363,{roughness:.7}),{pos:[0,-.015,.205],cast:!1}),[-1,1].forEach(X=>L(Ie,new qn(.03,.008,6,12,Math.PI),Oe,{pos:[X*.075,.04,.185],rot:[0,0,Math.PI],cast:!1}));let ge=tt(te,{pos:[-.34,.2,-.04]});L(ge,new Wn(.055,.32,4,8),me,{pos:[-.14,.03,.02],rot:[0,0,1.2],cast:!0}),L(ge,new lt(.075,10,8),Me,{pos:[-.3,.08,.03],cast:!1}),L(te,new lt(.075,10,8),Me,{pos:[.22,.06,.2],scale:[1.2,.6,1],cast:!1}),L(te,new lt(.075,10,8),Me,{pos:[.1,.065,.26],scale:[1.2,.6,1],cast:!1}),Qn(a,"cat",.86,1.02,1.72);let at=new Dn(.045,.28,3);at.translate(0,.14,0);let $e=e==="low"?70:e==="mid"?130:200,Fe=new Pa(at,Q(7842150,{roughness:.95,flatShading:!0}),$e),ct=new tn,Rt=0,ln=0;for(;Rt<$e&&ln++<3e3;){let X=o()*Math.PI*2,J=2.5+Math.sqrt(o())*2.45,le=Math.cos(X)*J,De=Math.sin(X)*J;if(Math.abs(le+.1)<.45&&De>-.1&&De<3)continue;ct.position.set(le,.2,De),ct.rotation.set(0,o()*3,(o()-.5)*.35);let Le=.7+o()*.75;ct.scale.set(Le,Le,Le),ct.updateMatrix(),Fe.setMatrixAt(Rt++,ct.matrix)}Fe.count=Rt,Fe.instanceMatrix.needsUpdate=!0,Fe.receiveShadow=!0,Fe.frustumCulled=!1,a.add(Fe);let Wi=Q(7644008,{roughness:.95,flatShading:!0}),U=Q(8959865,{roughness:.95,flatShading:!0});[[-3.75,.35,1.15,.62],[-3.2,.3,1.75,.45],[4.15,.32,-.35,.55],[1.25,.28,-3.55,.5],[3.9,.3,2.75,.5],[-1.2,.3,-3.45,.55]].forEach(([X,J,le,De],Le)=>{let ye=tt(a,{pos:[X,J,le]});L(ye,new Ht(De,1),Le%2?Wi:U,{pos:[0,0,0],scale:[1.25,.85,1],cast:!0,receive:!0}),L(ye,new Ht(De*.7,1),Le%2?U:Wi,{pos:[De*.7,-.05,.12],scale:[1.1,.85,1],cast:!0,receive:!0})});let re=[16029580,16765304,16167880,16773336,11770600].map(X=>Q(X,{roughness:.8})),we=Q(7183452,{roughness:.9});for(let X=0;X<16;X++){let J=o()*Math.PI*2,le=2.7+Math.sqrt(o())*2.15,De=Math.cos(J)*le,Le=Math.sin(J)*le,ye=tt(a,{pos:[De,.2,Le]}),et=.18+o()*.16;L(ye,new Qe(.013,.016,et,5),we,{pos:[0,et/2,0],cast:!1}),L(ye,new Ht(.06,1),re[X%re.length],{pos:[0,et+.02,0],cast:!1})}let dt=Q(13285540,{roughness:.95,flatShading:!0});for(let X=0;X<10;X++){let J=o()*Math.PI*2,le=4.55+o()*.35,De=.14+o()*.2;L(a,new Ht(De,0),dt,{pos:[Math.cos(J)*le,.24,Math.sin(J)*le],scale:[1.2,.75,1],rot:[o()*3,o()*3,o()*3],cast:!0,receive:!0})}let gt=[],St=new z(.93,3.68+.2,-.48-1.3);for(let X=0;X<7;X++){let J=new un(new Ht(.17,1),new Ct({color:16775146,transparent:!0,opacity:0,depthWrite:!1}));J.userData.phase=X/7,J.userData.drift=(o()-.5)*.6,a.add(J),gt.push(J)}let qt=e==="low"?16:30,$t=new Float32Array(qt*3),ui=[];for(let X=0;X<qt;X++)ui.push({x:(o()-.5)*9.5,y:.8+o()*3.3,z:(o()-.5)*8-.2,phase:o()*10,speed:.35+o()*.55,amp:.25+o()*.5});let hi=new Bt;hi.setAttribute("position",new hn($t,3));let hs=new xs({size:.22,map:fr("rgba(255,244,184,1)","rgba(255,224,120,0)",64),transparent:!0,opacity:0,depthWrite:!1,blending:xi,sizeAttenuation:!0,color:16771235}),bi=new $s(hi,hs);bi.frustumCulled=!1,r.add(bi);let oa=Q(wn.cloud,{roughness:1});f(oa,"color",wn.cloud,Hi.cloud);let la=tt(r,{name:"clouds"}),pr=[];if(n.show_clouds!==!1){let X=e==="low"?5:8;for(let le=0;le<X;le++){let De=e0(o,oa,.62+o()*.55,4+Math.floor(o()*2)),Le=Math.PI*(.12+le/X*.76+(o()-.5)*.06),ye=11+o()*5;De.position.set(Math.cos(Le)*ye*1.25,1+o()*5.6,-Math.sin(Le)*ye),De.userData={speed:.1+o()*.14,range:2.2,baseX:De.position.x,phase:o()*6,bob:.05+o()*.05},la.add(De),pr.push(De)}let J=e==="low"?12:20;for(let le=0;le<J;le++){let De=e0(o,oa,1+o()*.75,5),Le=le/J*Math.PI*2+o()*.4,ye=6+o()*7.5;De.position.set(Math.cos(Le)*ye*1.15,-9.3+o()*.8,Math.sin(Le)*ye),De.userData={speed:.04+o()*.05,range:2.6,baseX:De.position.x,phase:o()*6,bob:.04,sea:!0},la.add(De),pr.push(De)}}let Po=[];[{pos:[-6.6,1.3,-1.6],s:.75},{pos:[6.7,.2,-2.5],s:.9},{pos:[-5.9,-1.6,2.6],s:.55},{pos:[6.2,-1.2,2.9],s:.6}].forEach((X,J)=>{let le=tt(r,{pos:X.pos,scale:X.s});L(le,new Qe(1.15,.12,1.7,9,3),S,{pos:[0,-.85,0],cast:!1}),le.children[0].material=Q(9925515,{roughness:1,flatShading:!0}),L(le,new Qe(1.25,1.1,.22,18),p,{pos:[0,.03,0],cast:!1}),L(le,new Ht(.42,1),Q(J%2?8565622:9749634,{roughness:.95,flatShading:!0}),{pos:[.1,.5,0],cast:!1}),le.userData={baseY:X.pos[1],phase:o()*6},Po.push(le)});let uu=[Ze,ue,Pe,se,te],ca=!1,w=0,G=1;function ne(X,J){let le=i?J*.35:J;if(i||(a.position.y=Math.sin(le*.55)*.065,a.rotation.z=Math.sin(le*.32)*.006),P.uniforms.uTime.value=le,B.uniforms.uTime.value=le,be.forEach((Le,ye)=>{Le.canopyPivot.rotation.z=Math.sin(le*.9+Le.phase)*.035,Le.canopyPivot.rotation.x=Math.cos(le*.7+Le.phase+ye)*.022}),Ie.position.y=.36+Math.sin(le*1.7)*.012,Ie.rotation.z=Math.sin(le*.6)*.06,ge.rotation.y=Math.sin(le*1.1)*.22,Z(te,le),pr.forEach(Le=>{let ye=Le.userData;Le.position.x+=ye.speed*X*(ye.sea?1:2.2),Le.position.x>ye.baseX+ye.range&&(Le.position.x=ye.baseX-ye.range),Le.position.y+=Math.sin(le*.3+ye.phase)*9e-4*ye.bob*100,Le.rotation.y+=X*.006}),Po.forEach(Le=>{Le.position.y=Le.userData.baseY+Math.sin(le*.8+Le.userData.phase)*.22,Le.rotation.y=Math.sin(le*.3+Le.userData.phase)*.08}),gt.forEach(Le=>{let ye=(le*.14+Le.userData.phase)%1;Le.position.set(St.x+Math.sin(ye*5.2+Le.userData.phase*9)*.24+Le.userData.drift*ye,St.y+ye*2.1,St.z+Math.cos(ye*4.1+Le.userData.phase*7)*.16);let et=.55+ye*2.5;Le.scale.setScalar(et),Le.material.opacity=Math.sin(Math.min(ye,1)*Math.PI)*.55*(1-ye*.35),Le.rotation.set(ye*2,ye*3,ye)}),n.show_fireflies!==!1){let Le=hi.attributes.position;for(let ye=0;ye<qt;ye++){let et=ui[ye];Le.setXYZ(ye,et.x+Math.sin(le*et.speed+et.phase)*et.amp,et.y+Math.sin(le*et.speed*1.4+et.phase*2.1)*.32,et.z+Math.cos(le*et.speed*.85+et.phase*.7)*et.amp)}Le.needsUpdate=!0,hs.opacity=hs.opacity}w+=((ca?1:0)-w)*Math.min(1,X*5),ie.opacity=w*(.45+Math.sin(le*5)*.2);let De=1+w*(.12+Math.sin(le*4.2)*.06);Ee.scale.setScalar(De),Ue.scale.setScalar(1+w*(.2+Math.sin(le*4.2+1)*.08)),Ee.visible=Ue.visible=w>.02,he.rotation.z=-.26+Math.sin(le*2.2)*.015*(.3+w)}function Z(X,J){let le=X.children[0];le&&(le.scale.y=.78*(1+Math.sin(J*1.7)*.022))}function K(X){G=X;for(let le of h)le.obj[le.prop].copy(le.night).lerp(le.day,X);for(let le of d)le.obj[le.prop]=le.night+(le.day-le.night)*X;let J=1-X;l.color.set(wn.hemiSky).lerp(new Ye(Hi.hemiSky),J),l.groundColor.set(wn.hemiGround).lerp(new Ye(Hi.hemiGround),J),l.intensity=Hi.hemi+(wn.hemi-Hi.hemi)*X,c.color.set(wn.sun).lerp(new Ye(Hi.sun),J),c.intensity=Hi.sunIntensity+(wn.sunIntensity-Hi.sunIntensity)*X,u.color.set(11128831).lerp(new Ye(6976767),J),u.intensity=.2+.28*J,ce.intensity=.4+7.5*J,We.intensity=.6+5.5*J,hs.opacity=J*(n.show_fireflies===!1?0:.95),bi.visible=J>.03&&n.show_fireflies!==!1,P.uniforms.uOpacity.value=.92-J*.25,B.uniforms.uOpacity.value=.55-J*.2,S.color.set(16777215).lerp(new Ye(12173567),J*.35)}function ke(X){ca=!!X}function Je(X){te.visible=!!X,X&&te.scale.setScalar(1)}return Je(n.show_cat!==!1),n.show_fireflies===!1&&(bi.visible=!1,hs.opacity=0),{name:"island",group:r,interactive:uu,update:ne,setDayFactor:K,setSound:ke,setCatVisible:Je,getDayFactor:()=>G}}function i0(s={}){let e=tt(null,{name:"mini-mirza"});e.userData.hotspotId="character";let t=new Ye(s.hoodieColor||"#e3a43b"),n=Q(t.clone(),{roughness:.9}),i=Q(t.clone().multiplyScalar(.82),{roughness:.92}),r=Q(16107682,{roughness:.78}),a=Q(15381644,{roughness:.8}),o=Q(2959676,{roughness:.72}),l=Q(3424351,{roughness:.9}),c=Q(16773596,{roughness:.85}),u=Q(14705999,{roughness:.8}),h=Q(4029829,{roughness:.55}),d=Q(15905356,{roughness:.5}),f=Q(2367283,{roughness:.35}),g=new Ct({color:16777215}),x=Q(15899279,{roughness:.9,transparent:!0,opacity:.55}),p=Q(3878717,{roughness:.7}),m=tt(e);[-1,1].forEach(H=>{L(m,new Wn(.125,.3,6,12),l,{pos:[H*.17,.42,0],cast:!0});let Y=L(m,Se(.3,.2,.46,.09,4),c,{pos:[H*.17,.11,.06],cast:!0});Y.rotation.y=H*.08,L(m,Se(.31,.06,.48,.03),u,{pos:[H*.17,.035,.06],cast:!1}),L(m,Se(.14,.05,.02,.02),u,{pos:[H*.17,.13,.29],cast:!1})});let v=tt(e),S=L(v,Se(.82,.78,.56,.24,5),n,{pos:[0,1.02,0],cast:!0,receive:!0});L(v,Se(.84,.14,.58,.07,3),i,{pos:[0,.66,0],cast:!0}),L(v,Se(.46,.24,.1,.08,3),i,{pos:[0,.9,.27],cast:!1});let y=L(v,new lt(.3,18,14),i,{pos:[0,1.34,-.18],scale:[1.35,.72,.9],cast:!0});y.rotation.x=.3,L(v,Se(.5,.16,.24,.08,3),n,{pos:[0,1.38,-.06],cast:!1}),[-1,1].forEach(H=>{let Y=L(v,new Wn(.022,.2,4,6),g,{pos:[H*.11,1.2,.3],rot:[.1,0,H*.12],cast:!1});L(Y,new lt(.04,8,8),g,{pos:[0,-.13,0],cast:!1})});let E=H=>{let Y=tt(v,{pos:[H*.45,1.28,0]});return L(Y,new Wn(.135,.36,6,12),n,{pos:[H*.04,-.3,.02],cast:!0}),L(Y,new Qe(.15,.15,.12,14),i,{pos:[H*.05,-.52,.02],cast:!1}),L(Y,new lt(.135,16,14),r,{pos:[H*.06,-.66,.04],cast:!0}),L(Y,new lt(.055,10,8),r,{pos:[H*-.02,-.64,.14],cast:!1}),Y},b=E(-1),_=E(1);b.rotation.z=-.24,_.rotation.z=.24;let M=tt(v,{pos:[0,1.9,0]});L(M,new Qe(.15,.18,.2,14),a,{pos:[0,-.42,0],cast:!1});let A=L(M,new lt(.5,32,24),r,{scale:[1,.94,.94],cast:!0,receive:!0});[-1,1].forEach(H=>L(M,new lt(.1,12,10),r,{pos:[H*.49,-.04,.02],scale:[.6,1,.8],cast:!1})),L(M,new lt(.515,28,20),o,{pos:[0,.07,-.07],scale:[1.03,.98,1],cast:!0}),[{p:[-.26,.25,.33],s:[.24,.19,.16],r:[0,0,.5]},{p:[-.05,.31,.37],s:[.26,.2,.16],r:[0,0,.1]},{p:[.17,.28,.35],s:[.23,.19,.16],r:[0,0,-.35]},{p:[.34,.16,.27],s:[.17,.22,.15],r:[0,0,-.55]},{p:[-.42,.08,.2],s:[.15,.24,.16],r:[0,0,.4]}].forEach(H=>L(M,new lt(1,16,12),o,{pos:H.p,scale:H.s,rot:H.r,cast:!1}));let I=L(M,new Dn(.1,.24,8),o,{pos:[.05,.55,.05],rot:[.1,0,-.35],cast:!1}),D=3.05,P=L(M,new qn(.53,.052,12,40,D),h,{pos:[0,.03,-.01],rot:[0,0,(Math.PI-D)/2],cast:!0});P.castShadow=!1,[-1,1].forEach(H=>{let Y=L(M,new Qe(.19,.19,.13,22),h,{pos:[H*.53,0,0],rot:[0,0,Math.PI/2],cast:!0});Y.castShadow=!1,L(M,new Qe(.12,.12,.15,20),d,{pos:[H*.535,0,0],rot:[0,0,Math.PI/2],cast:!1}),L(M,new Qe(.055,.055,.17,14),h,{pos:[H*.54,0,0],rot:[0,0,Math.PI/2],cast:!1})});let B=[];[-1,1].forEach(H=>{let Y=tt(M,{pos:[H*.175,-.01,.445]});L(Y,new lt(.068,18,16),f,{scale:[.9,1.16,.5],cast:!1}),L(Y,new lt(.024,10,8),g,{pos:[H*-.022,.035,.03],cast:!1}),L(Y,new lt(.013,8,6),g,{pos:[H*.02,-.028,.03],cast:!1}),B.push(Y),L(M,Se(.15,.04,.04,.02),o,{pos:[H*.18,.14,.445],rot:[0,0,H*.12],cast:!1}),L(M,new lt(.085,14,10),x,{pos:[H*.31,-.1,.36],scale:[1.15,.68,.35],rot:[0,H*.55,0],cast:!1})}),L(M,new lt(.032,10,8),a,{pos:[0,-.075,.48],cast:!1});let W=L(M,new qn(.075,.02,8,20,Math.PI),p,{pos:[0,-.135,.455],rot:[.1,0,Math.PI],cast:!1}),k={hover:0,hoverTarget:0,blinkAt:2.2,wave:0};function V(H){let Y=new Ye(H);n.color.copy(Y),i.color.copy(Y).multiplyScalar(.82)}function j(H,Y,_e={}){if(k.hoverTarget=_e.hover?1:0,k.hover=Ao(k.hover,k.hoverTarget,7,H),v.position.y=Math.sin(Y*1.5)*.014,v.rotation.z=Math.sin(Y*.75)*.016,v.rotation.y=Math.sin(Y*.45)*.05,S.rotation.x=Math.sin(Y*1.5+.5)*.012,M.rotation.z=Math.sin(Y*.8)*.045-k.hover*.06,M.rotation.x=Math.sin(Y*1.05)*.025+k.hover*.04,M.rotation.y=Math.sin(Y*.5+1)*.1+k.hover*.08,I.rotation.z=-.35+Math.sin(Y*2.1)*.08,Y>k.blinkAt){let We=(Y-k.blinkAt)/.16,$=We<.5?We*2:Math.max(0,1-(We-.5)*2),ve=1-.9*Math.min(1,$);B.forEach(He=>{He.scale.y=ve}),We>=1&&(B.forEach(He=>{He.scale.y=1}),k.blinkAt=Y+2.6+Math.random()*2.8)}k.wave=Ao(k.wave,k.hover,6,H);let xe=.24;_.rotation.z=xe+k.wave*(2.15+Math.sin(Y*8.5)*.32),_.rotation.x=-k.wave*.25,b.rotation.z=-.24-Math.sin(Y*1.3)*.03-k.wave*.1,b.rotation.x=Math.sin(Y*.9)*.04,W.scale.setScalar(1+k.wave*.25+Math.sin(Y*1.5)*.03),e.position.y=Math.abs(Math.sin(Y*1.5))*.015}return{group:e,update:j,setHoodieColor:V,hotspotId:"character"}}function lu(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new Ys(n);return r.colorSpace=en,r.anisotropy=4,r}function ci(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+n,t,e+n,t+i,r),s.arcTo(e+n,t+i,e,t+i,r),s.arcTo(e,t+i,e,t,r),s.arcTo(e,t,e+n,t,r),s.closePath()}function t1(){return lu(768,480,(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);n.addColorStop(0,"#1d2648"),n.addColorStop(.55,"#3d3774"),n.addColorStop(1,"#6b4d92"),s.fillStyle=n,s.fillRect(0,0,e,t);let i=s.createRadialGradient(e*.8,t*.2,10,e*.8,t*.2,260);i.addColorStop(0,"rgba(255,190,120,0.45)"),i.addColorStop(1,"rgba(255,190,120,0)"),s.fillStyle=i,s.fillRect(0,0,e,t),[[700,70,"#f6b45c"],[700,150,"#67c3cb"],[700,230,"#ee8a6e"]].forEach(([a,o,l])=>{ci(s,a-22,o-20,44,40,12),s.fillStyle="rgba(255,255,255,0.22)",s.fill(),ci(s,a-12,o-12,24,12,5),s.fillStyle=l,s.fill(),ci(s,a-12,o+4,24,6,3),s.fillStyle="rgba(255,255,255,0.55)",s.fill()}),ci(s,46,58,560,330,26),s.fillStyle="rgba(255,255,255,0.1)",s.fill(),s.lineWidth=2,s.strokeStyle="rgba(255,255,255,0.28)",s.stroke(),ci(s,46,58,560,48,26),s.fillStyle="rgba(255,255,255,0.12)",s.fill(),[["#ee8a6e",78],["#f6b45c",104],["#67c3cb",130]].forEach(([a,o])=>{s.beginPath(),s.arc(o,82,8,0,Math.PI*2),s.fillStyle=a,s.fill()}),s.fillStyle="#fff8ea",s.font='600 21px "Trebuchet MS", Verdana, sans-serif',s.fillText("WebMirza OS",160,89),ci(s,76,132,250,150,20),s.fillStyle="rgba(255,230,180,0.16)",s.fill(),s.fillStyle="#ffe9b8",s.font='700 40px "Trebuchet MS", Verdana, sans-serif',s.fillText("Hello!",100,190),s.fillStyle="rgba(255,255,255,0.78)",s.font='500 19px "Trebuchet MS", Verdana, sans-serif',s.fillText("pick a project",100,224),s.fillText("and poke around",100,250),ci(s,100,262,112,8,4),s.fillStyle="rgba(255,255,255,0.25)",s.fill(),ci(s,346,132,234,214,20),s.fillStyle="rgba(15,20,40,0.55)",s.fill(),[[26,"#f6b45c",70],[48,"#8c9ad0",40],[48,"#67c3cb",110],[70,"#ee8a6e",86],[92,"#8c9ad0",56],[92,"#f6b45c",96],[114,"#67c3cb",64],[136,"#8c9ad0",118]].forEach(([a,o,l])=>{ci(s,370,152+a,l,10,5),s.fillStyle=o,s.globalAlpha=.9,s.fill(),s.globalAlpha=1}),ci(s,76,302,504,60,18),s.fillStyle="rgba(255,255,255,0.08)",s.fill(),["#f6b45c","#67c3cb","#ee8a6e","#b39ae8"].forEach((a,o)=>{ci(s,96+o*118,318,96,28,12),s.fillStyle=a,s.globalAlpha=.85,s.fill(),s.globalAlpha=1}),ci(s,46,420,676,42,21),s.fillStyle="rgba(12,16,36,0.6)",s.fill(),s.beginPath(),s.arc(74,441,11,0,Math.PI*2),s.fillStyle="#ee8a6e",s.fill(),s.fillStyle="rgba(255,255,255,0.55)",s.font='500 17px "Trebuchet MS", Verdana, sans-serif',s.fillText("start",94,447),s.fillText("12:30",650,447)})}function n1(){return lu(640,340,(s,e,t)=>{let n=s.createLinearGradient(0,0,e,t);n.addColorStop(0,"#d3a169"),n.addColorStop(1,"#b98555"),s.fillStyle=n,s.fillRect(0,0,e,t);let i=11,r=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<900;o++){let l=r()*e,c=r()*t,u=.6+r()*2.2;s.beginPath(),s.arc(l,c,u,0,Math.PI*2),s.fillStyle=r()>.5?"rgba(255,236,200,0.16)":"rgba(80,50,25,0.16)",s.fill()}let a=s.createRadialGradient(e/2,t/2,t*.2,e/2,t/2,e*.65);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(60,30,10,0.28)"),s.fillStyle=a,s.fillRect(0,0,e,t)})}function i1(){return lu(300,420,(s,e,t)=>{let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#2f3f74"),n.addColorStop(.6,"#57508f"),n.addColorStop(1,"#e58a72"),s.fillStyle=n,s.fillRect(0,0,e,t),s.beginPath(),s.arc(160,170,62,0,Math.PI*2),s.fillStyle="#ffd48a",s.fill(),s.save(),s.translate(160,170),s.rotate(-.4),s.beginPath(),s.ellipse(0,0,104,26,0,0,Math.PI*2),s.strokeStyle="#fff3d0",s.lineWidth=9,s.stroke(),s.restore(),s.fillStyle="#fff6e6",[[44,60,3],[240,50,2],[70,120,2],[250,130,3],[40,230,2],[230,270,2]].forEach(([i,r,a])=>{s.beginPath(),s.arc(i,r,a,0,Math.PI*2),s.fill()}),s.fillStyle="#fff6e6",s.textAlign="center",s.font='700 38px "Trebuchet MS", Verdana, sans-serif',s.fillText("stay",150,318),s.fillText("curious",150,360),s.font='600 15px "Trebuchet MS", Verdana, sans-serif',s.fillStyle="rgba(255,246,230,0.75)",s.fillText("webmirza",150,394)})}function s1(){return lu(256,256,(s,e,t)=>{let n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#6fb4e6"),n.addColorStop(.55,"#b9def5"),n.addColorStop(1,"#ffe1bd"),s.fillStyle=n,s.fillRect(0,0,e,t),s.fillStyle="rgba(255,255,255,0.85)",[[58,170,34,16],[90,158,30,20],[124,172,36,15],[188,96,26,12],[210,88,22,14],[90,82,20,10]].forEach(([i,r,a,o])=>{s.beginPath(),s.ellipse(i,r,a,o,0,0,Math.PI*2),s.fill()})})}function r0(s){let{tier:e="high",shadows:t=!0,appearance:n={},reducedMotion:i=!1}=s,r=tt(null,{name:"room"}),a=ou(4242),o=new Ks(16773597,9071447,.9);r.add(o);let l=new Ts(16773336,1.75);if(l.position.set(4.2,7.5,6.5),l.target.position.set(0,1.1,-.8),l.castShadow=t,t){let U=e==="high"?2048:1024;l.shadow.mapSize.set(U,U),l.shadow.camera.left=-6.5,l.shadow.camera.right=6.5,l.shadow.camera.top=6.5,l.shadow.camera.bottom=-5,l.shadow.camera.near=1,l.shadow.camera.far=26,l.shadow.bias=-5e-4,l.shadow.normalBias=.03}r.add(l),r.add(l.target);let c=[],u=[],h=[],d=(U,re,we,dt)=>{c.push({mat:U,prop:re,day:new Ye(we),night:new Ye(dt)}),U[re].set(we)},f=(U,re,we,dt)=>{u.push({obj:U,prop:re,day:we,night:dt}),U[re]=we},g=(U,re,we)=>{h.push({mat:U,day:re,night:we}),U.opacity=re},x=Q(16180943,{roughness:.95}),p=Q(15521720,{roughness:.95}),m=Q(16774888,{roughness:.9}),v=Q(12881503,{roughness:.88}),S=Q(10317644,{roughness:.9}),y=Q(15237990,{roughness:.85}),E=Q(4161414,{roughness:.7}),b=Q(15511625,{roughness:.75}),_=Q(16774112,{roughness:.9}),M=tt(r),A=[14264439,13671788,14528643,14000753];for(let U=0;U<8;U++)L(M,Se(1.1,.14,5.5,.05,2),Q(A[U%4],{roughness:.86}),{pos:[-3.85+U*1.1,-.07,0],cast:!1,receive:!0});L(M,Se(8.86,.2,5.72,.08,2),S,{pos:[0,-.2,0],cast:!1,receive:!0}),L(M,Se(8.86,4.62,.3,.1,2),x,{pos:[0,2.31,-2.64],receive:!0}),L(M,Se(.3,4.62,5.6,.1,2),x,{pos:[-4.26,2.31,.06],receive:!0}),L(M,Se(8.98,.16,.42,.07),m,{pos:[0,4.64,-2.64]}),L(M,Se(.42,.16,5.72,.07),m,{pos:[-4.26,4.64,.06]}),L(M,Se(.34,4.68,.34,.1),m,{pos:[-4.26,2.32,-2.64]});let R=Q(15719616,{roughness:.95});L(M,Se(8.2,.86,.06,.03),R,{pos:[0,.56,-2.475],receive:!0}),L(M,Se(.06,.86,5.2,.03),R,{pos:[-4.085,.56,.08],receive:!0}),L(M,Se(8.3,.2,.1,.05),m,{pos:[0,.1,-2.44]}),L(M,Se(.1,.2,5.3,.05),m,{pos:[-4.05,.1,.08]}),L(M,Se(8.3,.07,.09,.03),m,{pos:[0,1,-2.445]}),L(M,Se(.09,.07,5.3,.03),m,{pos:[-4.055,1,.08]}),L(M,Se(8.9,.28,.24,.08),m,{pos:[0,-.02,2.78]}),L(M,Se(.24,.28,5.6,.08),m,{pos:[4.33,-.02,.02]});let I=tt(r);L(I,new Yt(2.05,44),Q(15774348,{roughness:.98}),{pos:[.15,.012,-.15],rot:[-Math.PI/2,0,0],receive:!0,cast:!1}),L(I,new Wa(1.35,1.72,44),Q(16508616,{roughness:.98}),{pos:[.15,.018,-.15],rot:[-Math.PI/2,0,0],receive:!0,cast:!1}),L(I,new Yt(.72,36),Q(15043696,{roughness:.98}),{pos:[.15,.024,-.15],rot:[-Math.PI/2,0,0],receive:!0,cast:!1});let D=tt(r,{pos:[-2.5,2.62,-2.46]});D.userData.hotspotId="window",L(D,Se(1.72,1.9,.16,.09,3),m,{pos:[0,0,.04]});let P=new Ct({map:s1()});d(P,"color",16777215,7306196),L(D,new dn(1.36,1.54),P,{pos:[0,0,.125]});let B=new Ct({color:16774082,transparent:!0,opacity:.95,depthWrite:!1});g(B,.95,0),L(D,new Yt(.22,26),B,{pos:[.34,.36,.132]});let W=new Ct({color:16774876,transparent:!0,opacity:0,depthWrite:!1});g(W,0,1),L(D,new Yt(.19,26),W,{pos:[-.3,.4,.134]}),L(D,new Yt(.06,18),new Ct({color:14670024,transparent:!0,opacity:0}),{pos:[-.24,.44,.135]});let k=[];[[-.45,.15,.03],[-.05,.5,.022],[.45,.05,.026],[.12,.2,.018],[-.5,-.25,.02],[.25,-.35,.016]].forEach(([U,re,we])=>{let dt=new Ct({color:16775392,transparent:!0,opacity:0,depthWrite:!1});g(dt,0,.95),k.push(dt),L(D,new Yt(we,10),dt,{pos:[U,re,.136]})}),L(D,Se(.075,1.6,.08,.03),m,{pos:[0,0,.17]}),L(D,Se(1.42,.075,.08,.03),m,{pos:[0,.02,.17]}),L(D,Se(1.36,1.54,.02,.02),new Ms({color:13626111,transparent:!0,opacity:.16,roughness:.1,depthWrite:!1}),{pos:[0,0,.155]}),L(D,Se(2,.15,.4,.07),m,{pos:[0,-1.02,.2]}),L(D,new Qe(.035,.035,2.25,10),S,{pos:[0,1.08,.22],rot:[0,0,Math.PI/2]}),[-1,1].forEach(U=>{let re=L(D,Se(.34,2,.1,.09,3),y,{pos:[U*.92,.02,.24],cast:!0});re.rotation.y=U*-.14,L(D,new lt(.07,12,10),v,{pos:[U*1.1,1.08,.22]}),L(D,Se(.24,.3,.05,.04),y,{pos:[U*.72,.36,.26],rot:[0,0,U*-.2],cast:!1})}),L(D,new Qe(.09,.075,.16,12),Q(14255461,{roughness:.9}),{pos:[-.62,-.87,.19]}),L(D,new Wn(.06,.16,4,10),Q(8235887,{roughness:.9}),{pos:[-.62,-.66,.19]}),L(D,new Wn(.04,.08,4,8),Q(8235887,{roughness:.9}),{pos:[-.54,-.72,.19],rot:[0,0,-.8]});let V=tt(r,{pos:[-.95,2.7,-2.46]});L(V,Se(.72,.96,.06,.04),S,{pos:[0,0,.03]}),L(V,new dn(.62,.86),new Ct({map:i1()}),{pos:[0,0,.065]});let j=tt(r,{pos:[.95,3.07,-2.46]});j.userData.hotspotId="board",L(j,Se(2.42,1.28,.08,.06,2),v,{pos:[0,0,.02]}),L(j,new dn(2.24,1.1),new Ms({map:n1(),roughness:.95}),{pos:[0,0,.066]});let H=[16773816,16767433,13233392,14866175,13955012,16770800,16775402];[[-.85,.26,.13,.34,.34],[-.42,.3,-.08,.3,.3],[0,.2,.06,.36,.42],[.5,.3,-.12,.28,.3],[.86,.18,.1,.32,.36],[-.7,-.26,.05,.42,.3],[-.18,-.28,-.06,.34,.3],[.36,-.24,.09,.38,.32],[.84,-.3,-.05,.28,.28]].forEach(([U,re,we,dt,gt],St)=>{let qt=tt(j,{pos:[U,re,.08+St%3*.006],rot:[0,0,we]});L(qt,Se(dt,gt,.016,.012,2),Q(H[St%H.length],{roughness:.92}),{pos:[0,0,0],cast:!1}),L(qt,new lt(.032,10,8),Q([14708826,4161414,15511625][St%3],{roughness:.5}),{pos:[0,gt*.28,.032],cast:!1});for(let $t=0;$t<3;$t++)L(qt,Se(dt*(.62-$t*.1),.022,.008,.006,1),Q(7037042,{roughness:.9}),{pos:[-dt*.05,gt*.06-$t*.07,.016],cast:!1})});let _e=tt(j,{pos:[.02,-.02,.1],rot:[0,0,-.06]});L(_e,Se(.34,.4,.02,.02,2),Q(16776696,{roughness:.85}),{cast:!1}),L(_e,Se(.26,.22,.012,.015,2),Q(9422824,{roughness:.85}),{pos:[0,.06,.018],cast:!1}),L(_e,new Yt(.06,16),new Ct({color:16766076}),{pos:[.05,.09,.026],cast:!1}),L(_e,Se(.3,.07,.03,.03,2),Q(7975019,{roughness:.9}),{pos:[0,-.12,.012],cast:!1}),L(_e,new lt(.03,8,8),E,{pos:[0,.215,.03],cast:!1});let xe=tt(r,{pos:[-3.86,0,-.9],rot:[0,Math.PI/2,0]});xe.userData.hotspotId="robot";let We=Q(12157786,{roughness:.9}),$=Q(9398090,{roughness:.95});L(xe,Se(1.8,2.3,.06,.04),$,{pos:[0,1.15,-.2],cast:!1,receive:!0}),[-.86,.86].forEach(U=>L(xe,Se(.1,2.34,.46,.04),We,{pos:[U,1.17,0],cast:!0,receive:!0})),[.05,.62,1.19,1.76,2.32].forEach(U=>L(xe,Se(1.76,.09,.46,.035),We,{pos:[0,U,0],cast:!0,receive:!0}));let ve=[15235418,15511625,4161414,8154070,9420154,15899568,16773596,6126520,14256735];[.095,.665,1.235,1.805].forEach((U,re)=>{let we=-.74+a()*.06,dt=6+Math.floor(a()*4);for(let gt=0;gt<dt&&we<.72;gt++){let St=.07+a()*.07,qt=.32+a()*.18,$t=.26+a()*.08,ui=Q(ve[Math.floor(a()*ve.length)],{roughness:.88}),hi=L(xe,Se(St,qt,$t,.02,2),ui,{pos:[we+St/2,U+qt/2,.03],cast:!0,receive:!0});a()>.72&&(hi.rotation.z=(a()-.5)*.24,hi.position.x+=.04),we+=St+.012+(a()>.85?.08:0)}if(re===1&&(L(xe,Se(.62,.08,.28,.03),Q(8154070,{roughness:.85}),{pos:[.36,U+.06,.04],cast:!0}),L(xe,new Qe(.12,.1,.2,14),Q(15237990,{roughness:.8}),{pos:[.4,U+.3,.03],cast:!0}),L(xe,new Ht(.16,1),Q(8235887,{roughness:.9,flatShading:!0}),{pos:[.4,U+.52,.03],cast:!0})),re===2&&(L(xe,new lt(.13,16,12),Q(9425128,{roughness:.25}),{pos:[.42,U+.15,.04],cast:!0}),L(xe,new qn(.16,.028,8,24),Q(15511625,{roughness:.5}),{pos:[.42,U+.15,.04],rot:[Math.PI/2,0,0],cast:!0})),re===3){let gt=tt(xe,{pos:[.36,U,.03]});L(gt,Se(.26,.07,.2,.03),S,{pos:[0,.035,0]}),L(gt,new Qe(.03,.05,.14,10),Q(15775565,{roughness:.35,metalness:.4}),{pos:[0,.14,0]}),L(gt,new Qe(.13,.06,.18,14),Q(15775565,{roughness:.35,metalness:.4}),{pos:[0,.3,0]})}}),L(xe,new Qe(.17,.13,.26,14),Q(15237990,{roughness:.88}),{pos:[-.3,2.48,.02],cast:!0});for(let U=0;U<6;U++){let re=U/6*Math.PI*2,we=L(xe,new lt(.17,12,10),Q(U%2?8235887:9684098,{roughness:.9,flatShading:!0}),{pos:[-.3+Math.cos(re)*.16,2.72+U%2*.12,.02+Math.sin(re)*.12],scale:[1,1.25,1],rot:[0,re,.3],cast:!0});we.castShadow=!1}let qe=tt(r);L(qe,Se(3.2,.14,1.3,.07,3),v,{pos:[.95,1,-1.86],cast:!0,receive:!0}),L(qe,Se(3.2,.06,1.22,.03,2),_,{pos:[.95,.955,-1.86],cast:!1,receive:!0}),[[-.48,-2.36],[-.48,-1.36]].forEach(([U,re])=>L(qe,new Qe(.055,.045,.95,10),S,{pos:[U,.475,re],cast:!0})),L(qe,Se(.78,.9,1.08,.06,3),E,{pos:[2.14,.47,-1.9],cast:!0,receive:!0}),[.68,.4,.12].forEach(U=>{L(qe,Se(.66,.22,.06,.04,2),Q(5215130,{roughness:.7}),{pos:[2.14,U,-1.34],cast:!1}),L(qe,Se(.2,.045,.05,.02),b,{pos:[2.14,U+.02,-1.3],cast:!1})}),L(qe,Se(.5,.09,.38,.03),Q(8154070,{roughness:.85}),{pos:[-.3,1.12,-2.15],rot:[0,.15,0],cast:!0}),L(qe,Se(.44,.08,.34,.03),Q(15235418,{roughness:.85}),{pos:[-.28,1.2,-2.15],rot:[0,-.1,0],cast:!0});let Ae=tt(r,{pos:[.95,1.07,-2.02]});Ae.userData.hotspotId="monitor",L(Ae,new Qe(.3,.34,.06,26),Q(14672876,{roughness:.55}),{pos:[0,.03,0],cast:!0,receive:!0}),L(Ae,Se(.13,.42,.1,.05),Q(14344168,{roughness:.55}),{pos:[0,.27,-.04],cast:!0});let Xe=tt(Ae,{pos:[0,.68,0],rot:[-.04,-.05,0]});L(Xe,Se(1.56,1,.1,.07,4),Q(3093840,{roughness:.5}),{cast:!0});let ht=new Ct({map:t1()});d(ht,"color",14277606,16777215),L(Xe,new dn(1.4,.84),ht,{pos:[0,.01,.054]}),L(Xe,new Yt(.018,10),Gi(9425128),{pos:[0,-.45,.054]});let Ke=new ii(9427199,.9,5.5,2);Ke.position.set(0,.72,.75),Ae.add(Ke),L(r,Se(.86,.05,.3,.04),Q(15854044,{roughness:.7}),{pos:[.92,1.1,-1.42],rot:[0,.03,0],cast:!0}),[0,1,2].forEach(U=>L(r,Se(.74,.022,.05,.02),Q(14274496,{roughness:.8}),{pos:[.92,1.13,-1.5+U*.075],cast:!1})),L(r,new lt(.085,14,10),Q(16183268,{roughness:.65}),{pos:[1.56,1.12,-1.44],scale:[1,.62,1.45],cast:!0});let rt=tt(r,{pos:[.12,1.07,-1.52]});L(rt,new Qe(.115,.1,.22,18),y,{pos:[0,.11,0],cast:!0}),L(rt,new Qe(.095,.095,.02,16),Q(7030320,{roughness:.4}),{pos:[0,.21,0],cast:!1}),L(rt,new qn(.085,.028,8,18,Math.PI*1.2),y,{pos:[.13,.12,0],rot:[0,0,-Math.PI*.6],cast:!0});let it=tt(r,{pos:[-.22,1.09,-1.55],rot:[0,.22,0]});it.userData.hotspotId="notebook",L(it,Se(1.04,.035,.42,.02,2),y,{pos:[0,.012,0],cast:!0});let de=Q(16775142,{roughness:.9}),Re=L(it,Se(.48,.035,.38,.02,2),de,{pos:[-.25,.05,0],cast:!1});Re.rotation.z=.06;let pe=L(it,Se(.48,.035,.38,.02,2),de,{pos:[.25,.05,0],cast:!1});pe.rotation.z=-.06,L(it,Se(.03,.03,.4,.012,2),E,{pos:[0,.055,0],cast:!1});for(let U=0;U<3;U++)L(it,Se(.3,.012,.025,.006,1),Q(8221066,{roughness:.9}),{pos:[-.27,.077,-.1+U*.085],cast:!1}),L(it,Se(.24,.012,.025,.006,1),Q(8221066,{roughness:.9}),{pos:[.25,.077,-.1+U*.085],cast:!1});L(it,new Qe(.028,.028,.62,10),b,{pos:[.05,.1,.13],rot:[0,.35,Math.PI/2],cast:!0}),L(it,new Dn(.028,.09,10),Q(16177842,{roughness:.8}),{pos:[.4,.1,.005],rot:[0,.35,-Math.PI/2],cast:!1});let Ne=tt(r,{pos:[2.08,1.07,-1.88],rot:[0,-.32,0]});Ne.userData.hotspotId="robot";let Ce=Q(6271674,{roughness:.55}),Ze=Q(3830908,{roughness:.6});L(Ne,Se(.42,.07,.34,.04),Ze,{pos:[0,.035,0],cast:!0}),[-1,1].forEach(U=>L(Ne,Se(.12,.1,.2,.05),Ze,{pos:[U*.13,.1,.02],cast:!0})),L(Ne,Se(.42,.36,.34,.12,4),_,{pos:[0,.36,0],cast:!0}),L(Ne,Se(.36,.32,.12,.1,3),_,{pos:[0,.36,.06],cast:!1}),L(Ne,new lt(.075,12,10),y,{pos:[0,.44,.19],cast:!1}),L(Ne,new lt(.04,10,8),b,{pos:[-.1,.32,.19],cast:!1}),L(Ne,new lt(.04,10,8),Q(8154070,{roughness:.6}),{pos:[.1,.32,.19],cast:!1}),[-1,1].forEach(U=>{let re=L(Ne,new Wn(.065,.2,5,10),Ce,{pos:[U*.3,.36,.02],rot:[0,0,U*-.75],cast:!0});re.castShadow=!1});let ze=tt(Ne,{pos:[0,.72,0]});L(ze,Se(.5,.36,.38,.13,4),Ce,{cast:!0}),L(ze,Se(.38,.22,.06,.08,3),Q(2306388,{roughness:.4}),{pos:[0,0,.175],cast:!1});let st=new Ct({color:9236720});d(st,"color",8379612,11074559),[-1,1].forEach(U=>{let re=L(ze,new lt(.055,12,10),st,{pos:[U*.085,.01,.2],scale:[1,1.25,.5],cast:!1});re.userData.eye=!0}),L(ze,Se(.11,.03,.04,.015),st,{pos:[0,-.07,.2],cast:!1}),[-1,1].forEach(U=>L(ze,new Qe(.07,.07,.08,12),Ze,{pos:[U*.27,0,0],rot:[0,0,Math.PI/2],cast:!1})),L(ze,new Qe(.02,.02,.16,8),Ze,{pos:[0,.25,0],cast:!1});let pt=L(ze,new lt(.055,12,10),b,{pos:[0,.35,0],cast:!1}),mt=ze.children.filter(U=>U.userData.eye),O=new ii(9430783,.6,2.2,2);O.position.set(0,.72,.5),Ne.add(O);let F=tt(r,{pos:[2.34,1.07,-2.18]});L(F,new Qe(.16,.19,.06,20),E,{pos:[0,.03,0],cast:!0}),L(F,new Qe(.03,.03,.62,10),E,{pos:[.02,.36,0],rot:[0,0,.14],cast:!0}),L(F,new Qe(.028,.028,.62,10),E,{pos:[-.2,.86,.08],rot:[.3,0,1.1],cast:!0});let oe=L(F,new Dn(.24,.3,20,1,!0),Q(15511625,{roughness:.6,side:pn}),{pos:[-.42,1,.16],rot:[.25,0,.5],cast:!0}),ce=new Ct({color:16773320});d(ce,"color",16770744,16774872),L(F,new lt(.1,16,12),ce,{pos:[-.44,.93,.17],cast:!1});let ee=new ii(16760430,1.1,8,2);ee.position.set(-.55,.82,.35),r.add(ee);let be=new Ct({color:16766346,transparent:!0,opacity:.12,depthWrite:!1,side:pn,blending:xi});g(be,.06,.2);let ue=L(F,new Dn(.95,1.7,24,1,!0),be,{pos:[-.78,.12,.68],rot:[.12,0,.42],cast:!1});ue.renderOrder=4;let Pe=tt(r,{pos:[-.42,1.07,-1.98],rot:[0,.36,0]});L(Pe,Se(.34,.42,.05,.03),v,{pos:[0,.21,0],rot:[-.1,0,0],cast:!0}),L(Pe,Se(.26,.3,.02,.02),Q(16773590,{roughness:.9}),{pos:[0,.22,.025],rot:[-.1,0,0],cast:!1}),L(Pe,new Ht(.07,1),Q(15835997,{roughness:.9}),{pos:[0,.2,.045],cast:!1}),L(Pe,new lt(.05,10,8),Q(15835997,{roughness:.9}),{pos:[.03,.27,.05],scale:[1,.9,.5],cast:!1});let C=i0({hoodieColor:n.hoodie_color||"#e3a43b"});C.group.position.set(-1.5,0,-.62),C.group.rotation.y=.34,r.add(C.group);let T=tt(r,{pos:[3.05,0,1.15]}),q=Q(15511625,{roughness:.95});L(T,new lt(.68,24,18),q,{pos:[0,.36,0],scale:[1.15,.62,1.05],cast:!0,receive:!0}),L(T,new lt(.5,20,14),Q(15908444,{roughness:.95}),{pos:[-.1,.62,-.2],scale:[1.05,.5,.9],rot:[.2,0,-.15],cast:!0});let he=L(T,Se(.62,.16,.5,.12,3),y,{pos:[-.5,.2,.42],rot:[.1,.5,.12],cast:!0});he.receiveShadow=!0;let ie=tt(r,{pos:[3.7,0,-1.7]});L(ie,new Qe(.26,.3,.07,20),S,{pos:[0,.035,0],cast:!0}),L(ie,new Qe(.035,.04,2.25,10),S,{pos:[0,1.15,0],cast:!0});let Ee=Q(15980454,{roughness:.9,side:pn});d(Ee,"emissive",4863e3,16758886);let Ue=L(ie,new Qe(.24,.42,.5,22,1,!0),Ee,{pos:[0,2.38,0],cast:!0});Ue.receiveShadow=!1;let se=new Ct({color:16773320});L(ie,new lt(.13,14,10),se,{pos:[0,2.24,0],cast:!1});let ae=new ii(16758886,.8,8,2);ae.position.set(3.5,2.2,-1.5),r.add(ae);let Te=tt(r,{pos:[-3.45,0,1.95]});L(Te,new Qe(.34,.26,.55,18),Q(15127482,{roughness:.9}),{pos:[0,.275,0],cast:!0,receive:!0}),L(Te,new Qe(.29,.29,.05,18),Q(7032637,{roughness:1}),{pos:[0,.55,0],cast:!1});for(let U=0;U<7;U++){let re=U/7*Math.PI*2,we=.7+U%3*.22,dt=L(Te,new Dn(.14,we,8),Q(U%2?7315049:8631415,{roughness:.92,flatShading:!0}),{pos:[Math.cos(re)*.2,.58+we*.42,Math.sin(re)*.2],rot:[Math.sin(re)*.32,re,-Math.cos(re)*.32],scale:[1,1,.45],cast:!0});dt.castShadow=U%2===0}[[15235418,.06,.02],[8154070,.04,-.1],[15775565,.08,.07]].forEach(([U,re,we],dt)=>{L(r,Se(.56-dt*.05,.1,.42,.03),Q(U,{roughness:.86}),{pos:[2.15+we,.055+dt*.1,1.75],rot:[0,re,0],cast:!0,receive:!0})});let Ge=tt(r),N=new Ct({color:16770216});d(N,"color",16768926,16774084);let te=[],me=[],Me=13;for(let U=0;U<=26;U++){let re=U/26;me.push(new z(-4+re*8,4.1-Math.sin(re*Math.PI)*.75+Math.sin(re*Math.PI*3)*.06,1.15-re*.55))}let Oe=new ys(me);L(Ge,new Xa(Oe,34,.018,6,!1),Q(5982805,{roughness:.9}),{cast:!1});for(let U=0;U<Me;U++){let re=Oe.getPoint((U+.6)/(Me+.2)),we=L(Ge,new lt(.075,12,10),N,{pos:[re.x,re.y-.07,re.z],cast:!1});we.userData.phase=U*1.37,te.push(we),L(Ge,new Qe(.03,.035,.06,8),E,{pos:[re.x,re.y-.005,re.z],cast:!1})}let Ie=new ii(16763274,.5,9,2);Ie.position.set(0,3.6,.6),r.add(Ie),Qn(r,"character",-1.5,3.05,-.62),Qn(r,"monitor",.95,2.38,-2),Qn(r,"robot",2.08,1.98,-1.86),Qn(r,"board",.95,3.93,-2.4),Qn(r,"notebook",-.22,1.62,-1.55),Qn(r,"window",-2.5,3.88,-2.36);let nt=[C.group,Ae,Ne,j,it,D,xe],ge={};r.traverse(U=>{U.name&&U.name.startsWith("anchor:")&&(ge[U.name.slice(7)]=U)});let at=1,$e="";function Fe(U){at=U;let re=1-U;for(let we of c)we.mat[we.prop].copy(we.night).lerp(we.day,U);for(let we of u)we.obj[we.prop]=we.night+(we.day-we.night)*U;for(let we of h)we.mat.opacity=we.night+(we.day-we.night)*U;o.color.set(8224972).lerp(new Ye(16773597),U),o.groundColor.set(2959176).lerp(new Ye(9071447),U),o.intensity=.42+.48*U,l.color.set(10398207).lerp(new Ye(16773336),U),l.intensity=.5+1.25*U,ee.intensity=1+7.5*re,ae.intensity=.6+4.2*re,Ke.intensity=.7+1.4*(.35+re*.65),O.intensity=.35+.75*re,Ie.intensity=.45+2.2*re,be.opacity=.05+.16*re,Ee.emissiveIntensity=.2+.8*re}function ct(U,re){C.update(U,re,{hover:$e==="character"}),ze.position.y=.72+Math.sin(re*1.8)*.012,ze.rotation.z=Math.sin(re*1.1)*.05+($e==="robot"?.12:0),ze.rotation.y=Math.sin(re*.7+1)*.14,pt.position.y=.35+Math.sin(re*2.6)*.02;let we=re%4.4,dt=we>4.15?.15+Math.abs(we-4.28)*5:1;mt.forEach($t=>{$t.scale.y=r1(dt,.15,1)*1.25});let gt=.97+Math.sin(re*7.3)*.015+Math.sin(re*2.1)*.015;if(ht.color.setScalar((at<.5?1:.86)*gt),at<.5)ht.color.setRGB(gt,gt,gt);else{let $t=.84*gt;ht.color.setRGB($t*.93,$t*.94,$t)}te.forEach($t=>{let ui=.86+Math.sin(re*2.2+$t.userData.phase)*.14,hi=1+(1-at)*.25;$t.scale.setScalar(ui*hi)});let St=.85+Math.sin(re*2.4)*.15;st.color.setRGB(.5*St,.92*St,.95*St);let qt=ge[$e]?1:0;s0=Ao(s0,qt,8,U)}function Rt(U){$e=U||""}function ln(U){C.setHoodieColor(U)}function Wi(){r.traverse(U=>{U.isMesh&&(U.geometry?.dispose?.(),(Array.isArray(U.material)?U.material:[U.material]).forEach(we=>{we&&(we.map&&we.map.isCanvasTexture&&we.map.dispose(),we.dispose?.())}))})}return{name:"room",group:r,interactive:nt,anchors:ge,character:C,update:ct,setDayFactor:Fe,setHover:Rt,setHoodieColor:ln,dispose:Wi}}var s0=0;function r1(s,e,t){return Math.max(e,Math.min(t,s))}var l0=38,a0=Math.tan(l0*Math.PI/360),Vi={exterior:{target:[0,-1.05,0],theta:.16,elev:.3,zoom:1,ox:0,oy:0,oz:0,fitW:5.65,fitH:5.3,thetaRange:[-1,1],elevRange:[.05,.62],zoomRange:[.82,1.32]},interior:{target:[.1,1.82,-.5],theta:.2,elev:.1,zoom:1,ox:0,oy:0,oz:0,fitW:5,fitH:3.15,thetaRange:[-.5,.58],elevRange:[0,.36],zoomRange:[.84,1.26]}},a1={exterior:{door:{theta:-.04,elev:.19,zoom:.84,ox:-.3,oy:.75,oz:-.3},mailbox:{theta:-.32,elev:.2,zoom:.95,ox:-1.35,oy:.75,oz:.45},telescope:{theta:.34,elev:.2,zoom:.95,ox:1.25,oy:.8,oz:.4},radio:{theta:-.2,elev:.22,zoom:.95,ox:-.95,oy:.65,oz:.1},cat:{theta:.08,elev:.2,zoom:.87,ox:.55,oy:.35,oz:.25}},interior:{character:{theta:.13,elev:.08,zoom:.86,ox:-1.1,oy:-.3,oz:.1},monitor:{theta:.1,elev:.08,zoom:.88,ox:.55,oy:-.05,oz:-.5},robot:{theta:.2,elev:.09,zoom:.88,ox:1.15,oy:-.3,oz:-.45},board:{theta:.06,elev:.12,zoom:.95,ox:.65,oy:.75,oz:-.3},notebook:{theta:.13,elev:.13,zoom:.85,ox:-.25,oy:-.35,oz:-.35},window:{theta:-.12,elev:.1,zoom:.93,ox:-1.5,oy:.4,oz:-.3}}};function o0(s){let e={};return s.traverse(t=>{t.name&&t.name.startsWith("anchor:")&&(e[t.name.slice(7)]=t)}),e}function o1(s){let e=s;for(;e;){if(e.userData&&e.userData.hotspotId)return e.userData.hotspotId;e=e.parent}return null}function c0(s){let{sceneRoot:e,markerLayer:t,veil:n,payload:i,tier:r="high",reducedMotion:a=!1,onHotspot:o=()=>{},onHover:l=()=>{},onSpaceChange:c=()=>{},onFirstFrame:u=()=>{},onHoverObject:h=()=>{},getSafeRect:d=null,initialTime:f=null}=s,g=i.appearance||{},x=r!=="low"&&!s.disableShadows,p=r==="high"?2:r==="mid"?1.6:1,m=new Bc({antialias:r!=="low",powerPreference:"high-performance",alpha:!1});m.setPixelRatio(Math.min(window.devicePixelRatio||1,p)),m.outputColorSpace=en,m.toneMapping=ja,m.toneMappingExposure=1.16,m.shadowMap.enabled=x,m.shadowMap.type=ql,m.domElement.className="scene-canvas",m.domElement.setAttribute("aria-hidden","true"),e.appendChild(m.domElement);let v=new Ea,S=new Mn(l0,1,.1,320),y=Qm();v.add(y.group);let E=n0({tier:r,shadows:x,appearance:g,reducedMotion:a});v.add(E.group);let b=r0({tier:r,shadows:x,appearance:g,reducedMotion:a});v.add(b.group),b.group.visible=!1;let _={exterior:o0(E.group),interior:b.anchors||o0(b.group)},M={exterior:E.interactive,interior:b.interactive},A="exterior",R=1,I=1,D={exterior:16,interior:11},P={exterior:16,interior:11},B={dx:0,dy:0},W={dx:0,dy:0},k={theta:Vi.exterior.theta,elev:Vi.exterior.elev,zoom:Vi.exterior.zoom,ox:0,oy:0,oz:0},V={value:1},j=f==="night"||f==="day"?f:g.time_mode==="night"?"night":"day",H="",Y="",_e=[],xe=new Map,We=!1,$=0,ve=0,He=0,qe=null,Ae=0,Xe=!1,ht=!1,Ke=0,rt=0,it=0,de=!1,Re=0,pe=m.domElement,Ne=new Ja,Ce=new Be,Ze=new z,ze=new z;function st(){let U={left:0,top:0,right:R,bottom:I};if(typeof d!="function")return U;let re=null;try{re=d()}catch{re=null}if(!re)return U;let we=li(re.left,0,R),dt=li(re.right,0,R),gt=li(re.top,0,I),St=li(re.bottom,0,I);return dt-we<Math.min(220,R*.35)||St-gt<Math.min(180,I*.35)?U:{left:we,top:gt,right:dt,bottom:St}}function pt(){let U=st(),re=Math.max(40,U.right-U.left),we=Math.max(40,U.bottom-U.top);for(let dt of Object.keys(Vi)){let gt=Vi[dt],St=gt.fitW*I/(a0*re),qt=gt.fitH*I/(a0*we);P[dt]=Math.max(St,qt)}W.dx=(U.left+U.right)/2-R/2,W.dy=(U.top+U.bottom)/2-I/2}function mt(){an.killTweensOf(D),an.killTweensOf(B),D.exterior=P.exterior,D.interior=P.interior,B.dx=W.dx,B.dy=W.dy,F()}function O(U=!1){if(!(R<=1)){if(pt(),!U||a){mt(),oe(),xe.size&&ae();return}an.killTweensOf(D),an.killTweensOf(B),an.to(D,{exterior:P.exterior,interior:P.interior,duration:.7,ease:"power3.inOut",overwrite:"auto"}),an.to(B,{dx:W.dx,dy:W.dy,duration:.7,ease:"power3.inOut",overwrite:"auto",onUpdate:F})}}function F(){S.aspect=R/Math.max(1,I),S.setViewOffset(R,I,-B.dx,-B.dy,R,I),S.updateProjectionMatrix()}function oe(){let U=Vi[A],re=D[A]*k.zoom,we=Math.cos(k.elev);ze.set(U.target[0]+k.ox,U.target[1]+k.oy,U.target[2]+k.oz),S.position.set(ze.x+Math.sin(k.theta)*we*re,ze.y+Math.sin(k.elev)*re,ze.z+Math.cos(k.theta)*we*re),S.lookAt(ze)}function ce(U=!1){let re=e.clientWidth||window.innerWidth,we=e.clientHeight||window.innerHeight;!U&&re===R&&we===I||(R=re,I=we,m.setSize(re,we,!1),pt(),mt(),ee(),oe(),xe.size&&ae())}function ee(){let U=Vi[A];k.theta=li(k.theta,U.thetaRange[0],U.thetaRange[1]),k.elev=li(k.elev,U.elevRange[0],U.elevRange[1]),k.zoom=li(k.zoom,U.zoomRange[0],U.zoomRange[1])}function be(U){let re=Vi[U];return{theta:re.theta,elev:re.elev,zoom:re.zoom,ox:0,oy:0,oz:0}}function ue(U){V.value=U,y.setDayFactor(U),E.setDayFactor(U),b.setDayFactor(U)}function Pe(U,re=!1){let we=U==="night"?0:1;if(j=we===0?"night":"day",document.documentElement.dataset.time=j,an.killTweensOf(V),re){ue(we);return}an.to(V,{value:we,duration:1.5,ease:"power2.inOut",onUpdate:()=>ue(V.value)})}function C(){return Pe(j==="night"?"day":"night"),j}function T(U){E.group.visible=U==="exterior",b.group.visible=U==="interior"}function q(U){A=U,T(U),an.killTweensOf(k),Object.assign(k,be(U)),Ge(null,!1),c(U),oe(),t&&(t.dataset.space=U)}function he(U,re={}){let we=U==="interior"?"interior":"exterior";if(we!==A){if(re.instant||!n){q(we);return}an.killTweensOf(n),n.style.pointerEvents="auto",an.timeline({defaults:{ease:"power2.inOut"}}).to(n,{opacity:1,duration:.32,ease:"power2.in"}).add(()=>q(we)).to(n,{opacity:0,duration:.5,ease:"power2.out"},"+=0.08").add(()=>{n.style.pointerEvents="none"})}}function ie(U){let re=(a1[A]||{})[U];re&&an.to(k,{...re,duration:1.05,ease:"power3.inOut",overwrite:"auto"})}function Ee(){an.to(k,{...be(A),duration:.9,ease:"power2.inOut",overwrite:"auto"})}function Ue(){if(t){t.innerHTML="",xe.clear();for(let U of _e){let re=document.createElement("button");re.type="button",re.className="hotspot",re.dataset.id=U.id,re.setAttribute("aria-label",U.label);let we=document.createElement("span");we.className="hotspot__pulse",we.setAttribute("aria-hidden","true");let dt=document.createElement("span");dt.className="hotspot__icon",dt.setAttribute("aria-hidden","true"),dt.innerHTML=U.icon||"";let gt=document.createElement("span");gt.className="hotspot__label",gt.textContent=U.label,re.append(we,dt,gt),re.addEventListener("click",St=>{St.stopPropagation(),o(U.id)}),re.addEventListener("pointerenter",()=>{We||Ge(U.id,!0)}),re.addEventListener("pointerleave",()=>{H===U.id&&Ge(null,!1)}),re.addEventListener("focus",()=>Ge(U.id,!0)),re.addEventListener("blur",()=>{H===U.id&&Ge(null,!1)}),t.appendChild(re),xe.set(U.id,re)}ae()}}function se(U){_e=Array.isArray(U)?U:[],Ue()}function ae(){if(!t||!xe.size)return;let U=_[A];for(let re of _e){let we=xe.get(re.id);if(!we)continue;let dt=U[re.id];if(!dt){we.hidden=!0;continue}dt.getWorldPosition(Ze),Ze.project(S);let gt=Ze.z>1||Ze.z<-1,St=(Ze.x*.5+.5)*R,qt=(-Ze.y*.5+.5)*I,$t=St<-40||St>R+40||qt<-40||qt>I+40;gt||$t?we.hidden=!0:(we.hidden=!1,we.style.transform=`translate3d(${St.toFixed(1)}px, ${qt.toFixed(1)}px, 0)`)}}function Te(U){Y=U||"",xe.forEach((re,we)=>re.classList.toggle("is-active",we===Y))}function Ge(U,re=!1){let we=U||null;if(we===(H||null)){re||h(we);return}H=we||"",xe.forEach((dt,gt)=>dt.classList.toggle("is-hover",gt===H)),pe.style.cursor=We?"grabbing":H?"pointer":"grab",b.setHover(A==="interior"?H:""),l(H||null),h(H||null)}function N(U){let re=pe.getBoundingClientRect();Ce.x=(U.clientX-re.left)/re.width*2-1,Ce.y=-((U.clientY-re.top)/re.height)*2+1}function te(U){N(U),Ne.setFromCamera(Ce,S);let re=Ne.intersectObjects(M[A],!0);for(let we of re){let dt=o1(we.object);if(dt)return dt}return null}function me(U){if(!(U.pointerType==="mouse"&&U.button!==0)){We=!0,qe=U.pointerId,$=0,ve=U.clientX,He=U.clientY;try{pe.setPointerCapture(U.pointerId)}catch{}pe.style.cursor="grabbing",an.killTweensOf(k)}}function Me(U){if(We&&U.pointerId===qe){let dt=U.clientX-ve,gt=U.clientY-He;ve=U.clientX,He=U.clientY,$+=Math.abs(dt)+Math.abs(gt);let St=Vi[A];k.theta-=dt*.0042,k.elev+=gt*.003,k.theta=li(k.theta,St.thetaRange[0],St.thetaRange[1]),k.elev=li(k.elev,St.elevRange[0],St.elevRange[1]);return}if(U.pointerType==="touch")return;let re=performance.now();if(re-Re<70)return;Re=re;let we=te(U);Ge(we,!1)}function Oe(U){if(!(!We||U.pointerId!==qe)){We=!1,qe=null;try{pe.releasePointerCapture(U.pointerId)}catch{}if(pe.style.cursor=H?"pointer":"grab",$<7){let re=te(U)||U.target&&U.target.closest&&U.target.closest(".hotspot")?.dataset.id||null;o(re||null)}}}function Ie(){We=!1,qe=null,pe.style.cursor=H?"pointer":"grab"}function nt(){We||Ge(null,!1)}function ge(U){U.preventDefault(),an.killTweensOf(k);let re=Vi[A],we=Math.exp((U.deltaMode===1?U.deltaY*18:U.deltaY)*9e-4);k.zoom=li(k.zoom*we,re.zoomRange[0],re.zoomRange[1])}function at(U){U.preventDefault()}pe.addEventListener("pointerdown",me),pe.addEventListener("pointermove",Me),pe.addEventListener("pointerup",Oe),pe.addEventListener("pointercancel",Ie),pe.addEventListener("pointerleave",nt),pe.addEventListener("wheel",ge,{passive:!1}),pe.addEventListener("contextmenu",U=>U.preventDefault());let $e=()=>ce();pe.addEventListener("webglcontextlost",at),window.addEventListener("resize",$e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>ce()).observe(e);function Fe(U){if(!Xe||ht)return;Ae=requestAnimationFrame(Fe);let re=Math.min(.05,Math.max(.001,(U-Ke)/1e3));Ke=U,rt+=re,y.update(re,rt),A==="exterior"?E.update(re,rt):b.update(re,rt),oe(),m.render(v,S),ae(),de||(de=!0,u()),it++}function ct(){ce(),T(A),Object.assign(k,be(A)),ue(V.value),oe(),Xe=!0,ht=!1,Ke=performance.now(),Ae=requestAnimationFrame(Fe)}function Rt(){Xe=!1,ht=!1,cancelAnimationFrame(Ae)}function ln(){if(Xe)if(document.hidden){if(ht)return;ht=!0,cancelAnimationFrame(Ae)}else ht&&(ht=!1,Ke=performance.now(),Ae=requestAnimationFrame(Fe))}document.addEventListener("visibilitychange",ln);function Wi(){Rt(),document.removeEventListener("visibilitychange",ln),window.removeEventListener("resize",$e),pe.removeEventListener("pointerdown",me),pe.removeEventListener("pointermove",Me),pe.removeEventListener("pointerup",Oe),pe.removeEventListener("pointercancel",Ie),pe.removeEventListener("pointerleave",nt),pe.removeEventListener("wheel",ge),an.killTweensOf(k),an.killTweensOf(V),b.dispose(),m.dispose()}return ce(),Pe(j,!0),pe.style.cursor="grab",{start:ct,stop:Rt,dispose:Wi,resize:ce,relayout:O,enter:he,focus:ie,resetFocus:Ee,setActive:Te,setMarkers:se,setTimeMode:Pe,toggleTime:C,getTimeMode:()=>j,setSound:U=>E.setSound(U),setCatVisible:U=>{E.setCatVisible(U),!U&&H==="cat"&&Ge(null,!1)},setHoodieColor:U=>b.setHoodieColor(U),setHover:Ge,getSpace:()=>A,getRenderer:()=>m}}function l1(s,e=3){let t=Math.floor(s.sampleRate*e),n=s.createBuffer(1,t,s.sampleRate),i=n.getChannelData(0),r=0;for(let a=0;a<t;a++){let o=Math.random()*2-1;r=(r+.02*o)/1.02,i[a]=r*3.2}return n}function cu(s,e,t,n=.6){let i=t.currentTime;s.cancelScheduledValues(i),s.setTargetAtTime(e,i,n/3)}function u0(){let s=null,e=null,t=!1,n="exterior",i=[],r={},a=window.AudioContext||window.webkitAudioContext,o=typeof a=="function";function l(){if(s)return!0;if(!o)return!1;try{s=new a}catch{return!1}e=s.createGain(),e.gain.value=0;let v=s.createDynamicsCompressor();v.threshold.value=-18,v.ratio.value=4,e.connect(v),v.connect(s.destination);let S=l1(s),y=s.createBufferSource();y.buffer=S,y.loop=!0;let E=s.createBiquadFilter();E.type="lowpass",E.frequency.value=420,E.Q.value=.4;let b=s.createGain();b.gain.value=1e-4,y.connect(E),E.connect(b),b.connect(e),y.start();let _=s.createOscillator();_.frequency.value=.07;let M=s.createGain();M.gain.value=170,_.connect(M),M.connect(E.frequency),_.start();let A=s.createOscillator();A.frequency.value=.11;let R=s.createGain();R.gain.value=.18,A.connect(R),R.connect(b.gain),A.start();let I=s.createBufferSource();I.buffer=S,I.loop=!0,I.playbackRate.value=1.37;let D=s.createBiquadFilter();D.type="bandpass",D.frequency.value=620,D.Q.value=.5;let P=s.createGain();P.gain.value=1e-4,I.connect(D),D.connect(P),P.connect(e),I.start();let B=s.createGain();B.gain.value=1e-4,B.connect(e),[58,116,174].forEach((xe,We)=>{let $=s.createOscillator();$.type="sine",$.frequency.value=xe;let ve=s.createGain();ve.gain.value=[.5,.22,.08][We],$.connect(ve),ve.connect(B),$.start()});let W=s.createBufferSource();W.buffer=S,W.loop=!0;let k=s.createBiquadFilter();k.type="bandpass",k.frequency.value=300,k.Q.value=.8;let V=s.createGain();V.gain.value=.32,W.connect(k),k.connect(V),V.connect(B),W.start();let j=s.createGain();j.gain.value=.5;let H=s.createDelay(1.5);H.delayTime.value=.42;let Y=s.createGain();Y.gain.value=.32;let _e=s.createGain();return _e.gain.value=.35,j.connect(e),j.connect(H),H.connect(Y),Y.connect(H),H.connect(_e),_e.connect(e),r={windGain:b,airGain:P,humGain:B,chimeGain:j,windFilter:E},c(.05),!0}function c(v=.8){if(!s)return;let S=n==="exterior";cu(r.windGain.gain,S?.5:.035,s,v),cu(r.airGain.gain,S?.12:.05,s,v),cu(r.humGain.gain,S?.02:.2,s,v),cu(r.chimeGain.gain,S?.42:.3,s,v)}let u=[523.25,587.33,659.25,783.99,880,1046.5];function h(){if(!s||!t||s.state!=="running")return;let v=Math.random()>.6?2:1;for(let S=0;S<v;S++){let y=s.currentTime+S*(.28+Math.random()*.22),E=u[Math.floor(Math.random()*u.length)]*(Math.random()>.75?.5:1),b=s.createOscillator();b.type="sine",b.frequency.value=E;let _=s.createOscillator();_.type="triangle",_.frequency.value=E*2.01;let M=s.createGain(),A=s.createGain();M.gain.setValueAtTime(1e-4,y),M.gain.exponentialRampToValueAtTime(.11,y+.012),M.gain.exponentialRampToValueAtTime(1e-4,y+2.4),A.gain.setValueAtTime(1e-4,y),A.gain.exponentialRampToValueAtTime(.025,y+.01),A.gain.exponentialRampToValueAtTime(1e-4,y+1.1),b.connect(M),_.connect(A),M.connect(r.chimeGain),A.connect(r.chimeGain),b.start(y),_.start(y),b.stop(y+2.6),_.stop(y+1.3)}}function d(){if(!s||!t||s.state!=="running"||n!=="exterior")return;let v=2300+Math.random()*1500,S=2+Math.floor(Math.random()*3),y=s.currentTime+.05;for(let E=0;E<S;E++){let b=y+E*(.11+Math.random()*.05),_=s.createOscillator();_.type="sine",_.frequency.setValueAtTime(v*(.92+Math.random()*.12),b),_.frequency.exponentialRampToValueAtTime(v*(1.2+Math.random()*.25),b+.05),_.frequency.exponentialRampToValueAtTime(v*.95,b+.1);let M=s.createGain();M.gain.setValueAtTime(1e-4,b),M.gain.exponentialRampToValueAtTime(.032,b+.015),M.gain.exponentialRampToValueAtTime(1e-4,b+.12);let A=s.createStereoPanner?s.createStereoPanner():null;A&&(A.pan.value=Math.random()*1.6-.8),_.connect(M),A?(M.connect(A),A.connect(e)):M.connect(e),_.start(b),_.stop(b+.16)}}function f(){g();let v=()=>{h(),i.push(window.setTimeout(v,5200+Math.random()*6500))},S=()=>{d(),i.push(window.setTimeout(S,2600+Math.random()*5200))};i.push(window.setTimeout(v,1800)),i.push(window.setTimeout(S,2200))}function g(){i.forEach(v=>window.clearTimeout(v)),i=[]}async function x(v){let S=!!v;if(S&&!l())return{ok:!1,reason:"unsupported"};if(t=S,!s)return{ok:!1,reason:"unsupported"};if(S){try{await s.resume()}catch{}return e.gain.cancelScheduledValues(s.currentTime),e.gain.setTargetAtTime(.85,s.currentTime,.35),f(),s.state!=="running"?{ok:!1,reason:"suspended"}:{ok:!0}}return g(),e.gain.cancelScheduledValues(s.currentTime),e.gain.setTargetAtTime(1e-4,s.currentTime,.2),{ok:!0}}function p(v){n=v==="interior"?"interior":"exterior",c(1.1)}function m(){if(g(),s)try{s.close()}catch{}s=null,t=!1}return{supported:o,setEnabled:x,setSpace:p,dispose:m,get enabled(){return t},get state(){return s?s.state:"none"}}}var h0={door:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M3 21h18"/><circle cx="14.5" cy="12" r="1"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',telescope:'<path d="m4 14 14-9 3 5-14 9z"/><path d="m8 15 1 5"/><path d="m17 5 3-2"/><path d="M10.5 12.5 15 19"/><path d="M6.5 13.8 5 18.5"/>',radio:'<rect x="3" y="8" width="18" height="12" rx="3"/><path d="m8 8 8-5"/><circle cx="8" cy="14" r="2.5"/><path d="M14 12h4M14 16h4"/>',cat:'<path d="M5 9 4 4l4 3a8 8 0 0 1 8 0l4-3-1 5a7 7 0 1 1-14 0z"/><path d="M9 12h.01M15 12h.01M10 15c1.2 1 2.8 1 4 0"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',monitor:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',notebook:'<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M8 8h8M8 12h6"/>',window:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M4 12h16"/>',home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6"/>',"arrow-left":'<path d="M19 12H5M11 6l-6 6 6 6"/>',"arrow-up-right":'<path d="M7 17 17 7M8 7h9v9"/>',external:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',github:'<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V20"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 8v.01M12 17v-3.5a2.5 2.5 0 0 1 5 0V17M12 11v6"/>',send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',check:'<path d="m5 12 4.5 4.5L19 7"/>',download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',mouse:'<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',volume:'<path d="M4 10v4h3l4 3.5v-11L7 10z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11"/>'};function _t(s,e=""){let t=h0[s]||h0.sparkles;return`<svg${e?` class="${e}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`}function fe(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ud(s){return String(s||"").split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean)}function Bs(s){return/^https?:\/\//i.test(String(s||""))}function ra(s){return Bs(s)?' target="_blank" rel="noopener noreferrer"':""}function c1(s){let e=document.getElementById(s);if(!e)return null;try{return JSON.parse(e.textContent||"null")}catch{return null}}var us=document.documentElement,on=c1("site-data"),d0=document.getElementById("static-content"),An=document.getElementById("site-loader"),Fd=document.getElementById("site-shell"),ei=document.getElementById("panel"),Ro=document.getElementById("panel-inner"),f0=document.getElementById("toast-stack"),u1=document.getElementById("scene-root"),Od=document.getElementById("hotspot-layer"),h1=document.getElementById("scene-veil"),Co=document.getElementById("menu-toggle"),Si=document.getElementById("mobile-menu"),aa=document.getElementById("theme-toggle"),cs=document.getElementById("sound-toggle"),jT=document.getElementById("site-header");on?d1().catch(s=>{console.error("[wm] boot failed",s),Bd()}):us.classList.add("mode-fallback");async function d1(){let s=on.locale,e=on.ui||{},t=F=>e[F]??F,n=(F,oe="")=>{if(F==null)return oe;if(typeof F=="string")return F||oe;let ce=F[s];if(typeof ce=="string"&&ce.trim()!=="")return ce;let ee=F.en;return typeof ee=="string"&&ee!==""?ee:oe},i=new URLSearchParams(location.search),r=i.get("lite")==="1",a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1;try{let F=document.createElement("canvas");o=!!(window.WebGLRenderingContext&&(F.getContext("webgl2")||F.getContext("webgl")))}catch{o=!1}if(pt(),r||!o){Bd();return}M(t);try{await Promise.race([document.fonts.ready,new Promise(F=>setTimeout(F,1200))])}catch{}let l=f1(i),c=u0();function u(){let F=window.innerWidth||us.clientWidth,oe=window.innerHeight||us.clientHeight,ce=(us.dir||"ltr")==="rtl",ee=document.body.classList.contains("panel-open"),be=64;if(ee){if(F>900){let C=Math.max(12,Math.min(30,F*.022)),T=Math.min(ei&&ei.dataset.kind==="projects"?1020:560,F-28);if(F-T-C-28>=400)return ce?{left:C+T+18,right:F-16,top:76,bottom:oe-be}:{left:16,right:F-C-T-18,top:76,bottom:oe-be}}return{left:8,right:F-8,top:68,bottom:oe-44}}let ue=document.querySelector(".hero__inner"),Pe=ue?ue.getBoundingClientRect():null;if(Pe&&Pe.width>10&&Pe.height>10){let C=(Pe.left+Pe.right)/2;if(Math.abs(C-F/2)<Math.max(18,F*.03)&&Pe.width>F*.5){let he=Math.max(96,Math.min(Pe.bottom+8,oe*.62));return{left:8,right:F-8,top:he,bottom:oe-54}}let q=26;return C<F/2?{left:Pe.right+q,right:F-14,top:70,bottom:oe-be}:{left:14,right:Pe.left-q,top:70,bottom:oe-be}}return{left:0,right:F,top:0,bottom:oe}}let h;try{h=c0({sceneRoot:u1,markerLayer:Od,veil:h1,payload:on,tier:l,reducedMotion:a,getSafeRect:()=>u(),initialTime:us.dataset.time==="night"?"night":"day",onHotspot:F=>I(F),onHover:F=>{},onSpaceChange:F=>{if(c.setSpace(F),F==="interior"){if(m){let oe=m;m=null,oe()}}else m=null},onFirstFrame:()=>R()})}catch(F){console.error("[wm] WebGL init failed",F),Bd();return}let d=[{id:"door",label:t("hs_door"),icon:_t("door")},{id:"mailbox",label:t("hs_mailbox"),icon:_t("mail")},{id:"telescope",label:t("hs_telescope"),icon:_t("telescope")},{id:"radio",label:t("hs_radio"),icon:_t("radio")},{id:"cat",label:t("hs_cat"),icon:_t("cat")},{id:"character",label:t("hs_character"),icon:_t("user")},{id:"monitor",label:t("hs_monitor"),icon:_t("monitor")},{id:"robot",label:t("hs_robot"),icon:_t("sparkles")},{id:"board",label:t("hs_board"),icon:_t("map")},{id:"notebook",label:t("hs_notebook"),icon:_t("notebook")},{id:"window",label:t("hs_window"),icon:_t("window")}];h.setMarkers(d);let f=null,g=null,x="all",p=null,m=null,v=!1,S=us.dataset.time==="night"?"night":"day",y=0,E=-1,b=!1;h.setHoodieColor(on.appearance&&on.appearance.hoodie_color||"#e3a43b"),on.appearance&&on.appearance.show_cat===!1&&h.setCatVisible(!1),Ce();let _=on.initialProject||"";_&&h.enter("interior",{instant:!0}),h.start();function M(F){let oe=An?An.querySelector("[data-loader-text]"):null,ce=An?An.querySelector("[data-loader-bar]"):null;if(!An)return;let ee=0,be=8,ue=["loading_1","loading_2","loading_3","loading_4"];ce&&(ce.style.width=be+"%");let Pe=()=>{!An||An.dataset.done==="1"||(ee=Math.min(ue.length-1,Math.floor(ee+1)),oe&&(oe.textContent=F(ue[Math.min(3,ee)])),be=Math.min(86,be+14+Math.random()*12),ce&&(ce.style.width=be.toFixed(0)+"%"))};An.dataset.timer=String(window.setInterval(Pe,850)),oe&&(oe.textContent=F("loading_1"))}function A(){if(!An)return;An.dataset.done="1",window.clearInterval(Number(An.dataset.timer||0));let F=An.querySelector("[data-loader-bar]");F&&(F.style.width="100%"),An.classList.add("is-done"),window.setTimeout(()=>{An.hidden=!0},700)}function R(){b||(b=!0,window.__wmBooted=!0,us.classList.remove("mode-loading","mode-fallback"),us.classList.add("mode-3d"),A(),h.relayout(!1),de(),_&&(on.projects.some(oe=>oe.slug===_)?P("projects",{project:_}):P("projects")))}function I(F){if(!F){Ne(),f&&W();return}switch(Ne(),F){case"door":W({silent:!0}),h.getSpace()==="exterior"?(h.enter("interior"),m=()=>P("about",{focus:"character"})):P("about");break;case"mailbox":P("contact",{focus:"mailbox"});break;case"telescope":P("now",{focus:"telescope"});break;case"radio":ze(!0);break;case"cat":pe();break;case"character":P("about",{focus:"character"});break;case"monitor":P("projects",{focus:"monitor"});break;case"robot":P("skills",{focus:"robot"});break;case"board":P("journey",{focus:"board"});break;case"notebook":P("more",{focus:"notebook"});break;case"window":W({silent:!0}),h.enter("exterior");break;default:break}}function D(F){if(Ne(),F==="home"){W({silent:!0}),h.getSpace()==="interior"&&h.enter("exterior");return}if(F==="contact"){P("contact");return}if(F==="more"){P("more");return}let ce={about:"about",projects:"projects",skills:"skills",journey:"journey"}[F];ce&&(h.getSpace()==="exterior"?(h.enter("interior"),m=()=>P(ce,{focus:ce==="about"?"character":ce==="projects"?"monitor":ce==="skills"?"robot":"board"})):P(ce))}function P(F,oe={}){h.getSpace()==="interior"||["about","projects","skills","journey","now","more","contact"].includes(F),f||(p=document.activeElement),f=F,F==="projects"&&(g=oe.project||null,oe.project&&(x="all")),k(),ei.hidden=!1,ei.dataset.kind=F,document.body.classList.add("panel-open"),requestAnimationFrame(()=>ei.classList.add("is-open")),h.relayout(!0);let ce=oe.focus||B(F);ce?h.focus(ce):h.resetFocus(),h.setActive(ce||"");let ee=F==="now"?"skills":F;document.querySelectorAll(".nav-link").forEach(ue=>{let Pe=ue.dataset.section===ee;ue.classList.toggle("is-active",Pe),Pe?ue.setAttribute("aria-current","true"):ue.removeAttribute("aria-current")});let be=ei.querySelector("[data-panel-focus]")||ei.querySelector(".panel__close");be&&window.setTimeout(()=>{try{be.focus({preventScroll:!0})}catch{}},80)}function B(F){switch(F){case"about":return"character";case"projects":return"monitor";case"skills":return"robot";case"journey":return"board";case"contact":return h.getSpace()==="exterior"?"mailbox":null;case"more":return"notebook";default:return null}}function W(F={}){if(f){if(f=null,g=null,ei.classList.remove("is-open"),document.body.classList.remove("panel-open"),ei.removeAttribute("data-kind"),h.relayout(!0),h.resetFocus(),h.setActive(""),document.querySelectorAll(".nav-link").forEach(oe=>{oe.classList.remove("is-active"),oe.removeAttribute("aria-current")}),window.setTimeout(()=>{f||(ei.hidden=!0,Ro.innerHTML="")},320),!F.silent&&p&&typeof p.focus=="function")try{p.focus({preventScroll:!0})}catch{}p=null}}function k(){if(!f)return;if(f==="projects"){Ro.innerHTML=rt();return}let F=H(f);Ro.innerHTML=F}function V(F){return(on.sections||[]).find(oe=>oe.key===F)||null}function j(F,oe,ce,ee=""){return`
      <div class="panel__card ${ee}">
        <header class="panel__head">
          <div class="panel__heading">
            ${oe?`<p class="panel__eyebrow"><span class="eyebrow-dot"></span>${fe(oe)}</p>`:""}
            <h2 class="panel__title" id="panel-title" tabindex="-1" data-panel-focus>${fe(F)}</h2>
          </div>
          <button type="button" class="panel__close" data-close-panel aria-label="${fe(t("close"))}">${_t("x")}</button>
        </header>
        <div class="panel__body">${ce}</div>
      </div>`}function H(F){switch(F){case"about":return Y();case"skills":return xe();case"journey":return We();case"contact":return $();case"more":return ve();case"now":return _e();default:return""}}function Y(){let F=V("about");if(!F)return"";let oe=(F.facts||[]).filter(ee=>n(ee.label)||n(ee.value)),ce=`
      <p class="panel__lead">${fe(n(F.intro))}</p>
      <div class="prose">${Ud(n(F.body)).map(ee=>`<p>${fe(ee)}</p>`).join("")}</div>
      ${oe.length?`
        <h3 class="panel__subtitle">${fe(t("about_facts"))}</h3>
        <ul class="facts">
          ${oe.map(ee=>`<li><span>${fe(n(ee.label))}</span><strong>${fe(n(ee.value))}</strong></li>`).join("")}
        </ul>`:""}
      <div class="panel__actions">
        ${on.resume?`<a class="btn btn--primary btn--small" href="${fe(on.resume)}" target="_blank" rel="noopener">${_t("download")}<span>${fe(t("resume"))}</span></a>`:""}
        <button type="button" class="btn btn--ghost btn--small" data-goto="contact">${_t("send")}<span>${fe(t("contact_direct"))}</span></button>
      </div>`;return j(n(F.title),n(F.eyebrow),ce)}function _e(){let F=V("skills"),oe=F?F.learning||[]:[],ce=`
      <div class="now__sky" aria-hidden="true">
        <span class="now__star now__star--a"></span><span class="now__star now__star--b"></span><span class="now__star now__star--c"></span>
        <span class="now__orbit">${_t("telescope")}</span>
      </div>
      <p class="panel__lead">${fe(t("now_intro"))}</p>
      ${oe.length?`
        <ol class="now__list">
          ${oe.map((ee,be)=>`
            <li>
              <span class="now__num">${String(be+1).padStart(2,"0")}</span>
              <div><strong>${fe(n(ee.title))}</strong><p>${fe(n(ee.note))}</p></div>
            </li>`).join("")}
        </ol>`:`<p class="empty">${fe(t("now_empty"))}</p>`}
      <div class="panel__actions">
        <button type="button" class="btn btn--ghost btn--small" data-goto="skills">${_t("sparkles")}<span>${fe(n(F?F.nav:{en:"Skills"}))}</span></button>
      </div>`;return j(t("now_title"),t("now_eyebrow"),ce,"panel__card--now")}function xe(){let F=V("skills");if(!F)return"";let oe=(F.groups||[]).filter(be=>n(be.name)||(be.tags||[]).length),ce=F.learning||[],ee=`
      <p class="panel__lead">${fe(n(F.intro))}</p>
      <div class="skill-groups">
        ${oe.map(be=>`
          <section class="skill-group">
            <h3>${fe(n(be.name))}</h3>
            <div class="tag-row">${(be.tags||[]).map(ue=>`<span class="tag">${fe(ue)}</span>`).join("")}</div>
          </section>`).join("")}
      </div>
      ${ce.length?`
        <section class="learning">
          <h3 class="learning__title">${_t("telescope")}<span>${fe(t("skills_learning"))}</span></h3>
          <ul class="learning__list">
            ${ce.map(be=>`
              <li><strong>${fe(n(be.title))}</strong><p>${fe(n(be.note))}</p></li>`).join("")}
          </ul>
        </section>`:""}`;return j(n(F.title),n(F.eyebrow),ee)}function We(){let F=V("journey");if(!F)return"";let oe={education:t("journey_education"),work:t("journey_work"),learning:t("journey_learning"),milestone:t("journey_milestone")},ce=F.items||[],ee=`
      <p class="panel__lead">${fe(n(F.intro))}</p>
      <ol class="timeline">
        ${ce.map(be=>`
          <li class="timeline__item timeline__item--${fe(be.kind)}">
            <span class="timeline__dot" aria-hidden="true"></span>
            <div class="timeline__top">
              <span class="chip">${fe(n(be.period))}</span>
              <span class="timeline__kind">${fe(oe[be.kind]||be.kind)}</span>
            </div>
            <h3>${fe(n(be.title))}</h3>
            <p class="timeline__place">${fe(n(be.place))}</p>
            <p>${fe(n(be.description))}</p>
          </li>`).join("")}
      </ol>`;return j(n(F.title),n(F.eyebrow),ee)}function $(){let F=V("contact");if(!F)return"";let oe=(F.socials||[]).filter(be=>be.url&&Bs(be.url)),ce=F.form_enabled?`
      <form class="contact-form" data-contact-form novalidate>
        <input type="hidden" name="_contact_token" value="${fe(on.contactToken)}">
        <input type="hidden" name="locale" value="${fe(s)}">
        <div class="hp-field" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-row">
          <label class="field"><span>${fe(t("contact_name"))}</span>
            <input type="text" name="name" required maxlength="120" autocomplete="name" placeholder="${fe(t("contact_placeholder_name"))}">
          </label>
          <label class="field"><span>${fe(t("contact_email"))}</span>
            <input type="email" name="email" required maxlength="190" autocomplete="email" placeholder="${fe(t("contact_placeholder_email"))}">
          </label>
        </div>
        <label class="field"><span>${fe(t("contact_subject"))}</span>
          <input type="text" name="subject" maxlength="190" placeholder="${fe(t("contact_placeholder_subject"))}">
        </label>
        <label class="field"><span>${fe(t("contact_message"))}</span>
          <textarea name="message" rows="4" required maxlength="6000" placeholder="${fe(t("contact_message"))}"></textarea>
        </label>
        <div class="form-foot">
          <button class="btn btn--primary" type="submit" data-submit>
            ${_t("send")}<span data-submit-label>${fe(t("contact_send"))}</span>
          </button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </div>
      </form>`:`<p class="contact-off">${_t("info")}<span>${fe(t("contact_off"))}</span></p>`,ee=`
      <p class="panel__lead">${fe(n(F.intro))}</p>
      <div class="contact-grid">
        <div class="contact-info">
          ${F.email?`
            <span class="contact-label">${fe(t("contact_direct"))}</span>
            <a class="contact-email" href="mailto:${fe(F.email)}">${fe(F.email)}${_t("arrow-up-right")}</a>`:""}
          ${oe.length?`
            <span class="contact-label">${fe(t("contact_find"))}</span>
            <div class="socials">
              ${oe.map(be=>`<a href="${fe(be.url)}" target="_blank" rel="noopener noreferrer">${_t(be.icon||"link")}<span>${fe(be.label||be.url)}</span></a>`).join("")}
            </div>`:""}
          ${n(F.note)?`<p class="contact-note">${_t("clock")}<span>${fe(n(F.note))}</span></p>`:""}
        </div>
        ${ce}
      </div>`;return j(n(F.title),n(F.eyebrow),ee)}function ve(){let F=on.customSections||[];if(!F.length)return j(t("more_nav"),t("more_title"),`<p class="empty">${fe(t("more_empty"))}</p>`);let oe=F.map(ce=>{let ee=ce.items||[],be="";if(ce.type==="links"){let ue=ee.filter(Pe=>Pe.url&&Bs(Pe.url));ue.length&&(be=`<div class="link-list">${ue.map(Pe=>`
            <a href="${fe(Pe.url)}"${ra(Pe.url)}>
              <span><strong>${fe(n(Pe.title))}</strong>${n(Pe.subtitle)?`<small>${fe(n(Pe.subtitle))}</small>`:""}</span>
              ${_t("arrow-up-right")}
            </a>`).join("")}</div>`)}else ce.type==="timeline"?ee.length&&(be=`<ol class="timeline timeline--compact">${ee.map(ue=>`
            <li class="timeline__item">
              <span class="timeline__dot" aria-hidden="true"></span>
              ${n(ue.subtitle)?`<span class="chip">${fe(n(ue.subtitle))}</span>`:""}
              <h4>${fe(n(ue.title))}</h4>
              ${n(ue.body)?`<p>${fe(n(ue.body))}</p>`:""}
              ${ue.url&&Bs(ue.url)?`<a class="text-link" href="${fe(ue.url)}"${ra(ue.url)}>${fe(t("open"))}${_t("arrow-up-right")}</a>`:""}
            </li>`).join("")}</ol>`):ce.type==="text"?ee.length&&(be=`<div class="plain-items">${ee.map(ue=>`
            <div>
              <h4>${fe(n(ue.title))}</h4>
              ${n(ue.subtitle)?`<p class="plain-items__sub">${fe(n(ue.subtitle))}</p>`:""}
              ${n(ue.body)?`<p>${fe(n(ue.body))}</p>`:""}
              ${ue.url&&Bs(ue.url)?`<a class="text-link" href="${fe(ue.url)}"${ra(ue.url)}>${fe(t("open"))}${_t("arrow-up-right")}</a>`:""}
            </div>`).join("")}</div>`):ee.length&&(be=`<div class="note-cards">${ee.map(ue=>`
          <article class="note-card">
            <h4>${fe(n(ue.title))}</h4>
            ${n(ue.subtitle)?`<p class="note-card__sub">${fe(n(ue.subtitle))}</p>`:""}
            ${n(ue.body)?`<p>${fe(n(ue.body))}</p>`:""}
            ${ue.url&&Bs(ue.url)?`<a class="text-link" href="${fe(ue.url)}"${ra(ue.url)}>${fe(t("open"))}${_t("arrow-up-right")}</a>`:""}
          </article>`).join("")}</div>`);return`
        <section class="note-section note-section--${fe(ce.type)}">
          <p class="note-section__eyebrow"><span class="eyebrow-dot"></span>${fe(n(ce.eyebrow))}</p>
          <h3>${fe(n(ce.title))}</h3>
          ${n(ce.intro)?`<p class="note-section__intro">${fe(n(ce.intro))}</p>`:""}
          <div class="prose">${Ud(n(ce.body)).map(ue=>`<p>${fe(ue)}</p>`).join("")}</div>
          ${be}
        </section>`}).join("");return j(t("more_nav"),t("more_title"),`<div class="notes-wrap">${oe}</div>`)}function He(){return on.projects||[]}function qe(F){return He().find(oe=>oe.slug===F)||null}function Ae(F){let oe=He();return F==="trash"?oe.filter(ce=>ce.status==="archived"):oe.filter(ce=>ce.status!=="archived"&&(F==="all"||ce.folder===F))}function Xe(F){return{all:t("os_all"),web:t("folder_web"),ai:t("folder_ai"),experiments:t("folder_experiments"),trash:t("folder_archive")}[F]||F}function ht(F){return{live:t("status_live"),wip:t("status_wip"),archived:t("status_archived")}[F]||F}function Ke(){try{return new Intl.DateTimeFormat(s==="fa"?"fa-IR":"en-US",{hour:"2-digit",minute:"2-digit"}).format(new Date)}catch{return""}}function rt(){let F=V("projects"),oe=F?n(F.os_title,"WebMirza OS"):"WebMirza OS",ce=g?qe(g):null,ee=["all","web","ai","experiments","trash"],be={};ee.forEach(C=>{be[C]=Ae(C).length});let ue=ee.map(C=>`
      <button type="button" class="os__folder${!ce&&x===C?" is-active":""}" data-os-folder="${C}">
        <span class="os__folder-icon">${_t(C==="trash"?"trash":C==="all"?"layers":"folder")}</span>
        <span class="os__folder-name">${fe(Xe(C))}</span>
        <span class="os__folder-count">${be[C]}</span>
      </button>`).join(""),Pe;if(ce){let C=ce.cover||"",T=ce.demo_url||"",q=ce.github_url||"",he=ce.tech||[];Pe=`
        <div class="os__detail" data-panel-focus tabindex="-1">
          <div class="os__detail-bar">
            <button type="button" class="os__back" data-os-back>${_t("arrow-left","flip-rtl")}<span>${fe(t("back"))}</span></button>
            <span class="os__path">C:\\webmirza\\projects\\${fe(ce.slug)}</span>
          </div>
          <div class="os__cover">
            ${C?`<img src="${fe(C)}" alt="${fe(n(ce.title))}" width="800" height="600">`:""}
          </div>
          <div class="os__meta">
            <span class="status-pill status-pill--${fe(ce.status)}">${fe(ht(ce.status))}</span>
            ${ce.featured?`<span class="os__badge os__badge--star">${_t("star")}${fe(t("featured"))}</span>`:""}
            <span class="os__badge">${fe(Xe(ce.folder))}</span>
            ${ce.year?`<span class="os__badge">${fe(ce.year)}</span>`:""}
          </div>
          <h3 class="os__detail-title">${fe(n(ce.title))}</h3>
          <p class="os__detail-summary">${fe(n(ce.summary))}</p>
          <div class="os__detail-text prose">${Ud(n(ce.description)).map(ie=>`<p>${fe(ie)}</p>`).join("")}</div>
          ${he.length?`
            <div class="os__tech">
              <span class="os__tech-label">${fe(t("built_with"))}</span>
              <div class="tag-row">${he.map(ie=>`<span class="tag">${fe(ie)}</span>`).join("")}</div>
            </div>`:""}
          <div class="os__links">
            ${T&&Bs(T)?`<a class="btn btn--primary btn--small" href="${fe(T)}"${ra(T)}>${_t("external")}<span>${fe(t("visit"))}</span></a>`:""}
            ${q&&Bs(q)?`<a class="btn btn--ghost btn--small" href="${fe(q)}"${ra(q)}>${_t("github")}<span>${fe(t("view_code"))}</span></a>`:""}
            <a class="btn btn--ghost btn--small" href="${fe(on.urls.projects+"/"+encodeURIComponent(ce.slug))}">${_t("arrow-up-right")}<span>${fe(t("open_in_os"))} \xB7 ${fe(t("project"))}</span></a>
          </div>
        </div>`}else{let C=Ae(x),T=x==="trash"?`<p class="os__hint">${fe(t("os_trash_hint"))}</p>`:"",q=C.length?`
        <div class="os__grid">
          ${C.map((he,ie)=>`
            <button type="button" class="os-card" data-os-project="${fe(he.slug)}" style="--i:${ie}">
              <span class="os-card__cover">
                ${he.cover?`<img src="${fe(he.cover)}" alt="" loading="lazy" decoding="async" width="800" height="600">`:""}
                <span class="status-pill status-pill--${fe(he.status)}">${fe(ht(he.status))}</span>
              </span>
              <span class="os-card__body">
                <span class="os-card__meta">${fe(Xe(he.folder))}${he.year?` \xB7 ${fe(he.year)}`:""}</span>
                <strong class="os-card__title">${fe(n(he.title))}</strong>
                <span class="os-card__summary">${fe(n(he.summary))}</span>
                <span class="os-card__foot">
                  <span class="os-card__tags">${(he.tech||[]).slice(0,3).map(Ee=>`<span>${fe(Ee)}</span>`).join("")}</span>
                  <span class="os-card__open">${_t("arrow-right","flip-rtl")}</span>
                </span>
              </span>
            </button>`).join("")}
        </div>`:`<p class="os__empty">${_t("folder")}<span>${fe(t("os_empty"))}</span></p>`;Pe=`
        <div class="os__list" data-panel-focus tabindex="-1">
          <div class="os__list-head">
            <h3>${fe(Xe(x))}</h3>
            ${T}
          </div>
          ${q}
        </div>`}return`
      <div class="os panel__card panel__card--os">
        <div class="os__bar">
          <span class="os__dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="os__title">${_t("monitor")}<span>${fe(oe)}</span></span>
          <span class="os__clock">${fe(Ke())}</span>
          <button type="button" class="panel__close panel__close--os" data-close-panel aria-label="${fe(t("close"))}">${_t("x")}</button>
        </div>
        <div class="os__body">
          <aside class="os__side" aria-label="${fe(Xe("all"))}">
            <div class="os__side-title">${fe(t("projects"))}</div>
            ${ue}
            <div class="os__side-note">
              ${_t("sparkles")}
              <span>${fe(n(F?F.intro:{en:""}))}</span>
            </div>
          </aside>
          <section class="os__main" aria-label="${fe(oe)}">
            ${Pe}
          </section>
        </div>
        <div class="os__task" aria-hidden="true">
          <span class="os__start"><i></i>${fe(on.brand)}</span>
          <span class="os__task-tab">${_t("folder")}${fe(ce?n(ce.title):Xe(x))}</span>
          <span class="os__task-spacer"></span>
          <span>${fe(oe)}</span>
        </div>
      </div>`}Ro.addEventListener("click",F=>{let oe=F.target instanceof Element?F.target:null;if(!oe)return;if(oe.closest("[data-close-panel]")){W();return}let ce=oe.closest("[data-goto]");if(ce){D(ce.dataset.goto);return}let ee=oe.closest("[data-os-folder]");if(ee){x=ee.dataset.osFolder||"all",g=null,k(),h.focus("monitor");let ue=ei.querySelector("[data-panel-focus]");ue&&ue.focus({preventScroll:!0});return}let be=oe.closest("[data-os-project]");if(be){g=be.dataset.osProject,k();let ue=ei.querySelector("[data-panel-focus]");ue&&ue.focus({preventScroll:!0});return}if(oe.closest("[data-os-back]")){g=null,k();let ue=ei.querySelector("[data-panel-focus]");ue&&ue.focus({preventScroll:!0})}}),Ro.addEventListener("submit",F=>{let oe=F.target;!(oe instanceof HTMLFormElement)||!oe.matches("form[data-contact-form]")||(F.preventDefault(),it(oe))});async function it(F){let oe=F.querySelector("[data-form-status]"),ce=F.querySelector("[data-submit]"),ee=F.querySelector("[data-submit-label]"),be={name:F.elements.namedItem("name"),email:F.elements.namedItem("email"),message:F.elements.namedItem("message")},ue=(he,ie)=>{oe&&(oe.textContent=he,oe.dataset.kind=ie||"")},Pe=be.name&&be.name.value?be.name.value.trim():"",C=be.email&&be.email.value?be.email.value.trim():"",T=be.message&&be.message.value?be.message.value.trim():"";if(!Pe||!C||!T){ue(t("contact_required"),"error");return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C)){ue(t("contact_invalid_email"),"error");return}let q=new FormData(F);q.set("expect","json"),ce&&(ce.disabled=!0),ee&&(ee.textContent=t("contact_sending")),ue("","");try{let he=await fetch(on.urls.contact,{method:"POST",body:q,headers:{Accept:"application/json","X-Requested-With":"XMLHttpRequest"},credentials:"same-origin"}),ie=null;try{ie=await he.json()}catch{ie=null}if(ie&&ie.ok){let se=document.createElement("div");se.className="contact-success",se.setAttribute("role","status"),se.innerHTML=`<span class="contact-success__icon">${_t("check")}</span><h3>${fe(t("contact_success"))}</h3>`;let ae=F.closest(".contact-grid");ae&&ae.classList.add("is-sent"),F.replaceWith(se);return}let Ee=ie&&ie.code?ie.code:"server",Ue={rate:t("contact_rate"),required:t("contact_required"),email:t("contact_invalid_email"),expired:t("contact_error"),length:t("contact_error"),server:t("contact_error")};ue(Ue[Ee]||t("contact_error"),"error")}catch{ue(t("contact_error"),"error")}finally{ce&&(ce.disabled=!1),ee&&(ee.textContent=t("contact_send"))}}function de(){if(document.getElementById("cat-bubble"))return;let F=document.createElement("div");F.id="cat-bubble",F.className="cat-bubble",F.hidden=!0,F.innerHTML=`
      <span class="cat-bubble__tail" aria-hidden="true"></span>
      <span class="cat-bubble__cat" aria-hidden="true">${_t("cat")}</span>
      <p class="cat-bubble__text" data-cat-text></p>
      <button type="button" class="cat-bubble__btn" data-cat-pet>${_t("sparkles")}<span>${fe(t("cat_pet"))}</span></button>`,Fd.appendChild(F),F.querySelector("[data-cat-pet]").addEventListener("click",()=>Re(!0))}function Re(F){let oe=[t("cat_1"),t("cat_2"),t("cat_3"),t("cat_4"),t("cat_5")],ce;F?ce=(E+1+Math.floor(Math.random()*(oe.length-1)))%oe.length:ce=Math.floor(Math.random()*oe.length),ce===E&&oe.length>1&&(ce=(ce+1)%oe.length),E=ce;let ee=document.getElementById("cat-bubble");if(ee){let be=ee.querySelector("[data-cat-text]");be&&(be.textContent=oe[ce]),ee.classList.remove("is-pop"),ee.offsetWidth,ee.classList.add("is-pop")}h.getSpace()==="exterior"&&h.setHover("cat",!0)}function pe(){let F=document.getElementById("cat-bubble");F&&(Re(!1),F.hidden=!1,F.classList.add("is-open"),window.clearTimeout(y),y=window.setTimeout(Ne,9e3))}function Ne(){let F=document.getElementById("cat-bubble");!F||F.hidden||(F.classList.remove("is-open"),window.clearTimeout(y),window.setTimeout(()=>{F&&!F.classList.contains("is-open")&&(F.hidden=!0)},260),h.getSpace()==="exterior"&&h.setHover(null,!1))}function Ce(){if(!aa)return;let F=t(S==="night"?"theme_to_day":"theme_to_night");aa.setAttribute("aria-label",F),aa.setAttribute("title",F),aa.setAttribute("aria-pressed",S==="night"?"true":"false")}function Ze(){S=h.toggleTime(),us.dataset.time=S;try{localStorage.setItem("wm_time",S)}catch{}Ce()}async function ze(F=!1){if(!cs)return;if(F===!0&&v){st(t("toast_sound_on"),"sound");return}let oe=F===!0?!0:!v,ce=await c.setEnabled(oe);if(ce.ok){v=oe,cs.classList.toggle("is-on",v),cs.setAttribute("aria-pressed",v?"true":"false");let ee=t(v?"sound_off":"sound_on");cs.setAttribute("aria-label",ee),cs.setAttribute("title",ee),h.setSound(v),st(t(v?"toast_sound_on":"toast_sound_off"),v?"sound":"info");return}v=!1,cs.classList.remove("is-on"),cs.setAttribute("aria-pressed","false"),h.setSound(!1),ce.reason==="unsupported"?st(t("toast_audio_unsupported"),"error"):st(t("toast_sound_autoplay"),"info")}function st(F,oe="info"){if(!f0)return;let ce=document.createElement("div");ce.className=`toast toast--${oe}`,ce.setAttribute("role","status"),ce.innerHTML=`<span class="toast__icon">${_t(oe==="error"?"info":oe==="sound"?"radio":"sparkles")}</span><span class="toast__text">${fe(F)}</span>`,f0.appendChild(ce),requestAnimationFrame(()=>ce.classList.add("is-in")),window.setTimeout(()=>{ce.classList.remove("is-in"),ce.classList.add("is-out"),window.setTimeout(()=>ce.remove(),420)},4200)}aa&&aa.addEventListener("click",Ze),cs&&cs.addEventListener("click",()=>ze()),document.querySelectorAll("[data-section]").forEach(F=>{F.addEventListener("click",()=>{let oe=F.dataset.section;O(),oe&&D(oe)})}),document.querySelectorAll('[data-action="home"]').forEach(F=>{F.addEventListener("click",oe=>{oe.preventDefault(),O(),Ne(),W({silent:!0}),h.getSpace()==="interior"?h.enter("exterior"):h.resetFocus()})}),document.querySelectorAll('[data-action="close-menu"]').forEach(F=>F.addEventListener("click",O)),window.addEventListener("keydown",F=>{F.key==="Escape"&&(Si&&!Si.hidden?O():f&&W())}),window.addEventListener("pagehide",()=>{try{c.dispose()}catch{}}),window.__wm={world:h,openPanel:P,closePanel:W,gotoSection:D};function pt(){!Co||!Si||Co.addEventListener("click",()=>{Si.hidden?mt():O()})}function mt(){Si.hidden=!1,requestAnimationFrame(()=>Si.classList.add("is-open")),Co.setAttribute("aria-expanded","true"),document.body.classList.add("menu-open");let F=Si.querySelector(".mobile-nav-link");F&&window.setTimeout(()=>F.focus({preventScroll:!0}),120)}function O(){!Si||Si.hidden||(Si.classList.remove("is-open"),Co&&Co.setAttribute("aria-expanded","false"),document.body.classList.remove("menu-open"),window.setTimeout(()=>{Si.hidden=!0},280))}}function f1(s){let e=(s.get("quality")||"").toLowerCase();if(["high","mid","low"].includes(e))return e;let t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,n=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"");if(t||n)return"low";let i=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||4;return i<=4||r<=4?"mid":"high"}function Bd(){An&&(An.hidden=!0),document.documentElement.classList.remove("mode-loading"),document.documentElement.classList.add("mode-fallback"),Fd&&(Fd.hidden=!0),d0&&(d0.hidden=!1),Od&&(Od.innerHTML="")}
