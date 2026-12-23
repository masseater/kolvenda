(()=>{var Vf=Object.defineProperty;var Hf=(n,t)=>{for(var e in t)Vf(n,e,{get:t[e],enumerable:!0})};var Au=0,rc=1,Eu=2;var ds=1,Ru=2,rr=3,ki=0,hn=1,Xe=2,fs=0,ar=1,ac=2,oc=3,lc=4,Cu=5;var ps=100,Iu=101,Pu=102,Du=103,Nu=104,Uu=200,Fu=201,Ou=202,Bu=203,cc=204,hc=205,Qu=206,zu=207,ku=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,qu=214,_o=0,xo=1,vo=2,qs=3,yo=4,Mo=5,So=6,Lo=7,uc=0,Yu=1,Zu=2,ei=0,dc=1,fc=2,pc=3,mc=4,gc=5,_c=6,xc=7;var vc=300,yi=301,Gi=302,pa=303,ma=304,bo=1e3,Zn=1001,wo=1002,De=1003,t0=1004;var yc=1005;var cn=1006,Ju=1007;var ms=1008;var _n=1009,Mc=1010,Sc=1011,or=1012,e0=1013,Gn=1014,bn=1015,wn=1016,n0=1017,i0=1018,gs=1020,Lc=35902,bc=35899,wc=1021,Tc=1022,Vn=1023,$n=1026,ni=1027,s0=1028,r0=1029,Vi=1030,a0=1031;var o0=1033,ga=33776,_a=33777,xa=33778,va=33779,l0=35840,c0=35841,h0=35842,u0=35843,d0=36196,f0=37492,p0=37496,m0=37488,g0=37489,ya=37490,_0=37491,x0=37808,v0=37809,y0=37810,M0=37811,S0=37812,L0=37813,b0=37814,w0=37815,T0=37816,A0=37817,E0=37818,R0=37819,C0=37820,I0=37821,P0=36492,D0=36494,N0=36495,U0=36283,F0=36284,Ma=36285,O0=36286;var kr=2300,To=2301,mo=2302,Yl=2303,Zl=2400,Jl=2401,$l=2402;var $u=3200,Ac=3201;var B0=0,Ku=1,Mi="",Mn="srgb",Gr="srgb-linear",Vr="linear",ye="srgb";var go=7680;var ju=519,td=512,ed=513,nd=514,Ec=515,id=516,sd=517,Rc=518,Cc=519,rd=35044,Si=35048;var Ic="300 es",Rn=2e3,Ys=2001;function Wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function qf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ad(){let n=Hr("canvas");return n.style.display="block",n}var Xh={},Zs=null;function Pc(...n){let t="THREE."+n.shift();Zs?Zs("log",t,...n):console.log(t,...n)}function od(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=od(n);let t="THREE."+n.shift();if(Zs)Zs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function kt(...n){n=od(n);let t="THREE."+n.shift();if(Zs)Zs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Jn(...n){let t=n.join(" ");t in Xh||(Xh[t]=!0,Gt(...n))}function ld(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cd={[_o]:_o,[vo]:So,[yo]:yo,[qs]:Mo,[xo]:xo,[So]:vo,[Lo]:Lo,[Mo]:qs},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,Ao=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Yf(n,t){return(n%t+t)%t}function Sl(n,t,e){return(1-e)*n+e*t}function Q0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let _=l*u+c*f+h*m+d*x;_<0&&(u=-u,f=-f,m=-m,x=-x,_=-_);let p=1-o;if(_<.9995){let M=Math.acos(_),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new B,qh=new jn,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],_=s[3],p=s[6],M=s[1],w=s[4],v=s[7],T=s[2],L=s[5],g=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*_+o*w+l*L,r[6]=a*p+o*v+l*g,r[1]=c*x+h*M+d*T,r[4]=c*_+h*w+d*L,r[7]=c*p+h*v+d*g,r[2]=u*x+f*M+m*T,r[5]=u*_+f*w+m*L,r[8]=u*p+f*v+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bl=new qt,Yh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var ue=$f();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ps===void 0&&(Ps=Hr("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var jf=0,Tl=new B,mn=class n extends Kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=cn,a=ms,o=Vn,l=_n,c=n.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=lr(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=vc;mn.DEFAULT_ANISOTROPY=1;var Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,T=(p+1)/2,L=(h+u)/4,g=(d+x)/4,b=(m+_)/4;return w>v&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=L/i,r=g/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=L/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((_-m)*(_-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(_-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends Kn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wr=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,_)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,x,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,i){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ei.crossVectors(i,vn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ei.crossVectors(i,vn)),Ei.normalize(),za.crossVectors(vn,Ei),s[0]=Ei.x,s[4]=za.x,s[8]=vn.x,s[1]=Ei.y,s[5]=za.y,s[9]=vn.y,s[2]=Ei.z,s[6]=za.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],_=i[10],p=i[14],M=i[3],w=i[7],v=i[11],T=i[15],L=s[0],g=s[4],b=s[8],I=s[12],R=s[1],P=s[5],O=s[9],D=s[13],F=s[2],H=s[6],q=s[10],z=s[14],j=s[3],X=s[7],et=s[11],ft=s[15];return r[0]=a*L+o*R+l*F+c*j,r[4]=a*g+o*P+l*H+c*X,r[8]=a*b+o*O+l*q+c*et,r[12]=a*I+o*D+l*z+c*ft,r[1]=h*L+d*R+u*F+f*j,r[5]=h*g+d*P+u*H+f*X,r[9]=h*b+d*O+u*q+f*et,r[13]=h*I+d*D+u*z+f*ft,r[2]=m*L+x*R+_*F+p*j,r[6]=m*g+x*P+_*H+p*X,r[10]=m*b+x*O+_*q+p*et,r[14]=m*I+x*D+_*z+p*ft,r[3]=M*L+w*R+v*F+T*j,r[7]=M*g+w*P+v*H+T*X,r[11]=M*b+w*O+v*q+T*et,r[15]=M*I+w*D+v*z+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],_=t[11],p=t[15],M=l*f-c*u,w=o*f-c*d,v=o*u-l*d,T=a*f-c*h,L=a*u-l*h,g=a*d-o*h;return e*(x*M-_*w+p*v)-i*(m*M-_*T+p*L)+s*(m*w-x*T+p*g)-r*(m*v-x*L+_*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],_=t[14],p=t[15],M=e*o-i*a,w=e*l-s*a,v=e*c-r*a,T=i*l-s*o,L=i*c-r*o,g=s*c-r*l,b=h*x-d*m,I=h*_-u*m,R=h*p-f*m,P=d*_-u*x,O=d*p-f*x,D=u*p-f*_,F=M*D-w*O+v*P+T*R-L*I+g*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*D-l*O+c*P)*H,t[1]=(s*O-i*D-r*P)*H,t[2]=(x*g-_*L+p*T)*H,t[3]=(u*L-d*g-f*T)*H,t[4]=(l*R-a*D-c*I)*H,t[5]=(e*D-s*R+r*I)*H,t[6]=(_*v-m*g-p*w)*H,t[7]=(h*g-u*v+f*w)*H,t[8]=(a*O-o*R+c*b)*H,t[9]=(i*R-e*O-r*b)*H,t[10]=(m*L-x*v+p*M)*H,t[11]=(d*v-h*L-f*M)*H,t[12]=(o*I-a*P-l*b)*H,t[13]=(e*P-i*I+s*b)*H,t[14]=(x*w-m*T-_*M)*H,t[15]=(h*T-d*w+u*M)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,_=a*d,p=o*d,M=l*c,w=l*h,v=l*d,T=i.x,L=i.y,g=i.z;return s[0]=(1-(x+p))*T,s[1]=(f+v)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(f-v)*L,s[5]=(1-(u+p))*L,s[6]=(_+M)*L,s[7]=0,s[8]=(m+w)*g,s[9]=(_-M)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,d=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Rn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Rn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ys)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Rn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Rn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ys)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ds=new B,Fn=new me,tp=new B(0,0,0),ep=new B(1,1,1),Ei=new B,za=new B,vn=new B,Jh=new me,$h=new jn,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Kh=new B,Ns=new jn,hi=new me,ka=new B,Pr=new B,ip=new B,sp=new jn,jh=new B(1,0,0),tu=new B(0,1,0),eu=new B(0,0,1),nu={type:"added"},rp={type:"removed"},Us={type:"childadded",child:null},Al={type:"childremoved",child:null},El=!0,Rl=!0,gn=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new gi,i=new jn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new qt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ka.copy(t):ka.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Pr,ka,this.up):hi.lookAt(ka,Pr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(hi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),Us.child=t,this.dispatchEvent(Us),Us.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl=t}};gn.DEFAULT_UP=new B(0,1,0);var cs=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,i),p=this._getHandJoint(c,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Yf(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Cl(a,r,t+1/3),this.g=Cl(a,r,t),this.b=Cl(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ue.workingToColorSpace(je.copy(this),t),Math.round(oe(je.r*255,0,255))*65536+Math.round(oe(je.g*255,0,255))*256+Math.round(oe(je.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Mn){ue.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(ss),On.s===0&&(On.h=ss.h),ss.s===0&&(ss.h=On.h);let i=Sl(On.h,ss.h,e),s=Sl(On.s,ss.s,e),r=Sl(On.l,ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new $t;$t.NAMES=hd;var Di=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new B,ui=new B,Il=new B,di=new B,Fs=new B,Os=new B,iu=new B,Pl=new B,Dl=new B,Nl=new B,Ul=new Se,Fl=new Se,Ol=new Se,qr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ui.subVectors(i,e),Il.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ui),l=Bn.dot(Il),c=ui.dot(ui),h=ui.dot(Il),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,i),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ui.subVectors(t,e),Bn.cross(ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Os.subVectors(r,i),Pl.subVectors(t,i);let l=Fs.dot(Pl),c=Os.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Dl.subVectors(t,s);let h=Fs.dot(Dl),d=Os.dot(Dl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Fs,a);Nl.subVectors(t,r);let f=Fs.dot(Nl),m=Os.dot(Nl);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Os,o);let _=h*m-f*d;if(_<=0&&d-h>=0&&f-m>=0)return iu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(iu,o);let p=1/(_+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),Va.subVectors(this.max,Dr),Bs.subVectors(t.a,Dr),Qs.subVectors(t.b,Dr),zs.subVectors(t.c,Dr),!Bl(op,Bs,Qs,zs,Va)))return!1;Ri.subVectors(Qs,Bs),Ci.subVectors(zs,Qs),rs.subVectors(Bs,zs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-rs.z,rs.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,rs.z,0,-rs.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-rs.y,rs.x,0];return Bl(e,Bs,Qs,zs,Va)?(Ha.crossVectors(Ri,Ci),e=[Ha.x,Ha.y,Ha.z],Bl(e,Bs,Qs,zs,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new B,new B,new B,new B,new B,new B,new B,new B],Qn=new B,Ga=new ti,Bs=new B,Qs=new B,zs=new B,Ri=new B,Ci=new B,rs=new B,Dr=new B,Va=new B,Ha=new B,as=new B,op=[1,0,0,0,1,0,0,0,1];function Bl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){as.fromArray(n,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=i.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new B,Wa=new at,lp=0,pn=class extends Kn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jf(t,this.array)}};var Yr=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ze=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},cp=new ti,Nr=new B,Ql=new B,Ni=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Ql)),this.expandByPoint(Nr.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hp=0,En=new me,zl=new gn,ks=new B,yn=new ti,Ur=new ti,qn=new B,Xa=new B,qa=new B,Cn=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,yn.min),qa.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(yn.min,Ur.min),qa.addVectors(yn.max,Ur.max),yn.expandByPoint(Xa),yn.expandByPoint(qa)):(yn.expandByPoint(Ur.min),yn.expandByPoint(Ur.max))}yn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(t,c),qn.add(ks)),s=Math.max(s,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new B,l[I]=new B;let h=new B,d=new B,u=new B,f=new at,m=new at,x=new at,_=new B,p=new B;function M(I,R,P){c[I]=c[R]=c[P]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(O),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(O),o[I].add(_),o[R].add(_),o[P].add(_),l[I].add(p),l[R].add(p),l[P].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let P=w[I],O=P.start,D=P.count;for(let F=O,H=Math.min(t.count,O+D);F<H;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new B,T=new B,L=new B,g=new B;function b(I){L.fromBufferAttribute(s,I),g.copy(L);let R=o[I];v.copy(R),v.sub(L.multiplyScalar(L.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),T.crossVectors(g,R);let O=T.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,_=l.length;x<_;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new pn(u,h,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kl=new B,up=new B,dp=new qt,zn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kl.subVectors(i,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dp.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,Ui=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=ar,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new B,Gl=new B,Ya=new B,Za=new B,Io=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gl.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gl).addScaledVector(Ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,_=e.z-a.z,p=i.x-a.x,M=i.y-a.y,w=i.z-a.z,v=Math.abs(l),T=Math.abs(c),L=Math.abs(h),g,b,I,R,P,O,D,F,H,q,z,j;if(v>=T&&v>=L?(I=l,O=d,H=m,j=p,l>=0?(g=c,b=h,R=u,P=f,D=x,F=_,q=M,z=w):(g=h,b=c,R=f,P=u,D=_,F=x,q=w,z=M)):T>=L?(I=c,O=u,H=x,j=M,c>=0?(g=h,b=l,R=f,P=d,D=_,F=m,q=w,z=p):(g=l,b=h,R=d,P=f,D=m,F=_,q=p,z=w)):(I=h,O=f,H=_,j=w,h>=0?(g=l,b=c,R=d,P=u,D=m,F=x,q=p,z=M):(g=c,b=l,R=u,P=d,D=x,F=m,q=M,z=p)),I===0)return null;let X=g/I,et=b/I,ft=1/I,Tt=R-X*O,Jt=P-et*O,Z=D-X*H,yt=F-et*H,Et=q-X*j,Ft=z-et*j,Mt=Et*yt-Ft*Z,Ot=Tt*Ft-Jt*Et,Ee=Z*Jt-yt*Tt;if(s){if(Mt<0||Ot<0||Ee<0)return null}else if((Mt<0||Ot<0||Ee<0)&&(Mt>0||Ot>0||Ee>0))return null;let Bt=Mt+Ot+Ee;if(Bt===0)return null;let ie=ft*(Mt*O+Ot*H+Ee*j);return(Bt>0?ie<0:ie>0)?null:this.at(ie/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new me,os=new Io,Ja=new Ni,ru=new B,$a=new B,Ka=new B,ja=new B,au=new B,ou=new B,lu=new B,to=new at,eo=new at,no=new at,Vl=new Se,io=new Se,cu=new B,so=new B,ke=class extends gn{constructor(t=new Cn,e=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Vl.fromBufferAttribute(a[c],e),o?io.addScaledVector(Vl,d):io.addScaledVector(Vl.sub(i),d))}i.add(io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Ja.containsPoint(os.origin)===!1&&(os.intersectSphere(Ja,ru)===null||os.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),os.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=a[_.materialIndex],M=Math.max(_.start,f.start),w=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let v=M,T=w;v<T;v+=3){let L=o.getX(v),g=o.getX(v+1),b=o.getX(v+2);s=ro(this,p,t,i,c,h,d,L,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let _=m,p=x;_<p;_+=3){let M=o.getX(_),w=o.getX(_+1),v=o.getX(_+2);s=ro(this,a,t,i,c,h,d,M,w,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let _=u[m],p=a[_.materialIndex],M=Math.max(_.start,f.start),w=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let v=M,T=w;v<T;v+=3){let L=v,g=v+1,b=v+2;s=ro(this,p,t,i,c,h,d,L,g,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=m,p=x;_<p;_+=3){let M=_,w=_+1,v=_+2;s=ro(this,a,t,i,c,h,d,M,w,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function pp(n,t,e,i,s,r,a,o){let l;if(t.side===hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;so.copy(o),so.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:n}}function ro(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,$a),n.getVertexAttribute("position",l,Ka),n.getVertexAttribute("position",c,ja);let h=pp(n,t,e,i,$a,Ka,ja,cu);if(h){let d=new B;qr.getBarycoord(cu,$a,Ka,ja,d),s&&(n.getVertexAttribute("uv",o,to),n.getVertexAttribute("uv",l,eo),n.getVertexAttribute("uv",c,no),h.uv=new at().addScaledVector(to,d.x).addScaledVector(eo,d.y).addScaledVector(no,d.z)),r&&(n.getVertexAttribute("uv1",o,to),n.getVertexAttribute("uv1",l,eo),n.getVertexAttribute("uv1",c,no),h.uv1=new at().addScaledVector(to,d.x).addScaledVector(eo,d.y).addScaledVector(no,d.z)),a&&(n.getVertexAttribute("normal",o,au),n.getVertexAttribute("normal",l,ou),n.getVertexAttribute("normal",c,lu),h.normal=new B().addScaledVector(au,d.x).addScaledVector(ou,d.y).addScaledVector(lu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};qr.getNormal($a,Ka,ja,u.normal),h.face=u,h.barycoord=d}return h}var Jr=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=De,h=De,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new me,hu=new me,ao=[],uu=new ti,mp=new me,Fr=new ke,Or=new Ni,$r=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),uu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gs),Or.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),hu.multiplyMatrices(i,Gs),Fr.matrixWorld=hu,Fr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,s0,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Ni,gp=new at(.5,.5),oo=new B,Fi=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Rn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],_=r[10],p=r[11],M=r[12],w=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,p-m,T-M).normalize(),s[1].setComponents(c+a,f+h,p+m,T+M).normalize(),s[2].setComponents(c+o,f+d,p+x,T+w).normalize(),s[3].setComponents(c-o,f-d,p-x,T-w).normalize(),i)s[4].setComponents(l,u,_,v).normalize(),s[5].setComponents(c-l,f-u,p-_,T-v).normalize();else if(s[4].setComponents(c-l,f-u,p-_,T-v).normalize(),e===Rn)s[5].setComponents(c+l,f+u,p+_,T+v).normalize();else if(e===Ys)s[5].setComponents(l,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=gp.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new me,Po=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fi),i[s].setFromProjectionMatrix(du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Kr=class extends mn{constructor(t=[],e=yi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xi=class extends mn{constructor(t,e,i=Gn,s,r,a,o=De,l=De,c,h=$n,d=1){if(h!==$n&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends xi{constructor(t,e=Gn,i=yi,s,r,a=De,o=De,l,c=$n){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class n extends Cn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function m(x,_,p,M,w,v,T,L,g,b,I){let R=v/g,P=T/b,O=v/2,D=T/2,F=L/2,H=g+1,q=b+1,z=0,j=0,X=new B;for(let et=0;et<q;et++){let ft=et*P-D;for(let Tt=0;Tt<H;Tt++){let Jt=Tt*R-O;X[x]=Jt*M,X[_]=ft*w,X[p]=F,c.push(X.x,X.y,X.z),X[x]=0,X[_]=0,X[p]=L>0?1:-1,h.push(X.x,X.y,X.z),d.push(Tt/g),d.push(1-et/b),z+=1}}for(let et=0;et<b;et++)for(let ft=0;ft<g;ft++){let Tt=u+ft+H*et,Jt=u+ft+H*(et+1),Z=u+(ft+1)+H*(et+1),yt=u+(ft+1)+H*et;l.push(Tt,Jt,yt),l.push(Jt,Z,yt),j+=6}o.addGroup(f,j,I),f+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var js=class n extends Cn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],_=i/2,p=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function M(){let v=new B,T=new B,L=0,g=(e-t)/i;for(let b=0;b<=r;b++){let I=[],R=b/r,P=R*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,F=D*l+o,H=Math.sin(F),q=Math.cos(F);T.x=P*H,T.y=-R*i+_,T.z=P*q,d.push(T.x,T.y,T.z),v.set(H,g,q).normalize(),u.push(v.x,v.y,v.z),f.push(D,1-R),I.push(m++)}x.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=x[I][b],P=x[I+1][b],O=x[I+1][b+1],D=x[I][b+1];(t>0||I!==0)&&(h.push(R,P,D),L+=3),(e>0||I!==r-1)&&(h.push(P,O,D),L+=3)}c.addGroup(p,L,0),p+=L}function w(v){let T=m,L=new at,g=new B,b=0,I=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,_*R,0),u.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let F=O/s*l+o,H=Math.cos(F),q=Math.sin(F);g.x=I*q,g.y=_*R,g.z=I*H,d.push(g.x,g.y,g.z),u.push(0,R,0),L.x=H*.5+.5,L.y=q*.5*R+.5,f.push(L.x,L.y),m++}for(let O=0;O<s;O++){let D=T+O,F=P+O;v===!0?h.push(F,F+1,D):h.push(F+1,F,D),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends Sn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends tr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var fu=new B,pu=new B,Hl=new Nc,Wl=new Nc,Xl=new Nc,No=class extends Sn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),Hl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,_),Wl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,_),Xl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,_)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Xl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Hl.calc(l),Wl.calc(l),Xl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function _p(n,t){let e=1-n;return e*e*t}function xp(n,t){return 2*(1-n)*n*t}function vp(n,t){return n*n*t}function Qr(n,t,e,i){return _p(n,t)+xp(n,e)+vp(n,i)}function yp(n,t){let e=1-n;return e*e*e*t}function Mp(n,t){let e=1-n;return 3*e*e*n*t}function Sp(n,t){return 3*(1-n)*n*n*t}function Lp(n,t){return n*n*n*t}function zr(n,t,e,i,s){return yp(n,t)+Mp(n,e)+Sp(n,i)+Lp(n,s)}var ea=class extends Sn{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends Sn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends Sn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Sn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Sn{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Sn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(mu(o,l.x,c.x,h.x,d.x),mu(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:No,CubicBezierCurve:ea,CubicBezierCurve3:Uo,EllipseCurve:tr,LineCurve:na,LineCurve3:Fo,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Oo,SplineCurve:sa}),Bo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},en=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new na(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ia(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ea(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new tr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class extends en{constructor(t){super(t),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new en().fromJSON(s))}return this}};function bp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ud(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Rp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ra(r,a,e,o,l,c,0),a}function ud(n,t,e,i,s){let r;if(s===zp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=gu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=gu(a/i|0,n[a],n[a+1],r);return r&&er(r,r.next)&&(oa(r),r=r.next),r}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(er(e,e.next)||Pe(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ra(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Np(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Tp(n,i,s,r):wp(n)){t.push(l.i,n.i,c.i),oa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ap(hs(n),t),ra(n,t,e,i,s,r,2)):a===2&&Ep(n,t,e,i,s,r):ra(hs(n),t,e,i,s,r,1);break}}}function wp(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Br(s,o,r,l,a,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),_=Math.max(h,d,u),p=jl(f,m,t,e,i),M=jl(x,_,t,e,i),w=n.prevZ,v=n.nextZ;for(;w&&w.z>=p&&v&&v.z<=M;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==a&&Br(o,h,l,d,c,u,w.x,w.y)&&Pe(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=_&&v!==s&&v!==a&&Br(o,h,l,d,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=_&&w!==s&&w!==a&&Br(o,h,l,d,c,u,w.x,w.y)&&Pe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=_&&v!==s&&v!==a&&Br(o,h,l,d,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ap(n,t){let e=n;do{let i=e.prev,s=e.next.next;!er(i,s)&&fd(i,e,e.next,s)&&aa(i,s)&&aa(s,i)&&(t.push(i.i,e.i,s.i),oa(e),oa(e.next),e=n=s),e=e.next}while(e!==n);return hs(e)}function Ep(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let l=pd(a,o);a=hs(a,a.next),l=hs(l,l.next),ra(a,t,e,i,s,r,0),ra(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Rp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ud(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Cp);for(let r=0;r<s.length;r++)e=Ip(s[r],e);return e}function Cp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ip(n,t){let e=Pp(n,t);if(!e)return t;let i=pd(e,n);return hs(i,i.next),hs(e,e.next)}function Pp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(er(n,e))return e;do{if(er(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&dd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);aa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Dp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Dp(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function Np(n,t,e,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Up(s)}function Up(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function jl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function dd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Br(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&dd(n,t,e,i,s,r,a,o)}function Op(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bp(n,t)&&(aa(n,t)&&aa(t,n)&&Qp(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||er(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function er(n,t){return n.x===t.x&&n.y===t.y}function fd(n,t,e,i){let s=co(Pe(n,t,e)),r=co(Pe(n,t,i)),a=co(Pe(e,i,n)),o=co(Pe(e,i,t));return!!(s!==r&&a!==o||s===0&&lo(n,e,t)||r===0&&lo(n,i,t)||a===0&&lo(e,n,i)||o===0&&lo(e,t,i))}function lo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function co(n){return n>0?1:n<0?-1:0}function Bp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function aa(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function Qp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pd(n,t){let e=tc(n.i,n.x,n.y),i=tc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gu(n,t,e,i){let s=tc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ec=class{static triangulate(t,e,i=2){return bp(t,e,i)}},Pi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_u(t),xu(i,t);let a=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xu(i,e[l]);let o=ec.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _u(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var la=class n extends Cn{constructor(t=new nn([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:kp,w,v=!1,T,L,g,b;if(p){w=p.getSpacedPoints(h),v=!0,u=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,tt),L=new B,g=new B,b=new B}u||(_=0,f=0,m=0,x=0);let I=o.extractPoints(c),R=I.shape,P=I.holes;!Pi.isClockWise(R)&&(R=R.reverse());for(let tt=0,ut=P.length;tt<ut;tt++){let ot=P[tt];Pi.isClockWise(ot)&&(P[tt]=ot.reverse())}function D(tt){let ot=10000000000000001e-36,At=tt[0];for(let _t=1;_t<=tt.length;_t++){let Kt=_t%tt.length,Nt=tt[Kt],se=Nt.x-At.x,ce=Nt.y-At.y,ge=se*se+ce*ce,U=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(At.x),Math.abs(At.y)),Oe=ot*U*U;if(ge<=Oe){tt.splice(Kt,1),_t--;continue}At=Nt}}D(R),P.forEach(D);let F=P.length,H=R;for(let tt=0;tt<F;tt++){let ut=P[tt];R=R.concat(ut)}function q(tt,ut,ot){return ut||kt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,ot)}let z=R.length;function j(tt,ut,ot){let At,_t,Kt,Nt=tt.x-ut.x,se=tt.y-ut.y,ce=ot.x-tt.x,ge=ot.y-tt.y,U=Nt*Nt+se*se,Oe=Nt*ge-se*ce;if(Math.abs(Oe)>Number.EPSILON){let re=Math.sqrt(U),Le=Math.sqrt(ce*ce+ge*ge),ct=ut.x-se/re,Ue=ut.y+Nt/re,Qt=ot.x-ge/Le,Xt=ot.y+ce/Le,E=((Qt-ct)*ge-(Xt-Ue)*ce)/(Nt*ge-se*ce);At=ct+Nt*E-tt.x,_t=Ue+se*E-tt.y;let y=At*At+_t*_t;if(y<=2)return new at(At,_t);Kt=Math.sqrt(y/2)}else{let re=!1;Nt>Number.EPSILON?ce>Number.EPSILON&&(re=!0):Nt<-Number.EPSILON?ce<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(ge)&&(re=!0),re?(At=-se,_t=Nt,Kt=Math.sqrt(U)):(At=Nt,_t=se,Kt=Math.sqrt(U/2))}return new at(At/Kt,_t/Kt)}let X=[];for(let tt=0,ut=H.length,ot=ut-1,At=tt+1;tt<ut;tt++,ot++,At++)ot===ut&&(ot=0),At===ut&&(At=0),X[tt]=j(H[tt],H[ot],H[At]);let et=[],ft,Tt=X.concat();for(let tt=0,ut=F;tt<ut;tt++){let ot=P[tt];ft=[];for(let At=0,_t=ot.length,Kt=_t-1,Nt=At+1;At<_t;At++,Kt++,Nt++)Kt===_t&&(Kt=0),Nt===_t&&(Nt=0),ft[At]=j(ot[At],ot[Kt],ot[Nt]);et.push(ft),Tt=Tt.concat(ft)}let Jt;if(_===0)Jt=Pi.triangulateShape(H,P);else{let tt=[],ut=[];for(let ot=0;ot<_;ot++){let At=ot/_,_t=f*Math.cos(At*Math.PI/2),Kt=m*Math.sin(At*Math.PI/2)+x;for(let Nt=0,se=H.length;Nt<se;Nt++){let ce=q(H[Nt],X[Nt],Kt);Ot(ce.x,ce.y,-_t),At===0&&tt.push(ce)}for(let Nt=0,se=F;Nt<se;Nt++){let ce=P[Nt];ft=et[Nt];let ge=[];for(let U=0,Oe=ce.length;U<Oe;U++){let re=q(ce[U],ft[U],Kt);Ot(re.x,re.y,-_t),At===0&&ge.push(re)}At===0&&ut.push(ge)}}Jt=Pi.triangulateShape(tt,ut)}let Z=Jt.length,yt=m+x;for(let tt=0;tt<z;tt++){let ut=u?q(R[tt],Tt[tt],yt):R[tt];v?(g.copy(T.normals[0]).multiplyScalar(ut.x),L.copy(T.binormals[0]).multiplyScalar(ut.y),b.copy(w[0]).add(g).add(L),Ot(b.x,b.y,b.z)):Ot(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<z;ut++){let ot=u?q(R[ut],Tt[ut],yt):R[ut];v?(g.copy(T.normals[tt]).multiplyScalar(ot.x),L.copy(T.binormals[tt]).multiplyScalar(ot.y),b.copy(w[tt]).add(g).add(L),Ot(b.x,b.y,b.z)):Ot(ot.x,ot.y,d/h*tt)}for(let tt=_-1;tt>=0;tt--){let ut=tt/_,ot=f*Math.cos(ut*Math.PI/2),At=m*Math.sin(ut*Math.PI/2)+x;for(let _t=0,Kt=H.length;_t<Kt;_t++){let Nt=q(H[_t],X[_t],At);Ot(Nt.x,Nt.y,d+ot)}for(let _t=0,Kt=P.length;_t<Kt;_t++){let Nt=P[_t];ft=et[_t];for(let se=0,ce=Nt.length;se<ce;se++){let ge=q(Nt[se],ft[se],At);v?Ot(ge.x,ge.y+w[h-1].y,w[h-1].x+ot):Ot(ge.x,ge.y,d+ot)}}}Et(),Ft();function Et(){let tt=s.length/3;if(u){let ut=0,ot=z*ut;for(let At=0;At<Z;At++){let _t=Jt[At];Ee(_t[2]+ot,_t[1]+ot,_t[0]+ot)}ut=h+_*2,ot=z*ut;for(let At=0;At<Z;At++){let _t=Jt[At];Ee(_t[0]+ot,_t[1]+ot,_t[2]+ot)}}else{for(let ut=0;ut<Z;ut++){let ot=Jt[ut];Ee(ot[2],ot[1],ot[0])}for(let ut=0;ut<Z;ut++){let ot=Jt[ut];Ee(ot[0]+z*h,ot[1]+z*h,ot[2]+z*h)}}i.addGroup(tt,s.length/3-tt,0)}function Ft(){let tt=s.length/3,ut=0;Mt(H,ut),ut+=H.length;for(let ot=0,At=P.length;ot<At;ot++){let _t=P[ot];Mt(_t,ut),ut+=_t.length}i.addGroup(tt,s.length/3-tt,1)}function Mt(tt,ut){let ot=tt.length;for(;--ot>=0;){let At=ot,_t=ot-1;_t<0&&(_t=tt.length-1);for(let Kt=0,Nt=h+_*2;Kt<Nt;Kt++){let se=z*Kt,ce=z*(Kt+1),ge=ut+At+se,U=ut+_t+se,Oe=ut+_t+ce,re=ut+At+ce;Bt(ge,U,Oe,re)}}}function Ot(tt,ut,ot){l.push(tt),l.push(ut),l.push(ot)}function Ee(tt,ut,ot){ie(tt),ie(ut),ie(ot);let At=s.length/3,_t=M.generateTopUV(i,s,At-3,At-2,At-1);fe(_t[0]),fe(_t[1]),fe(_t[2])}function Bt(tt,ut,ot,At){ie(tt),ie(ut),ie(At),ie(ut),ie(ot),ie(At);let _t=s.length/3,Kt=M.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);fe(Kt[0]),fe(Kt[1]),fe(Kt[3]),fe(Kt[1]),fe(Kt[2]),fe(Kt[3])}function ie(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function fe(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kl[s.type]().fromJSON(s)),new n(i,t.options)}},kp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],_=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-d),new at(u,1-m),new at(x,1-p)]:[new at(o,1-l),new at(h,1-d),new at(f,1-m),new at(_,1-p)]}};function Gp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vi=class n extends Cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],x=[],_=[];for(let p=0;p<h;p++){let M=p*u-a;for(let w=0;w<c;w++){let v=w*d-r;m.push(v,-M,0),x.push(0,0,1),_.push(w/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let w=M+c*p,v=M+c*(p+1),T=M+1+c*(p+1),L=M+1+c*p;f.push(w,v,L),f.push(v,T,L)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vu(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var md={clone:_s,merge:sn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nr=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Bi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-i;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,l=2*i-e;break;case $l:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,_=x*m,p=-u*_+2*u*x-u*m,M=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*m+1,w=(-1-f)*_+(1.5+f)*x+.5*m,v=f*_-f*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+M*a[c+T]+w*a[l+T]+v*a[d+T];return r}},Go=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Vo=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Bi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),x=1-m;for(let _=0;_!==o;++_)r[_]=a[c+_]*x+a[l+_]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],_=a[l+m],p=f*u+m*2,M=d[p],w=d[p+1],v=t*u+m*2,T=h[v],L=h[v+1],g=qp(i,e,M,T,s);r[m]=gd(g,x,w,L,_)}return r}};function gd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Xp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function qp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Xp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ho(t.settings)&&(i.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ho(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ho(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=To;var Qi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Ln{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=kr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Zo,Jo=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ql=new me,Su=new B,Lu=new B,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new B,fo=new jn,Yn=new B,da=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(uo,fo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new B,bu=new at,wu=new at,ln=class extends da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,bu,wu),e.subVectors(wu,bu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var us=class extends da{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends $o{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Ws=1,ir=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new ln(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new ln(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new ln(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let l=new ln(Hs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new ln(Hs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ko=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",Yp=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Zp="[^"+Fc.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Oc),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),t1=new RegExp("^"+Jp+$p+Kp+jp+"$"),e1=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],ic=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=t1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(i)||po.includes(e.objectIndex)||po.includes(s)||po.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=ic;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P5=new Float32Array(1);var sc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},Tu=new at,jo=class{constructor(t=new at(1/0,1/0),e=new at(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var sr=class{constructor(){this.type="ShapePath",this.color=new $t,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new en,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,a){return this.currentPath.bezierCurveTo(t,e,i,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let m=c[u],x=c[f];m.y>l.y!=x.y>l.y&&l.x<(x.x-m.x)*(l.y-m.y)/(x.y-m.y)+m.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new at);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let m=0;m<f;m++){let x=l[m],_=l[(m+1)%f];if(x.y>d!=_.y>d){let p=x.x+(d-x.y)*(_.x-x.x)/(_.y-x.y);u.push(p)}}return u.length>1&&(u.sort((m,x)=>m-x),h.x=(u[0]+u[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(Gt('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Pi.area(c);if(h===0)continue;let d=new jo;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new nn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new en;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Bc(n,t,e,i){let s=n1(i);switch(e){case wc:return n*t;case s0:return n*t/s.components*s.byteLength;case r0:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case a0:return n*t*2/s.components*s.byteLength;case Tc:return n*t*3/s.components*s.byteLength;case Vn:return n*t*4/s.components*s.byteLength;case o0:return n*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case c0:case u0:return Math.max(n,16)*Math.max(t,8)/4;case l0:case h0:return Math.max(n,8)*Math.max(t,8)/2;case d0:case f0:case m0:case g0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case p0:case ya:case _0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case x0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case v0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case y0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case M0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case S0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case L0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case b0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case w0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case T0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case A0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case E0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case R0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case C0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case I0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case P0:case D0:case N0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case U0:case F0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ma:case O0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n1(n){switch(n){case _n:case Mc:return{byteLength:1,components:1};case or:case Sc:case wn:return{byteLength:2,components:1};case n0:case i0:return{byteLength:2,components:4};case Gn:case e0:case bn:return{byteLength:4,components:1};case Lc:case bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function s1(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let x=u[f],_=u[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let _=u[m];n.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a1=`#ifdef USE_ALPHAHASH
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
#endif`,o1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,p1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x1=`#ifdef USE_IRIDESCENCE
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
#endif`,v1=`#ifdef USE_BUMPMAP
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E1=`#define PI 3.141592653589793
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
} // validated`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J1=`#ifdef USE_ANISOTROPY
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
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e2=`PhysicalMaterial material;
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
#endif`,n2=`uniform sampler2D dfgLUT;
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
}`,i2=`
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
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
#endif`,r2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p2=`#if defined( USE_POINTS_UV )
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
#endif`,m2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x2=`#if defined( USE_MORPHCOLORS )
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
#endif`,v2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`#ifdef USE_MORPHTARGETS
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
#endif`,M2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A2=`#ifdef USE_NORMALMAP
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
#endif`,E2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V2=`float getShadowMask() {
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
}`,H2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W2=`#ifdef USE_SKINNING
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
#endif`,X2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K2=`#ifdef USE_TRANSMISSION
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
#endif`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:r1,alphahash_pars_fragment:a1,alphamap_fragment:o1,alphamap_pars_fragment:l1,alphatest_fragment:c1,alphatest_pars_fragment:h1,aomap_fragment:u1,aomap_pars_fragment:d1,batching_pars_vertex:f1,batching_vertex:p1,begin_vertex:m1,beginnormal_vertex:g1,bsdfs:_1,iridescence_fragment:x1,bumpmap_pars_fragment:v1,clipping_planes_fragment:y1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:L1,color_fragment:b1,color_pars_fragment:w1,color_pars_vertex:T1,color_vertex:A1,common:E1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:I1,emissivemap_fragment:P1,emissivemap_pars_fragment:D1,colorspace_fragment:N1,colorspace_pars_fragment:U1,envmap_fragment:F1,envmap_common_pars_fragment:O1,envmap_pars_fragment:B1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:J1,envmap_vertex:z1,fog_vertex:k1,fog_pars_vertex:G1,fog_fragment:V1,fog_pars_fragment:H1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:Y1,lights_pars_begin:Z1,lights_toon_fragment:$1,lights_toon_pars_fragment:K1,lights_phong_fragment:j1,lights_phong_pars_fragment:t2,lights_physical_fragment:e2,lights_physical_pars_fragment:n2,lights_fragment_begin:i2,lights_fragment_maps:s2,lights_fragment_end:r2,lightprobes_pars_fragment:a2,logdepthbuf_fragment:o2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:h2,map_fragment:u2,map_pars_fragment:d2,map_particle_fragment:f2,map_particle_pars_fragment:p2,metalnessmap_fragment:m2,metalnessmap_pars_fragment:g2,morphinstance_vertex:_2,morphcolor_vertex:x2,morphnormal_vertex:v2,morphtarget_pars_vertex:y2,morphtarget_vertex:M2,normal_fragment_begin:S2,normal_fragment_maps:L2,normal_pars_fragment:b2,normal_pars_vertex:w2,normal_vertex:T2,normalmap_pars_fragment:A2,clearcoat_normal_fragment_begin:E2,clearcoat_normal_fragment_maps:R2,clearcoat_pars_fragment:C2,iridescence_pars_fragment:I2,opaque_fragment:P2,packing:D2,premultiplied_alpha_fragment:N2,project_vertex:U2,dithering_fragment:F2,dithering_pars_fragment:O2,roughnessmap_fragment:B2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:z2,shadowmap_pars_vertex:k2,shadowmap_vertex:G2,shadowmask_pars_fragment:V2,skinbase_vertex:H2,skinning_pars_vertex:W2,skinning_vertex:X2,skinnormal_vertex:q2,specularmap_fragment:Y2,specularmap_pars_fragment:Z2,tonemapping_fragment:J2,tonemapping_pars_fragment:$2,transmission_fragment:K2,transmission_pars_fragment:j2,uv_pars_fragment:tm,uv_pars_vertex:em,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distance_vert:dm,distance_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:Lm,meshnormal_vert:bm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Am,meshphysical_vert:Em,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Dm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Om},ba=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:fs});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=cn),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},G0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new ke(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yi||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function V0(n,t,e){return new ba(n,{minFilter:ms,generateMipmaps:t,type:wn,colorSpace:Gr,depthBuffer:e})}function ur(n,t,e){return new In({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:hn,blending:fs,depthTest:!1,depthWrite:!1})}function xd(n){return ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vd(n){return ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bm=256,yd=256,Qm=512,kc=class{constructor(t){this._cubeMapGenerator=new G0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Q0(6/r),16),Bm),o=Math.min(2*a,yd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=V0(a,!1,!1),i.texture.minFilter=cn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Q0(s),yd),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=V0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zm(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},si={basic:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:sn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:sn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:sn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:sn([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:sn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:sn([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:sn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:sn([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:sn([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:sn([bt.lights,bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};si.physical={uniforms:sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var z0={r:0,b:0,g:0},km=new me,zd=new qt;zd.set(-1,0,0,0,1,0,0,0,1);function Gm(n,t,e,i,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function x(T){let L=T.isScene===!0?T.background:null;if(L&&L.isTexture){let g=L.mapping;(g===yi||g===Gi||g===pa||g===ma)&&T.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=_(T):L=t.get(L)}return L}function _(T){let L=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==L||g.version!==L.pmremVersion||g.blurriness!==b){let I=L.image;if(!(I&&(L.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new kc(n)),g.renderTarget=m.fromTexture(L,b,g.renderTarget),g.texture!==L&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),L.addEventListener("dispose",g.onTextureDispose),g.texture=L),g.version=L.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(T){let L=!1,g=x(T);g===null?w(a,o):g&&g.isColor&&(w(g,1),L=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,L){let g=x(L);g&&g.isCubeTexture?(c===void 0&&(c=new ke(new kn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:_s(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(L.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zd),c.material.toneMapped=ue.getTransfer(g.colorSpace)!==ye,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ke(new vi(2,2),new In({name:"BackgroundMaterial",uniforms:_s(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=ue.getTransfer(g.colorSpace)!==ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,L){T.getRGB(z0,Uc(n)),e.buffers.color.setClear(z0.r,z0.g,z0.b,L,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,L=1){a.set(T),o=L,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:p,addToRenderList:M,dispose:v}}function Vm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,O,D,F,H){let q=!1,z=d(P,F,D,O);r!==z&&(r=z,c(r.object)),q=f(P,F,D,H),q&&m(P,F,D,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(P,O,D,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,O,D,F){let H=F.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let z=P.isInstancedMesh===!0?P.id:0,j=q[z];j===void 0&&(j={},q[z]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let et=X[H];return et===void 0&&(et=u(l()),X[H]=et),et}function u(P){let O=[],D=[],F=[];for(let H=0;H<e;H++)O[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,O,D,F){let H=r.attributes,q=O.attributes,z=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let ft=H[X],Tt=q[X];if(Tt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Tt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Tt=P.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function m(P,O,D,F){let H={},q=O.attributes,z=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let ft=q[X];ft===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor));let Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),H[X]=Tt,z++}r.attributes=H,r.attributesNum=z,r.index=F}function x(){let P=r.newAttributes;for(let O=0,D=P.length;O<D;O++)P[O]=0}function _(P){p(P,0)}function p(P,O){let D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),H[P]!==O&&(n.vertexAttribDivisor(P,O),H[P]=O)}function M(){let P=r.newAttributes,O=r.enabledAttributes;for(let D=0,F=O.length;D<F;D++)O[D]!==P[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function w(P,O,D,F,H,q,z){z===!0?n.vertexAttribIPointer(P,O,D,H,q):n.vertexAttribPointer(P,O,D,F,H,q)}function v(P,O,D,F){x();let H=F.attributes,q=D.getAttributes(),z=O.defaultAttributeValues;for(let j in q){let X=q[j];if(X.location>=0){let et=H[j];if(et===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),et!==void 0){let ft=et.normalized,Tt=et.itemSize,Jt=t.get(et);if(Jt===void 0)continue;let Z=Jt.buffer,yt=Jt.type,Et=Jt.bytesPerElement,Ft=yt===n.INT||yt===n.UNSIGNED_INT||et.gpuType===e0;if(et.isInterleavedBufferAttribute){let Mt=et.data,Ot=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ee=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)p(X.location+Bt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)_(X.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Bt=0;Bt<X.locationSize;Bt++)w(X.location+Bt,Tt/X.locationSize,yt,ft,Ot*Et,(Ee+Tt/X.locationSize*Bt)*Et,Ft)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt,et.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)_(X.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Mt=0;Mt<X.locationSize;Mt++)w(X.location+Mt,Tt/X.locationSize,yt,ft,Tt*Et,Tt/X.locationSize*Mt*Et,Ft)}}else if(z!==void 0){let ft=z[j];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(X.location,ft);break;case 3:n.vertexAttrib3fv(X.location,ft);break;case 4:n.vertexAttrib4fv(X.location,ft);break;default:n.vertexAttrib1fv(X.location,ft)}}}}M()}function T(){I();for(let P in i){let O=i[P];for(let D in O){let F=O[D];for(let H in F){let q=F[H];for(let z in q)h(q[z].object),delete q[z];delete F[H]}}delete i[P]}}function L(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let D in O){let F=O[D];for(let H in F){let q=F[H];for(let z in q)h(q[z].object),delete q[z];delete F[H]}}delete i[P.id]}function g(P){for(let O in i){let D=i[O];for(let F in D){let H=D[F];if(H[P.id]===void 0)continue;let q=H[P.id];for(let z in q)h(q[z].object),delete q[z];delete H[P.id]}}}function b(P){for(let O in i){let D=i[O],F=P.isInstancedMesh===!0?P.id:0,H=D[F];if(H!==void 0){for(let q in H){let z=H[q];for(let j in z)h(z[j].object),delete z[j];delete H[q]}delete D[F],Object.keys(D).length===0&&delete i[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function Hm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Vn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==_n&&g!==bn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:T,samples:L}}function Xm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!_)r?h(null):c();else{let M=r?0:i,w=M*4,v=p.clippingState||null;l.value=v,v=h(m,u,w,f);for(let T=0;T!==w;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,_=null;if(x!==0){if(_=l.value,m!==!0||_===null){let p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<p)&&(_=new Float32Array(p));for(let w=0,v=f;w!==x;++w,v+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}var Md=256,qm=3,Ym=20,kd=256,Gd=16,Zm=3,Jm=new B,$m=new $t,hr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new G0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Jm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor($m));let _=new ir(i,s,h);return _.position.copy(o),_.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,Q0(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Gi?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=V0(t,!1,!1),i=Math.log2(t)-qm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=V0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=jm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Zm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Km(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kd}u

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
	`)}function jm(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function t3(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function e3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===pa||f===ma)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===pa||f===ma,x=f===yi||f===Gi;if(m||x){let _=e.get(u),p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new hr(n)),_=m?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let M=u.image;return m&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new hr(n)),_=m?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===pa?u.mapping=yi:f===ma&&(u.mapping=Gi),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function n3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Jn("WebGLRenderer: "+i+" extension not supported."),s}}}function i3(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function d(m){let x=m.index,_=m.attributes.position,p=0;if(_===void 0)return;let M=x!==null?x.count:_.count-1,w=_.count>=65535?Zr:Yr,v=new w(Math.ceil(M/3)*6,1),T=v.array;if(x!==null){let g=x.array;p=x.version;for(let b=0,I=0;b<M;b+=3){let R=g[b+0],P=g[b+1],O=g[b+2];T[I++]=R,T[I++]=P,T[I++]=P,T[I++]=O,T[I++]=O,T[I++]=R}}else{p=_.version;for(let g=0,b=0;g<M;g+=3){let I=g+0,R=g+1,P=g+2;T[b++]=I,T[b++]=R,T[b++]=R,T[b++]=P,T[b++]=P,T[b++]=I}}v.version=p;let L=r.get(m);L&&t.remove(L),r.set(m,v)}function u(m){let x=r.get(m);if(x){let _=m.index;_!==null&&x.version<_.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function s3(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function r3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a3(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let L=new Float32Array(v*T*4*d),g=new Wr(L,v,T,d);g.type=bn,g.needsUpdate=!0;let b=w*4;for(let R=0;R<d;R++){let P=_[R],O=p[R],D=M[R],F=v*T*4*R;for(let H=0;H<P.count;H++){let q=H*b;f===!0&&(s.fromBufferAttribute(P,H),L[F+q+0]=s.x,L[F+q+1]=s.y,L[F+q+2]=s.z,L[F+q+3]=0),m===!0&&(s.fromBufferAttribute(O,H),L[F+q+4]=s.x,L[F+q+5]=s.y,L[F+q+6]=s.z,L[F+q+7]=0),x===!0&&(s.fromBufferAttribute(D,H),L[F+q+8]=s.x,L[F+q+9]=s.y,L[F+q+10]=s.z,L[F+q+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new at(v,T)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function o3(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var l3={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function c3(n,t,e,i,s,r){let a=new tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Cn;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),f=new us(-1,1,1,-1,0,1),m=null,x=null,_=!1,p,M=null,w=[],v=!1,T=performance.now();this.setSize=function(L,g){a.setSize(L,g),o!==null&&o.setSize(L,g),l!==null&&l.setSize(L,g);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(L,g)}},this.setEffects=function(L){w=L,v=w.length>0&&w[0].isRenderPass===!0;let g=a.width,b=a.height;w.length>0&&o===null&&(o=new tn(g,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(g,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new xi(g,b),r===!0&&(c.format=ni,c.type=gs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let P=w[R];P.setSize&&P.setSize(g,b),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(L,g){if(_||L.toneMapping===ei&&w.length===0)return!1;if(M=g,g!==null){let b=g.width,I=g.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return v===!1&&L.setRenderTarget(a),p=L.toneMapping,L.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(L){L.toneMapping=p,_=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let I=a,R=o;for(let P=0;P<w.length;P++){let O=w[P];O.enabled!==!1&&(O.render(L,R,I,b),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==L.outputColorSpace||x!==L.toneMapping){m=L.outputColorSpace,x=L.toneMapping,d.defines={},ue.getTransfer(m)===ye&&(d.defines.SRGB_TRANSFER="");let P=l3[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,L.setRenderTarget(M),L.render(u,f),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Vd=new mn,Hd=new xi(1,1),Wd=new jr(1),Xd=new Wr,qd=new Co,Yd=new Kr,Sd=[],Ld=[],bd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function W0(n,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function d3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function f3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function p3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),Ve(e,i)}}function m3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),Ve(e,i)}}function g3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;bd.set(i),n.uniformMatrix4fv(this.addr,!1,bd),Ve(e,i)}}function _3(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function x3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function v3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function y3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function M3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function S3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function L3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function b3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function X0(n){return n.version===0&&(n.compareFunction=Cc,n.needsUpdate=!0),n}function w3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=X0(Hd):r=Vd,e.setTexture2D(t||r,s)}function T3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qd,s)}function A3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=X0(Wd):r=Yd,e.setTextureCube(t||r,s)}function E3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xd,s)}function R3(n){switch(n){case 5126:return h3;case 35664:return u3;case 35665:return d3;case 35666:return f3;case 35674:return p3;case 35675:return m3;case 35676:return g3;case 5124:case 35670:return _3;case 35667:case 35671:return x3;case 35668:case 35672:return v3;case 35669:case 35673:return y3;case 5125:return M3;case 36294:return S3;case 36295:return L3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return w3;case 35679:case 36299:case 36307:return T3;case 35680:case 36300:case 36308:case 36293:return A3;case 36289:case 36303:case 36311:case 36292:return E3}}function C3(n,t){n.uniform1fv(this.addr,t)}function I3(n,t){let e=dr(t,this.size,2);n.uniform2fv(this.addr,e)}function P3(n,t){let e=dr(t,this.size,3);n.uniform3fv(this.addr,e)}function D3(n,t){let e=dr(t,this.size,4);n.uniform4fv(this.addr,e)}function N3(n,t){let e=dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U3(n,t){let e=dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F3(n,t){let e=dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O3(n,t){n.uniform1iv(this.addr,t)}function B3(n,t){n.uniform2iv(this.addr,t)}function Q3(n,t){n.uniform3iv(this.addr,t)}function z3(n,t){n.uniform4iv(this.addr,t)}function k3(n,t){n.uniform1uiv(this.addr,t)}function G3(n,t){n.uniform2uiv(this.addr,t)}function V3(n,t){n.uniform3uiv(this.addr,t)}function H3(n,t){n.uniform4uiv(this.addr,t)}function W3(n,t,e){let i=this.cache,s=t.length,r=W0(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=X0(Hd):a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X3(n,t,e){let i=this.cache,s=t.length,r=W0(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qd,r[a])}function q3(n,t,e){let i=this.cache,s=t.length,r=W0(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=X0(Wd):a=Yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Y3(n,t,e){let i=this.cache,s=t.length,r=W0(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function Z3(n){switch(n){case 5126:return C3;case 35664:return I3;case 35665:return P3;case 35666:return D3;case 35674:return N3;case 35675:return U3;case 35676:return F3;case 5124:case 35670:return O3;case 35667:case 35671:return B3;case 35668:case 35672:return Q3;case 35669:case 35673:return z3;case 5125:return k3;case 36294:return G3;case 36295:return V3;case 36296:return H3;case 35678:case 36198:case 36298:case 36306:case 35682:return W3;case 35679:case 36299:case 36307:return X3;case 35680:case 36300:case 36308:case 36293:return q3;case 36289:case 36303:case 36311:case 36292:return Y3}}var Gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R3(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z3(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Ad(n,t){n.seq.push(t),n.map[t.id]=t}function J3(n,t,e){let i=n.name,s=i.length;for(Qc.lastIndex=0;;){let r=Qc.exec(i),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ad(e,c===void 0?new Gc(o,n,t):new Vc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Hc(o),Ad(e,d)),e=d}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);J3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $3=37297,K3=0;function j3(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Rd=new qt;function tg(n){ue._getMatrix(Rd,ue.workingColorSpace,n);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Vr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j3(n.getShaderSource(t),o)}else return r}function eg(n,t){let e=tg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ng={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[mc]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[gc]:"Custom"};function ig(n,t){let e=ng[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var k0=new B;function sg(){ue.getLuminanceCoefficients(k0);let n=k0.x.toFixed(4),t=k0.y.toFixed(4),e=k0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function ag(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function og(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function La(n){return n!==""}function Id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(lg,cg)}function cg(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wc(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(hg,ug)}function ug(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dg={[ds]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function fg(n){return dg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pg={[Gi]:"ENVMAP_MODE_REFRACTION"};function mg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gg={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function _g(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gg[n.combine]||"ENVMAP_BLENDING_NONE"}function xg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mg(e),d=_g(e),u=rg(e),f=ag(r),m=s.createProgram(),x,_,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),_.length>0&&(_+=`
`)):(x=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),_=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ne.tonemapping_pars_fragment:"",e.toneMapping!==ei?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Wc(a),a=Id(a,e),a=Pd(a,e),o=Wc(o),o=Id(o,e),o=Pd(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=p+x+a,w=p+_+o,v=Ed(s,s.VERTEX_SHADER,M),T=Ed(s,s.FRAGMENT_SHADER,w);s.attachShader(m,v),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(T)||"",F=P.trim(),H=O.trim(),q=D.trim(),z=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,T);else{let X=Cd(s,v,"vertex"),et=Cd(s,T,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+et)}else F!==""?Gt("WebGLProgram: Program Info Log:",F):(H===""||q==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:F,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:_}})}s.deleteShader(v),s.deleteShader(T),g=new cr(s,m),b=og(s,m)}let g;this.getUniforms=function(){return g===void 0&&L(this),g};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,$3)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=T,this}var vg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qc(t),e.set(t,i)),i}},qc=class{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}};function yg(n){return n===Vi||n===ya||n===Ma}function Mg(n,t,e,i,s,r){let a=new Xr,o=new Xc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,b,I,R,P,O){let D=R.fog,F=P.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||H,q),j=u[g.type],X=i.precision;g.precision!==null&&(X=i.getMaxPrecision(g.precision),X!==g.precision&&Gt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ft=et!==void 0?et.length:0,Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let Jt,Z,yt,Et;if(j){let Lt=si[j];Jt=Lt.vertexShader,Z=Lt.fragmentShader}else{Jt=g.vertexShader,Z=g.fragmentShader;let Lt=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,Lt,ee),yt=Lt.id,Et=ee.id}let Ft=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Ee=P.isBatchedMesh===!0,Bt=!!g.map,ie=!!g.matcap,fe=!!z,tt=fe&&z.isPMREMTexture===!0,ut=!!g.aoMap,ot=!!g.lightMap,At=!!g.bumpMap&&g.wireframe===!1,_t=!!g.normalMap,Kt=!!g.displacementMap,Nt=!!g.emissiveMap,se=!!g.metalnessMap,ce=!!g.roughnessMap,ge=g.anisotropy>0,U=g.clearcoat>0,Oe=g.diffuseRoughness>0,re=g.dispersion>0,Le=g.retroreflectivity>0,ct=g.iridescence>0,Ue=g.sheen>0,Qt=g.transmission>0,Xt=ge&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,y=U&&!!g.clearcoatNormalMap,k=U&&!!g.clearcoatRoughnessMap,nt=Oe&&!!g.diffuseRoughnessMap,K=ct&&!!g.iridescenceMap,ht=ct&&!!g.iridescenceThicknessMap,pt=Ue&&!!g.sheenColorMap,J=Ue&&!!g.sheenRoughnessMap,$=!!g.specularMap,dt=!!g.specularColorMap,Rt=!!g.specularIntensityMap,C=Qt&&!!g.transmissionMap,Y=Qt&&!!g.thicknessMap,it=!!g.gradientMap,rt=!!g.alphaMap,xt=g.alphaTest>0,St=!!g.alphaHash,Vt=!!g.extensions,st=ei;g.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(st=n.toneMapping);let te=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Dt={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Jt,fragmentShader:Z,defines:g.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Bt,matcap:ie,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?te.length-1:null,envMapSize:tt?te[0].width:null,aoMap:ut,lightMap:ot,bumpMap:At,normalMap:_t,displacementMap:Kt,emissiveMap:Nt,normalMapObjectSpace:_t&&g.normalMapType===Ku,normalMapTangentSpace:_t&&g.normalMapType===B0,packedNormalMap:_t&&g.normalMapType===B0&&yg(g.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:ge,anisotropyMap:Xt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Oe,diffuseRoughnessMap:nt,dispersion:re,retroreflection:Le,iridescence:ct,iridescenceMap:K,iridescenceThicknessMap:ht,sheen:Ue,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:$,specularColorMap:dt,specularIntensityMap:Rt,transmission:Qt,transmissionMap:C,thicknessMap:Y,gradientMap:it,opaque:g.transparent===!1&&g.blending===ar&&g.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:St,combine:g.combine,mapUv:Bt&&f(g.map.channel),aoMapUv:ut&&f(g.aoMap.channel),lightMapUv:ot&&f(g.lightMap.channel),bumpMapUv:At&&f(g.bumpMap.channel),normalMapUv:_t&&f(g.normalMap.channel),displacementMapUv:Kt&&f(g.displacementMap.channel),emissiveMapUv:Nt&&f(g.emissiveMap.channel),metalnessMapUv:se&&f(g.metalnessMap.channel),roughnessMapUv:ce&&f(g.roughnessMap.channel),anisotropyMapUv:Xt&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:dt&&f(g.specularColorMap.channel),specularIntensityMapUv:Rt&&f(g.specularIntensityMap.channel),transmissionMapUv:C&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:rt&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||ge),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Bt||rt),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Bt&&g.map.isVideoTexture===!0&&ue.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&ue.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xe,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Vt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&g.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(_(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function _(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=u[g.type],I;if(b){let R=si[b];I=md.clone(R.uniforms)}else I=g.uniforms;return I}function w(g,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new xg(n,b,g,s),c.push(I),h.set(b,I)),I}function v(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function L(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:L}}function Sg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,_,p){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:_,group:p},n[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=m,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=_,M.group=p),t++,M}function l(u,f,m,x,_,p,M){M.reversedDepth===!0&&(_=-_);let w=o(u,f,m,x,_,p);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(u,f,m,x,_,p){let M=o(u,f,m,x,_,p);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||Lg),i.length>1&&i.sort(f||Ud),s.length>1&&s.sort(f||Ud)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function bg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function wg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new $t};break;case"SpotLight":e={position:new B,direction:new B,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Tg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ag=0;function Eg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Rg(n){let t=new wg,e=Tg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new me,a=new me;function o(c){let h=0,d=0,u=0,f=0,m=0,x=0,_=0,p=0,M=0,w=0,v=0,T=0,L=0,g=0,b=0,I=0;c.sort(Eg);for(let P=0,O=c.length;P<O;P++){let D=c[P],F=D.color,H=D.intensity,q=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*H,d+=F.g*H,u+=F.b*H;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=et,i.sunShadowMap[m]=z;let ft=X.getViewportCount();for(let Tt=0;Tt<ft;Tt++)i.sunShadowMatrix[x+Tt]=X.getMatrix(Tt),i.sunShadowCascade[x+Tt]=X._cascadeData[Tt];x+=ft,m++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.directionalShadow[_]=et,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=D.shadow.matrix,T++}i.directional[_]=j,_++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(H),j.distance=q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[M]=j;let X=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[M]=X.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,i.spotShadow[M]=et,i.spotShadowMap[M]=z,g++}M++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,et=e.get(D);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=D.shadow.matrix,L++}i.point[p]=j,p++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(H),j.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[v]=j,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==_||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==v||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==L||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=_,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=_,R.pointLength=p,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=v,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=L,R.numSpotShadows=g,R.numSpotMaps=b,i.version=Ag++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,_=0,p=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let v=c[M];if(v.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(v.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function Od(n){let t=new Rg(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(n),t.set(s,[o])):r>=a.length?(o=new Od(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`,Dg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ng=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Bd=new me,Sa=new B,zc=new B;function Ug(n,t,e){let i=new Fi,s=new at,r=new at,a=new Se,o=new nr,l=new zo,c={},h=e.maxTextureSize,d={[ki]:hn,[hn]:ki,[Xe]:Xe},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Ig,fragmentShader:Pg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Cn;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(m,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let p=this.type;this.render=function(L,g,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||L.length===0)return;this.type===Ru&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(fs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=L.length;F<H;F++){let q=L[F],z=q.shadow;if(z===void 0){Gt("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===rr){if(q.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new tn(s.x,s.y,{format:Vi,type:wn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new xi(s.x,s.y,bn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=$n,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De}else q.isPointLight?(z.map=new ba(s.x),z.map.depthTexture=new jr(s.x,Gn)):(z.map=new tn(s.x,s.y),z.map.depthTexture=new xi(s.x,s.y,Gn)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=$n,this.type===ds?(z.map.depthTexture.compareFunction=X?Rc:Ec,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,b);let ft=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Tt=0;Tt<et;Tt++){let Jt=z.getCamera(Tt);if(q.isPointLight){let Z=z.camera,yt=z.matrix,Et=q.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),Sa.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Sa),zc.copy(Z.position),zc.add(Dg[Tt]),Z.up.copy(Ng[Tt]),Z.lookAt(zc),Z.updateMatrixWorld(),yt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Bd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Tt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=z.getFrustum(Tt),v(g,b,Jt,q,ft,this.type)}z.isPointLightShadow!==!0&&this.type===rr&&M(z,b),z.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(I,R,P)};function M(L,g){let b=t.update(x);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new tn(s.x,s.y,{format:Vi,type:wn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,x,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(g,null,b,f,x,null)}function w(L,g,b,I){let R=null,P=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=R.uuid,D=g.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let H=F[D];H===void 0&&(H=R.clone(),F[D]=H,g.addEventListener("dispose",T)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,I===rr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=b}return R}function v(L,g,b,I,R,P){if(L.visible===!1)return;if(L.layers.test(R)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&P===rr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);let F=t.update(L),H=L.material;if(Array.isArray(H)){let q=F.groups;for(let z=0,j=q.length;z<j;z++){let X=q[z],et=H[X.materialIndex];if(et&&et.visible){let ft=w(L,et,I,P);L.onBeforeShadow(n,L,g,b,F,ft,X),n.renderBufferDirect(b,null,F,ft,L,X),L.onAfterShadow(n,L,g,b,F,ft,X)}}}else if(H.visible){let q=w(L,H,I,P);L.onBeforeShadow(n,L,g,b,F,q,null),n.renderBufferDirect(b,null,F,q,L,null),L.onAfterShadow(n,L,g,b,F,q,null)}}let D=L.children;for(let F=0,H=D.length;F<H;F++)v(D[F],g,b,I,R,P)}function T(L){L.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],R=L.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Fg(n,t){function e(){let C=!1,Y=new Se,it=null,rt=new Se(0,0,0,0);return{setMask:function(xt){it!==xt&&!C&&(n.colorMask(xt,xt,xt,xt),it=xt)},setLocked:function(xt){C=xt},setClear:function(xt,St,Vt,st,te){te===!0&&(xt*=st,St*=st,Vt*=st),Y.set(xt,St,Vt,st),rt.equals(Y)===!1&&(n.clearColor(xt,St,Vt,st),rt.copy(Y))},reset:function(){C=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,it=null,rt=null,xt=null;return{setReversed:function(St){if(Y!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Y=St;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(St){St?Mt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(St){it!==St&&!C&&(n.depthMask(St),it=St)},setFunc:function(St){if(Y&&(St=cd[St]),rt!==St){switch(St){case _o:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case Lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=St}},setLocked:function(St){C=St},setClear:function(St){xt!==St&&(xt=St,Y&&(St=1-St),n.clearDepth(St))},reset:function(){C=!1,it=null,rt=null,xt=null,Y=!1}}}function s(){let C=!1,Y=null,it=null,rt=null,xt=null,St=null,Vt=null,st=null,te=null;return{setTest:function(Dt){C||(Dt?Mt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Dt){Y!==Dt&&!C&&(n.stencilMask(Dt),Y=Dt)},setFunc:function(Dt,Lt,ee){(it!==Dt||rt!==Lt||xt!==ee)&&(n.stencilFunc(Dt,Lt,ee),it=Dt,rt=Lt,xt=ee)},setOp:function(Dt,Lt,ee){(St!==Dt||Vt!==Lt||st!==ee)&&(n.stencilOp(Dt,Lt,ee),St=Dt,Vt=Lt,st=ee)},setLocked:function(Dt){C=Dt},setClear:function(Dt){te!==Dt&&(n.clearStencil(Dt),te=Dt)},reset:function(){C=!1,Y=null,it=null,rt=null,xt=null,St=null,Vt=null,st=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,_=!1,p=null,M=null,w=null,v=null,T=null,L=null,g=null,b=new $t(0,0,0),I=0,R=!1,P=null,O=null,D=null,F=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let et=null,ft={},Tt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),Z=new Se().fromArray(Tt),yt=new Se().fromArray(Jt);function Et(C,Y,it,rt){let xt=new Uint8Array(4),St=n.createTexture();n.bindTexture(C,St),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<it;Vt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(Y+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return St}let Ft={};Ft[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(qs),_t(!1),Kt(rc),Mt(n.CULL_FACE),ot(fs);function Mt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Ot(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Ee(C,Y){return C===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(n.bindFramebuffer(C,Y),u[C]=Y,!0)}function Bt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),u[C]||null}function ie(C,Y){let it=m,rt=!1;if(C){it=f.get(Y),it===void 0&&(it=[],f.set(Y,it));let xt=C.textures;if(it.length!==xt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Vt=xt.length;St<Vt;St++)it[St]=n.COLOR_ATTACHMENT0+St;it.length=xt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function fe(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let tt={[ps]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};tt[Du]=n.MIN,tt[Nu]=n.MAX;let ut={[Uu]:n.ZERO,[Fu]:n.ONE,[Ou]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[ku]:n.DST_COLOR,[Qu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[hc]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[zu]:n.ONE_MINUS_DST_ALPHA,[Hu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Xu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(C,Y,it,rt,xt,St,Vt,st,te,Dt){if(C===fs){_===!0&&(Ot(n.BLEND),_=!1);return}if(_===!1&&(Mt(n.BLEND),_=!0),C!==Cu){if(C!==p||Dt!==R){if((M!==ps||T!==ps)&&(n.blendEquation(n.FUNC_ADD),M=ps,T=ps),Dt)switch(C){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",C);break}else switch(C){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",C);break}w=null,v=null,L=null,g=null,b.set(0,0,0),I=0,p=C,R=Dt}return}xt=xt||Y,St=St||it,Vt=Vt||rt,(Y!==M||xt!==T)&&(n.blendEquationSeparate(tt[Y],tt[xt]),M=Y,T=xt),(it!==w||rt!==v||St!==L||Vt!==g)&&(n.blendFuncSeparate(ut[it],ut[rt],ut[St],ut[Vt]),w=it,v=rt,L=St,g=Vt),(st.equals(b)===!1||te!==I)&&(n.blendColor(st.r,st.g,st.b,te),b.copy(st),I=te),p=C,R=!1}function At(C,Y){C.side===Xe?Ot(n.CULL_FACE):Mt(n.CULL_FACE);let it=C.side===hn;Y&&(it=!it),_t(it),C.blending===ar&&C.transparent===!1?ot(fs):ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),se(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(C){P!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),P=C)}function Kt(C){C!==Au?(Mt(n.CULL_FACE),C!==O&&(C===rc?n.cullFace(n.BACK):C===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),O=C}function Nt(C){C!==D&&(z&&n.lineWidth(C),D=C)}function se(C,Y,it){C?(Mt(n.POLYGON_OFFSET_FILL),(F!==Y||H!==it)&&(F=Y,H=it,a.getReversed()&&(Y=-Y,it=-it),n.polygonOffset(Y,it))):Ot(n.POLYGON_OFFSET_FILL)}function ce(C){C?Mt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function ge(C){C===void 0&&(C=n.TEXTURE0+q-1),et!==C&&(n.activeTexture(C),et=C)}function U(C,Y,it){it===void 0&&(et===null?it=n.TEXTURE0+q-1:it=et);let rt=ft[it];rt===void 0&&(rt={type:void 0,texture:void 0},ft[it]=rt),(rt.type!==C||rt.texture!==Y)&&(et!==it&&(n.activeTexture(it),et=it),n.bindTexture(C,Y||Ft[C]),rt.type=C,rt.texture=Y)}function Oe(){let C=ft[et];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function ct(){try{n.texSubImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function k(){try{n.texImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function nt(){try{n.texImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function ht(C,Y){d[C]!==Y&&(n.pixelStorei(C,Y),d[C]=Y)}function pt(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){yt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),yt.copy(C))}function $(C,Y){let it=c.get(Y);it===void 0&&(it=new WeakMap,c.set(Y,it));let rt=it.get(C);rt===void 0&&(rt=n.getUniformBlockIndex(Y,C.name),n.uniformBlockBinding(Y,rt,rt),it.set(C,rt))}function dt(C,Y,it){let xt=c.get(Y).get(C);l[xt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,it),l[xt]=it)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,ft={},u={},l={},f=new WeakMap,m=[],x=null,_=!1,p=null,M=null,w=null,v=null,T=null,L=null,g=null,b=new $t(0,0,0),I=0,R=!1,P=null,O=null,D=null,F=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ot,bindFramebuffer:Ee,getBoundFramebuffer:Bt,drawBuffers:ie,useProgram:fe,setBlending:ot,setMaterial:At,setFlipSided:_t,setCullFace:Kt,setLineWidth:Nt,setPolygonOffset:se,setScissorTest:ce,activeTexture:ge,bindTexture:U,unbindTexture:Oe,compressedTexImage2D:re,compressedTexImage3D:Le,texImage2D:k,texImage3D:nt,pixelStorei:ht,getParameter:K,updateUBOMapping:$,uniformBlockBinding:dt,texStorage2D:E,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Ue,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Xt,scissor:pt,viewport:J,reset:Rt}}function Og(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(E=>m.delete(E)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return _?new OffscreenCanvas(E,y):Hr("canvas")}function M(E,y,k){let nt=1,K=Xt(E);if((K.width>k||K.height>k)&&(nt=k/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(nt*K.width),pt=Math.floor(nt*K.height);u===void 0&&(u=p(ht,pt));let J=y?p(ht,pt):u;return J.width=ht,J.height=pt,J.getContext("2d").drawImage(E,0,0,ht,pt),Gt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ht+"x"+pt+")."),J}else return"data"in E&&Gt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function w(E){return E.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(E,y,k,nt,K,ht=!1){if(E!==null){if(n[E]!==void 0)return n[E];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),k===n.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),y===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),k===n.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(k===n.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),k===n.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let $=ht?Vr:ue.getTransfer(K);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=$===ye?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),k===n.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(E,y){let k;return E?y===null||y===Gn||y===gs?k=n.DEPTH24_STENCIL8:y===bn?k=n.DEPTH32F_STENCIL8:y===or&&(k=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gn||y===gs?k=n.DEPTH_COMPONENT24:y===bn?k=n.DEPTH_COMPONENT32F:y===or&&(k=n.DEPTH_COMPONENT16),k}function b(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);i.get(E).__ref=y,m.add(y),x.register(E,y,y)}function R(E){let y=i.get(E).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function P(E){D(E.target)}function O(E){F(E.target)}function D(E){E.removeEventListener("dispose",P),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function F(E){E.removeEventListener("dispose",O),R(E),j(E)}function H(){for(let E of m){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):D(y))}m.clear(),d.clear()}function q(E){let y=i.get(E);if(y.__webglInit===void 0)return;let k=E.source,nt=f.get(k);if(nt){let K=nt[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(E),Object.keys(nt).length===0&&f.delete(k)}i.remove(E)}function z(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let k=E.source,nt=f.get(k);delete nt[y.__cacheKey],a.memory.textures--}function j(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&D(k),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ht=0;ht<y.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(y.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=E.textures;for(let K=0,ht=nt.length;K<ht;K++){let pt=i.get(nt[K]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(nt[K])}i.remove(E)}let X=0;function et(){X=0}function ft(){return X}function Tt(E){X=E}function Jt(){let E=X;return E>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function Z(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function yt(E,y){let k=i.get(E);if(E.isVideoTexture&&Ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let nt=E.image;if(nt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,E,y);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function Et(E,y){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ot(k,E,y);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function Ft(E,y){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ot(k,E,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function Mt(E,y){let k=i.get(E);if(E.version>0&&k.__version!==E.version){At(k,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let Ot={[bo]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},Ee={[De]:n.NEAREST,[t0]:n.NEAREST_MIPMAP_NEAREST,[yc]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Ju]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Bt={[td]:n.NEVER,[Cc]:n.ALWAYS,[ed]:n.LESS,[Ec]:n.LEQUAL,[nd]:n.EQUAL,[Rc]:n.GEQUAL,[id]:n.GREATER,[sd]:n.NOTEQUAL};function ie(E,y){let k=y.magFilter,nt=y.minFilter;if(y.type===bn&&y.format!==$n&&y.format!==ni&&t.has("OES_texture_float_linear")===!1&&((k!==De||nt!==De&&nt!==t0)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=De,nt=nt!==De&&nt!==cn&&y.mipmaps.length>0?t0:De),n.texParameteri(E,n.TEXTURE_WRAP_S,Ot[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ot[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ot[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ee[k]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ee[nt]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==yc&&y.minFilter!==ms||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function fe(E,y){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P),I(y));let nt=y.source,K=f.get(nt);K===void 0&&(K={},f.set(nt,K));let ht=Z(y);if(ht!==E.__cacheKey){K[ht]===void 0&&(K[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[ht].usedTimes++;let pt=K[E.__cacheKey];pt!==void 0&&(K[E.__cacheKey].usedTimes--,pt.usedTimes===0&&z(y)),E.__cacheKey=ht,E.__webglTexture=K[ht].texture}return k}function tt(E,y,k){return Math.floor(Math.floor(E/k)/y)}function ut(E,y,k,nt){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,nt,y.data);else{ht.sort((Rt,C)=>Rt.start-C.start);let pt=0;for(let Rt=1;Rt<ht.length;Rt++){let C=ht[pt],Y=ht[Rt],it=C.start+C.count,rt=tt(Y.start,y.width,4),xt=tt(C.start,y.width,4);Y.start<=it+1&&rt===xt&&tt(Y.start+Y.count-1,y.width,4)===rt?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++pt,ht[pt]=Y)}ht.length=pt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Rt=0,C=ht.length;Rt<C;Rt++){let Y=ht[Rt],it=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),xt=it%y.width,St=Math.floor(it/y.width),Vt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,xt,St,Vt,st,k,nt,y.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ot(E,y,k){let nt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=n.TEXTURE_3D);let K=fe(E,y),ht=y.source;e.bindTexture(nt,E.__webglTexture,n.TEXTURE0+k);let pt=i.get(ht);if(ht.version!==pt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=ue.getPrimaries(ue.workingColorSpace),te=y.colorSpace===Mi?null:ue.getPrimaries(y.colorSpace),Dt=y.colorSpace===Mi||st===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let $=M(y.image,!1,s.maxTextureSize);$=Qt(y,$);let dt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),C=L(y.internalFormat,dt,Rt,y.normalized,y.colorSpace,y.isVideoTexture);ie(nt,y);let Y,it=y.mipmaps,rt=y.isVideoTexture!==!0,xt=pt.__version===void 0||K===!0,St=ht.dataReady,Vt=b(y,$);if(y.isDepthTexture)C=g(y.format===ni,y.type),xt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,C,$.width,$.height,0,dt,Rt,null));else if(y.isDataTexture)if(it.length>0){rt&&xt&&e.texStorage2D(n.TEXTURE_2D,Vt,C,it[0].width,it[0].height);for(let st=0,te=it.length;st<te;st++)Y=it[st],rt?St&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,Rt,Y.data):e.texImage2D(n.TEXTURE_2D,st,C,Y.width,Y.height,0,dt,Rt,Y.data);y.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(n.TEXTURE_2D,Vt,C,$.width,$.height),St&&ut(y,$,dt,Rt)):e.texImage2D(n.TEXTURE_2D,0,C,$.width,$.height,0,dt,Rt,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,C,it[0].width,it[0].height,$.depth);for(let st=0,te=it.length;st<te;st++)if(Y=it[st],y.format!==Vn)if(dt!==null)if(rt){if(St)if(y.layerUpdates.size>0){let Dt=Bc(Y.width,Y.height,y.format,y.type);for(let Lt of y.layerUpdates){let ee=Y.data.subarray(Lt*Dt/Y.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Lt,Y.width,Y.height,1,dt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,$.depth,dt,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,$.depth,dt,Rt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,C,Y.width,Y.height,$.depth,0,dt,Rt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&xt&&e.texStorage2D(n.TEXTURE_2D,Vt,C,it[0].width,it[0].height);for(let st=0,te=it.length;st<te;st++)Y=it[st],y.format!==Vn?dt!==null?rt?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,st,C,Y.width,Y.height,0,Y.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?St&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,dt,Rt,Y.data):e.texImage2D(n.TEXTURE_2D,st,C,Y.width,Y.height,0,dt,Rt,Y.data)}else if(y.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,C,$.width,$.height,$.depth),St)if(y.layerUpdates.size>0){let st=Bc($.width,$.height,y.format,y.type);for(let te of y.layerUpdates){let Dt=$.data.subarray(te*st/$.data.BYTES_PER_ELEMENT,(te+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,$.width,$.height,1,dt,Rt,Dt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Rt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,dt,Rt,$.data);else if(y.isData3DTexture)rt?(xt&&e.texStorage3D(n.TEXTURE_3D,Vt,C,$.width,$.height,$.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Rt,$.data)):e.texImage3D(n.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,dt,Rt,$.data);else if(y.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(n.TEXTURE_2D,Vt,C,$.width,$.height);else{let st=$.width,te=$.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,C,st,te,0,dt,Rt,null),st>>=1,te>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),d.add(y),st.onpaint=ee=>{let Be=ee.changedElements;for(let Nn of d)Be.includes(Nn.image)&&(Nn.needsUpdate=!0)},st.requestPaint();return}let te;try{te=st.getElementImageDefaultSize($)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;st.requestPaint();return}let Dt=Math.ceil(te.width),Lt=Math.ceil(te.height);if(Dt===0||Lt===0)return;(xt||E.__width!==Dt||E.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Dt,E.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Dt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&xt){let st=Xt(it[0]);e.texStorage2D(n.TEXTURE_2D,Vt,C,st.width,st.height)}for(let st=0,te=it.length;st<te;st++)Y=it[st],rt?St&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt,Rt,Y):e.texImage2D(n.TEXTURE_2D,st,C,dt,Rt,Y);y.generateMipmaps=!1}else if(rt){if(xt){let st=Xt($);e.texStorage2D(n.TEXTURE_2D,Vt,C,st.width,st.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Rt,$)}else e.texImage2D(n.TEXTURE_2D,0,C,dt,Rt,$);w(y)&&y.mipmapsAutoUpdate===!0&&v(nt),pt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function At(E,y,k){if(y.image.length!==6)return;let nt=fe(E,y),K=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let ht=i.get(K);if(K.version!==ht.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let pt=ue.getPrimaries(ue.workingColorSpace),J=y.colorSpace===Mi?null:ue.getPrimaries(y.colorSpace),$=y.colorSpace===Mi||pt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,Rt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let Lt=0;Lt<6;Lt++)!dt&&!Rt?C[Lt]=M(y.image[Lt],!0,s.maxCubemapSize):C[Lt]=Rt?y.image[Lt].image:y.image[Lt],C[Lt]=Qt(y,C[Lt]);let Y=C[0],it=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),xt=L(y.internalFormat,it,rt,y.normalized,y.colorSpace),St=y.isVideoTexture!==!0,Vt=ht.__version===void 0||nt===!0,st=K.dataReady,te=b(y,Y);ie(n.TEXTURE_CUBE_MAP,y);let Dt;if(y.isDepthTexture){if(xt=g(y.format===ni,y.type),Vt)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,xt,Y.width,Y.height,0,it,rt,null)}else if(dt){St&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,xt,Y.width,Y.height);for(let Lt=0;Lt<6;Lt++){Dt=C[Lt].mipmaps;for(let ee=0;ee<Dt.length;ee++){let Be=Dt[ee];y.format!==Vn?it!==null?St?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee,0,0,Be.width,Be.height,it,Be.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee,xt,Be.width,Be.height,0,Be.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee,0,0,Be.width,Be.height,it,rt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee,xt,Be.width,Be.height,0,it,rt,Be.data)}}}else{if(Dt=y.mipmaps,St&&Vt){Dt.length>0&&te++;let Lt=Xt(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,xt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Rt){St?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,C[Lt].width,C[Lt].height,it,rt,C[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,xt,C[Lt].width,C[Lt].height,0,it,rt,C[Lt].data);for(let ee=0;ee<Dt.length;ee++){let Nn=Dt[ee].image[Lt].image;St?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee+1,0,0,Nn.width,Nn.height,it,rt,Nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee+1,xt,Nn.width,Nn.height,0,it,rt,Nn.data)}}else{St?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,it,rt,C[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,xt,it,rt,C[Lt]);for(let ee=0;ee<Dt.length;ee++){let Be=Dt[ee];St?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee+1,0,0,it,rt,Be.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ee+1,xt,it,rt,Be.image[Lt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ht.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function _t(E,y,k,nt,K,ht){let pt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),$=L(k.internalFormat,pt,J,k.normalized,k.colorSpace),dt=i.get(y),Rt=i.get(k);if(Rt.__renderTarget=y,!dt.__hasExternalTextures){let C=Math.max(1,y.width>>ht),Y=Math.max(1,y.height>>ht);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,ht,$,C,Y,y.depth,0,pt,J,null):e.texImage2D(K,ht,$,C,Y,0,pt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,K,Rt.__webglTexture,0,Le(y)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,K,Rt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(E,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let nt=y.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,ht=g(y.stencilBuffer,K),pt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(y),ht,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(y),ht,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ht,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,E)}else{let nt=y.textures;for(let K=0;K<nt.length;K++){let ht=nt[K],pt=r.convert(ht.format,ht.colorSpace),J=r.convert(ht.type),$=L(ht.internalFormat,pt,J,ht.normalized,ht.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(y),$,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(y),$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(E,y,k){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(y.depthTexture);K.__renderTarget=y;let ht=nt?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||ht.width!==y.width||ht.height!==y.height)&&(ht.width=y.width,ht.height=y.height,y.depthTexture.needsUpdate=!0),nt?Mt(y.depthTexture,0):yt(y.depthTexture,0);let pt=K.__webglTexture,J=Le(y),$=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,dt=y.depthTexture.format===ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===$n)ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,$,pt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,$,pt,0);else if(y.depthTexture.format===ni)ct(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,$,pt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,$,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(E){let y=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=nt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Nt(y.__webglFramebuffer[nt],E,nt);else E.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],E,0):Nt(y.__webglFramebuffer,E,0);else if(k){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=n.createRenderbuffer(),Kt(y.__webglDepthbuffer[nt],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Kt(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,y,k){let nt=i.get(E);y!==void 0&&_t(nt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&se(E)}function ge(E){let y=E.texture,k=i.get(E),nt=i.get(y);E.addEventListener("dispose",O),I(E);let K=E.textures,ht=E.isWebGLCubeRenderTarget===!0,pt=K.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=y.version,a.memory.textures++),ht){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let $=0;$<y.mipmaps.length;$++)k.__webglFramebuffer[J][$]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(pt)for(let J=0,$=K.length;J<$;J++){let dt=i.get(K[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<K.length;J++){let $=K[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let dt=r.convert($.format,$.colorSpace),Rt=r.convert($.type),C=L($.internalFormat,dt,Rt,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Y=Le(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)_t(k.__webglFramebuffer[J][$],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else _t(k.__webglFramebuffer[J],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(y)?v(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,$=K.length;J<$;J++){let dt=K[J],Rt=i.get(dt),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Rt.__webglTexture),ie(C,dt),_t(k.__webglFramebuffer,E,dt,n.COLOR_ATTACHMENT0+J,C,0),w(dt)&&v(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),ie(J,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)_t(k.__webglFramebuffer[$],E,y,n.COLOR_ATTACHMENT0,J,$);else _t(k.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,J,0);w(y)?v(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&se(E)}function U(E){let y=E.textures;for(let k=0,nt=y.length;k<nt;k++){let K=y[k];if(w(K)&&K.mipmapsAutoUpdate===!0){let ht=T(E),pt=i.get(K).__webglTexture;e.bindTexture(ht,pt),v(ht),e.unbindTexture()}}}let Oe=[];function re(E){if(E.samples>0){if(ct(E)===!1){let y=E.textures,k=E.width,nt=E.height,K=n.COLOR_BUFFER_BIT,ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(E),J=y.length>1;if(J)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,k,nt,0,0,k,nt,K,n.NEAREST),l===!0&&(Oe.length=0,Oe.push(n.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Oe.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Le(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Qt(E,y){let k=E.colorSpace,nt=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Gr&&k!==Mi&&(ue.getTransfer(k)===ye?(nt!==Vn||K!==_n)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),y}function Xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=et,this.getTextureUnits=ft,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Ft,this.setTextureCube=Mt,this.rebindTextures=ce,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=H}function Bg(n,t){function e(i,s=Mi){let r,a=ue.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===n0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===i0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return n.BYTE;if(i===Sc)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===e0)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===wc)return n.ALPHA;if(i===Tc)return n.RGB;if(i===Vn)return n.RGBA;if(i===$n)return n.DEPTH_COMPONENT;if(i===ni)return n.DEPTH_STENCIL;if(i===s0)return n.RED;if(i===r0)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===a0)return n.RG_INTEGER;if(i===o0)return n.RGBA_INTEGER;if(i===ga||i===_a||i===xa||i===va)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===l0||i===c0||i===h0||i===u0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===l0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===c0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===h0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===u0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===d0||i===f0||i===p0||i===m0||i===g0||i===ya||i===_0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===d0||i===f0)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===p0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===m0)return r.COMPRESSED_R11_EAC;if(i===g0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===_0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===x0||i===v0||i===y0||i===M0||i===S0||i===L0||i===b0||i===w0||i===T0||i===A0||i===E0||i===R0||i===C0||i===I0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===x0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===v0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===y0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===M0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===S0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===L0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===b0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===w0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===T0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===A0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===E0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===R0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===C0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===I0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===P0||i===D0||i===N0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===P0)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===D0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===N0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===U0||i===F0||i===Ma||i===O0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===U0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===F0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===O0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:Qg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Kn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",_=new Yc,p={},M=e.getContextAttributes(),w=null,v=null,T=[],L=[],g=new at,b=null,I=null,R=new ln;R.viewport=new Se;let P=new ln;P.viewport=new Se;let O=[R,P],D=new Ko,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let yt=T[Z];return yt===void 0&&(yt=new $s,T[Z]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Z){let yt=T[Z];return yt===void 0&&(yt=new $s,T[Z]=yt),yt.getGripSpace()},this.getHand=function(Z){let yt=T[Z];return yt===void 0&&(yt=new $s,T[Z]=yt),yt.getHandSpace()};function q(Z){let yt=L.indexOf(Z.inputSource);if(yt===-1)return;let Et=T[yt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,c||a),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){let yt=L[Z];yt!==null&&(L[Z]=null,T[Z].disconnect(yt))}F=null,H=null,_.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,v=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?ni:$n,Ft=M.stencil?gs:Gn);let Ot={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new tn(u.textureWidth,u.textureHeight,{format:Vn,type:_n,depthTexture:new xi(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new tn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let yt=0;yt<Z.removed.length;yt++){let Et=Z.removed[yt],Ft=L.indexOf(Et);Ft>=0&&(L[Ft]=null,T[Ft].disconnect(Et))}for(let yt=0;yt<Z.added.length;yt++){let Et=Z.added[yt],Ft=L.indexOf(Et);if(Ft===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=L.length){L.push(Et),Ft=Ot;break}else if(L[Ot]===null){L[Ot]=Et,Ft=Ot;break}if(Ft===-1)break}let Mt=T[Ft];Mt&&Mt.connect(Et)}}function X(Z,yt){yt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(yt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let yt=Z.near,Et=Z.far;_.texture!==null&&(_.depthNear>0&&(yt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),D.near=P.near=R.near=yt,D.far=P.far=R.far=Et,(F!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,H=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Ft=Z.parent,Mt=D.cameras;X(D,Ft);for(let Ot=0;Ot<Mt.length;Ot++)X(Mt[Ot],Ft);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,D,Ft)};function et(Z,yt,Et){Et===null?Z.matrix.copy(yt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(yt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(yt.projectionMatrix),Z.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ao*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let ft=null;function Tt(Z,yt){if(h=yt.getViewerPose(c||a),m=yt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ft=!1;Et.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let Bt=0;Bt<Et.length;Bt++){let ie=Et[Bt],fe=null;if(f!==null)fe=f.getViewport(ie);else{let ut=d.getViewSubImage(u,ie);fe=ut.viewport,Bt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let tt=O[Bt];tt===void 0&&(tt=new ln,tt.layers.enable(Bt),tt.viewport=new Se,O[Bt]=tt),tt.matrix.fromArray(ie.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ie.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(D.matrix.copy(tt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Bt=d.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&_.init(Bt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let ie=Et[Bt].camera;if(ie){let fe=p[ie];fe||(fe=new ta,p[ie]=fe);let tt=d.getCameraImage(ie);fe.sourceTexture=tt}}}}for(let Et=0;Et<T.length;Et++){let Ft=L[Et],Mt=T[Et];Ft!==null&&Mt!==void 0&&Mt.update(Ft,yt,c||a)}ft&&ft(Z,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),m=null}let Jt=new Qd;Jt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},kg=new me,Zd=new qt;Zd.set(-1,0,0,0,1,0,0,0,1);function Gg(n,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,Uc(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,M,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),d(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,v)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),x(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,M,w):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===hn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===hn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,v=M.envMapRotation;w&&(_.envMap.value=w,_.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Zd),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,M,w){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*M,_.scale.value=w*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,M){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){let M=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vg(n,t,e,i){let s={},r={};function a(M,w){let v=w.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,w){let v=s[M.id];v===void 0&&(m(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",_));let T=w.program;i.updateUBOMapping(M,T);let L=t.render.frame;r[M.id]!==L&&(c(M),r[M.id]=L)}function l(M){let w=n.createBuffer(),v=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],v=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let L=0,g=v.length;L<g;L++){let b=v[L];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],L,I,T);else h(b,L,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,v,T){if(u(M,w,v,T)===!0){let L=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let R=g[I],P=x(R,!0);d(R,M.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,M.__data)}}function d(M,w,v){typeof M=="number"||typeof M=="boolean"?w[v]=M:M.isMatrix3?(w[v]=M.elements[0],w[v+1]=M.elements[1],w[v+2]=M.elements[2],w[v+3]=0,w[v+4]=M.elements[3],w[v+5]=M.elements[4],w[v+6]=M.elements[5],w[v+7]=0,w[v+8]=M.elements[6],w[v+9]=M.elements[7],w[v+10]=M.elements[8],w[v+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-v),v):M.toArray(w,v)}function u(M,w,v,T){let L=M.value,g=w+"_"+v;if(Array.isArray(L)){T[g]===void 0&&(T[g]=[]);let b=T[g],I=!1;for(let R=0;R<L.length;R++)f(L[R],b,R)===!0&&(I=!0);return I}return f(L,T,g)}function f(M,w,v){if(w[v]===void 0)return typeof M=="number"||typeof M=="boolean"?w[v]=M:ArrayBuffer.isView(M)?w[v]=M.slice():w[v]=M.clone(),!0;{let T=w[v];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let w=M.uniforms,v=0,T=16;for(let g=0,b=w.length;g<b;g++){let I=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,P=I.length;R<P;R++){let O=I[R],D=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(w[g])||Array.isArray(O.value),H=v;for(let z=0,j=D.length;z<j;z++){let X=D[z],et=x(X,F),ft=v%T,Tt=ft%et.boundary,Jt=ft+Tt;v+=Tt,Jt!==0&&T-Jt<et.storage&&(v+=T-Jt),z===0&&(H=v),v+=et.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((v-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let L=v%T;return L>0&&(v+=T-L),M.__size=v,M.__cache={},this}function x(M,w){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function _(M){let w=M.target;w.removeEventListener("dispose",_),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var Hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Wg(){return ii===null&&(ii=new Jr(Hg,16,16,Vi,wn),ii.name="DFG_LUT",ii.minFilter=cn,ii.magFilter=cn,ii.wrapS=Zn,ii.wrapT=Zn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var H0=class{constructor(t={}){let{canvas:e=ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,_=new Set([o0,a0,r0]),p=new Set([_n,Gn,or,gs,n0,i0]),M=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,L=null,g=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,D=null,F=null,H=null;this._outputColorSpace=Mn;let q=0,z=0,j=null,X=-1,et=null,ft=new Se,Tt=new Se,Jt=null,Z=new $t(0),yt=0,Et=e.width,Ft=e.height,Mt=1,Ot=null,Ee=null,Bt=new Se(0,0,Et,Ft),ie=new Se(0,0,Et,Ft),fe=!1,tt=new Fi,ut=new Po,ot=!1,At=!1,_t=new me,Kt=new B,Nt=new Se,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ge(){return j===null?Mt:1}let U=i;function Oe(S,N){return e.getContext(S,N)}let re,Le,ct,Ue,Qt,Xt,E,y,k,nt,K,ht,pt,J,$,dt,Rt,C,Y,it,rt,xt,St;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),U===null){let N="webgl2";if(U=Oe(N,S),U===null)throw Oe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),kt("WebGLRenderer: "+S.message),S}function Vt(){re=new n3(U),re.init(),rt=new Bg(U,re),Le=new Wm(U,re,t,rt),ct=new Fg(U,re),Le.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=U.createFramebuffer(),F=U.createFramebuffer(),H=U.createFramebuffer(),Ue=new r3(U),Qt=new Sg,Xt=new Og(U,re,ct,Qt,Le,rt,Ue),E=new e3(R),y=new s1(U),xt=new Vm(U,y),k=new i3(U,y,Ue,xt),nt=new o3(U,k,y,xt,Ue),C=new a3(U,Le,Xt),$=new Xm(Qt),K=new Mg(R,E,re,Le,xt,$),ht=new Gg(R,Qt),pt=new bg,J=new Cg(re),Rt=new Gm(R,E,ct,nt,m,l),dt=new Ug(R,nt,Le),St=new Vg(U,Ue,Le,ct),Y=new Hm(U,re,Ue),it=new s3(U,re,Ue),Ue.programs=K.programs,R.capabilities=Le,R.extensions=re,R.properties=Qt,R.renderLists=pt,R.shadowMap=dt,R.state=ct,R.info=Ue}x!==_n&&(I=new c3(x,e.width,e.height,o,s,r));let st=new Zc(R,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(S){S===void 0||S===Mt||(Mt=S,this.setSize(Et,Ft,!1))},this.getSize=function(S){return S.set(Et,Ft)},this.setSize=function(S,N,W=!0){if(st.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Ft=N,e.width=Math.floor(S*Mt),e.height=Math.floor(N*Mt),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Et*Mt,Ft*Mt).floor()},this.setDrawingBufferSize=function(S,N,W){Et=S,Ft=N,Mt=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===_n){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ft)},this.getViewport=function(S){return S.copy(Bt)},this.setViewport=function(S,N,W,G){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,N,W,G),ct.viewport(ft.copy(Bt).multiplyScalar(ge()).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,N,W,G){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,N,W,G),ct.scissor(Tt.copy(ie).multiplyScalar(ge()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){ct.setScissorTest(fe=S)},this.setOpaqueSort=function(S){Ot=S},this.setTransparentSort=function(S){Ee=S},this.getClearColor=function(S){return S.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let G=0;if(S){let V=!1;if(j!==null){let mt=j.texture.format;V=_.has(mt)}if(V){let mt=j.texture.type,Ct=p.has(mt),gt=Rt.getClearColor(),wt=Rt.getClearAlpha(),Ut=gt.r,Ht=gt.g,he=gt.b;Ct?(M[0]=Ut,M[1]=Ht,M[2]=he,M[3]=wt,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=Ut,w[1]=Ht,w[2]=he,w[3]=wt,U.clearBufferiv(U.COLOR,0,w))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),I!==null&&I.dispose(),Rt.dispose(),pt.dispose(),J.dispose(),Xt.dispose(),Qt.dispose(),E.dispose(),nt.dispose(),k.dispose(),xt.dispose(),St.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",Fh),st.removeEventListener("sessionend",Oh),es.stop()};function te(S){S.preventDefault(),Pc("WebGLRenderer: Context Lost."),P=!0}function Dt(){Pc("WebGLRenderer: Context Restored."),P=!1;let S=Ue.autoReset,N=dt.enabled,W=dt.autoUpdate,G=dt.needsUpdate,V=dt.type;Vt(),Ue.autoReset=S,dt.enabled=N,dt.autoUpdate=W,dt.needsUpdate=G,dt.type=V}function Lt(S){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let N=S.target;N.removeEventListener("dispose",ee),Be(N)}function Be(S){Nn(S),Qt.remove(S)}function Nn(S){let N=Qt.get(S).programs;N!==void 0&&(N.forEach(function(W){K.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,G,V,mt){N===null&&(N=se);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=zf(S,N,W,G,V);ct.setMaterial(G,Ct);let wt=W.index,Ut=1;if(G.wireframe===!0){if(wt=k.getWireframeAttribute(W),wt===void 0)return;Ut=2}let Ht=W.drawRange,he=W.attributes.position,Pt=Ht.start*Ut,ae=(Ht.start+Ht.count)*Ut;mt!==null&&(Pt=Math.max(Pt,mt.start*Ut),ae=Math.min(ae,(mt.start+mt.count)*Ut)),wt!==null?(Pt=Math.max(Pt,0),ae=Math.min(ae,wt.count)):he!=null&&(Pt=Math.max(Pt,0),ae=Math.min(ae,he.count));let Fe=ae-Pt;if(Fe<0||Fe===1/0)return;xt.setup(V,G,gt,W,wt);let we,be=Y;if(wt!==null&&(we=y.get(wt),be=it,be.setIndex(we)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*ge()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(V.isLine){let Je=G.linewidth;Je===void 0&&(Je=1),ct.setLineWidth(Je*ge()),V.isLineSegments?be.setMode(U.LINES):V.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else V.isPoints?be.setMode(U.POINTS):V.isSprite&&be.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(re.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Je=V._multiDrawStarts,It=V._multiDrawCounts,on=V._multiDrawCount,_e=wt?y.get(wt).bytesPerElement:1,ns=Qt.get(G).currentProgram.getUniforms();for(let $e=0;$e<on;$e++)ns.setValue(U,"_gl_DrawID",$e),be.render(Je[$e]/_e,It[$e])}else if(V.isInstancedMesh)be.renderInstances(Pt,Fe,V.count);else if(W.isInstancedBufferGeometry){let Je=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Je);be.renderInstances(Pt,Fe,It)}else be.render(Pt,Fe)};function Uh(S,N,W,G){O!==null&&S.isNodeMaterial&&O.setObject(G,S),ot===!0&&$.setState(S,W,!1),S.transparent===!0&&S.side===Xe&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,Ir(S,N,G),S.side=ki,S.needsUpdate=!0,Ir(S,N,G),S.side=Xe):Ir(S,N,G)}this.compile=function(S,N,W=null){W===null&&(W=S),O!==null&&O.renderStart(S,N,W),L=J.get(W),L.init(N),b.push(L),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(L.pushLight(V),V.castShadow&&L.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(L.pushLight(V),V.castShadow&&L.pushShadow(V))}),L.setupLights(),O!==null&&O.updateLights(L.state.lightsArray),At=this.localClippingEnabled,ot=$.init(this.clippingPlanes,At),ot===!0&&$.setGlobalState(this.clippingPlanes,N),O!==null&&dt.render(L.state.shadowsArray,W,N);let G=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let gt=mt[Ct];Uh(gt,W,N,V),G.add(gt)}else Uh(mt,W,N,V),G.add(mt)}),L=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(S,N,W=null){let G=this.compile(S,N,W);return new Promise(V=>{function mt(){if(G.forEach(function(Ct){let wt=Qt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&G.delete(Ct)}),G.size===0){V(S);return}setTimeout(mt,10)}re.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let vl=null;function Bf(S){vl&&vl(S)}function Fh(){es.stop()}function Oh(){es.start()}let es=new Qd;es.setAnimationLoop(Bf),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(S){vl=S,st.setAnimationLoop(S),S===null?es.stop():es.start()},st.addEventListener("sessionstart",Fh),st.addEventListener("sessionend",Oh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(S,N);let W=st.enabled===!0&&st.isPresenting===!0,G=I!==null&&(j===null||W)&&I.begin(R,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,j),L=J.get(S,b.length),L.init(N),L.state.textureUnits=Xt.getTextureUnits(),b.push(L),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ut.setFromArrayCamera(N):tt.setFromProjectionMatrix(_t,Rn,N.reversedDepth),At=this.localClippingEnabled,ot=$.init(this.clippingPlanes,At),T=pt.get(S,g.length),T.init(),g.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&yl(Ct,N,-1/0,R.sortObjects)}yl(S,N,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(L.state.lightsArray),R.sortObjects===!0&&T.sort(Ot,Ee),ce=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ce&&Rt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),ot===!0&&$.beginShadows();let V=L.state.shadowsArray;if(dt.render(V,S,N),ot===!0&&$.endShadows(),(G&&I.hasRenderPass())===!1){let Ct=T.opaque,gt=T.transmissive;if(L.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let Ut=0,Ht=wt.length;Ut<Ht;Ut++){let he=wt[Ut];Qh(Ct,gt,S,he)}ce&&Rt.render(S);for(let Ut=0,Ht=wt.length;Ut<Ht;Ut++){let he=wt[Ut];Bh(T,S,he,he.viewport)}}else gt.length>0&&Qh(Ct,gt,S,N),ce&&Rt.render(S),Bh(T,S,N)}j!==null&&z===0&&(Xt.updateMultisampleRenderTarget(j),Xt.updateRenderTargetMipmap(j)),G&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),xt.resetDefaultState(),X=-1,et=null,b.pop(),b.length>0?(L=b[b.length-1],Xt.setTextureUnits(L.state.textureUnits),ot===!0&&$.setGlobalState(R.clippingPlanes,L.state.camera)):L=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,O!==null&&O.renderEnd()};function yl(S,N,W,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)L.pushLight(S),S.castShadow&&L.pushShadow(S);else if(S.isSprite){let Ct=N.isArrayCamera?ut:tt;if(!S.frustumCulled||S.intersectsFrustum(Ct)){G&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let gt=nt.update(S),wt=S.material;wt.visible&&T.push(S,gt,wt,W,Nt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ct=N.isArrayCamera?ut:tt;if(!S.frustumCulled||S.intersectsFrustum(Ct)){let gt=nt.update(S),wt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let Ut=gt.groups;for(let Ht=0,he=Ut.length;Ht<he;Ht++){let Pt=Ut[Ht],ae=wt[Pt.materialIndex];ae&&ae.visible&&T.push(S,gt,ae,W,Nt.z,Pt,N)}}else wt.visible&&T.push(S,gt,wt,W,Nt.z,null,N)}}}let mt=S.children;for(let Ct=0,gt=mt.length;Ct<gt;Ct++)yl(mt[Ct],N,W,G)}function Bh(S,N,W,G){let{opaque:V,transmissive:mt,transparent:Ct}=S;L.setupLightsView(W),ot===!0&&$.setGlobalState(R.clippingPlanes,W),G&&ct.viewport(ft.copy(G)),V.length>0&&Ba(V,N,W),mt.length>0&&Ba(mt,N,W),Ct.length>0&&Ba(Ct,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Qh(S,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[G.id]===void 0){let Pt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[G.id]=new tn(1,1,{generateMipmaps:!0,type:Pt?wn:_n,minFilter:ms,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let mt=L.state.transmissionRenderTarget[G.id],Ct=G.viewport||ft;mt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Z),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Rt.render(W);let Ht=R.toneMapping;R.toneMapping=ei;let he=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),L.setupLightsView(G),ot===!0&&$.setGlobalState(R.clippingPlanes,G),Ba(S,W,G),Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ae=0,Fe=N.length;ae<Fe;ae++){let we=N[ae],{object:be,geometry:Je,material:It,group:on}=we;if(It.side===Xe&&be.layers.test(G.layers)){let _e=It.side;It.side=hn,It.needsUpdate=!0,zh(be,W,G,Je,It,on),It.side=_e,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt))}R.setRenderTarget(gt,wt,Ut),R.setClearColor(Z,yt),he!==void 0&&(G.viewport=he),R.toneMapping=Ht}function Ba(S,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,mt=S.length;V<mt;V++){let Ct=S[V],{object:gt,geometry:wt,group:Ut}=Ct,Ht=Ct.material;Ht.allowOverride===!0&&G!==null&&(Ht=G),gt.layers.test(W.layers)&&zh(gt,N,W,wt,Ht,Ut)}}function zh(S,N,W,G,V,mt){O!==null&&V.isNodeMaterial&&O.setObject(S,V),S.onBeforeRender(R,N,W,G,V,mt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,N,W,G,S,mt),V.transparent===!0&&V.side===Xe&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,R.renderBufferDirect(W,N,G,V,S,mt),V.side=ki,V.needsUpdate=!0,R.renderBufferDirect(W,N,G,V,S,mt),V.side=Xe):R.renderBufferDirect(W,N,G,V,S,mt),S.onAfterRender(R,N,W,G,V,mt)}function kh(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function Ir(S,N,W){N.isScene!==!0&&(N=se);let G=Qt.get(S),V=L.state.lights,mt=L.state.shadowsArray,Ct=V.state.version,gt=K.getParameters(S,V.state,mt,N,W,L.state.lightProbeGridArray),wt=K.getProgramCacheKey(gt),Ut=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=E.get(S.envMap||G.environment,Ht),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",ee),Ut=new Map,G.programs=Ut,G.programVariants=new Map);let he=Ut.get(wt);if(he!==void 0){if(G.currentProgram===he&&G.lightsStateVersion===Ct)return Vh(S,gt),he}else gt.uniforms=K.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,W,gt),S.onBeforeCompile(gt,R),he=K.acquireProgram(gt,wt),Ut.set(wt,he),G.uniforms=gt.uniforms;let Pt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=$.uniform),Vh(S,gt),G.needsLights=Gf(S),G.lightsStateVersion=Ct,G.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=kh(L.state.lightProbeGridArray),G.currentProgram=he,G.uniformsList=null,he}function Qf(S,N,W,G,V){let mt=Qt.get(S),Ct=mt.currentProgram.id+","+G+","+V,gt=mt.programVariants.get(Ct);return gt===void 0?(gt=Ir(S,N,W),mt.programVariants.set(Ct,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=V),gt}function Gh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Vh(S,N){let W=Qt.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function zf(S,N,W,G,V){N.isScene!==!0&&(N=se),Xt.resetTextureUnits();let mt=N.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,gt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ue.workingColorSpace,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ut=E.get(G.envMap||Ct,wt),Ht=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,he=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,Fe=!!W.morphAttributes.color,we=ei;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=R.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Je=be!==void 0?be.length:0,It=Qt.get(G),on=L.state.lights;if(ot===!0&&(At===!0||S!==et)){let Re=S===et&&G.id===X;$.setState(G,S,Re)}let _e=!1,ns=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==on.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Ut||G.fog===!0&&It.fog!==mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Ht||It.vertexTangents!==he||It.morphTargets!==Pt||It.morphNormals!==ae||It.morphColors!==Fe||It.morphTargetsCount!==Je||It.numLightProbeGrids!==kh(L.state.lightProbeGridArray)?_e=!0:(It.outputColorSpace!==gt||It.toneMapping!==we)&&(ns=!0):(_e=!0,It.__version=G.version);let $e=It.currentProgram;(_e===!0||ns===!0)&&($e=ns===!0?Qf(G,N,V,gt,we):Ir(G,N,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,$e,It));let Qa=!1,Ai=!1,is=!1,pe=$e.getUniforms(),We=It.uniforms;if(ct.useProgram($e.program)&&(Qa=!0,Ai=!0,is=!0),G.id!==X&&(X=G.id,Ai=!0),Qa||et!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",S.projectionMatrix),pe.setValue(U,"viewMatrix",S.matrixWorldInverse);let ze=pe.map.cameraPosition;ze!==void 0&&ze.setValue(U,Kt.setFromMatrixPosition(S.matrixWorld)),Le.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),et!==S&&(et=S,Ai=!0,is=!0)}if(It.needsLights&&(on.state.sunShadowMap.length>0&&pe.setValue(U,"sunShadowMap",on.state.sunShadowMap,Xt),on.state.directionalShadowMap.length>0&&pe.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,Xt),on.state.spotShadowMap.length>0&&pe.setValue(U,"spotShadowMap",on.state.spotShadowMap,Xt),on.state.pointShadowMap.length>0&&pe.setValue(U,"pointShadowMap",on.state.pointShadowMap,Xt)),V.isSkinnedMesh){pe.setOptional(U,V,"bindMatrix"),pe.setOptional(U,V,"bindMatrixInverse");let Re=V.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),pe.setValue(U,"boneTexture",Re.boneTexture,Xt))}V.isBatchedMesh&&(pe.setOptional(U,V,"batchingTexture"),pe.setValue(U,"batchingTexture",V._matricesTexture,Xt),pe.setOptional(U,V,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",V._indirectTexture,Xt),pe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",V._colorsTexture,Xt));let Un=W.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&C.update(V,W,$e),(Ai||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,pe.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Wg()),Ai){if(pe.setValue(U,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&kf(We,is),mt&&G.fog===!0&&ht.refreshFogUniforms(We,mt),ht.refreshMaterialUniforms(We,G,Mt,Ft,L.state.transmissionRenderTarget[S.id]),It.needsLights&&It.numLightProbeGrids>0){let Re=v,ze=0;for(let Xn of L.state.lightProbeGridArray)Xn.texture!==null&&(Re.textures[ze]=Xn.texture,Re.min[ze]=Xn.boundingBox.min,Re.max[ze]=Xn.boundingBox.max,Re.resolution[ze]=Xn.resolution,Re.intensity[ze]=Xn.intensity,ze++);for(let Xn in Re)Re[Xn].length=ze;We.probesSH.value=Re.textures,We.probesMin.value=Re.min,We.probesMax.value=Re.max,We.probesResolution.value=Re.resolution,We.probesIntensity.value=Re.intensity}cr.upload(U,Gh(It),We,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(cr.upload(U,Gh(It),We,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(U,"center",V.center),pe.setValue(U,"modelViewMatrix",V.modelViewMatrix),pe.setValue(U,"normalMatrix",V.normalMatrix),pe.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let ze=0,Xn=Re.length;ze<Xn;ze++){let Wh=Re[ze];St.update(Wh,$e),St.bind(Wh,$e)}}return $e}function kf(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Gf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,N,W){let G=Qt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Qt.get(S.texture).__webglTexture=N,Qt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Qt.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){j=S,q=N,z=W;let G=null,V=!1,mt=!1;if(S){let gt=Qt.get(S);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),ft.copy(S.viewport),Tt.copy(S.scissor),Jt=S.scissorTest,ct.viewport(ft),ct.scissor(Tt),ct.setScissorTest(Jt),X=-1;return}else if(gt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(gt.__hasExternalTextures)Xt.rebindTextures(S,Qt.get(S.texture).__webglTexture,Qt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(gt.__boundDepthTexture!==Ht){if(Ht!==null&&Qt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}let wt=S.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ut=Qt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?G=Ut[N][W]:G=Ut[N],V=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?G=Qt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?G=Ut[W]:G=Ut,ft.copy(S.viewport),Tt.copy(S.scissor),Jt=S.scissorTest}else ft.copy(Bt).multiplyScalar(Mt).round(),Tt.copy(ie).multiplyScalar(Mt).round(),Jt=fe;if(W!==0&&(G=D),ct.bindFramebuffer(U.FRAMEBUFFER,G)&&ct.drawBuffers(S,G),ct.viewport(ft),ct.scissor(Tt),ct.setScissorTest(Jt),V){let gt=Qt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,W)}else if(mt){let gt=N;for(let wt=0;wt<S.textures.length;wt++){let Ut=Qt.get(S.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,W,gt)}}else if(S!==null&&W!==0){let gt=Qt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function Hh(S){let N=Qt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Le.textureFormatReadable(S.format),N.__typeReadable=Le.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,G,V,mt,Ct,gt=0){if(!(S&&S.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ut=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Ht=S.textures[gt],he=Ht.format,Pt=Ht.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ae=Hh(Ht);if(ae.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&W>=0&&W<=S.height-V&&U.readPixels(N,W,G,V,rt.convert(he),rt.convert(Pt),mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,G,V,mt,Ct,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=S.width-G&&W>=0&&W<=S.height-V){let Ut=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Ht=S.textures[gt],he=Ht.format,Pt=Ht.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ae=Hh(Ht);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Fe),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(N,W,G,V,rt.convert(he),rt.convert(Pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let we=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ld(U,we,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Fe),U.deleteSync(we),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let G=Math.pow(2,-W),V=Math.floor(S.image.width*G),mt=Math.floor(S.image.height*G),Ct=N!==null?N.x:0,gt=N!==null?N.y:0;Xt.setTexture2D(S,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Ct,gt,V,mt),ct.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,G=null,V=0,mt=0){let Ct,gt,wt,Ut,Ht,he,Pt,ae,Fe,we=S.isCompressedTexture?S.mipmaps[mt]:S.image;if(W!==null)Ct=W.max.x-W.min.x,gt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Ht=W.min.y,he=W.isBox3?W.min.z:0;else{let pe=Math.pow(2,-V);Ct=Math.floor(S.width*pe),gt=Math.floor(S.height*pe),S.isDataArrayTexture?wt=we.depth:S.isData3DTexture?wt=Math.floor(we.depth*pe):wt=1,Ut=0,Ht=0,he=0}G!==null?(Pt=G.x,ae=G.y,Fe=G.z):(Pt=0,ae=0,Fe=0);let be=rt.convert(N.format),Je=rt.convert(N.type),It;N.isData3DTexture?(Xt.setTexture3D(N,0),It=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),It=U.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),It=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let on=ct.getParameter(U.UNPACK_ROW_LENGTH),_e=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),ns=ct.getParameter(U.UNPACK_SKIP_PIXELS),$e=ct.getParameter(U.UNPACK_SKIP_ROWS),Qa=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,he);let Ai=S.isDataArrayTexture||S.isData3DTexture,is=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let pe=Qt.get(S),We=Qt.get(N),Un=Qt.get(pe.__renderTarget),Re=Qt.get(We.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Un.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ze=0;ze<wt;ze++)Ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.get(S).__webglTexture,V,he+ze),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.get(N).__webglTexture,mt,Fe+ze)),U.blitFramebuffer(Ut,Ht,Ut+Ct,Ht+gt,Pt,ae,Pt+Ct,ae+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Qt.has(S)){let pe=Qt.get(S),We=Qt.get(N);ct.bindFramebuffer(U.READ_FRAMEBUFFER,F),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Un=0;Un<wt;Un++)Ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.__webglTexture,V,he+Un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V),is?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.__webglTexture,mt,Fe+Un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,mt),V!==0?U.blitFramebuffer(Ut,Ht,Ut+Ct,Ht+gt,Pt,ae,Pt+Ct,ae+gt,U.COLOR_BUFFER_BIT,U.NEAREST):is?U.copyTexSubImage3D(It,mt,Pt,ae,Fe+Un,Ut,Ht,Ct,gt):U.copyTexSubImage2D(It,mt,Pt,ae,Ut,Ht,Ct,gt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else is?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(It,mt,Pt,ae,Fe,Ct,gt,wt,be,Je,we.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(It,mt,Pt,ae,Fe,we.width,we.height,wt,be,we.data):U.texSubImage3D(It,mt,Pt,ae,Fe,Ct,gt,wt,be,Je,we):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Pt,ae,Ct,gt,be,Je,we.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Pt,ae,we.width,we.height,be,we.data):U.texSubImage2D(U.TEXTURE_2D,mt,Pt,ae,Ct,gt,be,Je,we);ct.pixelStorei(U.UNPACK_ROW_LENGTH,on),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,ns),ct.pixelStorei(U.UNPACK_SKIP_ROWS,$e),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Qa),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(It),ct.unbindTexture()},this.initRenderTarget=function(S){Qt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){q=0,z=0,j=null,ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var fr={"1":{w:.284,c:[["M",.1,.697],["Q",.108,.7,.115,.7],["L",.115,.7],["L",.236,.7],["Q",.241,.7,.2445,.6965],["Q",.248,.693,.248,.688],["L",.248,.688],["L",.248,.012],["Q",.248,.007,.2445,.0035],["Q",.241,0,.236,0],["L",.236,0],["L",.119,0],["Q",.114,0,.1105,.0035],["Q",.107,.007,.107,.012],["L",.107,.012],["L",.107,.558],["Q",.107,.562,.102,.562],["L",.102,.562],["L",.025,.553],["L",.023,.553],["Q",.012,.553,.012,.564],["L",.012,.564],["L",.009,.65],["Q",.009,.66,.018,.664],["L",.018,.664],["L",.1,.697]]},"2":{w:.438,c:[["M",.197,.127],["Q",.195,.125,.196,.123],["Q",.197,.121,.2,.121],["L",.2,.121],["L",.409,.121],["Q",.414,.121,.4175,.1175],["Q",.421,.114,.421,.109],["L",.421,.109],["L",.421,.012],["Q",.421,.007,.4175,.0035],["Q",.414,0,.409,0],["L",.409,0],["L",.039,0],["Q",.034,0,.0305,.0035],["Q",.027,.007,.027,.012],["L",.027,.012],["L",.027,.113],["Q",.027,.122,.032,.128],["L",.032,.128],["Q",.072,.181,.088,.2],["L",.088,.2],["Q",.176,.313,.213,.371],["L",.213,.371],["Q",.267,.457,.267,.516],["L",.267,.516],["Q",.267,.55,.2535,.5685],["Q",.24,.587,.217,.587],["L",.217,.587],["Q",.194,.587,.18,.5685],["Q",.166,.55,.167,.521],["L",.167,.521],["L",.167,.48],["Q",.167,.475,.1635,.4715],["Q",.16,.468,.155,.468],["L",.155,.468],["L",.036,.468],["Q",.031,.468,.0275,.4715],["Q",.024,.475,.024,.48],["L",.024,.48],["L",.024,.527],["Q",.028,.609,.083,.6585],["Q",.138,.708,.223,.708],["L",.223,.708],["Q",.307,.708,.3585,.655],["Q",.41,.602,.41,.515],["L",.41,.515],["Q",.41,.463,.3935,.416],["Q",.377,.369,.34,.315],["L",.34,.315],["Q",.312,.274,.244,.187],["L",.244,.187],["L",.197,.127]]},"3":{w:.436,c:[["M",.399,.296],["Q",.404,.258,.404,.222],["L",.404,.222],["Q",.404,.178,.4,.147],["L",.4,.147],["Q",.392,.075,.3445,.0335],["Q",.297,-.008,.217,-.008],["L",.217,-.008],["Q",.134,-.008,.082,.036],["Q",.03,.08,.026,.153],["L",.026,.153],["Q",.023,.18,.023,.211],["L",.023,.211],["Q",.023,.223,.035,.223],["L",.035,.223],["L",.152,.223],["Q",.164,.223,.164,.211],["L",.164,.211],["Q",.164,.188,.167,.168],["L",.167,.168],["Q",.17,.142,.183,.1275],["Q",.196,.113,.217,.113],["L",.217,.113],["Q",.237,.113,.25,.127],["Q",.263,.141,.267,.165],["L",.267,.165],["Q",.27,.2,.27,.237],["L",.27,.237],["Q",.27,.284,.265,.311],["L",.265,.311],["Q",.261,.334,.2485,.3465],["Q",.236,.359,.217,.359],["L",.217,.359],["Q",.202,.359,.187,.346],["L",.187,.346],["Q",.181,.342,.179,.342],["L",.179,.342],["Q",.175,.342,.17,.347],["L",.17,.347],["L",.11,.408],["Q",.106,.412,.106,.417],["L",.106,.417],["Q",.106,.421,.109,.425],["L",.109,.425],["L",.23,.574],["Q",.232,.576,.231,.578],["Q",.23,.58,.227,.58],["L",.227,.58],["L",.047,.58],["Q",.042,.58,.0385,.5835],["Q",.035,.587,.035,.592],["L",.035,.592],["L",.035,.688],["Q",.035,.693,.0385,.6965],["Q",.042,.7,.047,.7],["L",.047,.7],["L",.391,.7],["Q",.396,.7,.3995,.6965],["Q",.403,.693,.403,.688],["L",.403,.688],["L",.403,.588],["Q",.403,.58,.398,.573],["L",.398,.573],["L",.286,.432],["Q",.285,.43,.285,.428],["Q",.285,.426,.287,.426],["L",.287,.426],["Q",.331,.422,.3615,.386],["Q",.392,.35,.399,.296],["L",.399,.296]]},"4":{w:.484,c:[["M",.458,.304],["Q",.463,.304,.4665,.3005],["Q",.47,.297,.47,.292],["L",.47,.292],["L",.47,.189],["Q",.47,.184,.4665,.1805],["Q",.463,.177,.458,.177],["L",.458,.177],["L",.427,.177],["Q",.422,.177,.422,.172],["L",.422,.172],["L",.422,.012],["Q",.422,.007,.4185,.0035],["Q",.415,0,.41,0],["L",.41,0],["L",.293,0],["Q",.288,0,.2845,.0035],["Q",.281,.007,.281,.012],["L",.281,.012],["L",.281,.172],["Q",.281,.177,.276,.177],["L",.276,.177],["L",.026,.177],["Q",.021,.177,.0175,.1805],["Q",.014,.184,.014,.189],["L",.014,.189],["L",.014,.271],["Q",.014,.28,.016,.286],["L",.016,.286],["L",.149,.69],["Q",.152,.7,.162,.7],["L",.162,.7],["L",.289,.7],["Q",.295,.7,.298,.6965],["Q",.301,.693,.299,.686],["L",.299,.686],["L",.179,.31],["Q",.178,.304,.183,.304],["L",.183,.304],["L",.276,.304],["Q",.281,.304,.281,.309],["L",.281,.309],["L",.281,.413],["Q",.281,.418,.2845,.4215],["Q",.288,.425,.293,.425],["L",.293,.425],["L",.41,.425],["Q",.415,.425,.4185,.4215],["Q",.422,.418,.422,.413],["L",.422,.413],["L",.422,.309],["Q",.422,.304,.427,.304],["L",.427,.304],["L",.458,.304]]},"5":{w:.439,c:[["M",.412,.28],["Q",.416,.242,.416,.218],["L",.416,.218],["Q",.416,.185,.413,.155],["L",.413,.155],["Q",.409,.078,.3585,.035],["Q",.308,-.008,.223,-.008],["L",.223,-.008],["Q",.143,-.008,.094,.032],["Q",.045,.072,.035,.151],["L",.035,.151],["L",.032,.179],["Q",.032,.191,.044,.191],["L",.044,.191],["L",.161,.191],["Q",.173,.191,.174,.179],["L",.174,.179],["Q",.174,.173,.176,.163],["L",.176,.163],["Q",.185,.113,.223,.113],["L",.223,.113],["Q",.243,.113,.2555,.1265],["Q",.268,.14,.272,.164],["L",.272,.164],["Q",.275,.19,.275,.219],["L",.275,.219],["Q",.275,.24,.271,.27],["L",.271,.27],["Q",.267,.293,.2545,.305],["Q",.242,.317,.223,.317],["L",.223,.317],["Q",.185,.317,.174,.282],["L",.174,.282],["Q",.171,.271,.161,.271],["L",.161,.271],["L",.043,.271],["Q",.038,.271,.0345,.2745],["Q",.031,.278,.031,.283],["L",.031,.283],["L",.031,.688],["Q",.031,.693,.0345,.6965],["Q",.038,.7,.043,.7],["L",.043,.7],["L",.396,.7],["Q",.401,.7,.4045,.6965],["Q",.408,.693,.408,.688],["L",.408,.688],["L",.408,.591],["Q",.408,.586,.4045,.5825],["Q",.401,.579,.396,.579],["L",.396,.579],["L",.177,.579],["Q",.172,.579,.172,.574],["L",.172,.574],["L",.172,.406],["Q",.172,.403,.174,.402],["Q",.176,.401,.178,.404],["L",.178,.404],["Q",.195,.421,.218,.43],["Q",.241,.439,.267,.439],["L",.267,.439],["Q",.331,.439,.3695,.397],["Q",.408,.355,.412,.28],["L",.412,.28]]},"6":{w:.44,c:[["M",.413,.277],["Q",.417,.253,.417,.218],["L",.417,.218],["Q",.417,.196,.415,.158],["L",.415,.158],["Q",.412,.079,.361,.0355],["Q",.31,-.008,.225,-.008],["L",.225,-.008],["Q",.145,-.008,.0955,.032],["Q",.046,.072,.037,.151],["L",.037,.151],["Q",.033,.172,.033,.206],["L",.033,.206],["L",.031,.529],["Q",.031,.611,.0835,.6595],["Q",.136,.708,.223,.708],["L",.223,.708],["Q",.304,.708,.3555,.659],["Q",.407,.61,.407,.529],["L",.407,.529],["L",.407,.499],["Q",.407,.494,.4035,.4905],["Q",.4,.487,.395,.487],["L",.395,.487],["L",.278,.487],["Q",.273,.487,.2695,.4905],["Q",.266,.494,.266,.499],["L",.266,.499],["L",.266,.521],["Q",.266,.548,.253,.566],["Q",.24,.584,.223,.584],["L",.223,.584],["Q",.201,.584,.187,.5665],["Q",.173,.549,.173,.521],["L",.173,.521],["L",.173,.42],["Q",.173,.417,.175,.4165],["Q",.177,.416,.179,.418],["L",.179,.418],["Q",.212,.446,.254,.446],["L",.254,.446],["Q",.324,.446,.3665,.4],["Q",.409,.354,.413,.277],["L",.413,.277],["M",.272,.169],["Q",.274,.217,.274,.228],["L",.274,.228],["Q",.274,.255,.27,.29],["L",.27,.29],["Q",.267,.313,.255,.326],["Q",.243,.339,.224,.339],["L",.224,.339],["Q",.204,.339,.1915,.3255],["Q",.179,.312,.176,.288],["L",.176,.288],["Q",.173,.249,.173,.228],["L",.173,.228],["Q",.173,.204,.176,.166],["L",.176,.166],["Q",.179,.14,.1915,.126],["Q",.204,.112,.224,.112],["L",.224,.112],["Q",.244,.112,.2565,.127],["Q",.269,.142,.272,.169],["L",.272,.169]]},"7":{w:.407,c:[["M",.093,0],["Q",.087,0,.084,.004],["Q",.081,.008,.083,.014],["L",.083,.014],["L",.246,.573],["Q",.248,.579,.242,.579],["L",.242,.579],["L",.132,.579],["Q",.127,.579,.127,.574],["L",.127,.574],["L",.127,.539],["Q",.127,.534,.1235,.5305],["Q",.12,.527,.115,.527],["L",.115,.527],["L",.025,.527],["Q",.02,.527,.0165,.5305],["Q",.013,.534,.013,.539],["L",.013,.539],["L",.014,.688],["Q",.014,.693,.0175,.6965],["Q",.021,.7,.026,.7],["L",.026,.7],["L",.385,.7],["Q",.39,.7,.3935,.6965],["Q",.397,.693,.397,.688],["L",.397,.688],["L",.397,.586],["Q",.397,.582,.395,.572],["L",.395,.572],["L",.23,.01],["Q",.227,0,.217,0],["L",.217,0],["L",.093,0]]},"8":{w:.44,c:[["M",.34,.369],["Q",.336,.365,.341,.362],["L",.341,.362],["Q",.374,.341,.39,.303],["L",.39,.303],["Q",.41,.26,.41,.202],["L",.41,.202],["Q",.41,.156,.394,.11],["L",.394,.11],["Q",.373,.055,.327,.0235],["Q",.281,-.008,.22,-.008],["L",.22,-.008],["Q",.159,-.008,.113,.023],["Q",.067,.054,.046,.11],["L",.046,.11],["Q",.03,.151,.03,.202],["L",.03,.202],["Q",.03,.258,.048,.3],["L",.048,.3],["Q",.062,.338,.099,.361],["L",.099,.361],["Q",.105,.364,.099,.367],["L",.099,.367],["Q",.064,.391,.049,.427],["L",.049,.427],["Q",.03,.471,.03,.52],["L",.03,.52],["Q",.03,.574,.049,.613],["L",.049,.613],["Q",.07,.66,.1155,.6865],["Q",.161,.713,.22,.713],["L",.22,.713],["Q",.278,.713,.323,.6875],["Q",.368,.662,.39,.614],["L",.39,.614],["Q",.41,.572,.41,.52],["L",.41,.52],["Q",.41,.471,.391,.428],["L",.391,.428],["Q",.376,.392,.34,.369],["L",.34,.369],["M",.175,.548],["Q",.169,.53,.169,.507],["L",.169,.507],["Q",.169,.484,.176,.461],["L",.176,.461],["Q",.18,.441,.1915,.429],["Q",.203,.417,.22,.417],["L",.22,.417],["Q",.237,.417,.249,.4295],["Q",.261,.442,.265,.462],["L",.265,.462],["Q",.271,.482,.271,.506],["L",.271,.506],["Q",.271,.532,.264,.55],["L",.264,.55],["Q",.259,.569,.2475,.5805],["Q",.236,.592,.22,.592],["L",.22,.592],["Q",.203,.592,.1915,.5805],["Q",.18,.569,.175,.548],["L",.175,.548],["M",.267,.167],["Q",.271,.193,.271,.211],["L",.271,.211],["Q",.271,.241,.265,.263],["L",.265,.263],["Q",.26,.285,.2485,.2975],["Q",.237,.31,.22,.31],["L",.22,.31],["Q",.202,.31,.19,.297],["Q",.178,.284,.174,.261],["L",.174,.261],["Q",.169,.238,.169,.213],["L",.169,.213],["Q",.169,.185,.173,.165],["L",.173,.165],["Q",.177,.141,.189,.127],["Q",.201,.113,.22,.113],["L",.22,.113],["Q",.239,.113,.2515,.1275],["Q",.264,.142,.267,.167],["L",.267,.167]]},A:{w:.482,c:[["M",.338,0],["Q",.326,0,.325,.011],["L",.325,.011],["L",.309,.107],["Q",.309,.112,.303,.112],["L",.303,.112],["L",.176,.112],["Q",.17,.112,.17,.107],["L",.17,.107],["L",.154,.011],["Q",.153,0,.141,0],["L",.141,0],["L",.024,0],["Q",.011,0,.014,.013],["L",.014,.013],["L",.161,.689],["Q",.163,.7,.174,.7],["L",.174,.7],["L",.309,.7],["Q",.32,.7,.322,.689],["L",.322,.689],["L",.468,.013],["L",.469,.009],["Q",.469,0,.458,0],["L",.458,0],["L",.338,0],["M",.19,.226],["Q",.19,.221,.194,.221],["L",.194,.221],["L",.284,.221],["Q",.289,.221,.288,.226],["L",.288,.226],["L",.241,.499],["Q",.24,.502,.238,.502],["Q",.236,.502,.235,.499],["L",.235,.499],["L",.19,.226]]},B:{w:.47,c:[["M",.446,.193],["Q",.446,.1,.39,.05],["Q",.334,0,.245,0],["L",.245,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.223,.7],["Q",.323,.7,.3795,.652],["Q",.436,.604,.436,.509],["L",.436,.509],["Q",.436,.41,.368,.365],["L",.368,.365],["Q",.364,.362,.367,.359],["L",.367,.359],["Q",.446,.303,.446,.193],["L",.446,.193],["M",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.417],["Q",.185,.412,.19,.412],["L",.19,.412],["L",.226,.412],["Q",.26,.412,.279,.4335],["Q",.298,.455,.298,.494],["L",.298,.494],["Q",.298,.535,.2795,.557],["Q",.261,.579,.226,.579],["L",.226,.579],["L",.19,.579],["M",.234,.122],["Q",.267,.122,.286,.146],["Q",.305,.17,.305,.214],["L",.305,.214],["Q",.305,.258,.286,.284],["Q",.267,.31,.235,.31],["L",.235,.31],["L",.19,.31],["Q",.185,.31,.185,.305],["L",.185,.305],["L",.185,.127],["Q",.185,.122,.19,.122],["L",.19,.122],["L",.234,.122]]},C:{w:.464,c:[["M",.233,-.008],["Q",.143,-.008,.0885,.0455],["Q",.034,.099,.034,.189],["L",.034,.189],["L",.034,.513],["Q",.034,.602,.0885,.655],["Q",.143,.708,.233,.708],["L",.233,.708],["Q",.324,.708,.3785,.655],["Q",.433,.602,.433,.513],["L",.433,.513],["L",.433,.502],["Q",.433,.497,.4295,.4935],["Q",.426,.49,.421,.49],["L",.421,.49],["L",.304,.485],["Q",.292,.485,.292,.496],["L",.292,.496],["L",.292,.522],["Q",.292,.551,.276,.569],["Q",.26,.587,.233,.587],["L",.233,.587],["Q",.207,.587,.191,.569],["Q",.175,.551,.175,.522],["L",.175,.522],["L",.175,.177],["Q",.175,.148,.191,.1305],["Q",.207,.113,.233,.113],["L",.233,.113],["Q",.26,.113,.276,.1305],["Q",.292,.148,.292,.177],["L",.292,.177],["L",.292,.204],["Q",.292,.209,.2955,.2125],["Q",.299,.216,.304,.216],["L",.304,.216],["L",.421,.211],["Q",.426,.211,.4295,.2075],["Q",.433,.204,.433,.199],["L",.433,.199],["L",.433,.189],["Q",.433,.099,.378,.0455],["Q",.323,-.008,.233,-.008],["L",.233,-.008]]},D:{w:.476,c:[["M",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.237,.7],["Q",.328,.7,.383,.647],["Q",.438,.594,.438,.506],["L",.438,.506],["L",.438,.194],["Q",.438,.106,.383,.053],["Q",.328,0,.237,0],["L",.237,0],["L",.056,0],["M",.185,.126],["Q",.185,.121,.19,.121],["L",.19,.121],["L",.235,.122],["Q",.262,.123,.279,.145],["Q",.296,.167,.297,.203],["L",.297,.203],["L",.297,.497],["Q",.297,.535,.28,.557],["Q",.263,.579,.234,.579],["L",.234,.579],["L",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.126]]},E:{w:.438,c:[["M",.411,.591],["Q",.411,.586,.4075,.5825],["Q",.404,.579,.399,.579],["L",.399,.579],["L",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.416],["Q",.185,.411,.19,.411],["L",.19,.411],["L",.31,.411],["Q",.315,.411,.3185,.4075],["Q",.322,.404,.322,.399],["L",.322,.399],["L",.322,.302],["Q",.322,.297,.3185,.2935],["Q",.315,.29,.31,.29],["L",.31,.29],["L",.19,.29],["Q",.185,.29,.185,.285],["L",.185,.285],["L",.185,.126],["Q",.185,.121,.19,.121],["L",.19,.121],["L",.399,.121],["Q",.404,.121,.4075,.1175],["Q",.411,.114,.411,.109],["L",.411,.109],["L",.411,.012],["Q",.411,.007,.4075,.0035],["Q",.404,0,.399,0],["L",.399,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.399,.7],["Q",.404,.7,.4075,.6965],["Q",.411,.693,.411,.688],["L",.411,.688],["L",.411,.591]]},F:{w:.421,c:[["M",.41,.591],["Q",.41,.586,.4065,.5825],["Q",.403,.579,.398,.579],["L",.398,.579],["L",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.416],["Q",.185,.411,.19,.411],["L",.19,.411],["L",.309,.411],["Q",.314,.411,.3175,.4075],["Q",.321,.404,.321,.399],["L",.321,.399],["L",.321,.302],["Q",.321,.297,.3175,.2935],["Q",.314,.29,.309,.29],["L",.309,.29],["L",.19,.29],["Q",.185,.29,.185,.285],["L",.185,.285],["L",.185,.012],["Q",.185,.007,.1815,.0035],["Q",.178,0,.173,0],["L",.173,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.398,.7],["Q",.403,.7,.4065,.6965],["Q",.41,.693,.41,.688],["L",.41,.688],["L",.41,.591]]},G:{w:.467,c:[["M",.233,-.008],["Q",.143,-.008,.0885,.0435],["Q",.034,.095,.034,.181],["L",.034,.181],["L",.034,.519],["Q",.034,.605,.0885,.6565],["Q",.143,.708,.233,.708],["L",.233,.708],["Q",.323,.708,.378,.656],["Q",.433,.604,.433,.518],["L",.433,.518],["L",.433,.48],["Q",.433,.475,.4295,.4715],["Q",.426,.468,.421,.468],["L",.421,.468],["L",.304,.468],["Q",.299,.468,.2955,.4715],["Q",.292,.475,.292,.48],["L",.292,.48],["L",.292,.52],["Q",.292,.55,.276,.5685],["Q",.26,.587,.233,.587],["L",.233,.587],["Q",.207,.587,.191,.5685],["Q",.175,.55,.175,.52],["L",.175,.52],["L",.175,.18],["Q",.175,.15,.191,.1315],["Q",.207,.113,.233,.113],["L",.233,.113],["Q",.26,.113,.276,.1315],["Q",.292,.15,.292,.18],["L",.292,.18],["L",.292,.26],["Q",.292,.265,.287,.265],["L",.287,.265],["L",.243,.265],["Q",.238,.265,.2345,.2685],["Q",.231,.272,.231,.277],["L",.231,.277],["L",.231,.366],["Q",.231,.371,.2345,.3745],["Q",.238,.378,.243,.378],["L",.243,.378],["L",.421,.378],["Q",.426,.378,.4295,.3745],["Q",.433,.371,.433,.366],["L",.433,.366],["L",.433,.181],["Q",.433,.095,.378,.0435],["Q",.323,-.008,.233,-.008],["L",.233,-.008]]},H:{w:.48,c:[["M",.295,.688],["Q",.295,.693,.2985,.6965],["Q",.302,.7,.307,.7],["L",.307,.7],["L",.424,.7],["Q",.429,.7,.4325,.6965],["Q",.436,.693,.436,.688],["L",.436,.688],["L",.436,.012],["Q",.436,.007,.4325,.0035],["Q",.429,0,.424,0],["L",.424,0],["L",.307,0],["Q",.302,0,.2985,.0035],["Q",.295,.007,.295,.012],["L",.295,.012],["L",.295,.285],["Q",.295,.29,.29,.29],["L",.29,.29],["L",.19,.29],["Q",.185,.29,.185,.285],["L",.185,.285],["L",.185,.012],["Q",.185,.007,.1815,.0035],["Q",.178,0,.173,0],["L",.173,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.173,.7],["Q",.178,.7,.1815,.6965],["Q",.185,.693,.185,.688],["L",.185,.688],["L",.185,.416],["Q",.185,.411,.19,.411],["L",.19,.411],["L",.29,.411],["Q",.295,.411,.295,.416],["L",.295,.416],["L",.295,.688]]},I:{w:.23,c:[["M",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.173,.7],["Q",.178,.7,.1815,.6965],["Q",.185,.693,.185,.688],["L",.185,.688],["L",.185,.012],["Q",.185,.007,.1815,.0035],["Q",.178,0,.173,0],["L",.173,0],["L",.056,0]]},J:{w:.452,c:[["M",.21,-.008],["Q",.122,-.008,.068,.0435],["Q",.014,.095,.014,.18],["L",.014,.18],["L",.014,.249],["Q",.014,.254,.0175,.2575],["Q",.021,.261,.026,.261],["L",.026,.261],["L",.143,.261],["Q",.148,.261,.1515,.2575],["Q",.155,.254,.155,.249],["L",.155,.249],["L",.155,.178],["Q",.155,.149,.17,.131],["Q",.185,.113,.21,.113],["L",.21,.113],["Q",.236,.113,.2515,.131],["Q",.267,.149,.267,.178],["L",.267,.178],["L",.267,.688],["Q",.267,.693,.2705,.6965],["Q",.274,.7,.279,.7],["L",.279,.7],["L",.396,.7],["Q",.401,.7,.4045,.6965],["Q",.408,.693,.408,.688],["L",.408,.688],["L",.408,.18],["Q",.408,.095,.3535,.0435],["Q",.299,-.008,.21,-.008],["L",.21,-.008]]},K:{w:.491,c:[["M",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.173,.7],["Q",.178,.7,.1815,.6965],["Q",.185,.693,.185,.688],["L",.185,.688],["L",.185,.436],["Q",.185,.432,.1875,.4315],["Q",.19,.431,.191,.435],["L",.191,.435],["L",.32,.691],["Q",.325,.7,.334,.7],["L",.334,.7],["L",.458,.7],["Q",.465,.7,.4675,.6965],["Q",.47,.693,.467,.686],["L",.467,.686],["L",.319,.398],["Q",.318,.394,.318,.392],["L",.318,.392],["L",.475,.014],["Q",.476,.012,.476,.008],["L",.476,.008],["Q",.476,0,.466,0],["L",.466,0],["L",.341,0],["Q",.33,0,.327,.009],["L",.327,.009],["L",.223,.271],["Q",.222,.274,.22,.2735],["Q",.218,.273,.216,.271],["L",.216,.271],["L",.187,.219],["Q",.185,.215,.185,.213],["L",.185,.213],["L",.185,.012],["Q",.185,.007,.1815,.0035],["Q",.178,0,.173,0],["L",.173,0],["L",.056,0]]},L:{w:.426,c:[["M",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.173,.7],["Q",.178,.7,.1815,.6965],["Q",.185,.693,.185,.688],["L",.185,.688],["L",.185,.126],["Q",.185,.121,.19,.121],["L",.19,.121],["L",.4,.121],["Q",.405,.121,.4085,.1175],["Q",.412,.114,.412,.109],["L",.412,.109],["L",.412,.012],["Q",.412,.007,.4085,.0035],["Q",.405,0,.4,0],["L",.4,0],["L",.056,0]]},M:{w:.548,c:[["M",.364,.692],["Q",.368,.7,.379,.7],["L",.379,.7],["L",.495,.7],["Q",.5,.7,.5035,.6965],["Q",.507,.693,.507,.688],["L",.507,.688],["L",.507,.012],["Q",.507,.007,.5035,.0035],["Q",.5,0,.495,0],["L",.495,0],["L",.378,0],["Q",.373,0,.3695,.0035],["Q",.366,.007,.366,.012],["L",.366,.012],["L",.366,.461],["Q",.366,.465,.364,.465],["Q",.362,.465,.36,.462],["L",.36,.462],["L",.282,.324],["Q",.277,.316,.274,.316],["L",.274,.316],["Q",.271,.316,.266,.324],["L",.266,.324],["L",.188,.462],["Q",.186,.465,.184,.465],["Q",.182,.465,.182,.461],["L",.182,.461],["L",.182,.012],["Q",.182,.007,.1785,.0035],["Q",.175,0,.17,0],["L",.17,0],["L",.053,0],["Q",.048,0,.0445,.0035],["Q",.041,.007,.041,.012],["L",.041,.012],["L",.041,.688],["Q",.041,.693,.0445,.6965],["Q",.048,.7,.053,.7],["L",.053,.7],["L",.168,.7],["Q",.178,.7,.183,.692],["L",.183,.692],["L",.272,.533],["Q",.275,.529,.278,.533],["L",.278,.533],["L",.364,.692]]},N:{w:.514,c:[["M",.33,.688],["Q",.33,.693,.3335,.6965],["Q",.337,.7,.342,.7],["L",.342,.7],["L",.458,.7],["Q",.463,.7,.4665,.6965],["Q",.47,.693,.47,.688],["L",.47,.688],["L",.47,.012],["Q",.47,.007,.4665,.0035],["Q",.463,0,.458,0],["L",.458,0],["L",.326,0],["Q",.316,0,.313,.01],["L",.313,.01],["L",.189,.397],["Q",.188,.4,.1855,.3995],["Q",.183,.399,.183,.396],["L",.183,.396],["L",.184,.012],["Q",.184,.007,.1805,.0035],["Q",.177,0,.172,0],["L",.172,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.187,.7],["Q",.197,.7,.2,.69],["L",.2,.69],["L",.325,.303],["Q",.326,.3,.3285,.3005],["Q",.331,.301,.331,.304],["L",.331,.304],["L",.33,.688]]},O:{w:.473,c:[["M",.236,-.008],["Q",.144,-.008,.089,.046],["Q",.034,.1,.034,.19],["L",.034,.19],["L",.034,.51],["Q",.034,.6,.089,.654],["Q",.144,.708,.236,.708],["L",.236,.708],["Q",.328,.708,.3835,.654],["Q",.439,.6,.439,.51],["L",.439,.51],["L",.439,.19],["Q",.439,.1,.3835,.046],["Q",.328,-.008,.236,-.008],["L",.236,-.008],["M",.236,.113],["Q",.264,.113,.281,.1325],["Q",.298,.152,.298,.184],["L",.298,.184],["L",.298,.516],["Q",.298,.548,.281,.5675],["Q",.264,.587,.236,.587],["L",.236,.587],["Q",.208,.587,.1915,.5675],["Q",.175,.548,.175,.516],["L",.175,.516],["L",.175,.184],["Q",.175,.152,.1915,.1325],["Q",.208,.113,.236,.113],["L",.236,.113]]},P:{w:.465,c:[["M",.257,.701],["Q",.312,.701,.355,.674],["Q",.398,.647,.4215,.5985],["Q",.445,.55,.445,.488],["L",.445,.488],["Q",.445,.395,.395,.339],["Q",.345,.283,.264,.283],["L",.264,.283],["L",.189,.283],["Q",.184,.283,.184,.278],["L",.184,.278],["L",.184,.012],["Q",.184,.007,.1805,.0035],["Q",.177,0,.172,0],["L",.172,0],["L",.055,0],["Q",.05,0,.0465,.0035],["Q",.043,.007,.043,.012],["L",.043,.012],["L",.043,.689],["Q",.043,.694,.0465,.6975],["Q",.05,.701,.055,.701],["L",.055,.701],["L",.257,.701],["M",.233,.393],["Q",.265,.393,.2845,.4175],["Q",.304,.442,.304,.485],["L",.304,.485],["Q",.304,.529,.2845,.554],["Q",.265,.579,.233,.579],["L",.233,.579],["L",.189,.579],["Q",.184,.579,.184,.574],["L",.184,.574],["L",.184,.398],["Q",.184,.393,.189,.393],["L",.189,.393],["L",.233,.393]]},Q:{w:.461,c:[["M",.23,.708],["Q",.319,.708,.373,.6515],["Q",.427,.595,.427,.503],["L",.427,.503],["L",.427,.197],["Q",.427,.127,.3945,.076],["Q",.362,.025,.305,.004],["L",.305,.004],["Q",.301,.003,.301,-.001],["L",.301,-.001],["L",.301,-.086],["Q",.301,-.091,.2975,-.0945],["Q",.294,-.098,.289,-.098],["L",.289,-.098],["L",.172,-.098],["Q",.167,-.098,.1635,-.0945],["Q",.16,-.091,.16,-.086],["L",.16,-.086],["L",.16,-.001],["Q",.16,.003,.156,.004],["L",.156,.004],["Q",.099,.025,.0665,.076],["Q",.034,.127,.034,.197],["L",.034,.197],["L",.034,.503],["Q",.034,.564,.0585,.6105],["Q",.083,.657,.1275,.6825],["Q",.172,.708,.23,.708],["L",.23,.708],["M",.175,.518],["L",.175,.182],["Q",.175,.151,.19,.132],["Q",.205,.113,.23,.113],["L",.23,.113],["Q",.255,.113,.2705,.132],["Q",.286,.151,.286,.182],["L",.286,.182],["L",.286,.518],["Q",.286,.549,.2705,.568],["Q",.255,.587,.23,.587],["L",.23,.587],["Q",.205,.587,.19,.568],["Q",.175,.549,.175,.518],["L",.175,.518]]},R:{w:.471,c:[["M",.32,0],["Q",.309,0,.306,.01],["L",.306,.01],["L",.229,.286],["Q",.227,.29,.224,.29],["L",.224,.29],["L",.19,.29],["Q",.185,.29,.185,.285],["L",.185,.285],["L",.185,.012],["Q",.185,.007,.1815,.0035],["Q",.178,0,.173,0],["L",.173,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.258,.7],["Q",.313,.7,.356,.6735],["Q",.399,.647,.4225,.599],["Q",.446,.551,.446,.489],["L",.446,.489],["Q",.446,.43,.4235,.385],["Q",.401,.34,.361,.315],["L",.361,.315],["Q",.359,.314,.358,.3125],["Q",.357,.311,.358,.309],["L",.358,.309],["L",.45,.014],["L",.451,.01],["Q",.451,0,.44,0],["L",.44,0],["L",.32,0],["M",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.403],["Q",.185,.398,.19,.398],["L",.19,.398],["L",.235,.398],["Q",.266,.398,.2855,.4225],["Q",.305,.447,.305,.488],["L",.305,.488],["Q",.305,.53,.2855,.5545],["Q",.266,.579,.235,.579],["L",.235,.579],["L",.19,.579]]},S:{w:.444,c:[["M",.224,-.008],["Q",.166,-.008,.122,.015],["Q",.078,.038,.054,.0795],["Q",.03,.121,.03,.175],["L",.03,.175],["L",.03,.204],["Q",.03,.209,.0335,.2125],["Q",.037,.216,.042,.216],["L",.042,.216],["L",.157,.216],["Q",.162,.216,.1655,.2125],["Q",.169,.209,.169,.204],["L",.169,.204],["L",.169,.182],["Q",.169,.151,.185,.132],["Q",.201,.113,.225,.113],["L",.225,.113],["Q",.249,.113,.265,.131],["Q",.281,.149,.281,.178],["L",.281,.178],["Q",.281,.208,.261,.2295],["Q",.241,.251,.183,.293],["L",.183,.293],["Q",.133,.329,.102,.357],["Q",.071,.385,.049,.426],["Q",.027,.467,.027,.521],["L",.027,.521],["Q",.027,.606,.08,.657],["Q",.133,.708,.22,.708],["L",.22,.708],["Q",.308,.708,.3615,.655],["Q",.415,.602,.415,.516],["L",.415,.516],["L",.415,.492],["Q",.415,.487,.4115,.4835],["Q",.408,.48,.403,.48],["L",.403,.48],["L",.288,.48],["Q",.283,.48,.2795,.4835],["Q",.276,.487,.276,.492],["L",.276,.492],["L",.276,.519],["Q",.276,.55,.2605,.5685],["Q",.245,.587,.22,.587],["L",.22,.587],["Q",.196,.587,.181,.5695],["Q",.166,.552,.166,.521],["L",.166,.521],["Q",.166,.491,.185,.468],["Q",.204,.445,.26,.404],["L",.26,.404],["Q",.322,.358,.3535,.3295],["Q",.385,.301,.4025,.2665],["Q",.42,.232,.42,.184],["L",.42,.184],["Q",.42,.096,.366,.044],["Q",.312,-.008,.224,-.008],["L",.224,-.008]]},T:{w:.468,c:[["M",.432,.7],["Q",.437,.7,.4405,.6965],["Q",.444,.693,.444,.688],["L",.444,.688],["L",.444,.591],["Q",.444,.586,.4405,.5825],["Q",.437,.579,.432,.579],["L",.432,.579],["L",.307,.579],["Q",.302,.579,.302,.574],["L",.302,.574],["L",.302,.012],["Q",.302,.007,.2985,.0035],["Q",.295,0,.29,0],["L",.29,0],["L",.173,0],["Q",.168,0,.1645,.0035],["Q",.161,.007,.161,.012],["L",.161,.012],["L",.161,.574],["Q",.161,.579,.156,.579],["L",.156,.579],["L",.036,.579],["Q",.031,.579,.0275,.5825],["Q",.024,.586,.024,.591],["L",.024,.591],["L",.024,.688],["Q",.024,.693,.0275,.6965],["Q",.031,.7,.036,.7],["L",.036,.7],["L",.432,.7]]},U:{w:.479,c:[["M",.24,-.008],["Q",.15,-.008,.0955,.0485],["Q",.041,.105,.041,.199],["L",.041,.199],["L",.041,.688],["Q",.041,.693,.0445,.6965],["Q",.048,.7,.053,.7],["L",.053,.7],["L",.17,.7],["Q",.175,.7,.1785,.6965],["Q",.182,.693,.182,.688],["L",.182,.688],["L",.182,.185],["Q",.182,.153,.198,.133],["Q",.214,.113,.24,.113],["L",.24,.113],["Q",.266,.113,.2815,.133],["Q",.297,.153,.297,.185],["L",.297,.185],["L",.297,.688],["Q",.297,.693,.3005,.6965],["Q",.304,.7,.309,.7],["L",.309,.7],["L",.426,.7],["Q",.431,.7,.4345,.6965],["Q",.438,.693,.438,.688],["L",.438,.688],["L",.438,.199],["Q",.438,.105,.3835,.0485],["Q",.329,-.008,.24,-.008],["L",.24,-.008]]},V:{w:.488,c:[["M",.179,0],["Q",.168,0,.166,.011],["L",.166,.011],["L",.023,.687],["L",.022,.691],["Q",.022,.7,.033,.7],["L",.033,.7],["L",.162,.7],["Q",.174,.7,.175,.689],["L",.175,.689],["L",.244,.249],["Q",.245,.245,.247,.245],["Q",.249,.245,.25,.249],["L",.25,.249],["L",.317,.689],["Q",.318,.7,.33,.7],["L",.33,.7],["L",.455,.7],["Q",.468,.7,.465,.687],["L",.465,.687],["L",.321,.011],["Q",.319,0,.308,0],["L",.308,0],["L",.179,0]]},W:{w:.689,c:[["M",.169,0],["Q",.158,0,.156,.011],["L",.156,.011],["L",.021,.687],["L",.02,.691],["Q",.02,.7,.031,.7],["L",.031,.7],["L",.153,.7],["Q",.165,.7,.166,.689],["L",.166,.689],["L",.223,.329],["Q",.224,.325,.226,.325],["Q",.228,.325,.229,.329],["L",.229,.329],["L",.283,.689],["Q",.284,.7,.296,.7],["L",.296,.7],["L",.397,.7],["Q",.409,.7,.41,.689],["L",.41,.689],["L",.469,.329],["Q",.47,.325,.472,.325],["Q",.474,.325,.475,.329],["L",.475,.329],["L",.526,.689],["Q",.527,.7,.539,.7],["L",.539,.7],["L",.657,.7],["Q",.67,.7,.668,.687],["L",.668,.687],["L",.541,.011],["Q",.54,0,.528,0],["L",.528,0],["L",.42,0],["Q",.408,0,.407,.011],["L",.407,.011],["L",.348,.381],["Q",.347,.385,.345,.385],["Q",.343,.385,.342,.381],["L",.342,.381],["L",.289,.011],["Q",.288,0,.276,0],["L",.276,0],["L",.169,0]]},X:{w:.475,c:[["M",.035,0],["Q",.028,0,.026,.004],["Q",.024,.008,.026,.014],["L",.026,.014],["L",.162,.347],["Q",.163,.35,.162,.353],["L",.162,.353],["L",.026,.686],["Q",.025,.688,.025,.692],["L",.025,.692],["Q",.025,.7,.035,.7],["L",.035,.7],["L",.155,.7],["Q",.165,.7,.168,.69],["L",.168,.69],["L",.235,.498],["Q",.236,.495,.238,.495],["Q",.24,.495,.241,.498],["L",.241,.498],["L",.308,.69],["Q",.311,.7,.321,.7],["L",.321,.7],["L",.44,.7],["Q",.447,.7,.449,.696],["Q",.451,.692,.449,.686],["L",.449,.686],["L",.313,.353],["Q",.312,.35,.313,.347],["L",.313,.347],["L",.449,.014],["Q",.45,.012,.45,.008],["L",.45,.008],["Q",.45,0,.44,0],["L",.44,0],["L",.321,0],["Q",.311,0,.308,.01],["L",.308,.01],["L",.241,.201],["Q",.24,.204,.238,.204],["Q",.236,.204,.235,.201],["L",.235,.201],["L",.167,.01],["Q",.164,0,.154,0],["L",.154,0],["L",.035,0]]},Y:{w:.474,c:[["M",.178,.001],["Q",.173,.001,.1695,.0045],["Q",.166,.008,.166,.013],["L",.166,.013],["L",.166,.273],["L",.165,.279],["L",.025,.686],["Q",.024,.688,.024,.691],["L",.024,.691],["Q",.024,.7,.035,.7],["L",.035,.7],["L",.158,.7],["Q",.169,.7,.172,.69],["L",.172,.69],["L",.234,.451],["Q",.235,.448,.237,.448],["Q",.239,.448,.24,.451],["L",.24,.451],["L",.302,.69],["Q",.305,.7,.316,.7],["L",.316,.7],["L",.439,.7],["Q",.445,.7,.448,.6965],["Q",.451,.693,.449,.686],["L",.449,.686],["L",.308,.279],["L",.307,.273],["L",.307,.013],["Q",.307,.008,.3035,.0045],["Q",.3,.001,.295,.001],["L",.295,.001],["L",.178,.001]]},Z:{w:.412,c:[["M",.032,0],["Q",.027,0,.0235,.0035],["Q",.02,.007,.02,.012],["L",.02,.012],["L",.02,.113],["Q",.02,.121,.023,.128],["L",.023,.128],["L",.237,.573],["Q",.238,.576,.237,.5775],["Q",.236,.579,.233,.579],["L",.233,.579],["L",.032,.579],["Q",.027,.579,.0235,.5825],["Q",.02,.586,.02,.591],["L",.02,.591],["L",.02,.688],["Q",.02,.693,.0235,.6965],["Q",.027,.7,.032,.7],["L",.032,.7],["L",.376,.7],["Q",.381,.7,.3845,.6965],["Q",.388,.693,.388,.688],["L",.388,.688],["L",.388,.587],["Q",.388,.58,.385,.572],["L",.385,.572],["L",.171,.127],["Q",.17,.124,.171,.1225],["Q",.172,.121,.175,.121],["L",.175,.121],["L",.376,.121],["Q",.381,.121,.3845,.1175],["Q",.388,.114,.388,.109],["L",.388,.109],["L",.388,.012],["Q",.388,.007,.3845,.0035],["Q",.381,0,.376,0],["L",.376,0],["L",.032,0]]},\u00C9:{w:.438,c:[["M",.411,.591],["Q",.411,.586,.4075,.5825],["Q",.404,.579,.399,.579],["L",.399,.579],["L",.19,.579],["Q",.185,.579,.185,.574],["L",.185,.574],["L",.185,.416],["Q",.185,.411,.19,.411],["L",.19,.411],["L",.31,.411],["Q",.315,.411,.3185,.4075],["Q",.322,.404,.322,.399],["L",.322,.399],["L",.322,.302],["Q",.322,.297,.3185,.2935],["Q",.315,.29,.31,.29],["L",.31,.29],["L",.19,.29],["Q",.185,.29,.185,.285],["L",.185,.285],["L",.185,.126],["Q",.185,.121,.19,.121],["L",.19,.121],["L",.399,.121],["Q",.404,.121,.4075,.1175],["Q",.411,.114,.411,.109],["L",.411,.109],["L",.411,.012],["Q",.411,.007,.4075,.0035],["Q",.404,0,.399,0],["L",.399,0],["L",.056,0],["Q",.051,0,.0475,.0035],["Q",.044,.007,.044,.012],["L",.044,.012],["L",.044,.688],["Q",.044,.693,.0475,.6965],["Q",.051,.7,.056,.7],["L",.056,.7],["L",.399,.7],["Q",.404,.7,.4075,.6965],["Q",.411,.693,.411,.688],["L",.411,.688],["L",.411,.591],["M",.174,.762],["Q",.167,.762,.164,.766],["Q",.161,.77,.165,.776],["L",.165,.776],["L",.224,.878],["Q",.228,.886,.239,.886],["L",.239,.886],["L",.332,.886],["Q",.342,.886,.342,.879],["L",.342,.879],["Q",.342,.876,.339,.871],["L",.339,.871],["L",.262,.769],["Q",.256,.762,.248,.762],["L",.248,.762],["L",.174,.762]]},".":{w:.223,c:[["M",.112,-.004],["Q",.078,-.004,.0555,.0185],["Q",.033,.041,.033,.075],["L",.033,.075],["Q",.033,.11,.055,.132],["Q",.077,.154,.112,.154],["L",.112,.154],["Q",.147,.154,.169,.132],["Q",.191,.11,.191,.075],["L",.191,.075],["Q",.191,.041,.1685,.0185],["Q",.146,-.004,.112,-.004],["L",.112,-.004]]},",":{w:.211,c:[["M",.042,-.098],["Q",.036,-.098,.0325,-.0945],["Q",.029,-.091,.03,-.085],["L",.03,-.085],["L",.052,.147],["Q",.054,.158,.064,.158],["L",.064,.158],["L",.166,.158],["Q",.18,.158,.177,.145],["L",.177,.145],["L",.124,-.087],["Q",.121,-.098,.111,-.098],["L",.111,-.098],["L",.042,-.098]]},"!":{w:.279,c:[["M",.095,.24],["Q",.09,.24,.0865,.2435],["Q",.083,.247,.083,.252],["L",.083,.252],["L",.068,.688],["Q",.068,.693,.0715,.6965],["Q",.075,.7,.08,.7],["L",.08,.7],["L",.197,.7],["Q",.202,.7,.2055,.6965],["Q",.209,.693,.209,.688],["L",.209,.688],["L",.195,.252],["Q",.195,.247,.1915,.2435],["Q",.188,.24,.183,.24],["L",.183,.24],["L",.095,.24],["M",.14,.001],["Q",.106,.001,.0835,.0235],["Q",.061,.046,.061,.08],["L",.061,.08],["Q",.061,.115,.083,.137],["Q",.105,.159,.14,.159],["L",.14,.159],["Q",.175,.159,.1965,.137],["Q",.218,.115,.218,.08],["L",.218,.08],["Q",.218,.046,.196,.0235],["Q",.174,.001,.14,.001],["L",.14,.001]]}," ":{w:.22,c:[]},a:{w:.446,c:[["M",.224,.522],["Q",.309,.522,.362,.476],["Q",.415,.43,.415,.355],["L",.415,.355],["L",.415,.012],["Q",.415,.007,.4115,.0035],["Q",.408,0,.403,0],["L",.403,0],["L",.286,0],["Q",.281,0,.2775,.0035],["Q",.274,.007,.274,.012],["L",.274,.012],["L",.274,.034],["Q",.274,.037,.272,.038],["Q",.27,.039,.268,.036],["L",.268,.036],["Q",.235,-.006,.166,-.008],["L",.166,-.008],["Q",.108,-.008,.0655,.024],["Q",.023,.056,.023,.146],["L",.023,.146],["Q",.023,.239,.0745,.274],["Q",.126,.309,.223,.309],["L",.223,.309],["L",.269,.309],["Q",.274,.309,.274,.314],["L",.274,.314],["L",.274,.339],["Q",.274,.366,.2595,.3835],["Q",.245,.401,.223,.401],["L",.223,.401],["Q",.206,.401,.1945,.3905],["Q",.183,.38,.18,.361],["L",.18,.361],["Q",.179,.349,.167,.349],["L",.167,.349],["L",.047,.35],["Q",.035,.35,.035,.362],["L",.035,.362],["Q",.04,.435,.092,.4785],["Q",.144,.522,.224,.522],["L",.224,.522],["M",.214,.101],["Q",.237,.101,.2555,.1165],["Q",.274,.132,.274,.158],["L",.274,.158],["L",.274,.205],["Q",.274,.21,.269,.21],["L",.269,.21],["L",.228,.21],["Q",.201,.21,.1845,.1945],["Q",.168,.179,.168,.152],["L",.168,.152],["Q",.168,.127,.1805,.114],["Q",.193,.101,.214,.101],["L",.214,.101]]},b:{w:.445,c:[["M",.275,.522],["Q",.343,.522,.3785,.4785],["Q",.414,.435,.414,.354],["L",.414,.354],["L",.414,.16],["Q",.414,.081,.379,.0365],["Q",.344,-.008,.275,-.008],["L",.275,-.008],["Q",.219,-.008,.185,.03],["L",.185,.03],["Q",.183,.032,.181,.0315],["Q",.179,.031,.179,.028],["L",.179,.028],["L",.179,.012],["Q",.179,.007,.1755,.0035],["Q",.172,0,.167,0],["L",.167,0],["L",.05,0],["Q",.045,0,.0415,.0035],["Q",.038,.007,.038,.012],["L",.038,.012],["L",.038,.688],["Q",.038,.693,.0415,.6965],["Q",.045,.7,.05,.7],["L",.05,.7],["L",.167,.7],["Q",.172,.7,.1755,.6965],["Q",.179,.693,.179,.688],["L",.179,.688],["L",.179,.485],["Q",.179,.483,.181,.483],["L",.181,.483],["Q",.185,.483,.189,.488],["L",.189,.488],["Q",.223,.522,.275,.522],["L",.275,.522],["M",.273,.344],["Q",.273,.369,.26,.385],["Q",.247,.401,.226,.401],["L",.226,.401],["Q",.208,.401,.195,.389],["Q",.182,.377,.179,.357],["L",.179,.357],["L",.179,.157],["Q",.182,.137,.195,.125],["Q",.208,.113,.226,.113],["L",.226,.113],["Q",.247,.113,.26,.129],["Q",.273,.145,.273,.17],["L",.273,.17],["L",.273,.344]]},c:{w:.434,c:[["M",.22,-.008],["Q",.132,-.008,.0815,.037],["Q",.031,.082,.031,.16],["L",.031,.16],["L",.031,.354],["Q",.031,.43,.0815,.476],["Q",.132,.522,.22,.522],["L",.22,.522],["Q",.308,.522,.3585,.477],["Q",.409,.432,.409,.36],["L",.409,.36],["L",.409,.342],["Q",.409,.337,.4055,.3335],["Q",.402,.33,.397,.33],["L",.397,.33],["L",.28,.325],["Q",.268,.325,.268,.337],["L",.268,.337],["L",.268,.349],["Q",.268,.371,.2545,.386],["Q",.241,.401,.22,.401],["L",.22,.401],["Q",.198,.401,.185,.385],["Q",.172,.369,.172,.343],["L",.172,.343],["L",.172,.171],["Q",.172,.145,.185,.129],["Q",.198,.113,.22,.113],["L",.22,.113],["Q",.241,.113,.2545,.1285],["Q",.268,.144,.268,.165],["L",.268,.165],["L",.268,.178],["Q",.268,.183,.2715,.1865],["Q",.275,.19,.28,.19],["L",.28,.19],["L",.397,.189],["Q",.402,.189,.4055,.1855],["Q",.409,.182,.409,.177],["L",.409,.177],["L",.409,.154],["Q",.409,.08,.3585,.036],["Q",.308,-.008,.22,-.008],["L",.22,-.008]]},d:{w:.445,c:[["M",.266,.688],["Q",.266,.693,.2695,.6965],["Q",.273,.7,.278,.7],["L",.278,.7],["L",.395,.7],["Q",.4,.7,.4035,.6965],["Q",.407,.693,.407,.688],["L",.407,.688],["L",.407,.012],["Q",.407,.007,.4035,.0035],["Q",.4,0,.395,0],["L",.395,0],["L",.278,0],["Q",.273,0,.2695,.0035],["Q",.266,.007,.266,.012],["L",.266,.012],["L",.266,.028],["Q",.266,.031,.264,.0315],["Q",.262,.032,.26,.03],["L",.26,.03],["Q",.226,-.008,.17,-.008],["L",.17,-.008],["Q",.101,-.008,.066,.0365],["Q",.031,.081,.031,.16],["L",.031,.16],["L",.031,.354],["Q",.031,.435,.0665,.4785],["Q",.102,.522,.17,.522],["L",.17,.522],["Q",.192,.522,.216,.5135],["Q",.24,.505,.26,.483],["L",.26,.483],["Q",.262,.481,.264,.4815],["Q",.266,.482,.266,.485],["L",.266,.485],["L",.266,.688],["M",.219,.113],["Q",.237,.113,.25,.125],["Q",.263,.137,.266,.157],["L",.266,.157],["L",.266,.357],["Q",.263,.377,.25,.389],["Q",.237,.401,.219,.401],["L",.219,.401],["Q",.198,.401,.185,.385],["Q",.172,.369,.172,.344],["L",.172,.344],["L",.172,.17],["Q",.172,.145,.185,.129],["Q",.198,.113,.219,.113],["L",.219,.113]]},e:{w:.436,c:[["M",.409,.225],["Q",.409,.22,.4055,.2165],["Q",.402,.213,.397,.213],["L",.397,.213],["L",.177,.213],["Q",.172,.213,.172,.208],["L",.172,.208],["L",.172,.171],["Q",.172,.146,.1855,.1295],["Q",.199,.113,.22,.113],["L",.22,.113],["Q",.239,.113,.251,.1255],["Q",.263,.138,.267,.157],["L",.267,.157],["Q",.27,.167,.28,.167],["L",.28,.167],["L",.395,.161],["Q",.4,.161,.4035,.1575],["Q",.407,.154,.406,.148],["L",.406,.148],["Q",.399,.071,.3525,.0315],["Q",.306,-.008,.22,-.008],["L",.22,-.008],["Q",.131,-.008,.081,.0365],["Q",.031,.081,.031,.16],["L",.031,.16],["L",.031,.354],["Q",.031,.43,.0815,.476],["Q",.132,.522,.22,.522],["L",.22,.522],["Q",.308,.522,.3585,.476],["Q",.409,.43,.409,.354],["L",.409,.354],["L",.409,.225],["M",.22,.401],["Q",.199,.401,.1855,.385],["Q",.172,.369,.172,.344],["L",.172,.344],["L",.172,.305],["Q",.172,.3,.177,.3],["L",.177,.3],["L",.263,.3],["Q",.268,.3,.268,.305],["L",.268,.305],["L",.268,.344],["Q",.268,.369,.2545,.385],["Q",.241,.401,.22,.401],["L",.22,.401]]},f:{w:.298,c:[["M",.265,.514],["Q",.27,.514,.2735,.5105],["Q",.277,.507,.277,.502],["L",.277,.502],["L",.277,.427],["Q",.277,.422,.2735,.4185],["Q",.27,.415,.265,.415],["L",.265,.415],["L",.21,.415],["Q",.205,.415,.205,.41],["L",.205,.41],["L",.205,.012],["Q",.205,.007,.2015,.0035],["Q",.198,0,.193,0],["L",.193,0],["L",.077,0],["Q",.072,0,.0685,.0035],["Q",.065,.007,.065,.012],["L",.065,.012],["L",.065,.41],["Q",.065,.415,.06,.415],["L",.06,.415],["L",.03,.415],["Q",.025,.415,.0215,.4185],["Q",.018,.422,.018,.427],["L",.018,.427],["L",.018,.502],["Q",.018,.507,.0215,.5105],["Q",.025,.514,.03,.514],["L",.03,.514],["L",.06,.514],["Q",.065,.514,.065,.519],["L",.065,.519],["L",.065,.546],["Q",.065,.636,.1105,.6705],["Q",.156,.705,.255,.703],["L",.255,.703],["L",.259,.703],["Q",.264,.703,.2675,.6995],["Q",.271,.696,.271,.691],["L",.271,.691],["L",.27,.611],["Q",.27,.606,.2665,.6025],["Q",.263,.599,.258,.599],["L",.258,.599],["L",.256,.599],["Q",.205,.598,.205,.537],["L",.205,.537],["L",.205,.519],["Q",.205,.514,.21,.514],["L",.21,.514],["L",.265,.514]]},g:{w:.441,c:[["M",.267,.502],["Q",.267,.507,.2705,.5105],["Q",.274,.514,.279,.514],["L",.279,.514],["L",.396,.514],["Q",.401,.514,.4045,.5105],["Q",.408,.507,.408,.502],["L",.408,.502],["L",.408,.024],["Q",.408,-.087,.3555,-.147],["Q",.303,-.207,.167,-.207],["L",.167,-.207],["Q",.14,-.207,.125,-.206],["L",.125,-.206],["Q",.113,-.205,.113,-.193],["L",.113,-.193],["L",.113,-.095],["Q",.113,-.082,.126,-.084],["L",.126,-.084],["Q",.185,-.086,.2155,-.0725],["Q",.246,-.059,.2565,-.032],["Q",.267,-.005,.267,.039],["L",.267,.039],["Q",.267,.042,.265,.042],["Q",.263,.042,.261,.039],["L",.261,.039],["Q",.243,.015,.2175,.0055],["Q",.192,-.004,.168,-.004],["L",.168,-.004],["Q",.099,-.004,.065,.0405],["Q",.031,.085,.031,.164],["L",.031,.164],["L",.031,.354],["Q",.031,.435,.0655,.4785],["Q",.1,.522,.168,.522],["L",.168,.522],["Q",.229,.522,.261,.477],["L",.261,.477],["Q",.263,.474,.265,.475],["Q",.267,.476,.267,.479],["L",.267,.479],["L",.267,.502],["M",.219,.118],["Q",.24,.118,.2535,.134],["Q",.267,.15,.267,.175],["L",.267,.175],["L",.267,.344],["Q",.267,.369,.2535,.385],["Q",.24,.401,.219,.401],["L",.219,.401],["Q",.198,.401,.185,.385],["Q",.172,.369,.172,.344],["L",.172,.344],["L",.172,.175],["Q",.172,.15,.185,.134],["Q",.198,.118,.219,.118],["L",.219,.118]]},h:{w:.447,c:[["M",.277,.522],["Q",.345,.522,.379,.477],["Q",.413,.432,.413,.351],["L",.413,.351],["L",.413,.012],["Q",.413,.007,.4095,.0035],["Q",.406,0,.401,0],["L",.401,0],["L",.284,0],["Q",.279,0,.2755,.0035],["Q",.272,.007,.272,.012],["L",.272,.012],["L",.272,.34],["Q",.272,.369,.2605,.385],["Q",.249,.401,.227,.401],["L",.227,.401],["Q",.204,.401,.1915,.3845],["Q",.179,.368,.179,.338],["L",.179,.338],["L",.179,.012],["Q",.179,.007,.1755,.0035],["Q",.172,0,.167,0],["L",.167,0],["L",.05,0],["Q",.045,0,.0415,.0035],["Q",.038,.007,.038,.012],["L",.038,.012],["L",.038,.688],["Q",.038,.693,.0415,.6965],["Q",.045,.7,.05,.7],["L",.05,.7],["L",.167,.7],["Q",.172,.7,.1755,.6965],["Q",.179,.693,.179,.688],["L",.179,.688],["L",.179,.483],["Q",.179,.48,.1815,.48],["Q",.184,.48,.188,.484],["L",.188,.484],["Q",.22,.522,.277,.522],["L",.277,.522]]},i:{w:.219,c:[["M",.109,.572],["Q",.075,.572,.0525,.5945],["Q",.03,.617,.03,.651],["L",.03,.651],["Q",.03,.686,.052,.708],["Q",.074,.73,.109,.73],["L",.109,.73],["Q",.144,.73,.1655,.708],["Q",.187,.686,.187,.651],["L",.187,.651],["Q",.187,.617,.165,.5945],["Q",.143,.572,.109,.572],["L",.109,.572],["M",.052,0],["Q",.047,0,.0435,.0035],["Q",.04,.007,.04,.012],["L",.04,.012],["L",.04,.502],["Q",.04,.507,.0435,.5105],["Q",.047,.514,.052,.514],["L",.052,.514],["L",.169,.514],["Q",.174,.514,.1775,.5105],["Q",.181,.507,.181,.502],["L",.181,.502],["L",.181,.012],["Q",.181,.007,.1775,.0035],["Q",.174,0,.169,0],["L",.169,0],["L",.052,0]]},j:{w:.217,c:[["M",.108,.572],["Q",.074,.572,.0515,.5945],["Q",.029,.617,.029,.651],["L",.029,.651],["Q",.029,.686,.051,.708],["Q",.073,.73,.108,.73],["L",.108,.73],["Q",.143,.73,.165,.708],["Q",.187,.686,.187,.651],["L",.187,.651],["Q",.187,.617,.1645,.5945],["Q",.142,.572,.108,.572],["L",.108,.572],["M",-.044,-.204],["Q",-.056,-.204,-.056,-.192],["L",-.056,-.192],["L",-.056,-.095],["Q",-.056,-.083,-.043,-.084],["L",-.043,-.084],["Q",.002,-.085,.02,-.0635],["Q",.038,-.042,.038,0],["L",.038,0],["L",.038,.502],["Q",.038,.507,.0415,.5105],["Q",.045,.514,.05,.514],["L",.05,.514],["L",.167,.514],["Q",.172,.514,.1755,.5105],["Q",.179,.507,.179,.502],["L",.179,.502],["L",.179,0],["Q",.179,-.075,.1655,-.117],["Q",.152,-.159,.104,-.182],["Q",.056,-.205,-.044,-.204],["L",-.044,-.204]]},k:{w:.449,c:[["M",.05,0],["Q",.045,0,.0415,.0035],["Q",.038,.007,.038,.012],["L",.038,.012],["L",.038,.688],["Q",.038,.693,.0415,.6965],["Q",.045,.7,.05,.7],["L",.05,.7],["L",.167,.7],["Q",.172,.7,.1755,.6965],["Q",.179,.693,.179,.688],["L",.179,.688],["L",.179,.357],["Q",.179,.353,.181,.3525],["Q",.183,.352,.185,.355],["L",.185,.355],["L",.272,.506],["Q",.276,.514,.287,.514],["L",.287,.514],["L",.407,.514],["Q",.414,.514,.4165,.51],["Q",.419,.506,.415,.5],["L",.415,.5],["L",.307,.332],["Q",.305,.328,.306,.325],["L",.306,.325],["L",.428,.014],["Q",.429,.012,.429,.009],["L",.429,.009],["Q",.429,0,.418,0],["L",.418,0],["L",.297,0],["Q",.287,0,.284,.01],["L",.284,.01],["L",.22,.208],["Q",.219,.211,.217,.2115],["Q",.215,.212,.214,.209],["L",.214,.209],["L",.181,.157],["Q",.179,.153,.179,.151],["L",.179,.151],["L",.179,.012],["Q",.179,.007,.1755,.0035],["Q",.172,0,.167,0],["L",.167,0],["L",.05,0]]},l:{w:.209,c:[["M",.046,0],["Q",.041,0,.0375,.0035],["Q",.034,.007,.034,.012],["L",.034,.012],["L",.034,.688],["Q",.034,.693,.0375,.6965],["Q",.041,.7,.046,.7],["L",.046,.7],["L",.163,.7],["Q",.168,.7,.1715,.6965],["Q",.175,.693,.175,.688],["L",.175,.688],["L",.175,.012],["Q",.175,.007,.1715,.0035],["Q",.168,0,.163,0],["L",.163,0],["L",.046,0]]},m:{w:.675,c:[["M",.505,.522],["Q",.573,.522,.607,.476],["Q",.641,.43,.641,.347],["L",.641,.347],["L",.641,.012],["Q",.641,.007,.6375,.0035],["Q",.634,0,.629,0],["L",.629,0],["L",.512,0],["Q",.507,0,.5035,.0035],["Q",.5,.007,.5,.012],["L",.5,.012],["L",.5,.338],["Q",.5,.368,.488,.3845],["Q",.476,.401,.456,.401],["L",.456,.401],["Q",.434,.401,.4215,.3845],["Q",.409,.368,.409,.338],["L",.409,.338],["L",.409,.012],["Q",.409,.007,.4055,.0035],["Q",.402,0,.397,0],["L",.397,0],["L",.281,0],["Q",.276,0,.2725,.0035],["Q",.269,.007,.269,.012],["L",.269,.012],["L",.269,.338],["Q",.269,.368,.257,.3845],["Q",.245,.401,.225,.401],["L",.225,.401],["Q",.203,.401,.1905,.3845],["Q",.178,.368,.178,.338],["L",.178,.338],["L",.178,.012],["Q",.178,.007,.1745,.0035],["Q",.171,0,.166,0],["L",.166,0],["L",.049,0],["Q",.044,0,.0405,.0035],["Q",.037,.007,.037,.012],["L",.037,.012],["L",.037,.502],["Q",.037,.507,.0405,.5105],["Q",.044,.514,.049,.514],["L",.049,.514],["L",.166,.514],["Q",.171,.514,.1745,.5105],["Q",.178,.507,.178,.502],["L",.178,.502],["L",.178,.489],["Q",.178,.486,.18,.485],["Q",.182,.484,.184,.486],["L",.184,.486],["Q",.204,.506,.228,.514],["Q",.252,.522,.274,.522],["L",.274,.522],["Q",.352,.522,.386,.46],["L",.386,.46],["L",.388,.459],["Q",.391,.459,.395,.465],["L",.395,.465],["Q",.416,.497,.4455,.5095],["Q",.475,.522,.505,.522],["L",.505,.522]]},n:{w:.447,c:[["M",.277,.522],["Q",.345,.522,.379,.477],["Q",.413,.432,.413,.351],["L",.413,.351],["L",.413,.012],["Q",.413,.007,.4095,.0035],["Q",.406,0,.401,0],["L",.401,0],["L",.284,0],["Q",.279,0,.2755,.0035],["Q",.272,.007,.272,.012],["L",.272,.012],["L",.272,.34],["Q",.272,.369,.2605,.385],["Q",.249,.401,.227,.401],["L",.227,.401],["Q",.204,.401,.1915,.3845],["Q",.179,.368,.179,.338],["L",.179,.338],["L",.179,.012],["Q",.179,.007,.1755,.0035],["Q",.172,0,.167,0],["L",.167,0],["L",.05,0],["Q",.045,0,.0415,.0035],["Q",.038,.007,.038,.012],["L",.038,.012],["L",.038,.502],["Q",.038,.507,.0415,.5105],["Q",.045,.514,.05,.514],["L",.05,.514],["L",.167,.514],["Q",.172,.514,.1755,.5105],["Q",.179,.507,.179,.502],["L",.179,.502],["L",.179,.483],["Q",.179,.48,.1815,.48],["Q",.184,.48,.188,.484],["L",.188,.484],["Q",.22,.522,.277,.522],["L",.277,.522]]},o:{w:.442,c:[["M",.221,-.008],["Q",.132,-.008,.0815,.037],["Q",.031,.082,.031,.16],["L",.031,.16],["L",.031,.354],["Q",.031,.43,.082,.476],["Q",.133,.522,.221,.522],["L",.221,.522],["Q",.31,.522,.361,.476],["Q",.412,.43,.412,.354],["L",.412,.354],["L",.412,.16],["Q",.412,.082,.3615,.037],["Q",.311,-.008,.221,-.008],["L",.221,-.008],["M",.221,.114],["Q",.243,.114,.257,.13],["Q",.271,.146,.271,.171],["L",.271,.171],["L",.271,.344],["Q",.271,.369,.257,.385],["Q",.243,.401,.221,.401],["L",.221,.401],["Q",.199,.401,.1855,.385],["Q",.172,.369,.172,.344],["L",.172,.344],["L",.172,.171],["Q",.172,.146,.1855,.13],["Q",.199,.114,.221,.114],["L",.221,.114]]},p:{w:.448,c:[["M",.278,.522],["Q",.347,.522,.3825,.4775],["Q",.418,.433,.418,.355],["L",.418,.355],["L",.418,.16],["Q",.418,.079,.382,.0355],["Q",.346,-.008,.278,-.008],["L",.278,-.008],["Q",.256,-.008,.232,5e-4],["Q",.208,.009,.188,.031],["L",.188,.031],["Q",.186,.034,.184,.033],["Q",.182,.032,.182,.029],["L",.182,.029],["L",.182,-.174],["Q",.182,-.179,.1785,-.1825],["Q",.175,-.186,.17,-.186],["L",.17,-.186],["L",.053,-.186],["Q",.048,-.186,.0445,-.1825],["Q",.041,-.179,.041,-.174],["L",.041,-.174],["L",.041,.502],["Q",.041,.507,.0445,.5105],["Q",.048,.514,.053,.514],["L",.053,.514],["L",.17,.514],["Q",.175,.514,.1785,.5105],["Q",.182,.507,.182,.502],["L",.182,.502],["L",.182,.486],["Q",.182,.484,.184,.484],["L",.184,.484],["Q",.188,.484,.192,.489],["L",.192,.489],["Q",.226,.522,.278,.522],["L",.278,.522],["M",.277,.344],["Q",.277,.37,.264,.386],["Q",.251,.402,.229,.402],["L",.229,.402],["Q",.208,.402,.195,.386],["Q",.182,.37,.182,.344],["L",.182,.344],["L",.182,.171],["Q",.182,.145,.195,.129],["Q",.208,.113,.229,.113],["L",.229,.113],["Q",.251,.113,.264,.129],["Q",.277,.145,.277,.171],["L",.277,.171],["L",.277,.344]]},q:{w:.448,c:[["M",.266,.502],["Q",.266,.507,.2695,.5105],["Q",.273,.514,.278,.514],["L",.278,.514],["L",.395,.514],["Q",.4,.514,.4035,.5105],["Q",.407,.507,.407,.502],["L",.407,.502],["L",.407,-.174],["Q",.407,-.179,.4035,-.1825],["Q",.4,-.186,.395,-.186],["L",.395,-.186],["L",.278,-.186],["Q",.273,-.186,.2695,-.1825],["Q",.266,-.179,.266,-.174],["L",.266,-.174],["L",.266,.029],["Q",.266,.032,.264,.0325],["Q",.262,.033,.26,.031],["L",.26,.031],["Q",.24,.009,.216,5e-4],["Q",.192,-.008,.17,-.008],["L",.17,-.008],["Q",.102,-.008,.0665,.0355],["Q",.031,.079,.031,.16],["L",.031,.16],["L",.031,.355],["Q",.031,.433,.066,.4775],["Q",.101,.522,.17,.522],["L",.17,.522],["Q",.225,.522,.26,.485],["L",.26,.485],["Q",.262,.483,.264,.4835],["Q",.266,.484,.266,.487],["L",.266,.487],["L",.266,.502],["M",.219,.113],["Q",.237,.113,.25,.1255],["Q",.263,.138,.266,.158],["L",.266,.158],["L",.266,.357],["Q",.263,.377,.25,.3895],["Q",.237,.402,.219,.402],["L",.219,.402],["Q",.198,.402,.185,.386],["Q",.172,.37,.172,.344],["L",.172,.344],["L",.172,.171],["Q",.172,.145,.185,.129],["Q",.198,.113,.219,.113],["L",.219,.113]]},r:{w:.324,c:[["M",.268,.52],["Q",.295,.52,.31,.51],["L",.31,.51],["Q",.318,.505,.316,.495],["L",.316,.495],["L",.297,.378],["Q",.296,.367,.283,.37],["L",.283,.37],["Q",.272,.374,.256,.374],["L",.256,.374],["Q",.241,.374,.23,.37],["L",.23,.37],["Q",.207,.366,.193,.3425],["Q",.179,.319,.179,.288],["L",.179,.288],["L",.179,.013],["Q",.179,.008,.1755,.0045],["Q",.172,.001,.167,.001],["L",.167,.001],["L",.05,.001],["Q",.045,.001,.0415,.0045],["Q",.038,.008,.038,.013],["L",.038,.013],["L",.038,.502],["Q",.038,.507,.0415,.5105],["Q",.045,.514,.05,.514],["L",.05,.514],["L",.167,.514],["Q",.172,.514,.1755,.5105],["Q",.179,.507,.179,.502],["L",.179,.502],["L",.179,.463],["Q",.179,.459,.1805,.4585],["Q",.182,.458,.184,.461],["L",.184,.461],["Q",.211,.52,.268,.52],["L",.268,.52]]},s:{w:.412,c:[["M",.21,-.007],["Q",.125,-.007,.0745,.0335],["Q",.024,.074,.024,.142],["L",.024,.142],["L",.024,.149],["Q",.024,.154,.0275,.1575],["Q",.031,.161,.036,.161],["L",.036,.161],["L",.146,.161],["Q",.151,.161,.1545,.1575],["Q",.158,.154,.158,.149],["L",.158,.149],["L",.158,.146],["Q",.158,.125,.173,.1115],["Q",.188,.098,.21,.098],["L",.21,.098],["Q",.23,.098,.2415,.1095],["Q",.253,.121,.253,.139],["L",.253,.139],["Q",.253,.161,.234,.1735],["Q",.215,.186,.1915,.1945],["Q",.168,.203,.159,.206],["L",.159,.206],["Q",.104,.226,.0665,.2615],["Q",.029,.297,.029,.364],["L",.029,.364],["Q",.029,.437,.077,.479],["Q",.125,.521,.205,.521],["L",.205,.521],["Q",.288,.521,.3365,.477],["Q",.385,.433,.385,.358],["L",.385,.358],["Q",.385,.353,.3815,.3495],["Q",.378,.346,.373,.346],["L",.373,.346],["L",.266,.346],["Q",.261,.346,.2575,.3495],["Q",.254,.353,.254,.358],["L",.254,.358],["L",.254,.366],["Q",.254,.386,.2415,.3985],["Q",.229,.411,.209,.411],["L",.209,.411],["Q",.188,.411,.176,.3975],["Q",.164,.384,.164,.366],["L",.164,.366],["Q",.164,.342,.1845,.3285],["Q",.205,.315,.247,.299],["L",.247,.299],["Q",.29,.283,.3205,.2665],["Q",.351,.25,.373,.2195],["Q",.395,.189,.395,.143],["L",.395,.143],["Q",.395,.074,.3445,.0335],["Q",.294,-.007,.21,-.007],["L",.21,-.007]]},t:{w:.291,c:[["M",.272,.427],["Q",.272,.422,.2685,.4185],["Q",.265,.415,.26,.415],["L",.26,.415],["L",.204,.415],["Q",.199,.415,.199,.41],["L",.199,.41],["L",.199,.172],["Q",.199,.143,.21,.132],["Q",.221,.121,.243,.122],["L",.243,.122],["L",.25,.122],["Q",.255,.122,.2585,.1185],["Q",.262,.115,.262,.11],["L",.262,.11],["L",.262,.012],["Q",.262,.007,.2585,.0035],["Q",.255,0,.25,0],["L",.25,0],["L",.21,0],["Q",.137,0,.1,.0245],["Q",.063,.049,.063,.118],["L",.063,.118],["L",.063,.41],["Q",.063,.415,.058,.415],["L",.058,.415],["L",.025,.415],["Q",.02,.415,.0165,.4185],["Q",.013,.422,.013,.427],["L",.013,.427],["L",.013,.502],["Q",.013,.507,.0165,.5105],["Q",.02,.514,.025,.514],["L",.025,.514],["L",.058,.514],["Q",.063,.514,.063,.519],["L",.063,.519],["L",.063,.63],["Q",.063,.635,.0665,.6385],["Q",.07,.642,.075,.642],["L",.075,.642],["L",.187,.642],["Q",.192,.642,.1955,.6385],["Q",.199,.635,.199,.63],["L",.199,.63],["L",.199,.519],["Q",.199,.514,.204,.514],["L",.204,.514],["L",.26,.514],["Q",.265,.514,.2685,.5105],["Q",.272,.507,.272,.502],["L",.272,.502],["L",.272,.427]]},u:{w:.447,c:[["M",.268,.502],["Q",.268,.507,.2715,.5105],["Q",.275,.514,.28,.514],["L",.28,.514],["L",.397,.514],["Q",.402,.514,.4055,.5105],["Q",.409,.507,.409,.502],["L",.409,.502],["L",.409,.012],["Q",.409,.007,.4055,.0035],["Q",.402,0,.397,0],["L",.397,0],["L",.28,0],["Q",.275,0,.2715,.0035],["Q",.268,.007,.268,.012],["L",.268,.012],["L",.268,.029],["Q",.268,.032,.266,.033],["Q",.264,.034,.262,.031],["L",.262,.031],["Q",.247,.01,.2245,.0015],["Q",.202,-.007,.172,-.007],["L",.172,-.007],["Q",.112,-.007,.073,.0295],["Q",.034,.066,.034,.142],["L",.034,.142],["L",.034,.502],["Q",.034,.507,.0375,.5105],["Q",.041,.514,.046,.514],["L",.046,.514],["L",.163,.514],["Q",.168,.514,.1715,.5105],["Q",.175,.507,.175,.502],["L",.175,.502],["L",.175,.173],["Q",.175,.144,.1865,.1285],["Q",.198,.113,.22,.113],["L",.22,.113],["Q",.242,.113,.255,.13],["Q",.268,.147,.268,.176],["L",.268,.176],["L",.268,.502]]},v:{w:.436,c:[["M",.151,0],["Q",.14,0,.137,.01],["L",.137,.01],["L",.016,.502],["L",.016,.506],["Q",.016,.515,.027,.515],["L",.027,.515],["L",.156,.515],["Q",.168,.515,.169,.504],["L",.169,.504],["L",.215,.229],["Q",.216,.226,.218,.226],["Q",.22,.226,.221,.229],["L",.221,.229],["L",.266,.504],["Q",.267,.515,.279,.515],["L",.279,.515],["L",.408,.513],["Q",.422,.513,.419,.5],["L",.419,.5],["L",.299,.01],["Q",.296,0,.285,0],["L",.285,0],["L",.151,0]]},w:{w:.613,c:[["M",.137,0],["Q",.126,0,.124,.011],["L",.124,.011],["L",.016,.502],["L",.016,.506],["Q",.016,.515,.027,.515],["L",.027,.515],["L",.138,.515],["Q",.15,.515,.151,.504],["L",.151,.504],["L",.194,.23],["Q",.195,.227,.197,.227],["Q",.199,.227,.2,.23],["L",.2,.23],["L",.244,.504],["Q",.245,.515,.257,.515],["L",.257,.515],["L",.356,.515],["Q",.368,.515,.369,.504],["L",.369,.504],["L",.416,.229],["Q",.417,.226,.419,.2265],["Q",.421,.227,.422,.23],["L",.422,.23],["L",.464,.504],["Q",.465,.515,.477,.515],["L",.477,.515],["L",.587,.513],["Q",.6,.513,.597,.5],["L",.597,.5],["L",.49,.011],["Q",.488,0,.477,0],["L",.477,0],["L",.363,0],["Q",.351,0,.35,.011],["L",.35,.011],["L",.307,.265],["Q",.306,.268,.304,.268],["Q",.302,.268,.301,.265],["L",.301,.265],["L",.26,.011],["Q",.259,0,.247,0],["L",.247,0],["L",.137,0]]},x:{w:.439,c:[["M",.026,0],["Q",.019,0,.0165,.0035],["Q",.014,.007,.017,.014],["L",.017,.014],["L",.131,.254],["Q",.132,.257,.131,.26],["L",.131,.26],["L",.017,.5],["Q",.015,.504,.015,.506],["L",.015,.506],["Q",.015,.514,.026,.514],["L",.026,.514],["L",.154,.514],["Q",.164,.514,.168,.505],["L",.168,.505],["L",.217,.392],["Q",.22,.386,.223,.392],["L",.223,.392],["L",.272,.505],["Q",.276,.514,.286,.514],["L",.286,.514],["L",.413,.514],["Q",.42,.514,.4225,.5105],["Q",.425,.507,.422,.5],["L",.422,.5],["L",.308,.26],["Q",.307,.257,.308,.254],["L",.308,.254],["L",.422,.014],["Q",.424,.01,.424,.008],["L",.424,.008],["Q",.424,0,.413,0],["L",.413,0],["L",.286,0],["Q",.275,0,.272,.009],["L",.272,.009],["L",.223,.126],["Q",.22,.134,.217,.126],["L",.217,.126],["L",.168,.009],["Q",.165,0,.154,0],["L",.154,0],["L",.026,0]]},y:{w:.423,c:[["M",.038,-.199],["Q",.036,-.199,.034,-.1955],["Q",.032,-.192,.032,-.187],["L",.032,-.187],["L",.032,-.095],["Q",.032,-.083,.041,-.083],["L",.041,-.083],["Q",.093,-.082,.115,-.0665],["Q",.137,-.051,.14,-.003],["L",.14,-.003],["L",.139,.003],["L",.013,.502],["L",.013,.506],["Q",.013,.515,.024,.515],["L",.024,.515],["L",.15,.515],["Q",.162,.515,.163,.504],["L",.163,.504],["L",.209,.207],["Q",.21,.203,.212,.203],["Q",.214,.203,.215,.207],["L",.215,.207],["L",.259,.504],["Q",.26,.515,.272,.515],["L",.272,.515],["L",.398,.513],["Q",.412,.513,.409,.5],["L",.409,.5],["L",.277,-.019],["Q",.257,-.092,.2345,-.1285],["Q",.212,-.165,.1685,-.182],["Q",.125,-.199,.043,-.199],["L",.043,-.199],["L",.038,-.199]]},z:{w:.373,c:[["M",.03,0],["Q",.025,0,.0215,.0035],["Q",.018,.007,.018,.012],["L",.018,.012],["L",.018,.12],["Q",.018,.128,.022,.135],["L",.022,.135],["L",.178,.381],["Q",.181,.387,.175,.387],["L",.175,.387],["L",.036,.387],["Q",.031,.387,.0275,.3905],["Q",.024,.394,.024,.399],["L",.024,.399],["L",.024,.502],["Q",.024,.507,.0275,.5105],["Q",.031,.514,.036,.514],["L",.036,.514],["L",.337,.514],["Q",.342,.514,.3455,.5105],["Q",.349,.507,.349,.502],["L",.349,.502],["L",.349,.395],["Q",.349,.387,.345,.38],["L",.345,.38],["L",.183,.134],["Q",.18,.128,.186,.128],["L",.186,.128],["L",.343,.128],["Q",.348,.128,.3515,.1245],["Q",.355,.121,.355,.116],["L",.355,.116],["L",.355,.012],["Q",.355,.007,.3515,.0035],["Q",.348,0,.343,0],["L",.343,0],["L",.03,0]]},\u6CE8:{w:1,c:[["M",.3169,.6689],["L",.6558,.6689],["Q",.563,.7407,.4561,.7959],["L",.4561,.7959],["L",.5303,.8608],["Q",.6499,.8062,.7461,.73],["L",.7461,.73],["L",.6753,.6689],["L",.9521,.6689],["L",.9521,.5762],["L",.6851,.5762],["L",.6851,.3711],["L",.9238,.3711],["L",.9238,.2783],["L",.6851,.2783],["L",.6851,.0361],["L",.979,.0361],["L",.979,-.0591],["L",.2759,-.0591],["L",.2759,.0361],["L",.5762,.0361],["L",.5762,.2783],["L",.3447,.2783],["L",.3447,.3711],["L",.5762,.3711],["L",.5762,.5762],["L",.3169,.5762],["L",.3169,.6689],["M",.293,.6929],["L",.2158,.6118],["Q",.1475,.7031,.0562,.77],["L",.0562,.77],["L",.1279,.8452],["Q",.2251,.7808,.293,.6929],["L",.293,.6929],["M",.2632,.4458],["L",.1841,.3638],["Q",.106,.459,.021,.5259],["L",.021,.5259],["L",.0952,.6021],["Q",.1865,.5376,.2632,.4458],["L",.2632,.4458],["M",.125,-.0942],["L",.0322,-.0098],["Q",.1367,.1221,.229,.3218],["L",.229,.3218],["L",.313,.2549],["Q",.2354,.0591,.125,-.0942],["L",.125,-.0942]]},\u610F:{w:1,c:[["M",.8521,.1938],["L",.5215,.1938],["Q",.5762,.1523,.6309,.082],["L",.6309,.082],["L",.5449,.021],["Q",.5005,.0903,.437,.147],["L",.437,.147],["L",.5073,.1938],["L",.1489,.1938],["L",.1489,.4902],["L",.8521,.4902],["L",.8521,.1938],["M",.7441,.4194],["L",.2559,.4194],["L",.2559,.377],["L",.7441,.377],["L",.7441,.4194],["M",.7441,.313],["L",.2559,.313],["L",.2559,.2646],["L",.7441,.2646],["L",.7441,.313],["M",.5498,.855],["L",.5498,.7808],["L",.9009,.7808],["L",.9009,.7007],["L",.7632,.7007],["Q",.7456,.6558,.7222,.6152],["L",.7222,.6152],["L",.9751,.6152],["L",.9751,.5342],["L",.0249,.5342],["L",.0249,.6152],["L",.2725,.6152],["Q",.25,.6685,.2285,.7007],["L",.2285,.7007],["L",.0991,.7007],["L",.0991,.7808],["L",.4429,.7808],["L",.4429,.855],["L",.5498,.855],["M",.6499,.7007],["L",.3477,.7007],["Q",.3687,.6655,.3857,.6152],["L",.3857,.6152],["L",.6128,.6152],["Q",.6323,.6499,.6499,.7007],["L",.6499,.7007],["M",.1211,-.084],["L",.0269,-.019],["Q",.0938,.0605,.1279,.166],["L",.1279,.166],["L",.228,.1309],["Q",.1909,.0015,.1211,-.084],["L",.1211,-.084],["M",.2969,.001],["L",.2969,.1558],["L",.4028,.1558],["L",.4028,.0469],["Q",.4028,.0234,.4141,.0176],["L",.4141,.0176],["Q",.4346,.0068,.5269,.0068],["L",.5269,.0068],["Q",.6113,.0068,.6411,.0137],["L",.6411,.0137],["Q",.6631,.0186,.6665,.0415],["L",.6665,.0415],["Q",.6709,.0693,.6729,.1089],["L",.6729,.1089],["L",.7749,.0811],["Q",.7744,.019,.7637,-.02],["L",.7637,-.02],["Q",.7515,-.0674,.6885,-.0762],["L",.6885,-.0762],["Q",.6235,-.085,.5127,-.085],["L",.5127,-.085],["Q",.3716,-.085,.3374,-.0708],["L",.3374,-.0708],["Q",.2969,-.0537,.2969,.001],["L",.2969,.001],["M",.9917,.0068],["L",.8989,-.0571],["Q",.8354,.0547,.7627,.1401],["L",.7627,.1401],["L",.8511,.1899],["Q",.9312,.105,.9917,.0068],["L",.9917,.0068]]},\u5B89:{w:1,c:[["M",.9751,.3804],["L",.7803,.3804],["Q",.7319,.2383,.6221,.1309],["L",.6221,.1309],["Q",.7671,.0718,.939,-.0107],["L",.939,-.0107],["L",.8667,-.0986],["Q",.6841,.0039,.5439,.0679],["L",.5439,.0679],["Q",.3569,-.0625,.0889,-.0977],["L",.0889,-.0977],["L",.0391,-.0078],["Q",.2695,.0151,.4365,.1152],["L",.4365,.1152],["Q",.3276,.1616,.2036,.2031],["L",.2036,.2031],["L",.166,.2153],["Q",.2178,.2856,.2754,.3804],["L",.2754,.3804],["L",.0249,.3804],["L",.0249,.4722],["L",.3281,.4722],["Q",.3613,.5317,.4077,.6313],["L",.4077,.6313],["L",.5137,.606],["Q",.481,.5332,.4487,.4722],["L",.4487,.4722],["L",.9751,.4722],["L",.9751,.3804],["M",.667,.3804],["L",.667,.3804],["L",.3989,.3804],["Q",.3496,.2959,.3154,.2461],["L",.3154,.2461],["Q",.3989,.2178,.5161,.1733],["L",.5161,.1733],["Q",.6172,.2622,.667,.3804],["M",.5508,.855],["L",.5508,.748],["L",.938,.748],["L",.938,.5161],["L",.8281,.5161],["L",.8281,.6582],["L",.1699,.6582],["L",.1699,.5161],["L",.061,.5161],["L",.061,.748],["L",.4419,.748],["L",.4419,.855],["L",.5508,.855]]},\u5168:{w:1,c:[["M",.7769,.4419],["L",.5508,.4419],["L",.5508,.2979],["L",.8667,.2979],["L",.8667,.2061],["L",.5508,.2061],["L",.5508,.0371],["L",.959,.0371],["L",.959,-.0581],["L",.04,-.0581],["L",.04,.0371],["L",.4419,.0371],["L",.4419,.2061],["L",.1338,.2061],["L",.1338,.2979],["L",.4419,.2979],["L",.4419,.4419],["L",.2319,.4419],["L",.2319,.4824],["Q",.1626,.4351,.082,.3931],["L",.082,.3931],["L",.0151,.4829],["Q",.1743,.5537,.2754,.6484],["L",.2754,.6484],["Q",.3628,.7305,.4341,.855],["L",.4341,.855],["L",.5488,.855],["Q",.6567,.7109,.7998,.6152],["L",.7998,.6152],["Q",.8784,.5625,.9858,.5151],["L",.9858,.5151],["L",.9229,.4219],["Q",.8462,.4604,.7769,.5049],["L",.7769,.5049],["L",.7769,.4419],["M",.3027,.5361],["L",.7305,.5361],["Q",.5933,.6338,.4961,.7598],["L",.4961,.7598],["Q",.4219,.6362,.3027,.5361],["L",.3027,.5361]]},\u30E1:{w:.9399,c:[["M",.1499,.5742],["L",.2109,.6631],["Q",.3232,.5942,.4868,.4741],["L",.4868,.4741],["L",.5059,.46],["Q",.6221,.6328,.6899,.8179],["L",.6899,.8179],["L",.7969,.7681],["Q",.7178,.5786,.5967,.3911],["L",.5967,.3911],["Q",.7397,.2856,.8638,.1582],["L",.8638,.1582],["L",.7866,.0698],["Q",.71,.1538,.5488,.2871],["L",.5488,.2871],["L",.5308,.3018],["Q",.3477,.0801,.0996,-.063],["L",.0996,-.063],["L",.0288,.0342],["Q",.2485,.147,.4419,.373],["L",.4419,.373],["Q",.3018,.4756,.1499,.5742],["L",.1499,.5742]]},\u30AC:{w:.98,c:[["M",.0679,.5361],["L",.0679,.6362],["L",.3657,.6362],["Q",.3696,.7446,.3696,.8301],["L",.3696,.8301],["L",.4829,.8301],["Q",.4819,.7188,.4775,.6362],["L",.4775,.6362],["L",.8369,.6362],["Q",.834,.29,.8086,.1055],["L",.8086,.1055],["Q",.7974,.0215,.7632,-.0098],["L",.7632,-.0098],["Q",.7275,-.042,.6406,-.042],["L",.6406,-.042],["Q",.5776,-.042,.5068,-.0317],["L",.5068,-.0317],["L",.4888,.0781],["Q",.5732,.063,.627,.063],["L",.627,.063],["Q",.6641,.063,.6753,.0742],["L",.6753,.0742],["Q",.688,.0864,.6963,.1504],["L",.6963,.1504],["Q",.7202,.3398,.7217,.5361],["L",.7217,.5361],["L",.4727,.5361],["Q",.4541,.335,.3872,.2139],["L",.3872,.2139],["Q",.3003,.0571,.126,-.042],["L",.126,-.042],["L",.0518,.0449],["Q",.1611,.105,.2383,.1958],["L",.2383,.1958],["Q",.2964,.2642,.3242,.3506],["L",.3242,.3506],["Q",.3511,.4321,.3608,.5361],["L",.3608,.5361],["L",.0679,.5361],["M",.8325,.6992],["L",.7544,.667],["Q",.7271,.7422,.6558,.8398],["L",.6558,.8398],["L",.7324,.8682],["Q",.79,.7896,.8325,.6992],["L",.8325,.6992],["M",.9766,.7109],["L",.9028,.6792],["Q",.8643,.772,.8047,.853],["L",.8047,.853],["L",.8774,.876],["Q",.936,.8086,.9766,.7109],["L",.9766,.7109]]},\u30CD:{w:.9399,c:[["M",.4014,.6831],["L",.4014,.8359],["L",.5112,.8359],["L",.5112,.6831],["L",.7319,.6831],["L",.7891,.626],["Q",.6831,.4858,.5181,.3667],["L",.5181,.3667],["L",.5181,-.0762],["L",.4082,-.0762],["L",.4082,.2949],["Q",.2495,.2007,.0679,.1367],["L",.0679,.1367],["L",.0132,.231],["Q",.2568,.3027,.4565,.4424],["L",.4565,.4424],["Q",.5522,.5093,.6191,.585],["L",.6191,.585],["L",.1011,.585],["L",.1011,.6831],["L",.4014,.6831],["M",.9224,.2021],["L",.856,.1138],["Q",.7124,.2363,.5513,.3262],["L",.5513,.3262],["L",.6201,.395],["Q",.7827,.3125,.9224,.2021],["L",.9224,.2021]]},\u7740:{w:1,c:[["M",.7476,-.0552],["L",.3311,-.0552],["L",.3311,-.0952],["L",.2261,-.0952],["L",.2261,.228],["Q",.1621,.1587,.0737,.0903],["L",.0737,.0903],["L",.0059,.1758],["Q",.1626,.2778,.2627,.4316],["L",.2627,.4316],["L",.0298,.4316],["L",.0298,.5088],["L",.4419,.5088],["L",.4419,.5693],["L",.1079,.5693],["L",.1079,.6392],["L",.4419,.6392],["L",.4419,.6968],["L",.062,.6968],["L",.062,.772],["L",.2783,.772],["Q",.2612,.7993,.2319,.835],["L",.2319,.835],["L",.3447,.8618],["Q",.3755,.8218,.3994,.772],["L",.3994,.772],["L",.6064,.772],["Q",.6406,.8257,.6558,.8599],["L",.6558,.8599],["L",.7759,.8389],["L",.7632,.8218],["Q",.7397,.7896,.7261,.772],["L",.7261,.772],["L",.9375,.772],["L",.9375,.6968],["L",.5508,.6968],["L",.5508,.6392],["L",.8916,.6392],["L",.8916,.5693],["L",.5508,.5693],["L",.5508,.5088],["L",.9688,.5088],["L",.9688,.4316],["L",.377,.4316],["Q",.3662,.4131,.3433,.377],["L",.3433,.377],["L",.8569,.377],["L",.8569,-.0952],["L",.7476,-.0952],["L",.7476,-.0552],["M",.3311,.0732],["L",.3311,.02],["L",.7476,.02],["L",.7476,.0732],["L",.3311,.0732],["M",.3311,.1899],["L",.3311,.1392],["L",.7476,.1392],["L",.7476,.1899],["L",.3311,.1899],["M",.3311,.3062],["L",.3311,.2549],["L",.7476,.2549],["L",.7476,.3062],["L",.3311,.3062]]},\u7528:{w:1,c:[["M",.1079,.8042],["L",.896,.8042],["L",.896,.0234],["Q",.896,-.0264,.8779,-.0488],["L",.8779,-.0488],["Q",.8555,-.0767,.7871,-.0767],["L",.7871,-.0767],["Q",.7109,-.0767,.6519,-.0708],["L",.6519,-.0708],["L",.6328,.0342],["Q",.7104,.0244,.7612,.0244],["L",.7612,.0244],["Q",.7817,.0244,.7856,.0337],["L",.7856,.0337],["Q",.7881,.04,.7881,.0522],["L",.7881,.0522],["L",.7881,.2451],["L",.5488,.2451],["L",.5488,-.0498],["L",.4438,-.0498],["L",.4438,.2451],["L",.2148,.2451],["Q",.2104,.1436,.1953,.0767],["L",.1953,.0767],["Q",.1738,-.0146,.1147,-.0957],["L",.1147,-.0957],["L",.0229,-.02],["Q",.0796,.0552,.0977,.1621],["L",.0977,.1621],["Q",.1079,.2241,.1079,.3018],["L",.1079,.3018],["L",.1079,.8042],["M",.4438,.71],["L",.2158,.71],["L",.2158,.5688],["L",.4438,.5688],["L",.4438,.71],["M",.4438,.48],["L",.2158,.48],["L",.2158,.335],["L",.4438,.335],["L",.4438,.48],["M",.5488,.335],["L",.7881,.335],["L",.7881,.48],["L",.5488,.48],["L",.5488,.335],["M",.5488,.5688],["L",.7881,.5688],["L",.7881,.71],["L",.5488,.71],["L",.5488,.5688]]},\u306E:{w:1,c:[["M",.6069,-.0449],["L",.5493,.0532],["Q",.8359,.1255,.8359,.3818],["L",.8359,.3818],["Q",.8359,.4937,.7783,.5742],["L",.7783,.5742],["Q",.7139,.665,.582,.6909],["L",.582,.6909],["Q",.5532,.4644,.5034,.3198],["L",.5034,.3198],["Q",.4692,.2188,.4185,.1289],["L",.4185,.1289],["Q",.3452,.001,.252,.001],["L",.252,.001],["Q",.1826,.001,.1284,.0635],["L",.1284,.0635],["Q",.0938,.103,.0723,.1606],["L",.0723,.1606],["Q",.0439,.2354,.0439,.3213],["L",.0439,.3213],["Q",.0439,.4604,.1206,.5776],["L",.1206,.5776],["Q",.1982,.6973,.3223,.7515],["L",.3223,.7515],["Q",.4126,.791,.5205,.791],["L",.5205,.791],["Q",.689,.791,.8066,.7007],["L",.8066,.7007],["Q",.9512,.5898,.9512,.3867],["L",.9512,.3867],["Q",.9512,.0464,.6069,-.0449],["L",.6069,-.0449],["M",.4761,.6948],["L",.4761,.6948],["Q",.3896,.6851,.3315,.6484],["L",.3315,.6484],["Q",.2944,.6245,.2578,.585],["L",.2578,.585],["Q",.1563,.4727,.1563,.3247],["L",.1563,.3247],["Q",.1563,.2168,.1992,.1558],["L",.1992,.1558],["Q",.2256,.1182,.2515,.1182],["L",.2515,.1182],["Q",.2866,.1182,.3306,.1958],["L",.3306,.1958],["Q",.438,.3848,.4761,.6948]]},\u3053:{w:.9102,c:[["M",.1587,.646],["L",.1587,.752],["L",.7559,.752],["L",.7559,.646],["L",.1587,.646],["M",.814,.1128],["L",.8291,.001],["Q",.6714,-.0229,.4941,-.0229],["L",.4941,-.0229],["Q",.312,-.0229,.2017,.0112],["L",.2017,.0112],["Q",.1587,.0244,.1221,.0532],["L",.1221,.0532],["Q",.0659,.0981,.0659,.1777],["L",.0659,.1777],["Q",.0659,.2778,.1431,.353],["L",.1431,.353],["L",.228,.2969],["Q",.1812,.2417,.1812,.1929],["L",.1812,.1929],["Q",.1812,.1382,.2471,.1152],["L",.2471,.1152],["Q",.2822,.1025,.3589,.0947],["L",.3589,.0947],["Q",.4224,.0879,.4902,.0879],["L",.4902,.0879],["Q",.6616,.0879,.814,.1128],["L",.814,.1128]]},\u304E:{w:1,c:[["M",.0942,.626],["L",.0942,.7202],["L",.3901,.7202],["Q",.374,.7656,.3555,.8281],["L",.3555,.8281],["L",.4634,.834],["Q",.4824,.769,.5005,.7202],["L",.5005,.7202],["L",.7134,.7202],["L",.7134,.626],["L",.5342,.626],["Q",.562,.5566,.5972,.4849],["L",.5972,.4849],["L",.9063,.4849],["L",.9063,.3906],["L",.6465,.3906],["Q",.6978,.3008,.7495,.2305],["L",.7495,.2305],["L",.6401,.1987],["Q",.5835,.2793,.5264,.3906],["L",.5264,.3906],["L",.0771,.3906],["L",.0771,.4849],["L",.4814,.4849],["Q",.4531,.5459,.4233,.626],["L",.4233,.626],["L",.0942,.626],["M",.8594,.6919],["L",.7832,.6611],["Q",.752,.7358,.686,.8379],["L",.686,.8379],["L",.7612,.8662],["Q",.8247,.7769,.8594,.6919],["L",.8594,.6919],["M",.7363,.0562],["L",.7451,-.0449],["Q",.6514,-.0518,.5708,-.0518],["L",.5708,-.0518],["Q",.3594,-.0518,.2646,-.0122],["L",.2646,-.0122],["Q",.1333,.043,.1333,.1621],["L",.1333,.1621],["Q",.1333,.229,.1699,.27],["L",.1699,.27],["L",.2573,.2222],["Q",.2422,.1914,.2422,.1611],["L",.2422,.1611],["Q",.2422,.0996,.3262,.0723],["L",.3262,.0723],["Q",.4009,.0479,.5547,.0479],["L",.5547,.0479],["Q",.6318,.0479,.7363,.0562],["L",.7363,.0562],["M",.999,.71],["L",.9263,.6758],["Q",.8916,.7666,.8291,.8521],["L",.8291,.8521],["L",.9023,.8779],["Q",.959,.8086,.999,.71],["L",.999,.71]]},\u308A:{w:.8999,c:[["M",.3403,.4888],["L",.4023,.4072],["Q",.3535,.3159,.3022,.27],["L",.3022,.27],["Q",.2583,.2305,.2217,.2305],["L",.2217,.2305],["Q",.1748,.2305,.146,.2939],["L",.146,.2939],["Q",.1162,.3604,.1162,.502],["L",.1162,.502],["Q",.1162,.6445,.1494,.811],["L",.1494,.811],["L",.2563,.7949],["Q",.2241,.6299,.2241,.5156],["L",.2241,.5156],["Q",.2241,.3618,.2461,.3618],["L",.2461,.3618],["Q",.2544,.3618,.2744,.3853],["L",.2744,.3853],["Q",.3057,.4204,.3403,.4888],["L",.3403,.4888],["M",.3862,-.0669],["L",.3281,.0249],["Q",.478,.0669,.5542,.1504],["L",.5542,.1504],["Q",.6475,.2524,.6475,.459],["L",.6475,.459],["Q",.6475,.6157,.6172,.811],["L",.6172,.811],["L",.729,.8218],["Q",.7612,.6245,.7612,.4541],["L",.7612,.4541],["Q",.7612,.1777,.6191,.0562],["L",.6191,.0562],["Q",.5327,-.0181,.3862,-.0669],["L",.3862,-.0669]]},\u59CB:{w:1,c:[["M",.2124,.1597],["L",.2124,.1597],["Q",.1426,.21,.0449,.2578],["L",.0449,.2578],["L",.0493,.272],["Q",.0874,.3828,.1255,.5659],["L",.1255,.5659],["L",.0288,.5659],["L",.0288,.6621],["L",.1436,.6621],["Q",.1567,.7354,.1729,.854],["L",.1729,.854],["L",.272,.8413],["Q",.2544,.7271,.2422,.6621],["L",.2422,.6621],["L",.4097,.6621],["Q",.4004,.3506,.3384,.1885],["L",.3384,.1885],["Q",.3945,.1475,.4458,.0981],["L",.4458,.0981],["L",.3867,.0068],["Q",.3418,.0527,.293,.0962],["L",.293,.0962],["Q",.2202,-.0186,.1177,-.0972],["L",.1177,-.0972],["L",.0449,-.022],["Q",.1465,.042,.2124,.1597],["M",.252,.2471],["L",.252,.2471],["Q",.2979,.3765,.3135,.5659],["L",.3135,.5659],["L",.2236,.5659],["Q",.189,.4004,.1558,.3013],["L",.1558,.3013],["Q",.1978,.2808,.252,.2471],["M",.4927,.5259],["L",.4927,.5259],["Q",.5713,.6851,.627,.8579],["L",.627,.8579],["L",.7329,.835],["Q",.6724,.6685,.5986,.5317],["L",.5986,.5317],["Q",.6895,.5376,.8247,.5508],["L",.8247,.5508],["Q",.7876,.6191,.748,.6812],["L",.748,.6812],["L",.8179,.7168],["Q",.9248,.5786,.9888,.4429],["L",.9888,.4429],["L",.8989,.3921],["Q",.8809,.437,.8633,.4751],["L",.8633,.4751],["Q",.856,.4736,.8452,.4722],["L",.8452,.4722],["Q",.6787,.4463,.4336,.4258],["L",.4336,.4258],["L",.4097,.5229],["Q",.481,.5254,.4927,.5259],["M",.4619,.3389],["L",.9219,.3389],["L",.9219,-.0952],["L",.8218,-.0952],["L",.8218,-.043],["L",.561,-.043],["L",.561,-.0952],["L",.4619,-.0952],["L",.4619,.3389],["M",.8218,.2461],["L",.561,.2461],["L",.561,.0488],["L",.8218,.0488],["L",.8218,.2461]]},\u52D5:{w:1,c:[["M",.5649,.6479],["L",.6763,.6479],["L",.6812,.855],["L",.7793,.855],["L",.7749,.6479],["L",.96,.6479],["Q",.9551,.1021,.9189,-.0132],["L",.9189,-.0132],["Q",.9033,-.063,.8623,-.0767],["L",.8623,-.0767],["Q",.8413,-.084,.7998,-.084],["L",.7998,-.084],["Q",.7456,-.084,.6973,-.0771],["L",.6973,-.0771],["L",.6782,.0259],["Q",.7344,.0151,.7773,.0151],["L",.7773,.0151],["Q",.812,.0151,.8218,.0342],["L",.8218,.0342],["Q",.8311,.0527,.8398,.124],["L",.8398,.124],["Q",.8574,.2656,.8623,.5273],["L",.8623,.5273],["L",.8628,.5518],["L",.7686,.5518],["Q",.7603,.335,.7168,.1924],["L",.7168,.1924],["Q",.6636,.0186,.5503,-.0962],["L",.5503,-.0962],["L",.4702,-.0342],["Q",.4941,-.0117,.5088,.0059],["L",.5088,.0059],["Q",.2646,-.0386,.041,-.0601],["L",.041,-.0601],["L",.019,.0322],["Q",.1406,.0396,.25,.0503],["L",.25,.0503],["L",.25,.1182],["L",.04,.1182],["L",.04,.1953],["L",.25,.1953],["L",.25,.251],["L",.063,.251],["L",.063,.5718],["L",.25,.5718],["L",.25,.626],["L",.0249,.626],["L",.0249,.7021],["L",.25,.7021],["L",.25,.7456],["Q",.1763,.7383,.082,.7329],["L",.082,.7329],["L",.0469,.8081],["Q",.2813,.8179,.4653,.8589],["L",.4653,.8589],["L",.521,.7881],["Q",.4414,.7681,.3462,.7563],["L",.3462,.7563],["L",.3462,.7021],["L",.5649,.7021],["L",.5649,.6479],["M",.6709,.5386],["L",.6719,.5518],["L",.563,.5518],["L",.563,.626],["L",.3462,.626],["L",.3462,.5718],["L",.5361,.5718],["L",.5361,.251],["L",.3462,.251],["L",.3462,.1953],["L",.5483,.1953],["L",.5483,.1182],["L",.3462,.1182],["L",.3462,.0601],["L",.3872,.064],["Q",.4692,.0723,.5645,.0884],["L",.5645,.0884],["Q",.6563,.2559,.6709,.5386],["L",.6709,.5386],["M",.2529,.4438],["L",.2529,.5059],["L",.147,.5059],["L",.147,.4438],["L",.2529,.4438],["M",.4521,.5059],["L",.3433,.5059],["L",.3433,.4438],["L",.4521,.4438],["L",.4521,.5059],["M",.2529,.3169],["L",.2529,.3838],["L",.147,.3838],["L",.147,.3169],["L",.2529,.3169],["M",.4521,.3838],["L",.3433,.3838],["L",.3433,.3169],["L",.4521,.3169],["L",.4521,.3838]]},\u304C:{w:1,c:[["M",.0459,.5391],["L",.0459,.6392],["L",.2617,.6392],["Q",.2764,.7144,.2944,.8262],["L",.2944,.8262],["L",.2969,.8403],["L",.4038,.8242],["Q",.3872,.7207,.3696,.6392],["L",.3696,.6392],["L",.4287,.6392],["Q",.5459,.6392,.5967,.5864],["L",.5967,.5864],["Q",.6421,.5391,.6421,.439],["L",.6421,.439],["Q",.6421,.2705,.6064,.124],["L",.6064,.124],["Q",.5859,.041,.5566,.0015],["L",.5566,.0015],["Q",.5195,-.0479,.4536,-.0479],["L",.4536,-.0479],["Q",.3745,-.0479,.2808,.0029],["L",.2808,.0029],["L",.293,.106],["Q",.3857,.0615,.437,.0615],["L",.437,.0615],["Q",.4639,.0615,.4785,.0903],["L",.4785,.0903],["Q",.4941,.1216,.5083,.1807],["L",.5083,.1807],["Q",.5361,.3003,.5361,.4321],["L",.5361,.4321],["Q",.5361,.5015,.5083,.522],["L",.5083,.522],["Q",.4844,.5391,.4229,.5391],["L",.4229,.5391],["L",.3477,.5391],["Q",.27,.1934,.125,-.0508],["L",.125,-.0508],["L",.0269,.0029],["Q",.1768,.2544,.2407,.5391],["L",.2407,.5391],["L",.0459,.5391],["M",.9619,.2041],["L",.8569,.1572],["Q",.8018,.3604,.6826,.5562],["L",.6826,.5562],["L",.7778,.5991],["Q",.9009,.4028,.9619,.2041],["L",.9619,.2041],["M",.8618,.6558],["L",.7847,.625],["Q",.7544,.7041,.687,.8008],["L",.687,.8008],["L",.7627,.8291],["Q",.8218,.7456,.8618,.6558],["L",.8618,.6558],["M",.9888,.7012],["L",.916,.667],["Q",.8779,.7612,.8188,.8442],["L",.8188,.8442],["L",.8906,.8682],["Q",.9468,.8013,.9888,.7012],["L",.9888,.7012]]},\u6B4C:{w:1,c:[["M",.4893,.3101],["L",.4893,.0029],["Q",.5874,.0898,.6362,.2344],["L",.6362,.2344],["Q",.666,.3223,.6772,.439],["L",.6772,.439],["Q",.6812,.4824,.6812,.5181],["L",.6812,.5181],["L",.6812,.6021],["L",.647,.6021],["Q",.6455,.5957,.6431,.5845],["L",.6431,.5845],["Q",.6201,.4805,.5742,.3979],["L",.5742,.3979],["L",.5083,.481],["Q",.5791,.6309,.6021,.8604],["L",.6021,.8604],["L",.6982,.8462],["Q",.6875,.7617,.6729,.6982],["L",.6729,.6982],["L",.9233,.6982],["L",.9761,.6553],["Q",.9424,.5142,.8965,.4102],["L",.8965,.4102],["L",.8101,.4448],["Q",.8545,.5439,.8662,.6021],["L",.8662,.6021],["L",.7734,.6021],["L",.7734,.5151],["Q",.7734,.373,.8408,.2271],["L",.8408,.2271],["Q",.8926,.1147,.9902,.0161],["L",.9902,.0161],["L",.9253,-.0952],["Q",.8271,.0186,.7588,.1753],["L",.7588,.1753],["Q",.7402,.2173,.7314,.2568],["L",.7314,.2568],["Q",.6924,.0444,.5415,-.105],["L",.5415,-.105],["L",.4883,-.0322],["Q",.4849,-.0688,.4648,-.0825],["L",.4648,-.0825],["Q",.4458,-.0952,.395,-.0952],["L",.395,-.0952],["Q",.3193,-.0952,.2788,-.0879],["L",.2788,-.0879],["L",.2603,.0039],["L",.2813,.0024],["Q",.3447,-.002,.3696,-.002],["L",.3696,-.002],["Q",.3877,-.002,.3911,.0059],["L",.3911,.0059],["Q",.394,.0117,.394,.0239],["L",.394,.0239],["L",.394,.3101],["L",.02,.3101],["L",.02,.3931],["L",.5562,.3931],["L",.5562,.3101],["L",.4893,.3101],["M",.543,.7261],["L",.48,.7261],["L",.48,.481],["Q",.48,.4429,.4648,.4277],["L",.4648,.4277],["Q",.4487,.4116,.4072,.4116],["L",.4072,.4116],["Q",.3711,.4116,.3179,.418],["L",.3179,.418],["L",.3086,.4678],["L",.0781,.4678],["L",.0781,.6748],["L",.3311,.6748],["L",.3311,.4946],["Q",.3555,.4927,.3701,.4927],["L",.3701,.4927],["Q",.3882,.4927,.3882,.5107],["L",.3882,.5107],["L",.3882,.7261],["L",.0313,.7261],["L",.0313,.8101],["L",.543,.8101],["L",.543,.7261],["M",.252,.6069],["L",.1611,.6069],["L",.1611,.5366],["L",.252,.5366],["L",.252,.6069],["M",.0752,.2539],["L",.335,.2539],["L",.335,.0381],["L",.1611,.0381],["L",.1611,-.021],["L",.0752,-.021],["L",.0752,.2539],["M",.2529,.186],["L",.1611,.186],["L",.1611,.1079],["L",.2529,.1079],["L",.2529,.186]]},\u3046:{w:.9302,c:[["M",.687,.7422],["L",.647,.6509],["Q",.4712,.7046,.2378,.7378],["L",.2378,.7378],["L",.2778,.8311],["Q",.5234,.7964,.687,.7422],["L",.687,.7422],["M",.1143,.417],["L",.082,.519],["Q",.3784,.584,.5117,.584],["L",.5117,.584],["Q",.6426,.584,.7148,.52],["L",.7148,.52],["Q",.7861,.4565,.7861,.3403],["L",.7861,.3403],["Q",.7861,.1177,.6279,.0249],["L",.6279,.0249],["Q",.519,-.0396,.292,-.0659],["L",.292,-.0659],["L",.2471,.0308],["Q",.4551,.0547,.5562,.1108],["L",.5562,.1108],["Q",.6689,.1729,.6689,.3369],["L",.6689,.3369],["Q",.6689,.4111,.6367,.4468],["L",.6367,.4468],["Q",.5996,.4873,.5137,.4873],["L",.5137,.4873],["Q",.4102,.4873,.1143,.417],["L",.1143,.417]]},\u30B3:{w:.9102,c:[["M",.0742,.6401],["L",.0742,.7422],["L",.7891,.7422],["L",.7891,.0029],["L",.0571,.0029],["L",.0571,.105],["L",.6729,.105],["L",.6729,.6401],["L",.0742,.6401]]},\u30FC:{w:.96,c:[["M",.0498,.3423],["L",.0498,.4521],["L",.9097,.4521],["L",.9097,.3423],["L",.0498,.3423]]},\u30D2:{w:.8999,c:[["M",.1138,.1401],["L",.1138,.8042],["L",.2275,.8042],["L",.2275,.4922],["Q",.5132,.5737,.7188,.6973],["L",.7188,.6973],["L",.7866,.605],["Q",.5386,.4673,.2275,.3862],["L",.2275,.3862],["L",.2275,.165],["Q",.2275,.1255,.2549,.1157],["L",.2549,.1157],["Q",.2896,.1035,.4551,.1035],["L",.4551,.1035],["Q",.6279,.1035,.8179,.1211],["L",.8179,.1211],["L",.8179,.0078],["Q",.6382,-.0049,.4692,-.0049],["L",.4692,-.0049],["Q",.2285,-.0049,.1743,.019],["L",.1743,.019],["Q",.1138,.0459,.1138,.1401],["L",.1138,.1401]]},\u4F11:{w:1,c:[["M",.958,.5508],["L",.6909,.5508],["Q",.792,.311,.9878,.1499],["L",.9878,.1499],["L",.9341,.0337],["Q",.7656,.1821,.6704,.4082],["L",.6704,.4082],["L",.6704,-.0952],["L",.5645,-.0952],["L",.5645,.397],["Q",.478,.1777,.3262,.0098],["L",.3262,.0098],["L",.2603,.1157],["Q",.4517,.291,.5435,.5508],["L",.5435,.5508],["L",.2881,.5508],["L",.2881,.6499],["L",.5645,.6499],["L",.5645,.855],["L",.6704,.855],["L",.6704,.6499],["L",.958,.6499],["L",.958,.5508],["M",.248,.6255],["L",.248,.6255],["L",.248,-.0952],["L",.144,-.0952],["L",.144,.416],["Q",.1108,.3579,.0571,.2847],["L",.0571,.2847],["L",.0122,.4009],["Q",.0986,.5176,.1587,.6733],["L",.1587,.6733],["Q",.1895,.7529,.2251,.8716],["L",.2251,.8716],["L",.3242,.8438],["Q",.292,.7339,.248,.6255]]},\u61A9:{w:1,c:[["M",.3179,.5996],["L",.3179,.5229],["L",.4609,.5229],["L",.4609,.2686],["L",.0747,.2686],["L",.0747,.5229],["L",.2207,.5229],["L",.2207,.5996],["L",.0229,.5996],["L",.0229,.6768],["L",.2207,.6768],["L",.2207,.751],["L",.2129,.75],["Q",.1519,.7437,.084,.7397],["L",.084,.7397],["L",.0547,.8125],["Q",.2568,.8247,.416,.8589],["L",.416,.8589],["L",.4639,.7866],["Q",.3999,.7744,.3179,.7627],["L",.3179,.7627],["L",.3179,.6768],["L",.498,.6768],["L",.498,.5996],["L",.3179,.5996],["M",.3657,.3428],["L",.3657,.4497],["L",.1709,.4497],["L",.1709,.3428],["L",.3657,.3428],["M",.519,.7651],["L",.644,.7651],["Q",.6636,.8184,.6719,.8613],["L",.6719,.8613],["L",.7769,.8491],["Q",.7607,.8013,.7437,.7651],["L",.7437,.7651],["L",.9312,.7651],["L",.9312,.269],["L",.519,.269],["L",.519,.7651],["M",.835,.6919],["L",.6143,.6919],["L",.6143,.624],["L",.835,.624],["L",.835,.6919],["M",.835,.5542],["L",.6143,.5542],["L",.6143,.4858],["L",.835,.4858],["L",.835,.5542],["M",.835,.416],["L",.6143,.416],["L",.6143,.3442],["L",.835,.3442],["L",.835,.416],["M",.1318,-.0801],["L",.0308,-.0171],["Q",.0874,.0732,.1147,.1938],["L",.1147,.1938],["L",.2197,.1641],["Q",.1904,.0142,.1318,-.0801],["L",.1318,-.0801],["M",.2969,0],["L",.2969,.1909],["L",.4028,.1909],["L",.4028,.0518],["Q",.4028,.0303,.4087,.0234],["L",.4087,.0234],["Q",.4209,.0098,.5161,.0098],["L",.5161,.0098],["Q",.6226,.0098,.6396,.0195],["L",.6396,.0195],["Q",.6587,.0303,.6626,.1221],["L",.6626,.1221],["L",.77,.0957],["Q",.7656,-.0205,.7373,-.0513],["L",.7373,-.0513],["Q",.7173,-.0732,.6753,-.0771],["L",.6753,-.0771],["Q",.6157,-.0835,.501,-.0835],["L",.501,-.0835],["Q",.355,-.0835,.3242,-.0654],["L",.3242,-.0654],["Q",.2969,-.0498,.2969,0],["L",.2969,0],["M",.9897,.0078],["L",.895,-.0542],["Q",.832,.0845,.7681,.168],["L",.7681,.168],["L",.8579,.2202],["Q",.936,.1191,.9897,.0078],["L",.9897,.0078],["M",.6328,.1328],["L",.5488,.0732],["Q",.4805,.168,.4268,.2192],["L",.4268,.2192],["L",.5039,.2759],["Q",.5747,.2144,.6328,.1328],["L",.6328,.1328]]},\u505C:{w:1,c:[["M",.2319,.6323],["L",.2319,.6323],["L",.2319,-.0952],["L",.1299,-.0952],["L",.1299,.4116],["L",.1201,.3945],["Q",.0903,.3433,.0498,.2837],["L",.0498,.2837],["L",.0068,.3999],["Q",.0708,.4873,.1172,.606],["L",.1172,.606],["Q",.1553,.7036,.1968,.8628],["L",.1968,.8628],["L",.2939,.8379],["Q",.2671,.7305,.2319,.6323],["M",.6655,.855],["L",.6655,.7798],["L",.9478,.7798],["L",.9478,.6958],["L",.2939,.6958],["L",.2939,.7798],["L",.5566,.7798],["L",.5566,.855],["L",.6655,.855],["M",.3647,.6528],["L",.8687,.6528],["L",.8687,.4463],["L",.3647,.4463],["L",.3647,.6528],["M",.7676,.584],["L",.4648,.584],["L",.4648,.5142],["L",.7676,.5142],["L",.7676,.584],["M",.2627,.4009],["L",.9771,.4009],["L",.9771,.2236],["L",.8887,.2236],["L",.8887,.1548],["L",.6787,.1548],["L",.6787,-.002],["Q",.6787,-.0474,.6616,-.0669],["L",.6616,-.0669],["Q",.6411,-.0913,.5801,-.0913],["L",.5801,-.0913],["Q",.5229,-.0913,.4468,-.084],["L",.4468,-.084],["L",.4307,.0098],["Q",.5063,0,.5488,0],["L",.5488,0],["Q",.5674,0,.5713,.0073],["L",.5713,.0073],["Q",.5747,.0132,.5747,.0288],["L",.5747,.0288],["L",.5747,.1548],["L",.3447,.1548],["L",.3447,.2227],["L",.2627,.2227],["L",.2627,.4009],["M",.8779,.2417],["L",.8779,.3198],["L",.3608,.3198],["L",.3608,.2417],["L",.8779,.2417]]},\u6B62:{w:1,c:[["M",.5923,.855],["L",.5923,.5688],["L",.9019,.5688],["L",.9019,.4678],["L",.5923,.4678],["L",.5923,.062],["L",.9751,.062],["L",.9751,-.0391],["L",.0249,-.0391],["L",.0249,.062],["L",.1768,.062],["L",.1768,.606],["L",.2886,.606],["L",.2886,.062],["L",.4771,.062],["L",.4771,.855],["L",.5923,.855]]},\u3042:{w:1,c:[["M",.1162,.6196],["L",.1162,.7158],["L",.3604,.7158],["Q",.3706,.8003,.376,.8369],["L",.376,.8369],["L",.4844,.8257],["L",.4829,.8179],["L",.4795,.7925],["L",.4751,.7598],["L",.4707,.7271],["L",.4692,.7158],["L",.873,.7158],["L",.873,.6196],["L",.458,.6196],["Q",.4565,.603,.4517,.5488],["L",.4517,.5488],["L",.4492,.5176],["L",.4482,.5078],["Q",.5068,.5176,.5679,.5176],["L",.5679,.5176],["Q",.7368,.5176,.8359,.4385],["L",.8359,.4385],["Q",.8618,.4175,.8833,.3857],["L",.8833,.3857],["Q",.9263,.3223,.9263,.2397],["L",.9263,.2397],["Q",.9263,.0928,.8052,.0156],["L",.8052,.0156],["Q",.7261,-.0347,.5859,-.0601],["L",.5859,-.0601],["L",.5391,.0259],["Q",.6675,.0469,.7354,.0928],["L",.7354,.0928],["Q",.8164,.1479,.8164,.2451],["L",.8164,.2451],["Q",.8164,.3081,.7813,.356],["L",.7813,.356],["Q",.7607,.3843,.7261,.4019],["L",.7261,.4019],["Q",.6045,.1899,.4072,.0571],["L",.4072,.0571],["Q",.3438,.0142,.3008,0],["L",.3008,0],["Q",.2583,-.0137,.2178,-.0137],["L",.2178,-.0137],["Q",.1431,-.0137,.1055,.0361],["L",.1055,.0361],["Q",.0742,.0771,.0742,.1484],["L",.0742,.1484],["Q",.0742,.2749,.1699,.3716],["L",.1699,.3716],["Q",.2407,.4434,.3403,.4819],["L",.3403,.4819],["L",.3413,.4951],["Q",.3472,.5791,.3511,.6196],["L",.3511,.6196],["L",.1162,.6196],["M",.3359,.3828],["L",.3359,.3828],["Q",.2676,.3462,.2266,.2915],["L",.2266,.2915],["Q",.1743,.2217,.1743,.1523],["L",.1743,.1523],["Q",.1743,.0752,.23,.0752],["L",.23,.0752],["Q",.2788,.0752,.3501,.1279],["L",.3501,.1279],["Q",.3354,.2261,.3354,.3359],["L",.3354,.3359],["Q",.3354,.3511,.3359,.3828],["M",.4409,.4199],["L",.4409,.4199],["Q",.4399,.3882,.4399,.3623],["L",.4399,.3623],["Q",.4399,.2793,.4473,.2061],["L",.4473,.2061],["Q",.5654,.3159,.6279,.4307],["L",.6279,.4307],["Q",.5967,.4346,.5654,.4346],["L",.5654,.4346],["Q",.5005,.4346,.4409,.4199]]},\u3068:{w:.96,c:[["M",.8511,.085],["L",.8623,-.0239],["Q",.7178,-.0391,.5635,-.0391],["L",.5635,-.0391],["Q",.3359,-.0391,.2446,-.0103],["L",.2446,-.0103],["Q",.1782,.0107,.1396,.0522],["L",.1396,.0522],["Q",.0952,.1006,.0952,.1699],["L",.0952,.1699],["Q",.0952,.2612,.1577,.334],["L",.1577,.334],["Q",.2109,.396,.3291,.457],["L",.3291,.457],["Q",.2617,.6084,.207,.8018],["L",.207,.8018],["L",.3159,.8301],["Q",.3667,.6445,.4233,.502],["L",.4233,.502],["Q",.6113,.5884,.8223,.646],["L",.8223,.646],["L",.855,.5469],["Q",.6235,.4883,.395,.3804],["L",.395,.3804],["Q",.3242,.3467,.2944,.3252],["L",.2944,.3252],["Q",.207,.2612,.207,.1831],["L",.207,.1831],["Q",.207,.1152,.2881,.0884],["L",.2881,.0884],["Q",.3555,.0664,.5293,.0664],["L",.5293,.0664],["Q",.6899,.0664,.8511,.085],["L",.8511,.085]]},\u3054:{w:.9702,c:[["M",.1621,.626],["L",.1621,.7319],["L",.666,.7319],["L",.666,.626],["L",.1621,.626],["M",.8101,.1128],["L",.8252,.001],["Q",.6675,-.0229,.4902,-.0229],["L",.4902,-.0229],["Q",.3081,-.0229,.1978,.0112],["L",.1978,.0112],["Q",.1548,.0244,.1182,.0532],["L",.1182,.0532],["Q",.062,.0981,.062,.1777],["L",.062,.1777],["Q",.062,.2778,.1392,.353],["L",.1392,.353],["L",.2241,.2969],["Q",.1772,.2417,.1772,.1929],["L",.1772,.1929],["Q",.1772,.1382,.2432,.1152],["L",.2432,.1152],["Q",.2783,.1025,.355,.0947],["L",.355,.0947],["Q",.4185,.0879,.4863,.0879],["L",.4863,.0879],["Q",.6577,.0879,.8101,.1128],["L",.8101,.1128],["M",.833,.687],["L",.7578,.6558],["Q",.7212,.7437,.6602,.8271],["L",.6602,.8271],["L",.7349,.854],["Q",.7939,.7749,.833,.687],["L",.833,.687],["M",.9668,.7139],["L",.8931,.6812],["Q",.8589,.7671,.7969,.8521],["L",.7969,.8521],["L",.8691,.877],["Q",.9219,.8135,.9668,.7139],["L",.9668,.7139]]},\u3056:{w:1,c:[["M",.0591,.5518],["L",.0591,.6519],["L",.4541,.6519],["Q",.4199,.7427,.3931,.8276],["L",.3931,.8276],["L",.5,.835],["Q",.5293,.7363,.5659,.6519],["L",.5659,.6519],["L",.9219,.6519],["L",.9219,.5518],["L",.6118,.5518],["Q",.6724,.4272,.7646,.2896],["L",.7646,.2896],["L",.6621,.2407],["Q",.5688,.3813,.4951,.5518],["L",.4951,.5518],["L",.0591,.5518],["M",.8633,.709],["L",.7861,.6919],["Q",.7686,.7554,.7129,.8511],["L",.7129,.8511],["L",.7891,.8652],["Q",.8398,.7856,.8633,.709],["L",.8633,.709],["M",.998,.7241],["L",.9219,.7031],["Q",.9009,.7822,.8511,.8628],["L",.8511,.8628],["L",.9243,.876],["Q",.9707,.8096,.998,.7241],["L",.998,.7241],["M",.7573,.0488],["L",.769,-.0581],["Q",.6719,-.0635,.5972,-.0635],["L",.5972,-.0635],["Q",.394,-.0635,.2979,-.0317],["L",.2979,-.0317],["Q",.124,.0249,.124,.1821],["L",.124,.1821],["Q",.124,.2788,.1841,.3379],["L",.1841,.3379],["L",.2759,.2881],["Q",.2358,.2485,.2358,.1846],["L",.2358,.1846],["Q",.2358,.103,.3237,.0703],["L",.3237,.0703],["Q",.4014,.0415,.5835,.0415],["L",.5835,.0415],["Q",.6606,.0415,.7573,.0488],["L",.7573,.0488]]},\u3044:{w:1,c:[["M",.417,.2881],["L",.5039,.2173],["Q",.4136,-.0483,.3013,-.0483],["L",.3013,-.0483],["Q",.2212,-.0483,.1641,.064],["L",.1641,.064],["Q",.1201,.1509,.1035,.2554],["L",.1035,.2554],["Q",.0835,.3823,.0835,.5815],["L",.0835,.5815],["Q",.0835,.668,.0898,.7671],["L",.0898,.7671],["L",.2046,.7583],["Q",.1982,.6592,.1982,.5698],["L",.1982,.5698],["Q",.1982,.2563,.2568,.1328],["L",.2568,.1328],["Q",.2808,.082,.3018,.082],["L",.3018,.082],["Q",.3154,.082,.3359,.1133],["L",.3359,.1133],["Q",.3779,.1768,.417,.2881],["L",.417,.2881],["M",.9268,.1279],["L",.813,.1011],["Q",.7881,.3071,.752,.4341],["L",.752,.4341],["Q",.708,.5879,.6499,.7158],["L",.6499,.7158],["L",.7539,.7412],["Q",.8345,.5815,.8735,.4336],["L",.8735,.4336],["Q",.9058,.3135,.9268,.1279],["L",.9268,.1279]]},\u307E:{w:.96,c:[["M",.4551,.709],["L",.4551,.832],["L",.563,.832],["L",.563,.709],["L",.8701,.709],["L",.8701,.6162],["L",.563,.6162],["L",.563,.5],["L",.853,.5],["L",.853,.4082],["L",.563,.4082],["L",.563,.2573],["Q",.7368,.1987,.9058,.0811],["L",.9058,.0811],["L",.8481,-.0117],["Q",.7202,.084,.563,.1572],["L",.563,.1572],["Q",.5591,.0737,.5308,.0278],["L",.5308,.0278],["Q",.4814,-.0518,.3364,-.0518],["L",.3364,-.0518],["Q",.2246,-.0518,.1567,-.0098],["L",.1567,-.0098],["Q",.0811,.0371,.0811,.1172],["L",.0811,.1172],["Q",.0811,.2129,.1831,.2588],["L",.1831,.2588],["Q",.2515,.2891,.3608,.2891],["L",.3608,.2891],["Q",.4038,.2891,.4551,.2822],["L",.4551,.2822],["L",.4551,.4082],["L",.1089,.4082],["L",.1089,.5],["L",.4551,.5],["L",.4551,.6162],["L",.0879,.6162],["L",.0879,.709],["L",.4551,.709],["M",.4551,.1724],["L",.4551,.1914],["Q",.397,.2036,.3438,.2036],["L",.3438,.2036],["Q",.2788,.2036,.2383,.1846],["L",.2383,.1846],["Q",.1899,.1616,.1899,.1191],["L",.1899,.1191],["Q",.1899,.0835,.2275,.0615],["L",.2275,.0615],["Q",.2656,.0391,.3291,.0391],["L",.3291,.0391],["Q",.4043,.0391,.4326,.0791],["L",.4326,.0791],["Q",.4551,.1104,.4551,.1724],["L",.4551,.1724]]},\u3057:{w:.8701,c:[["M",.1211,.2358],["L",.1211,.814],["L",.2363,.814],["L",.2363,.2319],["Q",.2363,.0479,.4297,.0479],["L",.4297,.0479],["Q",.5571,.0479,.6387,.1655],["L",.6387,.1655],["Q",.6914,.2412,.7334,.3999],["L",.7334,.3999],["L",.8325,.3398],["Q",.7827,.1636,.7129,.0762],["L",.7129,.0762],["Q",.603,-.0601,.4272,-.0601],["L",.4272,-.0601],["Q",.2437,-.0601,.1685,.0532],["L",.1685,.0532],["Q",.1211,.124,.1211,.2358],["L",.1211,.2358]]},\u305F:{w:1,c:[["M",.063,.584],["L",.063,.6812],["L",.291,.6812],["Q",.3047,.7417,.3218,.8379],["L",.3218,.8379],["L",.4321,.8242],["Q",.4175,.7485,.4009,.6812],["L",.4009,.6812],["L",.7261,.6812],["L",.7261,.584],["L",.3779,.584],["Q",.2803,.1938,.1621,-.063],["L",.1621,-.063],["L",.0542,-.0249],["Q",.1826,.2598,.2681,.584],["L",.2681,.584],["L",.063,.584],["M",.915,.0718],["L",.9272,-.0371],["Q",.8481,-.0474,.7495,-.0474],["L",.7495,-.0474],["Q",.5898,-.0474,.5083,-.02],["L",.5083,-.02],["Q",.4771,-.0093,.4551,.0103],["L",.4551,.0103],["Q",.4121,.0493,.4121,.1099],["L",.4121,.1099],["Q",.4121,.1719,.4521,.2192],["L",.4521,.2192],["L",.5391,.168],["Q",.5239,.1489,.5239,.126],["L",.5239,.126],["Q",.5239,.0864,.5601,.0747],["L",.5601,.0747],["Q",.6152,.0571,.7173,.0571],["L",.7173,.0571],["Q",.8164,.0571,.915,.0718],["L",.915,.0718],["M",.4834,.3501],["L",.4692,.4468],["Q",.6606,.4688,.8882,.4702],["L",.8882,.4702],["L",.8931,.3711],["Q",.6699,.3701,.4834,.3501],["L",.4834,.3501]]},\u975E:{w:1,c:[["M",.3042,.1841],["L",.3042,.1841],["Q",.1763,.1416,.0469,.1182],["L",.0469,.1182],["L",.0171,.2173],["Q",.1904,.2407,.3203,.2808],["L",.3203,.2808],["Q",.3237,.3188,.3252,.3931],["L",.3252,.3931],["L",.0762,.3931],["L",.0762,.4849],["L",.3252,.4849],["L",.3252,.6074],["L",.0581,.6074],["L",.0581,.7002],["L",.3252,.7002],["L",.3252,.855],["L",.4341,.855],["L",.4341,.4331],["Q",.4341,.2935,.4248,.2261],["L",.4248,.2261],["Q",.4092,.1162,.3496,.0396],["L",.3496,.0396],["Q",.2861,-.0415,.1763,-.0991],["L",.1763,-.0991],["L",.1011,-.0151],["Q",.2212,.0347,.2837,.1387],["L",.2837,.1387],["Q",.2964,.1597,.3042,.1841],["M",.6753,.855],["L",.6753,.7002],["L",.9512,.7002],["L",.9512,.6074],["L",.6753,.6074],["L",.6753,.4761],["L",.9199,.4761],["L",.9199,.3853],["L",.6753,.3853],["L",.6753,.25],["L",.9751,.25],["L",.9751,.1558],["L",.6753,.1558],["L",.6753,-.0952],["L",.5654,-.0952],["L",.5654,.855],["L",.6753,.855]]},\u5E38:{w:1,c:[["M",.5488,.855],["L",.5488,.7212],["L",.6504,.7212],["Q",.6973,.792,.7227,.8491],["L",.7227,.8491],["L",.8286,.8159],["Q",.8027,.772,.7651,.7212],["L",.7651,.7212],["L",.9468,.7212],["L",.9468,.5112],["L",.8398,.5112],["L",.8398,.6392],["L",.1587,.6392],["L",.1587,.5112],["L",.0518,.5112],["L",.0518,.7212],["L",.23,.7212],["Q",.2026,.7676,.1646,.812],["L",.1646,.812],["L",.2646,.8472],["Q",.3042,.7954,.3408,.7212],["L",.3408,.7212],["L",.4448,.7212],["L",.4448,.855],["L",.5488,.855],["M",.1919,.5771],["L",.8047,.5771],["L",.8047,.3501],["L",.5498,.3501],["L",.5498,.2778],["L",.9048,.2778],["L",.9048,.0562],["Q",.9048,.0146,.8804,-.0029],["L",.8804,-.0029],["Q",.8569,-.02,.8003,-.02],["L",.8003,-.02],["Q",.752,-.02,.6758,-.0142],["L",.6758,-.0142],["L",.6587,.0791],["Q",.7246,.0688,.77,.0688],["L",.77,.0688],["Q",.7896,.0688,.7944,.0752],["L",.7944,.0752],["Q",.7988,.0806,.7988,.0938],["L",.7988,.0938],["L",.7988,.1958],["L",.5498,.1958],["L",.5498,-.0952],["L",.4438,-.0952],["L",.4438,.1958],["L",.2124,.1958],["L",.2124,-.0259],["L",.1035,-.0259],["L",.1035,.2778],["L",.4438,.2778],["L",.4438,.3501],["L",.1919,.3501],["L",.1919,.5771],["M",.7017,.5054],["L",.2925,.5054],["L",.2925,.4219],["L",.7017,.4219],["L",.7017,.5054]]},\u53E3:{w:1,c:[["M",.1079,.7632],["L",.8931,.7632],["L",.8931,-.0469],["L",.7832,-.0469],["L",.7832,.0278],["L",.2178,.0278],["L",.2178,-.0459],["L",.1079,-.0459],["L",.1079,.7632],["M",.7832,.666],["L",.2178,.666],["L",.2178,.1279],["L",.7832,.1279],["L",.7832,.666]]}};var A={blue:"#0062b8",deep:"#003a75",night:"#0a2347",yellow:"#ffb800",red:"#d0121f",green:"#008a52",white:"#f6f5f1",black:"#17181a",wood:"#e6b374",steel:"#c9d0d6",brown:"#4a2a10",sky:"#8fc6ea"},un=Math.PI*2,xe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),zt=(n,t,e)=>n+(t-n)*e,le=(n,t=0,e=1)=>(n=xe((n-t)/(e-t)),n*n*(3-2*n)),Tn=n=>1-(1-xe(n))**3,Xi=n=>xe(n)**2,vs=n=>(n=xe(n),1+2.4*(n-1)**3+1.4*(n-1)**2),Ne=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7+1.3)*43758.5453;return e-Math.floor(e)},Aa={glare:{value:new Se(0,0,6,0)}},Jc=new Map,Hi=n=>n.isColor?n:(Jc.has(n)||Jc.set(n,new $t(n)),Jc.get(n)),ri=(n,t,e)=>new $t().lerpColors(Hi(n),Hi(t),xe(e)),qg=`
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 hexc(vec2 p){vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);return vec3(.5-max(dot(q,vec2(.5,.8660254)),q.x),p-g);}
`,Yg=`
attribute vec4 iCut;attribute vec4 iOrg;
varying float vD;varying vec2 vLim;varying vec3 vCapN;varying vec3 vLoc;varying vec3 vWp;varying vec4 vOrg;varying float vNz;varying float vGlow;varying float vDet;`,Zg=`
{vec2 cd=vec2(cos(iCut.x),sin(iCut.x));vD=dot(position.xy,cd);vLim=iCut.yz;vGlow=iCut.w;
mat3 im=mat3(instanceMatrix);vec3 sc=vec3(length(im[0]),length(im[1]),length(im[2]));
vLoc=position*sc+iOrg.xyz;vOrg=iOrg;vNz=abs(normal.z);vDet=determinant(im);
vCapN=normalize((viewMatrix*vec4(mat3(modelMatrix)*im*vec3(cd,0.),0.)).xyz);
vWp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;}`,Jg=`
varying float vD;varying vec2 vLim;varying vec3 vCapN;varying vec3 vLoc;varying vec3 vWp;varying vec4 vOrg;varying float vNz;varying float vGlow;varying float vDet;uniform vec4 uGlare;${qg}`,$g={enamel:"diffuseColor.rgb*=mix(.82,1.,smoothstep(.2,.6,vNz));",sheet:`{vec3 hx=hexc(vLoc.xy*4.6);float hc=h1(vec3(floor(hx.yz*7.),3.));float aa=fwidth(vLoc.x)*4.6;
float ed=smoothstep(.0,.05+aa,hx.x);float vis=1.-smoothstep(.12,.4,aa);
diffuseColor.rgb*=mix(1.,mix(1.09,.97+.06*hc,ed),vis);
float gd=distance(vWp.xy,uGlare.xy)/uGlare.z;diffuseColor.rgb+=diffuseColor.rgb*uGlare.w*exp(-gd*gd)*mix(1.,.55+.9*hc,vis);
diffuseColor.rgb=mix(vec3(.62,.65,.68),diffuseColor.rgb,smoothstep(.3,.7,vNz));}`,wood:`{vec3 p=vLoc;float wb=ns(p*vec3(.22,.8,.8)+vOrg.w);
float r=length(vec2(p.y+2.1+vOrg.w*.7,p.z*1.1+1.7))+.42*wb;float q=fract(r*2.6);
float lt=smoothstep(.02,.5,q)*(1.-smoothstep(.93,1.,q));float fb=ns(p*vec3(1.1,34.,34.));
vec3 base=diffuseColor.rgb;diffuseColor.rgb=mix(base*vec3(.70,.60,.50),base*1.07,lt)*(.94+.12*fb);}`,steel:"{float br=ns(vec3(vLoc.x*1.2,vLoc.y*46.,1.));diffuseColor.rgb*=.86+.2*br;}"},Jd="if(vD<vLim.x||vD>vLim.y)discard;",Kg="if(vDet<0.)normal=-normal;if(gl_FrontFacing==(vDet<0.))normal=dot(vCapN,normalize(vViewPosition))<0.?-vCapN:vCapN;",Y0=n=>{let t={enamel:{roughness:.42,metalness:0},sheet:{roughness:.5,metalness:0},wood:{roughness:.78,metalness:0},steel:{roughness:.34,metalness:.75}}[n],e=new Oi({color:"#fff",side:Xe,envMapIntensity:{steel:1.25,sheet:.16,wood:.22,enamel:.3}[n],...t});return e.shadowSide=Xe,e.onBeforeCompile=i=>{i.uniforms.uGlare=Aa.glare,i.vertexShader=i.vertexShader.replace("#include <common>","#include <common>"+Yg).replace("#include <begin_vertex>","#include <begin_vertex>"+Zg),i.fragmentShader=i.fragmentShader.replace("#include <common>","#include <common>"+Jg).replace("#include <clipping_planes_fragment>",Jd).replace("#include <color_fragment>",`#include <color_fragment>
`+$g[n]).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Kg).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vGlow;`)},e.customProgramCacheKey=()=>"zaag-"+n,e},Kc=new nr({depthPacking:Ac,side:Xe});Kc.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iCut;varying float vD;varying vec2 vLim;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=dot(position.xy,vec2(cos(iCut.x),sin(iCut.x)));vLim=iCut.yz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vD;varying vec2 vLim;`).replace("#include <clipping_planes_fragment>",Jd)};Kc.customProgramCacheKey=()=>"zaag-depth";var jg={enamel:Y0("enamel"),sheet:Y0("sheet"),wood:Y0("wood"),steel:Y0("steel")},Wi=new Di,qi=new ln(22,16/9,.5,400),xn=new fa("#fff",2.1);xn.castShadow=!0;xn.shadow.mapSize.set(2048,2048);xn.shadow.bias=-4e-4;xn.shadow.normalBias=.02;xn.shadow.radius=2.2;var jc=new ua("#ffffff","#c9d3e0",.62);Wi.add(xn,xn.target,jc);var t5=[0,-1e4,1e4],$c=class{constructor(t,e,i,s){this.src=t,this.kind=e,this.cast=s,this.n=0,this.make(i)}make(t){let e=this.src.clone(),i=this.mesh;this.cap=t,this.cut=new _i(new Float32Array(t*4),4).setUsage(Si),this.org=new _i(new Float32Array(t*4),4).setUsage(Si),e.setAttribute("iCut",this.cut),e.setAttribute("iOrg",this.org);let s=this.mesh=new $r(e,jg[this.kind],t);s.instanceColor=new _i(new Float32Array(t*3),3).setUsage(Si),s.instanceMatrix.setUsage(Si),s.castShadow=this.cast,s.receiveShadow=!0,s.frustumCulled=!1,s.customDepthMaterial=Kc,i&&(s.instanceMatrix.array.set(i.instanceMatrix.array),s.instanceColor.array.set(i.instanceColor.array),this.cut.array.set(this.oldCut),this.org.array.set(this.oldOrg),Wi.remove(i),i.geometry.dispose(),i.dispose()),this.oldCut=this.cut.array,this.oldOrg=this.org.array,Wi.add(s)}put(t,e,i=t5,s,r=0){this.n>=this.cap&&this.make(this.cap*2);let a=this.n++,o=Hi(e);t.toArray(this.mesh.instanceMatrix.array,a*16),o.toArray(this.mesh.instanceColor.array,a*3);let l=this.cut.array,c=this.org.array;l[a*4]=i[0],l[a*4+1]=i[1],l[a*4+2]=i[2],l[a*4+3]=r,c[a*4]=s?s[0]:0,c[a*4+1]=s?s[1]:0,c[a*4+2]=s?s[2]:0,c[a*4+3]=s&&s[3]||0}flush(){let t=this.mesh;if(t.count=this.n,t.visible=this.n>0,this.n)for(let e of[t.instanceMatrix,t.instanceColor,this.cut,this.org])e.needsUpdate=!0;this.n=0}},pr=new Map,Wt=(n,t,e,i=16,s=!0)=>pr.set(n,new $c(e,t,i,s)),e5=n=>pr.has(n),$d=()=>pr.forEach(n=>n.flush()),xs=[new me],bi=new me,Kd=new me,Li=0,wa=n=>xs[Li].multiply(n),Q={reset(){Li=0,xs[0].identity()},at(n){Li++,(xs[Li]||=new me).copy(xs[Li-1]),n(),Li--},tr:(n,t=0,e=0)=>wa(bi.makeTranslation(n,t,e)),rz:n=>wa(bi.makeRotationZ(n)),rx:n=>wa(bi.makeRotationX(n)),ry:n=>wa(bi.makeRotationY(n)),sc:(n,t=n,e=n)=>wa(bi.makeScale(n,t,e)),get m(){return xs[Li]}},Ta=0,ys=(n,t)=>{let e=Ta;Ta=n,t(),Ta=e},lt=(n,t,e,i)=>pr.get(n).put(xs[Li],t,e,i,Ta),de=(n,t,e,i,s,r,a,o,l,c=0,h)=>{bi.makeRotationZ(c).setPosition(t,e,i).multiply(Kd.makeScale(s,r,a)).premultiply(xs[Li]),pr.get("box-"+n).put(bi,o,h,l||[t,e,i,0],Ta)},rn=n=>new nn(n.map(([t,e])=>new at(t,e))),mr=n=>{let t=new sr;return n(t),t.toShapes()},jt=(n,t,e=.03,i=0,s=18,r=2)=>{let a=new la(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:r,curveSegments:s});return a.translate(0,0,i+e),a},dn=(n,t,e,i=0,s=0)=>{let r=new nn,a=i-n/2,o=s-t/2;return r.moveTo(a+e,o).lineTo(a+n-e,o).absarc(a+n-e,o+e,e,-Math.PI/2,0).lineTo(a+n,o+t-e).absarc(a+n-e,o+t-e,e,0,Math.PI/2).lineTo(a+e,o+t).absarc(a+e,o+t-e,e,Math.PI/2,Math.PI).lineTo(a,o+e).absarc(a+e,o+e,e,Math.PI,Math.PI*1.5),r},wi=(n,t=0,e=0,i=0)=>{let s=new nn().absarc(e,i,n,0,un);return t&&s.holes.push(new en().absarc(e,i,t,0,un,!0)),s},Yi=(n,t,e=t)=>{let i=new nn,s=Math.asin(xe((t-e)/n,-1,1));return i.absarc(0,0,t,s,Math.PI-s).absarc(0,-n,e,Math.PI-s,un+s),i};for(let n of["enamel","sheet","wood","steel"])Wt("box-"+n,n,new kn(1,1,1),64);Wt("log","wood",new js(1,1,1,72).rotateZ(Math.PI/2),6);Wt("bark","enamel",new js(1.035,1.035,1,72,1,!0).rotateZ(Math.PI/2),6);Wt("wall","sheet",new vi(1,1),2,!1);var n5=n=>{let t=new sr,e=fr[n].c.filter(([s,r,a],o,l)=>{if(s!=="L"||l[o+1]?.[0]!=="Z")return!0;let c=l.slice(0,o).findLast(h=>h[0]==="M");return Math.hypot(c[1]-r,c[2]-a)>1e-4});for(let[s,...r]of e)s==="M"?t.moveTo(r[0],r[1]):s==="L"?t.lineTo(r[0],r[1]):s==="Q"?t.quadraticCurveTo(...r):s==="C"&&t.bezierCurveTo(...r);let i=n.charCodeAt(0)>767;return jt(t.toShapes(!0),i?.05:.14,0,0,8)},i5=n=>{let t="g-"+n;return!e5(t)&&fr[n].c.length&&Wt(t,"enamel",n5(n),6),t},Zi=(n,t=0)=>[...n].reduce((e,i)=>e+fr[i].w+t,-t),gr=.7,fn=(n,t,e,{align:i=.5,sp:s=0,cut:r,each:a}={})=>{let o=-Zi(n,s)*i,l=0;for(let c of n){let h=fr[c].w,d=o,u=l++;if(fr[c].c.length){let f=i5(c),m=r&&[r[0],r[1]/t-d*Math.cos(r[0]),r[2]/t-d*Math.cos(r[0])];Q.at(()=>{Q.sc(t),Q.tr(d),a&&a(u,h),lt(f,typeof e=="function"?e(u):e,m)})}o+=h+s}},Z0=(n,t)=>{let e=[-1e3,...n,1e3];for(let i=0;i+1<e.length;i++)t(i,e[i],e[i+1])},Me=(n,{x:t=0,y:e=0,z:i=-1.2,rz:s=0,glow:r=0}={})=>{bi.makeRotationZ(s).setPosition(t,e,i).multiply(Kd.makeScale(140,90,1)),pr.get("wall").put(bi,n,void 0,[0,0,0,0],r)};function jd(n){let t=new Di,e=new kn(1,1,1),i=new hr(n);t.background=new $t("#3c4148");for(let[s,r,a,o,l,c,h]of[[-6,7,7,7,3,.2,7],[7,2,6,1.4,9,.2,5],[0,-8,3,16,.2,8,.7],[0,0,12,1,8,.2,2.2],[-9,-1,2,.2,6,3,2.5]]){let d=new ke(e,new Ks({color:new $t(h,h,h),side:Xe}));d.position.set(s,r,a),d.scale.set(o,l,c),t.add(d)}Wi.environment=i.fromScene(t,.03).texture}var An={torso:1.75,up:1.12,fore:1.1,thigh:1.45,shin:1.45},qe=An.thigh+An.shin;Wt("torso","enamel",jt(Yi(An.torso,.66,.5),.3,.05),24);Wt("up","enamel",jt(Yi(An.up,.27,.25),.22,.04,0,9,1),48);Wt("fore","enamel",jt(Yi(An.fore,.25,.23),.22,.04,0,9,1),48);Wt("thigh","enamel",jt(Yi(An.thigh,.36,.31),.24,.045,0,9,1),48);Wt("shin","enamel",jt(Yi(An.shin,.31,.27),.24,.045,0,9,1),48);Wt("head","enamel",jt(wi(.66),.3,.05,0,28),24);var sf=n=>{n.moveTo(-.62,.2),n.lineTo(.62,.2),n.quadraticCurveTo(.74,.2,.72,.06),n.lineTo(.68,-.12),n.quadraticCurveTo(.64,-.3,.46,-.3),n.lineTo(.3,-.3),n.quadraticCurveTo(.16,-.3,.1,-.17),n.quadraticCurveTo(0,-.02,-.1,-.17),n.quadraticCurveTo(-.16,-.3,-.3,-.3),n.lineTo(-.46,-.3),n.quadraticCurveTo(-.64,-.3,-.68,-.12),n.lineTo(-.72,.06),n.quadraticCurveTo(-.74,.2,-.62,.2)},tf=n=>t=>{t.moveTo(n*.1,.11),t.lineTo(n*.56,.11),t.quadraticCurveTo(n*.64,.11,n*.62,.02),t.lineTo(n*.59,-.11),t.quadraticCurveTo(n*.56,-.21,n*.45,-.21),t.lineTo(n*.31,-.21),t.quadraticCurveTo(n*.22,-.21,n*.17,-.12),t.lineTo(n*.05,.02),t.quadraticCurveTo(n*.03,.11,n*.1,.11)};Wt("gogFrame","enamel",jt(mr(sf),.16,.025,0,14),12);Wt("gogLens","enamel",jt([...mr(tf(1)),...mr(tf(-1))],.05,.008,.14,14),12);Wt("gogShine","enamel",jt([rn([[-.5,.09],[-.38,.09],[-.48,-.19],[-.55,-.12]]),rn([[.14,.09],[.26,.09],[.16,-.1],[.08,.02]])],.02,0,.19),12);Wt("gogSide","enamel",jt(dn(.5,.5,.14,.5,-.04),.2,.03,0,6,1),24);Wt("gogSideLens","enamel",jt(dn(.26,.3,.09,.56,-.04),.04,.006,.19,5,1),24);Wt("strap","enamel",jt(dn(1.1,.17,.05,-.08,-.02),.05,.01,.29,4,1),24);var xr=(n=A.blue,t=A.deep,e=A.white)=>{lt("gogFrame",n),lt("gogLens",t),lt("gogShine",e)},Ea=(n,t,e,i,s,r)=>Q.at(()=>{Q.tr(t,e,s),Q.rz(i),lt(n,r)}),ef=(n,t,e,i,s,r,a)=>{let o=e-n,l=i-t,c=xe(Math.hypot(o,l),Math.abs(s-r)+.02,s+r-.002),h=Math.atan2(l,o)+Math.PI/2,d=Math.acos(xe((s*s+c*c-r*r)/(2*s*c),-1,1))*a,u=h+d,f=n+Math.sin(u)*s,m=t-Math.cos(u)*s;return[u,f,m,Math.atan2(t+Math.sin(h-Math.PI/2)*c-m,n+Math.cos(h-Math.PI/2)*c-f)+Math.PI/2]};function ve({x:n=0,y:t=qe+.27,lean:e=0,head:i=0,look:s=1,near:r,far:a,fl:o=[-.6,.27],fr:l=[.6,.27],elbow:c=-1,elbow2:h=c,knee:d=1,knee2:u=d,c:f=A.white,gogs:m=A.yellow,glass:x=A.black,front:_=!1,hold:p}){let M=n-Math.sin(e)*An.torso,w=t+Math.cos(e)*An.torso,v=r||[M+.5,w-1.9],T=a||[M-.5,w-1.9],L=Hi(f).clone().multiplyScalar(.93),g=(I,R,P,O,D)=>{let[F,H,q,z]=ef(M,w-.12,I,R,An.up,An.fore,D);Ea("up",M,w-.12,F,P,O),Ea("fore",H,q,z,P+.02,O)},b=(I,R,P,O,D)=>{let[F,H,q,z]=ef(n,t,I,R,An.thigh,An.shin,D);Ea("thigh",n,t,F,P,O),Ea("shin",H,q,z,P+.02,O)};return g(T[0],T[1],-.62,L,h),b(o[0],o[1],-.46,L,u),b(l[0],l[1],-.16,f,d),Ea("torso",M,w,e,0,f),Q.at(()=>{Q.tr(M,w,.02),Q.rz(e*.6+i),Q.tr(0,1.42,0),lt("head",f),m&&(_?(Q.tr(0,.04,.29),xr(m,x)):(Q.sc(s,1,1),lt("strap",m),Q.tr(0,0,.16),lt("gogSide",m),lt("gogSideLens",x)))}),p&&Q.at(()=>{Q.tr(v[0],v[1],.36),p()}),g(v[0],v[1],.66,f,c),[M,w]}var eh=(n,t,e,i,s=0)=>{let r=[],a=(t-n)/e;for(let o=0;o<e;o++)r.push([n+o*a,s],[n+(o+.16)*a,s-i]);return r.push([t,s]),r};Wt("handBlade","steel",jt(rn([...eh(.25,4.9,22,.24),[4.9,.52],[.25,1.18]]),.07,.008,0,1,1),12);var s5=n=>{n.moveTo(.62,1.28),n.lineTo(-.42,1.36),n.quadraticCurveTo(-1.02,1.3,-.96,.8),n.lineTo(-.78,.02),n.quadraticCurveTo(-.7,-.34,-.36,-.34),n.lineTo(.1,-.28),n.quadraticCurveTo(.42,-.2,.46,.1),n.lineTo(.62,.3),n.closePath?.()},rf=mr(s5);rf[0].holes.push(new en(dn(.42,.86,.17,-.28,.5).getPoints(8)));Wt("handGrip","enamel",jt(rf,.2,.04,0,6,1),12);Wt("rivet","steel",jt(wi(.075),.04,.01,0,8,1),48);var Pn=(n=A.yellow)=>Q.at(()=>{Q.tr(.28,-.5,0),lt("handBlade",A.steel),Q.tr(0,0,-.065),lt("handGrip",n);for(let t of[.42,.98])Q.at(()=>{Q.tr(.42,t,.19),lt("rivet",A.steel)})}),Ss=9.4;Wt("longBlade","steel",jt(rn([...eh(-Ss/2,Ss/2,34,.3),[Ss/2,.5],[0,.95],[-Ss/2,.5]]),.08,.01),4);Wt("longGrip","wood",jt(Yi(1.5,.15),.3,.05),8);var af=()=>{lt("longBlade",A.steel);for(let n of[-1,1])Q.at(()=>{Q.tr(n*Ss/2,1.6,-.1),lt("longGrip",A.wood)})},of=(n,t,e)=>{let i=[];for(let r=0;r<n;r++){let a=r/n*un,o=(r+.72)/n*un,l=(r+.8)/n*un;i.push([Math.cos(a)*(t-e),Math.sin(a)*(t-e)],[Math.cos(o)*(t-e*.25),Math.sin(o)*(t-e*.25)],[Math.cos(l)*t,Math.sin(l)*t],[Math.cos(l)*(t-e*.9),Math.sin(l)*(t-e*.9)])}let s=rn(i);s.holes.push(new en().absarc(0,0,t*.12,0,un,!0));for(let r=0;r<4;r++)s.holes.push(new en().absarc(Math.cos(r*un/4)*t*.52,Math.sin(r*un/4)*t*.52,t*.07,0,un,!0));return s};for(let n of[8,16,24])Wt("disc"+n,"steel",jt(of(n,1,n===8?.3:n===16?.18:.13),.05,.006,0,10),8);Wt("csBody","enamel",jt([dn(1.9,1.15,.3,0,0)],.42,.06),6);var lf=dn(1.7,.95,.4,.1,.72);lf.holes.push(new en(dn(1.3,.55,.24,.1,.72).getPoints(8)));Wt("csGrip","enamel",jt(lf,.2,.04),6);Wt("csBar","steel",jt(Yi(3.5,.32),.08,.01),6);Wt("csCord","enamel",jt(dn(.5,.16,.08),.16,.03),6);var vr=(n,t=A.yellow)=>{Q.at(()=>{Q.tr(1,-.05,.1),Q.rz(Math.PI/2),lt("csBar",A.steel)});let e=3.5,i=.36,s=2*e+un*i,r=30;for(let a=0;a<r;a++){let o=((a+n)/r%1+1)%1*s,l,c,h;o<e?[l,c,h]=[o,i,0]:o<e+Math.PI*i?[l,c,h]=[e+Math.sin((o-e)/i)*i,Math.cos((o-e)/i)*i,-(o-e)/i]:o<2*e+Math.PI*i?[l,c,h]=[2*e+Math.PI*i-o,-i,Math.PI]:[l,c,h]=[-Math.sin((o-2*e-Math.PI*i)/i)*i,-Math.cos((o-2*e-Math.PI*i)/i)*i,Math.PI-(o-2*e-Math.PI*i)/i],de("enamel",1+l,-.05+c,.14,a%2?.2:.14,a%2?.16:.09,.14,A.black,null,h)}lt("csGrip",A.black),lt("csBody",t),Q.at(()=>{Q.tr(-.25,0,.4),Q.sc(.36,.36,.5),lt("head",A.black)})},Ms=48,J0=new kn(1,1,.07,Ms,1,1),ai=new ke(J0,new Oi({color:"#dfe6ea",metalness:.75,roughness:.3,envMapIntensity:1.5,side:Xe}));ai.castShadow=!0;ai.frustumCulled=!1;ai.visible=!1;var th=J0.attributes.position.array.slice();function cf(n,t,e,i,s){let r=J0.attributes.position,a=[[0,0,0]],o=0,l=0,c=0;for(let h=1;h<=Ms;h++){let d=h/Ms;o+=(zt(e,i,d*d*(3-2*d))+s*Math.sin(d*5))/Ms,l+=Math.cos(o)*t/Ms,c+=Math.sin(o)*t/Ms,a.push([l,c,o])}for(let h=0;h<r.count;h++){let d=th[h*3]+.5,[u,f,m]=a[Math.round(d*Ms)],x=zt(1.25,.55,d)*(th[h*3+1]+.5)*.8;r.setXYZ(h,u-Math.sin(m)*x,f+Math.cos(m)*x,th[h*3+2])}return r.needsUpdate=!0,J0.computeVertexNormals(),ai.matrixAutoUpdate=!1,ai.matrix.copy(n),ai.matrixWorldNeedsUpdate=!0,ai.visible=!0,a}var Ra=260,_r=new Cn,hf=new Float32Array((Ra+1)*12),uf=new Float32Array((Ra+1)*12),df=[];for(let n=0;n<Ra;n++){let t=n*4;df.push(t,t+4,t+1,t+1,t+4,t+5,t+2,t+6,t+3,t+3,t+6,t+7)}_r.setAttribute("position",new pn(hf,3).setUsage(Si));_r.setAttribute("normal",new pn(uf,3).setUsage(Si));_r.setIndex(df);var yr=new ke(_r,new Oi({color:A.red,roughness:.5,envMapIntensity:.3,side:Xe}));yr.receiveShadow=!0;yr.frustumCulled=!1;function ff(n,t,e,i){for(let s=0;s<=Ra;s++){let r=zt(t,e,s/Ra),a=n(r),o=(n(r+.02)-n(r-.02))/.04,l=Math.hypot(o,1);hf.set([r,a-14,i,r,a,i,r,a,i,r,a,-1.1],s*12),uf.set([0,0,1,0,0,1,-o/l,1/l,0,-o/l,1/l,0],s*12)}_r.attributes.position.needsUpdate=_r.attributes.normal.needsUpdate=!0,yr.visible=!0}var nh=(n,t)=>{let e=new nn;return[90,210,330].map(s=>[Math.cos(s*Math.PI/180)*(n-2*t),Math.sin(s*Math.PI/180)*(n-2*t)]).forEach(([s,r],a)=>e.absarc(s,r,t,(30+a*120)*Math.PI/180,(150+a*120)*Math.PI/180)),e};Wt("s-disc","sheet",jt(wi(1),.1,.015,0,64),16);Wt("s-rim","enamel",jt(wi(1.07),.08,.015,0,64),16);Wt("s-tri","sheet",jt(nh(1.3,.13),.1,.015,0,14),16);var pf=nh(1.22,.11);pf.holes.push(new en(nh(.92,.07).getPoints(14)));Wt("s-triB","enamel",jt(pf,.03,0,.1,14),16);Wt("s-bang","enamel",jt([rn([[-.11,.42],[.11,.42],[.06,-.1],[-.06,-.1]]),wi(.095,0,0,-.27)],.03,0,.1),16);Wt("s-bolt","enamel",jt(rn([[.12,.5],[-.16,.02],[.02,.05],[-.1,-.24],[-.17,-.2],[-.07,-.42],[.1,-.22],[.02,-.23],[.18,.18],[0,.14]]),.03,0,.1),16);Wt("s-blade","enamel",jt(of(8,.42,.13),.03,0,.1),16);var r5=[[-.72,.12],[.72,.12],[.72,-.12],[-.72,-.12]].map(([n,t])=>[(n+t)*Math.SQRT1_2,(t-n)*Math.SQRT1_2]);Wt("s-ring","enamel",jt([wi(.98,.76),rn(r5)],.03,0,.14,48),16);Wt("s-stop","enamel",jt(dn(1.3,.36,.02),.03,0,.1),16);Wt("s-saw","enamel",jt([rn([...eh(-.36,.62,7,.1,-.12),[.62,0],[-.36,.16]]),(()=>{let n=dn(.34,.42,.1,-.46,.04);return n.holes.push(new en(dn(.14,.22,.05,-.48,.04).getPoints(6))),n})()],.03,0,.1),16);Wt("s-face","enamel",jt([wi(.42,0,0,.12),(()=>{let n=new nn;return n.moveTo(-.62,-.72).quadraticCurveTo(-.6,-.36,-.2,-.38).lineTo(.2,-.38).quadraticCurveTo(.6,-.36,.62,-.72).quadraticCurveTo(.3,-.93,0,-.93).quadraticCurveTo(-.3,-.93,-.62,-.72),n})()],.03,0,.1,32),16);Wt("s-gog","enamel",jt(mr(sf).map(n=>rn(n.getPoints(8).map(t=>[t.x*.6,t.y*.6+.15]))),.03,0,.14),16);Wt("s-ears","enamel",jt([dn(.16,.34,.07,-.43,.08),dn(.16,.34,.07,.43,.08),(()=>{let n=new nn;return n.absarc(0,.14,.56,0,Math.PI).absarc(0,.14,.48,Math.PI,0,!0),n})()],.03,0,.14,24),16);Wt("s-cup","enamel",jt([rn([[-.36,.3],[.26,.3],[.16,-.42],[-.26,-.42]]),wi(.2,.11,.28,.04)],.03,0,.1),16);var a5={bril:n=>(lt("s-rim",A.white,n),lt("s-disc",A.blue,n),lt("s-face",A.white,n),lt("s-gog",A.blue,n)),oor:n=>(lt("s-rim",A.white,n),lt("s-disc",A.blue,n),lt("s-face",A.white,n),lt("s-ears",A.blue,n)),let:n=>(lt("s-tri",A.yellow,n),lt("s-triB",A.black,n),lt("s-bang",A.black,n)),bolt:n=>(lt("s-tri",A.yellow,n),lt("s-triB",A.black,n),lt("s-bolt",A.black,n)),blade:n=>(lt("s-tri",A.yellow,n),lt("s-triB",A.black,n),lt("s-blade",A.black,n)),nosaw:n=>(lt("s-disc",A.white,n),lt("s-saw",A.black,n),lt("s-ring",A.red,n)),nocup:n=>(lt("s-disc",A.white,n),lt("s-cup",A.black,n),lt("s-ring",A.red,n)),stop:n=>(lt("s-rim",A.white,n),lt("s-disc",A.red,n),lt("s-stop",A.white,n)),blank:n=>(lt("s-rim",A.white,n),lt("s-disc",A.blue,n))},$0=["let","nosaw","bril","bolt","stop","oor","blade","nocup"],mf=(n,t)=>a5[n](t),nf=new Map,ih=(n,t,e,i=.18,s)=>{let r=`p-${n}-${t}-${i}`;nf.has(r)||(Wt(r,"sheet",jt(dn(n,t,i),.12,.018),6),nf.set(r,1)),lt(r,e,s)},gf=(n,t,e=.12)=>{for(let[i,s]of[[-1,1],[1,1],[-1,-1],[1,-1]])Q.at(()=>{Q.tr(i*n/2,s*t/2,e),lt("rivet",A.steel)})},_f=(n=A.white)=>Q.at(()=>{Q.sc(.9,.9,3),lt("s-cup",n)});var yh={};Hf(yh,{cliff:()=>dh,counting:()=>M5,crowd:()=>_5,dawn:()=>mh,digits:()=>d5,droste:()=>gh,endcard:()=>vh,env:()=>al,finale:()=>_h,intro:()=>ph,lights:()=>Ae,macro:()=>m5,multiply:()=>y5,night:()=>Na,outro:()=>xh,pause:()=>ol,ride:()=>p5,run:()=>Tf,signs:()=>f5,stairs:()=>u5,stick:()=>g5,title:()=>x5,visor:()=>v5,wave:()=>ll});var Dn={kicks:[[9.6,32,0,1,29,0],[9.9,33,0,1,29,0],[10.2,34,0,1,29,0],[10.5,35,0,1,29,0],[10.8,36,0,1,29,0],[11.1,37,0,1,29,0],[11.4,38,0,1,29,0],[11.7,39,0,1,29,0],[12,40,0,1,29,0],[12.3,41,0,1,29,0],[12.6,42,0,1,29,0],[12.9,43,0,1,29,0],[13.2,44,0,1,29,0],[13.5,45,0,1,29,0],[13.8,46,0,1,29,0],[14.1,47,0,1,29,0],[14.4,48,0,1,29,1],[14.7,49,0,1,29,1],[15,50,0,1,29,1],[15.3,51,0,1,29,1],[15.6,52,0,2,29,2],[15.75,52,1,2,29,2],[15.9,53,0,2,29,2],[16.05,53,1,2,29,2],[16.2,54,0,2,29,2],[16.35,54,1,2,29,2],[16.5,55,0,2,29,2],[16.65,55,1,2,29,2],[16.8,56,0,3,29,2],[16.9,56,1,3,29,2],[17,56,2,3,29,2],[17.1,57,0,3,29,2],[17.2,57,1,3,29,2],[17.3,57,2,3,29,2],[17.4,58,0,3,29,2],[17.5,58,1,3,29,2],[17.6,58,2,3,29,2],[17.7,59,0,3,29,2],[17.8,59,1,3,29,2],[17.9,59,2,3,29,2],[18,60,0,4,29,2],[18.075,60,1,4,29,2],[18.15,60,2,4,29,2],[18.225,60,3,4,29,2],[18.3,61,0,4,29,2],[18.375,61,1,4,29,2],[18.45,61,2,4,29,2],[18.525,61,3,4,29,2],[19.2,64,0,1,29,1],[19.5,65,0,2,29,2],[19.65,65,1,2,29,2],[19.8,66,0,3,29,2],[19.9,66,1,3,29,2],[20,66,2,3,29,2],[20.1,67,0,4,29,2],[20.175,67,1,4,29,2],[20.25,67,2,4,29,2],[20.325,67,3,4,29,2],[20.4,68,0,1,32,3],[20.7,69,0,1,32,3],[21,70,0,1,30,1],[21.3,71,0,1,30,5],[21.6,72,0,1,29,1],[21.9,73,0,2,29,2],[22.05,73,1,2,29,2],[22.2,74,0,3,29,2],[22.3,74,1,3,29,2],[22.4,74,2,3,29,2],[22.5,75,0,4,29,2],[22.575,75,1,4,29,2],[22.65,75,2,4,29,2],[22.725,75,3,4,29,2],[22.8,76,0,2,27,6],[22.95,76,1,2,27,6],[23.1,77,0,2,27,6],[23.25,77,1,2,27,6],[23.4,78,0,1,30,1],[23.7,79,0,1,29,4],[24,80,0,1,29,1],[24.3,81,0,2,29,2],[24.45,81,1,2,29,2],[24.6,82,0,3,29,2],[24.7,82,1,3,29,2],[24.8,82,2,3,29,2],[24.9,83,0,4,29,2],[24.975,83,1,4,29,2],[25.05,83,2,4,29,2],[25.125,83,3,4,29,2],[25.2,84,0,1,36,3],[25.5,85,0,1,34,3],[25.8,86,0,1,32,3],[26.1,87,0,1,30,1],[26.4,88,0,1,29,1],[26.7,89,0,2,29,2],[26.85,89,1,2,29,2],[27,90,0,3,29,2],[27.1,90,1,3,29,2],[27.2,90,2,3,29,2],[27.3,91,0,4,29,2],[27.375,91,1,4,29,2],[27.45,91,2,4,29,2],[27.525,91,3,4,29,2],[27.6,92,0,4,29,2],[27.675,92,1,4,29,2],[27.75,92,2,4,29,2],[27.825,92,3,4,29,2],[27.9,93,0,3,30,2],[28,93,1,3,30,2],[28.1,93,2,3,30,2],[28.2,94,0,2,32,1],[28.35,94,1,2,32,1],[28.5,95,0,1,36,5],[28.8,96,0,1,29,1],[29.1,97,0,2,29,2],[29.25,97,1,2,29,2],[29.4,98,0,3,30,2],[29.5,98,1,3,30,2],[29.6,98,2,3,30,2],[29.7,99,0,4,32,2],[29.775,99,1,4,32,2],[29.85,99,2,4,32,2],[29.925,99,3,4,32,2],[30,100,0,1,32,3],[30.3,101,0,1,30,3],[30.6,102,0,1,29,3],[30.9,103,0,2,29,6],[31.05,103,1,2,29,6],[31.2,104,0,1,29,1],[31.5,105,0,2,29,2],[31.65,105,1,2,29,2],[31.8,106,0,3,30,2],[31.9,106,1,3,30,2],[32,106,2,3,30,2],[32.1,107,0,4,32,2],[32.175,107,1,4,32,2],[32.25,107,2,4,32,2],[32.325,107,3,4,32,2],[32.4,108,0,1,36,1],[32.7,109,0,2,36,6],[32.85,109,1,2,36,6],[33,110,0,1,34,1],[33.3,111,0,1,32,4],[33.6,112,0,1,29,1],[33.9,113,0,2,29,2],[34.05,113,1,2,29,2],[34.2,114,0,3,30,2],[34.3,114,1,3,30,2],[34.4,114,2,3,30,2],[34.5,115,0,4,32,2],[34.575,115,1,4,32,2],[34.65,115,2,4,32,2],[34.725,115,3,4,32,2],[34.8,116,0,1,36,3],[35.4,118,0,1,34,3],[36,120,0,4,32,2],[36.075,120,1,4,32,2],[36.15,120,2,4,32,2],[36.225,120,3,4,32,2],[36.3,121,0,3,30,2],[36.4,121,1,3,30,2],[36.5,121,2,3,30,2],[36.6,122,0,2,29,2],[36.75,122,1,2,29,2],[36.9,123,0,1,29,1],[37.2,124,0,1,29,5],[38.4,128,0,1,29,4],[38.7,129,0,1,29,4],[39,130,0,1,29,4],[39.3,131,0,1,29,4],[39.6,132,0,1,29,4],[39.9,133,0,1,29,4],[40.2,134,0,1,29,4],[40.5,135,0,1,29,4],[40.8,136,0,1,37,4],[41.1,137,0,1,37,4],[41.4,138,0,1,37,4],[41.7,139,0,1,37,4],[42,140,0,1,39,4],[42.3,141,0,1,39,4],[42.6,142,0,1,39,4],[42.9,143,0,1,39,4],[43.2,144,0,1,29,4],[43.5,145,0,1,29,4],[43.8,146,0,1,29,4],[44.1,147,0,1,29,4],[44.4,148,0,2,29,2],[44.55,148,1,2,29,2],[44.7,149,0,1,29,1],[45,150,0,2,32,2],[45.15,150,1,2,32,2],[45.3,151,0,1,32,1],[45.6,152,0,1,37,4],[45.9,153,0,1,37,4],[46.2,154,0,1,37,4],[46.5,155,0,1,37,4],[46.8,156,0,1,36,1],[48,160,0,3,29,6],[48.1,160,1,3,29,6],[48.2,160,2,3,29,6],[48.3,161,0,1,29,1],[48.6,162,0,3,29,6],[48.7,162,1,3,29,6],[48.8,162,2,3,29,6],[48.9,163,0,1,29,3],[49.2,164,0,3,32,6],[49.3,164,1,3,32,6],[49.4,164,2,3,32,6],[49.5,165,0,1,32,1],[49.8,166,0,3,30,6],[49.9,166,1,3,30,6],[50,166,2,3,30,6],[50.1,167,0,1,30,3],[50.4,168,0,3,29,6],[50.5,168,1,3,29,6],[50.6,168,2,3,29,6],[50.7,169,0,1,29,1],[51,170,0,3,29,2],[51.1,170,1,3,29,2],[51.2,170,2,3,29,2],[51.3,171,0,1,29,5],[51.6,172,0,1,27,1],[51.9,173,0,2,27,2],[52.05,173,1,2,27,2],[52.2,174,0,3,30,2],[52.3,174,1,3,30,2],[52.4,174,2,3,30,2],[52.5,175,0,4,30,2],[52.575,175,1,4,30,2],[52.65,175,2,4,30,2],[52.725,175,3,4,30,2],[52.8,176,0,3,29,6],[52.9,176,1,3,29,6],[53,176,2,3,29,6],[53.1,177,0,1,29,1],[53.4,178,0,3,29,6],[53.5,178,1,3,29,6],[53.6,178,2,3,29,6],[53.7,179,0,1,29,3],[54,180,0,3,36,6],[54.1,180,1,3,36,6],[54.2,180,2,3,36,6],[54.3,181,0,1,36,1],[54.6,182,0,3,34,6],[54.7,182,1,3,34,6],[54.8,182,2,3,34,6],[54.9,183,0,1,34,3],[55.2,184,0,4,29,2],[55.275,184,1,4,29,2],[55.35,184,2,4,29,2],[55.425,184,3,4,29,2],[55.5,185,0,4,30,2],[55.575,185,1,4,30,2],[55.65,185,2,4,30,2],[55.725,185,3,4,30,2],[55.8,186,0,4,32,2],[55.875,186,1,4,32,2],[55.95,186,2,4,32,2],[56.025,186,3,4,32,2],[56.1,187,0,4,34,2],[56.175,187,1,4,34,2],[56.25,187,2,4,34,2],[56.325,187,3,4,34,2],[56.4,188,0,1,36,5],[84,280,0,1,29,1],[84.3,281,0,1,29,1],[84.6,282,0,1,29,1],[84.9,283,0,1,29,1],[85.2,284,0,2,29,2],[85.35,284,1,2,29,2],[85.5,285,0,2,29,2],[85.65,285,1,2,29,2],[85.8,286,0,2,29,2],[85.95,286,1,2,29,2],[86.1,287,0,2,29,2],[86.25,287,1,2,29,2],[86.4,288,0,3,29,2],[86.5,288,1,3,29,2],[86.6,288,2,3,29,2],[86.7,289,0,3,29,2],[86.8,289,1,3,29,2],[86.9,289,2,3,29,2],[87,290,0,3,29,2],[87.1,290,1,3,29,2],[87.2,290,2,3,29,2],[87.3,291,0,3,29,2],[87.4,291,1,3,29,2],[87.5,291,2,3,29,2],[87.6,292,0,4,29,2],[87.675,292,1,4,29,2],[87.75,292,2,4,29,2],[87.825,292,3,4,29,2],[87.9,293,0,4,29,2],[87.975,293,1,4,29,2],[88.05,293,2,4,29,2],[88.125,293,3,4,29,2],[88.2,294,0,4,29,2],[88.275,294,1,4,29,2],[88.35,294,2,4,29,2],[88.425,294,3,4,29,2],[91.2,304,0,1,29,1],[91.5,305,0,2,29,2],[91.65,305,1,2,29,2],[91.8,306,0,3,29,2],[91.9,306,1,3,29,2],[92,306,2,3,29,2],[92.1,307,0,4,29,2],[92.175,307,1,4,29,2],[92.25,307,2,4,29,2],[92.325,307,3,4,29,2],[92.4,308,0,1,29,3],[92.7,309,0,1,29,1],[93,310,0,1,29,3],[93.3,311,0,2,29,6],[93.45,311,1,2,29,6],[93.6,312,0,1,37,1],[93.9,313,0,2,37,2],[94.05,313,1,2,37,2],[94.2,314,0,3,37,2],[94.3,314,1,3,37,2],[94.4,314,2,3,37,2],[94.5,315,0,4,37,2],[94.575,315,1,4,37,2],[94.65,315,2,4,37,2],[94.725,315,3,4,37,2],[94.8,316,0,1,37,3],[95.1,317,0,1,37,4],[95.4,318,0,1,37,4],[95.7,319,0,1,37,4],[96,320,0,1,32,1],[96.3,321,0,2,32,2],[96.45,321,1,2,32,2],[96.6,322,0,3,32,2],[96.7,322,1,3,32,2],[96.8,322,2,3,32,2],[96.9,323,0,4,32,2],[96.975,323,1,4,32,2],[97.05,323,2,4,32,2],[97.125,323,3,4,32,2],[97.2,324,0,1,32,3],[97.5,325,0,1,32,1],[97.8,326,0,1,32,3],[98.1,327,0,2,32,6],[98.25,327,1,2,32,6],[98.4,328,0,1,39,1],[98.7,329,0,2,39,2],[98.85,329,1,2,39,2],[99,330,0,3,39,2],[99.1,330,1,3,39,2],[99.2,330,2,3,39,2],[99.3,331,0,4,39,2],[99.375,331,1,4,39,2],[99.45,331,2,4,39,2],[99.525,331,3,4,39,2],[99.6,332,0,2,39,6],[99.75,332,1,2,39,6],[99.9,333,0,2,39,6],[100.05,333,1,2,39,6],[100.2,334,0,3,39,2],[100.3,334,1,3,39,2],[100.4,334,2,3,39,2],[100.5,335,0,4,39,2],[100.575,335,1,4,39,2],[100.65,335,2,4,39,2],[100.725,335,3,4,39,2],[100.8,336,0,1,29,1],[101.1,337,0,2,29,2],[101.25,337,1,2,29,2],[101.4,338,0,3,29,2],[101.5,338,1,3,29,2],[101.6,338,2,3,29,2],[101.7,339,0,4,29,2],[101.775,339,1,4,29,2],[101.85,339,2,4,29,2],[101.925,339,3,4,29,2],[102,340,0,1,29,3],[102.3,341,0,1,29,1],[102.6,342,0,1,29,3],[102.9,343,0,2,29,6],[103.05,343,1,2,29,6],[103.2,344,0,1,37,1],[103.5,345,0,2,37,2],[103.65,345,1,2,37,2],[103.8,346,0,3,37,2],[103.9,346,1,3,37,2],[104,346,2,3,37,2],[104.1,347,0,4,37,2],[104.175,347,1,4,37,2],[104.25,347,2,4,37,2],[104.325,347,3,4,37,2],[104.4,348,0,1,37,3],[104.7,349,0,1,37,4],[105,350,0,1,37,4],[105.3,351,0,1,37,4],[105.6,352,0,1,34,1],[105.9,353,0,2,34,2],[106.05,353,1,2,34,2],[106.2,354,0,3,34,2],[106.3,354,1,3,34,2],[106.4,354,2,3,34,2],[106.5,355,0,4,34,2],[106.575,355,1,4,34,2],[106.65,355,2,4,34,2],[106.725,355,3,4,34,2],[106.8,356,0,1,34,3],[107.1,357,0,1,34,1],[107.4,358,0,1,34,3],[107.7,359,0,2,34,6],[107.85,359,1,2,34,6],[108,360,0,1,36,1],[108.3,361,0,2,36,2],[108.45,361,1,2,36,2],[108.6,362,0,3,36,2],[108.7,362,1,3,36,2],[108.8,362,2,3,36,2],[108.9,363,0,4,36,2],[108.975,363,1,4,36,2],[109.05,363,2,4,36,2],[109.125,363,3,4,36,2],[109.2,364,0,4,36,2],[109.275,364,1,4,36,2],[109.35,364,2,4,36,2],[109.425,364,3,4,36,2],[109.5,365,0,3,36,2],[109.6,365,1,3,36,2],[109.7,365,2,3,36,2],[109.8,366,0,2,36,1],[109.95,366,1,2,36,1],[110.1,367,0,1,36,3],[110.4,368,0,1,29,1],[110.7,369,0,2,29,2],[110.85,369,1,2,29,2],[111,370,0,3,29,2],[111.1,370,1,3,29,2],[111.2,370,2,3,29,2],[111.3,371,0,4,29,2],[111.375,371,1,4,29,2],[111.45,371,2,4,29,2],[111.525,371,3,4,29,2],[111.6,372,0,5,29,2],[111.66,372,1,5,29,2],[111.72,372,2,5,29,2],[111.78,372,3,5,29,2],[111.84,372,4,5,29,2],[111.9,373,0,6,29,2],[111.95,373,1,6,29,2],[112,373,2,6,29,2],[112.05,373,3,6,29,2],[112.1,373,4,6,29,2],[112.15,373,5,6,29,2],[112.2,374,0,7,29,2],[112.2429,374,1,7,29,2],[112.2857,374,2,7,29,2],[112.3286,374,3,7,29,2],[112.3714,374,4,7,29,2],[112.4143,374,5,7,29,2],[112.4571,374,6,7,29,2],[112.5,375,0,8,29,2],[112.5375,375,1,8,29,2],[112.575,375,2,8,29,2],[112.6125,375,3,8,29,2],[112.65,375,4,8,29,2],[112.6875,375,5,8,29,2],[112.725,375,6,8,29,2],[112.7625,375,7,8,29,2],[112.8,376,0,1,32,5],[113.4,378,0,1,30,1],[113.7,379,0,1,30,3],[114,380,0,2,29,6],[114.15,380,1,2,29,6],[114.3,381,0,2,29,6],[114.45,381,1,2,29,6],[114.6,382,0,1,29,1],[114.9,383,0,1,29,4],[115.2,384,0,1,29,1],[115.5,385,0,2,29,2],[115.65,385,1,2,29,2],[115.8,386,0,3,29,2],[115.9,386,1,3,29,2],[116,386,2,3,29,2],[116.1,387,0,4,29,2],[116.175,387,1,4,29,2],[116.25,387,2,4,29,2],[116.325,387,3,4,29,2],[116.4,388,0,5,30,2],[116.46,388,1,5,30,2],[116.52,388,2,5,30,2],[116.58,388,3,5,30,2],[116.64,388,4,5,30,2],[116.7,389,0,6,30,2],[116.75,389,1,6,30,2],[116.8,389,2,6,30,2],[116.85,389,3,6,30,2],[116.9,389,4,6,30,2],[116.95,389,5,6,30,2],[117,390,0,7,32,2],[117.0429,390,1,7,32,2],[117.0857,390,2,7,32,2],[117.1286,390,3,7,32,2],[117.1714,390,4,7,32,2],[117.2143,390,5,7,32,2],[117.2571,390,6,7,32,2],[117.3,391,0,8,32,2],[117.3375,391,1,8,32,2],[117.375,391,2,8,32,2],[117.4125,391,3,8,32,2],[117.45,391,4,8,32,2],[117.4875,391,5,8,32,2],[117.525,391,6,8,32,2],[117.5625,391,7,8,32,2],[117.6,392,0,1,36,5],[118.2,394,0,1,34,3],[118.5,395,0,1,32,3],[118.8,396,0,1,30,1],[120,400,0,3,29,6],[120.1,400,1,3,29,6],[120.2,400,2,3,29,6],[120.3,401,0,1,29,1],[120.6,402,0,3,29,2],[120.7,402,1,3,29,2],[120.8,402,2,3,29,2],[120.9,403,0,1,29,3],[121.2,404,0,3,32,6],[121.3,404,1,3,32,6],[121.4,404,2,3,32,6],[121.5,405,0,1,32,1],[121.8,406,0,3,30,2],[121.9,406,1,3,30,2],[122,406,2,3,30,2],[122.1,407,0,1,30,3],[122.4,408,0,1,29,4],[122.7,409,0,1,29,4],[123,410,0,1,29,4],[123.3,411,0,1,29,4],[123.6,412,0,1,27,1],[123.9,413,0,2,27,2],[124.05,413,1,2,27,2],[124.2,414,0,3,30,2],[124.3,414,1,3,30,2],[124.4,414,2,3,30,2],[124.5,415,0,4,30,2],[124.575,415,1,4,30,2],[124.65,415,2,4,30,2],[124.725,415,3,4,30,2],[124.8,416,0,3,29,6],[124.9,416,1,3,29,6],[125,416,2,3,29,6],[125.1,417,0,1,29,1],[125.4,418,0,3,29,2],[125.5,418,1,3,29,2],[125.6,418,2,3,29,2],[125.7,419,0,1,29,3],[126,420,0,3,36,6],[126.1,420,1,3,36,6],[126.2,420,2,3,36,6],[126.3,421,0,1,36,1],[126.6,422,0,3,34,2],[126.7,422,1,3,34,2],[126.8,422,2,3,34,2],[126.9,423,0,1,34,3],[127.2,424,0,1,29,1],[127.5,425,0,2,29,2],[127.65,425,1,2,29,2],[127.8,426,0,3,30,2],[127.9,426,1,3,30,2],[128,426,2,3,30,2],[128.1,427,0,4,32,2],[128.175,427,1,4,32,2],[128.25,427,2,4,32,2],[128.325,427,3,4,32,2],[128.4,428,0,5,34,2],[128.46,428,1,5,34,2],[128.52,428,2,5,34,2],[128.58,428,3,5,34,2],[128.64,428,4,5,34,2],[128.7,429,0,6,34,2],[128.75,429,1,6,34,2],[128.8,429,2,6,34,2],[128.85,429,3,6,34,2],[128.9,429,4,6,34,2],[128.95,429,5,6,34,2],[129,430,0,7,36,2],[129.0429,430,1,7,36,2],[129.0857,430,2,7,36,2],[129.1286,430,3,7,36,2],[129.1714,430,4,7,36,2],[129.2143,430,5,7,36,2],[129.2571,430,6,7,36,2],[129.3,431,0,8,36,2],[129.3375,431,1,8,36,2],[129.375,431,2,8,36,2],[129.4125,431,3,8,36,2],[129.45,431,4,8,36,2],[129.4875,431,5,8,36,2],[129.525,431,6,8,36,2],[129.5625,431,7,8,36,2],[144,480,0,1,29,1],[144.3,481,0,2,29,2],[144.45,481,1,2,29,2],[144.6,482,0,3,29,2],[144.7,482,1,3,29,2],[144.8,482,2,3,29,2],[144.9,483,0,4,29,2],[144.975,483,1,4,29,2],[145.05,483,2,4,29,2],[145.125,483,3,4,29,2],[145.2,484,0,1,29,3],[145.5,485,0,1,29,1],[145.8,486,0,3,29,6],[145.9,486,1,3,29,6],[146,486,2,3,29,6],[146.1,487,0,1,29,3],[146.4,488,0,1,37,1],[146.7,489,0,2,37,2],[146.85,489,1,2,37,2],[147,490,0,3,37,2],[147.1,490,1,3,37,2],[147.2,490,2,3,37,2],[147.3,491,0,4,37,2],[147.375,491,1,4,37,2],[147.45,491,2,4,37,2],[147.525,491,3,4,37,2],[147.6,492,0,1,37,4],[147.9,493,0,1,37,4],[148.2,494,0,1,37,4],[148.5,495,0,1,37,4],[148.8,496,0,1,32,1],[149.1,497,0,2,32,2],[149.25,497,1,2,32,2],[149.4,498,0,3,32,2],[149.5,498,1,3,32,2],[149.6,498,2,3,32,2],[149.7,499,0,4,32,2],[149.775,499,1,4,32,2],[149.85,499,2,4,32,2],[149.925,499,3,4,32,2],[150,500,0,1,32,3],[150.3,501,0,1,32,1],[150.6,502,0,3,32,6],[150.7,502,1,3,32,6],[150.8,502,2,3,32,6],[150.9,503,0,1,32,3],[151.2,504,0,1,39,1],[151.5,505,0,2,39,2],[151.65,505,1,2,39,2],[151.8,506,0,3,39,2],[151.9,506,1,3,39,2],[152,506,2,3,39,2],[152.1,507,0,4,39,2],[152.175,507,1,4,39,2],[152.25,507,2,4,39,2],[152.325,507,3,4,39,2],[152.4,508,0,5,39,2],[152.46,508,1,5,39,2],[152.52,508,2,5,39,2],[152.58,508,3,5,39,2],[152.64,508,4,5,39,2],[152.7,509,0,6,39,2],[152.75,509,1,6,39,2],[152.8,509,2,6,39,2],[152.85,509,3,6,39,2],[152.9,509,4,6,39,2],[152.95,509,5,6,39,2],[153,510,0,7,39,2],[153.0429,510,1,7,39,2],[153.0857,510,2,7,39,2],[153.1286,510,3,7,39,2],[153.1714,510,4,7,39,2],[153.2143,510,5,7,39,2],[153.2571,510,6,7,39,2],[153.3,511,0,8,39,2],[153.3375,511,1,8,39,2],[153.375,511,2,8,39,2],[153.4125,511,3,8,39,2],[153.45,511,4,8,39,2],[153.4875,511,5,8,39,2],[153.525,511,6,8,39,2],[153.5625,511,7,8,39,2],[153.6,512,0,1,29,1],[153.9,513,0,2,29,2],[154.05,513,1,2,29,2],[154.2,514,0,3,29,2],[154.3,514,1,3,29,2],[154.4,514,2,3,29,2],[154.5,515,0,4,29,2],[154.575,515,1,4,29,2],[154.65,515,2,4,29,2],[154.725,515,3,4,29,2],[154.8,516,0,1,29,3],[155.1,517,0,1,29,1],[155.4,518,0,3,29,6],[155.5,518,1,3,29,6],[155.6,518,2,3,29,6],[155.7,519,0,1,29,3],[156,520,0,1,37,1],[156.3,521,0,2,37,2],[156.45,521,1,2,37,2],[156.6,522,0,3,37,2],[156.7,522,1,3,37,2],[156.8,522,2,3,37,2],[156.9,523,0,4,37,2],[156.975,523,1,4,37,2],[157.05,523,2,4,37,2],[157.125,523,3,4,37,2],[157.2,524,0,1,37,4],[157.5,525,0,1,37,4],[157.8,526,0,1,37,4],[158.1,527,0,1,37,4],[158.4,528,0,1,34,1],[158.7,529,0,2,34,2],[158.85,529,1,2,34,2],[159,530,0,3,34,2],[159.1,530,1,3,34,2],[159.2,530,2,3,34,2],[159.3,531,0,4,34,2],[159.375,531,1,4,34,2],[159.45,531,2,4,34,2],[159.525,531,3,4,34,2],[159.6,532,0,1,34,3],[159.9,533,0,1,34,1],[160.2,534,0,3,34,6],[160.3,534,1,3,34,6],[160.4,534,2,3,34,6],[160.5,535,0,1,34,3],[160.8,536,0,1,36,1],[161.1,537,0,2,36,2],[161.25,537,1,2,36,2],[161.4,538,0,3,36,2],[161.5,538,1,3,36,2],[161.6,538,2,3,36,2],[161.7,539,0,4,36,2],[161.775,539,1,4,36,2],[161.85,539,2,4,36,2],[161.925,539,3,4,36,2],[162,540,0,4,36,2],[162.075,540,1,4,36,2],[162.15,540,2,4,36,2],[162.225,540,3,4,36,2],[162.3,541,0,4,36,2],[162.375,541,1,4,36,2],[162.45,541,2,4,36,2],[162.525,541,3,4,36,2],[162.6,542,0,4,36,2],[162.675,542,1,4,36,2],[162.75,542,2,4,36,2],[162.825,542,3,4,36,2],[162.9,543,0,4,36,2],[162.975,543,1,4,36,2],[163.05,543,2,4,36,2],[163.125,543,3,4,36,2],[163.2,544,0,1,29,1],[163.5,545,0,2,29,2],[163.65,545,1,2,29,2],[163.8,546,0,3,29,2],[163.9,546,1,3,29,2],[164,546,2,3,29,2],[164.1,547,0,4,29,2],[164.175,547,1,4,29,2],[164.25,547,2,4,29,2],[164.325,547,3,4,29,2],[164.4,548,0,5,29,2],[164.46,548,1,5,29,2],[164.52,548,2,5,29,2],[164.58,548,3,5,29,2],[164.64,548,4,5,29,2],[164.7,549,0,6,29,2],[164.75,549,1,6,29,2],[164.8,549,2,6,29,2],[164.85,549,3,6,29,2],[164.9,549,4,6,29,2],[164.95,549,5,6,29,2],[165,550,0,7,29,2],[165.0429,550,1,7,29,2],[165.0857,550,2,7,29,2],[165.1286,550,3,7,29,2],[165.1714,550,4,7,29,2],[165.2143,550,5,7,29,2],[165.2571,550,6,7,29,2],[165.3,551,0,8,29,2],[165.3375,551,1,8,29,2],[165.375,551,2,8,29,2],[165.4125,551,3,8,29,2],[165.45,551,4,8,29,2],[165.4875,551,5,8,29,2],[165.525,551,6,8,29,2],[165.5625,551,7,8,29,2],[165.6,552,0,3,32,6],[165.7,552,1,3,32,6],[165.8,552,2,3,32,6],[165.9,553,0,1,32,1],[166.2,554,0,3,30,2],[166.3,554,1,3,30,2],[166.4,554,2,3,30,2],[166.5,555,0,1,30,5],[166.8,556,0,2,29,6],[166.95,556,1,2,29,6],[167.1,557,0,2,29,6],[167.25,557,1,2,29,6],[167.4,558,0,1,29,1],[167.7,559,0,1,29,4],[168,560,0,1,29,1],[168.3,561,0,2,29,2],[168.45,561,1,2,29,2],[168.6,562,0,3,29,2],[168.7,562,1,3,29,2],[168.8,562,2,3,29,2],[168.9,563,0,4,29,2],[168.975,563,1,4,29,2],[169.05,563,2,4,29,2],[169.125,563,3,4,29,2],[169.2,564,0,5,30,2],[169.26,564,1,5,30,2],[169.32,564,2,5,30,2],[169.38,564,3,5,30,2],[169.44,564,4,5,30,2],[169.5,565,0,6,30,2],[169.55,565,1,6,30,2],[169.6,565,2,6,30,2],[169.65,565,3,6,30,2],[169.7,565,4,6,30,2],[169.75,565,5,6,30,2],[169.8,566,0,7,32,2],[169.8429,566,1,7,32,2],[169.8857,566,2,7,32,2],[169.9286,566,3,7,32,2],[169.9714,566,4,7,32,2],[170.0143,566,5,7,32,2],[170.0571,566,6,7,32,2],[170.1,567,0,8,32,2],[170.1375,567,1,8,32,2],[170.175,567,2,8,32,2],[170.2125,567,3,8,32,2],[170.25,567,4,8,32,2],[170.2875,567,5,8,32,2],[170.325,567,6,8,32,2],[170.3625,567,7,8,32,2],[170.4,568,0,8,36,2],[170.4375,568,1,8,36,2],[170.475,568,2,8,36,2],[170.5125,568,3,8,36,2],[170.55,568,4,8,36,2],[170.5875,568,5,8,36,2],[170.625,568,6,8,36,2],[170.6625,568,7,8,36,2],[170.7,569,0,7,34,2],[170.7429,569,1,7,34,2],[170.7857,569,2,7,34,2],[170.8286,569,3,7,34,2],[170.8714,569,4,7,34,2],[170.9143,569,5,7,34,2],[170.9571,569,6,7,34,2],[171,570,0,6,32,2],[171.05,570,1,6,32,2],[171.1,570,2,6,32,2],[171.15,570,3,6,32,2],[171.2,570,4,6,32,2],[171.25,570,5,6,32,2],[171.3,571,0,5,30,2],[171.36,571,1,5,30,2],[171.42,571,2,5,30,2],[171.48,571,3,5,30,2],[171.54,571,4,5,30,2],[171.6,572,0,4,29,2],[171.675,572,1,4,29,2],[171.75,572,2,4,29,2],[171.825,572,3,4,29,2],[171.9,573,0,3,29,2],[172,573,1,3,29,2],[172.1,573,2,3,29,2],[172.2,574,0,2,29,1],[172.35,574,1,2,29,1],[172.5,575,0,1,29,1]],singing:[[4.8,.9,72],[5.7,.9,77],[6.6,.6,79],[7.2,.9,80],[8.1,.9,79],[9,.6,77],[60,.9,72],[60.9,.9,77],[61.8,.6,79],[62.4,.9,80],[63.3,.9,79],[64.2,.6,77],[64.8,1.5,75],[66.3,.3,77],[66.6,.6,72],[67.2,.9,70],[68.1,.9,75],[69,.6,79],[69.6,.9,72],[70.5,.9,77],[71.4,.6,80],[72,.9,84],[72.9,.9,82],[73.8,.6,80],[74.4,1.5,85],[75.9,.3,84],[76.2,.6,82],[76.8,.9,84],[77.7,.9,79],[78.6,.6,76],[139.2,.9,84],[140.1,.9,89],[141,.6,91],[141.6,.9,92],[142.5,.9,91],[143.4,.6,89],[144,.9,84],[144.9,.9,89],[145.8,.6,91],[146.4,.9,92],[147.3,.9,91],[148.2,.6,89],[148.8,1.5,87],[150.3,.3,89],[150.6,.6,84],[151.2,.9,82],[152.1,.9,87],[153,.6,91],[153.6,.9,84],[154.5,.9,89],[155.4,.6,92],[156,.9,96],[156.9,.9,94],[157.8,.6,92],[158.4,1.5,97],[159.9,.3,96],[160.2,.6,94],[160.8,.9,96],[161.7,.9,91],[162.6,.6,88]],lead:[[91.2,.864,72],[92.1,.864,77],[93,.576,79],[93.6,.864,80],[94.5,.864,79],[95.4,.576,77],[96,1.44,75],[97.5,.288,77],[97.8,.576,72],[98.4,.864,70],[99.3,.864,75],[100.2,.576,79],[100.8,.864,72],[101.7,.864,77],[102.6,.576,80],[103.2,.864,84],[104.1,.864,82],[105,.576,80],[105.6,1.44,85],[107.1,.288,84],[107.4,.576,82],[108,.864,84],[108.9,.864,79],[109.8,.576,76],[144,.864,72],[144.9,.864,77],[145.8,.576,79],[146.4,.864,80],[147.3,.864,79],[148.2,.576,77],[148.8,1.44,75],[150.3,.288,77],[150.6,.576,72],[151.2,.864,70],[152.1,.864,75],[153,.576,79],[153.6,.864,72],[154.5,.864,77],[155.4,.576,80],[156,.864,84],[156.9,.864,82],[157.8,.576,80],[158.4,1.44,85],[159.9,.288,84],[160.2,.576,82],[160.8,.864,84],[161.7,.864,79],[162.6,.576,76]],screech:[[30,.141,77],[30.15,.0705,77],[30.225,.0705,78],[30.3,.282,80],[30.6,.141,78],[30.75,.141,77],[30.9,.282,72],[32.4,.141,77],[32.55,.0705,77],[32.625,.0705,78],[32.7,.282,80],[33,.141,82],[33.15,.141,80],[33.3,.282,78],[34.8,.141,84],[34.95,.141,83],[35.1,.141,82],[35.25,.141,80],[35.4,.141,78],[35.55,.0705,77],[35.625,.0705,78],[35.7,.282,77],[39.6,.141,77],[39.75,.0705,77],[39.825,.0705,78],[39.9,.282,80],[40.2,.141,78],[40.35,.141,77],[40.5,.282,72],[42,.141,77],[42.15,.0705,77],[42.225,.0705,78],[42.3,.282,80],[42.6,.141,82],[42.75,.141,80],[42.9,.282,78],[44.4,.141,84],[44.55,.141,83],[44.7,.141,82],[44.85,.141,80],[45,.141,78],[45.15,.0705,77],[45.225,.0705,78],[45.3,.282,77],[49.2,.141,77],[49.35,.0705,77],[49.425,.0705,78],[49.5,.282,80],[49.8,.141,78],[49.95,.141,77],[50.1,.282,72],[51.6,.0931,77],[51.699,.0931,80],[51.801,.0931,84],[51.9,.282,85],[52.2,.0931,84],[52.299,.0931,80],[52.401,.0931,78],[52.5,.282,77],[54,.141,84],[54.15,.141,83],[54.3,.141,82],[54.45,.141,80],[54.6,.141,78],[54.75,.0705,77],[54.825,.0705,78],[54.9,.282,77],[112.8,.141,77],[112.95,.0705,77],[113.025,.0705,78],[113.1,.282,80],[113.4,.141,82],[113.55,.141,80],[113.7,.282,78],[114,.141,77],[114.15,.0705,77],[114.225,.0705,78],[114.3,.282,80],[114.6,.141,78],[114.75,.141,77],[114.9,.282,72],[117.6,.141,84],[117.75,.141,83],[117.9,.141,82],[118.05,.141,80],[118.2,.141,78],[118.35,.0705,77],[118.425,.0705,78],[118.5,.282,77],[121.2,.141,77],[121.35,.0705,77],[121.425,.0705,78],[121.5,.282,80],[121.8,.141,78],[121.95,.141,77],[122.1,.282,72],[123.6,.0931,77],[123.699,.0931,80],[123.801,.0931,84],[123.9,.282,85],[124.2,.0931,84],[124.299,.0931,80],[124.401,.0931,78],[124.5,.282,77],[126,.141,84],[126.15,.141,83],[126.3,.141,82],[126.45,.141,80],[126.6,.141,78],[126.75,.0705,77],[126.825,.0705,78],[126.9,.282,77],[165.6,.141,77],[165.75,.0705,77],[165.825,.0705,78],[165.9,.282,80],[166.2,.141,82],[166.35,.141,80],[166.5,.282,78],[166.8,.141,77],[166.95,.0705,77],[167.025,.0705,78],[167.1,.282,80],[167.4,.141,78],[167.55,.141,77],[167.7,.282,72]],rms:[.54,.51,.41,.25,.33,.3,.15,.08,.08,.26,.27,.23,.22,.2,.2,.18,.12,.1,.18,.1,.09,.17,.09,.16,.38,.39,.39,.4,.42,.42,.46,.46,.41,.43,.44,.54,.5,.32,.46,.68,.45,.54,.72,.62,.65,.77,.46,.61,.83,.9,.84,.76,.72,.72,.72,.71,.75,.78,.72,.82,.84,.88,.85,.73,.74,.73,.72,.71,.72,.73,.73,.82,.84,.88,.88,.79,.78,.8,.72,.73,.77,.86,.82,.79,.72,.74,.77,.81,.84,.79,.76,.73,.7,.7,.65,.48,.73,.74,.75,.8,.8,.79,.78,.77,.8,.85,.83,.78,.75,.74,.75,.78,.8,.79,.78,.77,.76,.47,.26,.71,.91,.92,.86,.8,.81,.77,.72,.73,.71,.76,.79,.76,.73,.76,.78,.82,.83,.74,.75,.77,.88,.78,.76,.65,.32,.18,.29,.13,.05,.2,.3,.36,.32,.32,.31,.3,.29,.32,.3,.29,.3,.34,.33,.35,.27,.32,.38,.42,.39,.41,.37,.34,.38,.41,.41,.45,.38,.38,.36,.37,.4,.43,.39,.37,.35,.37,.46,.44,.43,.51,.45,.41,.42,.47,.4,.39,.42,.38,.14,.11,.13,.27,.07,.07,.06,.19,.26,.11,.23,.61,.36,.42,.71,.51,.55,.73,.6,.63,.76,.61,.73,.6,.58,.41,.24,.27,.09,.8,.76,.74,.81,.82,.92,.86,.8,.81,.85,.85,.85,.83,.79,.79,.82,.85,.95,.91,.79,.81,.99,.86,.82,.82,.76,.74,.82,.83,.91,.87,.82,.8,.85,.85,.85,.9,.8,.81,.82,.86,.93,1,.81,.8,.83,.78,.92,.84,.91,.84,.91,.83,.87,.82,.78,.8,.85,.77,.84,.84,.9,.85,.92,.86,.86,.79,.81,.8,.56,.23,.5,.92,.84,.92,.8,.77,.78,.72,.71,.75,.76,.75,.8,.72,.7,.76,.82,.8,.81,.88,.72,.76,.77,.77,.79,.73,.58,.63,.73,.65,.65,.61,.56,.57,.52,.52,.46,.47,.48,.49,.52,.52,.54,.56,.61,.57,.51,.52,.48,.47,.49,.48,.49,.5,.42,.48,.48,.49,.46,.75,.64,.85,.81,.79,.92,.9,.88,.91,.85,.84,.9,.89,.87,.9,.83,.83,.9,.92,.88,.93,.84,.81,.86,.88,.86,.84,.8,.8,.86,.9,.85,.9,.83,.87,.86,.87,.89,.9,.84,.84,.9,.9,.86,.9,.82,.84,.84,.83,.87,.86,.91,.86,.82,.92,.81,.8,.77,.8,.82,.79,.74,.72,.71,.72,.75,.77,.9,.91,.92,.82,.89,.97,.65,.3,.14,.16,.13,.12,.28,.34,.1,.09,.15,.21,.29,.09,.17,.1,.1,.22,.29,.41,.11,.52,.54,.39,.18,.11,.05,.02,.01,0],clap:[19.5,20.1,20.7,21.3,21.9,22.5,23.1,23.7,24.3,24.9,25.5,26.1,26.7,27.3,27.9,28.5,29.1,29.7,30.3,30.9,31.5,32.1,32.7,33.3,33.9,34.5,35.1,35.7,36.3,36.9,37.5,38.7,39.3,39.9,40.5,41.1,41.7,42.3,42.9,43.5,44.1,44.7,45.3,45.9,46.5,48.3,48.9,49.5,50.1,50.7,51.3,51.9,52.5,53.1,53.7,54.3,54.9,55.5,56.1,91.5,92.1,92.7,93.3,93.9,94.5,95.1,95.7,96.3,96.9,97.5,98.1,98.7,99.3,99.9,100.5,101.1,101.7,102.3,102.9,103.5,104.1,104.7,105.3,105.9,106.5,107.1,107.7,108.3,108.9,109.5,110.1,110.7,111.3,111.9,112.5,113.1,113.7,114.3,114.9,115.5,116.1,116.7,117.3,117.9,118.5,120.3,120.9,121.5,122.1,122.7,123.3,123.9,124.5,125.1,125.7,126.3,126.9,127.5,128.1,128.7,129.3,144.3,144.9,145.5,146.1,146.7,147.3,147.9,148.5,149.1,149.7,150.3,150.9,151.5,152.1,152.7,153.3,153.9,154.5,155.1,155.7,156.3,156.9,157.5,158.1,158.7,159.3,159.9,160.5,161.1,161.7,162.3,162.9,163.5,164.1,164.7,165.3,165.9,166.5,167.1,167.7,168.3,168.9,169.5,170.1,170.7,171.3,171.9,172.5],crash:[19.2,28.8,38.4,48,57.6,69.6,91.2,100.8,110.4,120,129.6,144,153.6,163.2,172.8],china:[24,33.6,43.2,52.8,96,105.6,115.2,124.8,148.8,158.4,168]};var Yt=.3,Ca=1.2,Lr=184.8,vf=n=>440*2**((n-69)/12),xf=32/Ca,l5=vf(60),c5=[[0,60],[3,65],[6,67],[8,68],[11,67],[14,65],[16,65]],Sr=432*Yt,sh=n=>{let t=(n-Sr)/Ca;if(t<0)return 0;if(t<6)return 2**Math.floor(t)/Ca;if(t<8)return xf*(l5/xf)**((t-6)/2);let e=(t-8)*4;return vf(c5.findLast(i=>e>=i[0])[1])},Mr=[0],K0=1/960;for(let n=0;n<14.4/K0;n++)Mr.push(Mr[n]+sh(Sr+(n+.5)*K0)*K0);var tl=n=>{let t=xe((n-Sr)/K0,0,Mr.length-1.001),e=Math.floor(t);return Mr[e]+(Mr[e+1]-Mr[e])*(t-e)},Te=Dn.kicks.map(([n,t,e,i,s,r])=>({t:n,q:t,k:e,n:i,m:s,p:r}));for(let n=0,t=0;t<31;t++){for(;tl(Sr+n/960)<t;)n++;let e=Sr+n/960;Te.push({t:e,q:Math.floor((e-Sr)/Yt+.01)+432,k:0,n:1,m:29,p:1})}Te.sort((n,t)=>n.t-t.t);Te.forEach((n,t)=>n.i=t);var j0=new Map;for(let n of Te)j0.has(n.q)?j0.get(n.q).push(n):j0.set(n.q,[n]);var Ji=n=>j0.get(n)||[],oi=n=>Ji(n).length,rh=.004,br=n=>{let t=-1,e=Te.length;for(;e-t>1;){let i=t+e>>1;Te[i].t<=n+rh?t=i:e=i}return t},Ls=n=>Te[br(n)],Ia=n=>{let t=Ls(n);return t?Math.max(0,n-t.t):99},$i=(n,t)=>Ji(t).filter(e=>e.t<=n+rh),yf=(n,t)=>{let e=[];for(let i=br(n);i>=0&&n-Te[i].t<t;i--)e.push(Te[i]);return e},el=(n,t=.09)=>{let e=br(n);if(e<0)return-1;let i=e%2?1:-1,s=(Te[e+1]?.t??1e9)-Te[e].t;return-i+2*i*Tn((n-Te[e].t)/Math.min(t,s*.85))},Mf=n=>{let t=Ls(n);if(!t)return[0,0,0];let e=Math.max(0,n-t.t),i=Math.exp(-e*20)*Math.cos(e*70),s=t.p===0?.25:t.p===5?1.5:1,r=Ne(t.i,5)*6.283;return[Math.cos(r)*.17*s*i,Math.sin(r)*.17*s*i,(Ne(t.i,9)-.5)*.02*s*i]},nl=(n,t)=>n.findLast(e=>e[0]<=t+rh),Sf=(n,t)=>{let e=nl(n,t);return e&&t<e[0]+e[1]?e:null};var il=[],He=(n,t,e,i)=>il.push([(n*4+t)*Yt,e*Yt,i?1:-1]);for(let n=0;n<10;n++)if(n<8)He(n,0,1.8,1),He(n,2,1.8,0);else for(let t=0;t<4;t++)He(n,t,.9,t%2===0);for(let n of[39,99])He(n,1,.95,1),He(n,2,.95,0),He(n,3,.45,1),He(n,3.5,.45,0);for(let n=58;n<66;n++)He(n,0,.9,1),He(n,1,.45,0),He(n,1.5,.45,1),He(n,2,.9,0),He(n,3,.9,1);He(75,1,.95,1),He(75,2,.95,0);He(145,0,1.8,1),He(145,2,1.8,0),He(148,2,1.8,1),He(149,0,1.8,0),He(149,2,2.4,1);il.sort((n,t)=>n[0]-t[0]);var ah=il,wr=n=>{let t=il.findLast(i=>i[0]<=n);if(!t)return-1;let e=xe((n-t[0])/t[1]);return t[2]*(2*(e*e*(3-2*e))-1)};var Zt=-3.7,Ie=23.2,al={light:null,fx:null},Ae=(n,t,e="#ffffff",i=-7,s=10)=>al.light={sun:n,hemi:t,tint:e,x:i,y:s},hh=(n,t,e,i)=>Aa.glare.value.set(n,t,e,i),Ki=(n,t=Zt,e="enamel")=>de(e,0,t-6,0,400,12,6,n,[0,0,0,0]),vt=(n,t,e,i)=>Q.at(()=>(Q.tr(n,t,e),i())),bs=(n,t=14)=>Math.exp(-Ia(n)*t),Hn=(n,t,e,i,s,r,a,o,l,c=1,h=A.wood)=>{let d=s-i;if(!(d<0||d>.75))for(let u=0;u<a;u++){let f=Ne(r,u),m=Ne(r+.5,u),x=Ne(r+.25,u),_=5+11*f,p=o*_+(m-.5)*7*c,M=l*_+(x-.3)*7*c,w=(.07+.13*x)*(1-d/.75);de("enamel",n+p*d,t+M*d-17*d*d,e+(f-.2)*5*d,w*1.7,w,w,ri(h,"#fff3d6",m*.7),null,(m*30-15)*d+f*6)}},h5={blue:[A.blue,A.white],yellow:[A.yellow,A.black],green:[A.green,A.white],white:[A.white,A.black],red:[A.red,A.white]},ws=(n,t,e,i,s,{x:r=0,y:a=2.6,z:o=1.2,tone:l="blue",s:c=1}={})=>{let h=n-t;if(h<-.05||h>e+.3)return;let[d,u]=h5[l],f=Math.max(Zi(i)*1.05,Zi(s)*.62)+.9,m=a<0?-1:1;vt(r,a+m*((1-vs(h/.28))*7+Xi((h-e)/.3)*8),o,()=>{Q.sc(c),Q.rz(.05*Math.exp(-h*5)*Math.sin(h*22));for(let x of[-1,1])de("steel",x*f*.36,m*5.6,0,.07,9,.07,A.steel);ih(+f.toFixed(2),2.2,d),vt(0,0,0,()=>gf(f-.4,1.8)),vt(0,.16,.12,()=>fn(i,1.05,u)),vt(0,-.72,.12,()=>fn(s,.62,u))})},Pa=(n,t,e,i,s,r,a=0)=>vt(t,e,i,()=>(Q.rz(a),Q.sc(s),mf(n,r))),rl=[A.blue,A.yellow,A.red,A.green],lh=n=>n===A.yellow||n===A.white?A.black:A.white,Da=(n,t,e,i,s,r)=>{let a=i?"#b7432f":"#071a38",o=i?"#7c2c20":"#05132b",l=r&&nl(Dn.singing,s);for(let c=-5;c<9;c++)vt(n+c*4.2*e,t,-1.05,()=>{Q.sc(e),de("enamel",0,-2,0,4.2,6,.2,a),lt("shed",o);let h=r&&l&&(l[2]+c+40)%3===0&&s-l[0]<l[1]+.2;ys(h?1.1:i?0:.12,()=>lt("shedGlass",h?"#ffd46b":i?"#bfe0ee":"#21477c"))})};Wt("shed","enamel",jt(rn([[-2.1,1],[2.1,1],[2.1,3.1]]),.2,0),16);Wt("shedGlass","enamel",jt(rn([[1.72,1.15],[2,1.15],[2,2.72],[1.72,2.58]]),.04,0,.2),16);Wt("tooth","steel",jt(rn([[0,0],[1,0],[.86,1]]),.6,0),260);Wt("sunDisc","sheet",jt(new nn().absarc(0,0,1,0,un),.12,.01,0,72),4);var uh=(n,t,e,i=Pn)=>vt(n.x,n.y,n.z||0,()=>{let s=n.s||1,r=-.32-.1*t,a=qe+.12-.05*Math.abs(t);Q.sc(n.flip?-s:s,s,s),ve({y:a,lean:r,near:[1.75+.75*t,3.35-.22*t],far:[1.25+.7*t,3-.22*t],fl:[-1.25,.27],fr:[.75,.27],c:e,gogs:e===A.green?A.white:A.yellow,glass:A.black,hold:i&&(()=>(Q.rz(-.28),i()))})}),Lf=(n,t)=>{let e=Ji(n),i=Math.max(1,e.length);return e.reduce((s,r)=>s+(t>=r.t?vs((t-r.t)/Math.min(.1,Yt/i*.95)):0),0)},u5=(n,t,{q0:e,two:i,day:s,bg:r=A.blue,wide:a=1,tilt:o=0})=>{let c=Math.floor(t+.001),h=t-c,d=x=>Math.min(.98,5.2/x),u=x=>(x-e)*2.05;if(Ae(2.1,.62),s){Me(A.sky);let x=u(t);vt(x+5,2.6,-1.18,()=>(Q.sc(2.5,2.5,.6),lt("sunDisc",A.yellow))),Da(x-x*.45%4.2+1,Zt+1.4,1,!0,n)}else Me(r);Ki(s?"#5d6166":A.white);for(let x=c-11;x<=c+8;x++){let _=x<e,p=_?[1,2,3,4][(x%4+4)%4]:oi(x),M=_?p:x>c?0:Lf(x,n),w=d(p||1);if(M>.01)for(let v=0;v<Math.max(1,p);v++){let T=Zt+(M-v-.5)*w;T<Zt-w||(de("wood",u(x),T,0,2.05*.93,w*.94,1.7,A.wood,[x*3.1,v*.4,0,Ne(x,v)*3]),T>Zt&&vt(u(x),T-w*.32,.86,()=>fn(String(p-v),w*.92,A.black)))}}let f=(x,_,p)=>{let M=c-x,w=Math.max(1,M<e?1:oi(M)),v=(M<e?[1,2,3,4][(M%4+4)%4]:Lf(M,n))*d(w),T=le(h,.62,1),L=(M<e,0),g=x?zt(v,(M+1<e?1:oi(M+1))*d(oi(M+1)||1),T)+Math.sin(T*Math.PI)*1.1:v*(1-Xi((h-.7)/.3))+Math.sin(T*Math.PI)*.9+L,b=.55*Math.exp(-Ia(n)*11)*(T>0?1-T:1),I=x?0:T;vt(u(M+T),Zt+g,0,()=>{Q.sc(.6),ve({y:qe+.2-b*1.1,lean:-.12-.15*I,near:[1.4+.3*b,6.1-b*2.4],far:[-1.2,5.7-b*2],fl:[-.55-.9*I,.27+.8*I],fr:[.55+1*I,.27+.5*I],c:_,gogs:p?null:A.yellow,hold:()=>(Q.rz(.9-b*1.4),Pn(p?A.red:A.yellow))})})};f(0,A.white),i&&f(1,A.green,!0);let m=Ls(n);return m&&m.q===c&&Hn(u(c),Zt+.2,1,m.t,n,m.i,12,0,.5,1.6),{x:u(t)+1.2,y:.9,z:Ie*a,tx:u(t)+1.2,ty:.55,roll:o}},bf=[.42,-.5,1.25,.12,-.95,.75,-.2,1.05],wf=["","\xC9\xC9N","TWEE","DRIE","VIER","VIJF","ZES","ZEVEN","ACHT"],d5=(n,t,{words:e,tones:i=rl,blade:s="disc16"})=>{let r=Math.floor(t+.001),a=t-r,o=Ji(r),l=Math.max(1,o.length),c=i[(r+(r>>2))%i.length],h=lh(c),d=e?wf[l]:String(l),u=e?Math.min(l===1?9.8:12,14.6/Zi(d)):12.4,f=bf[(r*3+l)%8]*(e?.7:1),m=gr*u,x=m/2*Math.sin(f),_=(e?9:7.4)/(l+.6);Ae(2.1,.62),Me(c);let p=$i(n,r),M=o.map((w,v)=>x+(v-(l-1)/2)*_);return vt(0,-m/2+(e&&l===1?-.8:.05),-.9+.1*a,()=>{Z0(M,(w,v,T)=>{let L=0,g=0;o.forEach((b,I)=>{let R=I<p.length?Tn((n-b.t)/.09):0;L+=(w>I?1:-1)*.16*R,g+=(w>I?1:-1)*.24*R*(I%2?-1:1)}),vt(Math.cos(f)*L-Math.sin(f)*g,Math.sin(f)*L+Math.cos(f)*g,.25*(w%2)*Math.min(1,p.length),()=>fn(d,u,h,{cut:[f,v,T],sp:e?.01:0}))})}),p.forEach((w,v)=>{let T=n-w.t,L=.17,g=T/L,b=v%2?-1:1,I=M[v]-x,R=zt(-13,13,g)*b,P=Math.cos(f)*I-Math.sin(f)*R,O=Math.sin(f)*I+Math.cos(f)*R;g<1.15&&vt(P,O,.8,()=>(Q.rz(f),Q.ry(.9),Q.rz(-T*60*b),Q.sc(2.5),lt(s,A.steel))),Hn(Math.cos(f)*I,Math.sin(f)*I,.6,w.t+.03,n,w.i,16,-Math.sin(f)*b,Math.cos(f)*b,2.2,h)}),{x:0,y:0,z:Ie-.9*a,tx:0,ty:0,roll:(r%2?1:-1)*.02,need:e?15.8:void 0}},ov={let:A.blue,nosaw:A.yellow,bril:A.yellow,bolt:A.red,stop:A.blue,oor:A.yellow,blade:A.green,nocup:A.blue},f5=(n,t,{q0:e,bg:i=A.green,s=1.75,seed:r=0})=>{let o=Math.floor(t+.001),l=h=>(h-e)*4.6;Ae(2.1,.62),Me(i),de("steel",0,3.95,-.6,900,.14,.14,A.steel);for(let h=o-3;h<=o+3;h++){let d=h>=e?Ji(h):[],u=d.length,f=$0[(h*5+r)%$0.length],m=bf[(h*3+r)%8],x=$i(n,h).length&&h>=e?$i(n,h):[],_=l(h),p=d.length?d[u-1].t:1e9,M=.1*Math.sin(n*9+h)*Math.exp(-Math.max(0,n-(h-1)*Yt)*2);for(let v of[-.45,.45])de("steel",_+v,2.8,-.62,.05,2.4,.05,A.steel);if(!x.length){Pa(f,_,.2,-.5,s,void 0,M*.3);continue}let w=d.map((v,T)=>(T-(u-1)/2)*(1.7/(u+.4)));Z0(w,(v,T,L)=>{let g=0;d.forEach((R,P)=>g+=(v>P?1:-1)*.13*(P<x.length?Tn((n-R.t)/.08):0));let b=Math.max(0,n-p-.05-.04*v),I=v-u/2;Pa(f,_+Math.cos(m)*g*s+I*3*b,.2+Math.sin(m)*g*s-24*b*b,-.5+5*b,s,[m,T,L],I*3.2*b*(Ne(h,v)>.5?1:-1))}),x.forEach((v,T)=>{let L=n-v.t,g=L/.17,b=(h+T)%2?-1:1,I=zt(-9,9,g)*b,R=w[T]*s;g<1.15&&vt(_+Math.cos(m)*R-Math.sin(m)*I,.2+Math.sin(m)*R+Math.cos(m)*I,.5,()=>(Q.rz(m),Q.ry(.9),Q.rz(-L*60*b),Q.sc(1.7),lt("disc16",A.steel))),Hn(_,.2,.4,v.t+.03,n,v.i,12,-Math.sin(m)*b,Math.cos(m)*b,1.6,A.white)})}let c=l(o+le(t-o,.35,1));return{x:c+.9,y:0,z:Ie*.86,tx:c+.5,ty:0,roll:-.03}},Tr=(n,t,e,i)=>({lean:-.28,y:qe-.05+.25*Math.abs(Math.cos(n)),fl:[Math.cos(n+Math.PI)*1.5,.3+Math.max(0,Math.sin(n+Math.PI))*1.3],fr:[Math.cos(n)*1.5,.3+Math.max(0,Math.sin(n))*1.3],near:e?[1.1+.4*Math.sin(n*2),6.4]:[.6-Math.cos(n)*1.5,3.7+.5*Math.abs(Math.cos(n))],far:e?[-.4-.4*Math.sin(n*2+1),6.5]:[.6+Math.cos(n)*1.5,3.7],elbow:e?-1:1,elbow2:1,c:t,gogs:i,look:e&&Math.sin(n*.5)>.2?-1:1}),ch=n=>{let t=br(n);if(t<0)return 0;let e=Math.min(.42,(Te[t+1]?.t??Te[t].t+.3)-Te[t].t);return(t+xe((n-Te[t].t)/e))*Math.PI},Tf=(n,t,{q0:e,bg:i=A.green,both:s,stop:r=1e9})=>{let o=w=>(Math.min(w,r)-e)*2.7,l=o(t),c=-1.3,h=2.5;Ae(2.1,.62),Me(i);for(let w=Math.floor(l/9)-1;w<l/9+3;w++)Pa($0[(w+24)%8],w*9-1,2.7,-1.15,1.15),de("steel",w*9-1,-2,-1.15,.16,7,.1,A.steel);let d=br(n),u=o(r),f=o(Math.max(e,Te[Math.max(0,d)].t/Yt));(d<0||Te[d].q<e)&&(f=o(e));let m=Math.min(f+24,u);m>f&&de("wood",(f+m)/2,c-.75,0,m-f,1.5,1.6,A.wood,[(f+m)/2%97,0,0,.4]);for(let w=d;w>d-14&&w>0;w--){let v=Te[w].t/Yt,T=Te[w-1].t/Yt;if(v<e+.01)break;let L=o(Math.max(T,e)),g=o(v),b=n-Te[w].t;b>.9||g-L<.05||(de("wood",(L+g)/2-1.2*b,c-.75+1.6*b-21*b*b,2.5*b,g-L-.07,1.5,1.6,A.wood,[(L+g)/2%97,0,0,.4],(Ne(w,2)-.6)*7*b),Hn(g,c-.4,.9,Te[w].t,n,w,9,-.7,.5,1.3))}let x=Math.max(0,t-r)*Yt;vt(l-.1+x*1.5,c+.55-26*Xi(x/1),-.1,()=>(Q.rz(-n*17),Q.sc(h),lt("disc16",A.steel)));let _=t>r,p=_?ch(r*Yt)+Math.min(x*24,14):ch(n),M=Math.max(0,n-(r+2)*Yt);return vt(l+5.1,c-26*M*M,.1,()=>{Q.sc(.74),_&&x>.42?ve({c:A.green,gogs:null,front:!0,near:[1.5,5-M*0],far:[-1.5,5],fl:[-.4,.27],fr:[.4,.27],elbow:1,elbow2:-1}):ve(Tr(p,A.green,!0,null))}),s&&vt(l-3.4,c-1.2,.5,()=>(Q.sc(.74),ve({...Tr(p+1.5,A.white,!1,A.yellow),near:[2.3,3.4],far:[1.6,3.2],hold:()=>(Q.rz(-.1),vr(n*40))}))),{x:l+2.2,y:.4,z:Ie*.92,tx:l+2.4,ty:.1,roll:.035}},dh=(n,t,e)=>{let i=Tf(n,t,{...e,stop:e.stop}),s=n-(e.stop+2)*Yt;return s>0&&vt(i.x,-2.9,-1,()=>(Q.sc(1+.05*s),fn("ZAAG!",6.1,A.white))),i},p5=(n,t,{q0:e,bg:i=A.yellow,two:s,day:r})=>{let o=Te.filter(m=>m.q>=e&&m.t<=n).reduce((m,x)=>m+.2*Tn((n-x.t)/.22),0),l=o+t*.1,c=-13-1.7,h=0;Ae(2.1,.62),r?(Me(A.sky),Da(-t*1.1%4.2,-3.2,1,!0,n)):Me(i),vt(0,c,-.6,()=>(Q.rz(l),Q.sc(13,13,9),lt("disc24",A.steel)));let d=l*26,u=[[0,A.white]];s&&u.push([-3.6,A.green]);for(let[m,x]of u){let _=-m/13,p=.35*Math.abs(Math.sin(l*12+m))+.5*bs(n,9);vt(Math.sin(-_)*(13-.6),c+Math.cos(_)*(13-.85)+p,.1,()=>{Q.sc(.78),Q.rz(_+.05*Math.sin(n*9+m)),ve({...Tr(d+m,x,!1,x===A.white?A.yellow:null),lean:.05,near:[1.9,4.9+.5*Math.sin(n*13)],far:[-1.9,4.9-.5*Math.sin(n*13)],elbow:1,elbow2:-1})})}let f=Ls(n);return f&&Hn(6,c+Math.sqrt(133),.5,f.t,n,f.i,10,.5,.8,1,"#fff0b8"),{x:h,y:.7,z:Ie*.9,tx:0,ty:.4,roll:.05*Math.sin(t*.4)}},m5=(n,t,{q0:e,len:i=8,bg:s=A.blue})=>{Ae(2.1,.62),Me(s);let r=0,a=Te.filter(h=>h.q>=e&&h.q<e+i);a.forEach(h=>r+=n>=h.t?Tn((n-h.t)/.16)/a.length:0);let o=zt(-8.6,3.4,r),l=.12*Math.sin(n*90)*bs(n,8);for(let h of[-1,1])de("wood",3.4,h*1.75+h*.12+l*h,0,14,3.5,4,A.wood,[3,h*1.75,0,1.2],h*.018*r);vt(o,0,.3,()=>(Q.rx(Math.PI/2-.22),Q.rz(-n*21),Q.sc(6.4,6.4,5),lt("disc24",A.steel)));let c=Ls(n);if(c)for(let[h,d]of[[0,26],[.09,16]])Hn(o+5.6,0,2.2,c.t+h,n,c.i+h*7,d,-.9,.25,2.4);return{x:-.5+r,y:1.3,z:Ie*.8,tx:.4,ty:0,roll:-.05}},g5=(n,t,{q0:e,two:i})=>{let s=t-e,r=s<1?-1:wr(n),a=le(s,1,4);Ae(2,.62),Me(i?A.blue:A.green),Ki(A.white);let o=Math.exp(-Math.max(0,s)*5);vt(-1.5,Zt,0,()=>{ve({y:qe-.1,lean:-.3+.12*o,head:-.25,near:[1.7+.42*r,3.75],far:[2.2,2.35],fl:[-1,.27],fr:[.8,.27],elbow2:1,hold:()=>(Q.rz(-.1),Q.sc(.52),Pn())}),de("wood",3.35,3.05,-.2,2.5,.2,.2,A.wood,[0,.4,0,0])}),i&&vt(5,Zt,0,()=>(Q.sc(-.9,.9,.9),ve({c:A.green,gogs:null,lean:-.1,head:-.12-.05*r,near:[.7,3],far:[.5,3.1],fl:[-.45,.27],fr:[.4,.27]})));for(let l=0;l<14;l++){let c=Ne(l,3),h=(e+1+c*3)*Yt,d=n-h;d>0&&de("enamel",1.05+(Ne(l,1)-.5)*1.1*Math.min(1,d*2),Math.max(Zt+.05,-.7-9*d*d),.4,.09,.05,.07,A.wood)}return{x:.9,y:.1,z:Ie*.78-a,tx:.9,ty:-.2,roll:0}},_5=(n,t,{bg:e=A.yellow,day:i,two:s})=>{let r=Math.floor(t+.001),a=Math.max(1,oi(r)),o=4,l=el(n),c=.4;Ae(2.1,.62),i?(Me(A.sky),Da(0,1.2,1.2,!0,n)):Me(e);for(let h=0;h<o;h++){let d=h<a,u=-4.35+h*2.12,f=1.8-h*.9,m=d?.25*bs(n,12):0;de("wood",0,u-.14,f,60,.28,.85,A.wood,[h*5,0,0,h]);for(let x=-4;x<=4;x++){let _=s&&(x+h)%2!==0,p=x*2.75+h%2*1.35-.4;d?uh({x:p,y:u+m,z:f,s:c,flip:_&&!1},x%2?l:-l,_?A.green:A.white):vt(p,u-.05,f,()=>(Q.sc(c),ve({y:qe-1.15,lean:-.12,head:-.2,near:[1.2,1.5],far:[.7,1.4],fl:[-.7,.27],fr:[.6,.27],c:_?A.green:A.white,gogs:_?null:A.yellow,knee:1})))}}return{x:.6*Math.sin(t*.2),y:1.4,z:Ie*.93,tx:0,ty:.05,roll:.02*(r%2?1:-1)}},x5=(n,t,{q0:e,bg:i=A.blue,len:s=8,still:r})=>{let a=i===A.yellow?A.black:A.white,o=14.4/Zi("VEILIGHEIDS"),l=14.4/Zi("BRIL"),c=-4.05,h=c+l*gr+.32;Ae(2.1,.62),Me(i),hh(zt(-9,9,xe((t-e)/4)),1,5,.3);let d=r?[]:Te.filter(p=>p.q>=e&&p.q<e+s),u=d.filter(p=>p.t<=n+.004),f=Math.min(d.length,12),m=bs(n,13);vt(0,h,-.6,()=>fn("VEILIGHEIDS",o,a,{each:p=>Q.tr(0,r?0:.05*m*((p+u.length)%2*2-1))}));let x=d.slice(0,f).map((p,M)=>.15+(M+.5)/f*l*gr),_=x.map((p,M)=>M*5%f);return vt(0,c,-.6,()=>Z0(x,(p,M,w)=>{let v=u.length-1-(_[p%f]||0),T=v>=0&&v%f<3?1:0;Q.at(()=>(Q.tr(u.length?(Ne(p,Math.min(u.length,99))-.5)*1.5*m*(.4+T)+(p%2?.1:-.1)*Math.min(1,u.length/f):0),fn("BRIL",l,a,{cut:[Math.PI/2,M,w]})))})),vt(-1.05,c+l*gr*.62+.4*m*(r?0:1),.95,()=>(Q.rz(-.06+.05*m),Q.sc(5.1,5.1,3),xr(A.yellow,A.black))),u.slice(-3).forEach((p,M)=>{let w=n-p.t,v=w/.2,T=p.i%2?1:-1;v<1.1&&vt(zt(-13,13,v)*T,c+x[p.i*5%f||0],.7,()=>(Q.rx(1.2),Q.rz(-w*60*T),Q.sc(2.3),lt("disc16",A.steel))),Hn(-6+Ne(p.i,1)*12,c+2.5,.8,p.t,n,p.i,14,T,.5,2,a)}),{x:0,y:r?-.95:0,z:Ie*(r?1.42:1.13),tx:0,ty:r?-.95:.12,roll:0,need:15.6}},v5=(n,t,{bg:e=A.blue,dark:i=0,c:s=A.white,n:r,tag:a})=>{let o=Math.floor(t+.001),l=Ji(o),c=r??Math.max(1,l.length),h=r?c:$i(n,o).length,d=bs(n,11)*(1-i),u=5.4;return Ae(zt(2.1,.12,i),zt(.62,.05,i)),Me(e),vt(0,-7.4-.5*d,-.9,()=>(Q.sc(u*1.15),lt("torso",s))),vt(0,.35-.55*d,-.6,()=>{Q.rz(.05*d*(o%2?1:-1)),Q.sc(u*1.25),lt("head",s)}),vt(0,.1-.75*d,.95,()=>{if(Q.rz(.05*d*(o%2?1:-1)),Q.sc(u*1.42),ys(i*.55,()=>xr(e===A.yellow?A.blue:A.yellow,A.deep,i?A.white:"#2b63a8")),!a){vt(-.33,-.17,.2,()=>fn(String(c),.37,A.white));for(let f=0;f<h;f++){let m=.42/c;vt(.14+f*m,-.15,.2,()=>(Q.sc(m*.96,.23,.05),lt("tooth",A.white)))}}}),a&&ws(n,62*Yt,.52,"Zaag aan.","\u306E\u3053\u304E\u308A\u59CB\u52D5",{y:-2.9,z:3,tone:"yellow",s:.8}),{x:.4*Math.sin(t),y:0,z:Ie*.95-.5*d,tx:0,ty:.1,roll:0}},y5=(n,t,{q0:e})=>{let i=Math.floor(t+.001),s=Ji(i),r=Math.max(1,s.length),a=rl[i%4],o=$i(n,i).length,l=Math.max(3.6,r*2.55),c=xe(l/14,.84,1.5);Ae(2.1,.62),Me(a);let h=-4.3*c+.2;Ki(lh(a)===A.black?A.black:A.white,h),vt(0,h+.35,-1.1,()=>(Q.sc(1,1,.3),fn(String(r),11.4*c,lh(a)===A.black?A.red:A.yellow)));for(let d=0;d<o;d++){let u=n-s[d].t,f=vs(u/.09);vt((d-(r-1)/2)*2.55-.7,h-(1-f)*5,.9,()=>(Q.sc(.78),uh({x:0,y:0},(d%2?1:-1)*el(n),d%2?A.green:A.white)))}return{x:0,y:.4,z:Ie*c,tx:0,ty:0,roll:(i%2?1:-1)*.025}},M5=(n,t,{q0:e,two:i})=>{let s=t-e,r=Math.min(3,Math.floor(s/4+.001)),a=r+1,o=[A.blue,A.yellow,A.red,i?A.blue:A.green][r],l=[A.yellow,A.red,A.black,A.yellow][r],c=wf[a],h=Math.min(a===1?9.6:12,14.6/Zi(c)),d=s-r*4,u=1-Tn(d%(1/a)*a*.7);Ae(2.1,.62),Me(o),vt(0,-gr*h/2+(a===1?-.85:.1),-1,()=>fn(c,h,l,{sp:.01,each:m=>Q.tr(0,.02*u*(m%2?1:-1),0)}));let f=i?2:1;for(let m=0;m<f;m++)for(let x=0;x<a;x++){let _=Math.floor(d*a+.001),p=(_%2?-1:1)*(1-2*(1-Tn((d*a-_)*1.5))),M=(x-(a-1)/2)*(a>3?3.5:3.9)-.9,w=vs((d-x*.12)/.7);vt(M,-4.6-(1-w)*6,1+m,()=>(Q.sc(a>3?.6:.68),uh({x:m*1.2,y:m?-1:0},p,m?A.green:A.white,i?Pn:r&&x%2?Pn:Pn)))}return{x:0,y:0,z:Ie*(1.02-.012*d),tx:0,ty:0,roll:[.02,-.025,.03,-.02][r],need:15.8}},fh=(n,t=0)=>{ys(t,()=>{ih(3.2,4.6,A.green,.16),de("enamel",0,-.35,.13,2.1,3.7,.04,n>.5?"#0b2b20":A.white)})},ph=(n,t)=>{if(t<6){let v=wr(n),T=le(t,0,1.5);return Ae(1.5*T,.16*T,"#dfe9ff",-12,5),Me("#0d2f57"),de("wood",2,-2.6,0,40,4.2,3,A.wood,[0,0,0,.5]),vt(-9.5+3.4*v,1.55,.2,()=>(Q.rz(-.09),Q.sc(3.4),lt("handBlade",A.steel))),ah.filter(L=>L[0]<=n).forEach((L,g)=>[.05,.16,.27,.38].forEach((b,I)=>Hn(-1.5,-.5,1.6,L[0]+b,n,g*7+I,7,-.5*L[2],.2,.5))),{x:0,y:.6,z:Ie*.72,tx:0,ty:-.2,roll:-.04}}if(t<12){let v=n-6*Yt;return Ae(2,.3,"#fff3df"),Me("#123a6b"),Pa("let",0,.75+.05*Math.sin(n*5),-.7,2.7,void 0,.05*Math.exp(-v*3)*Math.sin(v*17)),ws(n,6*Yt,1.5,"Let op.","\u6CE8\u610F",{y:-3.1,tone:"yellow",s:.95}),{x:0,y:0,z:Ie*(1.02-.02*v),tx:0,ty:0,roll:.015}}if(t<20){let v=n-12*Yt,T=vs((n-15.6*Yt)/.32),L=3.35;Ae(2,.42,"#fffaf0"),Me("#0b4a91");let g=Math.sin(xe((t-17)/2.4)*un)*.35;return vt(0,.7,-.7,()=>{Q.sc(L),lt("s-rim",A.white),lt("s-disc",A.blue),Q.tr(g*.1,0),lt("s-face",A.white),t>15&&vt(g*.12,zt(2.4,0,T),.08,()=>(Q.tr(0,.14,.03),Q.sc(.66,.66,.5),xr(A.yellow,A.black)))}),hh(zt(-8,8,xe((t-15.6)/3)),1.5,3.5,.5),ws(n,12*Yt,2.05,"Draag uw veiligheidsbril.","\u5B89\u5168\u30E1\u30AC\u30CD\u7740\u7528",{y:-3.15,s:.86}),{x:0,y:0,z:Ie*(.98-.03*v),tx:0,ty:0,roll:-.015}}let e=t-20,i=xe(e/4),s=xe((e-5.5)/6),r=[34,38,40],a=r.findLast(v=>v<=t),o=a?(t-a)*Yt:9,l=a?Math.exp(-o*7)*(1-Math.exp(-o*60))*1.4:0,c=le(t,41,43.5),h=c*.05*Math.sin(n*160);Ae(2.05,.55,"#fffaf0"),Me(A.blue),Ki(A.white);let d=-5.6;vt(d,1.6,-1.1,()=>(Q.rz(.12*Math.exp(-Math.max(0,e-.5)*1.6)*Math.sin(e*6)),Q.sc(1.75),lt("s-rim",A.white),lt("s-disc",A.blue))),de("steel",d,-2.3,-1.12,.2,4.4,.1,A.steel),vt(6.9,-1.35,-1.1,()=>fh(0));let u=6.8,f=t>43?1:0;vt(u,Zt+.55,-.82,()=>(Q.sc(.62,.62,.5),f?ve({c:A.green,gogs:null,front:!0,near:[1.3,5.4+h*4],far:[-1.3,5.4-h*4],elbow:1,elbow2:-1,fl:[-.45,.27],fr:[.45,.27]}):ve({...Tr(.7,A.green,!1,null)}))),de("wood",2.6,Zt+1.75,-.1,4.4,.3,1.5,A.wood,[0,0,0,0]);for(let v of[-1,1])de("wood",2.6+v*1.7,Zt+.8,-.1,.3,1.6,1,A.wood,[v,3,0,1]);let m=zt(zt(d,-3.4,i),-.6,s),x=i<1?zt(1.6-qe,Zt,i*i)+Math.sin(i*Math.PI)*1.4:Zt,_=Math.exp(-Math.max(0,e-4)*2.2)*(e>4?1:0),p=(e-5.5)*Math.PI,M=s>0&&s<1;vt(m,x,zt(-.9,.2,i),()=>{Q.sc(zt(.62,.86,i));let v={y:qe+.25-_*.9-l*.25,lean:-.1-_*.4+l*.32};i<1?ve({...v,lean:-.3,near:[1.6,5.6],far:[-1.2,5.4],fl:[-.9,.7],fr:[.7,1]}):M?ve({...v,near:[.5-Math.cos(p)*.9,2.8],far:[.3+Math.cos(p)*.9,2.8],elbow:1,fl:[-Math.cos(p)*.9,.27+Math.max(0,-Math.sin(p))*.7],fr:[Math.cos(p)*.9,.27+Math.max(0,Math.sin(p))*.7]}):s<1?ve(v):ve({...v,near:c?[1.7,3.4+c*1.1+h]:[2.1-l*1.9,2.9+l*1.3],far:c?[1.2,3.1+c*1.1+h]:[2.7,2.6],fl:[-.8,.27],fr:[.7,.27],hold:c?()=>(Q.tr(.3,-.6),Q.rz(.25*c),vr(t>40?n*34:0)):()=>lt("csCord",A.black)})}),c||vt(2.6,Zt+2.4+(t>40?.04*Math.sin(n*150):0),.3,()=>(Q.sc(.9),vr(t>40?n*30:0)));let w=le(t,41,48);return{x:zt(zt(-3,.6,le(e,0,9)),3.1,w),y:.3+w*.5,z:Ie*zt(zt(.8,.98,le(e,1,9)),.72,w),tx:zt(zt(-3,.6,le(e,0,9)),3.1,w),ty:zt(0,-.4,w),roll:.02*w}},Na=(n,t)=>{let e=t-192,i=t>=200,s=i?Sf(Dn.singing,n):null,r=nl(Dn.singing,n),a=le(t,230,236),o=le(t,264,280),l=Dn.singing.indexOf(r),c=l>0&&l>5?Dn.singing[l-1][2]:72,h=i&&r?zt(c,r[2],le(n-r[0],0,.09)):72,d=i&&r?(l%2?-1:1)*(1-2*le((n-r[0])/r[1])):0;Ae(zt(1.05+.35*a,2.05,o),zt(.42,.62,o),ri("#a9c6ff","#ffffff",o),-4,9),Me(ri(ri("#0a1f44","#0e2d63",a),A.sky,o));let u=zt(1.9,3.5,le(t,200,262))+zt(0,-9,o),f=zt(2.1,2.75,a);vt(3.6,u,-1.15,()=>(Q.sc(f,f,.6),ys(.3,()=>lt("sunDisc","#fff2cf")))),ys(.4,()=>{for(let P=0;P<46;P++){let O=(Ne(P,1)-.5)*34,D=.6+Ne(P,2)*10;Math.hypot(O-3.6,D-u)>f+.4&&o<1&&vt(O,D,-1.18,()=>(Q.sc((.5+Ne(P,3)*.9)*(1-o)),lt("rivet",A.steel)))}}),Da(-.5,Zt+1.5,1,o>.6,n,o<.1),Ki(ri("#123059","#5d6166",o));for(let P=0;P<5;P++)de("wood",-6.8+P*.95,Zt+.28+P%2*.52,1.4+Ne(P,4),.85,.5,.9,A.wood,[P,P,0,P]);de("wood",-1.6,Zt+.95,0,1.9,1.9,1.6,A.wood,[0,0,0,2]);let m=.05*Math.sin(t*Math.PI/4),x=(h-70)/15,_,p=le(t,262,264);p<.5&&vt(-1.6,Zt+1.75,0,()=>{Q.sc(.9);let P=2.35,O=.75,D=1.45-.35*x;Q.at(()=>{Q.tr(P,O,.42),Q.rz(D),_=cf(Q.m.clone(),4.1,.5+.8*x,-2-1.2*x,s?.02*Math.sin(n*38):0)});let F=_[_.length-1],H=P+Math.cos(D)*F[0]-Math.sin(D)*F[1],q=O+Math.sin(D)*F[0]+Math.cos(D)*F[1],z=_[24],j=P+Math.cos(D)*z[0]-Math.sin(D)*z[1],X=O+Math.sin(D)*z[0]+Math.cos(D)*z[1];vt(P,O-.1,.35,()=>(Q.rz(D-Math.PI/2+1.57),Q.sc(.8),lt("handGrip",A.yellow))),ve({x:0,y:.35,lean:-.12+m,head:.16+m*2,near:[j+1.75+d*1.15,X-.25],far:[H,q],fl:[1.55,-1.45],fr:[2.05,-1.45],knee:1,knee2:1,elbow:-1,elbow2:-1}),vt(j+d*1.15,X,.62,()=>(Q.rz(-.1),de("wood",0,.1,0,4.2,.1,.1,A.brown),de("enamel",0,-.08,0,4,.035,.06,A.white)))}),vt(-7.4,Zt+2.6,-1,()=>fh(1,.3*(1-o)));let M=t<212?0:1,w=xe((t-214)/13),v=le(t,227,229.5),T=zt(-7.2,4.2,w),L=t>=232&&t<264,g=L?wr(n):0,b=w*7*Math.PI,I=t>=204&&t<214?le(t,204,206):0;p<.5&&(M&&w<1?vt(T,Zt,1.9,()=>(Q.sc(.86),ve({c:A.green,gogs:null,y:qe+.1,lean:-.22,near:[1,3.3],far:[.7,3.2],fl:[-Math.cos(b)*.8,.27+Math.max(0,-Math.sin(b))*.6],fr:[Math.cos(b)*.8,.27+Math.max(0,Math.sin(b))*.6]}))):I&&vt(-7.4+zt(-1.2,.35,I),Zt+.4,-.8,()=>(Q.sc(.72,.72,.5),ve({c:A.green,gogs:null,lean:-.15,near:[1.1,4.4],far:[.4,3]}))),M&&w>=1&&(vt(5.9,Zt+.6,.4,()=>de("wood",0,0,0,1.7,1.2,1.4,A.wood,[4,1,0,1])),vt(5.9,Zt+1.05,.4,()=>{Q.sc(-.86,.86,.86),ve({c:A.green,gogs:null,y:zt(2.6,.45,v),lean:-.18-m,head:-.1+m*2.4,near:L?[2.2+.5*g,1.75]:[1.3,.9],far:L?[2.6,.7]:[1,.9],elbow2:1,fl:[1.2,-.85],fr:[1.7,-.85],hold:L?()=>(Q.rz(-.2),Q.sc(.5),Pn(A.red)):null})}),L&&de("wood",2.9,Zt+2.05,.2,2.2,.36,.36,A.wood,[0,0,0,1]))),ws(n,195*Yt,2,"De zaag zingt.","\u306E\u3053\u304E\u308A\u304C\u6B4C\u3046",{x:-1.5,y:2.5,z:1.5});let R=t<200?{x:0,y:.3,z:1,tx:0,ty:.2}:t<216?{x:-.6+.05*(t-200),y:-.6,z:.62-.004*(t-200),tx:.2,ty:-.2}:t<232?{x:-.6,y:.2,z:.92,tx:-.4,ty:.1}:t<248?{x:1.9,y:-.4,z:.66,tx:1.9,ty:-.5}:{x:.8,y:.8,z:.72+.022*Math.min(16,t-248),tx:.8,ty:zt(-.3,.9,xe((t-248)/16))};return{...R,z:R.z*Ie,roll:0}},mh=(n,t)=>{let e=Na(n,t),i=t-264,s=[264,266,268],r=s.findLast(u=>u<=t),a=(t-r)*Yt,o=Math.exp(-a*7)*(1-Math.exp(-a*60))*1.4,l=t>268?1:0,c=l*.05*Math.sin(n*150),h=le(t,271,274);vt(-1.2,Zt,.6,()=>(Q.sc(.9),ve({y:qe+.15-o*.25,lean:-.15+o*.32,near:h?[1.8,3.2+h*1.4+c]:[2-o*1.9,2.9+o*1.3],far:h?[1.3,3+h*1.4]:[2.6,2.5],fl:[-.8,.27],fr:[.7,.27],hold:h?()=>(Q.tr(.3,-.6),Q.rz(.35*h),vr(n*34)):()=>lt("csCord",A.black)}))),h||vt(1.3,Zt+2.25+c,.7,()=>(Q.sc(.9),vr(l*n*30))),h||de("wood",1.9,Zt+.8,.4,2.4,1.6,1.4,A.wood,[0,0,0,3]),vt(6.2,Zt,.6,()=>(Q.sc(-.9,.9,.9),ve({c:A.green,gogs:h>.5?A.white:null,glass:A.black,y:qe+.2-.2*Math.abs(Math.sin(t*Math.PI*.5)),lean:-.1,near:[1.2,4.6+.3*Math.sin(t*Math.PI)],far:[.8,3.2],fl:[-.6,.27],fr:[.6,.27],hold:()=>(Q.rz(.8),Pn(A.red))})));let d=le(i,0,16);return{x:1.8,y:.4,z:Ie*zt(.96,.74,d),tx:1.8,ty:.2,roll:.02*d,c:e}},ol=(n,t)=>{let e=t-296,i=t>300.9?wr(n):-1,s=le(t,300.6,301),r=le(e,2.4,3.1)-le(e,4.4,4.9);Ae(2,.62),Me(A.sky),Ki(A.white),de("wood",0,Zt+1.75,0,7.4,.42,1.8,A.wood,[0,0,0,0]);for(let a of[-1,1])de("wood",a*2.9,Zt+.8,0,.42,1.6,1.3,A.wood,[a,2,0,1]);for(let[a,o,l]of[[-1.9,A.white,1],[1.9,A.green,-1]])vt(a,Zt+1.8,.1,()=>{Q.sc(.92*l,.92,.92),ve({c:o,gogs:o===A.white?A.yellow:null,y:.42,lean:.02,head:-.3*s+.12*r,near:[1.15-.35*r,1.35+1.5*r],far:[.2,.95],fl:[.75,-1.72],fr:[1.2,-1.72],elbow:1,hold:()=>(Q.tr(.3,.1),Q.rz(.5*r),_f(o===A.white?A.blue:A.yellow))})});return Pa("nocup",5.6,1.7,-1.1,1.35),t>300.7&&vt(0,Zt+1.35+.95*i,1.05,()=>(Q.rz(Math.PI/2+.06),Q.tr(-2.2,.2),Q.sc(.9),lt("handBlade",A.steel))),ws(n,298*Yt,1.6,"Koffiepauze.","\u30B3\u30FC\u30D2\u30FC\u4F11\u61A9",{x:0,y:3.05,z:1,tone:"green",s:.82}),{x:0,y:.2,z:Ie*(.9-.006*e),tx:0,ty:-.1,roll:0}},sl=(()=>{let e=[4.35,3.38],i=Math.cos(-.2)*.2,s=Math.sin(-.2)*.2,r=1-i,a=r*r+s*s;return{s:.2,rot:-.2,p:[(r*e[0]-s*e[1])/a,(s*e[0]+r*e[1])/a]}})(),gh=n=>{let t=tl(n),e=Math.floor(t+.02),i=Ls(n),s=e+vs(xe((n-i.t)/.2)),r=9-s;Ae(2.1,.62),Me(rl[((Math.floor(r)-1)%4+4)%4],{z:-40});for(let a=Math.floor(r)-1;a<r+3.2;a++){let o=a-r,l=.92*sl.s**o;Q.at(()=>{Q.tr(1.1,.5,-1+0*o),Q.rz(sl.rot*o),Q.sc(l),Q.tr(-sl.p[0],-sl.p[1],(a-r)*0),vt(1.2,3.1,-.9,()=>(Q.sc(5.6),lt("s-rim",A.white),lt("s-disc",rl[(a%4+4)%4]))),vt(0,0,.1,()=>ve({y:qe+.2,lean:-.22,near:[1.8,3.45],far:[1.2,3.1],fl:[-1.1,.27],fr:[.7,.27],c:a%2?A.white:A.green,gogs:a%2?A.yellow:A.white,glass:A.black,hold:()=>(Q.rz(-.2),Pn(a%2?A.yellow:A.red))}))})}return{x:0,y:0,z:Ie,tx:0,ty:0,roll:0}},oh=n=>{let t=(n-464*Yt)/Yt,e=[[-99,0],[0,0],[3,1.55],[6,2.2],[8,2.55],[11,2.2],[14,1.55],[16,1.55]],i=0;for(let s=1;s<e.length;s++)i+=(e[s][1]-e[s-1][1])*le(t,e[s][0]-.55,e[s][0]+.15);return i},ll=(n,t)=>{let e=Math.max(sh(n),.8/Ca),i=xe(11/e,.09,4.2),s=tl(n),r=-2.6,a=11,o=le(t,440,470),l=-2.7,c=i*.62;Ae(2.1,.62,ri("#ffffff","#fff0cf",o)),Me(ri(A.deep,A.sky,o)),vt(2.6,zt(-9,1.5,le(t,446,474)),-1.15,()=>(Q.sc(zt(3.4,4.6,o),zt(3.4,4.6,o),.6),ys(.12,()=>lt("sunDisc",A.yellow))));let h=M=>l+oh(n+(M-r)/a);ff(h,-20,21,.35);let d=Math.ceil(s+(-15-r)/i),u=Math.floor(s+(17-r)/i);for(let M=d;M<=u;M++){let w=r+(M-s)*i;vt(w-i*.86,h(w)-.01,-.35,()=>(Q.sc(i,c,1.17),lt("tooth",A.steel)))}let f=le(t,452,462),m=ch(n)*(1-f)+s*.02*f,x=M=>Math.atan((h(r+M+.4)-h(r+M-.4))/.8),_=s-Math.floor(s);for(let[M,w,v]of[[0,A.white,0],[-3.3,A.green,1]]){let T=c*Math.max(0,1-(_+(v?.21:0))%1*1.15)*(1-f);vt(r+M,h(r+M)+T+.05,.1,()=>{Q.sc(.7),Q.rz(x(M)*.8);let L=.35*Math.sin(t*Math.PI*.5+v*2);f<.5?ve(Tr(m+v,w,!1,v?null:A.yellow)):ve({y:qe-.75,lean:-.3,head:.1,near:[2,4.1+L],far:[-1.9,4.5-L],fl:[-1.5,.27],fr:[1.25,.27],elbow:1,elbow2:-1,c:w,gogs:v?A.white:A.yellow,glass:A.black})})}if(f>.5)for(let M of[0,-3.3])for(let w=0,v=Math.floor(n*40);w<16;w++){let T=(v-w)/40;Hn(r+M-.9-(n-T)*9,h(r+M)+.1,.5,T,n,v-w+M,2,-.2,.55,.5,"#ffe27a")}let p=n-478*Yt;return p>0&&vt(.5,.6,1.2,()=>(Q.sc(zt(.9,1.05,Tn(p/.15))),fn("ZAAG!",5.7,A.red))),{x:.4,y:.6+.35*oh(n),z:Ie*.95,tx:.4,ty:.3+.35*oh(n),roll:-.03*f}},_h=(n,t,{q0:e})=>{let i=t-e,s=Math.floor(i/8+5e-4),r=xe((i-s*8)/7.6),a=el(n,.1),o=2.55,l=-1,c=.84,h=.1+r*(2*o+.25),d=[[0,1,0],[-2.6,.72,-.05],[2.6,.72,.05],[0,.9,.03]][s%4];Ae(2.1,.62,"#fff8e6"),Me(A.sky),vt(0,2,-1.18,()=>(Q.sc(5.4+.16*bs(n,9),5.4+.16*bs(n,9),.6),lt("sunDisc",A.yellow))),Da(-1,Zt+1.1,1.05,!0,n),Ki("#5d6166");let u=(x,_,p,M=0)=>Q.at(()=>{Q.tr(0,l-11*M*M,x+1.5*M),M&&(Q.tr(0,-o,0),Q.rx(1.9*M+5*M*M),Q.tr(0,o,0)),Q.ry(Math.PI/2),Q.sc(_,o,o),lt("log",A.wood,void 0,[p,-2.1,-1.545,0]),lt("bark",A.brown)});u(-.35,1.2,s),u(.75,.62,s+.5),s&&u(.75,.62,s-.5,(i-s*8)*Yt+.02);for(let x of[-1,1])vt(x*1.75,Zt+.32,.1,()=>(Q.rz(x*.5),de("enamel",0,0,0,1.5,.62,2,A.black)));let f=l+o-h,m=a*.78;vt(m,f+.25,.34,()=>(Q.sc(c),af()));for(let x of[-1,1])vt(x*5.15,Zt,.3,()=>{let p=(5.15-Ss/2*c-x*m)/.8,M=(f+.25+.85*c-Zt)/.8,w=xe((3.4-M)/3.4),v=x<0?A.white:A.green;Q.sc(-x*.8,.8,.8),ve({y:qe+.1-1.15*w,lean:-.2-.4*w+x*a*.2,near:[p,M+.3],far:[p,M-.2],fl:[-1.3,.27],fr:[.9,.27],c:v,gogs:x<0?A.yellow:A.white,glass:A.black})});return yf(n,.75).slice(0,9).forEach(x=>{for(let _ of[-1,1])Hn(_*Math.sqrt(Math.max(0,o*o-(o-h)**2)),f,.7,x.t,n,x.i+_*.3,7,_*.8,.4,1)}),{x:d[0],y:.5,z:Ie*d[1]-.12*(i-s*8),tx:d[0],ty:-.15,roll:d[2]}},xh=(n,t)=>{let e=t-576,i=le(t,583.5,585)-le(t,593.2,594),s=le(t,589.7,591)-le(t,592.6,593.4),r=xe((t-594)/6),a=wr(n),o=le(t,576,606);Ae(zt(1.95,1.75,o),zt(.58,.5,o),ri("#fff1da","#ffdcb0",o),zt(-9,-13,o),zt(8,6,o)),Me(ri("#1a63a8","#124a86",o)),Ki("#d9cfbd");let l=-5.7,c=1.35,h=Zt+2.35,d=i>.5;de("steel",l,-2.3,-1.12,.2,4.4,.1,A.steel),vt(l,1.6,-1.1,()=>(Q.sc(1.75),lt("s-rim",A.white),lt("s-disc",A.blue))),vt(6.9,-1.35,-1.1,()=>fh(r>.97?0:1,.1));for(let L=0;L<30;L++){let g=(Ne(L,1)-.5)*16,b=.4+Ne(L,2)*2.2;de("wood",g,Zt+.16+Ne(L,5)*.12,b,.5+Ne(L,3)*.9,.34,.5,A.wood,[L,L*.3,0,L%4],(Ne(L,4)-.5)*.5)}let u=4.3,f=.95,m=n-601*Yt,x=xe((t-599.1)/1.9),_=-(Math.PI/2+Math.asin((h-Zt-.3)/u)),p=m>0?.2*Math.exp(-m*7)*Math.abs(Math.sin(m*14.6)):0;de("wood",c,(h+Zt)/2,-.5,f,h-Zt,.4,A.wood,[0,0,0,.6]),vt(c+f/2,h,-.5,()=>(Q.rz(_*Xi(x)+p),de("wood",-f/2,u/2+.03,0,f,u,.4,A.wood,[0,1.2,0,.6])));let M=le(t,600.6,601.2);vt(-2.1,Zt,.4,()=>{Q.sc(.88),d?ve({front:!0,y:qe+.2,lean:-.75*s,near:[1.2+s*1.5,2.9-s],far:[-1+s*1.6,2.9-s*.8],fl:[-.5,.27],fr:[.5,.27],elbow:1,elbow2:-1,hold:()=>(Q.rz(-1.25),Pn())}):ve({y:qe+.15,lean:-.2-.05*a+.22*M,near:[1.45+.6*a*(1-M)+.2*M,3.45+1.2*M],far:M?[.2,5.6]:[1.1+.5*a,3.1],fl:[-1,.27],fr:[.8,.27],head:-.2*M,hold:()=>(Q.rz(-.06+.7*M),Pn())})}),ah.filter(L=>L[0]>=594*Yt&&L[0]<=n).forEach((L,g)=>[.05,.2,.35].forEach((b,I)=>Hn(c,h,.4,L[0]+b,n,g*5+I,5,-.4*L[2],.2,.5)));let w=r>0,v=zt(3.9,6.8,r),T=r*5*Math.PI;return r<1?vt(v,Zt+.5*le(r,.8,1),zt(.6,-.8,r),()=>{let L=zt(.88,.64,r);Q.sc(w?L:-L,L,L),ve({c:A.green,front:!w,gogs:t<586?A.white:null,glass:A.black,y:qe+.2,lean:-.75*s-(w?.14:0),near:w?[.4-Math.cos(T)*.8,2.9]:[1.1+s*1.6,2.9-s],far:[-.9+s*1.6,2.9-s*.8],fl:w?[-Math.cos(T)*.8,.27+Math.max(0,-Math.sin(T))*.6]:[-.45,.27],fr:w?[Math.cos(T)*.8,.27+Math.max(0,Math.sin(T))*.6]:[.45,.27],elbow:1,elbow2:-1})}):vt(6.8,Zt+.55,-.82,()=>(Q.sc(.62,.62,.5),ve({...Tr(.7,A.green,!1,null)}))),ws(n,584*Yt,1.5,"Zaag uit.","\u306E\u3053\u304E\u308A\u505C\u6B62",{x:.6,y:3.25,z:.2,s:.78}),ws(n,590*Yt,1.2,"Dank u wel.","\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3057\u305F",{x:.6,y:3.25,z:.2,tone:"green",s:.78}),{x:.5,y:.35,z:Ie*zt(.92,1,le(e,0,26)),tx:.5,ty:.15,roll:0}},vh=(n,t)=>{let e=n-604*Yt,i=.1*Math.exp(-e*1.6)*Math.sin(e*9);return Ae(1.9,.5,"#fff1da",-9,8),Me(A.blue),hh(zt(-12,12,xe(e/3)),1,4,.35),vt(0,1.35,-.7,()=>{Q.rz(i),Q.sc(2.55),lt("s-rim",A.white),lt("s-disc",A.blue),lt("s-face",A.white),vt(0,.14,.11,()=>(Q.sc(.66,.66,.5),xr(A.yellow,A.black)))}),vt(0,-3.6,-.7,()=>fn("VEILIGHEIDSBRIL",2.1,A.white,{sp:.01})),{x:0,y:0,z:Ie*(1-.012*e),tx:0,ty:0,roll:0,need:14.5}};var{stairs:li,digits:Ts,signs:cl,run:ji,ride:As,macro:Af,stick:Ef,crowd:Es,title:hl,visor:Ua,multiply:Mh,counting:Rf}=yh,S5=23.2,L5=(n,t,{q0:e,bg:i,c:s})=>{let r=n-e*Yt;return Ae(2.1,.62),Me(i),Q.at(()=>(Q.tr(0,-2.45,-.8),Q.sc(1+.1*Math.exp(-r*12)),fn("ZAAG!",7,s))),{x:0,y:0,z:S5,tx:0,ty:0,roll:-.03,need:15.5}},bh=[[0,ph],[48,Rf],[62,Ua,{dark:1,tag:1,n:1}],[64,li],[80,Ts,{words:1}],[84,cl],[88,Ts],[92,li,{bg:A.red,tilt:-.04}],[96,Ts,{words:1}],[100,ji,{bg:A.yellow}],[104,Ua],[108,ji,{bg:A.yellow,both:1}],[112,li,{tilt:.04}],[116,ji,{bg:A.blue,both:1}],[120,Es,{bg:A.red}],[124,dh,{q0:120,stop:124,bg:A.red}],[128,As],[132,As,{bg:A.blue,two:1}],[136,Af],[144,As,{two:1}],[152,Af,{len:4,bg:A.red}],[156,Ef],[160,hl],[168,Es],[172,cl,{bg:A.blue,seed:3}],[176,Es,{bg:A.blue}],[180,ji,{bg:A.yellow,both:1}],[184,li,{bg:A.red,wide:1.08}],[192,Na],[264,mh],[280,Rf,{two:1}],[295,L5,{bg:A.yellow,c:A.black}],[296,ol],[304,li,{two:1,day:1}],[320,Es,{day:1,two:1}],[328,As,{day:1,two:1}],[336,cl,{bg:A.red,seed:5}],[344,Ts],[352,li,{two:1,day:1,wide:1.2}],[360,Ua,{bg:A.yellow}],[364,li,{bg:A.green,two:1}],[368,Mh],[376,ji,{bg:A.yellow,both:1}],[384,Ts],[392,ji,{bg:A.blue,both:1}],[396,Ef,{two:1}],[400,hl,{bg:A.yellow}],[408,As,{two:1,bg:A.red}],[412,Ua],[416,Es,{two:1,bg:A.yellow}],[424,li,{two:1,day:1}],[428,Mh],[432,gh],[444,ll],[480,_h],[512,Es,{day:1,two:1}],[516,cl,{bg:A.yellow,seed:1}],[520,Ts],[524,ji,{bg:A.yellow,both:1}],[528,As,{day:1,two:1}],[532,hl,{bg:A.blue,len:4}],[536,li,{two:1,day:1}],[544,Ts,{words:1}],[552,ji,{bg:A.blue,both:1}],[556,As,{two:1}],[560,Es,{two:1,bg:A.red}],[564,Mh],[568,Ua],[576,xh],[604,vh]],wh=bh.map(n=>n[0]),Rs=n=>{let[t,e,i]=bh.findLast(s=>n>=s[0]-.004)||bh[0];return s=>e(s,s/Yt,{q0:t,...i})},Sh=(n,t,e,i=0)=>[-1,1].map(s=>({ang:t,lo:s<0?-9:0,hi:s<0?0:9,dx:Math.cos(t)*s*n-Math.sin(t)*s*i,dy:Math.sin(t)*s*n+Math.cos(t)*s*i,rot:-s*e})),Lh=(n,t,e,i,s=0)=>{let r=Math.floor(t+.004),a=$i(n,r).length,o=s?2:2*i,l=Math.exp(-Ia(n)*16);return Array.from({length:e},(c,h)=>{let d=h?-o/2+h*o/e:-9,u=h<e-1?-o/2+(h+1)*o/e:9,f=h<a,m=(h%2?1:-1)*(f?.055+.05*(h===a-1?l:0):0);return{ang:s,lo:d,hi:u,dx:s&&e>1?m*1.6:0,dy:s?0:m,rot:0}})},Cf=(n,t)=>{let e=n/Yt;if(e>=188&&e<192.6){let i=n-188*Yt,s=.02*Tn(i/.05)+le(e,189,192.4)**2*1.9;return{pieces:Sh(s,1.12,.35*le(e,189,192.4)**2,.03*Tn(i/.05)),main:r=>li(r,Math.min(e,187.999),{q0:184,bg:A.red,wide:1.08}),under:r=>Na(r,Math.max(192,e))}}if(e>=304&&e<305.4){let i=(e-304)/1.4;return{pieces:Sh(Xi(i)*2.6+.02,0,.25*i*i),main:()=>ol(303.99*Yt,303.99),under:Rs(e)}}if(e>=428&&e<432)return{pieces:Lh(n,e,Math.max(1,oi(Math.floor(e+.004))),t),main:Rs(e),under:A.black};if(e>=480&&e<481.4){let i=(e-480)/1.4;return{pieces:Sh(Xi(i)*2.4+.02,.5,.2*i*i),main:()=>ll(479.99*Yt,479.99),under:Rs(e)}}return e>=564&&e<568?{pieces:Lh(n,e,Math.max(1,oi(Math.floor(e+.004))),t),main:Rs(e),under:A.black}:e>=568&&e<576?{pieces:Lh(n,e,Math.max(1,oi(Math.floor(e+.004))),t,Math.PI/2),main:Rs(e),under:[A.yellow,A.red][Math.floor(e/4)%2]}:null},If=n=>hl(n,0,{q0:0,still:1});function Pf(n,t=!1){let e=new H0({canvas:n,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=ds,jd(e),Wi.add(ai,yr);let i={samples:4,type:wn},s=new tn(4,4,i),r=new tn(4,4,i),a=new Di,o=new us(-1,1,1,-1,-10,10),l=new vi(2,2),c=()=>new In({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},asp:{value:1},cut:{value:new B},tr:{value:new B},k:{value:1},solid:{value:new $t},mode:{value:0}},vertexShader:"uniform float asp;uniform vec3 tr;varying vec2 p;void main(){p=vec2(position.x*asp,position.y);float c=cos(tr.z),s=sin(tr.z);vec2 q=mat2(c,s,-s,c)*p+tr.xy;gl_Position=vec4(q.x/asp,q.y,0.,1.);}",fragmentShader:`uniform sampler2D map;uniform float asp,k;uniform vec3 cut,solid;uniform int mode;varying vec2 p;void main(){float d=dot(p,vec2(cos(cut.x),sin(cut.x)));float e=min(d-cut.y,cut.z-d);if(mode==1){float a=smoothstep(-.05,.05,e);gl_FragColor=vec4(0.,0.,0.,a*k);return;}if(e<0.)discard;vec3 c=mode==2?solid:texture2D(map,vec2(p.x/asp,p.y)*.5+.5).rgb;c=mix(vec3(.75,.78,.8),c,smoothstep(.004,.009,e));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),h=Array.from({length:19},()=>{let p=new ke(l,c());return p.frustumCulled=!1,a.add(p),p}),d=16,u=9,f=16/9,m=(p,M,w)=>{let v=Math.max(1,p.need?p.need/(.3888*p.z*f):1.7777777777777777/f*.62),T=w||t?[0,0,0]:Mf(M);qi.aspect=f,qi.position.set(p.x+T[0],p.y+T[1],p.z*v),qi.up.set(0,1,0),qi.lookAt(p.tx+T[0]*.6,p.ty+T[1]*.6,0),qi.rotateZ(p.roll+T[2]),qi.updateProjectionMatrix();let L=al.light,g=Math.min(26,p.z/23.2*v*10.5*Math.max(1,Math.min(f,2)/1.25));xn.intensity=L.sun,jc.intensity=L.hemi,Wi.environmentIntensity=xe(L.hemi/.62,.15,1.1),xn.color.copy(Hi(L.tint)),xn.target.position.set(p.tx,p.ty,0),xn.position.set(p.tx+L.x,p.ty+L.y,15),Object.assign(xn.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:1,far:60}),xn.shadow.camera.updateProjectionMatrix()},x=(p,M,w,v)=>{Q.reset(),ai.visible=yr.visible=!1,Aa.glare.value.set(0,0,6,0);let T=p(M);$d(),m(T,M,v),e.setRenderTarget(w),e.render(Wi,qi)},_=(p,M)=>{let w=typeof p.under=="function";w&&x(p.under,M,r),x(p.main,M,s),e.setRenderTarget(null),h.forEach(g=>g.visible=!1);let v=0,T=(g,b,I,R=1,P=0,O=0)=>{let D=h[v],F=D.material.uniforms;D.visible=!0,D.renderOrder=v++,F.mode.value=g,F.map.value=b,F.asp.value=f,F.k.value=R,F.cut.value.set(I.ang,I.lo,I.hi),F.tr.value.set(I.dx+P,I.dy+O,I.rot)},L={ang:0,lo:-99,hi:99,dx:0,dy:0,rot:0};w||h[0].material.uniforms.solid.value.copy(Hi(p.under)),T(w?0:2,r.texture,L);for(let g of p.pieces)T(1,null,g,.4,.03,-.045);for(let g of p.pieces)T(0,s.texture,g);e.render(a,o)};return{renderer:e,size(p,M,w){d=p,u=M,f=p/M,e.setPixelRatio(w),e.setSize(p,M,!1);let v=e.getDrawingBufferSize(new at);s.setSize(v.x,v.y),r.setSize(v.x,v.y)},frame(p,M){if(M)return x(If,p,null,!0);let w=Cf(p,f);w?_(w,p):x(Rs(p/Yt),p,null)}}}var Wn=n=>document.getElementById(n),Eh=Wn("cv"),Nf=Wn("go"),Rr=Wn("bar"),Rh=Wn("pp"),an=Wn("saw"),b5=Wn("tm"),fl=Wn("fs"),w5=Wn("intro"),Uf=Wn("label"),T5=Wn("fill"),Ye=Wn("au"),A5=matchMedia("(prefers-reduced-motion: reduce)").matches,Ti,Cr=1,Ch=0,Fa=!1,Cs=!1,ts=!1,Is=!1,Ph=!1,ci=0,Ar=0,pl=0,Df=0,ml=!1,Er=!0,Th=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,gl=()=>{Uf.textContent=Ph?"\u8AAD\u307F\u8FBC\u307F\u76F4\u3059":Is?"\u3082\u3046\u4E00\u56DE":Cs&&!Fa?`\u8AAD\u307F\u8FBC\u307F\u4E2D ${Math.round(Ch*100)}%`:"\u518D\u751F",T5.style.transform=`scaleX(${Cs&&!Fa?Ch:0})`},E5=()=>{let n=devicePixelRatio||1,t=an.clientWidth,e=an.clientHeight;if(!t)return;(an.width!==Math.round(t*n)||an.height!==Math.round(e*n))&&(an.width=Math.round(t*n),an.height=Math.round(e*n));let i=an.getContext("2d"),s=Math.max(12,Math.round(t/9)),r=t/s,a=Dn.rms.length/s,o=ci/Lr*t,l=10;i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,t,e);for(let c=0;c<s;c++){let h=0;for(let u=Math.floor(c*a);u<(c+1)*a&&u<Dn.rms.length;u++)h=Math.max(h,Dn.rms[u]);let d=c*r;i.fillStyle=d+r*.5<=o?"#d0121f":"#17181a",i.beginPath(),i.moveTo(d,l-4),i.lineTo(d+r+.5,l-4),i.lineTo(d+r+.5,l),i.lineTo(d+r*.2,l+3+h*(e-l-6)),i.lineTo(d,l),i.fill()}i.fillStyle="#d0121f",i.fillRect(Math.min(t-3,o),0,3,e),b5.textContent=`${Th(ci)} / ${Th(Lr)}`,an.setAttribute("aria-valuenow",Math.round(ci)),an.setAttribute("aria-valuetext",Th(ci))},Ih=()=>{Ti.size(innerWidth,innerHeight,Cr),Er=!0},_l=()=>{Rr.classList.remove("off"),document.body.classList.remove("quiet"),clearTimeout(Df),ts&&!Ye.paused&&(Df=setTimeout(()=>Rr.contains(document.activeElement)&&document.activeElement.matches(":focus-visible")||ml||(Rr.classList.add("off"),document.body.classList.add("quiet")),2400))},Oa=()=>{w5.hidden=ts&&!Is,Rr.hidden=!ts,Rh.setAttribute("aria-label",Ye.paused?"\u518D\u751F":"\u4E00\u6642\u505C\u6B62"),Rh.firstElementChild.firstElementChild.setAttribute("d",Ye.paused?"M6 3l15 9-15 9z":"M5 3h5v18H5zM14 3h5v18h-5z"),gl(),_l(),Er=!0},xl=n=>{ci=Ar=Math.min(Lr-.05,Math.max(0,n)),pl=performance.now(),Ye.readyState&&(Ye.currentTime=ci),Is=!1,Oa()},Dh=async()=>{if(Ph)return location.reload();if(Cs=!0,gl(),!!Fa){Is&&xl(0);try{await Ye.play(),ts=!0,Cs=!1}catch{Cs=!1}Oa()}},Nh=()=>Ye.paused?Dh():Ye.pause(),Ah=0,ul=0,dl=0,Ff=n=>{if(requestAnimationFrame(Ff),!ts||Is){Er&&(Ti.frame(0,!0),Er=!1);return}let t=!Ye.paused&&!Ye.ended;if(t){Ar+=Math.min(.2,(n-pl)/1e3);let e=Ye.currentTime-Ar;Ar+=Math.abs(e)>.08?e:e*.06,ci=Math.min(Lr-.01,Ar),dl&&n-dl<250&&(Ah+=n-dl,ul++),ul>=40&&(Ah/ul>21&&Cr>.55&&(Cr=Math.max(.5,Cr*.8),Ih()),Ah=ul=0)}dl=t?n:0,pl=n,(t||Er)&&Ti.frame(ci),Er=!1,Rr.classList.contains("off")||E5()},R5=async()=>{let n=await fetch("veiligheidsbril.mp3");if(!n.ok)throw new Error(String(n.status));let t=+n.headers.get("content-length")||74e5,e=n.body.getReader(),i=[];for(let s=0;;){let{done:r,value:a}=await e.read();if(r)break;i.push(a),s+=a.length,Ch=Math.min(.99,s/t),gl()}Ye.src=URL.createObjectURL(new Blob(i,{type:"audio/mpeg"})),await new Promise((s,r)=>(Ye.onloadedmetadata=s,Ye.onerror=r))},C5=async()=>{Ti.size(320,180,1);for(let n=0;n<wh.length;n++)Ti.frame((wh[n]+.6)*Yt),n%6===5&&await new Promise(t=>setTimeout(t));for(let n of[189,304.5,480.5,430,570])Ti.frame(n*Yt)};(async()=>{try{Ti=Pf(Eh,A5)}catch{Uf.textContent="\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306FWebGL\u304C\u4F7F\u3048\u307E\u305B\u3093",Nf.disabled=!0;return}Cr=Math.min(devicePixelRatio||1,innerWidth*innerHeight>22e5?1.25:2);let n=R5().then(()=>Fa=!0,()=>(Ph=!0,Cs=!1));await C5(),Ih(),Ti.frame(0,!0),Eh.style.visibility="visible",addEventListener("resize",Ih),requestAnimationFrame(Ff),await n,gl(),Cs&&Fa&&Dh()})();Nf.onclick=Dh;Rh.onclick=Nh;Ye.onplay=()=>(Ar=Ye.currentTime,pl=performance.now(),Oa());Ye.onpause=Oa;Ye.onended=()=>(Is=!0,Oa());Eh.onclick=n=>{!ts||Is||(n.pointerType==="mouse"||!Rr.classList.contains("off")?Nh():_l())};addEventListener("pointermove",n=>ts&&n.pointerType==="mouse"&&_l());var Of=n=>xl((n.clientX-an.getBoundingClientRect().left)/an.clientWidth*Lr);an.onpointerdown=n=>(ml=!0,an.setPointerCapture(n.pointerId),Of(n));an.onpointermove=n=>ml&&Of(n);an.onpointerup=an.onpointercancel=()=>(ml=!1,_l());document.fullscreenEnabled?fl.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):fl.hidden=!0;addEventListener("keydown",n=>{n.ctrlKey||n.metaKey||n.altKey||(n.key===" "&&!n.target.closest?.("button")?(n.preventDefault(),Nh()):ts&&(n.key==="ArrowRight"||n.key==="ArrowLeft")?(n.preventDefault(),xl(ci+(n.key==="ArrowRight"?5:-5))):n.key==="f"&&!fl.hidden&&fl.click())});window.mv={get t(){return ci},seek:xl,frame:n=>Ti.frame(n),get dpr(){return Cr}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
