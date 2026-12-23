var Iu=Object.defineProperty;var Lu=(n,t)=>{for(var e in t)Iu(n,e,{get:t[e],enumerable:!0})};var Vc=0,U1=1,Gc=2;var ha=1,Hc=2,Mr=3,ps=0,gn=1,xn=2,Us=0,br=1,O1=2,B1=3,z1=4,Wc=5;var Os=100,qc=101,Xc=102,Yc=103,Zc=104,Jc=200,$c=201,Kc=202,jc=203,k1=204,V1=205,Qc=206,t2=207,e2=208,n2=209,i2=210,s2=211,r2=212,a2=213,o2=214,fo=0,po=1,mo=2,dr=3,go=4,xo=5,_o=6,vo=7,G1=0,l2=1,c2=2,Pi=0,H1=1,W1=2,q1=3,X1=4,Y1=5,Z1=6,J1=7;var $1=300,Bs=301,Sr=302,qo=303,Xo=304,yo=1e3,Ei=1001,Mo=1002,De=1003,h2=1004;var ua=1005;var en=1006,Yo=1007;var mi=1008;var Dn=1009,K1=1010,j1=1011,wr=1012,Zo=1013,gi=1014,qn=1015,Un=1016,Jo=1017,$o=1018,zs=1020,Q1=35902,tl=35899,el=1021,nl=1022,xi=1023,Hi=1026,qi=1027,fa=1028,Ko=1029,ms=1030,jo=1031;var Qo=1033,da=33776,pa=33777,ma=33778,ga=33779,t0=35840,e0=35841,n0=35842,i0=35843,s0=36196,r0=37492,a0=37496,o0=37488,l0=37489,xa=37490,c0=37491,h0=37808,u0=37809,f0=37810,d0=37811,p0=37812,m0=37813,g0=37814,x0=37815,_0=37816,v0=37817,y0=37818,M0=37819,b0=37820,S0=37821,w0=36492,T0=36494,A0=36495,E0=36283,R0=36284,_a=36285,C0=36286;var Kr=2300,bo=2301,ho=2302,P1=2303,I1=2400,L1=2401,D1=2402;var u2=3200;var il=0,f2=1,_i="",Hn="srgb",Ps="srgb-linear",jr="linear",ye="srgb";var uo=7680;var d2=519,p2=512,m2=513,g2=514,sl=515,x2=516,_2=517,rl=518,al=519,v2=35044;var gs="300 es",si=2e3,Qr=2001;function Du(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Nu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y2(){let n=ta("canvas");return n.style.display="block",n}var yc={},pr=null;function ol(...n){let t="THREE."+n.shift();pr?pr("log",t,...n):console.log(t,...n)}function M2(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=M2(n);let t="THREE."+n.shift();if(pr)pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function kt(...n){n=M2(n);let t="THREE."+n.shift();if(pr)pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function $r(...n){let t=n.join(" ");t in yc||(yc[t]=!0,Bt(...n))}function b2(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var S2={[fo]:fo,[mo]:_o,[go]:go,[dr]:xo,[po]:po,[_o]:mo,[vo]:vo,[xo]:dr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var c1=Math.PI/180,So=180/Math.PI;function va(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Fu(n,t){return(n%t+t)%t}function h1(n,t,e){return(1-e)*n+e*t}function w2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ll(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(n,t){if(t.constructor===Float32Array)return n;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ou(n,t){if(t.constructor===Float32Array)return n;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+_*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+p*o,f=f*g+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-o*d,t[e+2]=l*p+h*d+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return u1.copy(this).projectOnVector(t),this.sub(u1)}reflect(t){return this.sub(u1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},u1=new F,Mc=new Ve,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],m=s[3],g=s[6],v=s[1],S=s[4],b=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+c*E,r[3]=a*m+o*S+c*T,r[6]=a*g+o*b+c*x,r[1]=l*_+h*v+f*E,r[4]=l*m+h*S+f*T,r[7]=l*g+h*b+f*x,r[2]=u*_+d*v+p*E,r[5]=u*m+d*S+p*T,r[8]=u*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return $r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(f1.makeScale(t,e)),this}rotate(t){return $r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(f1.makeRotation(-t)),this}translate(t,e){return $r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(f1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},f1=new Gt,bc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:bc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:bc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}var ie=Bu();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=ta("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(d1(s[a].image)):r.push(d1(s[a]))}else r=d1(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function d1(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var ku=0,p1=new F,In=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=en,a=mi,o=xi,c=Dn,l=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=va(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p1).x}get height(){return this.source.getSize(p1).y}get depth(){return this.source.getSize(p1).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yo:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yo:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=$1;In.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,b=(d+1)/2,E=(g+1)/2,T=(h+u)/4,x=(f+_)/4,w=(p+m)/4;return S>b&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=x/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends To{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,d,p,_,m)}set(t,e,i,s,r,a,o,c,l,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Gu)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ss.crossVectors(i,Vn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ss.crossVectors(i,Vn)),ss.normalize(),Wa.crossVectors(Vn,ss),s[0]=ss.x,s[4]=Wa.x,s[8]=Vn.x,s[1]=ss.y,s[5]=Wa.y,s[9]=Vn.y,s[2]=ss.z,s[6]=Wa.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],S=i[7],b=i[11],E=i[15],T=s[0],x=s[4],w=s[8],N=s[12],C=s[1],D=s[5],U=s[9],V=s[13],P=s[2],W=s[6],Y=s[10],k=s[14],et=s[3],G=s[7],j=s[11],tt=s[15];return r[0]=a*T+o*C+c*P+l*et,r[4]=a*x+o*D+c*W+l*G,r[8]=a*w+o*U+c*Y+l*j,r[12]=a*N+o*V+c*k+l*tt,r[1]=h*T+f*C+u*P+d*et,r[5]=h*x+f*D+u*W+d*G,r[9]=h*w+f*U+u*Y+d*j,r[13]=h*N+f*V+u*k+d*tt,r[2]=p*T+_*C+m*P+g*et,r[6]=p*x+_*D+m*W+g*G,r[10]=p*w+_*U+m*Y+g*j,r[14]=p*N+_*V+m*k+g*tt,r[3]=v*T+S*C+b*P+E*et,r[7]=v*x+S*D+b*W+E*G,r[11]=v*w+S*U+b*Y+E*j,r[15]=v*N+S*V+b*k+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=c*d-l*u,S=o*d-l*f,b=o*u-c*f,E=a*d-l*h,T=a*u-c*h,x=a*f-o*h;return e*(_*v-m*S+g*b)-i*(p*v-m*E+g*T)+s*(p*S-_*E+g*x)-r*(p*b-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-i*a,S=e*c-s*a,b=e*l-r*a,E=i*c-s*o,T=i*l-r*o,x=s*l-r*c,w=h*_-f*p,N=h*m-u*p,C=h*g-d*p,D=f*m-u*_,U=f*g-d*_,V=u*g-d*m,P=v*V-S*U+b*D+E*C-T*N+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/P;return t[0]=(o*V-c*U+l*D)*W,t[1]=(s*U-i*V-r*D)*W,t[2]=(_*x-m*T+g*E)*W,t[3]=(u*T-f*x-d*E)*W,t[4]=(c*C-a*V-l*N)*W,t[5]=(e*V-s*C+r*N)*W,t[6]=(m*b-p*x-g*S)*W,t[7]=(h*x-u*b+d*S)*W,t[8]=(a*U-o*C+l*w)*W,t[9]=(i*C-e*U-r*w)*W,t[10]=(p*T-_*b+g*v)*W,t[11]=(f*b-h*T-d*v)*W,t[12]=(o*N-a*D-c*w)*W,t[13]=(e*D-i*N+s*w)*W,t[14]=(_*S-p*E-m*v)*W,t[15]=(h*E-f*S+u*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,v=c*l,S=c*h,b=c*f,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+g))*E,s[1]=(d+b)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(u+g))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),c=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let l=1/a,h=1/o,f=1/c;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=si,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===si)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=si,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===si)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},tr=new F,ui=new de,Vu=new F(0,0,0),Gu=new F(1,1,1),ss=new F,Wa=new F,Vn=new F,wc=new de,Tc=new Ve,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,Ac=new F,er=new Ve,Oi=new de,qa=new F,Xr=new F,Wu=new F,qu=new Ve,Ec=new F(1,0,0),Rc=new F(0,1,0),Cc=new F(0,0,1),Pc={type:"added"},Xu={type:"removed"},nr={type:"childadded",child:null},m1={type:"childremoved",child:null},ai=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Ci,i=new Ve,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Gt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Xr,qa,this.up):Oi.lookAt(qa,Xr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Oi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),nr.child=t,this.dispatchEvent(nr),nr.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xu),m1.child=t,this.dispatchEvent(m1),m1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new F(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var we=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},T2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function g1(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Fu(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=g1(a,r,t+1/3),this.g=g1(a,r,t),this.b=g1(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let i=T2[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return ie.workingToColorSpace(bn.copy(this),t),Math.round(ae(bn.r*255,0,255))*65536+Math.round(ae(bn.g*255,0,255))*256+Math.round(ae(bn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Hn){ie.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Xa);let i=h1(rs.h,Xa.h,e),s=h1(rs.s,Xa.s,e),r=h1(rs.l,Xa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new he;he.NAMES=T2;var Is=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new F,Bi=new F,x1=new F,zi=new F,ir=new F,sr=new F,Ic=new F,_1=new F,v1=new F,y1=new F,M1=new Qt,b1=new Qt,S1=new Qt,cs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),Bi.subVectors(i,e),x1.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Bi),c=fi.dot(x1),l=Bi.dot(Bi),h=Bi.dot(x1),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return M1.setScalar(0),b1.setScalar(0),S1.setScalar(0),M1.fromBufferAttribute(t,e),b1.fromBufferAttribute(t,i),S1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(M1,r.x),a.addScaledVector(b1,r.y),a.addScaledVector(S1,r.z),a}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Bi.subVectors(t,e),fi.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),fi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,i),sr.subVectors(r,i),_1.subVectors(t,i);let c=ir.dot(_1),l=sr.dot(_1);if(c<=0&&l<=0)return e.copy(i);v1.subVectors(t,s);let h=ir.dot(v1),f=sr.dot(v1);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ir,a);y1.subVectors(t,r);let d=ir.dot(y1),p=sr.dot(y1);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(sr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ic.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Ic,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Za.subVectors(this.max,Yr),rr.subVectors(t.a,Yr),ar.subVectors(t.b,Yr),or.subVectors(t.c,Yr),as.subVectors(ar,rr),os.subVectors(or,ar),As.subVectors(rr,or);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-As.z,As.y,as.z,0,-as.x,os.z,0,-os.x,As.z,0,-As.x,-as.y,as.x,0,-os.y,os.x,0,-As.y,As.x,0];return!w1(e,rr,ar,or,Za)||(e=[1,0,0,0,1,0,0,0,1],!w1(e,rr,ar,or,Za))?!1:(Ja.crossVectors(as,os),e=[Ja.x,Ja.y,Ja.z],w1(e,rr,ar,or,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new F,new F,new F,new F,new F,new F,new F,new F],di=new F,Ya=new hs,rr=new F,ar=new F,or=new F,as=new F,os=new F,As=new F,Yr=new F,Za=new F,Ja=new F,Es=new F;function w1(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $e=new F,$a=new se,Zu=0,We=class extends Ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=v2,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var ia=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sa=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ju=new hs,Zr=new F,T1=new F,xr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ju.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(T1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(T1)),this.expandByPoint(Zr.copy(t.center).sub(T1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$u=0,ii=new de,A1=new ai,lr=new F,Gn=new hs,Jr=new hs,ln=new F,Fn=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return A1.lookAt(t),A1.updateMatrix(),this.applyMatrix4(A1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ri(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Gn.min,Jr.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,Jr.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(Jr.min),Gn.expandByPoint(Jr.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(t,l),ln.add(lr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new F,c[N]=new F;let h=new F,f=new F,u=new F,d=new se,p=new se,_=new se,m=new F,g=new F;function v(N,C,D){l[N]=l[C]=l[D]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(U),o[N].add(m),o[C].add(m),o[D].add(m),c[N].add(g),c[C].add(g),c[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,C=S.length;N<C;++N){let D=S[N],U=D.start,V=D.count;for(let P=U,W=U+V;P<W;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new F,E=new F,T=new F,x=new F;function w(N){T.fromBufferAttribute(s,N),x.copy(T);let C=o[N];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);let U=E.dot(c[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,U)}for(let N=0,C=i.count;N<C;++N)l[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new We(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var E1=new F,Ku=new F,ju=new Gt,pi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=E1.subVectors(i,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(E1),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ju.getNormalMatrix(t),s=this.coplanarPoint(E1).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qu=0,Ls=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=va(),this.name="",this.type="Material",this.blending=br,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=k1,this.blendDst=V1,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new F,R1=new F,Ka=new F,ja=new F,Eo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){R1.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(R1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=ja.dot(this.direction),c=-ja.dot(Ka),l=ja.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(R1).addScaledVector(Ka,u),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,S=i.z-a.z,b=Math.abs(c),E=Math.abs(l),T=Math.abs(h),x,w,N,C,D,U,V,P,W,Y,k,et;if(b>=E&&b>=T?(N=c,U=f,W=p,et=g,c>=0?(x=l,w=h,C=u,D=d,V=_,P=m,Y=v,k=S):(x=h,w=l,C=d,D=u,V=m,P=_,Y=S,k=v)):E>=T?(N=l,U=u,W=_,et=v,l>=0?(x=h,w=c,C=d,D=f,V=m,P=p,Y=S,k=g):(x=c,w=h,C=f,D=d,V=p,P=m,Y=g,k=S)):(N=h,U=d,W=m,et=S,h>=0?(x=c,w=l,C=f,D=u,V=p,P=_,Y=g,k=v):(x=l,w=c,C=u,D=f,V=_,P=p,Y=v,k=g)),N===0)return null;let G=x/N,j=w/N,tt=1/N,vt=C-G*U,Ut=D-j*U,J=V-G*W,dt=P-j*W,yt=Y-G*et,Ct=k-j*et,mt=yt*dt-Ct*J,zt=vt*Ct-Ut*yt,ce=J*Ut-dt*vt;if(s){if(mt<0||zt<0||ce<0)return null}else if((mt<0||zt<0||ce<0)&&(mt>0||zt>0||ce>0))return null;let Nt=mt+zt+ce;if(Nt===0)return null;let jt=tt*(mt*U+zt*W+ce*et);return(Nt>0?jt<0:jt>0)?null:this.at(jt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ro=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=G1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new de,Rs=new Eo,Qa=new xr,Dc=new F,to=new F,eo=new F,no=new F,C1=new F,io=new F,Nc=new F,so=new F,Ye=class extends ai{constructor(t=new Fn,e=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(C1.fromBufferAttribute(f,t),a?io.addScaledVector(C1,h):io.addScaledVector(C1.sub(e),h))}e.add(io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(Qa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Qa,Dc)===null||Rs.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,E=S;b<E;b+=3){let T=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=ro(this,g,t,i,l,h,f,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);s=ro(this,a,t,i,l,h,f,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=v,E=S;b<E;b+=3){let T=b,x=b+1,w=b+2;s=ro(this,g,t,i,l,h,f,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,S=m+1,b=m+2;s=ro(this,a,t,i,l,h,f,v,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function tf(n,t,e,i,s,r,a,o){let c;if(t.side===gn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ps,o),c===null)return null;so.copy(o),so.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(so);return l<e.near||l>e.far?null:{distance:l,point:so.clone(),object:n}}function ro(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,to),n.getVertexPosition(c,eo),n.getVertexPosition(l,no);let h=tf(n,t,e,i,to,eo,no,Nc);if(h){let f=new F;cs.getBarycoord(Nc,to,eo,no,f),s&&(h.uv=cs.getInterpolatedAttribute(s,o,c,l,f,new se)),r&&(h.uv1=cs.getInterpolatedAttribute(r,o,c,l,f,new se)),a&&(h.normal=cs.getInterpolatedAttribute(a,o,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new F,materialIndex:0};cs.getNormal(to,eo,no,u.normal),h.face=u,h.barycoord=f}return h}var Co=class extends In{constructor(t=null,e=1,i=1,s,r,a,o,c,l=De,h=De,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=new xr,ef=new se(.5,.5),ao=new F,Ds=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],S=r[13],b=r[14],E=r[15];if(s[0].setComponents(l-a,d-h,g-p,E-v).normalize(),s[1].setComponents(l+a,d+h,g+p,E+v).normalize(),s[2].setComponents(l+o,d+f,g+_,E+S).normalize(),s[3].setComponents(l-o,d-f,g-_,E-S).normalize(),i)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,d-u,g-m,E-b).normalize();else if(s[4].setComponents(l-c,d-u,g-m,E-b).normalize(),e===si)s[5].setComponents(l+c,d+u,g+m,E+b).normalize();else if(e===Qr)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=ef.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fc=new de,Po=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ds),i[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ra=class extends In{constructor(t=[],e=Bs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},aa=class extends In{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends In{constructor(t,e,i=gi,s,r,a,o=De,c=De,l,h=Hi,f=1){if(h!==Hi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends Wi{constructor(t,e=gi,i=Bs,s,r,a=De,o=De,c,l=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_r=class n extends Fn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ri(l,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(f,2));function p(_,m,g,v,S,b,E,T,x,w,N){let C=b/x,D=E/w,U=b/2,V=E/2,P=T/2,W=x+1,Y=w+1,k=0,et=0,G=new F;for(let j=0;j<Y;j++){let tt=j*D-V;for(let vt=0;vt<W;vt++){let Ut=vt*C-U;G[_]=Ut*v,G[m]=tt*S,G[g]=P,l.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(vt/x),f.push(1-j/w),k+=1}}for(let j=0;j<w;j++)for(let tt=0;tt<x;tt++){let vt=u+tt+W*j,Ut=u+tt+W*(j+1),J=u+(tt+1)+W*(j+1),dt=u+(tt+1)+W*j;c.push(vt,Ut,dt),c.push(Ut,J,dt),et+=6}o.addGroup(d,et,N),d+=et,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ns=class n extends Fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let S=0;S<l;S++){let b=S*f-r;p.push(b,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let S=v+l*g,b=v+l*(g+1),E=v+1+l*(g+1),T=v+1+l*g;d.push(S,b,T),d.push(b,E,T)}this.setIndex(d),this.setAttribute("position",new ri(p,3)),this.setAttribute("normal",new ri(_,3)),this.setAttribute("uv",new ri(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uc(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=ks(n[e]);for(let s in i)t[s]=i[s]}return t}function Uc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function nf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var A2={clone:ks,merge:Sn},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new de().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lo=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I1,endingEnd:I1}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case L1:r=t,o=2*e-i;break;case D1:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case L1:a=t,c=2*i-e;break;case D1:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,b=d*m-d*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[l+E]+S*a[c+E]+b*a[f+E];return r}},Fo=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Uo=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends us{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=d*u+p*2,v=f[g],S=f[g+1],b=t*u+p*2,E=h[b],T=h[b+1],x=of(i,e,v,E,s);r[p]=E2(x,_,S,T,m)}return r}};function E2(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function af(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function of(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=E2(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=af(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),oo(t.settings)&&(i.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case P1:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return P1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;oo(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;oo(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Nu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Bc(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=bo;var fs=class extends Wn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Kr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};zo.prototype.ValueTypeName="number";var ko=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ve.slerpFlat(r,0,a,l-o,a,l,c);return r}},ca=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Wn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Kr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R2=new Go,Ho=class{constructor(t){this.manager=t!==void 0?t:R2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=new F,co=new Ve,Ai=new F,Fs=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(lo,co,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,zc=new se,kc=new se,Pn=class extends Fs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(c1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(c1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,zc,kc),e.subVectors(kc,zc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(c1*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vr=class extends Fs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hr=-90,ur=1,yr=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new Pn(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new Pn(hr,ur,t,e);a.layers=this.layers,this.add(a);let o=new Pn(hr,ur,t,e);o.layers=this.layers,this.add(o);let c=new Pn(hr,ur,t,e);c.layers=this.layers,this.add(c);let l=new Pn(hr,ur,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wo=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hl="\\[\\]\\.:\\/",lf=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",cf="[^"+hl.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",ul),uf=/(WCOD+)?/.source.replace("WCOD",cf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),pf=new RegExp("^"+hf+uf+ff+df+"$"),mf=["material","materials","bones","map"],N1=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(t){let e=pf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=N1;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M5=new Float32Array(1);var F1=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fl(n,t,e,i){let s=gf(i);switch(e){case el:return n*t;case fa:return n*t/s.components*s.byteLength;case Ko:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case jo:return n*t*2/s.components*s.byteLength;case nl:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case Qo:return n*t*4/s.components*s.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case e0:case i0:return Math.max(n,16)*Math.max(t,8)/4;case t0:case n0:return Math.max(n,8)*Math.max(t,8)/2;case s0:case r0:case o0:case l0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case a0:case xa:case c0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case h0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case u0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case f0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case d0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case p0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case m0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case g0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case x0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case v0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case y0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case M0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case b0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case S0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case w0:case T0:case A0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case E0:case R0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _a:case C0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gf(n){switch(n){case Dn:case K1:return{byteLength:1,components:1};case wr:case j1:case Un:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case gi:case Zo:case qn:return{byteLength:4,components:1};case Q1:case tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $2(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _f(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let _=f[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,hd=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xd=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Td=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rd=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,e3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i3=`float getShadowMask() {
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
}`,s3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r3=`#ifdef USE_SKINNING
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
#endif`,a3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,l3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,d3=`#ifdef USE_TRANSMISSION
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v3=`uniform sampler2D t2D;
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`#include <common>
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
}`,T3=`#if DEPTH_PACKING == 3200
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
}`,A3=`#define DISTANCE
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
}`,E3=`#define DISTANCE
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
}`,R3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P3=`uniform float scale;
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
}`,I3=`uniform vec3 diffuse;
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
}`,L3=`#include <common>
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
}`,D3=`uniform vec3 diffuse;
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
}`,N3=`#define LAMBERT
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
}`,F3=`#define LAMBERT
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
}`,U3=`#define MATCAP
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
}`,O3=`#define MATCAP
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
}`,B3=`#define NORMAL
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
}`,z3=`#define NORMAL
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
}`,k3=`#define PHONG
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
}`,V3=`#define PHONG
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
}`,G3=`#define STANDARD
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
}`,H3=`#define STANDARD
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
}`,W3=`#define TOON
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
}`,q3=`#define TOON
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
}`,X3=`uniform float size;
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
}`,Y3=`uniform vec3 diffuse;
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
}`,Z3=`#include <common>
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
}`,J3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,K3=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:vf,alphahash_pars_fragment:yf,alphamap_fragment:Mf,alphamap_pars_fragment:bf,alphatest_fragment:Sf,alphatest_pars_fragment:wf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Ef,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:If,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Of,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:kf,color_vertex:Vf,common:Gf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Wf,displacementmap_vertex:qf,emissivemap_fragment:Xf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:Jf,envmap_fragment:$f,envmap_common_pars_fragment:Kf,envmap_pars_fragment:jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hd,envmap_vertex:td,fog_vertex:ed,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:ad,lights_lambert_fragment:od,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:fd,lights_phong_fragment:dd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:xd,lights_fragment_maps:_d,lights_fragment_end:vd,lightprobes_pars_fragment:yd,logdepthbuf_fragment:Md,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:wd,map_fragment:Td,map_pars_fragment:Ad,map_particle_fragment:Ed,map_particle_pars_fragment:Rd,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Id,morphcolor_vertex:Ld,morphnormal_vertex:Dd,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Ud,normal_fragment_maps:Od,normal_pars_fragment:Bd,normal_pars_vertex:zd,normal_vertex:kd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:qd,opaque_fragment:Xd,packing:Yd,premultiplied_alpha_fragment:Zd,project_vertex:Jd,dithering_fragment:$d,dithering_pars_fragment:Kd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Qd,shadowmap_pars_fragment:t3,shadowmap_pars_vertex:e3,shadowmap_vertex:n3,shadowmask_pars_fragment:i3,skinbase_vertex:s3,skinning_pars_vertex:r3,skinning_vertex:a3,skinnormal_vertex:o3,specularmap_fragment:l3,specularmap_pars_fragment:c3,tonemapping_fragment:h3,tonemapping_pars_fragment:u3,transmission_fragment:f3,transmission_pars_fragment:d3,uv_pars_fragment:p3,uv_pars_vertex:m3,uv_vertex:g3,worldpos_vertex:x3,background_vert:_3,background_frag:v3,backgroundCube_vert:y3,backgroundCube_frag:M3,cube_vert:b3,cube_frag:S3,depth_vert:w3,depth_frag:T3,distance_vert:A3,distance_frag:E3,equirect_vert:R3,equirect_frag:C3,linedashed_vert:P3,linedashed_frag:I3,meshbasic_vert:L3,meshbasic_frag:D3,meshlambert_vert:N3,meshlambert_frag:F3,meshmatcap_vert:U3,meshmatcap_frag:O3,meshnormal_vert:B3,meshnormal_frag:z3,meshphong_vert:k3,meshphong_frag:V3,meshphysical_vert:G3,meshphysical_frag:H3,meshtoon_vert:W3,meshtoon_frag:q3,points_vert:X3,points_frag:Y3,shadow_vert:Z3,shadow_frag:J3,sprite_vert:$3,sprite_frag:K3},xt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new he(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Sn([xt.points,xt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Sn([xt.common,xt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Sn([xt.sprite,xt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Sn([xt.common,xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Sn([xt.lights,xt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var P0={r:0,b:0,g:0},j3=new de,K2=new Gt;K2.set(-1,0,0,0,1,0,0,0,1);function Q3(n,t,e,i,s,r){let a=new he(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let b=v.backgroundBlurriness>0;S=t.get(S,b)}return S}function p(v){let S=!1,b=d(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),S=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,S){let b=d(S);b&&b.isCubeTexture?(l===void 0&&(l=new Ye(new _r(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ks(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(j3.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(K2),l.material.toneMapped=ie.getTransfer(b.colorSpace)!==ye,(h!==b||f!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ye(new Ns(2,2),new Ln({name:"BackgroundMaterial",uniforms:ks(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ie.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(P0,cl(n)),e.buffers.color.setClear(P0.r,P0.g,P0.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function t4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,U,V,P,W){let Y=!1,k=f(D,P,V,U);r!==k&&(r=k,l(r.object)),Y=d(D,P,V,W),Y&&p(D,P,V,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(D,U,V,P),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,U,V,P){let W=P.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let k=D.isInstancedMesh===!0?D.id:0,et=Y[k];et===void 0&&(et={},Y[k]=et);let G=et[V.id];G===void 0&&(G={},et[V.id]=G);let j=G[W];return j===void 0&&(j=u(c()),G[W]=j),j}function u(D){let U=[],V=[],P=[];for(let W=0;W<e;W++)U[W]=0,V[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,U,V,P){let W=r.attributes,Y=U.attributes,k=0,et=V.getAttributes();for(let G in et)if(et[G].location>=0){let tt=W[G],vt=Y[G];if(vt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor)),tt===void 0||tt.attribute!==vt||vt&&tt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(D,U,V,P){let W={},Y=U.attributes,k=0,et=V.getAttributes();for(let G in et)if(et[G].location>=0){let tt=Y[G];tt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor));let vt={};vt.attribute=tt,tt&&tt.data&&(vt.data=tt.data),W[G]=vt,k++}r.attributes=W,r.attributesNum=k,r.index=P}function _(){let D=r.newAttributes;for(let U=0,V=D.length;U<V;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let V=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;V[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),W[D]!==U&&(n.vertexAttribDivisor(D,U),W[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let V=0,P=U.length;V<P;V++)U[V]!==D[V]&&(n.disableVertexAttribArray(V),U[V]=0)}function S(D,U,V,P,W,Y,k){k===!0?n.vertexAttribIPointer(D,U,V,W,Y):n.vertexAttribPointer(D,U,V,P,W,Y)}function b(D,U,V,P){_();let W=P.attributes,Y=V.getAttributes(),k=U.defaultAttributeValues;for(let et in Y){let G=Y[et];if(G.location>=0){let j=W[et];if(j===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let tt=j.normalized,vt=j.itemSize,Ut=t.get(j);if(Ut===void 0)continue;let J=Ut.buffer,dt=Ut.type,yt=Ut.bytesPerElement,Ct=dt===n.INT||dt===n.UNSIGNED_INT||j.gpuType===Zo;if(j.isInterleavedBufferAttribute){let mt=j.data,zt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ce=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Nt=0;Nt<G.locationSize;Nt++)g(G.location+Nt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Nt=0;Nt<G.locationSize;Nt++)S(G.location+Nt,vt/G.locationSize,dt,tt,zt*yt,(ce+vt/G.locationSize*Nt)*yt,Ct)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)g(G.location+mt,j.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<G.locationSize;mt++)m(G.location+mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let mt=0;mt<G.locationSize;mt++)S(G.location+mt,vt/G.locationSize,dt,tt,vt*yt,vt/G.locationSize*mt*yt,Ct)}}else if(k!==void 0){let tt=k[et];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(G.location,tt);break;case 3:n.vertexAttrib3fv(G.location,tt);break;case 4:n.vertexAttrib4fv(G.location,tt);break;default:n.vertexAttrib1fv(G.location,tt)}}}}v()}function E(){N();for(let D in i){let U=i[D];for(let V in U){let P=U[V];for(let W in P){let Y=P[W];for(let k in Y)h(Y[k].object),delete Y[k];delete P[W]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let V in U){let P=U[V];for(let W in P){let Y=P[W];for(let k in Y)h(Y[k].object),delete Y[k];delete P[W]}}delete i[D.id]}function x(D){for(let U in i){let V=i[U];for(let P in V){let W=V[P];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let k in Y)h(Y[k].object),delete Y[k];delete W[D.id]}}}function w(D){for(let U in i){let V=i[U],P=D.isInstancedMesh===!0?D.id:0,W=V[P];if(W!==void 0){for(let Y in W){let k=W[Y];for(let et in k)h(k[et].object),delete k[et];delete W[Y]}delete V[P],Object.keys(V).length===0&&delete i[U]}}}function N(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function e4(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==qn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Bt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:E,samples:T}}function i4(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,S=v*4,b=g.clippingState||null;c.value=b,b=h(p,u,S,d);for(let E=0;E!==S;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=d;S!==_;++S,b+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var ba=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _r(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Us});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=en),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},C2=256,s4=3,r4=20,j2=256,Q2=16,a4=3,o4=new F,l4=new he,L0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Ye(new _r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=o4}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(l4));let m=new yr(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(C2,w2(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===Sr?this._setSize(t.image.length===0?C2:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=P2(t,!1,!1),i=Math.log2(t)-s4;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=P2(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=L2()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I2()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c4(),this._integrationMaterial=h4());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Q2);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-a4)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(j2*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u4());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function P2(n,t,e){return new ba(n,{minFilter:mi,generateMipmaps:t,type:Un,colorSpace:Ps,depthBuffer:e})}function Sa(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:gn,blending:Us,depthTest:!1,depthWrite:!1})}function c4(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j2}u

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
	`)}function h4(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q2}},`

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
	`)}function u4(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r4}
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
	`)}function I2(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L2(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function f4(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qo||d===Xo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new ba(p.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===qo||d===Xo,_=d===Bs||d===Sr;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new L0(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new L0(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===qo?u.mapping=Bs:d===Xo&&(u.mapping=Sr),u}function c(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function d4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$r("WebGLRenderer: "+i+" extension not supported."),s}}}function p4(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?sa:ia,b=new S(Math.ceil(v/3)*6,1),E=b.array;if(_!==null){let x=_.array;g=_.version;for(let w=0,N=0;w<v;w+=3){let C=x[w+0],D=x[w+1],U=x[w+2];E[N++]=C,E[N++]=D,E[N++]=D,E[N++]=U,E[N++]=U,E[N++]=C}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let N=x+0,C=x+1,D=x+2;E[w++]=N,E[w++]=C,E[w++]=C,E[w++]=D,E[w++]=D,E[w++]=N}}b.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,b)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function m4(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function g4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x4(n,t,e){let i=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*f),x=new ea(T,b,E,f);x.type=qn,x.needsUpdate=!0;let w=S*4;for(let C=0;C<f;C++){let D=m[C],U=g[C],V=v[C],P=b*E*4*C;for(let W=0;W<D.count;W++){let Y=W*w;d===!0&&(s.fromBufferAttribute(D,W),T[P+Y+0]=s.x,T[P+Y+1]=s.y,T[P+Y+2]=s.z,T[P+Y+3]=0),p===!0&&(s.fromBufferAttribute(U,W),T[P+Y+4]=s.x,T[P+Y+5]=s.y,T[P+Y+6]=s.z,T[P+Y+7]=0),_===!0&&(s.fromBufferAttribute(V,W),T[P+Y+8]=s.x,T[P+Y+9]=s.y,T[P+Y+10]=s.z,T[P+Y+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new se(b,E)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _4(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var v4={[H1]:"LINEAR_TONE_MAPPING",[W1]:"REINHARD_TONE_MAPPING",[q1]:"CINEON_TONE_MAPPING",[X1]:"ACES_FILMIC_TONE_MAPPING",[Z1]:"AGX_TONE_MAPPING",[J1]:"NEUTRAL_TONE_MAPPING",[Y1]:"CUSTOM_TONE_MAPPING"};function y4(n,t,e,i,s,r){let a=new nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Fn;h.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ri([0,2,0,0,2,0],2));let f=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),d=new vr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,S=[],b=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){S=E,b=S.length>0&&S[0].isRenderPass===!0;let T=a.width,x=a.height;S.length>0&&o===null&&(o=new nn(T,x,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new nn(T,x,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Wi(T,x),r===!0&&(l.format=qi,l.type=zs)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<S.length;N++){let C=S[N];C.setSize&&C.setSize(T,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===Pi&&S.length===0)return!1;if(v=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Pi,!0},this.hasRenderPass=function(){return b},this.end=function(E,T){E.toneMapping=g,m=!0;let x=a,w=o;for(let N=0;N<S.length;N++){let C=S[N];C.enabled!==!1&&(C.render(E,w,x,T),C.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,f.defines={},ie.getTransfer(p)===ye&&(f.defines.SRGB_TRANSFER="");let N=v4[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var th=new In,eh=new Wi(1,1),nh=new oa(1),ih=new ea,sh=new Ao,rh=new ra,D2=[],N2=[],F2=new Float32Array(16),U2=new Float32Array(9),O2=new Float32Array(4);function Ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=D2[s];if(r===void 0&&(r=new Float32Array(s),D2[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function N0(n,t){let e=N2[t];e===void 0&&(e=new Int32Array(t),N2[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function M4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function S4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function w4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function T4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;O2.set(i),n.uniformMatrix2fv(this.addr,!1,O2),rn(e,i)}}function A4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;U2.set(i),n.uniformMatrix3fv(this.addr,!1,U2),rn(e,i)}}function E4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;F2.set(i),n.uniformMatrix4fv(this.addr,!1,F2),rn(e,i)}}function R4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function C4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function P4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function I4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function L4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function N4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function F4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function F0(n){return n.version===0&&(n.compareFunction=al,n.needsUpdate=!0),n}function U4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=F0(eh):r=th,e.setTexture2D(t||r,s)}function O4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sh,s)}function B4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=F0(nh):r=rh,e.setTextureCube(t||r,s)}function z4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ih,s)}function k4(n){switch(n){case 5126:return M4;case 35664:return b4;case 35665:return S4;case 35666:return w4;case 35674:return T4;case 35675:return A4;case 35676:return E4;case 5124:case 35670:return R4;case 35667:case 35671:return C4;case 35668:case 35672:return P4;case 35669:case 35673:return I4;case 5125:return L4;case 36294:return D4;case 36295:return N4;case 36296:return F4;case 35678:case 36198:case 36298:case 36306:case 35682:return U4;case 35679:case 36299:case 36307:return O4;case 35680:case 36300:case 36308:case 36293:return B4;case 36289:case 36303:case 36311:case 36292:return z4}}function V4(n,t){n.uniform1fv(this.addr,t)}function G4(n,t){let e=Ar(t,this.size,2);n.uniform2fv(this.addr,e)}function H4(n,t){let e=Ar(t,this.size,3);n.uniform3fv(this.addr,e)}function W4(n,t){let e=Ar(t,this.size,4);n.uniform4fv(this.addr,e)}function q4(n,t){let e=Ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function X4(n,t){let e=Ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y4(n,t){let e=Ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z4(n,t){n.uniform1iv(this.addr,t)}function J4(n,t){n.uniform2iv(this.addr,t)}function $4(n,t){n.uniform3iv(this.addr,t)}function K4(n,t){n.uniform4iv(this.addr,t)}function j4(n,t){n.uniform1uiv(this.addr,t)}function Q4(n,t){n.uniform2uiv(this.addr,t)}function t6(n,t){n.uniform3uiv(this.addr,t)}function e6(n,t){n.uniform4uiv(this.addr,t)}function n6(n,t,e){let i=this.cache,s=t.length,r=N0(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=F0(eh):a=th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function i6(n,t,e){let i=this.cache,s=t.length,r=N0(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sh,r[a])}function s6(n,t,e){let i=this.cache,s=t.length,r=N0(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=F0(nh):a=rh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function r6(n,t,e){let i=this.cache,s=t.length,r=N0(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ih,r[a])}function a6(n){switch(n){case 5126:return V4;case 35664:return G4;case 35665:return H4;case 35666:return W4;case 35674:return q4;case 35675:return X4;case 35676:return Y4;case 5124:case 35670:return Z4;case 35667:case 35671:return J4;case 35668:case 35672:return $4;case 35669:case 35673:return K4;case 5125:return j4;case 36294:return Q4;case 36295:return t6;case 36296:return e6;case 35678:case 36198:case 36298:case 36306:case 35682:return n6;case 35679:case 36299:case 36307:return i6;case 35680:case 36300:case 36308:case 36293:return s6;case 36289:case 36303:case 36311:case 36292:return r6}}var ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=k4(e.type)}},gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a6(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},dl=/(\w+)(\])?(\[|\.)?/g;function B2(n,t){n.seq.push(t),n.map[t.id]=t}function o6(n,t,e){let i=n.name,s=i.length;for(dl.lastIndex=0;;){let r=dl.exec(i),a=dl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){B2(e,l===void 0?new ml(o,n,t):new gl(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new xl(o),B2(e,f)),e=f}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);o6(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function z2(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var l6=37297,c6=0;function h6(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var k2=new Gt;function u6(n){ie._getMatrix(k2,ie.workingColorSpace,n);let t=`mat3( ${k2.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case jr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function V2(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+h6(n.getShaderSource(t),o)}else return r}function f6(n,t){let e=u6(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d6={[H1]:"Linear",[W1]:"Reinhard",[q1]:"Cineon",[X1]:"ACESFilmic",[Z1]:"AgX",[J1]:"Neutral",[Y1]:"Custom"};function p6(n,t){let e=d6[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var I0=new F;function m6(){ie.getLuminanceCoefficients(I0);let n=I0.x.toFixed(4),t=I0.y.toFixed(4),e=I0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g6(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function x6(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _6(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ma(n){return n!==""}function G2(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function H2(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v6=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(n){return n.replace(v6,y6)}function y6(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _l(e)}var M6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W2(n){return n.replace(M6,b6)}function b6(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q2(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var S6={[ha]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function w6(n){return S6[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T6={[Sr]:"ENVMAP_MODE_REFRACTION"};function A6(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T6[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E6={[G1]:"ENVMAP_BLENDING_MULTIPLY",[l2]:"ENVMAP_BLENDING_MIX",[c2]:"ENVMAP_BLENDING_ADD"};function R6(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E6[n.combine]||"ENVMAP_BLENDING_NONE"}function C6(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=w6(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A6(e),f=R6(e),u=g6(e),d=x6(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(_=[q2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[q2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Pi?p6("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,f6("linearToOutputTexel",e.outputColorSpace),m6(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=_l(a),a=G2(a,e),a=H2(a,e),o=_l(o),o=G2(o,e),o=H2(o,e),a=W2(a),o=W2(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,S=g+m+o,b=z2(s,s.VERTEX_SHADER,v),E=z2(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(E)||"",P=D.trim(),W=U.trim(),Y=V.trim(),k=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,E);else{let G=V2(s,b,"vertex"),j=V2(s,E,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+G+`
`+j)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(W===""||Y==="")&&(et=!1);et&&(C.diagnostics={runnable:k,programLog:P,vertexShader:{log:W,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(b),s.deleteShader(E),x=new Tr(s,p),w=_6(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,l6)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c6++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var P6=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yl(t),e.set(t,i)),i}},yl=class{constructor(t){this.id=P6++,this.code=t,this.usedTimes=0}};function I6(n){return n===ms||n===xa||n===_a}function L6(n,t,e,i,s,r){let a=new na,o=new vl,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,N,C,D,U){let V=C.fog,P=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||W,Y),et=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=j!==void 0?j.length:0,vt=0;P.morphAttributes.position!==void 0&&(vt=1),P.morphAttributes.normal!==void 0&&(vt=2),P.morphAttributes.color!==void 0&&(vt=3);let Ut,J,dt,yt;if(et){let gt=Li[et];Ut=gt.vertexShader,J=gt.fragmentShader}else{Ut=x.vertexShader,J=x.fragmentShader;let gt=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,gt,be),dt=gt.id,yt=be.id}let Ct=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,Nt=!!x.map,jt=!!x.matcap,me=!!k,Xt=me&&k.isPMREMTexture===!0,Ne=!!x.aoMap,Fe=!!x.lightMap,je=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,kn=!!x.displacementMap,ze=!!x.emissiveMap,Qe=!!x.metalnessMap,ti=!!x.roughnessMap,ei=x.anisotropy>0,L=x.clearcoat>0,ni=x.diffuseRoughness>0,Ue=x.dispersion>0,Oe=x.retroreflectivity>0,pt=x.iridescence>0,tn=x.sheen>0,Ot=x.transmission>0,Ht=ei&&!!x.anisotropyMap,A=L&&!!x.clearcoatMap,y=L&&!!x.clearcoatNormalMap,B=L&&!!x.clearcoatRoughnessMap,it=ni&&!!x.diffuseRoughnessMap,Q=pt&&!!x.iridescenceMap,at=pt&&!!x.iridescenceThicknessMap,ut=tn&&!!x.sheenColorMap,Z=tn&&!!x.sheenRoughnessMap,$=!!x.specularMap,lt=!!x.specularColorMap,R=!!x.specularIntensityMap,K=Ot&&!!x.transmissionMap,X=Ot&&!!x.thicknessMap,ct=!!x.gradientMap,rt=!!x.alphaMap,ot=x.alphaTest>0,Lt=!!x.alphaHash,Jt=!!x.extensions,st=Pi;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ft=Xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Ut,fragmentShader:J,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:jt,envMap:me,envMapMode:me&&k.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Ft.length-1:null,envMapSize:Xt?Ft[0].width:null,aoMap:Ne,lightMap:Fe,bumpMap:je,normalMap:Se,displacementMap:kn,emissiveMap:ze,normalMapObjectSpace:Se&&x.normalMapType===f2,normalMapTangentSpace:Se&&x.normalMapType===il,packedNormalMap:Se&&x.normalMapType===il&&I6(x.normalMap.format),metalnessMap:Qe,roughnessMap:ti,anisotropy:ei,anisotropyMap:Ht,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:ni,diffuseRoughnessMap:it,dispersion:Ue,retroreflection:Oe,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:tn,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:$,specularColorMap:lt,specularIntensityMap:R,transmission:Ot,transmissionMap:K,thicknessMap:X,gradientMap:ct,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Lt,combine:x.combine,mapUv:Nt&&d(x.map.channel),aoMapUv:Ne&&d(x.aoMap.channel),lightMapUv:Fe&&d(x.lightMap.channel),bumpMapUv:je&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:kn&&d(x.displacementMap.channel),emissiveMapUv:ze&&d(x.emissiveMap.channel),metalnessMapUv:Qe&&d(x.metalnessMap.channel),roughnessMapUv:ti&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:R&&d(x.specularIntensityMap.channel),transmissionMapUv:K&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Se||ei),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Nt||rt),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=u[x.type],N;if(w){let C=Li[w];N=A2.clone(C.uniforms)}else N=x.uniforms;return N}function S(x,w){let N=h.get(w);return N!==void 0?++N.usedTimes:(N=new C6(n,w,x,s),l.push(N),h.set(w,N)),N}function b(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:T}}function D6(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N6(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function X2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Y2(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function c(u,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(u,d,p,_,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,d,p,_,m,g){let v=o(u,d,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||N6),i.length>1&&i.sort(d||X2),s.length>1&&s.sort(d||X2)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function F6(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Y2,n.set(i,[a])):s>=r.length?(a=new Y2,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function U6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new he};break;case"SpotLight":e={position:new F,direction:new F,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function O6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var B6=0;function z6(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function k6(n){let t=new U6,e=O6(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new de,a=new de;function o(l){let h=0,f=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,S=0,b=0,E=0,T=0,x=0,w=0,N=0,C=0;l.sort(z6);for(let U=0,V=l.length;U<V;U++){let P=l[U],W=P.color,Y=P.intensity,k=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ms?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*Y,f+=W.g*Y,u+=W.b*Y;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],Y);C++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=et;let vt=j.getViewportCount();for(let Ut=0;Ut<vt;Ut++)i.sunShadowMatrix[_+Ut]=j.getMatrix(Ut),i.sunShadowCascade[_+Ut]=j._cascadeData[Ut];_+=vt,p++}i.sun[d]=G,d++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=et,i.directionalShadowMatrix[m]=P.shadow.matrix,E++}i.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(W).multiplyScalar(Y),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[v]=G;let j=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,j.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[v]=j.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=et,x++}v++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(W).multiplyScalar(Y),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=G,S++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let j=P.shadow,tt=e.get(P);tt.shadowIntensity=j.intensity,tt.shadowBias=j.bias,tt.shadowNormalBias=j.normalBias,tt.shadowRadius=j.radius,tt.shadowMapSize=j.mapSize,tt.shadowCameraNear=j.camera.near,tt.shadowCameraFar=j.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(Y),G.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[b]=G,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==b||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=C,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=b,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=C,i.version=B6++)}function c(l,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let b=l[v];if(b.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(b.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Z2(n){let t=new k6(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function V6(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Z2(n),t.set(s,[o])):r>=a.length?(o=new Z2(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var G6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H6=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W6=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],q6=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],J2=new de,ya=new F,pl=new F;function X6(n,t,e){let i=new Ds,s=new se,r=new se,a=new Qt,o=new Lo,c=new Do,l={},h=e.maxTextureSize,f={[ps]:gn,[gn]:ps,[xn]:xn},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:G6,fragmentShader:H6}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fn;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let g=this.type;this.render=function(T,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Hc&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Us),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=g!==this.type;V&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=T.length;P<W;P++){let Y=T[P],k=Y.shadow;if(k===void 0){Bt("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();s.multiply(et),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,k.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Mr){if(Y.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new nn(s.x,s.y,{format:ms,type:Un,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Wi(s.x,s.y,qn),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else Y.isPointLight?(k.map=new ba(s.x),k.map.depthTexture=new oa(s.x,gi)):(k.map=new nn(s.x,s.y),k.map.depthTexture=new Wi(s.x,s.y,gi)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Hi,this.type===ha?(k.map.depthTexture.compareFunction=G?rl:sl,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,w);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let vt=0;vt<j;vt++){let Ut=k.getCamera(vt);if(Y.isPointLight){let J=k.camera,dt=k.matrix,yt=Y.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),ya.setFromMatrixPosition(Y.matrixWorld),J.position.copy(ya),pl.copy(J.position),pl.add(W6[vt]),J.up.copy(q6[vt]),J.lookAt(pl),J.updateMatrixWorld(),dt.makeTranslation(-ya.x,-ya.y,-ya.z),J2.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(J2,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(k.map),n.clear());let J=k.getViewport(vt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}i=k.getFrustum(vt),b(x,w,Ut,Y,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Mr&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,C,D)};function v(T,x){let w=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(s.x,s.y,{format:ms,type:Un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,w,d,_,null)}function S(T,x,w,N){let C=null,D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,V=x.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let W=P[V];W===void 0&&(W=C.clone(),P[V]=W,x.addEventListener("dispose",E)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,N===Mr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=w}return C}function b(T,x,w,N,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Mr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let P=t.update(T),W=T.material;if(Array.isArray(W)){let Y=P.groups;for(let k=0,et=Y.length;k<et;k++){let G=Y[k],j=W[G.materialIndex];if(j&&j.visible){let tt=S(T,j,N,D);T.onBeforeShadow(n,T,x,w,P,tt,G),n.renderBufferDirect(w,null,P,tt,T,G),T.onAfterShadow(n,T,x,w,P,tt,G)}}}else if(W.visible){let Y=S(T,W,N,D);T.onBeforeShadow(n,T,x,w,P,Y,null),n.renderBufferDirect(w,null,P,Y,T,null),T.onAfterShadow(n,T,x,w,P,Y,null)}}let V=T.children;for(let P=0,W=V.length;P<W;P++)b(V[P],x,w,N,C,D)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let N=l[w],C=T.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Y6(n,t){function e(){let R=!1,K=new Qt,X=null,ct=new Qt(0,0,0,0);return{setMask:function(rt){X!==rt&&!R&&(n.colorMask(rt,rt,rt,rt),X=rt)},setLocked:function(rt){R=rt},setClear:function(rt,ot,Lt,Jt,st){st===!0&&(rt*=Jt,ot*=Jt,Lt*=Jt),K.set(rt,ot,Lt,Jt),ct.equals(K)===!1&&(n.clearColor(rt,ot,Lt,Jt),ct.copy(K))},reset:function(){R=!1,X=null,ct.set(-1,0,0,0)}}}function i(){let R=!1,K=!1,X=null,ct=null,rt=null;return{setReversed:function(ot){if(K!==ot){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),K=ot;let Jt=rt;rt=null,this.setClear(Jt)}},getReversed:function(){return K},setTest:function(ot){ot?mt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(ot){X!==ot&&!R&&(n.depthMask(ot),X=ot)},setFunc:function(ot){if(K&&(ot=S2[ot]),ct!==ot){switch(ot){case fo:n.depthFunc(n.NEVER);break;case po:n.depthFunc(n.ALWAYS);break;case mo:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case go:n.depthFunc(n.EQUAL);break;case xo:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=ot}},setLocked:function(ot){R=ot},setClear:function(ot){rt!==ot&&(rt=ot,K&&(ot=1-ot),n.clearDepth(ot))},reset:function(){R=!1,X=null,ct=null,rt=null,K=!1}}}function s(){let R=!1,K=null,X=null,ct=null,rt=null,ot=null,Lt=null,Jt=null,st=null;return{setTest:function(Ft){R||(Ft?mt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!R&&(n.stencilMask(Ft),K=Ft)},setFunc:function(Ft,Zt,gt){(X!==Ft||ct!==Zt||rt!==gt)&&(n.stencilFunc(Ft,Zt,gt),X=Ft,ct=Zt,rt=gt)},setOp:function(Ft,Zt,gt){(ot!==Ft||Lt!==Zt||Jt!==gt)&&(n.stencilOp(Ft,Zt,gt),ot=Ft,Lt=Zt,Jt=gt)},setLocked:function(Ft){R=Ft},setClear:function(Ft){st!==Ft&&(n.clearStencil(Ft),st=Ft)},reset:function(){R=!1,K=null,X=null,ct=null,rt=null,ot=null,Lt=null,Jt=null,st=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,b=null,E=null,T=null,x=null,w=new he(0,0,0),N=0,C=!1,D=null,U=null,V=null,P=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=et>=2);let j=null,tt={},vt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),J=new Qt().fromArray(vt),dt=new Qt().fromArray(Ut);function yt(R,K,X,ct){let rt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(R,ot),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<X;Lt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(K+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return ot}let Ct={};Ct[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(dr),je(!1),Se(U1),mt(n.CULL_FACE),Ne(Us);function mt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function zt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function ce(R,K){return u[R]!==K?(n.bindFramebuffer(R,K),u[R]=K,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Nt(R,K){let X=p,ct=!1;if(R){X=d.get(K),X===void 0&&(X=[],d.set(K,X));let rt=R.textures;if(X.length!==rt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Lt=rt.length;ot<Lt;ot++)X[ot]=n.COLOR_ATTACHMENT0+ot;X.length=rt.length,ct=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ct=!0);ct&&n.drawBuffers(X)}function jt(R){return _!==R?(n.useProgram(R),_=R,!0):!1}let me={[Os]:n.FUNC_ADD,[qc]:n.FUNC_SUBTRACT,[Xc]:n.FUNC_REVERSE_SUBTRACT};me[Yc]=n.MIN,me[Zc]=n.MAX;let Xt={[Jc]:n.ZERO,[$c]:n.ONE,[Kc]:n.SRC_COLOR,[k1]:n.SRC_ALPHA,[i2]:n.SRC_ALPHA_SATURATE,[e2]:n.DST_COLOR,[Qc]:n.DST_ALPHA,[jc]:n.ONE_MINUS_SRC_COLOR,[V1]:n.ONE_MINUS_SRC_ALPHA,[n2]:n.ONE_MINUS_DST_COLOR,[t2]:n.ONE_MINUS_DST_ALPHA,[s2]:n.CONSTANT_COLOR,[r2]:n.ONE_MINUS_CONSTANT_COLOR,[a2]:n.CONSTANT_ALPHA,[o2]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(R,K,X,ct,rt,ot,Lt,Jt,st,Ft){if(R===Us){m===!0&&(zt(n.BLEND),m=!1);return}if(m===!1&&(mt(n.BLEND),m=!0),R!==Wc){if(R!==g||Ft!==C){if((v!==Os||E!==Os)&&(n.blendEquation(n.FUNC_ADD),v=Os,E=Os),Ft)switch(R){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O1:n.blendFunc(n.ONE,n.ONE);break;case B1:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case z1:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:kt("WebGLState: Invalid blending: ",R);break}else switch(R){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case B1:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z1:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",R);break}S=null,b=null,T=null,x=null,w.set(0,0,0),N=0,g=R,C=Ft}return}rt=rt||K,ot=ot||X,Lt=Lt||ct,(K!==v||rt!==E)&&(n.blendEquationSeparate(me[K],me[rt]),v=K,E=rt),(X!==S||ct!==b||ot!==T||Lt!==x)&&(n.blendFuncSeparate(Xt[X],Xt[ct],Xt[ot],Xt[Lt]),S=X,b=ct,T=ot,x=Lt),(Jt.equals(w)===!1||st!==N)&&(n.blendColor(Jt.r,Jt.g,Jt.b,st),w.copy(Jt),N=st),g=R,C=!1}function Fe(R,K){R.side===xn?zt(n.CULL_FACE):mt(n.CULL_FACE);let X=R.side===gn;K&&(X=!X),je(X),R.blending===br&&R.transparent===!1?Ne(Us):Ne(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ct=R.stencilWrite;o.setTest(ct),ct&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ze(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(R){D!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),D=R)}function Se(R){R!==Vc?(mt(n.CULL_FACE),R!==U&&(R===U1?n.cullFace(n.BACK):R===Gc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),U=R}function kn(R){R!==V&&(k&&n.lineWidth(R),V=R)}function ze(R,K,X){R?(mt(n.POLYGON_OFFSET_FILL),(P!==K||W!==X)&&(P=K,W=X,a.getReversed()&&(K=-K,X=-X),n.polygonOffset(K,X))):zt(n.POLYGON_OFFSET_FILL)}function Qe(R){R?mt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function ti(R){R===void 0&&(R=n.TEXTURE0+Y-1),j!==R&&(n.activeTexture(R),j=R)}function ei(R,K,X){X===void 0&&(j===null?X=n.TEXTURE0+Y-1:X=j);let ct=tt[X];ct===void 0&&(ct={type:void 0,texture:void 0},tt[X]=ct),(ct.type!==R||ct.texture!==K)&&(j!==X&&(n.activeTexture(X),j=X),n.bindTexture(R,K||Ct[R]),ct.type=R,ct.texture=K)}function L(){let R=tt[j];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ni(){try{n.compressedTexImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function Ue(){try{n.compressedTexImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function Oe(){try{n.texSubImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function pt(){try{n.texSubImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function tn(){try{n.compressedTexSubImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function Ht(){try{n.texStorage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function A(){try{n.texStorage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function y(){try{n.texImage2D(...arguments)}catch(R){kt("WebGLState:",R)}}function B(){try{n.texImage3D(...arguments)}catch(R){kt("WebGLState:",R)}}function it(R){return f[R]!==void 0?f[R]:n.getParameter(R)}function Q(R,K){f[R]!==K&&(n.pixelStorei(R,K),f[R]=K)}function at(R){J.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ut(R){dt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),dt.copy(R))}function Z(R,K){let X=l.get(K);X===void 0&&(X=new WeakMap,l.set(K,X));let ct=X.get(R);ct===void 0&&(ct=n.getUniformBlockIndex(K,R.name),n.uniformBlockBinding(K,ct,ct),X.set(R,ct))}function $(R,K,X){let rt=l.get(K).get(R);c[rt]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,X),c[rt]=X)}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,tt={},u={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,b=null,E=null,T=null,x=null,w=new he(0,0,0),N=0,C=!1,D=null,U=null,V=null,P=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:zt,bindFramebuffer:ce,drawBuffers:Nt,useProgram:jt,setBlending:Ne,setMaterial:Fe,setFlipSided:je,setCullFace:Se,setLineWidth:kn,setPolygonOffset:ze,setScissorTest:Qe,activeTexture:ti,bindTexture:ei,unbindTexture:L,compressedTexImage2D:ni,compressedTexImage3D:Ue,texImage2D:y,texImage3D:B,pixelStorei:Q,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Ht,texStorage3D:A,texSubImage2D:Oe,texSubImage3D:pt,compressedTexSubImage2D:tn,compressedTexSubImage3D:Ot,scissor:at,viewport:ut,reset:lt}}function Z6(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):ta("canvas")}function v(A,y,B){let it=1,Q=Ht(A);if((Q.width>B||Q.height>B)&&(it=B/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);u===void 0&&(u=g(at,ut));let Z=y?g(at,ut):u;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,at,ut),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),Z}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function S(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,B,it,Q,at=!1){if(A!==null){if(n[A]!==void 0)return n[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),B===n.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),y===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),B===n.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),B===n.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){let $=at?jr:ie.getTransfer(Q);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=$===ye?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),B===n.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,y){let B;return A?y===null||y===gi||y===zs?B=n.DEPTH24_STENCIL8:y===qn?B=n.DEPTH32F_STENCIL8:y===wr&&(B=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gi||y===zs?B=n.DEPTH_COMPONENT24:y===qn?B=n.DEPTH_COMPONENT32F:y===wr&&(B=n.DEPTH_COMPONENT16),B}function w(A,y){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==De&&A.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);i.get(A).__ref=y,p.add(y),_.register(A,y,y)}function C(A){let y=i.get(A).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(A){V(A.target)}function U(A){P(A.target)}function V(A){A.removeEventListener("dispose",D),C(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function P(A){A.removeEventListener("dispose",U),C(A),et(A)}function W(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):V(y))}p.clear(),f.clear()}function Y(A){let y=i.get(A);if(y.__webglInit===void 0)return;let B=A.source,it=d.get(B);if(it){let Q=it[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(A),Object.keys(it).length===0&&d.delete(B)}i.remove(A)}function k(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let B=A.source,it=d.get(B);delete it[y.__cacheKey],a.memory.textures--}function et(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&V(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)n.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,at=it.length;Q<at;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(A)}let G=0;function j(){G=0}function tt(){return G}function vt(A){G=A}function Ut(){let A=G;return A>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,A}function J(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function dt(A,y){let B=i.get(A);if(A.isVideoTexture&&tn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let it=A.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(B,A,y);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function yt(A,y){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Fe(B,A,y);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function Ct(A,y){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Fe(B,A,y);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function mt(A,y){let B=i.get(A);if(A.version>0&&B.__version!==A.version){je(B,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let zt={[yo]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},ce={[De]:n.NEAREST,[h2]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Nt={[p2]:n.NEVER,[al]:n.ALWAYS,[m2]:n.LESS,[sl]:n.LEQUAL,[g2]:n.EQUAL,[rl]:n.GEQUAL,[x2]:n.GREATER,[_2]:n.NOTEQUAL};function jt(A,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===Yo||y.magFilter===ua||y.magFilter===mi||y.minFilter===en||y.minFilter===Yo||y.minFilter===ua||y.minFilter===mi)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,zt[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,zt[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,zt[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ce[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==ua&&y.minFilter!==mi||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function me(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),N(y));let it=y.source,Q=d.get(it);Q===void 0&&(Q={},d.set(it,Q));let at=J(y);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[at].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&k(y)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return B}function Xt(A,y,B){return Math.floor(Math.floor(A/B)/y)}function Ne(A,y,B,it){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,it,y.data);else{at.sort((R,K)=>R.start-K.start);let ut=0;for(let R=1;R<at.length;R++){let K=at[ut],X=at[R],ct=K.start+K.count,rt=Xt(X.start,y.width,4),ot=Xt(K.start,y.width,4);X.start<=ct+1&&rt===ot&&Xt(X.start+X.count-1,y.width,4)===rt?K.count=Math.max(K.count,X.start+X.count-K.start):(++ut,at[ut]=X)}at.length=ut+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let R=0,K=at.length;R<K;R++){let X=at[R],ct=Math.floor(X.start/4),rt=Math.ceil(X.count/4),ot=ct%y.width,Lt=Math.floor(ct/y.width),Jt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(n.TEXTURE_2D,0,ot,Lt,Jt,st,B,it,y.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Fe(A,y,B){let it=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=n.TEXTURE_3D);let Q=me(A,y),at=y.source;e.bindTexture(it,A.__webglTexture,n.TEXTURE0+B);let ut=i.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=ie.getPrimaries(ie.workingColorSpace),Ft=y.colorSpace===_i?null:ie.getPrimaries(y.colorSpace),Zt=y.colorSpace===_i||st===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let $=v(y.image,!1,s.maxTextureSize);$=Ot(y,$);let lt=r.convert(y.format,y.colorSpace),R=r.convert(y.type),K=T(y.internalFormat,lt,R,y.normalized,y.colorSpace,y.isVideoTexture);jt(it,y);let X,ct=y.mipmaps,rt=y.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Lt=at.dataReady,Jt=w(y,$);if(y.isDepthTexture)K=x(y.format===qi,y.type),ot&&(rt?e.texStorage2D(n.TEXTURE_2D,1,K,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,K,$.width,$.height,0,lt,R,null));else if(y.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(n.TEXTURE_2D,Jt,K,ct[0].width,ct[0].height);for(let st=0,Ft=ct.length;st<Ft;st++)X=ct[st],rt?Lt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,X.width,X.height,lt,R,X.data):e.texImage2D(n.TEXTURE_2D,st,K,X.width,X.height,0,lt,R,X.data);y.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(n.TEXTURE_2D,Jt,K,$.width,$.height),Lt&&Ne(y,$,lt,R)):e.texImage2D(n.TEXTURE_2D,0,K,$.width,$.height,0,lt,R,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,K,ct[0].width,ct[0].height,$.depth);for(let st=0,Ft=ct.length;st<Ft;st++)if(X=ct[st],y.format!==xi)if(lt!==null)if(rt){if(Lt)if(y.layerUpdates.size>0){let Zt=fl(X.width,X.height,y.format,y.type);for(let gt of y.layerUpdates){let be=X.data.subarray(gt*Zt/X.data.BYTES_PER_ELEMENT,(gt+1)*Zt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,gt,X.width,X.height,1,lt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,$.depth,lt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,K,X.width,X.height,$.depth,0,X.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,$.depth,lt,R,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,K,X.width,X.height,$.depth,0,lt,R,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(n.TEXTURE_2D,Jt,K,ct[0].width,ct[0].height);for(let st=0,Ft=ct.length;st<Ft;st++)X=ct[st],y.format!==xi?lt!==null?rt?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,X.width,X.height,lt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,st,K,X.width,X.height,0,X.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Lt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,X.width,X.height,lt,R,X.data):e.texImage2D(n.TEXTURE_2D,st,K,X.width,X.height,0,lt,R,X.data)}else if(y.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,K,$.width,$.height,$.depth),Lt)if(y.layerUpdates.size>0){let st=fl($.width,$.height,y.format,y.type);for(let Ft of y.layerUpdates){let Zt=$.data.subarray(Ft*st/$.data.BYTES_PER_ELEMENT,(Ft+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,$.width,$.height,1,lt,R,Zt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,R,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,lt,R,$.data);else if(y.isData3DTexture)rt?(ot&&e.texStorage3D(n.TEXTURE_3D,Jt,K,$.width,$.height,$.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,R,$.data)):e.texImage3D(n.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,lt,R,$.data);else if(y.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(n.TEXTURE_2D,Jt,K,$.width,$.height);else{let st=$.width,Ft=$.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(n.TEXTURE_2D,Zt,K,st,Ft,0,lt,R,null),st>>=1,Ft>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),$.parentNode!==st){st.appendChild($),f.add(y),st.onpaint=Ft=>{let Zt=Ft.changedElements;for(let gt of f)Zt.includes(gt.image)&&(gt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let Zt=n.RGBA,gt=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Zt,gt,be,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let st=Ht(ct[0]);e.texStorage2D(n.TEXTURE_2D,Jt,K,st.width,st.height)}for(let st=0,Ft=ct.length;st<Ft;st++)X=ct[st],rt?Lt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,R,X):e.texImage2D(n.TEXTURE_2D,st,K,lt,R,X);y.generateMipmaps=!1}else if(rt){if(ot){let st=Ht($);e.texStorage2D(n.TEXTURE_2D,Jt,K,st.width,st.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,R,$)}else e.texImage2D(n.TEXTURE_2D,0,K,lt,R,$);S(y)&&y.mipmapsAutoUpdate===!0&&b(it),ut.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function je(A,y,B){if(y.image.length!==6)return;let it=me(A,y),Q=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(n.TEXTURE0+B);let ut=ie.getPrimaries(ie.workingColorSpace),Z=y.colorSpace===_i?null:ie.getPrimaries(y.colorSpace),$=y.colorSpace===_i||ut===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,R=y.image[0]&&y.image[0].isDataTexture,K=[];for(let gt=0;gt<6;gt++)!lt&&!R?K[gt]=v(y.image[gt],!0,s.maxCubemapSize):K[gt]=R?y.image[gt].image:y.image[gt],K[gt]=Ot(y,K[gt]);let X=K[0],ct=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ot=T(y.internalFormat,ct,rt,y.normalized,y.colorSpace),Lt=y.isVideoTexture!==!0,Jt=at.__version===void 0||it===!0,st=Q.dataReady,Ft=w(y,X);jt(n.TEXTURE_CUBE_MAP,y);let Zt;if(y.isDepthTexture){if(ot=x(y.format===qi,y.type),Jt)if(Lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ot,X.width,X.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,X.width,X.height,0,ct,rt,null)}else if(lt){Lt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ot,X.width,X.height);for(let gt=0;gt<6;gt++){Zt=K[gt].mipmaps;for(let be=0;be<Zt.length;be++){let an=Zt[be];y.format!==xi?ct!==null?Lt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,0,0,an.width,an.height,ct,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,ot,an.width,an.height,0,an.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,0,0,an.width,an.height,ct,rt,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,ot,an.width,an.height,0,ct,rt,an.data)}}}else{if(Zt=y.mipmaps,Lt&&Jt){Zt.length>0&&Ft++;let gt=Ht(K[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ot,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(R){Lt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,K[gt].width,K[gt].height,ct,rt,K[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,K[gt].width,K[gt].height,0,ct,rt,K[gt].data);for(let be=0;be<Zt.length;be++){let ns=Zt[be].image[gt].image;Lt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,0,0,ns.width,ns.height,ct,rt,ns.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,ot,ns.width,ns.height,0,ct,rt,ns.data)}}else{Lt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ct,rt,K[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,ct,rt,K[gt]);for(let be=0;be<Zt.length;be++){let an=Zt[be];Lt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,0,0,ct,rt,an.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,ot,ct,rt,an.image[gt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),at.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Se(A,y,B,it,Q,at){let ut=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),$=T(B.internalFormat,ut,Z,B.normalized,B.colorSpace),lt=i.get(y),R=i.get(B);if(R.__renderTarget=y,!lt.__hasExternalTextures){let K=Math.max(1,y.width>>at),X=Math.max(1,y.height>>at);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,$,K,X,y.depth,0,ut,Z,null):e.texImage2D(Q,at,$,K,X,0,ut,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),pt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,Q,R.__webglTexture,0,Oe(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,Q,R.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kn(A,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let it=y.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=x(y.stencilBuffer,Q),ut=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(y),at,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(y),at,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,at,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,A)}else{let it=y.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),$=T(at.internalFormat,ut,Z,at.normalized,at.colorSpace);pt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(y),$,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(y),$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(A,y,B){let it=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(y.depthTexture);Q.__renderTarget=y;let at=it?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),it?mt(y.depthTexture,0):dt(y.depthTexture,0);let ut=Q.__webglTexture,Z=Oe(y),$=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,lt=y.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Hi)pt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,$,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,$,ut,0);else if(y.depthTexture.format===qi)pt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,$,ut,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,lt,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){let y=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=it}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)ze(y.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?ze(y.__webglFramebuffer[0],A,0):ze(y.__webglFramebuffer,A,0);else if(B){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=n.createRenderbuffer(),kn(y.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),kn(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ti(A,y,B){let it=i.get(A);y!==void 0&&Se(it.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Qe(A)}function ei(A){let y=A.texture,B=i.get(A),it=i.get(y);A.addEventListener("dispose",U),N(A);let Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=y.version,a.memory.textures++),at){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let $=0;$<y.mipmaps.length;$++)B.__webglFramebuffer[Z][$]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ut)for(let Z=0,$=Q.length;Z<$;Z++){let lt=i.get(Q[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let $=Q[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let lt=r.convert($.format,$.colorSpace),R=r.convert($.type),K=T($.internalFormat,lt,R,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),X=Oe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),kn(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),jt(n.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Se(B.__webglFramebuffer[Z][$],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Se(B.__webglFramebuffer[Z],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,$=Q.length;Z<$;Z++){let lt=Q[Z],R=i.get(lt),K=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,R.__webglTexture),jt(K,lt),Se(B.__webglFramebuffer,A,lt,n.COLOR_ATTACHMENT0+Z,K,0),S(lt)&&b(K)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),jt(Z,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Se(B.__webglFramebuffer[$],A,y,n.COLOR_ATTACHMENT0,Z,$);else Se(B.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,Z,0);S(y)?b(Z):y.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Qe(A)}function L(A){let y=A.textures;for(let B=0,it=y.length;B<it;B++){let Q=y[B];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let at=E(A),ut=i.get(Q).__webglTexture;e.bindTexture(at,ut),b(at),e.unbindTexture()}}}let ni=[];function Ue(A){if(A.samples>0){if(pt(A)===!1){let y=A.textures,B=A.width,it=A.height,Q=n.COLOR_BUFFER_BIT,at=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(A),Z=y.length>1;if(Z)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let R=i.get(y[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,B,it,0,0,B,it,Q,n.NEAREST),c===!0&&(ni.length=0,ni.push(n.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ni.push(at),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let R=i.get(y[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,R,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Oe(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tn(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ot(A,y){let B=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ps&&B!==_i&&(ie.getTransfer(B)===ye?(it!==xi||Q!==Dn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",B)),y}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=j,this.getTextureUnits=tt,this.setTextureUnits=vt,this.setTexture2D=dt,this.setTexture2DArray=yt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=pt,this.dispose=W}function J6(n,t){function e(i,s=_i){let r,a=ie.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Q1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===K1)return n.BYTE;if(i===j1)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===el)return n.ALPHA;if(i===nl)return n.RGB;if(i===xi)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===fa)return n.RED;if(i===Ko)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===Qo)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===t0||i===e0||i===n0||i===i0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===t0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===e0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===n0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===i0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===s0||i===r0||i===a0||i===o0||i===l0||i===xa||i===c0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===s0||i===r0)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===a0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===o0)return r.COMPRESSED_R11_EAC;if(i===l0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===c0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===h0||i===u0||i===f0||i===d0||i===p0||i===m0||i===g0||i===x0||i===_0||i===v0||i===y0||i===M0||i===b0||i===S0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===h0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===u0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===f0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===d0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===p0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===m0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===g0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===x0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===v0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===y0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===M0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===b0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===S0)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===w0||i===T0||i===A0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===w0)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===T0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===A0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===E0||i===R0||i===_a||i===C0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===E0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===R0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===C0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K6=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:$6,fragmentShader:K6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends Ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ml,g={},v=e.getContextAttributes(),S=null,b=null,E=[],T=[],x=new se,w=null,N=null,C=new Pn;C.viewport=new Qt;let D=new Pn;D.viewport=new Qt;let U=[C,D],V=new Wo,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=E[J];return dt===void 0&&(dt=new gr,E[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=E[J];return dt===void 0&&(dt=new gr,E[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=E[J];return dt===void 0&&(dt=new gr,E[J]=dt),dt.getHandSpace()};function Y(J){let dt=T.indexOf(J.inputSource);if(dt===-1)return;let yt=E[dt];yt!==void 0&&(yt.update(J.inputSource,J.frame,l||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",et);for(let J=0;J<E.length;J++){let dt=T[J];dt!==null&&(T[J]=null,E[J].disconnect(dt))}P=null,W=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,b=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?qi:Hi,Ct=v.stencil?zs:gi);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new nn(u.textureWidth,u.textureHeight,{format:xi,type:Dn,depthTexture:new Wi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new nn(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(J){for(let dt=0;dt<J.removed.length;dt++){let yt=J.removed[dt],Ct=T.indexOf(yt);Ct>=0&&(T[Ct]=null,E[Ct].disconnect(yt))}for(let dt=0;dt<J.added.length;dt++){let yt=J.added[dt],Ct=T.indexOf(yt);if(Ct===-1){for(let zt=0;zt<E.length;zt++)if(zt>=T.length){T.push(yt),Ct=zt;break}else if(T[zt]===null){T[zt]=yt,Ct=zt;break}if(Ct===-1)break}let mt=E[Ct];mt&&mt.connect(yt)}}function G(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let dt=J.near,yt=J.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),V.near=D.near=C.near=dt,V.far=D.far=C.far=yt,(P!==V.near||W!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,W=V.far),V.layers.mask=J.layers.mask|6,C.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Ct=J.parent,mt=V.cameras;G(V,Ct);for(let zt=0;zt<mt.length;zt++)G(mt[zt],Ct);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),j(J,V,Ct)};function j(J,dt,yt){yt===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=So*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let tt=null;function vt(J,dt){if(h=dt.getViewerPose(l||a),p=dt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ct=!1;yt.length!==V.cameras.length&&(V.cameras.length=0,Ct=!0);for(let Nt=0;Nt<yt.length;Nt++){let jt=yt[Nt],me=null;if(d!==null)me=d.getViewport(jt);else{let Ne=f.getViewSubImage(u,jt);me=Ne.viewport,Nt===0&&(t.setRenderTargetTextures(b,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(b))}let Xt=U[Nt];Xt===void 0&&(Xt=new Pn,Xt.layers.enable(Nt),Xt.viewport=new Qt,U[Nt]=Xt),Xt.matrix.fromArray(jt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(jt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(me.x,me.y,me.width,me.height),Nt===0&&(V.matrix.copy(Xt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ct===!0&&V.cameras.push(Xt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Nt=f.getDepthInformation(yt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Nt=0;Nt<yt.length;Nt++){let jt=yt[Nt].camera;if(jt){let me=g[jt];me||(me=new la,g[jt]=me);let Xt=f.getCameraImage(jt);me.sourceTexture=Xt}}}}for(let yt=0;yt<E.length;yt++){let Ct=T[yt],mt=E[yt];Ct!==null&&mt!==void 0&&mt.update(Ct,dt,l||a)}tt&&tt(J,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Ut=new $2;Ut.setAnimationLoop(vt),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}},j6=new de,ah=new Gt;ah.set(-1,0,0,0,1,0,0,0,1);function Q6(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,cl(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,b=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(j6.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ah),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tp(n,t,e,i){let s={},r={};function a(v,S){let b=S.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,S){let b=s[v.id];b===void 0&&(p(v),b=c(v),s[v.id]=b,v.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let S=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=b.length;T<x;T++){let w=b[T];if(Array.isArray(w))for(let N=0,C=w.length;N<C;N++)h(w[N],T,N,E);else h(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,b,E){if(u(v,S,b,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let C=x[N],D=_(C,!0);f(C,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function u(v,S,b,E){let T=v.value,x=S+"_"+b;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let w=E[x],N=!1;for(let C=0;C<T.length;C++)d(T[C],w,C)===!0&&(N=!0);return N}return d(T,E,x)}function d(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{let E=S[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,b=0,E=16;for(let x=0,w=S.length;x<w;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,D=N.length;C<D;C++){let U=N[C],V=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(S[x])||Array.isArray(U.value),W=b;for(let k=0,et=V.length;k<et;k++){let G=V[k],j=_(G,P),tt=b%E,vt=tt%j.boundary,Ut=tt+vt;b+=vt,Ut!==0&&E-Ut<j.storage&&(b+=E-Ut),k===0&&(W=b),b+=j.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((b-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let T=b%E;return T>0&&(b+=E-T),v.__size=b,v.__cache={},this}function _(v,S){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let S=v.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var ep=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function np(){return Ii===null&&(Ii=new Co(ep,16,16,ms,Un),Ii.name="DFG_LUT",Ii.minFilter=en,Ii.magFilter=en,Ii.wrapS=Ei,Ii.wrapT=Ei,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var D0=class{constructor(t={}){let{canvas:e=y2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Qo,jo,Ko]),g=new Set([Dn,gi,wr,zs,Jo,$o]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,V=null,P=null,W=null;this._outputColorSpace=Hn;let Y=0,k=0,et=null,G=-1,j=null,tt=new Qt,vt=new Qt,Ut=null,J=new he(0),dt=0,yt=e.width,Ct=e.height,mt=1,zt=null,ce=null,Nt=new Qt(0,0,yt,Ct),jt=new Qt(0,0,yt,Ct),me=!1,Xt=new Ds,Ne=new Po,Fe=!1,je=!1,Se=new de,kn=new F,ze=new Qt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ti=!1;function ei(){return et===null?mt:1}let L=i;function ni(M,I){return e.getContext(M,I)}let Ue,Oe,pt,tn,Ot,Ht,A,y,B,it,Q,at,ut,Z,$,lt,R,K,X,ct,rt,ot,Lt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){let I="webgl2";if(L=ni(I,M),L===null)throw ni(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),kt("WebGLRenderer: "+M.message),M}function Jt(){Ue=new d4(L),Ue.init(),rt=new J6(L,Ue),Oe=new n4(L,Ue,t,rt),pt=new Y6(L,Ue),Oe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),V=L.createFramebuffer(),P=L.createFramebuffer(),W=L.createFramebuffer(),tn=new g4(L),Ot=new D6,Ht=new Z6(L,Ue,pt,Ot,Oe,rt,tn),A=new f4(C),y=new _f(L),ot=new t4(L,y),B=new p4(L,y,tn,ot),it=new _4(L,B,y,ot,tn),K=new x4(L,Oe,Ht),$=new i4(Ot),Q=new L6(C,A,Ue,Oe,ot,$),at=new Q6(C,Ot),ut=new F6,Z=new V6(Ue),R=new Q3(C,A,pt,it,p,c),lt=new X6(C,it,Oe),Lt=new tp(L,tn,Oe,pt),X=new e4(L,Ue,tn),ct=new m4(L,Ue,tn),tn.programs=Q.programs,C.capabilities=Oe,C.extensions=Ue,C.properties=Ot,C.renderLists=ut,C.shadowMap=lt,C.state=pt,C.info=tn}_!==Dn&&(N=new y4(_,e.width,e.height,o,s,r));let st=new bl(C,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=Ue.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ue.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(M){M!==void 0&&(mt=M,this.setSize(yt,Ct,!1))},this.getSize=function(M){return M.set(yt,Ct)},this.setSize=function(M,I,H=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=M,Ct=I,e.width=Math.floor(M*mt),e.height=Math.floor(I*mt),H===!0&&(e.style.width=M+"px",e.style.height=I+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(yt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(M,I,H){yt=M,Ct=I,mt=H,e.width=Math.floor(M*H),e.height=Math.floor(I*H),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(_===Dn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(tt)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,I,H,O){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,I,H,O),pt.viewport(tt.copy(Nt).multiplyScalar(ei()).round())},this.getScissor=function(M){return M.copy(jt)},this.setScissor=function(M,I,H,O){M.isVector4?jt.set(M.x,M.y,M.z,M.w):jt.set(M,I,H,O),pt.scissor(vt.copy(jt).multiplyScalar(ei()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){pt.setScissorTest(me=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){ce=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,H=!0){let O=0;if(M){let z=!1;if(et!==null){let ft=et.texture.format;z=m.has(ft)}if(z){let ft=et.texture.type,St=g.has(ft),ht=R.getClearColor(),_t=R.getClearAlpha(),Pt=ht.r,Wt=ht.g,ee=ht.b;St?(v[0]=Pt,v[1]=Wt,v[2]=ee,v[3]=_t,L.clearBufferuiv(L.COLOR,0,v)):(S[0]=Pt,S[1]=Wt,S[2]=ee,S[3]=_t,L.clearBufferiv(L.COLOR,0,S))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),R.dispose(),ut.dispose(),Z.dispose(),Ht.dispose(),Ot.dispose(),A.dispose(),it.dispose(),B.dispose(),ot.dispose(),Lt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",hc),st.removeEventListener("sessionend",uc),Ss.stop()};function Ft(M){M.preventDefault(),ol("WebGLRenderer: Context Lost."),D=!0}function Zt(){ol("WebGLRenderer: Context Restored."),D=!1;let M=tn.autoReset,I=lt.enabled,H=lt.autoUpdate,O=lt.needsUpdate,z=lt.type;Jt(),tn.autoReset=M,lt.enabled=I,lt.autoUpdate=H,lt.needsUpdate=O,lt.type=z}function gt(M){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function be(M){let I=M.target;I.removeEventListener("dispose",be),an(I)}function an(M){ns(M),Ot.remove(M)}function ns(M){let I=Ot.get(M).programs;I!==void 0&&(I.forEach(function(H){Q.releaseProgram(H)}),M.isShaderMaterial&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,H,O,z,ft){I===null&&(I=Qe);let St=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=Ru(M,I,H,O,z);pt.setMaterial(O,St);let _t=H.index,Pt=1;if(O.wireframe===!0){if(_t=B.getWireframeAttribute(H),_t===void 0)return;Pt=2}let Wt=H.drawRange,ee=H.attributes.position,wt=Wt.start*Pt,ne=(Wt.start+Wt.count)*Pt;ft!==null&&(wt=Math.max(wt,ft.start*Pt),ne=Math.min(ne,(ft.start+ft.count)*Pt)),_t!==null?(wt=Math.max(wt,0),ne=Math.min(ne,_t.count)):ee!=null&&(wt=Math.max(wt,0),ne=Math.min(ne,ee.count));let Je=ne-wt;if(Je<0||Je===1/0)return;ot.setup(z,O,ht,H,_t);let Re,Ae=X;if(_t!==null&&(Re=y.get(_t),Ae=ct,Ae.setIndex(Re)),z.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*ei()),Ae.setMode(L.LINES)):Ae.setMode(L.TRIANGLES);else if(z.isLine){let vn=O.linewidth;vn===void 0&&(vn=1),pt.setLineWidth(vn*ei()),z.isLineSegments?Ae.setMode(L.LINES):z.isLineLoop?Ae.setMode(L.LINE_LOOP):Ae.setMode(L.LINE_STRIP)}else z.isPoints?Ae.setMode(L.POINTS):z.isSprite&&Ae.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let vn=z._multiDrawStarts,Tt=z._multiDrawCounts,Cn=z._multiDrawCount,xe=_t?y.get(_t).bytesPerElement:1,ws=Ot.get(O).currentProgram.getUniforms();for(let yn=0;yn<Cn;yn++)ws.setValue(L,"_gl_DrawID",yn),Ae.render(vn[yn]/xe,Tt[yn])}else if(z.isInstancedMesh)Ae.renderInstances(wt,Je,z.count);else if(H.isInstancedBufferGeometry){let vn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Tt=Math.min(H.instanceCount,vn);Ae.renderInstances(wt,Je,Tt)}else Ae.render(wt,Je)};function cc(M,I,H,O){U!==null&&M.isNodeMaterial&&U.setObject(O,M),Fe===!0&&$.setState(M,H,!1),M.transparent===!0&&M.side===xn&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,qr(M,I,O),M.side=ps,M.needsUpdate=!0,qr(M,I,O),M.side=xn):qr(M,I,O)}this.compile=function(M,I,H=null){H===null&&(H=M),U!==null&&U.renderStart(M,I,H),T=Z.get(H),T.init(I),w.push(T),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),je=this.localClippingEnabled,Fe=$.init(this.clippingPlanes,je),Fe===!0&&$.setGlobalState(this.clippingPlanes,I),U!==null&&lt.render(T.state.shadowsArray,H,I);let O=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ft=z.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let ht=ft[St];cc(ht,H,I,z),O.add(ht)}else cc(ft,H,I,z),O.add(ft)}),T=w.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(M,I,H=null){let O=this.compile(M,I,H);return new Promise(z=>{function ft(){if(O.forEach(function(St){let _t=Ot.get(St).currentProgram;(_t===void 0||_t.isReady())&&O.delete(St)}),O.size===0){z(M);return}setTimeout(ft,10)}Ue.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let o1=null;function Au(M){o1&&o1(M)}function hc(){Ss.stop()}function uc(){Ss.start()}let Ss=new $2;Ss.setAnimationLoop(Au),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(M){o1=M,st.setAnimationLoop(M),M===null?Ss.stop():Ss.start()},st.addEventListener("sessionstart",hc),st.addEventListener("sessionend",uc),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,I);let H=st.enabled===!0&&st.isPresenting===!0,O=N!==null&&(et===null||H)&&N.begin(C,et);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,I,et),T=Z.get(M,w.length),T.init(I),T.state.textureUnits=Ht.getTextureUnits(),w.push(T),Se.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ne.setFromArrayCamera(I):Xt.setFromProjectionMatrix(Se,si,I.reversedDepth),je=this.localClippingEnabled,Fe=$.init(this.clippingPlanes,je),E=ut.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&l1(St,I,-1/0,C.sortObjects)}l1(M,I,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(zt,ce),ti=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ti&&R.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&$.beginShadows();let z=T.state.shadowsArray;if(lt.render(z,M,I),Fe===!0&&$.endShadows(),(O&&N.hasRenderPass())===!1){let St=E.opaque,ht=E.transmissive;if(T.setupLights(),I.isArrayCamera){let _t=I.cameras;if(ht.length>0)for(let Pt=0,Wt=_t.length;Pt<Wt;Pt++){let ee=_t[Pt];dc(St,ht,M,ee)}ti&&R.render(M);for(let Pt=0,Wt=_t.length;Pt<Wt;Pt++){let ee=_t[Pt];fc(E,M,ee,ee.viewport)}}else ht.length>0&&dc(St,ht,M,I),ti&&R.render(M),fc(E,M,I)}et!==null&&k===0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et)),O&&N.end(C),M.isScene===!0&&M.onAfterRender(C,M,I),ot.resetDefaultState(),G=-1,j=null,w.pop(),w.length>0?(T=w[w.length-1],Ht.setTextureUnits(T.state.textureUnits),Fe===!0&&$.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function l1(M,I,H,O){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let St=I.isArrayCamera?Ne:Xt;if(!M.frustumCulled||M.intersectsFrustum(St)){O&&ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Se);let ht=it.update(M),_t=M.material;_t.visible&&E.push(M,ht,_t,H,ze.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let St=I.isArrayCamera?Ne:Xt;if(!M.frustumCulled||M.intersectsFrustum(St)){let ht=it.update(M),_t=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ze.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ze.copy(ht.boundingSphere.center)),ze.applyMatrix4(M.matrixWorld).applyMatrix4(Se)),Array.isArray(_t)){let Pt=ht.groups;for(let Wt=0,ee=Pt.length;Wt<ee;Wt++){let wt=Pt[Wt],ne=_t[wt.materialIndex];ne&&ne.visible&&E.push(M,ht,ne,H,ze.z,wt,I)}}else _t.visible&&E.push(M,ht,_t,H,ze.z,null,I)}}}let ft=M.children;for(let St=0,ht=ft.length;St<ht;St++)l1(ft[St],I,H,O)}function fc(M,I,H,O){let{opaque:z,transmissive:ft,transparent:St}=M;T.setupLightsView(H),Fe===!0&&$.setGlobalState(C.clippingPlanes,H),O&&pt.viewport(tt.copy(O)),z.length>0&&Ga(z,I,H),ft.length>0&&Ga(ft,I,H),St.length>0&&Ga(St,I,H),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function dc(M,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let wt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new nn(1,1,{generateMipmaps:!0,type:wt?Un:Dn,minFilter:mi,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let ft=T.state.transmissionRenderTarget[O.id],St=O.viewport||tt;ft.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),_t=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(J),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),ti&&R.render(H);let Wt=C.toneMapping;C.toneMapping=Pi;let ee=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Fe===!0&&$.setGlobalState(C.clippingPlanes,O),Ga(M,H,O),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ne=0,Je=I.length;ne<Je;ne++){let Re=I[ne],{object:Ae,geometry:vn,material:Tt,group:Cn}=Re;if(Tt.side===xn&&Ae.layers.test(O.layers)){let xe=Tt.side;Tt.side=gn,Tt.needsUpdate=!0,pc(Ae,H,O,vn,Tt,Cn),Tt.side=xe,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}C.setRenderTarget(ht,_t,Pt),C.setClearColor(J,dt),ee!==void 0&&(O.viewport=ee),C.toneMapping=Wt}function Ga(M,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ft=M.length;z<ft;z++){let St=M[z],{object:ht,geometry:_t,group:Pt}=St,Wt=St.material;Wt.allowOverride===!0&&O!==null&&(Wt=O),ht.layers.test(H.layers)&&pc(ht,I,H,_t,Wt,Pt)}}function pc(M,I,H,O,z,ft){U!==null&&z.isNodeMaterial&&U.setObject(M,z),M.onBeforeRender(C,I,H,O,z,ft),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(C,I,H,O,M,ft),z.transparent===!0&&z.side===xn&&z.forceSinglePass===!1?(z.side=gn,z.needsUpdate=!0,C.renderBufferDirect(H,I,O,z,M,ft),z.side=ps,z.needsUpdate=!0,C.renderBufferDirect(H,I,O,z,M,ft),z.side=xn):C.renderBufferDirect(H,I,O,z,M,ft),M.onAfterRender(C,I,H,O,z,ft)}function mc(M){let I=0;for(let H of M)H.texture!==null&&I++;return I}function qr(M,I,H){I.isScene!==!0&&(I=Qe);let O=Ot.get(M),z=T.state.lights,ft=T.state.shadowsArray,St=z.state.version,ht=Q.getParameters(M,z.state,ft,I,H,T.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ht),Pt=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let Wt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=A.get(M.envMap||O.environment,Wt),O.envMapRotation=O.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Pt===void 0&&(M.addEventListener("dispose",be),Pt=new Map,O.programs=Pt,O.programVariants=new Map);let ee=Pt.get(_t);if(ee!==void 0){if(O.currentProgram===ee&&O.lightsStateVersion===St)return xc(M,ht),ee}else ht.uniforms=Q.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,H,ht),M.onBeforeCompile(ht,C),ee=Q.acquireProgram(ht,_t),Pt.set(_t,ee),O.uniforms=ht.uniforms;let wt=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(wt.clippingPlanes=$.uniform),xc(M,ht),O.needsLights=Pu(M),O.lightsStateVersion=St,O.needsLights&&(wt.ambientLightColor.value=z.state.ambient,wt.lightProbe.value=z.state.probe,wt.sunLights.value=z.state.sun,wt.sunLightShadows.value=z.state.sunShadow,wt.directionalLights.value=z.state.directional,wt.directionalLightShadows.value=z.state.directionalShadow,wt.spotLights.value=z.state.spot,wt.spotLightShadows.value=z.state.spotShadow,wt.rectAreaLights.value=z.state.rectArea,wt.ltc_1.value=z.state.rectAreaLTC1,wt.ltc_2.value=z.state.rectAreaLTC2,wt.pointLights.value=z.state.point,wt.pointLightShadows.value=z.state.pointShadow,wt.hemisphereLights.value=z.state.hemi,wt.sunShadowMatrix.value=z.state.sunShadowMatrix,wt.sunShadowCascade.value=z.state.sunShadowCascade,wt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,wt.spotLightMatrix.value=z.state.spotLightMatrix,wt.spotLightMap.value=z.state.spotLightMap,wt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=mc(T.state.lightProbeGridArray),O.currentProgram=ee,O.uniformsList=null,ee}function Eu(M,I,H,O,z){let ft=Ot.get(M),St=ft.currentProgram.id+","+O+","+z,ht=ft.programVariants.get(St);return ht===void 0?(ht=qr(M,I,H),ft.programVariants.set(St,ht)):(ft.currentProgram=ht,ft.uniformsList=null,ft.outputColorSpace=O,ft.toneMapping=z),ht}function gc(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Tr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function xc(M,I){let H=Ot.get(M);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Ru(M,I,H,O,z){I.isScene!==!0&&(I=Qe),Ht.resetTextureUnits();let ft=I.fog,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ht=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ie.workingColorSpace,_t=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Pt=A.get(O.envMap||St,_t),Wt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ee=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),wt=!!H.morphAttributes.position,ne=!!H.morphAttributes.normal,Je=!!H.morphAttributes.color,Re=Pi;O.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vn=Ae!==void 0?Ae.length:0,Tt=Ot.get(O),Cn=T.state.lights;if(Fe===!0&&(je===!0||M!==j)){let ke=M===j&&O.id===G;$.setState(O,M,ke)}let xe=!1,ws=!1;O.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Cn.state.version||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==Pt||O.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==$.numPlanes||Tt.numIntersection!==$.numIntersection)||Tt.vertexAlphas!==Wt||Tt.vertexTangents!==ee||Tt.morphTargets!==wt||Tt.morphNormals!==ne||Tt.morphColors!==Je||Tt.morphTargetsCount!==vn||Tt.numLightProbeGrids!==mc(T.state.lightProbeGridArray)?xe=!0:(Tt.outputColorSpace!==ht||Tt.toneMapping!==Re)&&(ws=!0):(xe=!0,Tt.__version=O.version);let yn=Tt.currentProgram;(xe===!0||ws===!0)&&(yn=ws===!0?Eu(O,I,z,ht,Re):qr(O,I,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,yn,Tt));let Ha=!1,is=!1,Ts=!1,fe=yn.getUniforms(),mn=Tt.uniforms;if(pt.useProgram(yn.program)&&(Ha=!0,is=!0,Ts=!0),O.id!==G&&(G=O.id,is=!0),Ha||j!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),fe.setValue(L,"projectionMatrix",M.projectionMatrix),fe.setValue(L,"viewMatrix",M.matrixWorldInverse);let on=fe.map.cameraPosition;on!==void 0&&on.setValue(L,kn.setFromMatrixPosition(M.matrixWorld)),Oe.logarithmicDepthBuffer&&fe.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&fe.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,is=!0,Ts=!0)}if(Tt.needsLights&&(Cn.state.sunShadowMap.length>0&&fe.setValue(L,"sunShadowMap",Cn.state.sunShadowMap,Ht),Cn.state.directionalShadowMap.length>0&&fe.setValue(L,"directionalShadowMap",Cn.state.directionalShadowMap,Ht),Cn.state.spotShadowMap.length>0&&fe.setValue(L,"spotShadowMap",Cn.state.spotShadowMap,Ht),Cn.state.pointShadowMap.length>0&&fe.setValue(L,"pointShadowMap",Cn.state.pointShadowMap,Ht)),z.isSkinnedMesh){fe.setOptional(L,z,"bindMatrix"),fe.setOptional(L,z,"bindMatrixInverse");let ke=z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),fe.setValue(L,"boneTexture",ke.boneTexture,Ht))}z.isBatchedMesh&&(fe.setOptional(L,z,"batchingTexture"),fe.setValue(L,"batchingTexture",z._matricesTexture,Ht),fe.setOptional(L,z,"batchingIdTexture"),fe.setValue(L,"batchingIdTexture",z._indirectTexture,Ht),fe.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&fe.setValue(L,"batchingColorTexture",z._colorsTexture,Ht));let hi=H.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&K.update(z,H,yn),(is||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,fe.setValue(L,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(mn.envMapIntensity.value=I.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=np()),is){if(fe.setValue(L,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&Cu(mn,Ts),ft&&O.fog===!0&&at.refreshFogUniforms(mn,ft),at.refreshMaterialUniforms(mn,O,mt,Ct,T.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ke=b,on=0;for(let Ui of T.state.lightProbeGridArray)Ui.texture!==null&&(ke.textures[on]=Ui.texture,ke.min[on]=Ui.boundingBox.min,ke.max[on]=Ui.boundingBox.max,ke.resolution[on]=Ui.resolution,on++);for(let Ui in ke)ke[Ui].length=on;mn.probesSH.value=ke.textures,mn.probesMin.value=ke.min,mn.probesMax.value=ke.max,mn.probesResolution.value=ke.resolution}Tr.upload(L,gc(Tt),mn,Ht)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Tr.upload(L,gc(Tt),mn,Ht),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&fe.setValue(L,"center",z.center),fe.setValue(L,"modelViewMatrix",z.modelViewMatrix),fe.setValue(L,"normalMatrix",z.normalMatrix),fe.setValue(L,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ke=O.uniformsGroups;for(let on=0,Ui=ke.length;on<Ui;on++){let vc=ke[on];Lt.update(vc,yn),Lt.bind(vc,yn)}}return yn}function Cu(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Pu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(M,I,H){let O=Ot.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ot.get(M.texture).__webglTexture=I,Ot.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let H=Ot.get(M);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,H=0){et=M,Y=I,k=H;let O=null,z=!1,ft=!1;if(M){let ht=Ot.get(M);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(M.viewport),vt.copy(M.scissor),Ut=M.scissorTest,pt.viewport(tt),pt.scissor(vt),pt.setScissorTest(Ut),G=-1;return}else if(ht.__webglFramebuffer===void 0)Ht.setupRenderTarget(M);else if(ht.__hasExternalTextures)Ht.rebindTextures(M,Ot.get(M.texture).__webglTexture,Ot.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Wt=M.depthTexture;if(ht.__boundDepthTexture!==Wt){if(Wt!==null&&Ot.has(Wt)&&(M.width!==Wt.image.width||M.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(M)}}let _t=M.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Pt=Ot.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pt[I])?O=Pt[I][H]:O=Pt[I],z=!0):M.samples>0&&Ht.useMultisampledRTT(M)===!1?O=Ot.get(M).__webglMultisampledFramebuffer:Array.isArray(Pt)?O=Pt[H]:O=Pt,tt.copy(M.viewport),vt.copy(M.scissor),Ut=M.scissorTest}else tt.copy(Nt).multiplyScalar(mt).floor(),vt.copy(jt).multiplyScalar(mt).floor(),Ut=me;if(H!==0&&(O=V),pt.bindFramebuffer(L.FRAMEBUFFER,O)&&pt.drawBuffers(M,O),pt.viewport(tt),pt.scissor(vt),pt.setScissorTest(Ut),z){let ht=Ot.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,H)}else if(ft){let ht=I;for(let _t=0;_t<M.textures.length;_t++){let Pt=Ot.get(M.textures[_t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_t,Pt.__webglTexture,H,ht)}}else if(M!==null&&H!==0){let ht=Ot.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,H)}G=-1};function _c(M){let I=Ot.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=Oe.textureFormatReadable(M.format),I.__typeReadable=Oe.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,H,O,z,ft,St,ht=0){if(!(M&&M.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t){pt.bindFramebuffer(L.FRAMEBUFFER,_t);try{let Pt=M.textures[ht],Wt=Pt.format,ee=Pt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let wt=_c(Pt);if(wt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-O&&H>=0&&H<=M.height-z&&L.readPixels(I,H,O,z,rt.convert(Wt),rt.convert(ee),ft)}finally{let Pt=et!==null?Ot.get(et).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(M,I,H,O,z,ft,St,ht=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t)if(I>=0&&I<=M.width-O&&H>=0&&H<=M.height-z){pt.bindFramebuffer(L.FRAMEBUFFER,_t);let Pt=M.textures[ht],Wt=Pt.format,ee=Pt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let wt=_c(Pt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(I,H,O,z,rt.convert(Wt),rt.convert(ee),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Je=et!==null?Ot.get(et).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Je);let Re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await b2(L,Re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ne),L.deleteSync(Re),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,H=0){let O=Math.pow(2,-H),z=Math.floor(M.image.width*O),ft=Math.floor(M.image.height*O),St=I!==null?I.x:0,ht=I!==null?I.y:0;Ht.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,St,ht,z,ft),pt.unbindTexture()},this.copyTextureToTexture=function(M,I,H=null,O=null,z=0,ft=0){let St,ht,_t,Pt,Wt,ee,wt,ne,Je,Re=M.isCompressedTexture?M.mipmaps[ft]:M.image;if(H!==null)St=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Wt=H.min.y,ee=H.isBox3?H.min.z:0;else{let fe=Math.pow(2,-z);St=Math.floor(Re.width*fe),ht=Math.floor(Re.height*fe),M.isDataArrayTexture?_t=Re.depth:M.isData3DTexture?_t=Math.floor(Re.depth*fe):_t=1,Pt=0,Wt=0,ee=0}O!==null?(wt=O.x,ne=O.y,Je=O.z):(wt=0,ne=0,Je=0);let Ae=rt.convert(I.format),vn=rt.convert(I.type),Tt;I.isData3DTexture?(Ht.setTexture3D(I,0),Tt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ht.setTexture2DArray(I,0),Tt=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(I,0),Tt=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Cn=pt.getParameter(L.UNPACK_ROW_LENGTH),xe=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),ws=pt.getParameter(L.UNPACK_SKIP_PIXELS),yn=pt.getParameter(L.UNPACK_SKIP_ROWS),Ha=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,ee);let is=M.isDataArrayTexture||M.isData3DTexture,Ts=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let fe=Ot.get(M),mn=Ot.get(I),hi=Ot.get(fe.__renderTarget),ke=Ot.get(mn.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,hi.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<_t;on++)is&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(M).__webglTexture,z,ee+on),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,ft,Je+on)),L.blitFramebuffer(Pt,Wt,Pt+St,Wt+ht,wt,ne,wt+St,ne+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ot.has(M)){let fe=Ot.get(M),mn=Ot.get(I);pt.bindFramebuffer(L.READ_FRAMEBUFFER,P),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let hi=0;hi<_t;hi++)is?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.__webglTexture,z,ee+hi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,z),Ts?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,ft,Je+hi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,ft),z!==0?L.blitFramebuffer(Pt,Wt,Pt+St,Wt+ht,wt,ne,wt+St,ne+ht,L.COLOR_BUFFER_BIT,L.NEAREST):Ts?L.copyTexSubImage3D(Tt,ft,wt,ne,Je+hi,Pt,Wt,St,ht):L.copyTexSubImage2D(Tt,ft,wt,ne,Pt,Wt,St,ht);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ts?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Tt,ft,wt,ne,Je,St,ht,_t,Ae,vn,Re.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ft,wt,ne,Je,St,ht,_t,Ae,Re.data):L.texSubImage3D(Tt,ft,wt,ne,Je,St,ht,_t,Ae,vn,Re):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ft,wt,ne,St,ht,Ae,vn,Re.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ft,wt,ne,Re.width,Re.height,Ae,Re.data):L.texSubImage2D(L.TEXTURE_2D,ft,wt,ne,St,ht,Ae,vn,Re);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Cn),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,ws),pt.pixelStorei(L.UNPACK_SKIP_ROWS,yn),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ha),ft===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Tt),pt.unbindTexture()},this.initRenderTarget=function(M){Ot.get(M).__webglFramebuffer===void 0&&Ht.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ht.setTextureCube(M,0):M.isData3DTexture?Ht.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ht.setTexture2DArray(M,0):Ht.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){Y=0,k=0,et=null,pt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Kt=n=>{let t=typeof n=="string"?parseInt(n.slice(1),16):n;return new F((t>>16)/255,(t>>8&255)/255,(t&255)/255)},Dt=n=>({value:n}),ue={uKey:Dt(new F(0,1,0)),uLit:Dt(Kt("#ffffff")),uShd:Dt(Kt("#777788")),uMono:Dt(0),uM:Dt([Kt("#0d0b0a"),Kt("#4a2a04"),Kt("#d98200"),Kt("#ffc53a")]),uLamp:Dt(new Qt(0,18,5.6,1e6)),uLampX:Dt(3.7),uWin:Dt(0),uFog:Dt(new Qt(20,160,1,0)),uFogC:Dt(Kt("#223344")),uHop:Dt(new Qt(0,0,0,0)),uBeat:Dt(0),uStep:Dt(0),uSh:Dt(null),uSM:Dt(new de),uShOn:Dt(1),uShPx:Dt(1/2048),uRim:Dt(new Qt(1,1,1,0)),uInk:Dt(Kt("#0b0a0c")),uCam:Dt(new F),uSea:Dt([Kt("#0b3a5a"),Kt("#1f86a8"),Kt("#e8fbff")]),uPxW:Dt(.002)},ip=`
uniform vec3 uKey,uLit,uShd,uFogC,uInk,uCam; uniform vec3 uM[4]; uniform vec3 uSea[3]; uniform vec4 uLamp,uFog,uHop,uRim; uniform float uMono,uLampX,uWin,uBeat,uStep,uShOn,uShPx;
uniform highp sampler2D uSh; uniform mat4 uSM;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
`,U0=`
precision highp float; precision highp int;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
in vec3 vP; in vec3 vN; in vec3 vR; in vec4 vC; flat in vec4 vA; in float vZ;
uniform mat4 uVN;
${ip}
#ifdef FIG
uniform vec3 uPal[16]; uniform vec4 uKeep; uniform sampler2D uFace; uniform float uTape; uniform vec3 uHi; uniform float uFlat; uniform float uFaceA; uniform vec4 uFigL;
#endif
float shade(vec3 p,vec3 n){
  if(uShOn<.5) return 1.;
  vec4 q=uSM*vec4(p+n*.02,1.); vec3 c=q.xyz*.5+.5;
  if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.;
  float s=0.; for(int i=0;i<4;i++){vec2 o=(vec2(float(i&1),float(i>>1))-.5)*uShPx*1.1; vec2 uv=c.xy+o; vec2 g=uv/uShPx-.5; vec2 f=fract(g); vec2 b=(floor(g)+.5)*uShPx;
   float z=c.z-.0011; vec4 h=vec4(texture(uSh,b).r,texture(uSh,b+vec2(uShPx,0)).r,texture(uSh,b+vec2(0,uShPx)).r,texture(uSh,b+uShPx).r); h=step(vec4(z),h); s+=mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
  return smoothstep(.42,.58,s*.25);
}
float light(vec3 p,vec3 n){
  float s=shade(p,n);
  if(uLamp.x<.5){float d=dot(n,uKey); return smoothstep(.0,.035,d)*s;}
  float k0=floor(p.z/uLamp.y+.5), a=0.;
  for(float i=-1.;i<2.;i++){float k=k0+i; float z=k*uLamp.y; float on=step(z,uLamp.w); float sx=mod(k,2.)<.5?1.:-1.; vec3 L=vec3(sx*uLampX,uLamp.z,z)-p; float d=length(L); L/=d; float w=max(0.,dot(n,L)+.12); a+=on*w*pow(max(L.y,.0),.45)*92./(10.+d*d);}
  float l=smoothstep(.27,.3,a)*.5+smoothstep(.78,.82,a)*.5; return l*mix(.0,1.,s);
}
vec3 tone(vec3 b,float l,float keep,vec3 p){
  vec3 day=b*mix(uShd,uLit,l);
  float v=dot(b,vec3(.3,.55,.15)); float s=v*(.17+.83*l);
  vec3 m=s>.6?uM[3]:s>.27?uM[2]:s>.085?uM[1]:uM[0];
  vec3 k=b*mix(vec3(.5,.42,.5),vec3(1.),l);
  return mix(day,mix(m,k,keep),uMono);
}
void main(){
  vec3 n=normalize(vN); vec3 V=normalize(uCam-vP); float px=vZ*fwidth(0.)+0.;
#ifdef HULL
  o0=vec4(uInk,0.); o1=vec4(0.,0.,vA.y,vZ); return;
#else
  if(!gl_FrontFacing) n=-n;
  vec3 b=vC.rgb; float keep=vC.a; float l; float id=vA.y; float line=1.; float w=fwidth(vR.y)+fwidth(vR.x)+fwidth(vR.z);
#ifdef FIG
  int slot=int(vA.x+.5); b=uPal[slot]; keep=slot==3?uKeep.x:slot==5?uKeep.y:slot==8?uKeep.z:uKeep.w;
  if(uFigL.w>.5) l=smoothstep(.0,.035,dot(n,uFigL.xyz)+(slot==1?.32:0.)); else { l=light(vP,n); if(uLamp.x>.5){ l=slot==3||slot==5?step(.4,l)*.75+.1:max(l,step(.1,dot(n,V))*.5); } }
  if(slot==1){ vec2 uv=(vR.xy-vec2(-.112,1.327))/vec2(.224,.224); if(vR.z>.0&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 f=texture(uFace,vec2(uv.x,uv.y)); float g=smoothstep(.0,.03,vR.z); f*=g*uFaceA; b=mix(b,f.rgb/max(f.a,1e-3),f.a); keep=max(keep,f.a*.0);} }
  if(slot==2){ float r=hash(vec2(id,3.)); float s=dot(n,normalize(uKey*.6+V+vec3(0,.7,0))); float st=step(.955-.03*r+.02*sin(vR.y*300.+vR.x*200.),s); b=mix(b,uHi,st); }
  if(slot==3&&uTape>.5){ float ax=abs(vR.x); vec3 D=vec3(.6,-.8,0.); float g=dot(vec3(ax,vR.y,vR.z)-vec3(.13,1.215,-.012),D); bool arm=ax>.165&&g>.07; float band=arm?max(step(abs(g-.15),.017),step(abs(g-.325),.017)):step(abs(vR.y-1.03),.019);
    if(uTape<1.5){ if(arm){ float q=dot(vec3(ax,vR.y,vR.z)-vec3(.13,1.215,-.012),vec3(-.8,-.6,0.)); } if(band>.5){b=uPal[5];keep=uKeep.y;id+=50.;} else if(!arm&&vR.y>1.049&&vR.y<1.068){b=uPal[4];keep=uKeep.x;} } }
  if(slot==9){ if(vR.y<.008) b=uPal[8]; else if(abs(vR.y-.026)<.0025) b*=.6; }
  if(slot==0&&vR.y>.448&&vR.y<.492&&vR.x>0.&&vR.z>.0&&uTape==1.){ vec2 q=vec2(vR.x-.083,vR.y-.47); if(abs(q.x)<.034&&abs(q.y)<.0125){b=uPal[15]; if(abs(q.x)<.011) b=uPal[15]*.86; id+=70.;} }
#else
  int m=int(vA.x+.5); vec2 q=abs(vN.x)>.7?vR.zy:abs(vN.z)>.7?vR.xy:vR.xz; float near=1.-smoothstep(14.,46.,vZ); float glow=0.;
  if(m==1){ vec2 c=q/vec2(.225,.075); float r=floor(c.y); c.x+=mod(r,2.)*.5; vec2 f=fract(c); float on=step(.56,noise(floor(c)*.17+vA.z*9.)); float e=min(step(.06,f.x)*step(.13,f.y)+.0,1.); float t=hash(floor(c)+vA.y); b*=mix(1.,t>.8?.88:t<.12?1.12:1.,near*on); b*=mix(1.,.74,(1.-e)*on*near); }
  else if(m==2){ float t=noise(q*.7)+.5*noise(q*2.3); b*=t>1.02?1.08:1.; float cr=abs(noise(q*.35+7.)-.5); b*=mix(1.,.72,step(cr,.0025+.0)*near); }
  else if(m==3){ vec2 c=q/vec2(.9,.6); float r=floor(c.x); c.y+=mod(r,2.)*.5; vec2 f=fract(c); float e=step(.022,f.x)*step(.03,f.y); float t=hash(floor(c)); b*=t>.78?.93:t<.15?1.05:1.; b*=mix(1.,.72,(1.-e)*near); }
  else if(m==5){ vec2 c=vec2(vR.z,length(vR.xy-vec2(0.,0.)))/vec2(.32,.24); c.x+=mod(floor(c.y),2.)*.5; vec2 f=fract(c); float t=hash(floor(c)+vA.y); float e=step(.05,f.x)*step(.09,f.y); b*=t>.82?.9:t<.12?1.1:1.; b*=mix(1.,.74,(1.-e)*near); }
  else if(m==6){ float r=vA.z; float on=step(r,uWin); float d=fract((q.x+q.y)*.55+r*3.); vec3 gl=b*(d<.22||(d>.3&&d<.36)?1.7:1.); b=mix(gl,vec3(1.,.86,.45),on); glow=on; }
  else if(m==7){ float f=fract(q.x/.16); float t=hash(vec2(floor(q.x/.16),vA.y)); b*=t>.75?.9:t<.2?1.08:1.; b*=mix(1.,.6,(1.-step(.07,f))*near); }
  else if(m==8){ vec2 c=vP.xz; float t=uBeat*.12; float a=noise(c*vec2(.09,.35)+vec2(t,t*.6))+.5*noise(c*vec2(.3,1.1)-vec2(t*1.3,0.)); float sh=noise(vec2(c.y*.12,3.)); b=a>1.02?uSea[2]:a>.72?uSea[1]:uSea[0]; float sp=noise(c*vec2(.7,3.2)+t*2.); vec3 R=reflect(-V,vec3(0,1,0)); float g=max(0.,dot(normalize(R.xz),normalize(uKey.xz+1e-5))); if(g>.985-.05*sp&&sp>.45) b=mix(b,uSea[2],1.); o0=vec4(mix(b,uFogC,smoothstep(uFog.x*2.,uFog.y*2.4,vZ)*uFog.z),0.); o1=vec4(0.,1.,id,vZ); return; }
  else if(m==9){ float t=noise(q*vec2(.6,2.2)+2.*noise(q*.5)); b*=t>.68?.94:t<.3?1.04:1.; }
  else if(m==10){ float f=fract(q.x/.3); b=f<.5?b:mix(b,vec3(1.,.98,.92),.92); }
  else if(m==11){ float t=noise(q*3.); b*=t>.6?.86:1.; }
  else if(m==12){ float k=floor(vR.z/uLamp.y+.5); float on=uLamp.x*step(k*uLamp.y,uLamp.w); b=mix(b,vec3(1.,.93,.62),on); glow=on; }
  else if(m==14){ glow=1.; }
  else if(m==17){ vec3 r=normalize(vR); if(r.z>0.){ vec2 e=vec2((abs(r.x)-.27)/.085,(r.y-.3)/.2); float R=length(r.xy-vec2(0.,.12)); float a=atan(r.x,-(r.y-.12)); if(dot(e,e)<1.||(abs(R-.56)<.045&&abs(a)<1.05)||(length(vec2(abs(r.x)-.5,r.y+.17))<.085)) b=vec3(.05,.04,.06); } }
  else if(m==15){ float g=step(.5,fract((q.x+q.y)*1.2)); b=mix(b,vec3(.07),g); }
  else if(m==16){ vec2 c=floor(q/.5); b=mod(c.x+c.y,2.)<.5?b:b*.82; }
  l=m==17?step(.12,dot(n,normalize(V+vec3(.25,.8,0.)))):light(vP,n);
#ifdef TYPE
  l=max(l,vA.z>.5?.0:1.);
#endif
  if(glow>.5){ o0=vec4(b,1.); o1=vec4(normalize(mat3(uVN)*n).xy,id,vZ); return; }
#endif
  vec3 c=tone(b,l,keep,vP);
#ifdef FIG
  if(uMono<.5) c=b*mix(mix(uShd,vec3(.66,.6,.74),.45),mix(uLit,vec3(1.),.5),l);
#endif
#ifndef FIG
  if(int(vA.x+.5)==17) c=b*mix(vec3(1.,.62,.2),vec3(1.),l);
#endif
#ifdef TYPE
  if(vA.z<=.5&&keep>.5) c=mix(c,b,mix(.88,1.,uMono));
#endif
#ifdef FIG
  float r=1.-max(0.,dot(n,V)); if(slot!=1) c=mix(c,uRim.rgb,uRim.a*step(slot==3?.8:.66,r)*step(.0,dot(n,normalize(vec3(-uKey.x,.35,-uKey.z)))+.25)); c=mix(c,vec3(.09,.075,.1),step(.5,uFlat));
#endif
  float f=smoothstep(uFog.x,uFog.y,vZ)*uFog.z; f=mix(f,floor(f*5.+.5)/5.,.75); c=mix(c,uFogC,f);
  o0=vec4(c,line); vec3 vn=normalize(mat3(uVN)*n);
#ifdef FIG
  if(uFlat>.5) vn=vec3(0.,0.,1.); if(uFlat>.9){ id=99.; line=.5; o0.a=.5; }
#endif
 o1=vec4(vn.xy,id,vZ);
#endif
}`,O0=`
precision highp float;
in vec4 aMat; in vec4 aCol; in vec3 aPiv;
#ifdef TYPE
in vec2 aOn; uniform float uNow; uniform vec4 uRise;
#endif
out vec3 vP,vN,vR; out vec4 vC; flat out vec4 vA; out float vZ;
uniform vec4 uHop; uniform float uBeat;
uniform mat4 uVPx;
vec3 bend(vec3 p){
  float r=aMat.z/255.; float odd=step(.5,fract(r*7.3+.01)); float h=mix(uHop.x,uHop.y,odd); vec3 d=p-aPiv; if(aPiv.y>-50.){
    d.y*=1.+h*.16; d.xz*=1.-h*.05; d.y+=max(0.,h)*.35*(.6+r); float s=uHop.z*(r-.5)*2.; d.x+=s*d.y*.12;
    float f=uHop.w; if(f>0.){ float k=max(0.,f*(1.4)-r*.9); float a=k*(r-.5)*5.; float c=cos(a),q=sin(a); d.yz=mat2(c,q,-q,c)*d.yz; float b2=k*(fract(r*13.)-.5)*3.; c=cos(b2);q=sin(b2); d.xz=mat2(c,q,-q,c)*d.xz; d.y+=k*k*30.; d.x+=sign(aPiv.x)*k*8.; }
    p=aPiv+d; }
  return p; }
void main(){
  vec3 p=position; vC=aCol; vA=vec4(aMat.x,aMat.y,aMat.z/255.,aMat.w); vR=p; vN=normal;
#ifdef TYPE
  float t=uNow-aOn.x; float q=clamp(t/uRise.y,0.,1.); float j=q-1.; float e=1.+j*j*(2.2*j+1.2); e=t<0.?0.:e; vec3 d=p-aPiv; vA.z=aMat.z;
  if(uRise.x<.5){ d.y*=e; d.xz*=min(1.,q*3.+step(1.,q)); } else if(uRise.x<1.5){ d*=e; } else if(uRise.x<2.5){ float a=(1.-e)*1.6; float c=cos(a),s=sin(a); d.yz=mat2(c,s,-s,c)*d.yz; d*=step(0.,t); } else { d.y+=(1.-q)*(1.-q)*uRise.z; d*=step(0.,t); }
  float g=uNow-aOn.y; if(uRise.w>0.&&g>0.){ d.y-=g*g*uRise.w; d.x+=(fract(aOn.x*.37)-.5)*g*.2; }
  p=aPiv+d;
#else
  p=bend(p);
#endif
  vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vec4 mv=viewMatrix*w; vZ=-mv.z; gl_Position=projectionMatrix*mv;
}`,Sl=`
precision highp float;
in vec4 aP; in vec4 aN; in vec4 aB; in vec4 aW; uniform mat4 uB[27]; uniform float uPxW; uniform float uHull;
out vec3 vP,vN,vR; out vec4 vC; flat out vec4 vA; out float vZ;
void main(){
  vec3 r=aP.xyz/16000.; int slot=int(aP.w+.5); vec3 n=normalize(aN.xyz); vR=r; vC=vec4(1.); vA=vec4(aP.w,aN.w+100.,0.,0.);
  if(slot==1&&r.z>-.02){ vec3 q=(r-vec3(0.,1.45,-.02))/vec3(.108,.14,.12); n=normalize(mix(n,normalize(q),.88)); }
  ivec4 b=ivec4(aB+.5); vec4 w=aW/255.; mat4 M=uB[b.x]*w.x+uB[b.y]*w.y+uB[b.z]*w.z+uB[b.w]*w.w;
  vec4 p=M*vec4(r,1.); vec3 N=normalize(mat3(M)*n);
#ifdef HULL
  vec4 m=viewMatrix*p; float d=-m.z; float k=slot==1?.6:slot==10?.35:1.; p.xyz+=N*clamp(d*uPxW,.0012,.02)*k*uHull;
#endif
  vP=p.xyz; vN=N; vec4 mv=viewMatrix*p; vZ=-mv.z; gl_Position=projectionMatrix*mv;
#ifdef HULL
  vec4 h=mv; h.z-=clamp(d*uPxW,.0012,.02)*1.6; vec4 c2=projectionMatrix*h; gl_Position.z=c2.z/c2.w*gl_Position.w;
#endif
}`,wl="precision highp float; out vec4 o; void main(){ o=vec4(gl_FragCoord.z,0.,0.,1.); }",Ws=(n,t,e,i,s={})=>new Ln({glslVersion:gs,vertexShader:n,fragmentShader:t,uniforms:{...ue,uVN:lh,...e},defines:i,...s}),lh=Dt(new de),ch=Ws(O0,U0,{},{},{side:xn}),hh=Ws(O0,wl,{},{},{side:xn});function uh(n){return[Ws(O0,U0,n,{TYPE:1},{side:xn}),Ws(O0,wl,n,{TYPE:1},{side:xn})]}function fh(n){return{main:Ws(Sl,U0,n,{FIG:1},{side:xn}),hull:Ws(Sl,U0,n,{FIG:1,HULL:1},{side:gn}),depth:Ws(Sl,wl,n,{FIG:1},{side:xn})}}var wn={uA:Dt(Kt("#0b1026")),uB:Dt(Kt("#16305a")),uC:Dt(Kt("#2f6f8f")),uSun:Dt(new Qt(0,.1,1,0)),uSunC:Dt(Kt("#fff2c0")),uCl:Dt(Kt("#ffffff")),uCd:Dt(Kt("#88aacc")),uCov:Dt(0),uStar:Dt(0),uRay:Dt(new Qt(0,0,0,0)),uR1:Dt(Kt("#ffdc00")),uR2:Dt(Kt("#ff3d7f")),uInv:Dt(new de),uSkyT:Dt(0),uHoriz:Dt(0)},oh=new Ln({glslVersion:gs,depthTest:!1,depthWrite:!1,uniforms:{...wn,uCam:ue.uCam},vertexShader:"out vec2 q; void main(){ q=position.xy; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`precision highp float; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec2 q;
uniform vec3 uA,uB,uC,uSunC,uCl,uCd,uCam,uR1,uR2; uniform vec4 uSun,uRay; uniform float uCov,uStar,uSkyT,uHoriz; uniform mat4 uInv;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
float puff(vec2 p){ float d=0.; for(int k=0;k<2;k++){ vec2 g=floor(p),f=fract(p); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(i),float(j)); vec2 c=g+o; float h=hash(c+float(k)*17.); vec2 r=o+vec2(hash(c+3.),hash(c+9.))-f; float R=.35+.5*h; d=max(d,1.-dot(r,r)/(R*R)); } p=p*1.9+4.; } return d; }
void main(){
  vec4 a=uInv*vec4(q,-1.,1.),b=uInv*vec4(q,1.,1.); vec3 d=normalize(b.xyz/b.w-a.xyz/a.w); float y=d.y-uHoriz;
  float g=clamp(y*1.7,0.,1.); float az=atan(d.x,d.z); float e=pow(g,.62); float st=9.; float eb=(floor(e*st+.5+.12*sin(az*5.+uSkyT*.05)))/st; e=mix(e,eb,.55);
  vec3 c=e<.45?mix(uC,uB,e/.45):mix(uB,uA,(e-.45)/.55);
  if(uStar>0.){ vec2 s=vec2(az*34.,d.y*60.); vec2 i=floor(s); vec2 f=fract(s)-.5; float h=hash(i); vec2 o=vec2(hash(i+5.),hash(i+11.))-.5; f-=o*.6; float r=.05+.09*fract(h*31.); float w=step(abs(f.x)+abs(f.y),r); if(h>.86&&y>.02) c=mix(c,vec3(1.,.96,.85),w*uStar); }
  if(uRay.x>0.){ vec3 s=normalize(uSun.xyz); vec3 r=normalize(cross(vec3(0,1,0),s)); vec3 up=cross(s,r); vec2 v=vec2(dot(d,r),dot(d,up))/max(.001,dot(d,s)+1.2); float an=atan(v.y,v.x)+uRay.y; float k=step(.5,fract(an/6.2831853*uRay.z)); vec3 rc=mix(uR1,uR2,k); c=mix(c,rc,uRay.x); }
  float sd=acos(clamp(dot(d,normalize(uSun.xyz)),-1.,1.)); if(uSun.w>0.){ c=mix(c,mix(c,uSunC,.35),step(sd,uSun.w*2.6)); c=mix(c,mix(c,uSunC,.5),step(sd,uSun.w*1.7)); c=mix(c,uSunC,step(sd,uSun.w)); }
  if(uCov>0.&&y>-.02){ float h=max(y,.0)+.09; vec2 p=d.xz/(max(y,0.)+.2)*1.15+vec2(uSkyT*.02,3.); vec2 w=vec2(fbm(p*1.3),fbm(p*1.3+9.)); float m=fbm(p*.55+3.); float th=1.-uCov; float k=puff(p*1.05+w*.35)*.75+m*.6; float m2=puff((p+vec2(.06,.16))*1.05+w*.35)*.75+m*.6; if(k>th+.42) c=(m2>th+.52)?uCl:uCd; }
  o0=vec4(c,1.); o1=vec4(0.,0.,0.,2000.);
}`}),dh="out vec2 vq; void main(){ vq=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Gs={tC:Dt(null),tG:Dt(null),uRes:Dt(new se),uW:Dt(1.4),uInk:ue.uInk,uFar:Dt(new se(45,150)),uFogC:ue.uFogC,uEdge:Dt(1)},sp=new Ln({glslVersion:gs,depthTest:!1,depthWrite:!1,uniforms:Gs,vertexShader:dh,fragmentShader:`precision highp float; in vec2 vq; out vec4 o; uniform sampler2D tC,tG; uniform vec2 uRes,uFar; uniform float uW,uEdge; uniform vec3 uInk,uFogC;
void main(){ vec4 c=texture(tC,vq); vec4 g=texture(tG,vq); float e=0.; float zm=g.w; vec2 p=uW/uRes; bool fl=abs(c.a-.5)<.1;
  for(int i=0;i<8;i++){ float a=float(i)*.7853982; vec2 d=vec2(cos(a),sin(a)); vec4 h=texture(tG,vq+d*p); if(abs(texture(tC,vq+d*p).a-.5)<.1) fl=true; float z=min(g.w,h.w); float dz=abs(g.w-h.w)/z; float n=dot(g.xy-h.xy,g.xy-h.xy);
    float t=step(.5,abs(g.z-h.z))*.95+step(.075,dz)+step(.34,n); e=max(e,min(1.,t)*(i<4||true?1.:.7)); zm=min(zm,h.w); }
  float f=1.-smoothstep(uFar.x,uFar.y,zm); if(fl) e=0.; vec3 ink=mix(uFogC*.72,uInk,f); o=vec4(mix(c.rgb,ink,e*uEdge*(.35+.65*f)),1.); }`}),Hs={tA:Dt(null),tB:Dt(null),uRes:Dt(new se),uMode:Dt(new Qt),uFade:Dt(new Qt(0,0,0,0)),uLines:Dt(new Qt(0,0,0,0)),uLineC:Dt(Kt("#ffffff")),uInvert:Dt(0),uTick:Dt(0),uInvA:Dt(Kt("#ffdc00")),uInvB:Dt(Kt("#0b0a0c")),uAsp:Dt(1.78),uDiv:Dt(Kt("#ffdc00"))},rp=new Ln({glslVersion:gs,depthTest:!1,depthWrite:!1,uniforms:Hs,vertexShader:dh,fragmentShader:`precision highp float; in vec2 vq; out vec4 o; uniform sampler2D tA,tB; uniform vec2 uRes; uniform vec4 uMode,uFade,uLines; uniform vec3 uLineC,uInvA,uInvB,uDiv; uniform float uInvert,uTick,uAsp;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 fx(sampler2D t,vec2 u){ vec2 p=1./uRes; vec3 m=texture(t,u).rgb; float M=lum(m),n=lum(texture(t,u+vec2(-1,-1)*p).rgb),e=lum(texture(t,u+vec2(1,-1)*p).rgb),s=lum(texture(t,u+vec2(-1,1)*p).rgb),w=lum(texture(t,u+vec2(1,1)*p).rgb);
 float mn=min(M,min(min(n,e),min(s,w))),mx=max(M,max(max(n,e),max(s,w))); if(mx-mn<max(.04,mx*.1)) return m; vec2 d=vec2(-((n+e)-(s+w)),(n+s)-(e+w)); float r=max((n+e+s+w)*.03125,.0078); float i=1./(min(abs(d.x),abs(d.y))+r); d=clamp(d*i,-8.,8.)*p;
 vec3 a=.5*(texture(t,u+d*(1./3.-.5)).rgb+texture(t,u+d*(2./3.-.5)).rgb); vec3 b=a*.5+.25*(texture(t,u-d*.5).rgb+texture(t,u+d*.5).rgb); float l=lum(b); return (l<mn||l>mx)?a:b; }
void main(){ vec3 c; vec2 q=(vq-.5)*vec2(uAsp,1.);
  if(uMode.x<.5) c=fx(tA,vq); else { float d; if(uMode.x<1.5) d=q.x+q.y*uMode.z-uMode.y; else if(uMode.x<2.5) d=q.y+q.x*uMode.z-uMode.y; else d=length(q-uMode.zw)-uMode.y; c=d<0.?fx(tA,vq):fx(tB,vq); float w=uMode.x>2.5?.012:.007; if(abs(d)<w) c=uDiv; if(abs(abs(d)-w)<.0022) c=vec3(.04); }
  if(uLines.x>0.){ if(uLines.w<.5){ vec2 r=q-vec2(uLines.y,uLines.z); float a=atan(r.y,r.x); float n=110.; float k=floor(a/6.2831853*n+.5); float h=hash(vec2(k,floor(uTick))); float h2=hash(vec2(k+9.,floor(uTick))); float da=abs(a/6.2831853*n-k); float R=length(r); float st=mix(.95,.42,uLines.x)+h2*.55; float w=clamp((R-st)*.55,0.,.42)*step(.52,h); c=mix(c,uLineC,step(da,w)*step(.001,w)); }
   else { float y=q.y+uLines.y*q.x; float k=floor(y*70.); float h=hash(vec2(k,floor(uTick*1.))); float x=fract(q.x*.35+h*7.+uTick*(.37+h)); float f=abs(fract(y*70.)-.5); float w=step(1.-.33*uLines.x,h)*step(x,.35+.4*h); c=mix(c,uLineC,w*step(f,.12+.3*sin(min(1.,x/(.35+.4*h))*3.14)*.8)); } }
  if(uInvert>.5){ float l=lum(c); c=l>.42?uInvB:uInvA; }
  c=mix(c,uFade.rgb,uFade.a); o=vec4(c,1.); }`}),B0=class{constructor(t){let e=this.r=new D0({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.autoClear=!1,e.outputColorSpace=Ps,e.info.autoReset=!1,this.quad=new Ye(new Ns(2,2),oh),this.quad.frustumCulled=!1,this.qs=new Is,this.qs.add(this.quad),this.qc=new Fs,this.sh=new nn(2048,2048,{type:qn,format:fa,minFilter:De,magFilter:De}),e.extensions.has("EXT_color_buffer_float")||(this.sh=new nn(2048,2048,{type:Un,minFilter:De,magFilter:De})),ue.uSh.value=this.sh.texture,this.sc=new vr(-1,1,1,-1,.1,200),this.views=[]}size(t,e,i){if(!i&&this.w===t&&this.h===e)return;this.w=i?0:t,this.h=e,i||(this.r.setPixelRatio(1),this.r.setSize(t,e,!1));for(let r of[this.g,this.a,this.b])r&&r.dispose();this.g=new nn(t,e,{count:2,minFilter:De,magFilter:De,type:Un}),this.g.textures[0].type=Dn,this.g.textures[0].minFilter=this.g.textures[0].magFilter=en;let s={depthBuffer:!1,minFilter:en,magFilter:en};this.a=new nn(t,e,s),this.b=new nn(t,e,s),Gs.uRes.value.set(t,e),Hs.uRes.value.set(t,e),Hs.uAsp.value=t/e}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e,i,s){let r=this.sc,a=s.clone().normalize();r.left=-i,r.right=i,r.top=i,r.bottom=-i,r.near=1,r.far=120,r.up.set(0,1,0),Math.abs(a.y)>.98&&r.up.set(0,0,1),r.position.copy(e).addScaledVector(a,60),r.lookAt(e),r.updateProjectionMatrix(),r.updateMatrixWorld(),ue.uSM.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let o=[];t.traverseVisible(c=>{if(!c.isMesh)return;let l=c.userData;l.depth?(o.push([c,c.material]),c.material=l.depth):(o.push([c,c.material]),c.visible=!1)}),ue.uShOn.value=0,this.r.setRenderTarget(this.sh),this.r.setClearColor(16777215,1),this.r.clear(),this.r.render(t,r);for(let[c,l]of o)c.material=l,c.visible=!0;ue.uShOn.value=1}view(t,e,i,s){e.updateMatrixWorld(),ue.uCam.value.setFromMatrixPosition(e.matrixWorld),lh.value.copy(e.matrixWorldInverse),wn.uInv.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),ue.uPxW.value=Math.tan(e.fov*Math.PI/360)*2/this.h*Math.max(1.6,this.h/1080*3.1)*(s.weight||1),s.shadow!==0?this.shadow(t,s.focus,s.span||14,ue.uKey.value):ue.uShOn.value=0,this.r.setRenderTarget(this.g),this.r.setClearColor(0,1),this.r.clear(),this.pass(oh,this.g),this.r.render(t,e),Gs.tC.value=this.g.textures[0],Gs.tG.value=this.g.textures[1],Gs.uW.value=Math.max(.75,this.h/1080*1.35)*(s.line||1),this.pass(sp,i)}final(){Hs.tA.value=this.a.texture,Hs.tB.value=this.b.texture,this.pass(rp,null)}};var wa={bones:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","x0","x1","x2","x3","x4","x5","laceL","laceR"],HS:1.12,figs:{mina:{n:28163,t:167808,at:{P:0,N:225304,A:337956,W:450608,I:563260},joints:{hips:[0,.86,0],spine:[0,.95,.004],chest:[0,1.08,0],neck:[0,1.265,-.014],head:[0,1.325,-.004],armL:[.13,1.215,-.012],foreL:[.2692,1.0294,-.012],handL:[.3982,.8574,-.012],thighL:[.078,.835,0],shinL:[.082,.455,.004],footL:[.086,.082,-.018],toeL:[.092,.03,.095],laceL:[.088,.105,.07],armR:[-.13,1.215,-.012],foreR:[-.2692,1.0294,-.012],handR:[-.3982,.8574,-.012],thighR:[-.078,.835,0],shinR:[-.082,.455,.004],footR:[-.086,.082,-.018],toeR:[-.092,.03,.095],laceR:[-.088,.105,.07],x0:[0,1.42,-.11],x1:[.115,1.43,0],x2:[-.115,1.43,0],x3:[0,1.27,0],x4:[0,.9,0],x5:[0,1.1,0]}},jo:{n:43437,t:259341,at:{P:898876,N:1246372,A:1420120,W:1593868,I:1767616},joints:{hips:[0,.86,0],spine:[0,.95,.004],chest:[0,1.08,0],neck:[0,1.265,-.014],head:[0,1.325,-.004],armL:[.13,1.215,-.012],foreL:[.2692,1.0294,-.012],handL:[.3982,.8574,-.012],thighL:[.078,.835,0],shinL:[.082,.455,.004],footL:[.086,.082,-.018],toeL:[.092,.03,.095],laceL:[.088,.105,.07],armR:[-.13,1.215,-.012],foreR:[-.2692,1.0294,-.012],handR:[-.3982,.8574,-.012],thighR:[-.078,.835,0],shinR:[-.082,.455,.004],footR:[-.086,.082,-.018],toeR:[-.092,.03,.095],laceR:[-.088,.105,.07],x0:[0,1.535,-.125],x1:[0,1.45,-.2],x2:[0,1.31,-.225],x3:[.08,.9,-.04],x4:[-.08,.9,-.04],x5:[0,1.1,-.1]}}}};var Ta=1024,op={mina:{iris:"#ffb400",dark:"#7a2b00",lite:"#fff08a",ink:"#1a0f16",brow:"#1c1620"},jo:{iris:"#38b487",dark:"#0d4a44",lite:"#c8ffd8",ink:"#2a130c",brow:"#6b2a14"}},ph={open:1,smile:0,gx:0,gy:0,by:0,ba:0,m:"flat",mo:0,mw:1,blush:.25,tear:0,sweat:0,small:0},z0=class{constructor(t){this.L=op[t],this.c=document.createElement("canvas"),this.c.width=this.c.height=Ta,this.g=this.c.getContext("2d"),this.tex=new aa(this.c),this.tex.colorSpace=_i,this.tex.premultiplyAlpha=!0,this.tex.generateMipmaps=!0,this.tex.minFilter=mi,this.tex.anisotropy=4,this.key="",this.set(ph)}set(t){t={...ph,...t};let e=(s,r)=>Math.round(s*r)/r;t.open=e(t.open,8),t.gx=e(t.gx,8),t.gy=e(t.gy,8),t.by=e(t.by,6),t.ba=e(t.ba,8),t.mo=e(t.mo,5),t.blush=e(t.blush,4),t.tear=e(t.tear,12),t.sweat=e(t.sweat,12),t.small=e(t.small,6);let i=JSON.stringify(t);i!==this.key&&(this.key=i,this.draw(t),this.tex.needsUpdate=!0)}draw(t){let e=this.g,i=this.L;if(e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,Ta,Ta),e.lineCap="round",e.lineJoin="round",e.scale(Ta/512,Ta/512),t.blush>0)for(let s of[-1,1]){e.globalAlpha=1,e.strokeStyle="#f0605f",e.lineWidth=4.6;for(let r=0;r<3;r++)e.globalAlpha=Math.min(1,t.blush*1.4),e.beginPath(),e.moveTo(256+s*(118+r*13)+5,330),e.lineTo(256+s*(118+r*13)-5,346),e.stroke();e.globalAlpha=1}for(let s of[-1,1])this.eye(256+s*92,262,s,t);e.strokeStyle=i.ink,e.lineWidth=4,e.beginPath(),e.moveTo(258,326),e.lineTo(263,336),e.lineTo(255,338),e.stroke(),this.mouth(256,396,t);for(let s of[-1,1])e.save(),e.translate(256+s*92,176-t.by*16),e.rotate(s*(.1-t.ba*.42)),e.fillStyle=i.brow,e.beginPath(),e.moveTo(-s*40,6),e.quadraticCurveTo(0,-13,s*46,3),e.quadraticCurveTo(0,-1,-s*40,13),e.closePath(),e.fill(),e.restore();if(t.sweat>0)for(let[s,r,a]of[[404,236,1],[116,300,.8],[392,372,.7]]){let o=(t.sweat+a*.37)%1;e.fillStyle="#dff6ff",e.strokeStyle=i.ink,e.lineWidth=3;let c=r+o*46;e.beginPath(),e.moveTo(s,c-15*a),e.quadraticCurveTo(s+10*a,c+4,s,c+9*a),e.quadraticCurveTo(s-10*a,c+4,s,c-15*a),e.fill(),e.stroke()}}eye(t,e,i,s){let r=this.g,a=this.L,o=47,c=51*Math.min(1.12,s.open);if(r.save(),r.translate(t,e+3),r.scale(1.14,1.16),s.open<.2||s.smile>.6){let m=s.smile>.6;r.strokeStyle=a.ink,r.lineWidth=11,r.beginPath(),m?(r.moveTo(-o,16),r.quadraticCurveTo(0,-38,o,14)):(r.moveTo(-o,6),r.quadraticCurveTo(0,32,o,6)),r.stroke(),r.lineWidth=6,r.beginPath(),r.moveTo(i*o,m?14:6),r.lineTo(i*(o+13),m?8:3),r.stroke(),r.restore(),s.tear>0&&this.tear(t,e+14,i,s.tear);return}let l=-c*.86+6,h=c*.8,f=()=>{r.beginPath(),r.moveTo(-i*o,c*.12),r.bezierCurveTo(-i*o*.8,l,i*o*.35,l-8,i*o*.98,-c*.22),r.bezierCurveTo(i*o*1.02,h*.6,i*o*.5,h,0,h),r.bezierCurveTo(-i*o*.6,h,-i*o*.92,h*.6,-i*o,c*.12),r.closePath()};f(),r.fillStyle="#fffdf6",r.fill(),r.save(),f(),r.clip();let u=s.gx*15-i*3,d=s.gy*13+1,p=30*(1-s.small*.35),_=43*(1-s.small*.35);r.fillStyle="#c9c4d6",r.beginPath(),r.ellipse(0,l-2,o*1.3,c*.5,0,0,7),r.fill(),r.fillStyle=a.ink,r.beginPath(),r.ellipse(u,d,p+3,_+3,0,0,7),r.fill(),r.save(),r.beginPath(),r.ellipse(u,d,p-1.5,_-1.5,0,0,7),r.clip(),r.fillStyle=a.iris,r.fillRect(u-50,d-60,100,120),r.fillStyle=a.dark,r.beginPath(),r.ellipse(u,d-_*.62,p*1.35,_*.82,0,0,7),r.fill(),r.fillStyle=a.lite,r.beginPath(),r.ellipse(u,d+_*.72,p*.72,_*.3,0,0,7),r.fill(),r.fillStyle=a.ink,r.beginPath(),r.ellipse(u,d+1,p*.42,_*.42,0,0,7),r.fill(),r.restore(),r.fillStyle="#ffffff",r.beginPath(),r.ellipse(u-10,d-17,10.5,12.5,-.3,0,7),r.fill(),r.beginPath(),r.ellipse(u+13,d+16,5,6,0,0,7),r.fill(),s.tear>0&&(r.fillStyle="#e6fbff",r.beginPath(),r.ellipse(0,h+3,o*.8,11*Math.min(1,s.tear*3),0,0,7),r.fill()),r.restore(),r.fillStyle=a.ink,r.beginPath(),r.moveTo(-i*(o+3),c*.17),r.bezierCurveTo(-i*o*.86,l-7,i*o*.35,l-19,i*o*1.02,-c*.3),r.lineTo(i*(o+17),-c*.46-2),r.lineTo(i*(o+8),-c*.12),r.lineTo(i*(o+13),c*.02),r.lineTo(i*o*.95,-c*.02),r.bezierCurveTo(i*o*.4,l+3,-i*o*.6,l+7,-i*(o+3),c*.17),r.closePath(),r.fill(),r.strokeStyle=a.ink,r.lineWidth=3.6,r.beginPath(),r.moveTo(i*o*.98,h*.2),r.quadraticCurveTo(i*o*.72,h*.98,-i*6,h+1),r.stroke(),r.lineWidth=3,r.beginPath(),r.moveTo(-i*o*.6,l-9),r.quadraticCurveTo(i*o*.1,l-24,i*o*.8,l+3),r.stroke(),r.restore(),s.tear>.34&&this.tear(t-i*4,e+h,i,s.tear)}tear(t,e,i,s){let r=this.g,a=20+92*Math.min(1,(s-.3)*1.6);r.strokeStyle="#bfeeff",r.lineWidth=11,r.beginPath(),r.moveTo(t,e),r.quadraticCurveTo(t+i*13,e+a*.5,t+i*6,e+a),r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=4,r.stroke()}mouth(t,e,i){let s=this.g,r=this.L;s.save(),s.translate(t,e),s.scale(1.28,1.28),s.translate(-t,-e),s.strokeStyle=r.ink,s.lineWidth=5;let a=i.mo,o=1*i.mw,c=(l,h,f)=>{s.fillStyle="#6a1522",s.beginPath(),l(),s.closePath(),s.fill(),s.save(),s.beginPath(),l(),s.closePath(),s.clip(),s.fillStyle="#ff7f7a",s.beginPath(),s.ellipse(t,e+f*1.05,h*.72,f*.62,0,0,7),s.fill(),s.restore(),s.beginPath(),l(),s.closePath(),s.stroke()};if(i.m==="flat"||a<.12&&"aiueo".includes(i.m))s.beginPath(),s.moveTo(t-17*o,e),s.quadraticCurveTo(t,e+4,t+17*o,e),s.stroke();else if(i.m==="frown")s.beginPath(),s.moveTo(t-20*o,e+5),s.quadraticCurveTo(t,e-9,t+20*o,e+5),s.stroke();else if(i.m==="wave")s.beginPath(),s.moveTo(t-24,e+2),s.quadraticCurveTo(t-12,e-9,t,e),s.quadraticCurveTo(t+12,e+9,t+24,e-2),s.stroke();else if(i.m==="smile")s.beginPath(),s.moveTo(t-25*o,e-5),s.quadraticCurveTo(t,e+17,t+25*o,e-5),s.stroke();else if(i.m==="grin"){let l=()=>{s.moveTo(t-34,e-11),s.quadraticCurveTo(t,e-3,t+34,e-11),s.quadraticCurveTo(t+24,e+26+14*a,t,e+28+16*a),s.quadraticCurveTo(t-24,e+26+14*a,t-34,e-11)};c(l,34,26+16*a),s.save(),s.beginPath(),l(),s.clip(),s.fillStyle="#fffdf6",s.beginPath(),s.moveTo(t-34,e-14),s.quadraticCurveTo(t,e-6,t+34,e-14),s.lineTo(t+28,e-1),s.quadraticCurveTo(t,e+7,t-28,e-1),s.fill(),s.restore(),s.beginPath(),l(),s.closePath(),s.stroke()}else if(i.m==="grit"){let l=()=>{s.moveTo(t-28,e-9),s.quadraticCurveTo(t,e-14,t+28,e-9),s.quadraticCurveTo(t+31,e+10,t+24,e+13),s.quadraticCurveTo(t,e+8,t-24,e+13),s.quadraticCurveTo(t-31,e+10,t-28,e-9)};s.fillStyle="#fffdf6",s.beginPath(),l(),s.closePath(),s.fill(),s.stroke(),s.lineWidth=3,s.beginPath(),s.moveTo(t-27,e+1),s.quadraticCurveTo(t,e-3,t+27,e+1);for(let h of[-13,0,13])s.moveTo(t+h,e-11),s.lineTo(t+h,e+10);s.stroke()}else{let[l,h,f]={a:[25,34,.2],i:[30,15,.1],u:[15,14,.6],e:[28,23,.15],o:[18,29,.6],pant:[22,26,.3]}[i.m]||[20,20,.3],u=l*o*(.75+.25*a),d=h*(.35+.65*a);c(()=>{s.moveTo(t-u,e-d*.35*(1-f)),s.bezierCurveTo(t-u*.6,e-d*(.35+f*.8),t+u*.6,e-d*(.35+f*.8),t+u,e-d*.35*(1-f)),s.bezierCurveTo(t+u*1.02,e+d*.7,t+u*.55,e+d,t,e+d),s.bezierCurveTo(t-u*.55,e+d,t-u*1.02,e+d*.7,t-u,e-d*.35*(1-f))},u,d)}s.restore()}};var mh=Object.fromEntries(wa.bones.map((n,t)=>[n,t])),gh=wa.bones.length,lp={spine:"hips",chest:"spine",neck:"chest",head:"neck",armL:"chest",foreL:"armL",handL:"foreL",armR:"chest",foreR:"armR",handR:"foreR",thighL:"hips",shinL:"thighL",footL:"shinL",toeL:"footL",thighR:"hips",shinR:"thighR",footR:"shinR",toeR:"footR",laceL:"footL",laceR:"footR"},cp={mina:{x0:"head",x1:"head",x2:"head",x3:"chest",x4:"hips",x5:"chest"},jo:{x0:"head",x1:"x0",x2:"x1",x3:"hips",x4:"hips",x5:"chest"}},hp=["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","x0","x1","x2","x3","x4","x5","laceL","laceR"],xh={mina:["#ffdcc4","#ffdcc4","#1c1620","#ff2f7a","#14121a","#fff36b","#1b1a26","#f6f3ea","#ffd400","#fbf6e8","#f4f0e6","#ffd400","#ffffff","#333333","#222222","#f0b48a"],jo:["#f7cfae","#f7cfae","#8a3a1e","#efe2c4","#d8c08f","#ffffff","#28304d","#e8e4da","#f3efe4","#e2573a","#f3efe4","#333333","#d9492f","#1f8a78","#176a5e","#cccccc"]},Er=new Ci,up=new Ve,g9=new Ve,Di=new de,Xi=new de,_h=new F,vh=new F,Tl=new F,El=new F,yh={1:new F(.6,-.8,0),[-1]:new F(-.6,-.8,0)},qs=(n,t,e)=>(Tl.copy(t).addScaledVector(n,-t.dot(n)).normalize(),El.crossVectors(n,Tl),e.makeBasis(n,Tl,El)),Al={1:qs(yh[1],new F(-.8,-.6,0),new de).transpose(),[-1]:qs(yh[-1],new F(-.8,.6,0),new de).transpose()},Rr,Mh=async n=>{let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);Rr=Uint8Array.from(atob((await t.json()).b),e=>e.charCodeAt(0)).buffer},Cr=class{constructor(t){this.kind=t;let e=wa.figs[t],i=new Fn,s=e.at;i.setAttribute("aP",new We(new Int16Array(Rr,s.P,e.n*4),4)),i.setAttribute("aN",new We(new Int8Array(Rr,s.N,e.n*4),4)),i.setAttribute("aB",new We(new Uint8Array(Rr,s.A,e.n*4),4)),i.setAttribute("aW",new We(new Uint8Array(Rr,s.W,e.n*4),4)),i.setAttribute("position",i.getAttribute("aP")),i.setIndex(new We(new Uint16Array(Rr,s.I,e.t),1)),this.J=Object.fromEntries(Object.entries(e.joints).map(([a,o])=>[a,new F(...o)])),this.face=new z0(t),this.B=Array.from({length:gh},()=>new de),this.W=Object.fromEntries(hp.map(a=>[a,{q:new Ve,p:new F}])),this.u={uB:{value:this.B},uPal:{value:xh[t].map(Kt)},uKeep:{value:new Qt(1,1,1,0)},uFace:{value:this.face.tex},uTape:{value:t==="mina"?1:0},uHi:{value:Kt(t==="mina"?"#5a4a78":"#d9753a")},uHull:{value:1},uFlat:{value:0},uFaceA:{value:1},uFigL:{value:new Qt(0,1,0,0)}},this.pal0=xh[t].map(Kt),this.tk=null,this.keep0=t==="mina"?[1,1,1,0]:[0,0,0,0],this.u.uKeep.value.set(...this.keep0);let r=fh(this.u);this.obj=new we,this.mesh=new Ye(i,r.main),this.hull=new Ye(i,r.hull),this.mesh.userData.depth=r.depth;for(let a of[this.mesh,this.hull])a.frustumCulled=!1,a.matrixAutoUpdate=!1,this.obj.add(a);this.scale=t==="jo"?1.055:1,this.PAR={...lp,...cp[t]}}apply(t){let e=this.J,i=this.W,s=this.scale,r=new Ve().setFromEuler(Er.set(t.pitch||0,t.yaw||0,t.roll||0,"YXZ")),a=new F(t.x,t.y||0,t.z),o={},c=(d,p,_,m,g="YXZ")=>{o[d]=new Ve().setFromEuler(Er.set(p,_,m,g))};c("hips",t.hipX,t.hipY,t.hipZ),c("spine",t.spX,t.spY,t.spZ),c("chest",t.chX,t.chY,t.chZ),c("neck",t.nkX*.5,t.nkY*.4,t.nkZ*.4),c("head",t.nkX*.5,t.nkY*.6,t.nkZ*.6);let l=new F(t.hx||0,t.hy,t.hz||0),h=d=>{let p=i[d],_=this.PAR[d];if(!_){p.q.copy(o[d]),p.p.copy(l);return}let m=i[_];p.q.copy(m.q).multiply(o[d]||up.identity()),p.p.copy(e[d]).sub(e[_]).applyQuaternion(m.q).add(m.p)};for(let d of["hips","spine","chest","neck","head"])h(d);for(let d of[1,-1]){let p=d>0?"L":"R",_=t["ar"+p],m=_[0],g=_[1],v=_[2],S=_[3],b=_h.set(d*Math.sin(g),-Math.cos(g)*Math.cos(m),Math.cos(g)*Math.sin(m)).normalize(),E=vh.set(0,Math.sin(m),Math.cos(m)),T=new F().crossVectors(b,E).normalize();T.applyAxisAngle(b,-d*v);let x=b.clone();qs(x,T,Di),Xi.multiplyMatrices(Di,Al[d]),o["arm"+p]=new Ve().setFromRotationMatrix(Xi);let w=new F(-.8,d*-.6,0);o["fore"+p]=new Ve().setFromAxisAngle(w,S),o["hand"+p]=new Ve().setFromAxisAngle(w,_[4]||.15),h("arm"+p),h("fore"+p),h("hand"+p),t["ha"+p]&&this.reach(p,d,t["ha"+p],t.pole||0);let N=t["ft"+p],C=_h.copy(e["thigh"+p]).sub(e.hips).applyQuaternion(i.hips.q).add(i.hips.p).clone(),D=new F(d*.086+(N[3]||0),N[1],N[0]),U=e["thigh"+p].distanceTo(e["shin"+p]),V=e["shin"+p].distanceTo(e["foot"+p]),P=D.clone().sub(C),W=P.length(),Y=(U+V)*.9985;W>Y&&(P.multiplyScalar(Y/W),W=Y,D.copy(C).add(P));let k=P.clone().normalize(),et=new F(d*(N[4]??.12),.15,1);et.addScaledVector(k,-et.dot(k)).normalize();let G=Math.min(1,Math.max(-1,(U*U+W*W-V*V)/(2*U*W))),j=Math.acos(G),tt=k.clone().multiplyScalar(Math.cos(j)).addScaledVector(et,Math.sin(j)),vt=C.clone().addScaledVector(tt,U),Ut=D.clone().sub(vt).normalize(),J=new F().crossVectors(k,et).normalize().negate(),dt=(Ct,mt,zt,ce)=>{let Nt=e[mt].clone().sub(e[Ct]).normalize();qs(Nt,vh.set(1,0,0),Di);let jt=Di.clone().transpose();qs(zt,J,Xi),Xi.multiply(jt),i[Ct].q.setFromRotationMatrix(Xi),i[Ct].p.copy(ce)};dt("thigh"+p,"shin"+p,tt,C),dt("shin"+p,"foot"+p,Ut,vt),i["foot"+p].q.setFromEuler(Er.set(N[2],d*(N[5]??.06)+t.hipY*.3,0,"YXZ")),i["foot"+p].p.copy(vt).addScaledVector(Ut,V),o["toe"+p]=new Ve().setFromEuler(Er.set(-Math.max(0,Math.min(.9,N[2]))*(N[6]??1),0,0)),h("toe"+p);let yt=t.lace||[0,0,0];o["lace"+p]=new Ve().setFromEuler(Er.set(yt[0],yt[1]*d,yt[2])),h("lace"+p)}let f=t.x_||{};for(let d of["x0","x1","x2","x3","x4","x5"]){let p=f[d];o[d]=p?new Ve().setFromEuler(Er.set(p[0],p[1],p[2])):new Ve,h(d)}let u=new de().compose(a,r,El.set(s,s,s).clone());for(let d=0;d<gh;d++){let p=wa.bones[d],_=i[p];Di.makeRotationFromQuaternion(_.q),Xi.makeTranslation(-e[p].x,-e[p].y,-e[p].z),this.B[d].makeTranslation(_.p.x,_.p.y,_.p.z).multiply(Di).multiply(Xi).premultiply(u)}return this.root=u,this}reach(t,e,i,s){let r=this.J,a=this.W,o="arm"+t,c="fore"+t,l="hand"+t,h=a[o].p,f=r[o].distanceTo(r[c]),u=r[c].distanceTo(r[l]),d=(this.root,null),p=new F(...i),_=p.clone().sub(h),m=_.length(),g=(f+u)*.998;m>g&&(_.multiplyScalar(g/m),m=g);let v=_.clone().normalize(),S=new F(e*.35,-1,-.35+s);S.addScaledVector(v,-S.dot(v)).normalize();let b=Math.min(1,Math.max(-1,(f*f+m*m-u*u)/(2*f*m))),E=Math.acos(b),T=v.clone().multiplyScalar(Math.cos(E)).addScaledVector(S,Math.sin(E)),x=h.clone().addScaledVector(T,f),w=h.clone().add(_).sub(x).normalize(),N=new F().crossVectors(T,w).normalize();qs(T,N,Di),a[o].q.setFromRotationMatrix(Xi.multiplyMatrices(Di,Al[e])),qs(w,N,Di),a[c].q.setFromRotationMatrix(Xi.multiplyMatrices(Di,Al[e])),a[c].p.copy(x),a[l].q.copy(a[c].q),a[l].p.copy(h).add(_)}tint(t){if(t===this.tk)return;this.tk=t;let e=this.u.uPal.value;for(let i=0;i<16;i++)e[i].copy(t?Kt(t):this.pal0[i]);this.u.uTape.value=t?0:this.kind==="mina"?1:0,this.u.uHi.value.copy(Kt(t||(this.kind==="mina"?"#5a4a78":"#d9753a"))),this.face.mute=!!t,this.u.uFaceA.value=t?0:1}bone(t,e=new F){return e.copy(this.J[t]).applyMatrix4(this.B[mh[t]])}at(t,e){return new F(...e).applyMatrix4(this.B[mh[t]])}};var Xs=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},At={plain:0,brick:1,road:2,slab:3,slate:5,glass:6,wood:7,sea:8,sand:9,stripe:10,grass:11,lamp:12,glow:14,hazard:15,check:16},oe=class{constructor(){this.P=[],this.N=[],this.C=[],this.MA=[],this.V=[],this.I=[],this.n=0,this.pv=[0,-100,0],this.r=0,this.k=0,this.fx=t=>t,this.flip=!1,this.keep=0}piv(t,e,i,s=Math.random()){return this.pv=[t,e,i],this.r=s*255,this}still(){return this.pv=[0,-100,0],this.r=0,this}id(){return this.k=(this.k+1)%90,this.k+1}poly(t,e,i=0,s=this.id(),r){let a=t.map(this.fx);this.flip&&a.reverse();let o=0,c=0,l=0;for(let d=0;d<a.length;d++){let p=a[d],_=a[(d+1)%a.length];o+=(p[1]-_[1])*(p[2]+_[2]),c+=(p[2]-_[2])*(p[0]+_[0]),l+=(p[0]-_[0])*(p[1]+_[1])}let h=Math.hypot(o,c,l)||1,f=typeof e=="string"?parseInt(e.slice(1),16):e,u=this.fx(this.pv);this.pv[1]<-50&&(u[1]=-100);for(let d of a)this.P.push(...d),this.N.push(o/h,c/h,l/h),this.C.push(f>>16,f>>8&255,f&255,this.keep*255),this.MA.push(i,s,r!==void 0?r*255:this.r,0),this.V.push(...u);for(let d=1;d<a.length-1;d++)this.I.push(this.n,this.n+d,this.n+d+1);return this.n+=a.length,s}box(t,e,i,s,r,a,o,c=0,l={}){let h=l.id||this.id(),f=l.top||o,u=l.skip||"",d=l.rnd;return u.includes("x")||this.poly([[t,e,i],[t,e,a],[t,r,a],[t,r,i]],o,c,h,d),u.includes("X")||this.poly([[s,e,a],[s,e,i],[s,r,i],[s,r,a]],o,c,h,d),u.includes("z")||this.poly([[s,e,i],[t,e,i],[t,r,i],[s,r,i]],o,c,h,d),u.includes("Z")||this.poly([[t,e,a],[s,e,a],[s,r,a],[t,r,a]],o,c,h,d),u.includes("Y")||this.poly([[t,r,a],[s,r,a],[s,r,i],[t,r,i]],f,c,h,d),u.includes("y")||this.poly([[t,e,i],[s,e,i],[s,e,a],[t,e,a]],o,c,h,d),h}slab(t,e,i,s,r,a=0,o=this.id()){let c=e==="x"?(p,_)=>[_,p[1],p[0]]:e==="z"?(p,_)=>[p[0],p[1],_]:(p,_)=>[p[0],_,p[1]],l=0;t.forEach((p,_)=>{let m=t[(_+1)%t.length];l+=p[0]*m[1]-m[0]*p[1]});let h=l>0?t:[...t].reverse(),f=e==="z",u=h.map(p=>c(p,s)),d=h.map(p=>c(p,i));if(f){this.poly(u,r,a,o),this.poly([...d].reverse(),r,a,o);for(let p=0;p<h.length;p++){let _=(p+1)%h.length;this.poly([d[p],d[_],u[_],u[p]],r,a,o)}}else{this.poly([...u].reverse(),r,a,o),this.poly(d,r,a,o);for(let p=0;p<h.length;p++){let _=(p+1)%h.length;this.poly([u[p],u[_],d[_],d[p]],r,a,o)}}return o}smooth(t,e,i=0,s=this.id(),r=!0){let a=typeof e=="string"?parseInt(e.slice(1),16):e,o=t.map(p=>p.map(this.fx)),c=o[0].length,l=this.n,h=this.fx(this.pv);this.pv[1]<-50&&(h[1]=-100);let f=o.map(p=>p.reduce((_,m)=>[_[0]+m[0]/c,_[1]+m[1]/c,_[2]+m[2]/c],[0,0,0]));o.forEach((p,_)=>p.forEach((m,g)=>{let v=p[(g+1)%c],S=p[(g+c-1)%c],b=o[Math.min(o.length-1,_+1)][g],E=o[Math.max(0,_-1)][g],T=[v[0]-S[0],v[1]-S[1],v[2]-S[2]],x=[b[0]-E[0],b[1]-E[1],b[2]-E[2]],w=[T[1]*x[2]-T[2]*x[1],T[2]*x[0]-T[0]*x[2],T[0]*x[1]-T[1]*x[0]],N=[m[0]-f[_][0],m[1]-f[_][1],m[2]-f[_][2]],C=Math.hypot(...w)||1;w[0]*N[0]+w[1]*N[1]+w[2]*N[2]<0&&(C=-C),this.P.push(...m),this.N.push(w[0]/C,w[1]/C,w[2]/C),this.C.push(a>>16,a>>8&255,a&255,this.keep*255),this.MA.push(i,s,this.r,0),this.V.push(...h)})),this.n+=o.length*c;let u=l,d=(p,_,m)=>{let g=w=>this.P.slice(w*3,w*3+3),v=g(p),S=g(_),b=g(m),E=this.N.slice(p*3,p*3+3),T=[S[0]-v[0],S[1]-v[1],S[2]-v[2]],x=[b[0]-v[0],b[1]-v[1],b[2]-v[2]];return(T[1]*x[2]-T[2]*x[1])*E[0]+(T[2]*x[0]-T[0]*x[2])*E[1]+(T[0]*x[1]-T[1]*x[0])*E[2]};for(let p=0;p<o.length-1;p++)for(let _=0;_<c;_++){let m=u+p*c+_,g=u+p*c+(_+1)%c,v=m+c,S=g+c;for(let b of[[m,g,S],[m,S,v]])d(...b)>=0?this.I.push(...b):this.I.push(b[0],b[2],b[1])}if(r)for(let p of[0,o.length-1]){let _=[this.fx,this.flip];this.fx=w=>w,this.flip=!1;let m=o[p],g=o[p?p-1:1][0],v=m[0],S=m[1],b=m[2],E=[(S[1]-v[1])*(b[2]-v[2])-(S[2]-v[2])*(b[1]-v[1]),(S[2]-v[2])*(b[0]-v[0])-(S[0]-v[0])*(b[2]-v[2]),(S[0]-v[0])*(b[1]-v[1])-(S[1]-v[1])*(b[0]-v[0])],T=E[0]*(v[0]-g[0])+E[1]*(v[1]-g[1])+E[2]*(v[2]-g[2]),x=this.pv;x[1]>-50&&(this.pv=h),this.poly(T>=0?m:[...m].reverse(),e,i,s),this.pv=x,[this.fx,this.flip]=_}return s}tube(t,e,i,s=0,r=8,a){let o=t.map((c,l)=>{let h=t[Math.max(0,l-1)],f=t[Math.min(t.length-1,l+1)],u=typeof e=="number"?e:e[l],d=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],p=Math.hypot(...d)||1;d=d.map(S=>S/p);let _=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],m=[d[1]*_[2]-d[2]*_[1],d[2]*_[0]-d[0]*_[2],d[0]*_[1]-d[1]*_[0]],g=Math.hypot(...m);m=m.map(S=>S/g);let v=[m[1]*d[2]-m[2]*d[1],m[2]*d[0]-m[0]*d[2],m[0]*d[1]-m[1]*d[0]];return Array.from({length:r},(S,b)=>{let E=b/r*Math.PI*2,T=Math.cos(E)*u,x=Math.sin(E)*u;return[c[0]+m[0]*T+v[0]*x,c[1]+m[1]*T+v[1]*x,c[2]+m[2]*T+v[2]*x]})});return this.smooth(o,i,s,a)}ball(t,e,i,s,r,a=0,o=10,c=1){return this.smooth(Array.from({length:o+1},(l,h)=>{let f=h/o*Math.PI,u=Math.max(.02,Math.sin(f))*s;return Array.from({length:o*2},(d,p)=>{let _=p/o*Math.PI;return[t+Math.cos(_)*u,e-Math.cos(f)*s*c,i+Math.sin(_)*u]})}),r,a,void 0,!1)}geo(){let t=new Fn,e=(i,s,r,a,o)=>t.setAttribute(i,new We(new a(s),r,o));return e("position",this.P,3,Float32Array),e("normal",this.N,3,Float32Array),e("aCol",this.C,4,Uint8Array,!0),e("aMat",this.MA,4,Uint8Array),e("aPiv",this.V,3,Float32Array),t.setIndex(this.I.length&&this.n>65535?new We(new Uint32Array(this.I),1):new We(new Uint16Array(this.I),1)),t.computeBoundingSphere(),t.boundingSphere.radius+=6,t}mesh(t=!0){return Rl(this.geo(),t)}},Rl=(n,t=!0)=>{let e=new Ye(n,ch);return t&&(e.userData.depth=hh),e};var xs=90,bh=15,fp=4.15,vi=(n,t)=>t[Math.floor(n()*t.length)],Cl=["#b5533a","#a8462f","#c06a4a","#d2a679","#c99b63"],Ra=["#ffd9a0","#f7b8b0","#bfe3d0","#a9d3e8","#fff0cf","#f3a77c","#e9e2d2"],dp=["#d3222e","#0e5f8a","#ffc928","#0d6b4e","#1c1b22","#ff5f8f","#e8e2d4"];function Ea(n,t,e,i,s,r,a={}){let o=a.frame||"#fbf7ea",c=.05,l=a.rnd??Math.random(),h=n.id();n.box(t-c,e,i,t+.02,e+r,i+.07,o,0,{id:h,skip:"X"}),n.box(t-c,e,i+s-.07,t+.02,e+r,i+s,o,0,{id:h,skip:"X"}),n.box(t-c,e+r-.07,i,t+.02,e+r,i+s,o,0,{id:h,skip:"X"}),n.box(t-.12,e-.08,i-.07,t+.02,e,i+s+.07,a.sill||"#e9e1cd",0,{skip:"X"}),n.poly([[t-.005,e,i],[t-.005,e,i+s],[t-.005,e+r,i+s],[t-.005,e+r,i]],"#3b5570",At.glass,n.id(),l),n.box(t-.04,e+r*.5-.03,i+.05,t,e+r*.5+.03,i+s-.05,o,0,{id:h,skip:"XzZ"}),a.bars!==0&&n.box(t-.03,e,i+s/2-.02,t,e+r,i+s/2+.02,o,0,{id:h,skip:"XyY"}),a.lintel!==0&&n.box(t-.03,e+r,i-.1,t,e+r+.17,i+s+.1,a.lintel||"#e9dcc0",0,{skip:"X"})}function pp(n,t,e,i,s,r){let a=r==="pastel"?s()<.8:s()<.3,o=a?vi(s,Ra):vi(s,Cl),c=a?0:At.brick,l=5.3+(s()<.25?.5:0),h=7,f=vi(s,["#4a4d63","#53506a","#5e4a4c","#3f4a5e"]);n.piv(t+1.5,0,e+i/2,s()),n.poly([[t,0,e],[t,0,e+i],[t,l,e+i],[t,l,e]],o,c),n.poly([[t+h,0,e],[t,0,e],[t,l,e],[t+h/2,l+2.5,e],[t+h,l,e]],o,c),n.poly([[t,0,e+i],[t+h,0,e+i],[t+h,l,e+i],[t+h/2,l+2.5,e+i],[t,l,e+i]],o,c),n.poly([[t-.28,l-.12,e],[t-.28,l-.12,e+i],[t+h/2,l+2.6,e+i],[t+h/2,l+2.6,e]],f,At.slate),n.poly([[t+h+.2,l-.12,e+i],[t+h+.2,l-.12,e],[t+h/2,l+2.6,e],[t+h/2,l+2.6,e+i]],f,At.slate),n.box(t-.34,l-.2,e,t-.2,l-.06,e+i,"#2b2a33",0),n.box(t+h/2-.09,l+2.52,e,t+h/2+.09,l+2.68,e+i,"#a5523c",0),!a&&s()<.5&&n.box(t-.03,2.75,e,t,2.93,e+i,"#e9dcc0",0,{skip:"XzZ"});let u=e+(s()<.5?.5:i-1.5),d=vi(s,dp),p=u<e+i/2?e+2:e+.55,_=1.05;n.box(t-.1,0,u-.14,t,2.62,u+1.04,"#fbf7ea",0,{skip:"X"}),n.poly([[t-.105,.16,u],[t-.105,.16,u+.9],[t-.105,2.1,u+.9],[t-.105,2.1,u]],d),n.poly([[t-.105,2.18,u],[t-.105,2.18,u+.9],[t-.105,2.5,u+.9],[t-.105,2.5,u]],"#3b5570",At.glass,n.id(),s());for(let[g,v]of[[.32,.7],[1.2,.7]])for(let S of[.1,.5])n.box(t-.13,g,u+S,t-.1,g+v,u+S+.3,d,0,{skip:"X"});if(n.box(t-.16,1.05,u+.3,t-.13,1.11,u+.6,"#ffcf3a"),n.box(t-.5,0,u-.18,t,.16,u+1.08,"#d8cfba",0,{skip:"X"}),s()<.35&&n.slab([[t-.75,2.62],[t,2.62],[t,3]],"z",u-.25,u+1.15,"#4a4d63"),s()<.45){let g=p-.15,v=p+2.15,S=.62,b=a?"#fbf7ea":o;n.slab([[t,g],[t-S,g+.45],[t-S,v-.45],[t,v]],"y",0,.75,b,a?0:c),n.slab([[t,g-.08],[t-S-.1,g+.4],[t-S-.1,v-.4],[t,v+.08]],"y",2.45,2.66,"#fbf7ea"),n.slab([[t+0,g+.02],[t-S+.05,g+.48],[t-S+.05,v-.48],[t,v-.02]],"y",.75,2.45,"#3b5570",At.glass);for(let[E,T]of[[t-S,g+.45],[t-S,v-.52],[t-S,(g+v)/2-.035],[t-.03,g],[t-.03,v-.07]])n.box(E,.75,T,E+.07,2.45,T+.07,"#fbf7ea");n.box(t-S-.02,1.95,g+.45,t-S+.04,2.02,v-.45,"#fbf7ea")}else Ea(n,t,.85,p,_,1.5,{rnd:s()}),i>4.6&&Ea(n,t,.85,p+1.35,_,1.5,{rnd:s()});let m=[[e+.65,s()],[e+i-1.7,s()]];for(let[g,v]of m)Ea(n,t,3.3,g,_,1.45,{rnd:v});if(s()<.4&&(n.box(t-.42,3.02,m[0][0],t-.02,3.2,m[0][0]+_,"#8a5a3a"),[.15,.42,.7,.92].forEach((g,v)=>n.ball(t-.22,3.3,m[0][0]+g,.14,["#ff4f7d","#ffd23a","#3f9b57","#ff7a3a"][v],0,5))),n.tube([[t-.1,0,e+i-.12],[t-.1,l-.1,e+i-.12]],.05,"#2b2a33",0,6),s()<.75){let g=e+(s()<.5?.1:i-1);n.box(t+h/2-.4,l+1.6,g,t+h/2+.4,l+3.9,g+.9,o,At.brick),n.box(t+h/2-.48,l+3.9,g-.08,t+h/2+.48,l+4.08,g+.98,"#e9dcc0");for(let v of[.2,.65])n.tube([[t+h/2,l+4.05,g+v],[t+h/2,l+4.65,g+v]],[.13,.1],"#d2734c",0,8);if(s()<.6){let v=l+5.2;n.tube([[t+h/2+.3,l+3,g+.45],[t+h/2+.3,v,g+.45]],.025,"#2b2a33",0,4);for(let S of[-.5,-.2,.1,.4])n.box(t+h/2+.28,v-.12,g+.45+S,t+h/2+.32,v-.08,g+.47+S,"#2b2a33");n.box(t+h/2+.28,v-.12,g-.1,t+h/2+.32,v-.08,g+1,"#2b2a33")}}s()<.35&&n.ball(t-.2,l-.9,e+i/2,.26,"#cfd2d8",0,6,1)}var Sh=[["CHIPPY","#ffd23a","#d3222e","#d3222e"],["PUB","#0d3b33","#ffcf3a","#0d3b33"],["LAUNDRETTE","#2a7fb8","#fffdf0","#2a7fb8"],["BAKERY","#ff7fa5","#fffdf0","#c23b63"],["RECORDS","#17140f","#ffdc00","#17140f"],["NEWS","#1f8a78","#fffdf0","#1f8a78"]],k0=[];function mp(n,t,e,i,s,r,a){let o=Sh[r%Sh.length],c=vi(s,Ra),l=5.9,h=7;n.piv(t+1.5,0,e+i/2,s()),n.box(t,0,e,t+h,l,e+i,c,0,{top:"#6a6478"}),n.box(t-.15,l,e,t+.2,l+.5,e+i,"#fbf7ea"),n.box(t-.08,0,e+.1,t,2.7,e+i-.1,o[3],0,{skip:"X"}),n.box(t-.35,2.7,e,t,3.45,e+i,o[1],0,{skip:"X"}),n.poly([[t-.09,.55,e+.4],[t-.09,.55,e+i-1.6],[t-.09,2.5,e+i-1.6],[t-.09,2.5,e+.4]],"#3b5570",At.glass,n.id(),.05),n.box(t-.13,.5,e+1.75,t-.08,2.5,e+1.83,o[3]),n.poly([[t-.09,.1,e+i-1.35],[t-.09,.1,e+i-.45],[t-.09,2.4,e+i-.45],[t-.09,2.4,e+i-1.35]],"#3b5570",At.glass,n.id(),.05);let f=1.25,u=9,d=(i-.2)/u;for(let p=0;p<u;p++){let _=e+.1+p*d,m=p%2?"#fffdf0":o[1]==="#fffdf0"?o[2]:o[3];n.poly([[t-f,2.25,_],[t-f,2.25,_+d],[t-.1,2.72,_+d],[t-.1,2.72,_]],m),n.poly([[t-f,2.02,_],[t-f,2.02,_+d],[t-f,2.25,_+d],[t-f,2.25,_]],m)}for(let p of[e+.6,e+i/2-.5,e+i-1.6])Ea(n,t,3.85,p,1.05,1.45,{rnd:s(),lintel:0});k0.push({t:o[0],x:t-.36,y:2.8,z:e+i/2,sd:a,c:o[2],chunk:n.name})}function gp(n,t,e,i){n.piv(t,0,e,.3);let s="#2f5d50";n.tube([[t,0,e],[t,.9,e]],[.13,.1],s,0,8),n.tube([[t,.85,e],[t,5.3,e]],[.065,.05],s,0,8),n.tube([[t,5.2,e],[t-i*.12,5.62,e],[t-i*.45,5.8,e]],.04,s,0,6),n.smooth([[.12,0],[.28,.06],[.3,.12],[.1,.24]].map(([r,a])=>Array.from({length:8},(o,c)=>[t-i*.7+Math.cos(c/8*6.2832)*r*1.6,5.62+a,e+Math.sin(c/8*6.2832)*r*.8])),s),n.poly([[t-i*.7-.4,5.625,e-.19],[t-i*.7+.4,5.625,e-.19],[t-i*.7+.4,5.625,e+.19],[t-i*.7-.4,5.625,e+.19]],"#fff6d0",At.lamp,n.id()),n.box(t-i*.7-.36,5.5,e-.16,t-i*.7+.36,5.61,e+.16,"#fff6d0",At.lamp)}function wh(n,t,e,i,s=.4){n.piv(t,0,e,s);let r=.82,a=[[-1.95,.35],[-1.9,.85],[-1.1,.98],[-.5,1.5],[1,1.52],[1.7,1],[1.95,.92],[1.98,.35]].map(([l,h])=>[e-l,h]);n.slab(a,"x",t-r,t+r,i);let o=[[-1,.99],[-.45,1.43],[.2,1.44],[.2,.99]],c=[[.3,.99],[.3,1.44],[.95,1.45],[1.55,.99]];for(let l of[-1,1])for(let h of[o,c]){let f=h.map(([u,d])=>[t+l*(r+.012),d,e-u]);n.poly(l>0?f:[...f].reverse(),"#3b5570",At.glass,n.id(),.99)}n.poly([[t-r+.08,1,e+1.1],[t+r-.08,1,e+1.1],[t+r-.12,1.46,e+.53],[t-r+.12,1.46,e+.53]],"#3b5570",At.glass,n.id(),.99),n.poly([[t+r-.08,1.04,e-1.68],[t-r+.08,1.04,e-1.68],[t-r+.12,1.47,e-1.06],[t+r-.12,1.47,e-1.06]],"#3b5570",At.glass,n.id(),.99);for(let l of[-1,1]){for(let h of[-1.25,1.2])n.tube([[t+l*(r-.16),.32,e+h],[t+l*(r+.03),.32,e+h]],.32,"#17161c",0,14),n.tube([[t+l*(r-.1),.32,e+h],[t+l*(r+.05),.32,e+h]],.18,"#d8d8d8",0,10);n.box(t+l*.58-.16,.62,e+1.88,t+l*.58+.16,.82,e+1.97,"#fff3b0",At.lamp),n.box(t+l*.62-.12,.65,e-2,t+l*.62+.12,.88,e-1.9,"#d3222e")}n.box(t-.3,.42,e+1.93,t+.3,.54,e+1.99,"#fffdf0"),n.box(t-.3,.42,e-2.02,t+.3,.54,e-1.95,"#ffd23a")}function Th(n,t,e){n.piv(t,0,e,.8);let i="#e0202c";n.box(t-.46,0,e-.46,t+.46,.2,e+.46,i);for(let s of[-1,1])for(let r of[-1,1])n.box(t+s*.45-(s>0?.12:0),.2,e+r*.45-(r>0?.12:0),t+s*.45+(s>0?0:.12),2.2,e+r*.45+(r>0?0:.12),i);n.box(t-.36,.3,e-.36,t+.36,2.15,e+.36,"#8fb6c2",At.glass,{rnd:.02});for(let s=0;s<7;s++)n.box(t-.4,.3+s*.3,e-.4,t+.4,.35+s*.3,e+.4,i);n.box(t-.5,2.2,e-.5,t+.5,2.5,e+.5,i),n.box(t-.38,2.27,e-.52,t+.38,2.42,e+.52,"#fffdf0"),n.box(t-.52,2.27,e-.38,t+.52,2.42,e+.38,"#fffdf0"),n.box(t-.42,2.5,e-.42,t+.42,2.65,e+.42,i),n.ball(t,2.55,e,.42,i,0,6,.5)}function xp(n,t,e){n.piv(t,0,e,.12),n.tube([[t,0,e],[t,.18,e]],.29,"#1c1b22",0,14),n.tube([[t,.15,e],[t,1.4,e]],.25,"#e0202c",0,14),n.tube([[t,1.38,e],[t,1.5,e],[t,1.6,e]],[.31,.3,.12],"#e0202c",0,14),n.box(t-.262,1.18,e-.13,t-.2,1.23,e+.13,"#1c1b22"),n.box(t+.2,1.18,e-.13,t+.262,1.23,e+.13,"#1c1b22")}function Eh(n,t,e,i,s=.6){n.piv(t,0,e,s),n.slab([[t-.24,.08],[t+.24,.08],[t+.3,1],[t-.3,1]],"z",e-.27,e+.27,i),n.box(t-.34,1,e-.3,t+.34,1.09,e+.3,i),n.tube([[t+.2,.1,e-.3],[t+.2,.1,e+.3]],.1,"#17161c",0,8)}function Ah(n,t,e){n.piv(t,0,e,.55);for(let i=0;i<7;i++)n.tube([[t,i*.4,e],[t,(i+1)*.4,e]],.055,i%2?"#fffdf0":"#1c1b22",0,8);n.ball(t,3,e,.24,"#ffb21f",At.lamp,8)}function _p(n,t,e,i){n.piv(t,0,e,.9),n.tube([[t,0,e],[t,2.7,e]],.045,"#3a3a46",0,6),n.box(t-.03,2.15,e-.02,t+.03,2.75,e+.5,"#e0202c")}function vp(n,t,e=3.2,i=5.35){n.still(),n.poly([[-e,0,0],[-e,0,t],[e,0,t],[e,0,0]],"#6d6c78",At.road);for(let s of[-1,1]){let r=Math.min(s*e,s*(e+.16)),a=Math.max(s*e,s*(e+.16));n.box(r,0,0,a,.13,t,"#cfc8b8",0,{skip:"yzZ"});let o=s*(e+.16),c=s*i,l=[[o,.12,0],[o,.12,t],[c,.12,t],[c,.12,0]];n.poly(s>0?l:l.reverse(),"#b9b2a6",At.slab);for(let h of[.28,.48]){let f=s*(e-h);n.poly([[f-.05,.006,0],[f-.05,.006,t],[f+.05,.006,t],[f+.05,.006,0]],"#ffd23a",0,95)}}}var Ys=(n,t,e,i,s,r="#f6f1e2")=>n.poly([[t,.008,e],[t,.008,s],[i,.008,s],[i,.008,e]],r,0,96);function Rh(n,t){let e=Xs(t),i=new we,s={},r=new oe;r.name=n,vp(r,xs);for(let l=0;l<xs;l+=6)l>40&&l<48||Ys(r,-.06,l+1,.06,l+4);for(let l=0;l<7;l++)Ys(r,-3+l*.9-.05,43.4,-3+l*.9+.45,46.2);for(let l of[41.6,47.9])Ys(r,-2.6,l,2.6,l+.12);r.still(),r.tube([[.9,.004,24],[.9,.014,24]],.36,"#4b4a55",0,16),r.tube([[-1.6,.004,71],[-1.6,.014,71]],.36,"#4b4a55",0,16);let a=new oe;for(let l=0;l*bh<xs;l++)gp(a,(l%2?-1:1)*(fp+.45),l*bh,l%2?-1:1);for(let l of[1,-1])Ah(a,l*3.65,42.9),Ah(a,l*3.65,46.8);xp(a,4,22),Th(a,4.6,52),Th(a,-4.6,8.5),_p(a,-3.7,63,-1);for(let[l,h]of[[4.75,12],[4.75,12.8],[-4.8,33],[4.75,66],[-4.8,80],[-4.8,81]])Eh(a,l,h,vi(e,["#1f7a4d","#2b4a8a","#3a3a46","#8a4a2a"]),e());let o=new oe;for(let[l,h]of[[2.2,6],[2.2,33],[2.2,58.5],[2.2,79]])wh(o,l,h,vi(e,["#ffd23a","#d3222e","#2a7fb8","#eae4d4","#1f8a78","#ff8f3a"]),e());for(let[l,h]of[[-2.2,18],[-2.2,67],[-2.2,86]])wh(o,l,h,vi(e,["#eae4d4","#2a7fb8","#d3222e","#7a4fa0"]),e());let c=o.mesh();c.userData.car=1,s.meshes=[r.mesh(!1),a.mesh(),c];for(let l of[1,-1]){let h=new oe;h.name=n,l<0&&(h.fx=m=>[-m[0],m[1],m[2]],h.flip=!0);let f=0,u=0;for(;f<xs-.1;)n==="shops"&&e()<.55&&f<xs-6?mp(h,5.35,f,5,e,u++,l):pp(h,5.35,f,5,e,n==="brick"?"brick":"pastel"),f+=5;let d=h.mesh();d.userData.side=l,s.meshes.push(d);let p=new oe;l<0&&(p.fx=m=>[-m[0],m[1],m[2]],p.flip=!0);for(let m=0;m<xs;m+=10){let g=7+e()*5;p.piv(17,0,m+5,e());let v=vi(e,[...Cl,...Ra]);p.box(14,0,m,21,g,m+10,v,0),p.slab([[14-.2,g],[21.2,g],[17.5,g+2.6]],"z",m,m+10,"#4a4d63"),p.box(17,g+1.5,m+2,18,g+4,m+3,v);for(let S=1;S<9;S+=2.4)p.poly([[13.98,g-2,m+S],[13.98,g-2,m+S+1.1],[13.98,g-.6,m+S+1.1],[13.98,g-.6,m+S]],"#3b5570",At.glass,p.id(),e())}let _=p.mesh();_.userData.side=l,s.meshes.push(_)}for(let l of s.meshes)i.add(l);return i.userData.kind=n,i}function Ir(n,t,e,i,s,r,a,o){n.still(),n.poly([[t,i,s],[t,i,r],[e,i,r],[e,i,s]],a,o)}function Pr(n,t,e,i,s,r,a,o,c=1){n.still();for(let l=0;l<o;l++){let h=t(),f=l/o,u=e+(h-.5)*s,d=i+c*f*r,p=a*Math.pow(f,.8)*(1-Math.pow(Math.abs(h-.5)*1.7,2)),_=5+t()*4,m=4+t()*4,g=vi(t,[...Ra,...Ra,...Cl]);if(!(p<-1)){n.box(u,p-12,d,u+m,p+_,d+6,g),n.slab([[u-.3,p+_],[u+m+.3,p+_],[u+m/2,p+_+2.4]],"z",d-.2,d+6.2,vi(t,["#4a4d63","#8a4a3a","#5e4a4c","#c0593c"])),t()<.6&&n.box(u+.6,p+_+.5,d+2,u+1.4,p+_+3.4,d+2.9,g);for(let v=.7;v<m-1;v+=1.7)for(let S=1;S<_-1;S+=2.4)n.poly(c>0?[[u+v+.9,p+S,d-.02],[u+v,p+S,d-.02],[u+v,p+S+1.2,d-.02],[u+v+.9,p+S+1.2,d-.02]]:[[u+v,p+S,d+6.02],[u+v+.9,p+S,d+6.02],[u+v+.9,p+S+1.2,d+6.02],[u+v,p+S+1.2,d+6.02]],"#3b5570",At.glass,n.id(),t())}}}function Aa(n,t,e,i,s,r=1,a=!0){n.still();let o=[[-2.4,.1],[-2.1,1],[2.6,1.25],[3.3,1.35],[2,0]],c=[-1,-.92,-.55,0,.55,.92,1].map(h=>h),l=h=>{let f=-3+6*h,u=1.15*Math.sin(Math.min(1,.25+h*1.6)*1.57)*(h>.6?1-Math.pow((h-.6)/.4,2)*.95:1),d=1+.6*h*h;return[[-u,d],[-u*.85,.4],[-u*.4,0],[u*.4,0],[u*.85,.4],[u,d]].map(([p,_])=>[t+p*r,e+(_-.35)*r,i+f*r])};n.smooth(Array.from({length:9},(h,f)=>l(f/8)),s),n.box(t-.6*r,e+.6*r,i-1.6*r,t+.6*r,e+1.9*r,i+.1*r,"#fffdf0"),n.box(t-.68*r,e+1.9*r,i-1.7*r,t+.68*r,e+2.02*r,i+.25*r,s),n.poly([[t-.45*r,e+1.25*r,i+.11*r],[t+.45*r,e+1.25*r,i+.11*r],[t+.45*r,e+1.75*r,i+.11*r],[t-.45*r,e+1.75*r,i+.11*r]],"#3b5570",At.glass,n.id(),.1),a&&(n.tube([[t,e+1.9*r,i-.6*r],[t,e+5*r,i-.6*r]],.05*r,"#5a4632",0,6),n.tube([[t,e+4.8*r,i-.6*r],[t,e+1.4*r,i+2.8*r]],.015*r,"#2b2a33",0,3))}var _e=9;function Ch(){let n=new we,t=Xs(77),e=new oe;for(let r of[-1,1]){let a=o=>[o[0],o[1],r*o[2]];e.fx=a,e.flip=r<0,e.still(),e.poly([[-3.2,0,_e+1.6],[-3.2,0,60],[3.2,0,60],[3.2,0,_e+1.6]],"#6d6c78",At.road);for(let o of[-1,1])e.box(Math.min(o*3.2,o*5.4),0,_e+.2,Math.max(o*3.2,o*5.4),.14,60,"#b9b2a6",At.slab,{skip:"yZ"});for(let o=14;o<60;o+=6)Ys(e,-.06,o,.06,o+3);Ys(e,-3,12.6,3,12.95),e.box(-60,-7,_e,60,-.02,62,"#a39a8c",At.brick,{top:"#b9b2a6",skip:"yxXZ"}),e.box(-60,-.5,_e-.12,60,.04,_e+.4,"#d8cfba");for(let o=-40;o<41;o+=5)Math.abs(o)>6&&(e.tube([[o,0,_e+1],[o,.55,_e+1]],[.2,.24],"#1c1b22",0,10),e.box(o-.18,-5,_e-.3,o+.18,-.4,_e-.1,"#5a4632",At.wood));for(let o of[-1,1]){let c=o*6.4;e.piv(c,0,_e+2,.5),e.box(c-1.3,0,_e+.7,c+1.3,7.2,_e+3.3,"#e9dcc0",0),e.box(c-1.45,7.2,_e+.55,c+1.45,7.5,_e+3.45,"#fbf7ea"),e.box(c-1.2,7.5,_e+.8,c+1.2,9.2,_e+3.2,"#2a7fb8");for(let l of[-.9,.15])e.poly([[c+l+.8,7.8,_e+.79],[c+l,7.8,_e+.79],[c+l,8.9,_e+.79],[c+l+.8,8.9,_e+.79]],"#3b5570",At.glass,e.id(),.2);e.smooth([[1.75,9.2],[1.75,9.3],[.1,11.2]].map(([l,h])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,u])=>[c+f*l,h,_e+2+u*l])),"#3f5a6a"),e.tube([[c,11,_e+2],[c,12.6,_e+2]],.05,"#2b2a33",0,5),e.poly([[c,12.5,_e+2],[c,12.5,_e+3.2],[c,12.1,_e+3.1],[c,11.8,_e+2]],"#d3222e"),e.box(c-1.34,0,_e+1.5,c-1.3,2.2,_e+2.5,"#2a7fb8")}e.still();for(let o of[-1,1])e.tube([[o*3.6,0,13.4],[o*3.6,1.15,13.4]],.14,"#fffdf0",0,10),e.box(o*3.6-.24,1,13.15,o*3.6+.24,1.5,13.65,"#d3222e"),e.tube([[o*3.95,0,13],[o*3.95,2.9,13]],.05,"#2b2a33",0,6),e.box(o*3.95-.35,2.4,13,o*3.95+.35,2.95,13.14,"#1c1b22")}e.fx=r=>r,e.flip=!1,Ir(e,-300,300,-4.2,-300,300,"#1f86a8",At.sea),n.add(e.mesh());let i=new oe;Pr(i,t,-46,34,60,60,26,70,1),Pr(i,t,46,34,60,60,20,60,1),Pr(i,t,-50,-40,60,60,22,50,-1),Pr(i,t,50,-40,60,60,26,60,-1),n.add(i.mesh(!1));let s=new oe;Aa(s,-16,-4.2,5.8,"#d3222e",1.1),Aa(s,-26,-4.2,5.4,"#2a7fb8",1),Aa(s,17,-4.2,-5.6,"#ffd23a",1.15),Aa(s,28,-4.2,5.5,"#1f8a78",1.2),s.tube([[150,-4,40],[150,14,40]],[3,2],"#fffdf0",0,14),s.tube([[150,14,40],[150,17,40]],1.6,"#ffd23a",At.lamp,12),s.tube([[150,17,40],[150,19,40]],[2,.2],"#d3222e",0,12),s.box(140,-6,35,200,-2.4,45,"#a39a8c"),n.add(s.mesh(!1)),n.leaf=[-1,1].map(r=>{let a=new oe;a.still(),a.fx=h=>[h[0],h[1],-r*h[2]],a.flip=r>0;let o=_e;a.box(-3.2,-.35,0,3.2,0,o-.04,"#6d6c78",At.road,{top:"#6d6c78"}),a.box(-3.3,-1,.3,-2.9,-.35,o-1.5,"#2a7fb8"),a.box(2.9,-1,.3,3.3,-.35,o-1.5,"#2a7fb8"),a.box(-3.2,-.95,o-.3,3.2,-.1,o-.05,"#ffd23a",At.hazard);for(let h=1;h<o-1;h+=2)a.box(-3,-.8,h,3,-.35,h+.25,"#2a7fb8");Ys(a,-.06,1,.06,3.6),Ys(a,-.06,5,.06,7.8);for(let h of[-1,1]){for(let f=.3;f<o;f+=1.2)a.box(h*3.05-.04,0,f,h*3.05+.04,1,f+.08,"#fffdf0");a.box(h*3.05-.05,.95,.2,h*3.05+.05,1.05,o-.1,"#fffdf0"),a.box(h*3.05-.03,.5,.2,h*3.05+.03,.56,o-.1,"#fffdf0")}let c=a.mesh(),l=new we;return l.position.set(0,0,r*o),l.add(c),n.add(l),l.s=r,l}),n.arm=[];for(let r of[-1,1])for(let a of[-1,1]){let o=new oe;o.still();for(let f=0;f<7;f++)o.box(0+f*.48,-.05,-.03,.48+f*.48,.07,.03,f%2?"#fffdf0":"#e0202c");o.ball(3.2,.08,0,.07,"#ff3a3a",At.glow,5);let c=o.mesh(),l=new we;l.position.set(a*3.6,1.25,r*13.4),l.rotation.y=a>0?Math.PI:0;let h=new we;h.add(c),l.add(h),n.add(l),h.s=r,n.arm.push(h)}n.lights=[-1,1].map(r=>{let a=new oe;a.still();for(let c of[-1,1])a.ball(c*3.95-.17,2.68,r*12.94,.11,"#ff2a2a",At.glow,7),a.ball(c*3.95+.17,2.68,r*12.94,.11,"#ff2a2a",At.glow,7);let o=a.mesh(!1);return n.add(o),o}),n.ship=new we;{let r=new oe;Aa(r,0,0,0,"#0e5f8a",1.75);for(let a=0;a<6;a++)r.ball((a%2?-1:1)*.9,1.9+a*.4,2.6-a*.7,.14,["#ffd23a","#ff4f7d","#fffdf0"][a%3],At.lamp,6);n.ship.add(r.mesh()),n.ship.rotation.y=Math.PI/2,n.add(n.ship)}return n.open=r=>{for(let a of n.leaf)a.rotation.x=a.s*r},n.bars=r=>{for(let a of n.arm)a.rotation.z=r},n}function Ph(){let n=new we,t=new oe,e=Xs(5);t.still();let i=70;t.box(-6,-1.2,-i,2.6,0,i,"#c9bda6",At.slab,{skip:"yxzZ"}),t.poly([[2.05,.006,-i],[2.05,.006,i],[2.2,.006,i],[2.2,.006,-i]],"#ffd23a"),t.box(2.3,-.08,-i,2.68,.012,i,"#f2ead6",0,{skip:"yzZ"}),Ir(t,2.6,9.4,-1.25,-i,i,"#8a8078",At.road);for(let f of[4.2,6.9]){for(let u=-i;u<i;u+=.75)t.box(f-.95,-1.24,u,f+1.35,-1.12,u+.26,"#6a5240",0,{skip:"y"});for(let u of[-.5,.92])t.box(f+u-.04,-1.12,-i,f+u+.04,-.96,i,"#b9bcc4",0,{skip:"yzZ"})}let s=new oe;s.still(),s.box(9.4,-1.2,-i,9.8,.25,i,"#a39a8c",At.brick,{skip:"yzZ"});for(let f=-i;f<i;f+=2.4)s.box(9.52,.25,f,9.66,1.25,f+.12,"#fffdf0");s.box(9.5,1.1,-i,9.68,1.2,i,"#fffdf0"),s.box(9.5,.65,-i,9.68,.73,i,"#fffdf0"),n.fence=s.mesh(),n.add(n.fence),Ir(t,9.8,600,-5,-400,400,"#1f86a8",At.sea),t.box(-10.5,0,-30,-6,4.6,34,"#d98a62",At.brick,{top:"#4a4d63",skip:"y"});for(let f=-28;f<32;f+=5)Ea(t,-5.98,.9,f,1.3,2,{rnd:.9});t.poly([[-10.7,4.5,-30.4],[-10.7,4.5,34.4],[-8.2,6.8,34.4],[-8.2,6.8,-30.4]],"#53506a",At.slate),t.poly([[-5.8,4.5,34.4],[-5.8,4.5,-30.4],[-8.2,6.8,-30.4],[-8.2,6.8,34.4]],"#53506a",At.slate);let r=-5.97;for(let f=-26;f<32;f+=5){let u=t.k*7%10/10;t.box(r-.05,0,f,r+.06,2.9,f+1.5,"#fbf7ea",0,{skip:"x"}),t.poly([[r+.07,.9,f+1.38],[r+.07,.9,f+.12],[r+.07,2.75,f+.12],[r+.07,2.75,f+1.38]],"#3b5570",At.glass,t.id(),.5+u*.5),t.box(r+.05,1.8,f+.1,r+.1,1.87,f+1.4,"#fbf7ea"),t.box(r+.05,.9,f+.71,r+.1,2.8,f+.78,"#fbf7ea"),t.box(r,.1,f+.12,r+.09,.85,f+1.38,"#1f6f8f")}t.poly([[-6,4.3,-26],[-6,4.3,30],[1.3,3.75,30],[1.3,3.75,-26]],"#4a4d63",At.slate),t.poly([[1.3,3.68,-26],[1.3,3.68,30],[-6,4.2,30],[-6,4.2,-26]],"#f2e6c8",At.wood);for(let f=-26;f<30;f+=.32)t.slab([[f,3.8],[f+.3,3.8],[f+.3,3.38],[f+.15,3.24],[f,3.38]],"x",1.3,1.35,Math.round((f+26)/.32)%2?"#fffdf0":"#1f6f8f");for(let f=-22;f<=27;f+=7){t.tube([[-.4,0,f],[-.4,.5,f]],[.17,.12],"#1f6f8f",0,10),t.tube([[-.4,.5,f],[-.4,3.9,f]],.075,"#fffdf0",0,10),t.tube([[-.4,3,f],[-.4,3.12,f]],.13,"#1f6f8f",0,10);for(let u of[-1,1])t.tube([[-.4,3.05,f],[-.4+u*.35,3.45,f],[-.4+u*1,3.75,f]],.045,"#1f6f8f",0,6)}for(let f of[-15,-1,13]){t.box(-3.2,.42,f,-2.6,.5,f+2,"#8a5a3a",At.wood),t.box(-3.26,.5,f,-3.18,1,f+2,"#8a5a3a",At.wood);for(let u of[.15,1.75])t.box(-3.2,0,f+u,-2.65,.42,f+u+.1,"#1c1b22")}Eh(t,-5,6,"#1f6f8f"),t.still();for(let f of[-34,38])t.box(-1.2,0,f,-1.1,2.1,f+.1,"#fffdf0"),t.box(-1.2,0,f+2.6,-1.1,2.1,f+2.7,"#fffdf0"),t.box(-1.21,1.25,f-.2,-1.05,2.05,f+2.9,"#1f6f8f");t.tube([[-.4,3,5.5],[.3,3,5.5]],.04,"#1c1b22",0,6),t.tube([[.1,3.05,5.5],[.1,3.9,5.5]],.03,"#1c1b22",0,6);let a=-38,o=24,c=4.8/o,l=7.2/o;for(let f=0;f<o;f++)t.box(-4.6,0,a-7.2+f*0+0+f*l,-2,4.8-f*c,a-7.2+(f+1)*l,"#c9bda6",0,{top:"#e6dcc6"});for(let f of[-4.68,-1.98])t.slab([[a-7.2,4.8],[a,0],[a,1.05],[a-7.2,5.85]],"x",f,f+.07,"#1f6f8f");t.box(-4.6,4.5,a-10,9.8,4.8,a-7.2,"#c9bda6");for(let f of[a-10,a-7.3])t.box(f<a-8?-4.6:-2,4.8,f,9.8,5.95,f+.08,"#1f6f8f");for(let f of[a-9.6,a-7.7])t.box(8.6,-1,f,9,4.5,f+.3,"#1f6f8f");t.still(),n.add(t.mesh());let h=new oe;return Pr(h,e,-40,-60,50,130,14,60,1),n.add(h.mesh(!1)),n}var Pl=60;function Ih(){let n=new we,t=new oe,e=Xs(9);t.still();let i=Pl;t.poly([[-5,0,0],[-5,0,i],[3.8,0,i],[3.8,0,0]],"#e2c9a6",At.slab),t.poly([[-9,0,0],[-9,0,i],[-5,0,i],[-5,0,0]],"#d06a55",At.plain),t.box(3.8,-3.4,0,4.3,.12,i,"#f2ead6",0,{skip:"xyzZ"});for(let s=0;s<i;s+=2.5)t.tube([[4.05,.1,s],[4.05,1.12,s]],[.07,.05],"#fffdf0",0,7),t.ball(4.05,1.2,s,.09,"#2aa7a0",0,6);for(let s of[.42,.75,1.06])t.tube([[4.05,s,0],[4.05,s,i]],.028,"#2aa7a0",0,6);Ir(t,4.3,16,-2,0,i,"#f6d99a",At.sand);for(let s=4;s<i;s+=15){t.piv(3.3,0,s,.4),t.tube([[3.4,0,s],[3.4,4.4,s]],[.08,.05],"#2aa7a0",0,8);for(let r of[-1,1])t.tube([[3.4,4.3,s],[3.4+r*.4,4.6,s],[3.4+r*.6,4.3,s]],.03,"#2aa7a0",0,5),t.ball(3.4+r*.6,4.15,s,.2,"#fff6d0",At.lamp,7)}for(let s=0;s<4;s++){let r=4+s*15;for(let a=0;a<15;a++){let o=a/15,c=r+a,l=4.3-Math.sin(o*Math.PI)*.8;t.piv(3.4,0,c,.4);let h=["#ff3d7f","#ffdc00","#fffdf0","#2a9fd6"][a%4];t.poly([[3.4,l,c+.1],[3.4,l,c+.85],[3.4,l-.5,c+.47]],h)}}for(let s=0,r=0;s<i;s+=2.5,r++){let a=["#ff6f91","#ffc928","#35b0c9","#8bcf8a","#ff8f4a","#5a86d8"][r%6],o=-9,c=e();t.piv(o-1,0,s+1.2,c),t.box(o-2.4,.15,s+.12,o,2.3,s+2.38,a,At.stripe,{skip:"y"}),t.poly([[o,2.3,s+2.38],[o,2.3,s+.12],[o,3.35,s+1.25]],"#fffdf0"),t.poly([[o+.25,2.18,s+0],[o+.25,3.46,s+1.25],[o-2.6,3.46,s+1.25],[o-2.6,2.18,s+0]],a),t.poly([[o+.25,3.46,s+1.25],[o+.25,2.18,s+2.5],[o-2.6,2.18,s+2.5],[o-2.6,3.46,s+1.25]],a),t.box(o,.15,s+.7,o+.04,2,s+1.8,"#fffdf0"),t.box(o,.15,s+1.22,o+.06,2,s+1.27,a),t.box(o,0,s+.6,o+.5,.15,s+1.9,"#b98a5a")}for(let s of[9,24,41,52]){t.piv(-3.6,0,s,e()),t.box(-4.2,.4,s,-3.5,.48,s+1.8,"#2aa7a0",At.wood),t.box(-4.26,.48,s,-4.18,.98,s+1.8,"#2aa7a0",At.wood);for(let r of[.15,1.55])t.box(-4.2,0,s+r,-3.55,.4,s+r+.1,"#1c1b22")}return n.add(t.mesh()),n}function Lh(){let n=new we,t=new oe,e=Xs(31);Ir(t,16,900,-2.35,-600,900,"#1f86a8",At.sea),Ir(t,13,17.5,-2.1,-600,900,"#e2b877",At.sand);let i=60,s=150;t.still(),t.box(17,1.2,s-3,130,1.7,s+3,"#fffdf0",0);for(let o=20;o<130;o+=5)for(let c of[-2.4,2.4])t.tube([[o,-3,s+c],[o,1.3,s+c]],.18,"#3f5a6a",0,6);for(let o=20;o<130;o+=2.5)t.box(o,1.7,s-3,o+.12,2.8,s-2.9,"#fffdf0");t.box(17,2.7,s-3,130,2.82,s-2.9,"#fffdf0"),t.box(104,1.7,s-6,126,7,s+6,"#ffc9d6"),t.smooth([[11,7],[11,8],[8,11],[3,13],[.4,15]].map(([o,c])=>Array.from({length:16},(l,h)=>[115+Math.cos(h/16*6.2832)*o,c,s+Math.sin(h/16*6.2832)*o*.6])),"#2aa7a0"),t.box(48,1.7,s-2,54,5,s+2,"#ffdc00",At.stripe),t.tube([[72,1.7,s],[72,16,s]],[2.6,1.6],"#ff3d7f",0,14),t.tube([[72,16,s],[72,19.5,s]],[2.2,.1],"#ffdc00",0,14);for(let o=0;o<60;o++){let c=o*.42,l=15.5-o*.23,h=3.1+(15.5-l)*.06;t.box(72+Math.cos(c)*h-.5,l,s+Math.sin(c)*h-.5,72+Math.cos(c)*h+.5,l+.3,s+Math.sin(c)*h+.5,"#fffdf0")}Pr(t,e,-40,-20,40,320,6,90,1),n.add(t.mesh(!1));let r=new we;{let o=new oe;o.still();let c=12;for(let l of[-.7,.7]){o.tube(Array.from({length:33},(h,f)=>[Math.cos(f/32*6.28319)*c,Math.sin(f/32*6.28319)*c,l]),.16,"#fffdf0",0,5);for(let h=0;h<8;h++)o.tube([[0,0,l],[Math.cos(h*.7854)*c,Math.sin(h*.7854)*c,l]],.09,"#fffdf0",0,4)}for(let l=0;l<16;l++)o.ball(Math.cos(l*.3927)*c,Math.sin(l*.3927)*c-.9,0,.95,["#ff3d7f","#ffdc00","#2a9fd6","#fffdf0"][l%4],0,6);r.add(o.mesh(!1))}r.position.set(91,15,s),n.add(r),n.wheel=r;let a=new oe;a.still();for(let o of[-1.6,1.6])for(let c of[-1,1])a.tube([[91,15,s+o],[91+c*6,1.7,s+o]],.22,"#ff3d7f",0,6);return n.add(a.mesh(!1)),n}function Il(n=8,t=3){let e=Xs(t),i=[];for(let s=0;s<n;s++){let r=new we,a=new oe;a.still(),a.smooth([[.02,-.32],[.09,-.15],[.1,.05],[.07,.2],[.02,.32]].map(([o,c])=>Array.from({length:8},(l,h)=>[Math.cos(h/8*6.2832)*o,Math.sin(h/8*6.2832)*o,c])),"#fffdf0"),a.box(-.02,-.02,.3,.02,.02,.4,"#ffab2e"),r.add(a.mesh(!1)),r.w=[1,-1].map(o=>{let c=new oe;c.still();let l=[[0,0,.12],[0,0,-.1],[o*.42,.05,-.12],[o*.42,.05,.14]],h=[[o*.42,.05,.14],[o*.42,.05,-.12],[o*.85,0,-.25],[o*.88,0,-.1]];c.poly(l,"#cfd6de"),c.poly(h,"#4a4f5c");let f=c.mesh(!1);return r.add(f),f.s=o,f}),r.r=[e(),e(),e(),e()],i.push(r)}return i}var Dh={"0":{a:917,p:[540,-6,612,6,675,26,730,53,775,89,812,132,840,181,861,236,873,297,877,364,873,431,861,492,840,546,812,595,775,638,730,673,675,701,612,720,540,732,459,736,378,732,306,720,242,701,188,673,143,638,106,595,77,546,56,492,44,431,40,364,44,297,56,236,77,181,105,132,142,89,187,53,242,26,305,6,378,-6,459,-10,424,167,392,174,365,186,342,201,323,222,307,246,295,272,287,300,282,331,280,364,282,397,287,427,295,456,307,482,323,506,342,526,365,542,392,553,424,560,460,562,495,560,526,553,552,542,575,526,594,506,609,482,621,456,629,427,634,397,636,364,634,331,629,300,621,271,609,245,594,222,575,201,552,185,526,174,495,167,460,165],t:[29,49,50,48,49,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,50,51,47,48,29,29,31,33,33,35,37,37,39,1,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,29,29,51,52,46,47,29,29,33,37,37,1,5,5,9,13,13,17,21,21,25,29,29,52,53,45,46,29,21,29,53,44,45,29,21,53,54,43,44,29,21,54,55,42,43,29,21,55,56,42,29,37,21,56,57,41,42,37,21,57,58,40,41,37,13,21,58,79,40,37,13,58,59,78,79,37,13,59,60,77,78,37,13,60,61,76,77,37,13,61,62,75,76,37,13,62,63,75,37,5,13,63,64,74,75,5,13,64,65,73,74,5,5,13,65,72,73,5,5,65,66,71,72,5,5,66,67,70,71,5,5,67,68,69,70,5,5,68,69],r:[[0,40],[40,40]]},"1":{a:588,p:[224,736,224,734,221,731,217,726,213,721,207,714,201,707,193,699,184,692,174,684,164,677,152,671,137,664,119,658,96,653,70,648,40,643,47,603,53,562,57,519,60,474,62,428,103,439,139,455,168,476,192,501,209,530,209,185,185,185,157,186,124,186,87,188,46,189,46,0,575,0,575,189,556,188,533,187,506,187,476,186,442,185,442,736],t:[40,41,0,15,16,17,20,21,22,22,23,24,24,25,26,31,32,33,33,34,35,40,0,1,14,15,17,19,20,22,22,24,26,30,31,33,33,35,36,40,1,2,13,14,17,18,19,22,29,30,33,33,36,37,40,2,3,12,13,17,17,18,22,28,29,33,33,37,38,40,3,4,11,12,17,17,22,26,27,28,33,33,38,39,40,4,5,10,11,17,33,39,40,40,5,6,10,17,26,27,33,40,40,6,7,9,10,26,26,27,40,40,7,8,8,9,26,26,40,8],r:[[0,42]]},"2":{a:835,p:[306,183,321,191,337,198,353,204,370,210,388,216,408,222,431,229,456,237,483,245,487,246,492,247,499,249,507,252,517,255,527,257,536,260,544,263,551,266,556,268,588,283,617,298,644,313,667,327,689,341,707,354,724,369,740,384,753,400,765,417,774,435,781,454,787,475,790,497,791,520,790,541,785,561,778,582,767,602,754,622,737,641,717,658,693,675,667,690,637,704,603,715,567,724,527,731,484,735,438,736,388,734,340,730,297,722,256,710,219,696,185,679,154,659,127,638,104,614,85,588,68,559,56,530,47,499,42,467,40,434,88,431,136,428,185,423,235,418,285,412,284,419,283,425,282,432,282,439,282,445,283,465,287,483,294,500,303,515,316,529,330,541,347,550,367,557,389,561,414,562,436,561,456,559,474,555,489,549,501,542,511,533,519,524,525,513,528,501,529,488,527,477,522,466,513,455,500,444,484,434,464,422,442,410,416,397,388,384,356,370,332,359,310,349,291,340,275,332,262,324,223,299,187,273,155,247,126,219,102,191,81,161,65,129,53,95,46,59,44,21,45,0,760,0,760,19,761,39,763,60,766,82,769,105,773,128,777,150,783,172,789,194,795,215,718,206,628,198,528,190,415,182,291,175],t:[13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,60,61,61,62,63,63,64,65,68,69,70,103,104,105,105,106,107,107,108,109,109,110,111,111,112,113,113,114,115,115,116,117,117,118,119,119,120,121,130,131,132,12,13,15,15,17,19,19,21,23,23,25,27,27,29,31,31,33,35,35,37,39,39,41,43,43,45,47,47,49,51,51,53,55,55,57,59,59,61,63,63,65,66,67,68,70,103,105,107,107,109,111,111,113,115,115,117,119,119,121,122,129,130,132,11,12,15,15,19,23,23,27,31,31,35,39,39,43,47,47,51,55,55,59,63,63,66,67,67,70,71,103,107,111,111,115,119,119,122,123,128,129,132,10,11,15,15,23,31,31,39,47,47,55,63,63,67,71,102,103,111,119,123,124,127,128,132,10,15,31,63,71,72,101,102,111,119,124,125,126,127,132,9,10,31,63,72,73,100,101,111,119,125,126,126,132,133,8,9,31,63,73,74,100,111,119,119,126,133,7,8,31,63,74,75,99,100,119,119,133,134,6,7,31,63,75,76,98,99,119,119,134,135,5,6,31,63,76,77,97,98,119,119,135,136,4,5,31,63,77,78,97,119,136,3,4,31,63,78,79,96,97,136,2,3,31,47,63,79,96,136,0,1,2,31,47,79,80,96,0,1,47,80,81,96,1,31,47,81,82,95,96,31,47,82,83,94,95,31,47,83,84,93,94,31,47,84,85,92,93,31,47,85,86,91,92,31,47,86,87,90,91,31,31,47,87,89,90,31,31,87,88,88,89,31],r:[[0,137]]},"3":{a:881,p:[632,378,662,388,690,398,714,408,734,419,752,429,767,439,779,449,789,460,797,471,803,481,807,493,810,505,812,518,813,531,811,554,806,576,796,597,783,617,767,636,747,654,724,670,698,685,670,698,639,710,605,719,570,726,533,732,495,735,455,736,395,734,339,727,287,715,241,698,199,677,161,651,127,622,98,589,72,551,51,510,99,502,146,492,191,479,236,465,279,449,289,470,301,489,315,506,330,520,347,533,365,543,386,552,408,557,433,561,460,562,480,561,499,560,515,556,528,552,540,547,549,540,556,533,561,524,564,516,565,506,563,498,557,491,548,485,534,481,517,478,497,475,474,473,449,472,422,471,393,471,347,471,347,296,423,296,449,296,472,295,493,295,511,294,527,293,541,291,553,289,564,286,573,283,581,280,587,276,592,272,595,266,597,260,598,254,596,242,591,231,582,221,570,213,554,206,535,200,515,196,492,193,467,191,440,190,415,191,392,193,371,198,353,204,337,212,322,221,309,233,298,248,288,264,279,283,265,276,251,270,236,264,219,258,203,253,184,247,165,241,144,236,121,230,97,224,41,210,87,131,151,69,233,25,333,-1,450,-10,493,-9,534,-5,574,0,612,8,648,19,682,31,713,46,741,62,767,81,789,103,808,126,822,151,833,178,839,206,841,237,840,251,838,264,835,277,830,290,824,303,816,315,807,326,796,336,783,346,769,355,752,362,734,368,714,372,693,374,669,375,655,375,641,374,627,372,612,371,598,368],t:[163,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,43,44,45,74,75,76,111,112,113,121,122,123,123,124,125,125,126,127,127,128,129,129,130,131,131,132,133,133,134,135,135,136,137,137,138,139,139,140,141,141,142,143,143,144,145,145,146,147,147,148,149,149,150,151,151,152,153,153,154,155,155,156,157,157,158,159,159,160,161,161,162,163,163,1,3,3,5,7,7,9,11,11,13,15,15,17,19,19,21,23,23,25,27,27,29,31,31,33,35,35,37,39,42,43,45,73,74,76,110,111,113,121,123,125,125,127,129,129,131,133,133,135,137,137,139,141,141,143,145,145,147,149,149,151,153,153,155,157,157,159,161,163,3,7,7,11,15,15,19,23,23,27,31,31,35,39,41,42,45,72,73,76,109,110,113,120,121,125,125,129,133,133,137,141,141,145,149,149,153,157,157,161,163,163,7,15,15,23,31,31,39,40,40,41,45,71,72,76,109,113,114,119,120,125,125,133,141,141,149,157,31,40,45,70,71,76,108,109,114,118,119,125,141,157,163,31,45,46,69,70,76,108,114,115,117,118,125,31,46,47,68,69,76,107,108,115,116,117,125,31,47,48,67,68,76,107,115,116,31,48,49,66,67,76,106,107,116,31,49,50,66,76,77,106,116,125,31,50,51,65,66,77,105,106,125,31,51,52,65,77,78,104,105,125,31,52,53,65,78,79,103,104,125,31,53,54,65,79,80,102,103,125,15,31,54,65,80,81,101,102,125,15,54,55,65,81,82,100,101,125,15,55,56,64,65,82,99,100,125,15,56,57,64,82,83,98,99,125,15,57,58,64,83,84,97,98,125,15,58,59,64,84,85,97,125,141,15,59,60,64,85,86,96,97,141,15,60,61,64,86,87,95,96,141,15,61,62,64,87,88,94,95,141,15,62,63,64,88,89,93,94,141,163,15,63,63,64,89,92,93,141,163,63,89,91,92,141,141,163,89,90,91,141,141,89,90],r:[[0,164]]},"4":{a:924,p:[748,726,456,726,381,640,302,558,218,478,131,402,40,329,40,127,515,127,514,95,513,66,512,40,511,19,509,0,748,0,748,127,884,127,884,315,748,315,288,315,313,334,336,353,359,372,380,391,401,410,422,429,444,451,468,475,493,501,520,528,517,315],t:[7,19,20,20,21,22,22,23,24,24,25,26,26,27,28,30,19,7,12,13,14,15,16,17,18,0,1,5,6,7,7,20,22,22,24,26,26,28,29,30,7,8,11,12,14,15,17,18,4,5,7,7,22,26,29,30,8,10,11,14,15,18,1,3,4,7,7,26,29,9,10,14,14,15,1,2,3,7,8,9,14,1,2,7,29,8,14,1,7,29,29,14,1],r:[[0,19],[19,12]]},"5":{a:884,p:[459,510,422,507,387,502,354,495,323,486,333,542,401,542,462,542,517,541,566,541,609,541,648,540,689,538,731,537,774,535,818,532,818,726,116,726,114,688,110,648,106,606,100,562,94,515,86,468,78,422,69,378,60,335,51,293,282,293,291,306,301,318,313,328,328,337,344,346,362,352,380,357,399,361,419,363,439,364,469,363,496,360,520,354,541,347,558,337,572,326,583,313,591,300,595,285,597,270,595,255,590,242,581,229,569,218,553,209,534,201,513,195,491,191,466,188,440,187,415,188,393,190,373,194,354,199,338,207,323,215,310,226,299,238,288,253,279,269,257,261,235,254,211,247,186,239,161,232,135,225,110,219,86,214,62,210,40,206,62,162,90,123,122,90,159,62,202,40,248,22,296,8,348,-2,403,-8,460,-10,527,-7,589,1,645,14,695,33,740,58,777,88,806,125,827,168,840,218,844,275,842,301,838,326,830,350,819,373,806,395,789,415,768,434,745,451,719,466,690,480,657,491,622,500,583,506,542,510,498,511],t:[112,113,0,0,1,2,2,3,4,14,15,16,16,17,18,26,27,28,67,68,69,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,96,97,97,98,99,99,100,101,101,102,103,103,104,105,105,106,107,107,108,109,109,110,111,111,112,0,0,2,4,13,14,16,16,18,19,25,26,28,66,67,69,76,77,79,79,81,83,83,85,87,87,89,91,91,93,95,95,97,99,99,101,103,103,105,107,107,109,111,111,0,4,12,13,16,16,19,20,24,25,28,65,66,69,75,76,79,79,83,87,87,91,95,95,99,103,103,107,111,11,12,16,16,20,21,23,24,28,64,65,69,74,75,79,79,87,95,95,103,111,10,11,16,16,21,22,22,23,28,64,69,70,73,74,79,9,10,16,22,28,29,63,64,70,72,73,79,8,9,16,22,29,30,63,70,71,71,72,79,7,8,16,22,30,31,62,63,71,6,7,16,22,31,32,62,71,79,5,6,16,22,32,33,61,62,79,5,16,22,22,33,34,60,61,79,4,5,22,22,34,35,59,60,79,4,22,35,58,59,79,111,4,35,57,58,79,111,35,36,57,79,95,111,36,37,56,57,95,111,37,38,55,56,95,111,38,39,54,55,95,111,39,40,53,54,95,111,40,41,52,53,95,111,41,42,51,52,95,111,42,43,50,51,95,111,43,44,49,50,95,95,111,44,48,49,95,95,44,45,47,48,95,95,45,46,46,47,95],r:[[0,114]]},"6":{a:856,p:[499,495,466,491,434,485,402,476,371,465,340,451,313,434,287,414,264,390,244,364,244,367,244,371,244,373,245,376,245,378,252,409,263,437,277,462,295,484,317,503,342,518,369,530,398,539,429,544,463,546,486,545,511,543,537,539,564,534,593,528,620,520,645,511,668,501,688,491,705,479,725,509,747,539,769,567,791,594,815,620,758,662,693,694,620,717,540,731,452,736,380,732,313,720,253,701,199,673,152,638,111,594,80,542,58,482,44,414,40,338,42,298,48,261,57,225,71,190,89,158,109,128,134,100,161,76,191,54,225,35,260,18,298,6,338,-3,380,-8,424,-10,467,-9,509,-5,548,2,587,10,623,22,657,36,688,52,716,71,742,92,764,115,783,140,797,167,808,196,814,226,816,258,815,283,810,307,803,331,792,354,779,376,762,397,744,416,724,434,701,450,676,464,649,475,622,484,593,491,563,495,532,496,419,180,404,182,390,184,376,187,363,191,350,195,339,200,328,206,319,212,311,220,304,227,299,235,295,243,293,251,292,259,294,272,299,284,307,295,319,306,334,316,351,324,370,331,390,335,411,338,434,339,457,338,478,335,498,331,517,324,535,316,549,306,561,295,569,284,574,272,576,259,575,251,573,243,569,235,564,227,557,220,549,212,540,206,529,200,518,195,505,191,492,187,478,184,464,182,449,180,434,180],t:[56,114,115,113,114,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,97,98,98,99,0,0,1,2,2,3,4,4,5,6,6,7,8,33,34,35,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,115,116,112,113,56,56,58,60,60,62,64,64,66,68,68,70,72,72,74,76,76,78,80,80,82,84,84,86,88,88,90,92,92,94,96,96,98,0,0,2,4,4,6,8,32,33,35,37,38,40,40,42,44,44,46,48,48,50,52,52,54,56,56,116,117,111,112,56,56,60,64,64,68,72,72,76,80,80,84,88,88,92,96,96,0,4,4,8,9,31,32,35,36,37,40,40,44,48,48,52,56,56,117,118,110,111,56,56,64,72,72,80,88,88,96,4,30,31,35,35,36,40,56,118,119,109,110,56,88,4,9,29,30,35,35,40,48,56,119,120,108,109,56,28,29,35,56,120,121,107,108,56,27,28,35,56,121,122,106,107,56,27,35,48,105,106,56,26,27,48,104,105,56,25,26,48,103,104,56,24,25,48,103,56,72,23,24,48,102,103,72,22,23,48,101,102,72,21,22,48,100,101,72,20,21,48,149,100,72,19,20,48,148,149,72,18,19,48,147,148,72,17,18,48,146,147,72,16,17,48,145,146,72,15,16,48,144,145,72,14,15,48,143,144,72,13,14,48,142,143,72,12,13,48,141,142,72,11,12,48,140,141,72,10,11,48,139,140,72,9,10,48,138,139,72,9,48,56,137,138,72,9,56,122,136,137,72,9,122,123,135,136,72,9,123,124,135,72,88,88,9,124,134,135,88,88,124,125,133,134,88,88,125,126,132,133,88,88,126,127,131,132,88,88,127,128,130,131,88,88,128,129,129,130,88],r:[[0,100],[100,50]]},"7":{a:777,p:[109,533,187,535,275,537,372,539,478,539,410,432,347,324,289,216,237,108,191,0,461,0,507,120,561,240,621,360,689,479,764,598,764,727,40,727,40,529],t:[17,18,0,4,5,6,6,7,8,8,9,10,14,15,16,16,17,0,4,6,8,8,10,11,13,14,16,16,0,1,4,8,11,12,13,16,16,1,2,4,11,12,16,2,3,4,12,16,16,3,4],r:[[0,19]]},"8":{a:876,p:[722,403,742,414,759,425,774,437,787,449,797,462,805,477,810,494,814,513,815,534,813,558,808,581,800,604,787,625,772,645,753,663,731,680,705,695,676,708,644,720,609,730,570,737,529,743,486,746,439,747,392,746,348,743,307,737,268,730,233,720,200,708,171,695,145,680,123,663,104,645,89,625,76,604,68,581,63,558,61,534,62,514,65,495,71,478,79,463,89,450,101,437,115,425,131,414,150,403,171,392,147,381,126,369,107,354,89,337,75,318,62,297,52,278,46,258,41,238,40,219,44,174,57,135,78,100,107,70,145,46,190,26,242,10,301,-1,367,-8,439,-10,511,-8,576,-1,635,10,686,26,732,46,769,70,798,100,819,135,832,174,836,219,835,231,834,244,831,257,826,270,821,284,814,297,806,310,797,323,787,335,775,347,762,358,748,368,733,377,717,385,700,392,419,452,398,454,378,458,360,463,344,471,330,479,319,488,311,499,307,511,305,524,307,537,311,548,319,559,330,568,344,577,360,584,378,589,398,593,419,595,441,596,463,595,484,593,503,589,521,584,537,577,551,568,562,559,570,548,574,537,576,524,574,511,570,500,562,489,551,480,538,471,521,464,504,458,484,454,463,452,441,451,419,172,398,174,378,178,360,183,344,191,330,199,319,208,311,219,307,231,305,244,307,257,311,268,319,279,330,288,344,297,360,304,378,309,398,313,419,315,441,316,463,315,484,313,503,309,521,304,537,297,551,288,562,279,570,268,574,257,576,244,574,231,570,220,562,209,551,200,538,191,521,184,504,178,484,174,463,172,441,171],t:[39,104,105,103,104,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,144,143,144,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,105,106,102,103,39,39,41,43,43,45,47,49,51,53,53,55,57,57,144,145,142,143,58,58,60,62,62,64,66,66,68,70,70,72,74,74,76,78,78,80,82,82,84,86,86,88,90,90,92,94,94,1,3,3,5,7,7,9,11,11,13,15,15,17,19,19,21,23,23,25,27,27,29,31,31,33,35,35,37,39,39,106,107,101,102,39,39,43,47,49,53,57,57,145,146,141,142,58,58,62,66,66,70,74,74,78,82,82,86,90,94,3,7,7,11,15,15,19,23,23,27,31,31,35,39,39,107,108,100,101,39,39,47,49,49,57,146,140,141,58,58,66,74,74,82,90,94,7,15,15,23,31,31,39,108,99,100,39,39,49,146,139,140,58,74,90,94,31,108,109,98,99,39,39,146,147,138,139,58,31,109,110,97,98,39,39,147,148,137,138,58,31,110,111,97,39,148,136,137,58,31,111,112,96,97,148,136,58,74,15,31,112,95,96,148,135,136,74,15,112,113,134,95,148,174,135,74,15,113,114,133,134,148,173,174,74,15,114,115,132,133,148,172,173,74,15,115,116,131,132,148,171,172,74,15,116,117,130,131,148,170,171,74,15,117,118,129,130,148,169,170,74,15,118,119,128,129,148,168,169,74,15,119,120,128,148,149,167,168,74,15,120,121,128,149,150,166,167,74,94,15,121,127,128,150,165,166,74,94,121,122,127,150,151,164,165,74,94,122,123,127,151,152,163,164,74,74,94,123,127,152,153,162,163,74,74,123,124,127,153,154,162,74,124,126,127,154,161,162,124,126,154,155,160,161,124,126,155,156,160,124,125,126,156,157,159,160,125,125,126,157,158,159,125,125,157,158],r:[[0,95],[95,40],[135,40]]},"9":{a:856,p:[388,735,347,731,307,724,268,715,232,703,198,689,167,671,139,652,114,630,92,605,73,578,59,549,48,518,42,484,40,449,41,424,46,401,53,378,64,356,77,336,93,316,111,299,131,283,154,268,179,256,206,246,233,237,262,232,293,228,324,227,357,228,389,232,421,239,453,248,485,260,515,274,543,292,569,312,592,336,612,362,612,359,612,355,612,353,611,350,611,348,604,317,593,289,579,264,561,242,539,224,514,208,487,196,458,187,427,182,393,180,369,181,344,183,318,186,290,191,262,198,235,205,210,214,187,224,168,235,151,247,131,217,109,187,87,159,65,132,41,106,98,64,163,32,236,9,316,-5,404,-10,477,-6,543,6,603,25,657,53,705,89,745,132,776,184,798,244,812,312,816,388,814,428,808,465,799,501,785,536,768,568,747,598,722,626,695,650,665,672,632,692,596,708,558,720,518,729,476,734,432,736,399,385,378,388,358,393,339,399,322,408,307,418,295,429,287,441,282,453,280,467,282,480,287,493,295,504,307,515,322,525,339,534,358,540,378,545,399,548,422,549,445,548,466,545,487,540,505,534,523,525,537,515,549,504,557,493,562,480,564,467,563,458,561,450,557,442,552,434,545,426,536,419,527,412,516,406,505,400,493,396,479,391,466,388,452,386,437,384,422,384],t:[14,109,110,108,109,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,63,64,65,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,97,98,98,99,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,110,111,107,108,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,34,36,38,62,63,65,67,68,70,70,72,74,74,76,78,78,80,82,82,84,86,86,88,90,90,92,94,94,96,98,98,0,2,2,4,6,6,8,10,10,12,14,14,111,112,106,107,14,14,18,22,22,26,30,30,34,38,61,62,65,66,67,70,70,74,78,78,82,86,86,90,94,94,98,2,2,6,10,10,14,112,105,106,14,14,22,30,30,38,39,60,61,65,65,66,70,78,86,94,94,2,10,10,112,113,104,105,14,59,60,65,65,70,78,10,113,114,103,104,14,58,59,65,94,10,114,102,103,14,57,58,65,94,114,115,101,102,14,57,65,78,94,115,116,101,14,30,56,57,78,94,116,117,100,101,30,55,56,78,94,117,118,144,100,30,54,55,78,94,118,119,143,144,30,53,54,78,94,119,120,142,143,30,52,53,78,94,120,121,141,142,30,51,52,78,94,121,122,140,141,30,50,51,78,94,122,123,139,140,30,49,50,78,94,123,124,138,139,30,48,49,78,94,124,125,137,138,30,47,48,78,94,125,126,136,137,30,46,47,78,94,126,127,135,136,30,45,46,78,94,127,128,134,135,30,44,45,78,94,128,129,134,30,39,43,44,78,94,129,130,133,134,39,42,43,78,94,130,131,132,133,39,41,42,78,131,132,39,40,41,78,94,131,39,39,40,78,78,94,39],r:[[0,100],[100,45]]},A:{a:943,p:[648,726,280,726,0,0,251,0,301,143,620,143,632,110,644,79,654,50,663,24,671,0,930,0,384,369,407,431,428,486,446,534,461,574,485,509,501,467,517,425,532,383,548,341,563,299,358,299],t:[2,23,12,16,17,18,22,23,2,2,3,4,9,10,11,1,2,12,16,18,19,22,2,4,8,9,11,1,12,13,22,4,5,7,8,11,1,13,14,21,22,5,6,7,11,1,14,15,21,5,6,6,11,0,1,15,16,21,6,0,0,1,16,20,21,0,0,16,19,19,20,0],r:[[0,12],[12,12]]},B:{a:894,p:[665,373,699,387,728,402,752,419,772,438,787,457,799,478,807,499,812,522,814,546,813,569,809,591,803,610,795,629,785,645,771,660,754,673,734,685,710,696,684,705,653,712,618,718,579,722,536,724,488,725,275,725,40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,490,0,544,1,594,4,638,10,678,17,712,27,742,38,768,51,790,66,809,82,823,101,834,120,843,142,849,165,853,190,854,216,845,268,818,309,772,338,708,355,626,361,275,284,467,284,495,284,519,282,539,280,556,277,570,273,580,267,588,261,593,253,597,245,598,235,598,227,596,220,594,214,590,208,586,204,581,199,574,195,566,192,557,190,547,188,535,186,521,185,505,184,487,183,467,183,275,183,490,543,509,541,527,540,541,537,553,534,562,529,569,524,574,517,577,510,578,501,577,490,574,481,569,473,562,466,554,461,542,457,528,454,511,452,490,450,467,450,275,450,275,543,467,543],t:[106,29,30,33,34,85,84,85,34,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,28,29,106,105,106,30,32,33,85,83,84,34,34,35,37,37,39,41,41,43,45,45,47,49,49,51,53,53,55,57,57,1,3,3,5,7,7,9,11,11,13,15,15,17,19,19,21,23,23,25,27,27,28,106,104,105,30,31,32,85,82,83,34,34,37,41,41,45,49,49,53,57,57,3,7,7,11,15,15,19,23,27,106,107,104,30,31,31,85,58,81,82,34,34,41,49,57,7,15,15,23,27,27,107,108,103,104,31,31,58,59,81,34,49,15,27,108,102,103,31,31,59,60,80,81,49,15,108,86,102,31,60,79,80,49,15,86,87,101,102,60,78,79,49,15,87,88,100,101,60,77,78,49,15,88,89,99,100,60,76,77,49,15,89,90,98,99,60,75,76,49,15,90,91,97,98,60,74,75,49,15,91,92,97,60,61,73,74,49,15,92,93,96,97,61,72,73,49,15,93,94,96,61,62,71,72,49,57,15,94,96,62,63,70,71,49,57,94,95,96,63,64,69,70,49,57,95,96,96,64,65,68,69,49,57,96,65,67,68,49,49,57,65,66,67,49,49,65,66],r:[[0,58],[58,28],[86,23]]},C:{a:943,p:[534,-8,587,-2,638,7,687,21,735,38,779,60,818,88,851,122,879,162,902,207,853,229,807,249,765,269,727,288,692,306,682,283,669,263,655,246,639,231,620,219,599,209,575,201,549,195,520,192,488,191,449,193,413,199,382,209,356,223,334,242,315,263,301,287,291,313,285,341,283,372,285,401,291,427,300,452,313,475,330,497,351,515,375,529,404,539,437,545,473,547,499,546,525,543,550,537,575,530,601,520,624,508,645,494,663,477,679,458,692,437,739,461,784,482,826,500,866,516,903,530,852,608,784,669,699,712,598,738,480,747,394,743,318,730,252,710,195,680,147,643,108,598,79,548,57,491,44,429,40,360,44,292,57,231,79,176,108,128,147,86,195,51,252,25,318,5,394,-6,480,-10],t:[83,84,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,13,14,15,53,54,55,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,0,0,2,4,4,6,8,8,10,11,12,13,15,52,53,55,57,58,60,60,62,64,64,66,68,68,70,72,72,74,76,76,78,80,80,82,0,0,4,8,8,11,12,12,15,16,51,52,55,56,57,60,60,64,68,68,72,76,76,80,0,0,8,12,12,16,17,50,51,55,55,56,60,0,12,17,49,50,55,0,17,18,49,55,60,0,18,19,48,49,60,0,19,20,47,48,60,0,20,21,46,47,60,0,21,22,45,46,60,0,22,23,44,45,60,0,23,24,43,44,60,0,24,25,43,60,68,76,0,25,42,43,68,76,25,26,41,42,68,76,26,27,40,41,68,76,27,28,39,40,68,76,28,29,38,39,68,76,29,30,37,38,68,76,30,31,36,37,68,76,31,32,35,36,68,68,76,32,34,35,68,68,32,33,33,34,68],r:[[0,85]]},D:{a:893,p:[283,737,212,735,148,733,91,731,40,727,43,653,45,580,47,508,48,437,48,368,48,299,47,228,45,154,43,79,40,1,78,1,115,0,152,0,189,0,226,0,263,0,299,0,335,0,371,0,407,0,464,2,516,7,566,16,611,29,653,46,691,65,725,88,755,114,781,142,803,174,821,208,835,245,845,284,851,325,853,368,851,413,846,456,837,495,825,532,810,566,789,596,764,624,734,650,698,672,657,692,610,708,557,721,498,730,432,735,360,737,290,532,311,534,336,536,365,537,398,538,435,538,469,536,498,530,522,521,542,508,558,491,569,471,578,449,585,424,589,397,590,368,589,338,585,310,579,285,570,263,559,244,544,228,524,215,499,206,470,201,435,199,290,199],t:[12,81,55,80,81,12,13,14,15,15,16,17,17,18,19,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,0,0,1,2,2,3,4,11,12,55,79,80,12,12,13,15,15,17,19,22,23,25,25,27,29,29,31,33,33,35,37,37,39,41,41,43,45,45,47,49,49,51,53,53,0,2,2,4,5,10,11,55,79,12,15,15,19,20,21,22,25,25,29,33,33,37,41,41,45,49,49,53,2,2,5,6,9,10,55,78,79,15,15,20,21,21,25,33,33,41,49,49,2,6,8,9,55,77,78,15,15,21,33,49,6,7,7,8,55,77,15,33,49,7,55,76,77,33,49,55,56,75,76,33,49,56,57,74,75,33,49,57,58,73,74,33,49,58,59,72,73,33,49,59,60,71,72,33,49,60,61,70,71,33,49,61,62,69,70,33,49,62,63,68,69,33,49,63,64,67,68,33,49,64,65,66,67,33,33,49,65,65,66,33],r:[[0,55],[55,27]]},E:{a:867,p:[297,287,322,288,350,288,382,288,418,288,482,288,547,287,613,286,679,284,747,282,747,454,679,452,613,450,547,449,482,448,418,448,382,448,350,448,322,448,297,449,276,449,276,545,817,545,817,726,40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,817,0,817,25,817,49,818,71,818,91,819,110,819,127,821,144,822,161,824,178,827,194,750,191,657,188,547,186,420,184,276,183,276,287],t:[8,9,10,21,22,23,23,24,25,33,34,35,44,45,46,7,8,10,21,23,25,32,33,35,43,44,46,6,7,10,20,21,25,31,32,35,42,43,46,5,6,10,20,25,26,31,35,36,41,42,46,4,5,10,20,26,27,31,36,37,40,41,46,3,4,10,20,27,28,31,37,38,39,40,46,2,3,10,19,20,28,38,39,46,1,2,10,18,19,28,38,46,47,0,1,10,17,18,28,38,47,48,51,0,10,16,17,28,38,48,49,51,10,11,15,16,28,38,49,50,51,11,12,14,15,28,31,38,50,51,12,13,13,14,28,30,31,50,51,13,28,29,30,50,50,51,28,28,29,50],r:[[0,52]]},F:{a:860,p:[40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,276,0,276,249,295,249,317,250,342,250,371,250,403,250,483,250,561,249,638,247,713,246,787,243,787,439,714,437,642,435,571,434,500,433,429,433,390,433,356,433,325,433,298,434,276,434,276,539,820,539,820,726],t:[35,36,0,9,10,11,21,22,23,34,35,0,8,9,11,20,21,23,33,34,0,7,8,11,19,20,23,33,0,1,6,7,11,18,19,23,33,1,2,5,6,11,17,18,23,33,2,3,4,5,11,16,17,23,33,3,4,4,11,12,15,16,23,32,33,4,4,12,13,14,15,23,31,32,4,4,13,14,14,23,24,30,31,4,14,24,25,29,30,4,14,25,26,28,29,4,14,26,27,27,28,4,4,14,27],r:[[0,37]]},G:{a:919,p:[647,252,635,240,622,229,607,220,592,213,576,207,558,202,541,199,524,196,506,195,488,194,449,196,413,202,382,212,356,225,334,243,315,264,301,287,291,313,285,341,283,372,285,401,291,427,300,452,313,475,330,497,351,515,375,529,404,539,437,545,473,547,496,546,518,544,540,540,562,535,583,528,603,519,623,509,641,497,658,484,674,469,699,483,748,509,790,531,825,549,854,564,875,575,846,608,815,638,782,664,746,686,708,705,667,720,624,732,578,740,530,745,480,747,394,743,318,730,252,710,195,680,147,643,108,598,79,548,57,491,44,429,40,360,42,316,47,275,56,236,68,199,85,164,104,132,126,103,150,77,177,55,208,35,240,19,274,6,310,-3,348,-8,387,-10,430,-8,470,-3,508,7,543,19,575,36,604,56,629,81,650,109,668,141,682,177,703,0,879,0,879,414,452,414,452,252],t:[95,96,0,39,40,41,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,94,95,0,38,39,41,44,45,47,47,49,51,51,53,55,55,57,59,59,61,63,63,65,67,67,69,71,71,73,75,75,77,79,79,81,83,83,85,87,87,89,91,91,93,94,94,0,1,37,38,41,43,44,47,47,51,55,55,59,63,63,67,71,71,75,79,79,83,87,91,94,1,36,37,41,42,43,47,47,55,63,63,71,79,79,87,91,91,1,2,35,36,41,41,42,47,79,91,2,35,41,47,79,2,3,34,35,47,79,3,4,33,34,47,79,4,5,32,33,47,79,5,6,31,32,47,79,6,7,30,31,47,79,7,8,29,30,47,79,8,9,29,47,63,79,9,10,28,29,63,79,10,11,27,28,63,79,11,12,26,27,63,79,12,13,25,26,63,79,13,14,24,25,63,79,14,15,23,24,63,79,15,16,22,23,63,63,79,16,21,22,63,63,16,17,20,21,63,63,17,18,19,20,63,63,18,19],r:[[0,97]]},H:{a:918,p:[643,454,275,454,275,726,40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,275,0,275,272,643,272,643,0,878,0,875,69,874,139,872,212,871,286,871,363,871,440,872,514,874,587,875,657,878,726,643,726],t:[28,29,0,1,2,3,12,13,14,16,17,18,27,28,0,1,3,4,11,12,14,16,18,19,26,27,0,1,4,5,10,11,14,16,19,20,25,26,0,1,5,6,9,10,14,16,20,21,24,25,0,1,6,7,8,9,14,16,21,22,23,24,0,0,1,7,7,8,14,15,16,22,22,23,0,7,14,15,15,22,0,0,7,15],r:[[0,30]]},I:{a:661,p:[40,726,40,527,84,529,123,531,158,532,189,533,215,534,215,192,189,193,158,194,123,195,84,197,40,199,40,0,621,0,621,199,576,197,536,195,501,194,471,193,445,192,445,534,470,533,501,532,536,531,576,529,621,527,621,726],t:[26,27,0,0,1,2,11,12,13,13,14,15,25,26,0,0,2,3,10,11,13,13,15,16,24,25,0,0,3,4,9,10,13,13,16,17,23,24,0,0,4,5,8,9,13,13,17,18,22,23,0,0,5,6,7,8,13,13,18,19,21,22,0,13,19,20,21,0,6,7,13,20,20,21,6,6,7,20],r:[[0,28]]},J:{a:884,p:[592,680,595,629,597,575,598,516,598,453,598,377,596,343,592,313,585,288,575,267,562,250,546,237,526,226,503,219,476,214,445,213,413,214,381,218,347,225,313,233,279,245,244,260,207,279,169,302,130,329,89,360,86,333,83,307,80,282,76,258,71,235,66,212,60,189,54,165,47,141,40,116,72,94,107,75,143,56,181,40,221,25,262,12,305,3,349,-4,395,-9,442,-10,521,-6,591,6,652,25,704,53,748,89,782,131,809,181,829,239,840,303,844,374,844,727,589,727],t:[56,57,0,24,25,26,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,0,1,23,24,26,33,34,36,36,38,40,40,42,44,44,46,48,48,50,52,52,54,56,56,1,2,22,23,26,32,33,36,36,40,44,44,48,52,52,56,2,21,22,26,31,32,36,36,44,52,52,2,3,21,26,27,30,31,36,52,3,4,20,21,27,29,30,36,52,4,5,19,20,27,28,29,36,52,5,6,19,27,28,52,6,7,18,19,28,52,7,8,18,28,36,52,8,9,17,18,36,52,9,10,16,17,36,52,10,11,15,16,36,52,11,12,14,15,36,52,12,13,13,14,36,36,52,13],r:[[0,58]]},K:{a:916,p:[847,36,817,73,785,114,752,156,718,201,683,246,650,290,619,333,589,374,560,414,875,726,551,726,516,679,472,626,419,567,358,503,289,433,289,726,40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,289,0,289,144,406,260,447,194,483,134,514,82,541,38,562,0,876,0],t:[36,37,0,9,10,11,16,17,18,27,28,29,35,36,0,9,11,12,16,18,19,26,27,29,34,35,0,9,12,13,16,19,20,25,26,29,33,34,0,9,13,14,16,20,21,24,25,29,32,33,0,8,9,14,16,21,22,23,24,29,31,32,0,7,8,14,16,22,23,23,29,30,31,0,1,6,7,14,16,23,30,31,1,2,5,6,14,15,16,30,31,2,3,4,5,14,14,15,30,31,3,4,14,30,31,31,4,14],r:[[0,38]]},L:{a:804,p:[40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,745,0,745,26,745,50,746,73,747,94,748,114,750,133,752,152,755,172,759,192,764,212,684,209,596,207,500,205,396,203,284,202,284,726],t:[26,27,0,9,10,11,20,21,22,26,0,1,8,9,11,19,20,22,26,1,2,7,8,11,18,19,22,26,2,3,6,7,11,17,18,22,26,3,4,16,17,22,26,4,5,15,16,22,26,5,6,14,15,22,26,6,11,13,14,22,25,26,11,12,13,22,24,25,11,11,12,22,23,24,11,11,22,23],r:[[0,28]]},M:{a:1093,p:[545,253,458,726,118,726,40,0,299,0,314,514,416,0,678,0,778,518,794,0,1053,0,975,726,621,726],t:[2,3,4,5,6,7,8,9,10,2,4,5,8,10,11,1,2,5,8,11,12,0,1,5,7,8,12,0,5,7,7,12,0],r:[[0,13]]},N:{a:919,p:[651,164,408,725,40,725,43,648,45,574,47,502,48,431,48,363,48,294,47,224,45,151,43,77,40,0,297,0,279,546,521,0,879,0,876,69,875,139,873,212,872,286,872,363,872,439,873,514,875,586,876,656,879,725,634,725],t:[26,27,0,1,2,3,11,12,13,15,16,17,25,26,0,1,3,4,10,11,13,15,17,18,24,25,0,1,4,5,9,10,13,15,18,19,23,24,0,1,5,6,8,9,13,15,19,20,22,23,0,1,6,7,7,8,13,15,20,21,21,22,0,7,13,14,15,21,0,1,7,14,14,15,0,0,1,14],r:[[0,28]]},O:{a:971,p:[573,-6,651,6,718,26,776,53,824,89,863,132,892,181,914,237,927,300,931,369,927,437,914,499,892,555,862,604,824,647,776,683,718,711,650,731,572,743,485,747,398,743,321,731,253,711,195,683,148,647,109,604,79,555,57,499,44,437,40,369,44,300,57,238,79,182,109,133,148,90,196,54,254,26,321,6,398,-6,485,-10,443,196,407,201,375,209,348,222,326,237,308,256,295,279,285,305,279,335,277,369,279,402,285,432,295,458,308,481,326,500,348,515,375,528,407,536,443,541,485,543,527,541,564,536,596,528,623,515,645,500,663,481,676,458,686,432,692,402,694,369,692,335,686,305,676,278,663,255,645,237,623,221,596,209,564,201,527,196,485,194],t:[29,49,50,48,49,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,50,51,47,48,29,29,31,33,33,35,37,37,39,1,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,29,29,51,52,46,47,29,29,33,37,37,1,5,5,9,13,13,17,21,21,25,29,29,52,53,45,46,29,21,29,53,44,45,29,21,53,54,43,44,29,21,54,55,43,29,37,21,55,56,42,43,37,21,56,57,41,42,37,13,21,57,40,41,37,13,57,58,79,40,37,13,58,59,78,79,37,13,59,60,77,78,37,13,60,61,76,77,37,13,61,62,75,76,37,13,62,63,74,75,37,13,63,64,74,37,5,13,64,65,73,74,5,13,65,66,72,73,5,5,13,66,71,72,5,5,66,67,70,71,5,5,67,68,69,70,5,5,68,69],r:[[0,40],[40,40]]},P:{a:889,p:[40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,286,0,286,176,494,176,546,177,594,182,637,188,675,198,709,211,738,225,764,242,786,262,804,283,818,307,829,332,838,360,844,390,848,422,849,456,846,505,837,549,821,589,799,624,771,655,735,680,689,700,634,714,569,722,494,725,286,725,286,527,424,527,456,527,485,526,510,525,532,523,551,521,566,518,580,515,591,510,600,505,608,499,613,491,617,483,621,473,622,462,623,449,622,436,620,425,617,415,612,406,607,399,599,393,589,387,578,382,564,379,549,376,530,373,509,371,484,370,456,369,424,369,286,369],t:[72,4,5,9,10,11,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,39,0,1,3,4,72,71,72,5,8,9,11,12,14,16,16,18,20,20,22,24,24,26,28,28,30,32,32,34,36,36,38,39,39,1,2,2,3,72,70,71,5,7,8,11,12,16,20,20,24,28,28,32,36,36,39,2,2,72,40,70,5,6,6,7,11,12,20,28,36,2,40,69,70,6,6,11,12,36,40,41,68,69,6,36,41,42,67,68,6,36,42,43,66,67,6,36,43,44,66,6,12,36,44,45,65,66,12,36,45,46,64,65,12,36,46,47,63,64,12,28,36,47,62,63,12,28,47,48,62,12,28,28,48,49,61,62,28,28,49,50,60,61,28,28,50,51,59,60,28,28,51,52,58,59,28,28,52,53,57,58,28,28,53,54,56,57,28,28,54,55,55,56,28],r:[[0,40],[40,33]]},Q:{a:971,p:[927,437,914,499,892,555,862,604,824,647,776,683,718,711,650,731,572,743,485,747,398,743,321,731,253,711,195,683,148,647,109,604,79,555,57,499,44,437,40,369,43,308,54,252,70,201,94,154,125,113,162,77,207,48,260,24,320,6,388,-5,421,-48,456,-89,495,-128,536,-165,579,-200,621,-164,659,-130,695,-100,727,-72,755,-48,727,-38,700,-28,675,-18,651,-8,628,2,737,34,822,87,883,161,919,254,931,369,443,196,407,201,375,209,348,222,326,237,308,256,295,279,285,305,279,335,277,369,279,402,285,432,295,458,308,481,326,500,348,515,375,528,407,536,443,541,485,543,527,541,564,536,596,528,623,515,645,500,663,481,676,458,686,432,692,402,694,369,692,335,686,305,676,278,663,255,645,237,623,221,596,209,564,201,527,196,485,194],t:[19,59,60,58,59,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,38,39,40,44,45,46,46,47,48,48,49,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,60,57,58,19,19,21,23,23,25,27,29,31,33,33,35,36,37,38,40,44,46,48,48,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,60,61,56,57,19,19,23,27,29,33,36,36,37,40,44,48,2,2,6,10,10,14,18,18,61,62,55,56,19,19,27,29,29,36,40,10,18,62,54,55,19,29,40,41,10,62,63,53,54,19,29,41,42,10,63,64,53,19,29,29,42,43,10,64,65,52,53,29,29,43,44,10,65,66,51,52,29,10,66,67,50,51,29,10,67,68,89,50,29,10,68,69,88,89,29,2,10,69,87,88,29,2,69,70,86,87,29,2,70,71,85,86,29,2,71,72,84,85,29,2,72,73,84,29,44,2,73,74,83,84,44,2,74,75,82,83,44,2,75,76,81,82,44,2,76,77,80,81,44,2,77,78,80,44,2,2,78,79,79,80,2],r:[[0,50],[50,40]]},R:{a:883,p:[840,527,830,565,814,601,792,632,763,660,726,683,679,702,623,715,557,722,481,725,276,725,40,726,43,649,45,575,47,502,48,432,48,363,48,294,47,224,45,151,43,77,40,0,276,0,276,232,423,232,459,175,491,123,519,76,542,36,562,0,834,0,672,225,670,229,667,233,663,238,660,244,655,250,694,262,728,277,757,294,781,314,801,337,816,362,828,389,836,419,841,450,843,484,444,533,473,532,499,531,522,530,541,528,557,526,572,523,584,519,593,516,601,511,607,506,611,500,614,493,616,485,617,477,616,468,614,460,611,453,606,447,600,442,592,437,582,433,570,430,556,427,540,425,520,423,498,421,472,420,443,419,411,419,276,419,276,533,411,533],t:[77,15,16,20,21,22,28,29,30,31,32,33,33,34,35,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,0,1,1,2,3,3,4,5,5,6,7,7,8,9,10,11,12,14,15,77,76,77,16,19,20,22,27,28,30,31,33,35,36,38,40,40,42,44,44,46,1,1,3,5,5,7,9,9,10,12,13,14,77,75,76,16,18,19,22,26,27,30,31,35,36,36,40,44,44,1,5,5,9,12,12,13,77,74,75,16,17,18,22,25,26,30,36,44,5,12,77,78,73,74,16,16,17,22,24,25,30,5,12,78,72,73,16,16,22,23,24,30,31,5,78,79,71,72,16,16,23,24,24,31,36,5,79,47,71,16,24,5,47,48,70,71,24,5,48,49,69,70,24,5,49,50,68,69,24,5,50,51,67,68,24,5,51,52,66,67,24,5,52,53,65,66,24,5,53,54,65,24,36,5,54,55,64,65,36,5,55,56,63,64,36,5,56,57,62,63,36,5,57,58,61,62,36,5,58,59,60,61,36,5,59,60,60,36,5],r:[[0,47],[47,33]]},S:{a:924,p:[78,68,117,52,159,38,202,25,247,15,293,6,338,-1,384,-6,428,-9,473,-10,552,-8,622,0,684,12,737,29,782,52,819,79,847,113,868,154,880,200,884,253,880,291,869,325,849,354,823,380,788,402,745,419,693,433,631,442,560,448,480,450,447,451,418,452,391,455,368,459,349,465,332,471,319,478,310,485,305,494,303,503,304,512,308,520,315,528,324,534,336,540,352,544,372,548,398,550,428,552,464,552,497,551,531,548,567,542,606,534,646,525,685,513,720,500,751,487,778,472,800,456,802,460,804,466,806,472,808,478,810,486,823,523,835,557,847,590,859,619,871,647,835,665,797,681,758,695,716,708,674,720,630,729,587,736,544,742,502,745,460,746,391,743,328,736,269,723,216,705,169,682,129,654,97,619,75,580,61,534,57,483,61,447,72,415,90,388,116,365,149,346,190,330,241,318,300,310,368,305,445,303,512,301,564,293,601,281,624,264,631,242,630,235,626,229,619,223,609,216,597,211,581,205,562,201,539,198,511,197,480,196,447,197,413,200,378,204,342,211,305,219,268,229,233,240,200,253,169,267,140,283,132,260,123,239,114,218,105,199,97,181,87,163,77,145,65,126,53,106,40,86],t:[133,134,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,58,59,60,60,61,62,62,63,64,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,97,98,123,124,125,132,133,0,0,2,4,4,6,8,8,10,12,12,14,16,16,18,20,20,22,24,24,26,28,57,58,60,60,62,64,67,68,70,70,72,74,74,76,78,78,80,82,82,84,86,86,88,90,90,92,94,94,96,98,122,123,125,131,132,0,0,4,8,8,12,16,16,20,24,24,28,30,57,60,64,66,67,70,70,74,78,78,82,86,86,90,94,94,98,99,121,122,125,130,131,0,0,8,16,16,24,30,56,57,64,65,66,70,70,78,86,86,94,99,120,121,125,129,130,0,16,30,31,55,56,64,64,65,70,86,99,100,119,120,125,128,129,0,16,31,32,54,55,64,86,100,101,119,125,126,127,128,0,16,32,33,53,54,64,86,101,102,118,119,126,126,127,0,16,33,34,53,64,70,117,118,126,126,0,16,16,34,35,52,53,70,117,126,16,16,35,36,51,52,70,116,117,16,50,51,70,115,116,16,49,50,70,114,115,16,48,49,70,113,114,16,47,48,70,112,113,16,46,47,70,111,112,16,45,46,70,110,111,16,45,70,86,109,110,16,44,45,86,108,109,16,43,44,86,107,108,16,42,43,86,106,107,16,41,42,86,105,106,16,40,41,86,104,105,16,39,40,86,103,104,16,38,39,86,102,103,16,37,38,86,102,16,36,36,37,86,86,102,36],r:[[0,135]]},T:{a:939,p:[40,726,40,516,102,518,163,519,224,521,284,521,344,522,344,0,594,0,594,522,654,521,714,521,775,519,837,518,899,516,899,726],t:[14,15,0,0,1,2,6,7,8,13,14,0,0,2,3,6,8,9,12,13,0,0,3,4,11,12,0,0,4,5,10,11,0,0,5,6,9,10,0,0,6,9],r:[[0,16]]},U:{a:920,p:[632,329,631,312,629,297,627,283,625,270,620,258,613,247,604,236,592,226,577,216,559,207,538,200,512,195,484,192,451,191,421,192,395,195,372,200,352,206,337,215,323,225,313,235,304,245,298,256,295,267,292,278,290,291,289,305,288,321,288,338,288,727,40,727,40,322,43,265,53,212,70,164,94,120,125,82,166,49,218,23,283,5,360,-6,448,-10,536,-6,613,5,679,25,735,51,780,86,815,126,843,171,863,220,875,272,880,329,880,727,632,727,632,347],t:[29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,28,29,31,31,33,35,35,37,39,39,41,43,43,45,47,47,49,51,51,53,55,27,28,31,31,35,39,39,43,47,47,51,55,26,27,31,47,55,0,25,26,31,47,0,1,24,25,31,47,1,2,23,24,31,47,2,3,23,31,39,47,3,4,22,23,39,47,4,5,21,22,39,47,5,6,20,21,39,47,6,7,19,20,39,47,7,8,18,19,39,47,8,9,17,18,39,39,47,9,16,17,39,39,9,10,15,16,39,39,10,11,14,15,39,39,11,12,13,14,39,39,12,13],r:[[0,56]]},V:{a:903,p:[610,689,595,647,578,600,559,546,537,488,534,479,528,465,521,445,512,421,502,393,490,361,479,331,469,302,460,273,451,245,437,286,422,329,405,376,387,425,367,477,345,536,324,590,307,640,291,685,278,726,0,726,22,675,40,633,55,599,66,574,73,557,105,484,134,416,161,354,184,297,206,246,225,197,244,148,262,99,279,50,296,0,595,0,612,50,630,100,648,150,667,199,687,248,708,300,733,359,760,424,791,495,824,573,890,726,622,726],t:[52,53,0,3,4,5,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,23,24,25,25,26,27,27,28,29,39,40,41,51,52,0,3,5,6,7,8,10,10,12,14,14,16,18,22,23,25,25,27,29,38,39,41,50,51,0,3,6,7,7,10,14,14,18,19,21,22,25,25,29,30,37,38,41,49,50,0,3,7,14,14,19,20,20,21,25,25,30,31,36,37,41,48,49,0,2,3,14,14,20,25,35,36,41,47,48,0,14,25,31,34,35,41,46,47,0,14,31,32,33,34,41,45,46,0,14,32,33,33,41,42,44,45,0,14,33,42,43,44,0,2,14,42,42,43,0,1,2,42,42,0,1],r:[[0,54]]},W:{a:1096,p:[415,726,335,279,284,726,40,726,174,0,468,0,547,405,615,0,922,0,1056,726,812,726,760,273,682,726],t:[11,12,0,1,2,3,3,4,5,6,7,8,8,9,10,1,3,5,8,10,11,0,1,5,6,8,11,0,5,6,6,11,0],r:[[0,13]]},X:{a:880,p:[568,726,434,546,299,726,10,726,292,372,0,0,289,0,434,196,578,0,867,0,575,372,857,726],t:[10,11,0,1,2,3,4,5,6,7,8,9,10,0,1,1,3,4,4,6,7,7,9,10,10,1,4,4,7,10],r:[[0,12]]},Y:{a:943,p:[647,703,632,674,613,639,591,599,565,552,542,511,522,472,503,437,486,404,471,373,459,396,444,425,426,459,403,499,378,545,352,591,330,632,310,668,294,699,280,726,0,726,17,700,36,670,58,637,83,600,110,559,145,506,177,457,205,414,230,375,252,341,271,309,290,278,307,247,324,216,339,186,339,0,600,0,600,169,621,213,645,258,670,305,698,353,728,404,759,456,794,512,830,570,869,632,911,697,930,726,658,726],t:[49,50,0,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,18,19,20,20,21,22,22,23,24,35,36,37,48,49,0,3,5,7,9,11,13,17,18,20,20,22,24,34,35,37,47,48,0,2,3,7,9,13,15,16,17,20,20,24,25,33,34,37,46,47,0,2,7,9,9,15,16,16,20,25,32,33,37,45,46,0,1,2,9,9,16,25,31,32,37,44,45,0,9,25,26,30,31,37,43,44,0,9,26,27,29,30,37,42,43,0,9,27,28,28,29,37,41,42,0,9,28,37,40,41,0,9,37,38,39,40,0,1,9,38,38,39,0,0,1,38],r:[[0,51]]},Z:{a:865,p:[410,221,453,250,503,284,558,323,619,366,673,404,719,436,758,463,790,485,815,502,815,726,40,726,42,706,43,687,45,667,46,647,47,627,47,606,47,583,48,558,48,532,48,503,61,504,79,504,101,505,127,507,158,508,247,512,323,515,386,517,437,518,475,519,456,505,432,489,404,469,372,445,336,419,296,391,260,364,226,340,196,319,168,300,142,282,118,265,94,250,70,236,48,223,48,0,815,0,815,27,815,52,816,76,816,97,817,117,817,136,819,155,820,173,822,192,825,211,806,211,787,210,769,209,752,209,736,208,720,207,706,207,692,206,678,205,666,205,578,202,505,200,446,199,402,198,372,197],t:[73,0,1,1,2,3,8,9,10,10,11,12,20,21,22,22,23,24,24,25,26,31,32,33,33,34,35,45,46,47,47,48,49,57,58,59,59,60,61,61,62,63,73,1,3,7,8,10,10,12,13,19,20,22,22,24,26,31,33,35,44,45,47,47,49,50,56,57,59,59,61,63,73,3,4,6,7,10,10,13,14,18,19,22,31,35,36,43,44,47,47,50,51,55,56,59,59,63,64,73,4,5,5,6,10,10,14,15,17,18,22,42,43,47,47,51,52,54,55,59,59,64,65,73,5,10,10,15,16,16,17,22,41,42,47,47,52,53,53,54,59,59,65,66,10,16,22,40,41,47,47,53,59,10,22,26,39,40,47,47,59,66,10,26,27,38,39,47,47,66,67,10,27,28,37,38,47,47,67,68,10,28,29,36,37,47,47,68,69,10,29,30,31,36,47,47,69,70,10,30,31,47,70,71,73,10,31,47,71,72,73,31,47,47,72,73],r:[[0,74]]},a:{a:741,p:[678,337,669,384,654,425,633,460,607,490,574,513,534,532,488,545,436,553,378,556,335,554,295,550,258,542,223,531,191,517,161,499,132,479,105,456,79,430,54,401,84,384,115,367,145,348,176,328,206,307,172,300,142,292,115,282,92,270,73,256,58,240,45,222,37,202,32,179,30,154,32,124,38,97,48,73,62,53,81,35,103,21,129,9,159,1,193,-3,231,-5,264,-3,295,1,323,9,349,21,373,35,394,53,413,74,430,98,444,126,457,157,457,132,458,109,461,87,467,68,475,50,485,34,499,20,517,9,539,1,567,-3,599,-5,614,-5,628,-5,640,-4,651,-4,662,-3,671,-2,682,-1,693,0,705,2,717,4,721,98,712,101,704,104,698,108,693,113,689,118,686,124,684,132,682,142,681,153,681,166,681,285,275,159,261,163,250,168,244,177,242,187,244,197,251,206,262,214,278,220,298,225,334,231,350,233,365,236,379,238,392,241,404,244,415,246,426,250,437,253,447,257,457,262,457,236,449,223,439,210,427,199,412,189,395,180,377,172,357,166,337,161,316,159,294,158,409,380,419,379,427,377,435,375,441,372,446,368,451,364,454,360,455,356,456,351,455,346,454,341,451,336,446,332,441,328,434,325,425,322,415,320,403,319,389,319,354,319,322,318,292,316,264,315,239,312,252,325,265,336,279,347,294,356,309,363,325,369,342,374,360,377,379,379,399,380],t:[33,92,93,98,99,100,100,101,102,102,103,104,104,105,106,106,107,108,91,92,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,86,87,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,139,140,141,141,142,143,144,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,93,98,100,102,102,104,106,90,91,33,33,35,37,37,39,41,41,43,45,45,47,49,49,51,53,54,56,58,58,60,62,62,64,66,66,68,70,70,72,74,74,76,77,86,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,21,22,23,144,139,141,143,143,144,24,24,26,28,28,30,32,32,93,94,97,98,102,102,106,108,89,90,33,33,37,41,41,45,49,49,53,54,54,58,62,62,66,70,70,74,77,85,86,2,2,6,10,10,14,18,18,21,22,22,144,145,138,139,143,143,24,28,28,32,94,97,102,108,88,89,33,33,41,49,54,62,70,70,77,78,84,85,2,2,10,18,18,22,145,138,143,28,28,94,95,88,33,49,54,70,78,18,145,146,137,138,28,28,95,96,119,88,49,54,78,79,18,146,147,137,28,96,118,119,49,54,79,80,18,147,148,136,137,96,117,118,49,54,80,81,18,148,149,135,136,96,116,117,49,54,81,82,18,149,150,134,135,96,115,116,49,54,82,83,18,150,151,134,96,97,114,115,49,54,83,84,18,151,152,133,134,97,113,114,49,54,84,2,2,18,152,133,97,108,112,113,49,2,152,153,132,133,108,111,112,49,2,153,154,131,132,108,110,111,49,2,154,120,130,131,108,109,110,49,2,120,121,129,130,108,109,49,54,2,121,122,109,54,2,2,122,123,108,109,2,2,123,124,129,108,2,2,124,125,128,129,2,2,125,126,127,128,2,2,126,127],r:[[0,88],[88,32],[120,35]]},b:{a:744,p:[444,555,415,551,389,544,364,535,341,524,319,509,301,492,284,472,270,449,258,423,258,465,259,509,260,555,261,604,263,655,266,778,40,778,42,703,44,626,45,549,46,470,46,389,46,309,45,230,44,152,42,76,40,0,232,0,261,125,273,99,288,75,305,55,324,37,345,23,368,11,393,2,419,-5,447,-9,477,-10,502,-9,527,-4,550,3,573,14,594,27,614,43,632,61,648,81,662,103,675,128,685,153,694,180,699,208,703,237,704,267,703,297,699,326,694,354,685,382,675,409,662,434,648,458,632,479,614,498,594,516,572,530,549,541,525,550,500,554,474,556,351,159,332,162,316,168,301,175,289,185,279,197,271,211,265,229,262,250,261,273,262,287,264,299,267,311,273,322,279,332,286,340,295,348,303,355,312,361,322,366,332,369,342,372,351,374,361,376,370,376,387,375,404,371,419,366,433,358,446,348,456,335,465,322,471,307,475,291,476,273,475,253,472,235,466,219,458,204,448,190,436,178,422,170,407,163,390,159,372,158],t:[23,78,79,77,78,23,25,26,27,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,0,1,1,2,3,3,4,5,5,6,7,7,8,9,13,14,15,15,16,17,22,23,79,76,77,23,24,25,27,28,30,32,32,34,36,36,38,40,40,42,44,44,46,48,48,50,52,52,54,56,56,58,60,60,62,64,64,66,68,68,1,3,3,5,7,12,13,15,15,17,18,21,22,79,75,76,23,23,24,27,28,32,36,36,40,44,44,48,52,52,56,60,60,64,68,68,3,7,12,15,18,20,21,79,74,75,23,23,27,28,28,36,44,44,52,60,60,68,7,11,12,18,19,20,79,73,74,23,23,28,44,60,7,9,10,11,18,18,19,79,72,73,23,9,10,18,18,79,80,71,72,23,9,18,80,70,71,23,9,80,81,70,23,44,9,81,82,69,70,44,9,82,83,113,69,44,9,83,84,112,113,44,9,84,85,111,112,44,9,85,86,110,111,44,9,86,87,109,110,44,9,87,88,108,109,44,9,88,89,107,108,44,9,89,90,106,107,44,60,9,90,105,106,44,60,90,91,104,105,44,60,91,92,103,104,44,60,92,93,102,103,44,60,93,94,101,102,44,60,94,95,100,101,44,60,95,96,100,44,60,60,96,97,99,100,60,60,97,98,98,99,60],r:[[0,69],[69,45]]},c:{a:707,p:[245,293,249,311,256,327,264,342,276,355,289,366,305,375,323,381,343,385,366,386,379,386,391,384,403,382,414,378,425,374,435,368,445,362,455,354,464,346,473,336,516,350,558,363,597,375,636,385,672,393,657,422,638,449,616,473,590,494,561,513,527,528,490,541,450,549,405,554,357,556,294,553,237,544,188,528,145,506,110,478,81,445,59,408,43,367,33,322,30,273,33,224,43,179,59,138,81,101,110,68,145,40,188,18,237,2,294,-7,357,-10,405,-8,450,-3,490,5,527,18,561,33,590,52,616,73,638,97,657,124,672,153,628,163,585,174,546,185,508,197,473,210,464,201,455,192,445,185,435,178,425,173,414,168,403,165,391,162,379,161,366,160,343,161,323,165,305,171,289,180,276,191,264,204,256,219,249,235,245,253,243,273],t:[18,19,20,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,60,61,61,62,63,63,64,65,68,69,70,17,18,20,22,23,25,25,27,29,29,31,33,33,35,37,37,39,41,41,43,45,45,47,49,49,51,53,53,55,57,57,59,61,61,63,65,67,68,70,16,17,20,21,22,25,25,29,33,33,37,41,41,45,49,49,53,57,57,61,65,66,67,70,15,16,20,20,21,25,25,33,41,49,57,65,65,66,70,14,15,20,65,70,71,13,14,20,65,71,72,12,13,20,65,72,73,12,20,25,65,73,74,11,12,25,65,74,75,10,11,25,49,65,75,9,10,25,49,75,76,8,9,25,49,76,77,8,25,41,49,77,78,7,8,41,49,78,79,6,7,41,49,79,80,5,6,41,49,80,81,4,5,41,49,81,82,3,4,41,49,82,83,2,3,41,49,83,84,1,2,41,41,49,84,0,1,41,41,84,85,89,0,41,41,85,86,88,89,41,41,86,87,87,88,41],r:[[0,90]]},d:{a:734,p:[468,778,468,755,469,726,469,692,471,652,472,606,473,558,475,516,475,480,476,449,476,423,464,449,450,472,433,492,415,509,394,524,370,535,346,544,319,551,290,555,260,556,234,554,209,550,185,541,162,530,141,516,120,498,102,479,86,458,72,434,59,409,49,382,40,354,35,326,31,297,30,267,31,237,35,208,40,180,49,153,59,128,72,103,86,81,102,61,120,43,140,27,161,14,184,3,207,-4,232,-9,257,-10,286,-9,314,-5,340,1,364,10,387,22,408,36,427,52,444,72,458,95,471,120,468,0,694,0,692,76,690,152,689,230,688,309,688,389,688,470,689,549,690,626,692,703,694,778,344,159,327,163,312,170,298,178,286,190,276,204,268,219,262,235,259,253,258,273,259,291,263,307,269,322,278,335,289,348,301,358,315,366,330,371,347,375,364,376,382,375,399,372,415,367,429,360,442,351,453,340,462,327,468,311,472,293,473,273,472,250,468,230,462,213,453,198,442,186,429,176,414,168,398,162,381,159,362,158],t:[35,82,83,81,82,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,60,61,62,71,72,0,0,1,2,2,3,4,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,83,80,81,35,35,37,39,39,41,43,43,45,47,47,49,51,51,53,55,55,57,59,60,62,63,70,71,0,0,2,4,10,12,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,34,83,84,79,80,35,35,39,43,43,47,51,51,55,59,60,63,64,69,70,0,0,4,5,10,14,18,18,22,26,26,30,34,34,84,85,78,79,35,35,43,51,51,59,60,60,64,65,68,69,0,0,5,6,10,18,26,26,34,85,77,78,35,60,65,66,67,68,0,0,6,7,26,85,86,76,77,35,51,60,66,66,67,0,26,86,87,75,76,35,66,0,7,26,87,88,74,75,35,66,7,8,26,88,89,74,35,51,66,8,9,26,89,90,73,74,51,66,9,10,10,26,90,112,73,51,10,90,91,111,112,51,10,91,92,110,111,51,10,92,93,109,110,51,10,93,94,108,109,51,66,10,94,107,108,51,66,94,95,106,107,51,66,95,96,106,51,66,66,96,97,105,106,66,66,97,98,104,105,66,66,98,99,103,104,66,66,99,100,102,103,66,66,100,101,101,102,66],r:[[0,73],[73,40]]},e:{a:725,p:[694,256,694,262,695,270,695,279,695,289,693,320,689,349,681,376,669,403,655,428,638,451,617,472,594,491,569,507,540,522,509,534,476,544,440,551,403,555,363,556,298,553,241,544,190,528,147,506,111,478,82,445,59,408,43,367,33,323,30,275,33,226,43,181,59,139,82,102,112,69,148,40,191,18,241,3,299,-7,363,-10,413,-8,460,-3,502,5,541,17,576,32,606,49,633,69,655,92,674,116,688,143,645,158,606,173,571,187,539,201,510,214,501,203,490,192,478,183,465,175,451,168,436,162,421,157,405,154,389,152,372,151,350,152,330,155,312,161,296,169,283,179,271,190,261,203,253,217,247,233,243,250,569,250,693,250,394,404,409,402,423,398,436,393,447,386,457,377,466,368,474,358,481,346,486,334,250,334,256,347,263,358,272,369,283,378,295,386,309,393,323,398,340,402,358,404,377,405],t:[28,87,88,86,87,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,53,54,55,75,76,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,88,89,86,28,30,30,32,34,34,36,38,38,40,42,42,44,46,46,48,50,52,53,55,74,75,0,0,2,4,4,6,8,8,10,12,12,14,16,16,18,20,20,22,24,24,26,28,28,89,90,30,34,38,38,42,46,46,50,51,51,52,55,74,0,4,4,8,12,12,16,20,20,24,28,28,90,91,30,38,46,46,51,55,4,12,20,20,28,91,46,55,56,20,91,92,46,56,57,20,92,93,46,57,58,20,93,94,46,58,59,20,94,95,46,59,60,20,95,96,46,60,61,20,96,97,46,61,62,20,97,77,46,62,63,20,77,78,46,63,64,20,78,79,46,64,65,4,20,79,46,65,66,4,79,80,30,46,66,4,80,81,30,66,67,4,81,82,30,67,68,4,82,83,30,68,69,4,83,84,30,69,70,4,84,85,30,70,71,4,85,86,30,71,72,74,4,86,30,72,73,74,86,30,30,73,74],r:[[0,77],[77,21]]},f:{a:470,p:[263,596,265,600,269,603,273,606,277,609,282,611,288,613,294,614,300,615,307,615,316,615,325,613,335,612,345,609,356,606,366,601,376,596,386,591,395,584,404,577,410,607,418,650,426,689,434,726,442,759,450,790,426,796,402,801,378,804,355,806,331,807,302,806,275,803,249,797,225,789,202,779,180,767,160,752,143,736,127,717,113,696,101,673,93,648,86,622,82,593,81,563,81,544,10,544,10,367,29,368,46,370,60,371,72,371,82,372,82,276,82,191,82,116,81,53,81,0,318,0,315,75,313,151,312,226,311,300,310,375,331,374,355,373,381,372,410,370,442,367,442,544,310,544,301,544,292,546,285,547,278,550,273,554,268,558,264,562,261,567,260,573,259,579,259,582,259,585,260,588,260,590,261,592],t:[18,19,20,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,57,58,59,68,69,70,17,18,20,23,24,26,26,28,30,30,32,34,34,36,38,38,40,42,42,44,46,46,48,49,56,57,59,67,68,70,16,17,20,22,23,26,26,30,34,34,38,42,46,49,50,55,56,59,66,67,70,15,16,20,21,22,26,26,34,42,46,50,51,54,55,59,65,66,70,14,15,20,20,21,26,26,42,46,46,51,52,53,54,59,64,65,70,13,14,20,26,46,52,53,59,60,64,70,71,12,13,20,53,60,61,64,71,72,11,12,20,53,61,62,63,64,72,10,11,20,53,62,63,63,72,73,10,20,26,53,63,73,9,10,26,52,53,73,8,9,26,52,73,74,7,8,26,52,74,75,6,7,26,52,75,76,5,6,26,52,76,77,4,5,26,52,77,78,3,4,26,52,78,79,2,3,26,52,79,80,1,2,26,52,80,81,1,26,52,52,81,82,0,1,52,52,82,83,86,0,52,52,83,84,85,86,52,52,84,85],r:[[0,87]]},g:{a:744,p:[462,480,427,513,383,537,330,551,267,556,242,555,217,550,194,543,171,532,150,519,130,503,112,485,96,465,82,443,69,419,59,393,50,366,45,338,41,309,40,279,41,250,45,222,50,195,59,169,69,144,82,120,96,98,112,79,130,61,151,46,172,33,195,23,219,16,244,11,270,10,331,16,384,33,427,61,461,101,486,152,486,146,487,140,487,135,487,130,487,126,486,122,486,119,486,115,486,113,486,110,486,106,485,101,485,95,485,88,485,80,478,28,458,-12,424,-41,376,-58,315,-64,294,-63,274,-62,254,-59,234,-55,215,-50,196,-44,176,-37,155,-28,134,-18,113,-6,68,-159,85,-177,105,-193,128,-208,153,-221,182,-232,213,-242,245,-250,279,-256,315,-259,352,-260,390,-259,426,-254,461,-248,494,-238,526,-225,556,-210,584,-191,609,-169,631,-144,652,-115,669,-83,682,-47,691,-8,697,34,699,80,699,195,700,300,701,393,702,475,704,546,512,546,487,437,357,171,340,175,325,180,311,188,299,199,288,211,279,224,273,239,269,255,268,273,269,293,272,311,278,327,286,342,296,356,308,368,322,376,337,383,354,387,372,388,393,387,412,384,428,378,443,371,455,362,465,349,473,335,479,317,482,296,483,273,482,259,480,247,477,235,471,224,465,215,458,206,449,198,441,191,432,185,422,181,412,177,402,174,393,172,383,170,374,170],t:[19,112,113,111,112,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,44,45,46,46,47,48,49,50,51,51,52,53,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,99,100,101,102,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,113,114,110,111,19,19,21,23,23,25,27,27,29,31,31,33,35,35,37,39,44,46,48,49,51,53,67,68,70,70,72,74,74,76,78,78,80,82,82,84,86,86,88,90,90,92,94,94,96,97,98,99,101,102,1,3,3,5,7,7,9,11,11,13,15,15,17,19,19,114,115,109,110,19,19,23,27,27,31,35,44,48,49,49,53,54,66,67,70,70,74,78,78,82,86,86,90,94,97,98,101,102,3,7,7,11,15,15,19,115,108,109,19,19,27,35,43,44,49,65,66,70,70,78,86,86,94,97,97,101,102,102,7,15,15,115,116,107,108,19,64,65,70,86,97,102,15,116,117,106,107,19,63,64,70,15,117,118,105,106,19,62,63,70,15,118,119,104,105,19,61,62,70,15,119,120,104,19,35,60,61,70,102,15,120,103,104,35,59,60,70,102,120,121,147,103,35,58,59,70,102,121,122,146,147,35,58,70,86,102,122,123,145,146,35,57,58,86,102,123,124,144,145,35,56,57,86,102,124,125,143,144,35,55,56,86,102,125,126,142,143,35,54,55,86,102,126,127,141,142,35,49,54,86,102,127,128,140,141,35,43,49,86,102,128,129,139,140,35,42,43,86,102,129,130,138,139,35,41,42,86,102,130,131,137,138,35,40,41,86,86,102,131,137,35,39,39,40,86,86,131,132,136,137,39,39,86,132,135,136,39,39,132,133,134,135,39,39,133,134],r:[[0,103],[103,45]]},h:{a:695,p:[653,34,652,72,651,115,650,162,650,213,650,357,649,379,646,400,642,420,636,440,628,458,618,475,606,491,593,505,578,518,561,530,543,539,523,546,502,552,480,555,457,556,434,555,411,551,390,544,369,535,350,523,331,508,315,490,301,469,289,446,278,419,279,472,278,780,40,780,43,718,45,648,47,570,48,484,48,390,48,296,47,210,45,132,43,62,40,0,279,0,278,35,276,77,276,125,275,180,275,242,276,240,277,263,280,283,285,302,292,318,301,333,311,345,322,355,334,362,346,366,360,367,373,366,385,363,395,358,405,350,415,341,422,330,428,317,433,303,435,288,436,271,436,220,435,168,434,114,432,58,430,0,655,0],t:[75,76,0,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,42,43,44,49,50,51,74,75,0,3,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,41,42,44,73,74,0,3,6,10,10,14,18,18,22,26,30,34,35,40,41,44,72,73,0,2,3,10,10,18,26,30,35,36,39,40,44,71,72,0,1,2,10,10,26,30,30,36,37,38,39,44,70,71,0,0,1,10,30,37,38,38,44,45,69,70,0,10,30,38,38,45,46,68,69,0,38,46,47,67,68,0,38,47,48,66,67,0,38,48,49,65,66,0,38,49,51,65,0,10,38,51,52,64,65,10,38,52,53,63,64,10,38,53,54,62,63,10,38,54,55,61,62,10,38,55,56,60,61,10,38,56,57,59,60,10,38,57,58,58,59,10,10,38,58],r:[[0,77]]},i:{a:348,p:[293,61,292,117,290,171,289,220,289,266,289,319,290,374,292,430,294,487,297,546,57,546,60,485,62,427,64,371,65,317,65,266,65,222,64,173,62,120,61,62,58,0,296,0,198,606,219,610,237,616,253,625,267,636,278,649,287,664,293,680,297,698,298,717,297,736,293,753,286,769,278,784,266,798,252,809,236,818,218,825,197,829,174,830,150,829,129,825,110,818,94,810,81,798,70,785,61,770,55,753,51,736,50,717,51,698,55,680,61,664,70,649,81,636,94,625,110,616,129,610,150,606,174,605],t:[20,21,0,8,9,10,19,20,0,7,8,10,18,19,0,6,7,10,17,18,0,5,6,10,16,17,0,4,5,10,15,16,0,3,4,10,14,15,0,2,3,10,13,14,0,1,2,10,12,13,0,0,1,10,11,12,0,0,10,11,60,61,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,57,58,58,59,60,60,22,24,24,26,28,28,30,32,32,34,36,36,38,40,40,42,44,44,46,48,48,50,52,52,54,56,56,58,60,60,24,28,28,32,36,36,40,44,44,48,52,52,56,60,60,28,36,36,44,52,52,60,36],r:[[0,22],[22,40]]},j:{a:323,p:[45,473,48,400,50,325,51,250,51,173,51,150,51,125,50,96,50,65,49,30,48,9,44,-9,39,-25,32,-38,24,-48,13,-57,0,-64,-15,-68,-32,-71,-51,-72,-70,-71,-65,-94,-62,-117,-59,-140,-58,-164,-57,-188,-57,-219,-44,-220,-31,-221,-18,-222,-5,-222,7,-222,58,-219,103,-211,144,-198,179,-180,209,-156,234,-126,253,-89,267,-45,275,7,278,65,278,95,278,122,278,146,277,166,277,184,276,314,276,366,277,414,278,461,280,505,282,546,42,546,183,606,204,610,222,616,238,625,252,636,263,649,272,664,278,680,282,698,283,717,282,736,278,753,271,769,263,784,251,798,237,809,221,818,203,825,182,829,159,830,135,829,114,825,95,818,79,810,66,798,55,785,46,770,40,753,36,736,35,717,36,698,40,680,46,664,55,649,66,636,79,625,95,616,114,610,135,606,159,605],t:[52,53,0,19,20,21,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,51,52,0,18,19,21,24,25,27,27,29,31,31,33,35,35,37,39,39,41,43,43,45,46,50,51,0,17,18,21,23,24,27,27,31,35,35,39,43,49,50,0,16,17,21,22,23,27,27,35,43,48,49,0,16,21,22,22,27,43,47,48,0,15,16,22,46,47,0,14,15,22,43,46,0,14,22,43,43,0,1,13,14,43,43,1,2,12,13,43,43,2,3,11,12,43,43,3,4,10,11,43,43,4,5,9,10,43,43,5,6,8,9,43,43,6,7,7,8,43,92,93,54,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,54,56,56,58,60,60,62,64,64,66,68,68,70,72,72,74,76,76,78,80,80,82,84,84,86,88,88,90,92,92,56,60,60,64,68,68,72,76,76,80,84,84,88,92,92,60,68,68,76,84,84,92,68],r:[[0,54],[54,40]]},k:{a:746,p:[418,509,382,471,346,432,308,393,270,354,270,778,40,778,43,699,45,621,47,542,48,463,48,385,48,307,47,230,45,153,43,76,40,0,270,0,270,114,353,190,361,178,371,161,384,139,400,113,419,82,470,0,735,0,690,58,644,119,597,183,548,251,498,321,746,547,453,547],t:[32,33,0,4,5,6,15,16,17,23,24,25,25,26,27,31,32,0,4,6,7,14,15,17,22,23,25,25,27,28,31,0,1,4,7,8,13,14,17,21,22,25,25,28,29,30,31,1,4,8,9,12,13,17,21,25,29,29,30,1,4,9,10,11,12,17,20,21,29,29,1,2,4,10,11,11,17,18,19,20,29,29,2,3,4,11,18,19,29,3,3,4,18,18,19,3],r:[[0,34]]},l:{a:316,p:[275,421,274,447,274,476,274,510,274,548,274,586,274,628,275,675,275,725,276,780,40,780,41,672,42,605,42,544,43,490,43,442,43,400,43,356,43,306,42,248,42,184,41,113,40,0,276,0,275,30,275,67,274,110,274,160,274,216,274,263,274,305,274,342,275,373,275,400],t:[32,33,0,8,9,10,10,11,12,20,21,22,22,23,24,31,32,0,7,8,10,20,22,24,30,31,0,6,7,10,19,20,24,30,0,1,5,6,10,18,19,24,29,30,1,4,5,10,17,18,24,29,1,2,3,4,10,16,17,24,28,29,2,2,3,10,15,16,24,28,2,10,14,15,24,27,28,10,13,14,24,26,27,10,12,13,24,25,26,10,10,12,24,24,25,10],r:[[0,34]]},m:{a:1098,p:[1047,23,1047,51,1046,84,1046,121,1046,164,1046,330,1044,370,1038,407,1028,440,1013,470,995,496,973,517,948,534,920,546,888,554,854,556,827,554,801,549,777,541,753,529,731,514,711,496,693,476,677,453,664,428,654,401,648,428,638,452,626,474,611,495,593,513,572,528,548,541,523,549,495,554,465,556,440,554,415,550,392,542,371,531,350,518,331,500,314,480,300,456,287,429,277,398,247,546,222,545,200,544,180,543,162,543,146,543,131,543,113,543,93,544,70,545,45,546,48,488,50,432,52,377,53,324,53,272,53,220,52,167,50,113,48,57,45,0,284,0,283,32,281,63,281,93,280,121,280,149,280,164,280,182,281,203,281,228,282,257,284,277,288,294,294,310,301,325,310,338,319,348,330,356,342,362,354,366,368,367,381,366,393,363,403,358,413,350,423,341,430,330,436,317,441,303,443,288,444,271,444,220,443,168,442,114,440,58,438,0,663,0,661,34,660,76,659,126,658,184,658,251,659,272,662,291,667,309,674,324,683,337,693,348,704,356,715,362,728,366,741,367,755,366,768,363,780,358,791,351,801,342,809,331,815,318,819,304,822,288,823,271,823,215,822,160,820,106,818,53,815,0,1048,0],t:[133,134,0,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,55,56,57,65,66,67,101,102,103,132,133,0,3,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,25,25,27,29,29,31,33,33,35,37,37,39,41,41,43,45,45,47,48,54,55,57,64,65,67,100,101,103,131,132,0,2,3,6,6,10,14,14,18,22,25,29,33,33,37,41,45,48,49,53,54,57,63,64,67,99,100,103,130,131,0,2,6,14,14,22,25,25,33,41,45,49,50,52,53,57,62,63,67,98,99,103,129,130,0,1,2,14,25,41,45,45,50,51,51,52,57,61,62,67,97,98,103,128,129,0,0,1,14,45,51,57,60,61,67,96,97,103,127,128,0,45,57,58,59,60,67,95,96,103,126,127,0,45,58,59,59,67,68,94,95,103,125,126,0,25,45,59,59,68,69,93,94,103,124,125,0,59,69,70,92,93,103,123,124,0,59,70,71,92,103,104,123,0,14,59,71,72,92,104,105,122,123,14,59,72,73,92,105,106,121,122,14,59,73,74,91,92,106,120,121,14,59,74,75,91,106,107,119,120,14,59,75,76,90,91,107,118,119,14,59,76,77,90,107,108,117,118,14,59,77,78,89,90,108,116,117,14,59,78,79,89,108,109,115,116,14,59,79,80,89,109,110,114,115,14,59,80,81,89,110,111,114,14,25,59,81,82,88,89,111,113,114,25,59,82,83,88,111,112,112,113,25,59,83,84,88,112,25,59,84,85,87,88,25,59,85,86,86,87,25,25,59,86],r:[[0,135]]},n:{a:695,p:[653,34,652,72,651,115,650,162,650,213,650,357,649,379,646,400,642,420,636,440,628,458,618,475,606,491,593,505,578,518,561,530,543,539,523,546,502,552,480,555,457,556,432,554,408,550,385,542,363,531,343,518,324,500,308,480,294,456,281,429,271,399,242,546,217,545,195,544,175,543,157,543,141,543,126,543,108,543,88,544,65,545,40,546,43,488,45,432,47,377,48,324,48,272,48,220,47,167,45,113,43,57,40,0,279,0,278,32,276,63,276,93,275,121,275,149,275,164,275,182,276,203,276,228,277,257,279,277,283,294,289,310,296,325,304,338,314,348,324,356,335,362,347,366,360,367,373,366,385,363,395,358,405,350,415,341,422,330,428,317,433,303,435,288,436,271,436,220,435,168,434,114,432,58,430,0,655,0],t:[87,88,0,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,40,41,42,50,51,52,86,87,0,3,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,33,39,40,42,49,50,52,85,86,0,3,6,10,10,14,18,18,22,26,30,33,34,38,39,42,48,49,52,84,85,0,2,3,10,10,18,26,30,34,35,37,38,42,47,48,52,83,84,0,1,2,10,10,26,30,30,35,36,36,37,42,46,47,52,82,83,0,0,1,10,30,36,42,45,46,52,81,82,0,30,42,43,44,45,52,80,81,0,30,43,44,44,52,53,79,80,0,44,53,54,78,79,0,44,54,55,77,78,0,44,55,56,77,0,10,30,44,56,76,77,10,30,56,57,75,76,10,30,57,58,74,75,10,30,58,59,73,74,10,30,59,60,72,73,10,30,60,61,71,72,10,30,61,62,70,71,10,30,62,63,70,10,30,30,63,64,69,70,30,30,64,65,68,69,30,30,65,66,67,68,30,30,66,67],r:[[0,89]]},o:{a:736,p:[428,-7,486,2,538,18,583,40,621,68,651,101,675,139,692,180,703,225,706,275,705,306,700,336,693,364,682,391,669,418,653,442,633,464,610,484,584,502,555,519,522,532,487,543,448,550,407,555,362,556,297,553,240,544,189,528,146,506,111,478,82,445,59,408,43,367,33,323,30,275,33,226,43,181,59,139,82,102,111,69,146,40,189,18,240,3,297,-7,362,-10,341,161,320,165,301,171,284,180,271,191,260,204,252,219,246,236,242,254,241,274,242,293,246,311,252,327,260,342,271,355,284,366,301,375,320,381,341,385,366,386,391,385,413,381,432,375,449,366,463,355,475,341,483,327,490,310,494,293,495,274,494,254,490,236,483,219,475,204,463,191,449,180,432,171,413,165,391,161,366,160],t:[34,54,55,53,54,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,55,52,53,34,34,36,38,38,40,42,42,44,1,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,29,29,31,33,33,55,56,51,52,34,34,38,42,42,1,5,5,9,13,13,17,21,21,25,29,29,33,56,50,51,34,5,13,21,29,56,57,49,50,34,29,57,58,48,49,34,29,58,59,47,48,34,21,29,59,47,34,42,21,59,60,46,47,42,21,60,61,45,46,42,21,61,62,84,45,42,21,62,63,83,84,42,21,63,64,82,83,42,21,64,65,81,82,42,21,65,66,80,81,42,21,66,67,79,80,42,21,67,68,79,42,5,21,68,69,78,79,5,21,69,70,77,78,5,5,21,70,76,77,5,5,70,71,75,76,5,5,71,72,74,75,5,5,72,73,73,74,5],r:[[0,45],[45,40]]},p:{a:734,p:[447,555,419,551,393,544,368,535,345,524,324,509,305,491,288,471,273,448,261,421,232,546,40,546,42,471,44,394,45,317,46,238,46,157,46,76,45,-3,44,-80,42,-157,40,-232,266,-232,266,-209,265,-180,265,-146,263,-106,262,-60,261,-12,259,30,259,66,258,97,258,123,270,97,284,74,301,54,319,37,341,23,364,11,389,2,415,-5,444,-9,474,-10,500,-8,525,-4,549,5,572,16,594,31,614,48,632,67,648,88,662,112,675,138,685,164,694,192,699,220,703,249,704,279,703,309,699,338,694,366,685,393,675,419,662,443,648,465,632,485,614,503,594,519,573,532,550,543,527,550,502,555,477,556,361,170,351,172,342,174,332,177,322,181,312,185,303,191,295,198,286,206,279,215,273,224,267,235,264,247,262,259,261,273,262,296,265,317,271,335,279,349,289,362,301,371,316,378,332,384,351,387,372,388,390,387,407,383,422,376,436,368,448,356,458,342,466,327,472,311,475,293,476,273,475,255,471,239,465,224,456,211,446,199,433,188,419,180,404,175,387,171,370,170],t:[14,87,88,86,87,14,20,21,22,22,23,24,24,25,26,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,0,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,13,14,88,85,86,14,19,20,22,22,24,26,32,34,36,36,38,40,40,42,44,44,46,48,48,50,52,52,54,56,56,58,60,60,62,64,64,66,68,68,70,72,72,1,3,3,5,7,9,11,12,12,13,88,84,85,14,18,19,22,22,26,27,32,36,40,40,44,48,48,52,56,56,60,64,64,68,72,72,3,7,9,12,88,83,84,14,17,18,22,22,27,28,32,40,48,48,56,64,64,72,7,7,9,88,82,83,14,16,17,22,22,28,29,7,88,89,81,82,14,15,16,22,7,89,90,80,81,14,14,15,22,7,90,91,79,80,14,14,22,29,7,91,92,78,79,14,14,29,30,7,92,93,14,30,31,7,93,94,14,31,32,7,94,95,78,14,32,64,7,95,77,78,32,64,95,96,76,77,32,64,96,97,75,76,32,64,97,98,74,75,32,64,98,99,73,74,32,64,99,100,117,73,32,64,100,101,116,117,32,64,101,102,115,116,32,64,102,103,115,32,48,48,64,103,114,115,48,48,103,104,113,114,48,48,104,105,112,113,48,48,105,106,111,112,48,48,106,107,110,111,48,48,107,108,109,110,48,48,108,109],r:[[0,73],[73,45]]},q:{a:734,p:[502,546,473,421,461,448,446,471,429,492,410,509,389,524,366,535,341,544,315,551,287,555,257,556,232,555,207,550,184,543,161,532,140,519,120,503,102,485,86,465,72,443,59,419,49,393,40,366,35,338,31,309,30,279,31,249,35,220,40,192,49,164,59,138,72,112,86,88,102,67,120,48,141,31,162,16,185,5,209,-4,234,-8,260,-10,290,-9,319,-5,346,2,370,11,394,23,415,37,433,54,450,74,464,97,476,123,476,97,475,66,475,30,473,-12,472,-60,471,-106,469,-146,469,-180,468,-209,468,-232,694,-232,692,-157,690,-80,689,-3,688,76,688,157,688,238,689,317,690,394,692,471,694,546,347,171,330,175,315,180,301,188,289,199,278,211,269,224,263,239,259,255,258,273,259,293,262,311,268,327,276,342,286,356,298,368,312,376,327,383,344,387,362,388,383,387,402,384,418,378,433,371,445,362,455,349,463,335,469,317,472,296,473,273,472,259,470,247,467,235,461,224,455,215,448,206,439,198,431,191,422,185,412,181,402,177,392,174,383,172,373,170,364,170],t:[26,82,83,81,82,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,56,57,58,58,59,60,60,61,62,71,72,0,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,83,80,81,26,26,28,30,30,32,34,34,36,38,38,40,42,42,44,46,46,48,50,55,56,58,58,60,62,70,71,0,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,83,84,79,80,26,26,30,34,34,38,42,42,46,50,55,58,62,69,70,0,1,5,9,9,13,17,17,21,25,25,84,85,78,79,26,26,34,42,42,50,51,54,55,62,68,69,0,1,9,17,17,25,85,77,78,26,26,42,51,53,54,62,67,68,0,17,85,86,76,77,26,52,53,62,66,67,0,17,86,87,75,76,26,51,52,62,65,66,0,17,87,88,74,75,26,51,62,63,64,65,0,17,88,89,74,26,51,51,63,64,64,0,1,17,89,90,73,74,51,51,64,1,1,17,90,117,73,51,1,90,91,116,117,51,1,91,92,115,116,51,1,92,93,114,115,51,1,93,94,113,114,51,1,94,95,112,113,51,1,95,96,111,112,51,1,96,97,110,111,51,1,97,98,109,110,51,1,98,99,108,109,51,1,99,100,107,108,51,1,100,101,106,107,51,1,101,102,105,106,51,51,1,102,104,105,51,51,102,103,103,104,51],r:[[0,73],[73,45]]},r:{a:577,p:[217,545,195,544,175,543,157,543,141,543,126,543,108,543,88,544,65,545,40,546,43,488,45,432,47,377,48,324,48,272,48,220,47,167,45,113,43,57,40,0,279,0,278,34,276,67,276,99,275,129,275,158,276,224,277,245,280,265,286,283,293,299,303,314,315,326,329,336,346,343,365,347,387,348,406,347,428,344,452,338,477,331,505,321,537,545,526,546,515,548,504,548,493,549,481,549,419,543,367,525,326,495,294,452,272,398,242,546],t:[52,53,0,8,9,10,18,19,20,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,0,1,7,8,10,17,18,20,39,40,42,42,44,46,46,48,50,52,1,2,6,7,10,16,17,20,38,39,42,42,46,50,52,2,3,5,6,10,15,16,20,37,38,42,42,50,52,52,3,4,4,5,10,14,15,20,36,37,42,52,4,10,13,14,20,35,36,42,52,10,11,12,13,20,34,35,42,52,11,12,12,20,21,33,34,42,12,21,22,32,33,42,12,22,23,32,42,52,12,23,24,31,32,52,52,12,24,30,31,52,52,24,25,29,30,52,52,25,26,28,29,52,52,26,27,27,28,52],r:[[0,54]]},s:{a:709,p:[420,-8,471,-2,518,7,559,21,595,39,625,60,649,87,666,118,676,154,679,195,677,222,670,247,658,268,643,287,622,302,597,315,569,324,537,331,501,336,461,337,445,337,426,336,404,335,380,334,352,332,341,331,330,330,321,329,312,329,305,329,298,329,292,330,287,332,282,334,278,337,274,340,271,344,269,349,267,354,267,359,268,366,271,373,276,379,283,385,292,391,302,396,314,400,326,403,338,404,352,405,372,405,392,403,412,401,432,397,452,393,472,387,492,380,514,371,536,361,558,350,673,466,647,483,620,498,592,512,562,524,531,534,498,542,466,548,434,552,403,555,371,556,310,554,255,548,206,539,163,525,127,508,97,487,74,462,57,435,47,405,44,371,46,342,53,317,64,295,80,277,100,262,123,249,149,240,178,233,210,229,244,228,266,228,288,229,309,230,330,232,351,234,355,234,360,235,365,235,371,236,378,236,384,236,390,237,396,237,402,237,407,237,415,237,422,236,429,234,435,231,440,228,444,224,448,220,450,215,452,209,452,203,451,195,448,188,443,182,436,176,428,171,417,166,405,163,391,160,375,159,358,158,338,159,318,161,295,165,271,170,246,177,221,184,197,194,175,204,154,215,135,228,30,85,61,67,92,51,125,36,158,24,193,14,227,5,261,-2,295,-6,329,-9,363,-10],t:[145,146,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,134,135,136,136,137,138,138,139,140,140,141,142,142,143,144,144,145,0,0,2,4,4,6,8,8,10,12,12,14,16,16,18,20,20,22,24,57,58,60,60,62,64,64,66,68,68,70,72,72,74,76,76,78,80,80,82,84,84,86,88,88,90,92,92,94,95,133,134,136,136,138,140,140,142,144,144,0,4,4,8,12,12,16,20,20,24,25,56,57,60,60,64,68,68,72,76,76,80,84,84,88,92,92,95,96,132,133,136,136,140,144,144,4,12,12,20,25,55,56,60,60,68,76,76,84,92,92,96,97,131,132,136,12,25,26,54,55,60,76,92,97,130,131,136,12,26,27,53,54,60,76,97,98,129,130,136,12,27,28,52,53,60,76,98,99,128,129,136,12,28,29,51,52,60,76,99,100,127,128,136,12,29,30,50,51,60,76,100,101,126,127,136,12,30,31,49,50,60,76,101,102,125,126,136,48,49,60,76,102,103,124,125,136,47,48,60,123,124,136,47,60,76,122,123,136,46,47,76,122,136,144,45,46,76,121,122,144,44,45,76,120,121,144,43,44,76,119,120,144,42,43,76,118,119,144,41,42,76,118,144,12,40,41,76,117,118,12,39,40,76,116,117,12,38,39,76,115,116,12,37,38,76,114,115,12,36,37,76,113,114,12,35,36,76,112,113,12,34,35,76,111,112,12,34,76,103,110,111,12,33,34,103,109,110,12,32,33,103,108,109,12,31,32,103,107,108,12,12,31,103,106,107,12,12,103,104,105,106,12,12,104,105],r:[[0,147]]},t:{a:513,p:[300,544,324,562,348,582,370,604,392,629,413,656,141,656,137,638,131,621,122,605,111,591,98,577,83,565,67,556,49,549,30,545,10,544,10,367,30,369,50,370,70,371,89,372,108,373,107,204,109,165,115,130,124,99,138,71,156,47,178,26,205,10,238,-1,277,-8,321,-10,339,-10,357,-10,372,-9,386,-9,399,-8,412,-7,425,-5,440,-3,456,-1,473,2,472,26,472,46,471,62,471,75,471,84,471,99,472,114,472,129,474,144,475,159,467,158,458,156,449,156,440,155,431,155,408,156,389,160,372,166,358,175,348,186,339,199,332,214,328,231,325,249,324,270,325,376,356,375,388,373,422,371,457,369,493,367,493,544],t:[74,75,0,0,1,2,2,3,4,4,5,6,15,16,17,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,52,53,54,73,74,0,0,2,4,4,6,7,14,15,17,22,24,26,26,28,30,30,32,34,34,36,38,38,40,42,42,44,45,51,52,54,72,73,0,0,4,7,13,14,17,22,26,30,30,34,38,38,42,45,50,51,54,71,72,0,0,7,8,12,13,17,22,30,38,38,45,46,49,50,54,70,71,0,0,8,9,11,12,17,22,38,46,48,49,54,69,70,0,0,9,10,10,11,17,22,46,47,47,48,54,68,69,0,0,10,17,47,54,55,67,68,0,0,17,18,47,55,56,0,18,19,47,56,57,0,19,20,47,57,58,0,20,21,47,58,59,0,21,22,47,59,60,67,0,22,47,60,61,66,67,22,47,61,62,65,66,22,22,47,62,64,65,22,22,62,63,63,64,22],r:[[0,76]]},u:{a:695,p:[416,546,417,513,419,481,419,451,420,421,420,393,420,379,420,361,419,340,419,314,418,285,418,262,415,244,411,227,405,212,398,198,390,187,380,177,370,169,359,163,347,160,335,159,322,160,310,163,300,168,290,176,281,185,273,196,267,209,262,223,260,238,259,255,259,313,260,371,261,429,263,487,265,546,40,546,42,512,43,474,44,431,45,384,45,333,45,189,46,167,49,146,53,126,59,106,68,88,77,71,89,55,102,41,117,28,134,17,152,7,172,0,193,-6,215,-9,238,-10,263,-8,287,-4,310,4,332,15,352,29,371,46,387,66,401,90,414,117,424,147,453,0,478,1,501,2,521,3,539,3,554,3,570,3,588,3,608,2,630,1,655,0,652,52,651,105,649,160,648,216,648,274,648,332,649,388,651,442,652,495,655,546],t:[88,89,0,9,10,11,35,36,37,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,78,79,80,87,88,0,8,9,11,34,35,37,41,42,44,44,46,48,48,50,52,52,54,56,56,58,60,60,62,64,64,66,68,68,70,71,77,78,80,86,87,0,7,8,11,33,34,37,41,44,48,48,52,56,56,60,64,68,71,72,76,77,80,85,86,0,32,33,37,40,41,48,48,56,64,68,72,73,75,76,80,84,85,0,31,32,37,39,40,48,48,64,68,68,73,74,74,75,80,83,84,0,30,31,37,38,39,48,68,74,80,82,83,0,29,30,37,37,38,48,68,80,81,81,82,0,28,29,37,81,0,1,27,28,37,81,1,2,27,37,48,81,2,3,26,27,48,81,3,4,25,26,48,68,81,4,24,25,48,68,4,5,23,24,48,68,5,6,22,23,48,68,6,7,21,22,48,68,7,11,20,21,48,68,11,12,20,48,68,68,12,13,19,20,68,68,13,14,18,19,68,68,14,15,17,18,68,68,15,16,16,17,68],r:[[0,90]]},v:{a:698,p:[351,134,235,546,0,546,41,437,80,328,119,218,156,109,193,0,506,0,541,103,577,210,615,319,656,431,698,546,466,546],t:[13,14,0,0,1,2,6,7,8,12,13,0,0,2,3,5,6,8,11,12,0,0,3,4,4,5,8,10,11,0,0,4,8,9,10,0,0,8,9],r:[[0,15]]},w:{a:880,p:[342,546,284,155,199,546,0,546,111,0,368,0,439,255,502,0,769,0,880,546,681,546,595,154,539,546],t:[11,12,0,1,2,3,3,4,5,6,7,8,8,9,10,1,3,5,8,10,11,0,1,5,6,8,11,0,5,6,6,11,0],r:[[0,13]]},x:{a:683,p:[428,546,421,532,411,516,399,497,386,476,370,452,342,409,309,459,294,481,281,501,270,519,262,534,255,546,8,546,210,280,0,0,248,0,253,9,258,18,264,27,270,37,277,48,284,59,291,70,298,81,306,92,314,103,317,108,320,112,323,117,326,121,329,125,331,129,334,133,337,137,340,140,342,144,365,111,384,83,401,58,415,36,426,17,435,0,683,0,473,280,675,546],t:[44,45,0,4,5,6,6,7,8,11,12,13,14,15,16,25,26,27,31,32,33,33,34,35,41,42,43,44,0,1,10,11,13,14,16,17,24,25,27,31,33,35,40,41,43,44,1,2,9,10,13,14,17,18,24,27,28,30,31,35,39,40,43,44,2,3,8,9,13,14,18,19,23,24,28,30,35,36,38,39,43,44,3,4,6,8,13,14,19,20,23,28,29,37,38,43,44,4,6,6,13,14,14,20,21,36,37,43,43,44,6,6,14,21,36,43,6,6,21,22,30,36,6,6,22,23,29,30,6,6,23,29],r:[[0,46]]},y:{a:698,p:[460,512,447,467,429,410,407,341,379,260,353,181,350,192,346,204,341,217,337,231,332,246,326,260,322,273,318,285,315,295,312,303,304,328,295,353,287,378,278,404,270,430,262,456,255,480,248,503,242,525,237,546,0,546,35,465,67,391,96,324,121,264,142,211,161,162,179,115,196,69,212,24,227,-19,207,-31,185,-40,160,-47,133,-51,103,-52,84,-51,63,-50,43,-47,22,-44,0,-39,8,-58,15,-77,21,-95,27,-114,33,-132,38,-153,44,-176,50,-201,57,-230,64,-262,124,-260,179,-252,230,-238,277,-218,320,-192,359,-162,394,-127,425,-88,452,-46,476,0,517,95,558,191,598,288,637,388,675,488,698,546,468,546],t:[72,73,0,3,4,5,5,6,7,7,8,9,9,10,11,14,15,16,24,25,26,45,46,47,55,56,57,57,58,59,59,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,72,0,5,7,9,13,14,16,23,24,26,44,45,47,54,55,57,57,59,61,61,63,65,65,67,69,69,71,0,5,9,11,13,16,17,22,23,26,43,44,47,53,54,57,57,61,65,65,69,0,5,11,12,21,22,26,42,43,47,52,53,57,65,0,1,5,12,13,20,21,26,41,42,47,51,52,57,65,1,2,19,20,26,40,41,47,50,51,57,65,2,3,18,19,26,40,47,48,49,50,57,65,3,5,17,18,26,39,40,48,48,49,57,57,65,5,13,17,26,39,48,57,5,13,26,38,39,57,5,26,27,37,38,57,5,27,28,36,37,57,5,28,29,36,57,5,5,29,30,35,36,5,5,30,31,34,35,5,5,31,32,33,34,5,5,32,33],r:[[0,74]]},z:{a:671,p:[339,180,363,196,395,218,433,245,478,277,510,300,541,322,570,342,597,361,623,378,623,546,40,546,42,521,44,489,45,451,46,408,46,358,60,359,77,359,99,360,124,362,154,363,198,365,239,367,276,368,309,369,338,370,326,362,313,353,299,343,284,331,268,319,238,297,209,277,184,259,160,242,139,227,119,213,100,201,82,189,63,178,46,168,46,0,623,0,623,47,624,89,626,125,628,155,631,179,610,178,585,178,556,177,522,175,484,174,452,172,419,171,386,170,354,169,321,168],t:[58,0,1,1,2,3,3,4,5,8,9,10,10,11,12,15,16,17,17,18,19,19,20,21,26,27,28,28,29,30,40,41,42,42,43,44,47,48,49,49,50,51,51,52,53,58,1,3,7,8,10,10,12,13,14,15,17,17,19,21,26,28,30,39,40,42,42,44,45,46,47,49,49,51,53,58,3,5,6,7,10,10,13,14,14,17,21,26,30,31,38,39,42,42,45,46,46,49,53,58,5,6,6,10,14,14,21,22,37,38,42,42,46,53,14,22,23,36,37,42,42,53,54,14,23,24,35,36,42,42,54,55,14,24,25,34,35,42,42,55,56,14,25,26,33,34,42,42,56,57,6,14,26,32,33,42,42,57,58,58,6,26,31,32,42,42,58,26,26,31,42],r:[[0,59]]},"'":{a:294,p:[30,780,30,433,264,433,264,780],t:[2,3,0,0,1,2],r:[[0,4]]},",":{a:272,p:[119,202,103,198,88,192,74,183,61,172,50,159,41,145,35,130,31,114,30,97,31,80,35,64,41,49,50,35,61,22,74,11,89,2,106,-4,124,-8,144,-9,138,-31,130,-53,120,-76,107,-98,91,-121,176,-121,188,-107,199,-90,208,-73,217,-53,225,-32,231,-10,236,11,239,32,241,53,242,73,241,96,237,118,231,137,222,154,212,169,199,181,185,191,170,197,153,202,136,203],t:[44,45,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,0,0,2,4,4,6,8,8,10,12,12,14,16,16,18,19,22,23,25,25,27,29,29,31,33,33,35,37,37,39,41,41,43,0,0,4,8,8,12,16,21,22,25,25,29,33,33,37,41,41,0,8,8,16,19,20,21,25,25,33,41,41,8,19,19,20,25,25,41,19],r:[[0,46]]},".":{a:272,p:[153,-9,169,-5,183,1,197,10,211,22,222,35,231,49,237,64,241,80,242,97,241,114,237,130,231,144,222,158,211,172,197,183,183,192,169,198,153,202,136,203,119,202,103,198,88,192,74,183,61,172,50,159,41,145,35,130,31,114,30,97,31,80,35,64,41,49,50,35,61,22,74,10,88,1,103,-5,119,-9,136,-10],t:[38,39,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,34,36,38,38,2,6,6,10,14,14,18,22,22,26,30,30,34,38,38,6,14,14,22,30,30,38,14],r:[[0,40]]},":":{a:272,p:[153,89,169,93,183,99,197,108,211,120,222,133,231,147,237,162,241,178,242,195,241,212,237,228,231,242,222,256,211,270,197,281,183,290,169,296,153,300,136,301,119,300,103,296,88,290,74,281,61,270,50,257,41,243,35,228,31,212,30,195,31,178,35,162,41,147,50,133,61,120,74,108,88,99,103,93,119,89,136,88,153,389,169,393,183,399,197,408,211,420,222,433,231,447,237,462,241,478,242,495,241,512,237,528,231,542,222,556,211,570,197,581,183,590,169,596,153,600,136,601,119,600,103,596,88,590,74,581,61,570,50,557,41,543,35,528,31,512,30,495,31,478,35,462,41,447,50,433,61,420,74,408,88,399,103,393,119,389,136,388],t:[38,39,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,34,36,38,38,2,6,6,10,14,14,18,22,22,26,30,30,34,38,38,6,14,14,22,30,30,38,14,78,79,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,50,50,51,52,52,53,54,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,40,42,42,44,46,46,48,50,50,52,54,54,56,58,58,60,62,62,64,66,66,68,70,70,72,74,74,76,78,78,42,46,46,50,54,54,58,62,62,66,70,70,74,78,78,46,54,54,62,70,70,78,54],r:[[0,40],[40,40]]},"?":{a:764,p:[343,791,305,786,268,779,233,768,200,755,169,738,141,720,116,699,94,676,75,651,58,623,46,595,37,564,32,533,30,500,30,494,30,488,30,483,31,479,31,475,91,474,146,471,193,467,235,460,270,452,268,462,266,472,265,481,264,490,264,498,265,517,269,535,275,551,284,565,296,577,309,587,325,595,342,601,362,604,384,605,400,604,415,602,429,597,442,592,454,584,463,575,471,566,477,556,480,545,481,534,480,524,478,514,475,505,470,496,464,488,456,479,446,472,435,464,422,457,408,450,376,434,348,417,324,400,303,381,287,361,274,339,264,315,257,290,252,262,251,233,480,233,480,242,481,250,483,258,486,266,489,273,493,280,498,286,505,292,512,298,521,304,528,308,537,314,548,320,562,328,578,337,631,367,648,378,664,391,679,405,693,420,705,437,715,455,724,474,729,495,733,517,734,540,732,569,726,596,717,623,704,648,687,671,667,693,644,713,619,730,590,746,560,760,527,772,493,780,458,787,421,791,384,792,249,158,249,-20,481,-20,481,158],t:[110,111,0,0,1,2,2,3,4,4,5,6,6,7,8,8,9,10,10,11,12,12,13,14,14,15,16,16,17,18,18,19,20,23,24,25,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,97,98,98,99,100,100,101,102,102,103,104,104,105,106,106,107,108,108,109,110,110,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,21,22,23,25,58,60,62,62,64,66,66,68,70,84,86,88,88,90,92,92,94,96,96,98,100,100,102,104,104,106,108,108,110,2,2,6,10,10,14,18,21,22,25,57,58,62,62,66,70,83,84,88,88,92,96,96,100,104,104,108,2,2,10,18,21,25,26,57,62,70,82,83,88,88,96,104,104,2,18,18,21,26,56,57,70,81,82,88,18,26,27,55,56,70,81,88,104,18,27,28,54,55,70,80,81,104,18,28,29,53,54,70,79,80,104,18,29,30,52,53,70,78,79,104,18,30,31,51,52,70,77,78,104,18,31,32,50,51,70,76,77,104,18,32,33,49,50,70,75,76,104,18,33,34,49,70,71,74,75,104,18,34,35,49,71,72,73,74,104,18,35,36,49,72,73,104,18,36,49,73,104,104,36,37,48,49,104,104,37,38,47,48,104,104,38,39,46,47,104,104,39,40,45,46,104,104,40,41,44,45,104,104,41,42,43,44,104,104,42,43,114,115,112,112,113,114],r:[[0,112],[112,4]]},"!":{a:309,p:[30,737,31,689,32,638,34,583,36,523,37,479,44,424,51,372,56,323,59,276,62,233,247,233,250,276,253,323,258,372,265,424,272,479,272,485,272,493,273,502,273,512,274,523,276,594,277,655,278,707,279,748,279,780,30,780,38,158,38,-20,270,-20,270,158],t:[26,27,0,0,1,2,2,3,4,4,5,6,9,10,11,15,16,17,20,21,22,22,23,24,24,25,26,26,0,2,2,4,6,8,9,11,15,17,18,19,20,22,22,24,26,26,2,6,7,8,11,14,15,18,18,19,22,22,26,6,6,7,11,14,18,22,6,11,12,13,14,22,6,12,13,13,22,6,30,31,28,28,29,30],r:[[0,28],[28,4]]},"-":{a:490,p:[30,438,30,243,460,243,460,438],t:[2,3,0,0,1,2],r:[[0,4]]},"&":{a:771,p:[669,204,673,218,675,234,677,249,677,265,676,292,672,319,665,345,657,372,645,399,618,399,594,399,572,400,553,401,537,402,555,422,568,443,578,466,584,490,586,516,585,538,580,560,573,581,563,601,550,621,534,639,516,656,497,672,475,685,452,698,427,708,402,716,376,721,349,725,321,726,293,725,266,722,240,716,214,708,189,699,165,687,143,674,124,659,106,643,90,625,77,606,66,587,59,567,54,547,53,526,54,510,56,494,59,479,64,464,71,450,78,436,88,421,99,407,111,391,125,376,103,361,83,345,65,329,50,312,38,295,28,277,20,258,14,239,11,219,10,198,12,175,16,152,24,131,35,111,49,93,65,75,84,59,106,45,131,33,158,22,187,13,217,6,250,1,284,-2,320,-3,371,-1,418,5,463,15,504,30,542,48,553,38,565,28,578,17,592,6,606,-5,623,14,638,31,654,48,668,63,683,78,697,92,712,106,727,119,744,132,761,145,737,154,715,164,696,172,679,181,665,189,293,171,276,173,261,175,250,179,241,183,234,188,229,194,225,201,223,209,222,218,222,222,223,227,225,231,227,235,230,239,234,243,238,247,244,251,250,256,258,260,281,241,304,223,326,206,347,190,367,175,357,174,347,172,336,172,324,171,312,171,335,561,343,559,350,557,356,553,362,549,367,544,370,539,373,534,374,529,375,523,375,517,373,512,371,506,367,501,363,495,357,489,350,483,340,477,329,471,316,464,306,473,298,480,291,487,286,493,282,498,279,502,277,506,275,511,274,516,274,521,275,528,276,534,279,540,284,545,289,550,295,554,302,557,310,559,317,561,326,561,479,293,462,306,447,316,436,325,427,332,438,337,448,342,458,347,467,352,476,357,485,340,491,324,495,309,498,294,498,279],t:[62,184,185,185,186,187,187,188,189,183,184,62,62,63,64,64,65,66,66,67,68,68,69,119,129,130,131,131,132,133,118,119,69,69,70,71,71,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,103,104,105,109,0,1,1,2,3,3,4,5,5,6,7,7,8,9,14,15,16,16,17,18,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,32,33,34,34,35,36,36,37,38,38,39,40,40,41,42,42,43,44,44,45,46,46,47,48,48,49,169,168,169,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,60,61,61,62,185,185,187,189,182,183,62,62,64,66,66,68,119,129,131,133,117,118,69,69,71,73,73,75,77,77,79,81,81,83,85,85,87,89,89,91,93,93,95,96,102,103,105,109,1,3,3,5,7,7,9,10,14,16,18,18,20,22,22,24,26,26,28,30,30,32,34,34,36,38,38,40,42,42,44,46,46,48,169,167,168,49,49,51,53,53,55,57,59,61,185,181,182,62,62,66,119,129,133,134,116,117,69,69,73,77,77,81,85,89,93,96,101,102,105,109,3,7,7,10,11,14,18,22,22,26,30,30,34,38,38,42,46,46,169,170,166,167,49,49,53,57,57,59,185,180,181,62,62,119,120,115,116,69,69,77,85,89,96,97,100,101,105,109,7,11,14,22,30,30,38,46,46,170,171,165,166,49,49,57,185,194,180,62,62,120,121,114,115,69,69,85,89,89,97,98,99,100,105,109,11,12,46,171,172,164,165,49,49,185,189,62,121,122,113,114,69,69,89,98,98,99,105,109,12,13,46,172,173,163,164,49,62,122,123,112,113,69,98,105,106,109,13,14,30,46,173,162,163,49,62,123,124,111,112,69,98,106,107,30,173,174,161,162,49,62,124,125,111,69,98,98,107,108,30,174,175,160,161,49,62,125,126,110,111,98,98,108,109,30,175,176,159,160,49,62,126,127,139,110,98,98,109,14,30,176,177,159,49,189,62,127,128,138,139,98,30,177,178,158,159,189,62,128,129,137,138,98,30,178,179,157,158,189,194,62,129,136,137,98,30,179,140,156,157,189,194,129,134,135,136,98,30,140,141,155,156,189,134,135,98,30,141,142,154,155,189,194,134,98,30,142,143,153,154,189,193,194,98,30,143,144,152,153,189,192,193,98,14,30,144,151,152,189,191,192,98,14,144,145,150,151,189,190,191,98,14,145,146,149,150,189,189,190,98,98,14,146,148,149,189,189,98,146,147,148,189,189,146,147],r:[[0,110],[110,30],[140,40],[180,15]]},\u901F:{a:1e3,p:[948,229,953,258,960,285,967,310,976,334,921,335,871,339,826,345,787,354,752,365,949,365,949,575,722,575,722,595,970,595,970,739,722,739,722,766,524,766,524,739,275,739,275,682,239,694,201,706,161,718,118,731,73,743,7,570,59,559,111,547,163,534,214,519,266,503,300,595,524,595,524,575,298,575,298,365,499,365,465,354,427,345,384,339,337,335,285,334,294,310,301,285,308,258,313,230,316,200,309,201,301,203,294,204,286,206,278,208,278,493,19,493,18,328,69,328,69,255,57,246,43,238,29,231,13,224,-3,219,4,203,10,186,15,170,21,153,26,137,30,118,36,97,42,72,49,45,56,14,60,-6,95,12,127,29,154,45,178,59,198,73,229,59,263,47,298,36,336,27,376,20,419,14,468,10,523,7,583,5,649,4,700,4,756,5,816,7,881,8,951,11,953,38,956,63,959,85,962,105,965,124,968,140,973,157,979,174,986,190,995,206,945,199,583,180,533,181,484,183,439,186,395,189,426,200,454,211,480,223,503,235,524,248,524,194,722,194,722,251,745,236,771,223,798,211,827,200,858,190,815,186,771,184,727,182,682,180,636,180,484,459,484,488,541,488,541,459,761,488,761,459,706,459,706,488],t:[132,135,136,134,129,37,42,43,44,53,54,55,55,56,57,62,63,64,110,111,112,112,113,114,115,116,117,118,119,120,120,121,122,109,110,64,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,103,104,105,3,4,5,9,10,11,13,14,15,16,17,18,19,20,21,21,22,23,23,24,25,25,26,27,31,32,33,35,36,37,37,129,130,131,132,136,134,37,38,41,42,44,53,55,57,61,62,64,110,112,114,115,117,118,118,120,122,108,109,64,72,73,75,75,77,79,79,81,83,83,85,87,87,89,91,91,93,95,102,103,105,2,3,5,13,15,16,16,18,19,21,23,25,25,27,28,30,31,33,35,37,130,40,41,44,53,57,58,60,61,64,110,114,115,118,122,123,108,64,65,71,72,75,79,83,87,87,91,95,101,102,105,1,2,5,13,16,19,21,25,28,29,30,33,35,130,131,39,40,44,52,53,58,59,60,64,107,108,65,70,71,75,79,87,95,100,101,105,0,1,5,12,13,19,19,21,28,28,29,33,34,35,131,39,44,45,51,52,58,58,59,64,106,107,65,69,70,75,79,95,96,99,100,105,105,0,5,19,28,33,34,131,136,38,39,45,51,58,64,106,65,66,68,69,75,79,96,97,98,99,105,105,5,6,19,33,34,34,136,133,134,38,45,50,51,64,128,106,66,67,68,75,79,97,98,98,105,6,12,19,34,134,45,46,49,50,64,127,128,66,66,67,75,98,6,7,12,34,133,134,46,47,48,49,64,66,75,79,98,7,8,11,12,133,134,47,48,48,64,110,127,66,79,98,8,9,11,133,134,134,48,110,126,127,79,9,11,134,134,110,115,125,126,79,9,134,115,124,125,79,9,115,118,123,124,79,9,118,123,123,79,98,98,9,123],r:[[0,106],[106,23],[129,4],[133,4]]},\u3055:{a:1e3,p:[907,381,873,414,841,447,810,479,782,511,908,520,932,522,931,545,931,565,930,583,930,599,930,612,930,635,931,657,932,680,934,702,936,724,875,719,815,715,758,712,703,709,650,706,645,716,639,727,632,741,624,757,616,774,370,736,390,699,359,699,328,698,296,698,264,698,232,698,199,698,166,698,132,698,98,698,64,698,67,680,69,662,70,644,72,626,73,608,73,589,73,568,74,546,74,522,74,496,193,496,299,497,391,497,470,499,536,500,581,454,541,460,502,466,464,469,426,471,389,472,324,469,266,461,216,448,172,429,137,405,108,377,85,345,69,311,59,273,56,232,60,186,73,145,94,109,123,79,161,54,206,34,260,18,321,7,391,0,468,-2,526,-2,579,-1,627,0,670,2,709,4,745,6,781,10,818,14,855,20,893,26,896,48,900,70,905,94,909,119,915,145,920,170,926,195,932,219,938,241,944,263,928,259,913,256,899,253,886,250,873,248,944,347,309,276,311,282,313,288,315,292,319,296,323,298,328,301,333,302,339,304,345,305,352,305,362,305,373,306,386,306,401,306,428,305,459,303,492,299,528,294,567,287,607,278,648,268,691,257,733,245,777,231,733,225,689,220,646,217,603,215,560,214,521,214,486,215,455,216,428,217,405,219,384,221,367,224,352,228,340,231,330,236,322,241,317,247,312,254,310,261,309,269],t:[69,150,106,149,150,69,69,70,71,71,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,87,88,89,98,99,100,104,105,0,4,5,6,15,16,17,25,26,27,36,37,38,47,48,49,49,50,51,51,52,53,54,55,56,56,57,58,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,106,148,149,69,69,71,73,73,75,77,77,79,81,81,83,85,85,87,89,97,98,100,104,0,1,4,6,7,14,15,17,24,25,27,36,38,39,46,47,49,49,51,53,54,56,58,58,60,62,62,64,66,66,68,106,147,148,69,69,73,77,77,81,85,85,89,90,96,97,100,104,1,2,4,7,8,13,14,17,23,24,27,35,36,39,45,46,49,54,58,62,62,66,106,146,147,69,69,77,85,85,90,91,95,96,100,104,2,3,4,8,9,12,13,17,22,23,27,34,35,39,44,45,49,62,106,107,145,146,69,69,85,91,94,95,100,104,3,4,4,9,10,11,12,17,21,22,27,33,34,39,43,44,49,62,107,108,144,145,69,69,91,92,93,94,100,4,10,11,11,17,18,21,27,28,32,33,39,42,43,49,62,108,109,143,144,69,69,92,93,93,100,101,4,11,18,31,32,39,41,42,49,62,109,110,142,143,69,93,101,102,4,18,19,30,31,39,40,41,49,62,110,111,141,142,69,93,102,103,4,19,20,29,30,39,39,40,49,54,62,111,140,141,69,93,103,104,104,4,20,28,29,39,39,49,53,54,111,112,139,140,69,93,104,20,21,28,39,54,112,113,138,139,69,93,20,21,21,39,53,54,113,114,138,69,93,93,21,53,54,114,115,137,138,93,93,53,54,54,115,116,136,137,93,54,116,117,135,136,93,54,117,118,134,135,93,54,118,119,133,134,93,54,119,120,132,133,93,54,120,121,131,132,93,54,121,122,130,131,93,54,122,123,130,93,54,54,123,124,129,130,54,54,124,125,128,129,54,54,125,126,127,128,54,54,126,127],r:[[0,106],[106,45]]},\u3088:{a:1e3,p:[894,279,826,305,764,328,708,347,657,362,657,459,950,459,950,660,657,660,657,768,417,768,417,409,397,411,377,412,358,413,340,414,323,414,223,406,144,381,89,340,55,282,44,208,46,183,50,159,58,137,69,116,83,96,100,77,120,60,143,45,168,32,197,20,228,10,261,3,297,-3,336,-6,377,-7,455,0,521,19,573,52,613,97,640,156,685,133,732,108,781,79,834,48,889,15,915,96,930,141,942,178,952,209,961,232,967,249,416,226,415,218,412,211,408,206,404,202,397,198,390,196,381,194,371,193,359,193,346,193,335,194,325,196,316,199,309,202,303,206,298,210,295,214,293,218,292,223,293,228,294,232,297,236,301,239,306,243,312,245,319,247,328,249,337,250,348,250,360,250,373,249,387,247,401,245,417,242,417,235],t:[21,72,73,71,72,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,45,46,47,51,52,0,0,1,2,2,3,4,5,6,7,8,9,10,11,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,73,74,70,71,21,21,23,25,25,27,29,29,31,33,33,35,37,37,39,41,44,45,47,50,51,0,0,2,4,5,7,8,8,10,11,11,13,15,15,17,19,19,21,74,69,70,21,21,25,29,29,33,37,43,44,47,49,50,0,5,8,11,11,15,19,19,74,75,68,69,21,21,29,37,42,43,47,48,49,0,4,5,11,11,19,75,67,68,21,21,37,41,41,42,47,47,48,0,0,4,11,11,75,76,66,67,21,41,47,0,11,76,77,65,66,21,41,0,11,11,77,78,64,65,21,11,78,79,63,64,21,11,79,80,63,21,41,11,80,81,62,63,41,11,81,82,61,62,41,11,82,83,60,61,41,11,83,84,59,60,41,11,84,85,58,59,41,11,85,86,57,58,41,11,86,87,56,57,41,41,11,87,55,56,41,41,87,88,54,55,41,41,88,53,53,54,41],r:[[0,53],[53,36]]},\u306A:{a:1e3,p:[627,536,699,523,774,506,850,485,930,460,987,666,917,682,844,697,768,710,690,723,608,734,558,565,558,715,518,711,482,708,450,706,422,703,399,702,399,708,400,715,400,724,400,733,400,744,179,744,179,737,179,728,178,718,178,707,177,695,156,695,132,694,103,694,71,694,35,694,35,496,63,496,87,496,109,496,128,497,144,497,135,472,125,447,114,424,101,401,88,380,73,359,57,338,40,318,20,298,0,278,12,260,24,240,36,218,49,193,62,166,75,138,86,110,97,83,106,57,115,31,151,68,185,108,217,150,247,195,275,242,300,291,322,342,342,394,359,448,373,503,420,506,463,509,500,512,531,515,558,517,558,544,604,394,592,395,580,397,568,397,556,398,544,398,516,397,490,394,464,390,440,383,416,375,394,365,373,353,355,340,339,325,324,308,312,290,302,270,295,249,291,227,290,203,293,164,302,129,317,98,338,71,365,48,397,28,433,13,472,3,515,-4,562,-6,636,-1,699,15,749,42,788,80,814,128,836,111,857,93,878,74,899,55,919,36,985,258,955,276,924,292,894,307,862,321,831,334,831,483,604,483,604,216,603,210,601,205,599,200,596,196,591,193,586,190,580,188,572,187,563,187,553,187,545,189,537,190,529,193,523,197,518,200,513,204,510,208,509,213,508,217,508,222,510,225,512,229,515,232,519,234,524,236,530,237,537,238,546,239,555,239,564,239,573,238,583,237,593,236,604,234,604,223],t:[3,4,5,5,6,7,7,8,9,9,10,11,11,12,13,17,18,19,19,20,21,21,22,23,32,33,34,34,35,36,36,37,38,48,49,50,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,69,70,71,71,72,73,73,74,75,2,3,5,5,7,9,11,13,14,17,19,21,21,23,24,31,32,34,34,36,38,47,48,50,57,58,60,60,62,64,64,66,68,69,71,73,1,2,5,5,9,11,11,14,15,17,21,24,30,31,34,34,38,39,46,47,50,56,57,60,60,64,68,69,73,75,0,1,5,11,15,16,17,24,25,29,30,34,45,46,50,55,56,60,60,68,69,75,0,5,11,16,17,17,25,26,28,29,34,44,45,50,54,55,60,69,75,5,11,17,26,28,34,39,44,50,51,53,54,60,69,5,11,11,26,27,43,44,51,52,53,60,69,11,27,42,43,51,51,52,60,60,69,27,42,51,60,60,27,28,41,42,60,60,28,39,40,41,60,60,39,40,96,144,145,143,144,96,96,97,98,98,99,100,100,101,102,102,103,104,104,105,106,106,107,108,108,109,110,115,116,117,117,118,119,119,120,121,122,123,124,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,145,146,142,143,96,96,98,100,100,102,104,104,106,108,108,110,111,114,115,117,117,119,121,122,124,76,76,78,80,80,82,84,84,86,88,88,90,92,92,94,96,96,146,147,141,142,96,96,100,104,104,108,111,113,114,117,117,121,122,122,76,80,80,84,88,88,92,96,96,147,148,140,141,96,96,104,111,112,113,117,117,122,80,80,88,96,96,148,149,139,140,96,111,112,117,80,96,149,138,139,96,111,117,80,80,149,150,137,138,96,80,150,151,136,137,96,80,151,152,135,136,96,80,152,153,135,96,111,80,153,154,134,135,111,80,154,155,133,134,111,80,155,156,132,133,111,80,156,157,131,132,111,80,157,158,130,131,111,80,158,159,129,130,111,111,80,159,128,129,111,111,159,160,127,128,111,111,160,125,126,127,111,111,125,126],r:[[0,76],[76,49],[125,36]]},\u3089:{a:1e3,p:[530,511,474,506,420,496,367,484,316,467,356,535,129,561,121,538,113,517,104,497,95,477,87,460,76,441,64,419,49,395,32,367,12,337,241,231,273,252,304,271,335,287,365,299,396,310,426,317,458,323,492,328,528,330,565,331,610,329,645,322,670,312,685,296,690,277,689,269,686,262,680,256,673,250,663,245,651,240,636,236,618,233,597,230,574,228,547,226,516,224,482,223,444,222,402,222,376,222,349,223,322,224,294,226,266,228,236,231,201,234,163,238,121,243,75,248,86,227,95,204,105,181,114,156,122,131,130,105,137,79,143,54,148,30,153,6,174,5,197,3,223,2,251,2,281,1,314,1,349,0,388,0,430,0,475,0,563,2,642,10,712,23,773,40,826,63,870,90,903,123,928,160,942,203,947,250,945,279,941,307,933,334,922,360,909,384,891,407,871,427,847,446,820,463,790,478,756,491,719,500,678,507,635,512,588,513,865,511,871,530,877,549,883,569,891,589,899,609,908,628,917,646,927,664,937,681,861,696,788,709,717,721,649,730,583,738,515,744,441,749,362,754,278,757,188,760,188,756,189,751,189,746,189,740,189,733,189,718,188,703,187,687,185,672,183,656,180,640,178,624,174,610,171,596,167,582,247,581,323,578,395,573,464,568,529,561,592,552,657,540,724,526,792,510,861,492],t:[101,102,0,0,1,2,2,3,4,4,5,6,15,16,17,56,57,58,66,67,68,68,69,70,70,71,72,72,73,74,74,75,76,76,77,78,78,79,80,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,96,96,97,98,98,99,100,100,101,0,0,2,4,4,6,7,14,15,17,55,56,58,65,66,68,68,70,72,72,74,76,76,78,80,80,82,84,84,86,88,88,90,92,92,94,96,96,98,100,100,0,4,4,7,8,13,14,17,54,55,58,64,65,68,68,72,76,76,80,84,84,88,92,92,96,100,4,8,9,12,13,17,53,54,58,63,64,68,68,76,84,84,92,100,4,9,10,11,12,17,52,53,58,62,63,68,4,10,11,11,17,18,51,52,58,61,62,68,4,11,18,50,51,58,60,61,68,100,4,18,49,50,58,60,68,84,100,18,19,48,49,58,59,60,84,100,19,20,48,58,59,100,20,21,47,48,59,100,21,22,46,47,59,100,22,23,45,46,59,100,23,24,44,45,59,100,24,25,44,59,84,100,25,26,43,44,84,100,26,27,42,43,84,100,27,28,41,42,84,100,28,29,40,41,84,100,29,30,39,40,84,84,100,30,38,39,84,84,30,31,37,38,84,84,31,32,36,37,84,84,32,33,35,36,84,84,33,34,34,35,84,146,147,103,111,112,113,113,114,115,115,116,117,117,118,119,119,120,121,121,122,123,136,137,138,145,146,103,110,111,113,113,115,117,117,119,121,121,123,124,135,136,138,144,145,103,109,110,113,113,117,121,121,124,125,134,135,138,143,144,103,108,109,113,113,121,125,133,134,138,143,103,104,107,108,113,113,125,126,132,133,138,142,143,104,106,107,113,113,126,127,131,132,138,141,142,104,105,106,113,113,127,128,130,131,138,141,104,105,105,113,128,129,130,138,140,141,105,105,128,129,129,138,139,139,140,105,105,129,139],r:[[0,103],[103,45]]},\u308A:{a:1e3,p:[554,732,525,730,497,725,470,720,444,712,418,703,394,692,371,680,349,666,329,651,330,666,331,680,333,693,334,704,335,715,336,725,338,735,339,745,341,755,343,765,87,751,77,686,68,620,63,555,59,490,58,424,58,391,59,359,61,328,62,300,65,272,329,304,326,317,323,330,321,343,320,355,320,367,322,394,327,419,335,442,347,463,362,483,380,500,400,515,423,526,448,535,476,540,484,541,493,542,501,543,509,543,517,543,543,542,567,538,588,531,607,521,624,509,637,494,648,478,656,459,660,438,662,415,660,388,653,363,642,340,626,320,606,301,580,284,550,269,514,256,474,244,428,235,377,226,319,219,256,214,186,210,111,208,140,186,167,165,191,144,212,124,231,104,247,84,261,64,273,43,283,22,291,0,370,2,444,8,514,17,578,31,639,49,694,70,743,94,787,122,826,154,859,189,886,227,907,268,922,311,931,358,934,408,932,446,927,481,918,515,906,547,890,578,871,606,849,631,824,654,797,674,766,692,733,707,698,718,662,726,623,731,583,733],t:[115,116,0,0,1,2,2,3,4,4,5,6,6,7,8,18,19,20,20,21,22,22,23,24,24,25,26,26,27,28,28,29,30,30,31,32,75,76,77,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,96,97,97,98,99,99,100,101,101,102,103,103,104,105,105,106,107,107,108,109,109,110,111,111,112,113,113,114,115,115,0,2,2,4,6,6,8,9,17,18,20,20,22,24,24,26,28,28,30,32,74,75,77,84,85,87,87,89,91,91,93,95,95,97,99,99,101,103,103,105,107,107,109,111,111,113,115,115,2,6,16,17,20,20,24,28,28,32,33,73,74,77,83,84,87,87,91,95,95,99,103,103,107,111,111,115,6,15,16,20,20,28,33,72,73,77,82,83,87,87,95,103,103,111,6,14,15,20,20,33,34,71,72,77,81,82,87,103,6,9,13,14,20,20,34,35,71,77,78,80,81,87,12,13,20,20,35,36,70,71,78,79,80,87,11,12,20,20,36,37,70,78,79,10,11,20,20,37,38,69,70,79,9,10,20,20,38,39,69,79,87,9,20,39,68,69,87,9,39,40,67,68,87,9,40,41,66,67,87,9,41,42,65,66,87,9,42,43,65,87,103,9,43,44,64,65,103,9,44,45,63,64,103,9,45,46,62,63,103,9,46,47,61,62,103,9,47,48,60,61,103,9,48,49,59,60,103,9,49,50,58,59,103,9,50,51,57,58,103,9,51,52,56,57,103,103,9,52,55,56,103,103,52,53,54,55,103,103,53,54],r:[[0,117]]},\u6E2F:{a:1e3,p:[890,221,903,213,919,204,936,193,956,182,957,187,957,192,958,197,958,201,958,205,961,231,964,256,967,278,970,299,973,318,976,335,980,353,984,370,989,387,994,404,963,413,933,422,905,432,879,441,855,450,987,450,987,592,858,592,858,614,947,614,947,743,858,743,858,767,654,767,654,743,589,743,589,767,386,767,386,743,297,743,297,713,292,715,282,718,270,723,253,729,233,736,198,748,167,759,140,768,117,775,97,780,4,620,52,610,100,599,146,585,192,568,238,550,257,585,257,522,238,530,221,537,205,543,190,550,176,555,163,560,149,565,136,569,122,573,108,577,7,424,45,414,80,403,113,392,142,380,169,367,96,378,86,337,77,299,67,263,59,230,50,199,41,169,31,138,21,106,9,74,-3,40,29,35,66,28,110,19,160,9,215,-3,221,21,228,53,237,91,247,136,259,188,276,261,282,213,285,182,304,193,319,202,331,209,339,213,344,216,344,120,345,97,347,77,350,60,355,45,361,33,368,23,376,15,385,8,395,3,407,0,419,-2,435,-4,453,-5,473,-6,495,-6,499,-6,510,-6,527,-6,551,-6,581,-5,618,-5,661,-5,711,-5,767,-5,830,-5,848,-3,864,1,877,9,889,19,898,33,905,50,911,69,916,90,920,115,923,142,897,149,875,156,855,162,839,167,825,172,879,172,879,228,436,278,459,295,702,295,702,278,555,153,553,153,550,153,548,153,545,153,542,153,538,152,536,153,533,153,531,154,530,155,529,157,528,159,527,163,526,167,526,172,732,172,731,168,730,165,729,162,728,160,727,158,726,156,724,155,722,154,720,153,717,153,376,438,343,428,310,419,276,411,241,405,270,450,409,450,386,592,260,592,297,660,297,614,386,614,589,422,595,430,601,438,606,444,610,450,641,450,670,413,581,413,589,614,654,614,654,592,589,592,244,387,248,376,252,366,254,359,256,354,213,360,239,401],t:[185,201,198,186,53,54,55,56,57,58,59,60,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,180,181,197,197,190,191,191,192,193,196,197,181,182,70,71,74,75,76,206,207,76,77,78,147,150,147,78,84,85,86,89,90,91,91,92,93,93,94,95,97,98,99,103,104,166,177,151,152,152,153,154,154,155,156,165,166,104,104,105,106,106,107,108,108,109,110,110,111,112,112,113,114,114,115,116,116,117,118,118,119,120,120,121,122,122,123,124,128,129,130,130,131,132,132,133,134,134,135,136,136,137,138,138,139,140,144,145,146,146,0,1,1,2,3,3,4,5,5,6,7,7,8,9,18,19,20,24,25,26,28,29,30,31,32,33,35,36,37,38,39,40,44,45,46,46,47,48,48,49,50,50,51,52,52,53,186,187,188,189,189,185,198,200,186,54,54,55,57,58,60,62,62,64,66,66,68,70,179,180,197,197,191,193,196,181,182,182,71,72,74,76,207,206,76,77,77,147,148,83,84,86,88,89,91,91,93,95,96,97,99,103,166,167,177,152,154,164,165,104,104,106,108,108,110,112,112,114,116,116,118,120,120,122,124,127,128,130,130,132,134,134,136,138,138,140,141,146,1,3,3,5,7,17,18,20,24,26,27,28,30,31,31,33,34,35,37,38,43,44,46,46,48,50,50,52,186,187,189,198,200,54,57,58,62,66,66,70,182,178,179,197,197,193,194,182,72,73,73,74,207,206,77,148,82,83,86,87,88,91,96,99,100,177,154,156,163,164,104,104,108,112,112,116,120,126,127,130,130,134,138,138,141,142,146,3,7,16,17,20,24,27,28,28,31,34,35,38,40,42,43,46,46,50,186,187,198,199,200,57,58,58,66,182,184,178,197,182,73,207,205,206,148,81,82,86,86,87,91,96,100,101,177,156,157,162,163,104,104,112,120,125,126,130,130,138,142,146,7,9,15,16,20,24,28,34,34,35,40,42,46,186,58,182,183,184,197,194,182,207,208,204,205,148,80,81,86,86,91,95,96,101,102,161,162,104,104,120,124,124,125,130,130,142,143,146,9,10,14,15,20,41,42,186,200,58,183,196,182,208,203,204,148,79,80,86,86,95,96,96,102,103,160,161,104,104,124,130,130,143,144,146,10,11,13,14,20,40,41,186,200,183,184,196,208,202,202,203,148,78,79,86,96,103,167,159,160,104,146,11,12,12,13,20,40,186,187,200,184,194,196,202,148,78,86,96,158,159,104,146,12,20,34,40,187,200,194,195,196,148,149,150,78,96,157,158,104,144,146,20,34,187,199,200,195,196,150,96,167,177,157,104,144,20,21,24,34,199,199,200,196,149,150,167,176,177,104,144,21,22,24,199,196,176,104,130,144,22,23,23,24,196,175,176,130,144,23,196,174,175,130,130,144,196,173,174,130,130,196,149,172,173,130,130,149,167,171,172,130,130,167,168,170,171,130,130,168,169,169,170,130],r:[[0,147],[147,4],[151,27],[178,7],[185,5],[190,8],[198,4],[202,7]]},\u65E9:{a:1e3,p:[927,287,927,752,73,752,73,287,380,287,380,257,13,257,13,96,380,96,380,-7,622,-7,622,96,989,96,989,257,622,257,622,287,325,607,675,607,675,579,325,579,325,432,325,460,675,460,675,432],t:[3,19,16,3,20,21,23,20,3,5,6,7,8,9,10,11,12,13,15,0,1,2,3,16,19,3,21,23,3,4,5,7,8,8,10,11,11,13,14,1,2,16,18,19,21,23,4,5,5,8,11,1,16,17,18,21,22,5,11,14,1,17,18,5,14,15,1,18,22,23,5,15,1,22,23,23,15,1],r:[[0,16],[16,4],[20,4]]},\u671D:{a:1e3,p:[531,753,533,644,534,562,536,494,536,439,537,398,537,371,537,341,537,312,536,286,535,263,534,241,533,221,532,201,530,183,529,166,528,150,526,134,524,117,521,99,518,80,515,60,515,199,372,199,372,221,509,221,509,583,372,583,372,606,515,606,515,741,372,741,372,767,177,767,177,741,23,741,23,606,177,606,177,583,39,583,39,221,177,221,177,199,23,199,23,39,177,39,177,4,372,4,372,39,515,39,515,43,550,38,586,31,622,20,659,7,696,-8,703,36,709,85,713,138,715,196,716,259,716,263,776,263,776,202,776,198,775,195,775,192,774,190,773,188,771,186,769,185,766,184,762,183,758,183,754,183,751,183,747,183,745,184,742,184,748,170,754,156,759,141,762,126,766,111,768,94,770,76,772,58,774,37,776,16,778,-4,807,-4,832,-2,855,0,875,2,893,6,907,10,920,15,931,21,939,27,946,34,951,42,955,50,958,60,959,70,960,81,958,753,204,469,345,469,345,442,204,442,204,332,204,359,345,359,345,332,774,434,775,385,716,385,716,434,716,603,773,603,773,556,716,556],t:[121,2,3,116,5,6,21,22,23,24,25,26,28,29,30,31,32,33,34,35,36,38,39,40,40,109,106,40,110,111,113,110,40,42,43,44,45,46,47,48,49,50,54,55,56,56,57,58,58,59,60,77,78,79,87,88,89,89,90,91,91,92,93,93,94,95,95,96,97,97,98,99,99,100,101,101,102,103,103,104,105,105,0,1,1,2,121,120,121,3,4,5,116,115,116,6,24,26,27,28,30,31,31,33,34,34,36,37,38,40,106,109,40,111,113,40,41,42,44,45,45,47,48,53,54,56,56,58,60,76,77,79,87,89,91,91,93,95,95,97,99,99,101,103,1,121,118,120,3,4,4,116,117,115,6,7,28,31,34,37,38,106,108,109,111,113,41,42,42,45,48,52,53,56,56,60,61,75,76,79,86,87,91,91,95,99,99,103,105,105,1,118,120,4,117,115,7,8,27,28,34,34,37,106,108,111,112,113,42,48,51,52,56,74,75,79,85,86,91,91,99,105,105,118,119,120,117,114,115,8,9,27,34,106,112,113,48,50,51,56,73,74,79,84,85,91,91,105,119,119,120,114,115,9,10,27,106,107,108,112,48,50,56,61,72,73,79,83,84,91,91,119,114,115,10,11,24,27,107,107,108,48,71,72,79,82,83,91,91,114,115,115,11,12,23,24,107,70,71,79,81,82,91,115,12,13,23,107,48,69,70,79,80,81,91,115,13,14,21,23,48,69,79,80,115,14,15,21,48,50,68,69,80,115,15,16,20,21,50,67,68,80,115,16,17,19,20,50,67,80,91,115,17,18,18,19,50,66,67,91,115,18,50,65,66,91,115,50,61,64,65,91,115,61,62,63,64,91,91,115,62,62,63,91],r:[[0,106],[106,4],[110,4],[114,4],[118,4]]},\u99C5:{a:1e3,p:[960,747,521,748,521,570,521,510,521,448,520,392,520,343,519,300,518,264,516,231,513,198,510,166,506,134,502,103,502,113,502,328,433,328,433,355,494,355,494,460,433,460,433,487,494,487,494,592,433,592,433,619,501,619,501,749,37,749,37,217,44,217,43,197,41,179,40,162,38,146,37,132,34,117,32,99,28,80,25,58,20,34,16,14,40,12,64,9,86,6,108,3,128,0,130,19,132,43,134,71,135,103,137,140,138,135,139,127,140,116,142,102,145,86,147,67,149,50,151,33,152,16,153,-1,216,9,215,27,213,46,211,65,208,85,206,106,202,126,199,146,196,165,193,183,190,200,140,200,141,217,354,217,355,212,356,207,357,202,357,197,357,193,356,185,355,178,352,173,349,168,344,165,332,200,275,200,279,189,283,176,287,161,291,144,296,125,301,106,305,86,309,68,312,49,315,31,345,39,348,-1,373,1,396,3,416,7,433,11,448,15,460,21,471,27,480,36,487,46,493,57,492,52,491,45,489,38,487,29,485,19,501,19,519,19,538,18,560,16,584,14,608,12,630,9,650,6,669,3,686,0,689,25,692,52,695,82,697,113,699,147,700,184,702,227,703,274,703,327,704,384,719,384,721,347,724,312,729,279,734,249,742,221,750,194,760,169,771,145,783,123,797,102,812,81,830,59,849,37,870,14,893,-9,900,12,907,35,916,60,926,85,937,112,948,138,959,162,969,183,979,201,989,217,965,231,945,244,927,258,913,272,902,287,892,302,885,319,879,339,875,360,872,384,960,384,784,585,784,538,704,538,704,543,704,585,223,619,293,619,293,592,223,592,293,487,293,460,223,460,223,487,293,355,293,328,223,328,223,355,204,196,205,188,207,178,210,164,213,148,214,143,216,135,218,125,220,112,223,97,226,80,229,63,231,47,233,30,234,13,297,27,290,69,283,107,276,142,269,173,261,200,203,200],t:[3,174,175,173,174,3,14,15,16,17,18,19,21,22,23,25,26,27,28,29,180,179,180,29,29,183,184,182,183,29,29,187,188,186,187,29,40,41,42,45,46,47,47,48,49,49,50,51,51,52,53,53,54,55,60,61,62,62,63,64,64,65,66,66,67,68,68,69,70,70,71,72,85,86,87,96,97,98,98,99,100,100,101,102,102,103,104,104,105,106,106,107,108,113,114,115,123,124,125,125,126,127,127,128,129,129,130,131,131,132,133,135,136,137,137,138,139,139,140,141,141,142,143,143,144,145,145,146,147,147,148,149,149,150,151,159,160,161,170,171,0,0,1,2,2,3,175,173,3,4,13,14,16,17,19,20,21,23,24,25,27,28,28,180,177,179,29,184,182,29,188,186,29,30,39,40,42,44,45,47,47,49,51,51,53,55,59,60,62,62,64,66,66,68,70,70,72,73,85,87,88,95,96,98,98,100,102,102,104,106,106,108,109,112,113,115,122,123,125,125,127,129,129,131,133,135,137,139,139,141,143,143,145,147,147,149,151,158,159,161,2,175,176,173,4,5,24,25,28,28,177,178,179,184,181,182,188,185,186,30,31,38,39,42,43,44,47,51,55,56,58,59,62,62,66,70,85,88,89,94,95,98,98,102,106,111,112,115,121,122,125,125,129,133,135,139,143,143,147,151,157,158,161,0,2,176,173,5,6,24,28,178,186,31,32,37,38,42,42,43,47,57,58,62,62,70,73,85,89,90,93,94,98,98,106,109,110,111,115,120,121,125,125,133,134,135,143,151,156,157,161,0,176,172,173,6,7,21,24,178,186,32,33,36,37,42,42,47,51,56,57,62,85,90,91,92,93,98,109,110,115,119,120,125,135,151,152,155,156,161,170,0,172,173,7,8,20,21,178,186,33,34,35,36,42,51,56,62,85,91,92,92,98,109,109,115,116,118,119,125,135,152,153,154,155,161,169,170,172,173,8,9,17,20,178,34,35,42,51,62,73,84,85,92,109,116,117,117,118,125,135,153,154,154,161,162,168,169,172,173,9,10,16,17,178,34,42,51,84,92,109,109,117,125,135,154,162,167,168,172,173,10,11,13,16,178,34,51,73,83,84,109,109,125,134,135,162,163,167,172,173,173,11,12,13,178,179,34,73,74,82,83,109,135,163,164,166,167,173,173,12,13,13,179,181,186,34,74,81,82,109,135,164,165,13,181,182,186,74,75,80,81,109,135,165,166,13,182,185,185,186,75,79,80,109,135,166,173,13,185,75,78,79,109,134,135,173,13,75,76,77,78,109,109,134,173,13,76,77,109,173,13,13,77,109,209,210,189,189,190,191,191,192,193,202,203,204,204,205,206,206,207,208,208,209,189,189,191,193,201,202,204,204,206,208,208,189,193,200,201,204,204,208,193,199,200,204,204,193,194,198,199,204,204,194,195,197,198,204,204,195,196,196,197,204],r:[[0,172],[172,5],[177,4],[181,4],[185,4],[189,22]]}};function bp(n,{size:t=1,track:e=.02,space:i=.34,caps:s=!0,widths:r}={}){let a=0,o=[];for(let c of n){let l=s?c.c.toUpperCase():c.c;if(l===" "){a+=i*t;continue}let h=Dh[l];h&&(o.push({...c,g:h,x:a}),a+=(h.a/1e3+e)*t)}return{o,w:a-e*t}}function Ce(n,t={}){let{size:e=1,depth:i=.25,front:s="#ffdc00",side:r="#14110f",align:a=.5,stagger:o=0,off:c=1e9,mode:l=0,rise:h=3,drop:f=6,sink:u=0,flat:d=!1,keep:p=1}=t,{o:_,w:m}=bp(n,t),g=e/1e3,v=[],S=[],b=[],E=[],T=[],x=[],w=[],N=Kt(s),C=Kt(r),D=-m*a,U=-i;_.forEach((G,j)=>{let tt=G.g,vt=D+G.x,Ut=vt+tt.a*g/2,J=G.on+o*j,dt=180+j%40,yt=G.front?Kt(G.front):N,Ct=(ce,Nt,jt,me,Xt,Ne)=>(v.push(ce,Nt,jt),S.push(...me),b.push(Xt.x*255,Xt.y*255,Xt.z*255,p*255),E.push(0,dt,Ne,0),T.push(Ut,d?0:l===1||l===3?e*.37:0,0),x.push(J,G.off??c),v.length/3-1),mt=tt.p.length/2,zt=v.length/3;for(let ce=0;ce<mt;ce++)Ct(vt+tt.p[ce*2]*g,tt.p[ce*2+1]*g,0,[0,0,1],yt,0);for(let ce of tt.t)w.push(zt+ce);if(i>0)for(let[ce,Nt]of tt.r)for(let jt=0;jt<Nt;jt++){let me=ce+jt,Xt=ce+(jt+1)%Nt,Ne=vt+tt.p[me*2]*g,Fe=tt.p[me*2+1]*g,je=vt+tt.p[Xt*2]*g,Se=tt.p[Xt*2+1]*g,kn=Math.hypot(je-Ne,Se-Fe)||1,ze=[(Se-Fe)/kn,-(je-Ne)/kn,0],Qe=Ct(Ne,Fe,0,ze,C,255);Ct(je,Se,0,ze,C,255),Ct(je,Se,U,ze,C,255),Ct(Ne,Fe,U,ze,C,255),w.push(Qe,Qe+2,Qe+1,Qe,Qe+3,Qe+2)}});let V=new Fn,P=(G,j,tt,vt,Ut)=>V.setAttribute(G,new We(new vt(j),tt,Ut));P("position",v,3,Float32Array),P("normal",S,3,Float32Array),P("aCol",b,4,Uint8Array,!0),P("aMat",E,4,Uint8Array),P("aPiv",T,3,Float32Array),P("aOn",x,2,Float32Array),V.setIndex(w);let W={uNow:ue.uStep,uRise:{value:new Qt(l,h,f,u)}},[Y,k]=uh(W),et=new Ye(V,Y);return et.userData.depth=k,et.frustumCulled=!1,et.width=m,et.userData.type=!0,et}var Ll=n=>{let t=[];return n.s.forEach(([e,i,s,r,a],o)=>{a&&o&&t.push({c:" ",on:e});for(let c of r)t.push({c,on:e})}),t},Nn=n=>{let t=[];for(let[e,i,s,r,a]of n.s){(a||!t.length)&&t.push({on:e,end:e+i,ch:[]});let o=t[t.length-1];o.end=e+i;for(let c of r)o.ch.push({c,on:e})}return t},yi=(n,t=-1e6)=>[...n].map(e=>({c:e,on:t}));var _s={mono:0,lamp:0,cut:1e6,win:.12,key:[.5,.7,-.5],lit:"#ffffff",shd:"#7a78b0",fog:"#8fb0d0",f0:40,f1:190,fa:.85,A:"#2a62c0",B:"#7fc0ea",C:"#e8f6ff",stars:0,sun:[0,.1,1],sunR:0,sunC:"#fff6d8",cov:0,cl:"#ffffff",cd:"#a9c4e6",ray:0,r1:"#ffdc00",r2:"#ff3d7f",rim:"#fff2c0",rimA:0,ink:"#0d0b12",sea0:"#0b4f7a",sea1:"#1f86a8",sea2:"#eafcff",far0:45,far1:150},oi={sodium:{..._s,mono:1,lamp:1,win:.05,key:[.4,.8,.2],A:"#06060b",B:"#0a090e",C:"#1c1206",fog:"#0f0a06",f0:26,f1:120,stars:.9,rim:"#ffb21a",rimA:.9,ink:"#060507",far0:60,far1:160},blue:{..._s,win:.2,key:[.75,.42,.35],lit:"#a9c4f0",shd:"#3b4a92",fog:"#4f7fb4",f0:30,f1:170,A:"#0e1c52",B:"#2c55a6",C:"#8fd6cc",stars:.7,rim:"#c8fff0",rimA:.75,ink:"#080a1c",sea0:"#0c2560",sea1:"#1d4a94",sea2:"#a6f0e0"},rave:{..._s,win:.35,key:[-.55,.62,-.5],lit:"#fff7dc",shd:"#8c3f9c",fog:"#ff7a9c",f0:34,f1:150,A:"#ff3d7f",B:"#ff7a3d",C:"#ffdc00",ray:1,sun:[0,.1,1],rim:"#fff36b",rimA:.8,ink:"#160812",sea0:"#7a1f78",sea1:"#ff3d7f",sea2:"#ffdc00"},dawn:{..._s,win:.1,key:[.5,.85,-.25],lit:"#fff0d6",shd:"#957fca",fog:"#f2a58c",f0:36,f1:170,A:"#3a4fb4",B:"#f2867a",C:"#ffe08a",cov:.42,cl:"#ffd0a0",cd:"#c86a8c",sun:[.75,.06,.55],rim:"#fff0b0",rimA:.7,ink:"#150c1e",sea0:"#34409a",sea1:"#f2867a",sea2:"#fff0b8"},cold:{..._s,win:.02,sun:[.96,.075,.26],key:[.45,.7,.3],lit:"#d3dfe8",shd:"#7488a6",fog:"#b8c8d4",f0:14,f1:90,fa:.95,A:"#8fa5ba",B:"#aebfcd",C:"#cfdae0",cov:0,rim:"#ffffff",rimA:.35,ink:"#1a2030",sea0:"#6f8ba4",sea1:"#8fa8bb",sea2:"#dbe6ea"},gold:{..._s,win:0,key:[.93,.22,.28],lit:"#fff0bc",shd:"#c0607e",fog:"#ffc27a",f0:24,f1:150,A:"#f0705c",B:"#ffac52",C:"#fff2a6",sun:[.96,.075,.26],sunR:.075,sunC:"#fffdf0",cov:.34,cl:"#fff3c0",cd:"#f28a6a",rim:"#fffbe0",rimA:1,ink:"#2a0f1c",sea0:"#d8606a",sea1:"#ff9a5a",sea2:"#fff6c8"},day:{..._s,win:0,key:[.62,.66,-.42],lit:"#ffffff",shd:"#7b8fdc",fog:"#a9dcf5",f0:55,f1:320,fa:.8,A:"#1168d8",B:"#3aa6f0",C:"#c9f1ff",cov:.55,cl:"#ffffff",cd:"#b9d3f5",rim:"#ffffff",rimA:.55,ink:"#0e1030",sea0:"#0a78b8",sea1:"#22b0d4",sea2:"#f4ffff"},memory:{..._s,win:0,key:[-.6,.6,.3],lit:"#ffeec8",shd:"#e09a6a",fog:"#ffd9a0",f0:16,f1:80,fa:.95,A:"#ffb26a",B:"#ffcf90",C:"#fff0cc",rim:"#fffdf0",rimA:.7,ink:"#5a2a1a",far0:30,far1:90}},Sp=new Set(["lit","shd","fog","A","B","C","sunC","cl","cd","r1","r2","rim","ink","sea0","sea1","sea2"]),wp=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),r=a=>Math.round((i>>a&255)*(1-e)+(s>>a&255)*e);return"#"+(r(16)<<16|r(8)<<8|r(0)).toString(16).padStart(6,"0")},li=(n,t,e)=>{if(e<=0)return n;if(e>=1)return t;let i={};for(let s in n){let r=n[s],a=t[s];i[s]=Sp.has(s)?wp(r,a,e):Array.isArray(r)?r.map((o,c)=>o+(a[c]-o)*e):r+(a-r)*e}return i.lamp=e<.5?n.lamp:t.lamp,i},qt=(n,t)=>({...typeof n=="string"?oi[n]:n,...t}),V0=new Map,Tn=n=>{let t=V0.get(n);return t||(t=Kt(n),V0.size>4e3&&V0.clear(),V0.set(n,t)),t};function Nh(n,t=0){ue.uMono.value=n.mono,ue.uLamp.value.set(n.lamp,15,5.6,n.cut),ue.uWin.value=n.win,ue.uKey.value.set(...n.key).normalize(),ue.uLit.value.copy(Tn(n.lit)),ue.uShd.value.copy(Tn(n.shd)),ue.uFog.value.set(n.f0,n.f1,n.fa,0),ue.uFogC.value.copy(Tn(n.fog));let e=Tn(n.rim);ue.uRim.value.set(e.x,e.y,e.z,n.rimA),ue.uInk.value.copy(Tn(n.ink)),ue.uSea.value[0].copy(Tn(n.sea0)),ue.uSea.value[1].copy(Tn(n.sea1)),ue.uSea.value[2].copy(Tn(n.sea2)),Gs.uFar.value.set(n.far0,n.far1),wn.uA.value.copy(Tn(n.A)),wn.uB.value.copy(Tn(n.B)),wn.uC.value.copy(Tn(n.C)),wn.uStar.value=n.stars,wn.uSun.value.set(...n.sun,n.sunR),wn.uSunC.value.copy(Tn(n.sunC)),wn.uCov.value=n.cov,wn.uCl.value.copy(Tn(n.cl)),wn.uCd.value.copy(Tn(n.cd)),wn.uRay.value.set(n.ray,n.spin||0,16,0),wn.uR1.value.copy(Tn(n.r1)),wn.uR2.value.copy(Tn(n.r2)),wn.uSkyT.value=t}var Ca=n=>new F(n[0],n[1],n[2]),Dl=n=>{let t=new we;for(let e of n.children){let i=new Ye(e.geometry,e.material);i.userData={...e.userData},i.frustumCulled=e.frustumCulled,i.position.copy(e.position),i.rotation.copy(e.rotation),t.add(i)}return t},G0=class{constructor(t){this.ink=new B0(t),this.S=new Is,this.cam=new Pn(40,16/9,.05,1500),this.hud=new we,this.S.add(this.hud),this.types=new Map,this.sets={},this.live=[],this.figs={m:new Cr("mina"),j:new Cr("jo")},this.S.add(this.figs.m.obj,this.figs.j.obj),this.ghosts=[],this.balls=[],this.asp=16/9}set(t){if(this.sets[t])return this.sets[t];let e;if(t==="bridge")e=Ch(),e.birds=Il(9),e.birds.forEach(i=>e.add(i));else if(t==="station")e=this.dressStation(Ph());else if(t==="sea"){e=new we;let i=Ih();e.tiles=Array.from({length:5},()=>{let r=Dl(i);return e.add(r),r});let s=Lh();e.world=s,e.wheel=s.wheel,e.add(s),e.birds=Il(14),e.birds.forEach(r=>e.add(r))}else if(t==="void")e=new we;else{k0.length=0;let i=Rh(t,{brick:11,pastel:5,shops:23}[t]);for(let s of k0){let r=Ce(yi(s.t),{size:.62,depth:.03,front:s.c,side:s.c,track:.05,keep:0});r.position.set(s.x*s.sd-s.sd*.02,s.y+.04,s.z),r.rotation.y=-s.sd*Math.PI/2,r.userData.side=s.sd,r.userData.sign=1,i.add(r)}if(t!=="shops"){let s=Ce(yi("SLOW"),{size:2,depth:0,front:"#f6f1e2",flat:!0,keep:0});s.scale.set(.42,1.25,1),s.position.set(1.62,.012,34),s.rotation.order="YXZ",s.rotation.set(-Math.PI/2,Math.PI,0),i.add(s)}e=new we,e.tiles=[i,Dl(i),Dl(i)],e.tiles.forEach(s=>e.add(s)),e.len=xs}return this.sets[t]=e,this.S.add(e),e}dressStation(t){let e=new we,i=new oe;i.still(),((a,o,c)=>{i.tube([[0,0,a],[0,0,o]],.44,"#1c1b22",0,28)})(-.1,.1);for(let a of[-1,1]){i.tube([[0,0,a*.1],[0,0,a*.108]],.385,"#fffdf0",At.glow,28);for(let o=0;o<12;o++){let c=o*Math.PI/6,l=o%3?.32:.28;i.tube([[Math.sin(c)*l,Math.cos(c)*l,a*.112],[Math.sin(c)*.36,Math.cos(c)*.36,a*.112]],o%3?.009:.016,"#1c1b22",At.glow,4)}}e.add(i.mesh()),e.position.set(.1,3.05,5.5),e.hands=[[.2,.018],[.31,.012],[.33,.006]].flatMap(([a,o],c)=>[-1,1].map(l=>{let h=new oe;h.still(),h.box(-o,-.05,l*.118-.003,o,a,l*.118+.003,c===2?"#e0202c":"#1c1b22",At.glow);let f=h.mesh(!1);return f.k=c,f.s=l,e.add(f),f})),t.add(e),t.clock=e;let r=(a,o,c,l,h,f,u)=>{let d=Ce(yi(a),{size:f,depth:.01,front:u,side:u,track:.03});return d.position.set(o,c,l),d.rotation.y=h,t.add(d),d};for(let a of[-34,38])r("SALTWICK",-1.02,1.42,a+1.35,Math.PI/2,.42,"#fffdf0"),r("SALTWICK",-1.24,1.42,a+1.35,-Math.PI/2,.42,"#fffdf0");{let a=new oe;a.still(),a.box(-3.4,2.7,-7.06,-1.2,3.45,-6.94,"#17161c"),a.box(-3.3,3.45,-7.02,-3.24,4.1,-6.98,"#1c1b22"),a.box(-1.36,3.45,-7.02,-1.3,4.1,-6.98,"#1c1b22"),t.add(a.mesh());for(let o of[1,-1]){let c=r("05:12",-2.3,3.1,o>0?-6.93:-7.07,o>0?0:Math.PI,.3,"#ffb21a"),l=r("DEPARTED",-2.3,2.79,o>0?-6.93:-7.07,o>0?0:Math.PI,.26,"#ffb21a")}}return t}ghost(t){for(;this.ghosts.length<=t;){let e=new Cr("jo");this.S.add(e.obj),this.ghosts.push(e)}return this.ghosts[t]}ball(t){if(!this.ballG){let e=new oe;e.still(),e.ball(0,0,0,1,"#ffdc00",17,16),this.ballG=e.geo()}for(;this.balls.length<=t;){let e=Rl(this.ballG);this.S.add(e),this.balls.push(e)}return this.balls[t]}type(t,e){let i=this.types.get(t);return i||(i=e(),this.types.set(t,i),this.S.add(i)),this.live.push(i),i.visible=!0,i}view(t,e,i){let{cam:s}=this;for(let u in this.sets)this.sets[u].visible=!1;for(let u of this.types.values())u.visible=!1;for(let u of this.ghosts)u.obj.visible=!1;for(let u of this.balls)u.visible=!1;Nh(t.pal,e.t),ue.uStep.value=e.st,ue.uBeat.value=e.beat;let r=this.set(t.set||"brick");r.visible=!0;let a=t.cam;if(s.fov=a.fov||40,s.aspect=this.asp,s.up.set(Math.sin(a.roll||0),Math.cos(a.roll||0),0),a.up&&s.up.set(...a.up),s.position.set(...a.p),s.lookAt(Ca(a.t)),a.roll&&!a.up&&(s.up.set(0,1,0),s.lookAt(Ca(a.t)),s.rotateZ(a.roll)),s.near=a.near||.05,s.updateProjectionMatrix(),s.updateMatrixWorld(),r.tiles){let u=r.len||Pl,d=r.tiles.length,p=Math.floor((t.cz??s.position.z)/u)-(d>>1)+(d>3?1:0);r.tiles.forEach((_,m)=>{_.position.z=(p+m)*u}),r.world&&(r.world.position.z=Math.floor(s.position.z/u)*u*0)}if(t.wz!==void 0&&r.world&&(r.world.position.z=t.wz),r.traverse(u=>{u.userData.side&&(u.visible=t.hide!==2&&!(u.userData.sign&&t.signs===!1)&&u.userData.side!==t.hide),u.userData.car&&(u.visible=t.cars!==!1)}),r.open){let u=t.bridge||{};r.open(u.open??.9),r.bars(u.bars??0),r.ship.position.set(u.ship??-500,-4.3+.1*Math.sin(e.t*1.3),0),r.lights.forEach(d=>d.visible=u.lights??!0)}if(r.clock){let u=18600+(t.clock??e.t),d=u/43200*6.28319,p=u%3600/3600*6.28319,_=Math.floor(u%60)/60*6.28319;for(let m of r.clock.hands)m.rotation.z=-m.s*[d,p,_][m.k]}r.fence&&(r.fence.visible=t.fence!==!1),r.wheel&&(r.wheel.rotation.z=e.t*.12*(t.wheel||1)),r.birds&&r.birds.forEach((u,d)=>{if(u.visible=t.birds!==null,!u.visible)return;let[p,_,m,g]=u.r,v=t.birds||{x:9,y:5,z:(t.m?t.m.z:0)+14,r:9},S=e.t*(.25+.2*p)+_*6.283;u.position.set(v.x+Math.cos(S)*v.r*(.5+m),v.y+g*5+Math.sin(e.t+p*9)*.6,v.z+Math.sin(S)*v.r*(.6+p)),u.rotation.set(0,-S,.3),u.scale.setScalar(1.5);for(let b of u.w)b.rotation.z=b.s*(.15+.55*Math.sin(e.t*(5+3*p)+_*9))*(Math.sin(e.t*.8+_*20)>-.2?1:.15)}),ue.uHop.value.set(...t.hop||[0,0,0,0]);let o=Ca(a.t).sub(s.position).setY(0).normalize(),c=new F(-o.z,0,o.x),l=ue.uKey.value,h=t.fs??(l.dot(c)>=0?1:-1);for(let u of["m","j"]){let d=this.figs[u],p=t[u];d.obj.visible=!!p,p&&this.pose(d,p,t,o,c,h)}(t.ghosts||[]).forEach((u,d)=>{let p=this.ghost(d);p.obj.visible=!0,this.pose(p,u,t,o,c,h)}),(t.balls||[]).forEach((u,d)=>{let p=this.ball(d);p.visible=!0,p.position.set(u.x,u.y,u.z),p.rotation.set(u.rx||0,u.ry||0,u.rz||0);let _=u.sq||0;p.scale.set(u.r*(1+_*.5),u.r*(1-_),u.r*(1+_*.5))}),this.live=[],this.hud.position.copy(s.position),this.hud.quaternion.copy(s.quaternion),this.hud.updateMatrixWorld();for(let u of t.type||[]){let d=this.type(u.key,u.make);if(u.hud){let[p,_,m,g=0,v=0,S=1]=u.hud,b=Math.tan(s.fov*Math.PI/360)*m;d.parent!==this.hud&&this.hud.add(d),d.position.set(p*b*(u.fit===0?1:this.asp/1.7778),_*b,-m),d.rotation.set(0,v,g),d.scale.setScalar(b*S*(u.fit===0?1:Math.min(1,this.asp/1.7778)))}else{if(u.leaf!==void 0){let p=r.leaf[u.leaf];d.parent!==p&&p.add(d)}d.position.set(...u.p),d.rotation.order="YXZ",d.rotation.set(...u.r||[0,0,0]),Array.isArray(u.s)?d.scale.set(...u.s):d.scale.setScalar(u.s||1)}}(t.extra||[]).forEach(u=>{let d=this.types.get(u.key);d||(d=u.make(),this.types.set(u.key,d),this.S.add(d)),d.visible=!0,u.set&&u.set(d)});let f=t.focus?Ca(t.focus):t.m?new F(t.m.x||0,1,t.m.z):Ca(a.t);if(t.pal.lamp){let u=Math.round(f.z/15),d=null,p=1e9;for(let _=u-1;_<=u+1;_++){if(_*15>t.pal.cut)continue;let m=(Math.abs(_)%2?-1:1)*3.7,g=Math.abs(_*15-f.z);g<p&&(p=g,d=[m,5.6,_*15])}d&&ue.uKey.value.set(d[0]-f.x,d[1]-.8,d[2]-f.z).normalize()}this.ink.view(this.S,s,i,{focus:f,span:t.span||15,line:t.line,weight:t.weight})}pose(t,e,i,s,r,a){t.apply({...e.P,x:e.x||0,y:e.y||0,z:e.z||0,yaw:e.yaw||0,pitch:e.pitch||0,roll:e.roll||0}),t.face.set(e.face||{});let o=t.u.uFigL.value;if(i.pal.lamp||e.fl===0)o.w=0;else{o.set(0,0,0,1);let c=r.clone().multiplyScalar(a*.75).addScaledVector(s,-(e.fl??.62));o.set(c.x,.62,c.z,1);let l=Math.hypot(o.x,o.y,o.z);o.x/=l,o.y/=l,o.z/=l}t.tint(e.tint),t.u.uFlat.value=e.flat||0,t.hull.visible=e.hull!==0,t.u.uHull.value=e.hull??1}};var Xn={bpm:172,lines:[{bar:24,en:"Streetlights dying one by one",ja:"\u8857\u706F\u304C\u4E00\u3064\u305A\u3064\u6D88\u3048\u3066\u3044\u304F",s:[[384,4,66,"Street",1],[388,2,66,"lights",0],[390,4,66,"dy",1],[394,4,64,"ing",0],[400,3,62,"one",1],[403,3,64,"by",1],[406,7,66,"one",1]]},{bar:26,en:"Six more stops and then you're gone",ja:"\u3042\u3068\u516D\u99C5\u3067 \u541B\u306F\u3044\u306A\u304F\u306A\u308B",s:[[416,4,71,"Six",1],[420,2,69,"more",1],[422,4,71,"stops",1],[426,4,69,"and",1],[432,3,67,"then",1],[435,3,64,"you're",1],[438,7,62,"gone",1]]},{bar:28,en:"Shoes untied and out of breath",ja:"\u9774\u3072\u3082\u306F\u307B\u3069\u3051\u3066 \u606F\u3082\u5207\u308C\u3066",s:[[448,4,66,"Shoes",1],[452,2,66,"un",1],[454,4,69,"tied",0],[458,4,66,"and",1],[464,3,69,"out",1],[467,3,71,"of",1],[470,7,69,"breath",1]]},{bar:30,en:"I only know there's one street left",ja:"\u308F\u304B\u308B\u306E\u306F \u6B8B\u308A\u306E\u901A\u308A\u304C\u4E00\u672C\u3063\u3066\u3053\u3068\u3060\u3051",s:[[478,2,64,"I",1],[480,4,69,"on",1],[484,2,69,"ly",0],[486,4,73,"know",1],[490,4,69,"there's",1],[496,3,71,"one",1],[499,3,69,"street",1],[502,7,64,"left",1]]},{bar:32,en:"If I'd said it yesterday",ja:"\u6628\u65E5\u306E\u3046\u3061\u306B\u8A00\u3048\u3066\u3044\u305F\u3089",s:[[512,4,66,"If",1],[516,2,66,"I'd",1],[518,4,71,"said",1],[522,4,66,"it",1],[528,3,74,"yes",1],[531,3,73,"ter",0],[534,7,71,"day",0]]},{bar:34,en:"Would you still have gone away",ja:"\u305D\u308C\u3067\u3082\u541B\u306F\u884C\u3063\u3066\u3057\u307E\u3063\u305F\u304B\u306A",s:[[544,4,71,"Would",1],[548,2,71,"you",1],[550,4,74,"still",1],[554,4,71,"have",1],[560,3,74,"gone",1],[563,3,71,"a",1],[566,7,69,"way",0]]},{bar:36,en:"There's one thing that I have to say",ja:"\u3069\u3046\u3057\u3066\u3082\u8A00\u308F\u306A\u304D\u3083\u3044\u3051\u306A\u3044\u3053\u3068\u304C\u3042\u308B",s:[[574,2,71,"There's",1],[576,4,71,"one",1],[580,2,74,"thing",1],[582,4,71,"that",1],[586,4,74,"I",1],[592,3,76,"have",1],[595,3,74,"to",1],[598,7,71,"say",1]]},{bar:38,en:"I'm on my way, I'm on my way",ja:"\u4ECA\u5411\u304B\u3063\u3066\u308B \u4ECA\u5411\u304B\u3063\u3066\u308B",s:[[606,2,69,"I'm",1],[608,4,74,"on",1],[612,2,71,"my",1],[614,6,74,"way,",1],[622,2,74,"I'm",1],[624,4,73,"on",1],[628,2,74,"my",1],[630,10,76,"way",1]]},{bar:40,en:"I'm running faster than goodbye",ja:"\u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[638,2,62,"I'm",1],[640,4,71,"run",1],[644,2,69,"ning",0],[646,6,74,"fast",1],[652,4,71,"er",0],[656,4,73,"than",1],[660,2,74,"good",1],[662,8,76,"bye",0]]},{bar:42,en:"Hold the morning, hold the light",ja:"\u671D\u3088\u5F85\u3063\u3066 \u5149\u3088\u5F85\u3063\u3066",s:[[672,4,73,"Hold",1],[676,2,69,"the",1],[678,6,73,"morn",1],[684,4,69,"ing,",0],[688,4,71,"hold",1],[692,2,73,"the",1],[694,8,74,"light",1]]},{bar:44,en:"One more corner, one more mile",ja:"\u3042\u3068\u4E00\u3064\u89D2\u3092\u66F2\u304C\u3063\u3066 \u3042\u3068\u4E00\u30DE\u30A4\u30EB",s:[[704,4,71,"One",1],[708,2,69,"more",1],[710,6,74,"cor",1],[716,4,71,"ner,",0],[720,4,73,"one",1],[724,2,76,"more",1],[726,8,78,"mile",1]]},{bar:46,en:"And I'll be standing by your side",ja:"\u305D\u3057\u305F\u3089\u541B\u306E\u96A3\u306B\u7ACB\u3063\u3066\u308B",s:[[734,2,69,"And",1],[736,4,78,"I'll",1],[740,2,76,"be",1],[742,6,74,"stand",1],[748,4,69,"ing",0],[752,4,71,"by",1],[756,2,69,"your",1],[758,8,74,"side",1]]},{bar:48,en:"I'm running faster than goodbye",ja:"\u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[766,2,62,"I'm",1],[768,4,71,"run",1],[772,2,69,"ning",0],[774,6,74,"fast",1],[780,4,71,"er",0],[784,4,73,"than",1],[788,2,74,"good",1],[790,8,76,"bye",0]]},{bar:50,en:"Let the whole world fly right by",ja:"\u4E16\u754C\u3058\u3085\u3046\u304C\u6A2A\u3092\u98DB\u3073\u904E\u304E\u3066\u3044\u3051\u3070\u3044\u3044",s:[[800,4,73,"Let",1],[804,2,70,"the",1],[806,6,78,"whole",1],[812,4,76,"world",1],[816,4,74,"fly",1],[820,2,73,"right",1],[822,8,71,"by",1]]},{bar:52,en:"Hear my heart beat, hear it climb",ja:"\u805E\u3044\u3066 \u5FC3\u81D3\u304C\u9CF4\u3063\u3066 \u4E0A\u304C\u3063\u3066\u3044\u304F\u306E\u3092",s:[[832,4,67,"Hear",1],[836,2,69,"my",1],[838,6,71,"heart",1],[844,4,74,"beat,",1],[848,4,74,"hear",1],[852,2,76,"it",1],[854,8,78,"climb",1]]},{bar:54,en:"Faster, faster than goodbye",ja:"\u901F\u304F \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F",s:[[864,4,74,"Fast",1],[868,4,71,"er,",0],[872,4,76,"fast",1],[876,4,73,"er",0],[880,4,74,"than",1],[884,2,76,"good",1],[886,9,74,"bye",0]]},{bar:56,en:"I'm on my way",ja:"\u4ECA\u5411\u304B\u3063\u3066\u308B",s:[[894,2,74,"I'm",1],[896,4,74,"on",1],[900,2,71,"my",1],[902,8,69,"way",1]]},{bar:56,en:"I'm on my way",ja:"\u4ECA\u5411\u304B\u3063\u3066\u308B",s:[[910,2,73,"I'm",1],[912,4,73,"on",1],[916,2,76,"my",1],[918,8,73,"way",1]]},{bar:57,en:"I'm on my way",ja:"\u4ECA\u5411\u304B\u3063\u3066\u308B",s:[[926,2,73,"I'm",1],[928,4,76,"on",1],[932,2,73,"my",1],[934,8,69,"way",1]]},{bar:58,en:"I'm on my way",ja:"\u4ECA\u5411\u304B\u3063\u3066\u308B",s:[[942,2,74,"I'm",1],[944,4,74,"on",1],[948,2,76,"my",1],[950,8,78,"way",1]]},{bar:80,en:"I'm running faster than goodbye",ja:"\u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[1278,2,62,"I'm",1],[1280,4,71,"run",1],[1284,2,69,"ning",0],[1286,6,74,"fast",1],[1292,4,71,"er",0],[1296,4,73,"than",1],[1300,2,74,"good",1],[1302,8,76,"bye",0]]},{bar:82,en:"Hold the morning, hold the light",ja:"\u671D\u3088\u5F85\u3063\u3066 \u5149\u3088\u5F85\u3063\u3066",s:[[1312,4,73,"Hold",1],[1316,2,69,"the",1],[1318,6,73,"morn",1],[1324,4,69,"ing,",0],[1328,4,71,"hold",1],[1332,2,73,"the",1],[1334,8,74,"light",1]]},{bar:84,en:"One more corner, one more mile",ja:"\u3042\u3068\u4E00\u3064\u89D2\u3092\u66F2\u304C\u3063\u3066 \u3042\u3068\u4E00\u30DE\u30A4\u30EB",s:[[1344,4,71,"One",1],[1348,2,69,"more",1],[1350,6,74,"cor",1],[1356,4,71,"ner,",0],[1360,4,73,"one",1],[1364,2,76,"more",1],[1366,8,78,"mile",1]]},{bar:86,en:"And I'll be standing by your side",ja:"\u305D\u3057\u305F\u3089\u541B\u306E\u96A3\u306B\u7ACB\u3063\u3066\u308B",s:[[1374,2,69,"And",1],[1376,4,78,"I'll",1],[1380,2,76,"be",1],[1382,6,74,"stand",1],[1388,4,69,"ing",0],[1392,4,71,"by",1],[1396,2,69,"your",1],[1398,8,74,"side",1]]},{bar:88,en:"I'm running faster than goodbye",ja:"\u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[1406,2,62,"I'm",1],[1408,4,71,"run",1],[1412,2,69,"ning",0],[1414,6,74,"fast",1],[1420,4,71,"er",0],[1424,4,73,"than",1],[1428,2,74,"good",1],[1430,8,76,"bye",0]]},{bar:90,en:"Let the whole world fly right by",ja:"\u4E16\u754C\u3058\u3085\u3046\u304C\u6A2A\u3092\u98DB\u3073\u904E\u304E\u3066\u3044\u3051\u3070\u3044\u3044",s:[[1440,4,73,"Let",1],[1444,2,70,"the",1],[1446,6,78,"whole",1],[1452,4,76,"world",1],[1456,4,74,"fly",1],[1460,2,73,"right",1],[1462,8,71,"by",1]]},{bar:92,en:"Hear my heart beat, hear it climb",ja:"\u805E\u3044\u3066 \u5FC3\u81D3\u304C\u9CF4\u3063\u3066 \u4E0A\u304C\u3063\u3066\u3044\u304F\u306E\u3092",s:[[1472,4,67,"Hear",1],[1476,2,69,"my",1],[1478,6,71,"heart",1],[1484,4,74,"beat,",1],[1488,4,74,"hear",1],[1492,2,76,"it",1],[1494,8,78,"climb",1]]},{bar:94,en:"Faster, faster than goodbye",ja:"\u901F\u304F \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F",s:[[1504,4,74,"Fast",1],[1508,4,71,"er,",0],[1512,4,76,"fast",1],[1516,4,73,"er",0],[1520,4,74,"than",1],[1524,2,76,"good",1],[1526,9,74,"bye",0]]},{bar:106,en:"Platform cold and tracks are bare",ja:"\u51B7\u3048\u305F\u30DB\u30FC\u30E0\u306B \u7A7A\u3063\u307D\u306E\u7DDA\u8DEF",s:[[1696,4,66,"Plat",1],[1700,2,66,"form",0],[1702,4,66,"cold",1],[1706,4,64,"and",1],[1712,3,62,"tracks",1],[1715,3,64,"are",1],[1718,8,66,"bare",1]]},{bar:108,en:"Echo of you everywhere",ja:"\u3069\u3053\u3082\u304B\u3057\u3053\u3082\u541B\u306E\u3053\u3060\u307E",s:[[1728,4,71,"Ech",1],[1732,2,69,"o",0],[1734,4,71,"of",1],[1738,4,69,"you",1],[1744,3,67,"ev",1],[1747,3,64,"ery",0],[1750,9,62,"where",0]]},{bar:112,en:"Then footsteps falling down the stairs",ja:"\u305D\u306E\u3068\u304D \u968E\u6BB5\u3092\u99C6\u3051\u4E0B\u308A\u308B\u8DB3\u97F3",s:[[1790,2,66,"Then",1],[1792,4,71,"foot",1],[1796,2,71,"steps",0],[1798,4,74,"fall",1],[1802,4,73,"ing",0],[1808,3,71,"down",1],[1811,3,69,"the",1],[1814,8,66,"stairs",1]]},{bar:114,en:"And suddenly I see you there",ja:"\u6C17\u304C\u3064\u304F\u3068 \u305D\u3053\u306B\u541B\u304C\u3044\u305F",s:[[1822,2,67,"And",1],[1824,4,71,"sud",1],[1828,2,71,"den",0],[1830,4,74,"ly",0],[1834,4,71,"I",1],[1840,3,74,"see",1],[1843,3,76,"you",1],[1846,9,74,"there",1]]},{bar:118,en:"You were running",ja:"\u541B\u306F\u8D70\u3063\u3066\u305F",s:[[1884,2,62,"You",1],[1886,2,62,"were",1],[1888,6,71,"run",1],[1894,14,69,"ning",0]]},{bar:120,en:"You were running too",ja:"\u541B\u3082\u8D70\u3063\u3066\u305F",s:[[1916,2,64,"You",1],[1918,2,64,"were",1],[1920,6,74,"run",1],[1926,8,71,"ning",0],[1936,66,76,"too",1]]},{bar:126,en:"We're running, we're running",ja:"\u8D70\u3063\u3066\u308B \u3075\u305F\u308A\u3067\u8D70\u3063\u3066\u308B",s:[[2014,2,76,"We're",1],[2016,4,79,"run",1],[2020,10,76,"ning,",0],[2030,2,77,"we're",1],[2032,4,81,"run",1],[2036,10,77,"ning",0]]},{bar:132,en:"We're running faster than goodbye",ja:"\u3075\u305F\u308A\u3067 \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[2110,2,65,"We're",1],[2112,4,74,"run",1],[2116,2,72,"ning",0],[2118,6,77,"fast",1],[2124,4,74,"er",0],[2128,4,76,"than",1],[2132,2,77,"good",1],[2134,8,79,"bye",0]]},{bar:134,en:"Past the morning, past the light",ja:"\u671D\u3092\u8FFD\u3044\u8D8A\u3057\u3066 \u5149\u3092\u8FFD\u3044\u8D8A\u3057\u3066",s:[[2144,4,76,"Past",1],[2148,2,72,"the",1],[2150,6,76,"morn",1],[2156,4,72,"ing,",0],[2160,4,74,"past",1],[2164,2,76,"the",1],[2166,8,77,"light",1]]},{bar:136,en:"No more corners, no more miles",ja:"\u3082\u3046\u66F2\u304C\u308A\u89D2\u3082 \u6B8B\u308A\u306E\u8DDD\u96E2\u3082\u306A\u3044",s:[[2176,4,74,"No",1],[2180,2,72,"more",1],[2182,6,77,"cor",1],[2188,4,74,"ners,",0],[2192,4,76,"no",1],[2196,2,79,"more",1],[2198,8,81,"miles",1]]},{bar:138,en:"Now you're standing by my side",ja:"\u4ECA \u541B\u306F\u96A3\u306B\u7ACB\u3063\u3066\u308B",s:[[2208,4,81,"Now",1],[2212,2,79,"you're",1],[2214,6,77,"stand",1],[2220,4,72,"ing",0],[2224,4,74,"by",1],[2228,2,72,"my",1],[2230,8,77,"side",1]]},{bar:140,en:"We're running faster than goodbye",ja:"\u3075\u305F\u308A\u3067 \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[2238,2,65,"We're",1],[2240,4,74,"run",1],[2244,2,72,"ning",0],[2246,6,77,"fast",1],[2252,4,74,"er",0],[2256,4,76,"than",1],[2260,2,77,"good",1],[2262,8,79,"bye",0]]},{bar:142,en:"Let the whole world fly right by",ja:"\u4E16\u754C\u3058\u3085\u3046\u304C\u6A2A\u3092\u98DB\u3073\u904E\u304E\u3066\u3044\u3051\u3070\u3044\u3044",s:[[2272,4,76,"Let",1],[2276,2,73,"the",1],[2278,6,81,"whole",1],[2284,4,79,"world",1],[2288,4,77,"fly",1],[2292,2,76,"right",1],[2294,8,74,"by",1]]},{bar:144,en:"Hear our heartbeats, hear them climb",ja:"\u805E\u3044\u3066 \u3075\u305F\u308A\u306E\u5FC3\u81D3\u304C\u4E0A\u304C\u3063\u3066\u3044\u304F\u306E\u3092",s:[[2304,4,70,"Hear",1],[2308,2,72,"our",1],[2310,6,74,"heart",1],[2316,4,77,"beats,",0],[2320,4,77,"hear",1],[2324,2,79,"them",1],[2326,8,81,"climb",1]]},{bar:146,en:"Faster, faster than goodbye",ja:"\u901F\u304F \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F",s:[[2336,4,77,"Fast",1],[2340,4,74,"er,",0],[2344,4,79,"fast",1],[2348,4,76,"er",0],[2352,4,77,"than",1],[2356,2,79,"good",1],[2358,9,77,"bye",0]]},{bar:156,en:"We're running faster than goodbye",ja:"\u3075\u305F\u308A\u3067 \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F\u8D70\u3063\u3066\u308B",s:[[2494,2,65,"We're",1],[2496,4,74,"run",1],[2500,2,72,"ning",0],[2502,6,77,"fast",1],[2508,4,74,"er",0],[2512,4,76,"than",1],[2516,2,77,"good",1],[2518,8,79,"bye",0]]},{bar:158,en:"Let the whole world fly right by",ja:"\u4E16\u754C\u3058\u3085\u3046\u304C\u6A2A\u3092\u98DB\u3073\u904E\u304E\u3066\u3044\u3051\u3070\u3044\u3044",s:[[2528,4,76,"Let",1],[2532,2,73,"the",1],[2534,6,81,"whole",1],[2540,4,79,"world",1],[2544,4,77,"fly",1],[2548,2,76,"right",1],[2550,8,74,"by",1]]},{bar:160,en:"Hear our heartbeats, hear them climb",ja:"\u805E\u3044\u3066 \u3075\u305F\u308A\u306E\u5FC3\u81D3\u304C\u4E0A\u304C\u3063\u3066\u3044\u304F\u306E\u3092",s:[[2560,4,70,"Hear",1],[2564,2,72,"our",1],[2566,6,74,"heart",1],[2572,4,77,"beats,",0],[2576,4,77,"hear",1],[2580,2,79,"them",1],[2582,8,81,"climb",1]]},{bar:162,en:"Faster, faster than goodbye",ja:"\u901F\u304F \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F",s:[[2592,4,77,"Fast",1],[2596,4,74,"er,",0],[2600,4,79,"fast",1],[2604,4,76,"er",0],[2608,4,77,"than",1],[2612,2,79,"good",1],[2614,9,81,"bye",0]]},{bar:168,en:"Faster, faster than goodbye",ja:"\u901F\u304F \u3055\u3088\u306A\u3089\u3088\u308A\u901F\u304F",s:[[2688,4,77,"Fast",1],[2692,4,74,"er,",0],[2696,4,79,"fast",1],[2700,4,76,"er",0],[2704,4,77,"than",1],[2708,2,79,"good",1],[2710,9,77,"bye",0]]}],mouth:[[384,4,"i",0],[388,2,"a",0],[390,4,"a",0],[394,4,"i",1],[400,3,"a",0],[403,3,"a",1],[406,7,"a",0],[416,4,"i",0],[420,2,"o",1],[422,4,"a",0],[426,4,"a",1],[432,3,"e",0],[435,3,"o",0],[438,7,"o",0],[448,4,"o",0],[452,2,"a",1],[454,4,"a",0],[458,4,"a",1],[464,3,"a",1],[467,3,"u",1],[470,7,"e",1],[478,2,"a",1],[480,4,"o",1],[484,2,"i",0],[486,4,"o",0],[490,4,"e",0],[496,3,"a",0],[499,3,"i",0],[502,7,"e",0],[512,4,"i",1],[516,2,"a",1],[518,4,"e",0],[522,4,"i",1],[528,3,"e",0],[531,3,"u",0],[534,7,"e",0],[544,4,"o",0],[548,2,"o",0],[550,4,"i",0],[554,4,"a",0],[560,3,"o",0],[563,3,"u",1],[566,7,"e",0],[574,2,"e",0],[576,4,"a",0],[580,2,"i",0],[582,4,"a",0],[586,4,"a",1],[592,3,"a",0],[595,3,"o",0],[598,7,"e",0],[606,2,"a",1],[608,4,"a",1],[612,2,"a",1],[614,6,"e",0],[622,2,"a",1],[624,4,"a",1],[628,2,"a",1],[630,10,"e",0],[638,2,"a",1],[640,4,"a",0],[644,2,"i",0],[646,6,"a",1],[652,4,"u",0],[656,4,"a",0],[660,2,"o",0],[662,8,"a",1],[672,4,"o",0],[676,2,"u",0],[678,6,"o",1],[684,4,"i",0],[688,4,"o",0],[692,2,"u",0],[694,8,"a",0],[704,4,"a",0],[708,2,"o",1],[710,6,"o",0],[716,4,"u",0],[720,4,"a",0],[724,2,"o",1],[726,8,"a",1],[734,2,"a",1],[736,4,"a",1],[740,2,"i",1],[742,6,"a",0],[748,4,"i",0],[752,4,"a",1],[756,2,"o",0],[758,8,"a",0],[766,2,"a",1],[768,4,"a",0],[772,2,"i",0],[774,6,"a",1],[780,4,"u",0],[784,4,"a",0],[788,2,"o",0],[790,8,"a",1],[800,4,"e",0],[804,2,"u",0],[806,6,"o",0],[812,4,"u",0],[816,4,"a",1],[820,2,"a",0],[822,8,"a",1],[832,4,"i",0],[836,2,"a",1],[838,6,"a",0],[844,4,"i",1],[848,4,"i",0],[852,2,"i",1],[854,8,"a",0],[864,4,"a",1],[868,4,"u",0],[872,4,"a",1],[876,4,"u",0],[880,4,"a",0],[884,2,"o",0],[886,9,"a",1],[894,2,"a",1],[896,4,"a",1],[900,2,"a",1],[902,8,"e",0],[910,2,"a",1],[912,4,"a",1],[916,2,"a",1],[918,8,"e",0],[926,2,"a",1],[928,4,"a",1],[932,2,"a",1],[934,8,"e",0],[942,2,"a",1],[944,4,"a",1],[948,2,"a",1],[950,8,"e",0],[1278,2,"a",1],[1280,4,"a",0],[1284,2,"i",0],[1286,6,"a",1],[1292,4,"u",0],[1296,4,"a",0],[1300,2,"o",0],[1302,8,"a",1],[1312,4,"o",0],[1316,2,"u",0],[1318,6,"o",1],[1324,4,"i",0],[1328,4,"o",0],[1332,2,"u",0],[1334,8,"a",0],[1344,4,"a",0],[1348,2,"o",1],[1350,6,"o",0],[1356,4,"u",0],[1360,4,"a",0],[1364,2,"o",1],[1366,8,"a",1],[1374,2,"a",1],[1376,4,"a",1],[1380,2,"i",1],[1382,6,"a",0],[1388,4,"i",0],[1392,4,"a",1],[1396,2,"o",0],[1398,8,"a",0],[1406,2,"a",1],[1408,4,"a",0],[1412,2,"i",0],[1414,6,"a",1],[1420,4,"u",0],[1424,4,"a",0],[1428,2,"o",0],[1430,8,"a",1],[1440,4,"e",0],[1444,2,"u",0],[1446,6,"o",0],[1452,4,"u",0],[1456,4,"a",1],[1460,2,"a",0],[1462,8,"a",1],[1472,4,"i",0],[1476,2,"a",1],[1478,6,"a",0],[1484,4,"i",1],[1488,4,"i",0],[1492,2,"i",1],[1494,8,"a",0],[1504,4,"a",1],[1508,4,"u",0],[1512,4,"a",1],[1516,4,"u",0],[1520,4,"a",0],[1524,2,"o",0],[1526,9,"a",1],[1696,4,"a",1],[1700,2,"o",1],[1702,4,"o",0],[1706,4,"a",1],[1712,3,"a",0],[1715,3,"a",1],[1718,8,"e",1],[1728,4,"e",1],[1732,2,"o",0],[1734,4,"u",1],[1738,4,"o",0],[1744,3,"e",1],[1747,3,"i",0],[1750,9,"e",0],[1790,2,"e",0],[1792,4,"o",1],[1796,2,"e",0],[1798,4,"o",1],[1802,4,"i",0],[1808,3,"a",0],[1811,3,"u",0],[1814,8,"e",0],[1822,2,"a",1],[1824,4,"a",0],[1828,2,"u",0],[1830,4,"i",0],[1834,4,"a",1],[1840,3,"i",0],[1843,3,"o",0],[1846,9,"e",0],[1884,2,"o",0],[1886,2,"u",0],[1888,6,"a",0],[1894,14,"i",0],[1916,2,"o",0],[1918,2,"u",0],[1920,6,"a",0],[1926,8,"i",0],[1936,66,"o",0],[2014,2,"i",0],[2016,4,"a",0],[2020,10,"i",0],[2030,2,"i",0],[2032,4,"a",0],[2036,10,"i",0],[2110,2,"i",0],[2112,4,"a",0],[2116,2,"i",0],[2118,6,"a",1],[2124,4,"u",0],[2128,4,"a",0],[2132,2,"o",0],[2134,8,"a",1],[2144,4,"a",1],[2148,2,"u",0],[2150,6,"o",1],[2156,4,"i",0],[2160,4,"a",1],[2164,2,"u",0],[2166,8,"a",0],[2176,4,"o",0],[2180,2,"o",1],[2182,6,"o",0],[2188,4,"u",0],[2192,4,"o",0],[2196,2,"o",1],[2198,8,"a",1],[2208,4,"a",0],[2212,2,"o",0],[2214,6,"a",0],[2220,4,"i",0],[2224,4,"a",1],[2228,2,"a",1],[2230,8,"a",0],[2238,2,"i",0],[2240,4,"a",0],[2244,2,"i",0],[2246,6,"a",1],[2252,4,"u",0],[2256,4,"a",0],[2260,2,"o",0],[2262,8,"a",1],[2272,4,"e",0],[2276,2,"u",0],[2278,6,"o",0],[2284,4,"u",0],[2288,4,"a",1],[2292,2,"a",0],[2294,8,"a",1],[2304,4,"i",0],[2308,2,"a",1],[2310,6,"a",0],[2316,4,"i",1],[2320,4,"i",0],[2324,2,"e",0],[2326,8,"a",0],[2336,4,"a",1],[2340,4,"u",0],[2344,4,"a",1],[2348,4,"u",0],[2352,4,"a",0],[2356,2,"o",0],[2358,9,"a",1],[2494,2,"i",0],[2496,4,"a",0],[2500,2,"i",0],[2502,6,"a",1],[2508,4,"u",0],[2512,4,"a",0],[2516,2,"o",0],[2518,8,"a",1],[2528,4,"e",0],[2532,2,"u",0],[2534,6,"o",0],[2540,4,"u",0],[2544,4,"a",1],[2548,2,"a",0],[2550,8,"a",1],[2560,4,"i",0],[2564,2,"a",1],[2566,6,"a",0],[2572,4,"i",1],[2576,4,"i",0],[2580,2,"e",0],[2582,8,"a",0],[2592,4,"a",1],[2596,4,"u",0],[2600,4,"a",1],[2604,4,"u",0],[2608,4,"a",0],[2612,2,"o",0],[2614,9,"a",1],[2688,4,"a",1],[2692,4,"u",0],[2696,4,"a",1],[2700,4,"u",0],[2704,4,"a",0],[2708,2,"o",0],[2710,9,"a",1]],chops:[[64,4,"FAST"],[68,6,"ER"],[96,4,"FAST"],[100,6,"ER"],[184,2,"FAST"],[186,2,"ER"],[188,2,"FAST"],[190,2,"ER"],[248,2,"FAST"],[250,2,"ER"],[252,2,"FAST"],[254,2,"ER"],[282,2,"RUN"],[284,2,"RUN"],[286,2,"RUN"],[314,2,"RUN"],[316,2,"RUN"],[318,2,"RUN"],[346,2,"RUN"],[348,2,"RUN"],[350,2,"RUN"],[368,2,"FAST"],[370,2,"ER"],[372,2,"FAST"],[374,2,"ER"],[376,2,"FAST"],[378,4,"ER"],[960,2,"ON"],[962,2,"MY"],[964,4,"WAY"],[968,2,"ON"],[970,2,"MY"],[972,4,"WAY"],[976,2,"ON"],[978,2,"MY"],[980,4,"WAY"],[984,2,"ON"],[986,2,"MY"],[988,4,"WAY"],[992,2,"WAY"],[994,2,"WAY"],[996,2,"WAY"],[998,2,"WAY"],[1e3,1,"WAY"],[1001,1,"WAY"],[1002,1,"WAY"],[1003,1,"WAY"],[1004,1,"WAY"],[1005,1,"WAY"],[1006,1,"WAY"],[1007,1,"WAY"],[1016,3,"FAST"],[1019,4,"ER"],[1052,1.5,"FAST"],[1054,1.5,"ER"],[1084,1.5,"FAST"],[1086,1.5,"ER"],[1116,1.5,"FAST"],[1118,1.5,"ER"],[1164,1.5,"FAST"],[1166,1.5,"ER"],[1180,1.5,"FAST"],[1182,1.5,"ER"],[1196,1.5,"FAST"],[1198,1.5,"ER"],[1212,1.5,"FAST"],[1214,1.5,"ER"],[1228,1.5,"FAST"],[1230,1.5,"ER"],[1244,1.5,"FAST"],[1246,1.5,"ER"],[1260,1.5,"FAST"],[1262,1.5,"ER"],[1272,2,"RUN"],[1274,2,"RUN"],[1276,1,"RUN"],[1277,1,"RUN"],[1278,2,"RUN"],[1552,2,"FAST"],[1554,2,"ER"],[1562,1,"FAST"],[1563,1,"FAST"],[1564,2,"FAST"],[1566,2,"ER"],[1584,2,"FAST"],[1586,2,"ER"],[1594,1,"FAST"],[1595,1,"FAST"],[1596,2,"FAST"],[1598,2,"ER"],[1616,2,"FAST"],[1618,2,"ER"],[1626,1,"FAST"],[1627,1,"FAST"],[1628,2,"FAST"],[1630,2,"ER"],[1648,2,"RUN"],[1650,2,"RUN"],[1652,2,"RUN"],[1654,2,"RUN"],[1656,6,"RUN"],[2048,2,"RUN"],[2050,2,"NING"],[2052,4,"RUN"],[2056,2,"RUN"],[2058,2,"NING"],[2060,4,"RUN"],[2064,2,"RUN"],[2066,2,"NING"],[2068,4,"RUN"],[2072,2,"RUN"],[2074,2,"NING"],[2076,4,"RUN"],[2080,2,"RUN"],[2082,2,"RUN"],[2084,2,"RUN"],[2086,2,"RUN"],[2088,1,"RUN"],[2089,1,"RUN"],[2090,1,"RUN"],[2091,1,"RUN"],[2092,1,"RUN"],[2093,1,"RUN"],[2094,1,"RUN"],[2095,1,"RUN"],[2104,3,"FAST"],[2107,4,"ER"],[2380,1.5,"FAST"],[2382,1.5,"ER"],[2396,1.5,"FAST"],[2398,1.5,"ER"],[2412,1.5,"FAST"],[2414,1.5,"ER"],[2428,1.5,"FAST"],[2430,1.5,"ER"],[2444,1.5,"FAST"],[2446,1.5,"ER"],[2460,1.5,"FAST"],[2462,1.5,"ER"],[2476,1.5,"FAST"],[2478,1.5,"ER"]],drums:{kick:[128,132,136,140,144,148,152,156,160,164,168,172,176,180,184,188,192,196,200,204,208,212,216,220,224,228,232,236,240,244,248,252,256,260,264,268,272,276,280,284,288,292,296,300,304,308,312,316,320,324,328,332,336,340,344,348,352,356,360,364,368,372,384,388,392,396,400,404,408,412,416,420,424,428,432,436,440,444,448,452,456,460,464,468,472,476,480,484,488,492,496,500,504,508,512,516,520,524,528,532,536,540,544,548,552,556,560,564,568,572,576,580,584,588,592,596,600,604,608,612,616,620,624,628,1024,1028,1032,1036,1040,1044,1048,1052,1056,1060,1064,1068,1072,1076,1080,1084,1086,1088,1092,1096,1100,1104,1108,1112,1116,1120,1124,1128,1132,1136,1140,1144,1146,1148,1149,1150,1151,1152,1156,1160,1164,1168,1172,1176,1180,1184,1188,1192,1196,1200,1204,1208,1212,1214,1216,1220,1224,1228,1232,1236,1240,1244,1248,1252,1256,1260,1264,1268,1272,1274,1276,1277,1278,1279,1280,1284,1288,1292,1296,1300,1304,1308,1312,1316,1320,1324,1328,1332,1336,1340,1342,1344,1348,1352,1356,1360,1364,1368,1372,1376,1380,1384,1388,1392,1396,1400,1402,1404,1405,1406,1407,1408,1412,1416,1420,1424,1428,1432,1436,1440,1444,1448,1452,1456,1460,1464,1468,1470,1472,1476,1480,1484,1488,1492,1496,1500,1504,1508,1512,1516,1520,1524,1528,1530,1532,1533,1534,1535,2112,2116,2120,2124,2128,2132,2136,2140,2144,2148,2152,2156,2160,2164,2168,2170,2172,2173,2174,2175,2176,2180,2184,2188,2192,2196,2200,2204,2208,2212,2216,2220,2224,2228,2232,2236,2238,2240,2244,2248,2252,2256,2260,2264,2268,2272,2276,2280,2284,2288,2292,2296,2298,2300,2301,2302,2303,2304,2308,2312,2316,2320,2324,2328,2332,2336,2340,2344,2348,2352,2356,2360,2364,2366,2368,2372,2376,2380,2384,2388,2392,2396,2400,2404,2408,2412,2416,2420,2424,2426,2428,2429,2430,2431,2432,2436,2440,2444,2448,2452,2456,2460,2464,2468,2472,2476,2480,2484,2488,2492,2494,2496,2500,2504,2508,2512,2516,2520,2524,2528,2532,2536,2540,2544,2548,2552,2554,2556,2557,2558,2559,2560,2564,2568,2572,2576,2580,2584,2588,2592,2596,2600,2604,2608,2612,2616,2620,2622,2624,2628,2632,2636,2640,2644,2648,2652,2656,2660,2664,2668,2672,2676,2680,2684],clap:[260,268,276,284,292,300,308,316,324,332,340,348,356,364,372,388,396,404,412,420,428,436,444,452,460,468,476,484,492,500,508,516,524,532,540,548,556,564,572,580,588,596,604,612,620,628,1028,1036,1044,1052,1060,1068,1076,1084,1092,1100,1108,1116,1124,1132,1140,1148,1156,1164,1172,1180,1188,1196,1204,1212,1220,1228,1236,1244,1252,1260,1268,1276,1284,1292,1300,1308,1316,1324,1332,1340,1348,1356,1364,1372,1380,1388,1396,1404,1412,1420,1428,1436,1444,1452,1460,1468,1476,1484,1492,1500,1508,1516,1524,1532,2116,2124,2132,2140,2148,2156,2164,2172,2180,2188,2196,2204,2212,2220,2228,2236,2244,2252,2260,2268,2276,2284,2292,2300,2308,2316,2324,2332,2340,2348,2356,2364,2372,2380,2388,2396,2404,2412,2420,2428,2436,2444,2452,2460,2468,2476,2484,2492,2500,2508,2516,2524,2532,2540,2548,2556,2564,2572,2580,2588,2596,2604,2612,2620,2628,2636,2644,2652,2660,2668,2676,2684],snare:[250,253,254,255,506,509,510,511,896,900,904,908,912,916,920,924,928,932,936,940,944,948,950,952,954,956,958,960,962,964,966,968,970,972,974,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1e3,1001,1002,1003,1004,1005,1006,1007,1079,1081,1087,1144,1145,1147,1148,1149,1150,1151,1207,1209,1215,1272,1273,1275,1276,1277,1278,1279,1335,1337,1343,1400,1401,1403,1404,1405,1406,1407,1463,1465,1471,1528,1529,1531,1532,1533,1534,1535,1984,1988,1992,1996,2e3,2004,2008,2012,2016,2020,2024,2028,2032,2036,2038,2040,2042,2044,2046,2048,2050,2052,2054,2056,2058,2060,2062,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2168,2169,2171,2172,2173,2174,2175,2231,2233,2239,2296,2297,2299,2300,2301,2302,2303,2359,2361,2367,2424,2425,2427,2428,2429,2430,2431,2487,2489,2495,2552,2553,2555,2556,2557,2558,2559,2615,2617,2623],crash:[128,256,384,512,768,1024,1152,1280,1408,1472,1536,1984,2112,2176,2240,2304,2368,2496,2624],hat:[128,129,131,132,133,135,136,137,139,140,141,143,144,145,147,148,149,151,152,153,155,156,157,159,160,161,163,164,165,167,168,169,171,172,173,175,176,177,179,180,181,183,184,185,187,188,189,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580,2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640,2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687]},lead:[[1023,1,74],[1024,2,83],[1026,1,81],[1027,3,86],[1030,2,83],[1032,2,85],[1034,1,86],[1035,4,88],[1039,1,88],[1040,2,85],[1042,1,81],[1043,3,85],[1046,2,81],[1048,2,83],[1050,1,85],[1051,4,86],[1055,1,86],[1056,2,83],[1058,1,81],[1059,3,86],[1062,2,83],[1064,2,85],[1066,1,88],[1067,4,90],[1071,1,88],[1072,2,90],[1074,1,88],[1075,3,86],[1078,2,81],[1080,2,83],[1082,1,81],[1083,4,86],[1087,1,74],[1088,2,83],[1090,1,81],[1091,3,86],[1094,2,83],[1096,2,85],[1098,1,86],[1099,4,88],[1103,1,88],[1104,2,85],[1106,1,82],[1107,3,90],[1110,2,88],[1112,2,86],[1114,1,85],[1115,4,83],[1119,1,78],[1120,2,79],[1122,1,81],[1123,3,83],[1126,2,86],[1128,2,86],[1130,1,88],[1131,4,90],[1135,1,88],[1136,2,86],[1138,1,83],[1139,3,88],[1142,2,85],[1144,2,86],[1146,1,88],[1147,1,86],[1148,1,88],[1149,1,90],[1150,1,93],[1151,1,74],[1151,1,98],[1152,2,83],[1154,1,81],[1155,3,86],[1158,2,83],[1160,2,85],[1162,1,86],[1163,4,88],[1167,1,88],[1168,2,85],[1170,1,81],[1171,3,85],[1174,2,81],[1176,2,83],[1178,1,85],[1179,4,86],[1183,1,86],[1184,2,83],[1186,1,81],[1187,3,86],[1190,2,83],[1192,2,85],[1194,1,88],[1195,4,90],[1199,1,88],[1200,2,90],[1202,1,88],[1203,3,86],[1206,2,81],[1208,2,83],[1210,1,81],[1211,4,86],[1215,1,74],[1216,2,83],[1218,1,81],[1219,3,86],[1222,2,83],[1224,2,85],[1226,1,86],[1227,4,88],[1231,1,88],[1232,2,85],[1234,1,82],[1235,3,90],[1238,2,88],[1240,2,86],[1242,1,85],[1243,4,83],[1247,1,78],[1248,2,79],[1250,1,81],[1251,3,83],[1254,2,86],[1256,2,86],[1258,1,88],[1259,4,90],[1263,1,88],[1264,2,86],[1266,1,83],[1267,3,88],[1270,2,85],[1272,2,86],[1274,1,88],[1275,4,86],[2367,1,77],[2368,2,86],[2370,1,84],[2371,3,89],[2374,2,86],[2376,2,88],[2378,1,89],[2379,4,91],[2383,1,91],[2384,2,88],[2386,1,84],[2387,3,88],[2390,2,84],[2392,2,86],[2394,1,88],[2395,4,89],[2399,1,89],[2400,2,86],[2402,1,84],[2403,3,89],[2406,2,86],[2408,2,88],[2410,1,91],[2411,4,93],[2415,1,91],[2416,2,93],[2418,1,91],[2419,3,89],[2422,2,84],[2424,2,86],[2426,1,84],[2427,4,89],[2431,1,77],[2432,2,86],[2434,1,84],[2435,3,89],[2438,2,86],[2440,2,88],[2442,1,89],[2443,4,91],[2447,1,91],[2448,2,88],[2450,1,85],[2451,3,93],[2454,2,91],[2456,2,89],[2458,1,88],[2459,4,86],[2463,1,81],[2464,2,82],[2466,1,84],[2467,3,86],[2470,2,89],[2472,2,89],[2474,1,91],[2475,4,93],[2479,1,91],[2480,2,89],[2482,1,86],[2483,3,91],[2486,2,88],[2488,2,89],[2490,1,91],[2491,1,89],[2492,1,91],[2493,1,93],[2494,1,96],[2495,1,89],[2495,1,101],[2496,2,86],[2498,1,84],[2499,3,89],[2502,2,86],[2504,2,89],[2506,1,91],[2507,4,89],[2511,1,86],[2512,2,88],[2514,1,86],[2515,3,91],[2518,2,88],[2520,2,91],[2522,1,93],[2523,4,91],[2527,1,91],[2528,2,88],[2530,1,85],[2531,3,93],[2534,2,91],[2536,2,88],[2538,1,91],[2539,4,93],[2543,1,91],[2544,2,89],[2546,1,88],[2547,3,93],[2550,2,89],[2552,2,86],[2554,1,89],[2555,4,93],[2559,1,89],[2560,2,86],[2562,1,84],[2563,3,91],[2566,2,89],[2568,2,86],[2570,1,89],[2571,4,91],[2575,1,91],[2576,2,93],[2578,1,91],[2579,3,96],[2582,2,93],[2584,2,89],[2586,1,91],[2587,4,93],[2591,1,91],[2592,2,89],[2594,1,86],[2595,3,94],[2598,2,89],[2600,2,91],[2602,1,88],[2603,4,96],[2607,1,94],[2608,2,93],[2610,1,91],[2611,3,89],[2614,2,84],[2616,2,89],[2618,1,93],[2619,4,96]],hoover:[[376,6,69],[1272,3,62],[1275,5,69],[1536,3,59],[1539,3,59],[1542,2,62],[1544,6,66],[1568,3,62],[1571,3,62],[1574,2,66],[1576,6,69],[1600,3,59],[1603,3,59],[1606,2,62],[1608,6,66],[1632,3,64],[1635,3,67],[1638,2,71],[1640,6,69],[2488,3,65],[2491,5,72]],piano:[[640,3.2,69],[640,15.5,31],[640,15.5,43],[642,3.2,55],[644,3.2,59],[646,3.2,62],[648,3.2,69],[650,3.2,59],[652,3.2,62],[654,3.2,55],[656,3.2,73],[656,15.5,33],[656,15.5,45],[658,3.2,61],[660,3.2,64],[662,3.2,69],[664,3.2,73],[666,3.2,64],[668,3.2,69],[670,3.2,61],[672,3.2,69],[672,15.5,30],[672,15.5,42],[674,3.2,61],[676,3.2,64],[678,3.2,66],[680,3.2,69],[682,3.2,64],[684,3.2,66],[686,3.2,61],[688,3.2,69],[688,15.5,35],[688,15.5,47],[690,3.2,59],[692,3.2,62],[694,3.2,66],[696,3.2,69],[698,3.2,62],[700,3.2,66],[702,3.2,59],[704,3.2,69],[704,15.5,31],[704,15.5,43],[706,3.2,55],[708,3.2,59],[710,3.2,62],[712,3.2,69],[714,3.2,59],[716,3.2,62],[718,3.2,55],[720,3.2,73],[720,15.5,33],[720,15.5,45],[722,3.2,61],[724,3.2,64],[726,3.2,69],[728,3.2,73],[730,3.2,64],[732,3.2,69],[734,3.2,61],[736,3.2,76],[736,15.5,38],[736,15.5,50],[738,3.2,62],[740,3.2,66],[742,3.2,69],[744,3.2,76],[746,3.2,66],[748,3.2,69],[750,3.2,62],[752,3.2,74],[752,15.5,30],[752,15.5,42],[754,3.2,62],[756,3.2,66],[758,3.2,69],[760,3.2,74],[762,3.2,66],[764,3.2,69],[766,3.2,62],[768,3.2,69],[768,15.5,31],[768,15.5,43],[770,3.2,55],[772,3.2,59],[774,3.2,62],[776,3.2,69],[778,3.2,59],[780,3.2,62],[782,3.2,55],[784,3.2,73],[784,15.5,33],[784,15.5,45],[786,3.2,61],[788,3.2,64],[790,3.2,69],[792,3.2,73],[794,3.2,64],[796,3.2,69],[798,3.2,61],[800,3.2,70],[800,15.5,34],[800,15.5,46],[802,3.2,61],[804,3.2,64],[806,3.2,66],[808,3.2,70],[810,3.2,64],[812,3.2,66],[814,3.2,61],[816,3.2,69],[816,15.5,35],[816,15.5,47],[818,3.2,59],[820,3.2,62],[822,3.2,66],[824,3.2,69],[826,3.2,62],[828,3.2,66],[830,3.2,59],[832,3.2,67],[832,15.5,40],[832,15.5,52],[834,3.2,59],[836,3.2,62],[838,3.2,64],[840,3.2,67],[842,3.2,62],[844,3.2,64],[846,3.2,59],[848,3.2,74],[848,15.5,30],[848,15.5,42],[850,3.2,62],[852,3.2,66],[854,3.2,69],[856,3.2,74],[858,3.2,66],[860,3.2,69],[862,3.2,62],[864,3.2,69],[864,15.5,31],[864,15.5,43],[866,3.2,55],[868,3.2,59],[870,3.2,62],[872,3.2,73],[874,3.2,64],[876,3.2,69],[878,3.2,61],[880,3.2,76],[880,15.5,38],[880,15.5,50],[882,3.2,62],[884,3.2,66],[886,3.2,69],[888,3.2,76],[890,3.2,66],[892,3.2,69],[894,3.2,62],[1536,1.7,47],[1536,1.7,71],[1536,1.7,74],[1536,1.7,78],[1536,1.7,81],[1536,1.7,83],[1539,1.7,47],[1539,1.7,71],[1539,1.7,74],[1539,1.7,78],[1539,1.7,81],[1539,1.7,83],[1542,1.7,47],[1542,1.7,71],[1542,1.7,74],[1542,1.7,78],[1542,1.7,81],[1542,1.7,83],[1546,1.7,47],[1546,1.7,71],[1546,1.7,74],[1546,1.7,78],[1546,1.7,81],[1546,1.7,83],[1548,1.7,47],[1548,1.7,71],[1548,1.7,74],[1548,1.7,78],[1548,1.7,81],[1548,1.7,83],[1550,1.7,47],[1550,1.7,71],[1550,1.7,74],[1550,1.7,78],[1550,1.7,81],[1550,1.7,83],[1552,1.7,43],[1552,1.7,67],[1552,1.7,71],[1552,1.7,74],[1552,1.7,79],[1552,1.7,81],[1555,1.7,43],[1555,1.7,67],[1555,1.7,71],[1555,1.7,74],[1555,1.7,79],[1555,1.7,81],[1558,1.7,43],[1558,1.7,67],[1558,1.7,71],[1558,1.7,74],[1558,1.7,79],[1558,1.7,81],[1562,1.7,43],[1562,1.7,67],[1562,1.7,71],[1562,1.7,74],[1562,1.7,79],[1562,1.7,81],[1564,1.7,43],[1564,1.7,67],[1564,1.7,71],[1564,1.7,74],[1564,1.7,79],[1564,1.7,81],[1566,1.7,43],[1566,1.7,67],[1566,1.7,71],[1566,1.7,74],[1566,1.7,79],[1566,1.7,81],[1568,1.7,50],[1568,1.7,74],[1568,1.7,78],[1568,1.7,81],[1568,1.7,86],[1568,1.7,88],[1571,1.7,50],[1571,1.7,74],[1571,1.7,78],[1571,1.7,81],[1571,1.7,86],[1571,1.7,88],[1574,1.7,50],[1574,1.7,74],[1574,1.7,78],[1574,1.7,81],[1574,1.7,86],[1574,1.7,88],[1578,1.7,50],[1578,1.7,74],[1578,1.7,78],[1578,1.7,81],[1578,1.7,86],[1578,1.7,88],[1580,1.7,50],[1580,1.7,74],[1580,1.7,78],[1580,1.7,81],[1580,1.7,86],[1580,1.7,88],[1582,1.7,50],[1582,1.7,74],[1582,1.7,78],[1582,1.7,81],[1582,1.7,86],[1582,1.7,88],[1584,1.7,45],[1584,1.7,73],[1584,1.7,76],[1584,1.7,81],[1584,1.7,85],[1587,1.7,45],[1587,1.7,73],[1587,1.7,76],[1587,1.7,81],[1587,1.7,85],[1590,1.7,45],[1590,1.7,73],[1590,1.7,76],[1590,1.7,81],[1590,1.7,85],[1594,1.7,45],[1594,1.7,73],[1594,1.7,76],[1594,1.7,81],[1594,1.7,85],[1596,1.7,45],[1596,1.7,73],[1596,1.7,76],[1596,1.7,81],[1596,1.7,85],[1598,1.7,45],[1598,1.7,73],[1598,1.7,76],[1598,1.7,81],[1598,1.7,85],[1600,1.7,47],[1600,1.7,71],[1600,1.7,74],[1600,1.7,78],[1600,1.7,81],[1600,1.7,83],[1603,1.7,47],[1603,1.7,71],[1603,1.7,74],[1603,1.7,78],[1603,1.7,81],[1603,1.7,83],[1606,1.7,47],[1606,1.7,71],[1606,1.7,74],[1606,1.7,78],[1606,1.7,81],[1606,1.7,83],[1610,1.7,47],[1610,1.7,71],[1610,1.7,74],[1610,1.7,78],[1610,1.7,81],[1610,1.7,83],[1612,1.7,47],[1612,1.7,71],[1612,1.7,74],[1612,1.7,78],[1612,1.7,81],[1612,1.7,83],[1614,1.7,47],[1614,1.7,71],[1614,1.7,74],[1614,1.7,78],[1614,1.7,81],[1614,1.7,83],[1616,1.7,43],[1616,1.7,67],[1616,1.7,71],[1616,1.7,74],[1616,1.7,79],[1616,1.7,81],[1619,1.7,43],[1619,1.7,67],[1619,1.7,71],[1619,1.7,74],[1619,1.7,79],[1619,1.7,81],[1622,1.7,43],[1622,1.7,67],[1622,1.7,71],[1622,1.7,74],[1622,1.7,79],[1622,1.7,81],[1626,1.7,43],[1626,1.7,67],[1626,1.7,71],[1626,1.7,74],[1626,1.7,79],[1626,1.7,81],[1628,1.7,43],[1628,1.7,67],[1628,1.7,71],[1628,1.7,74],[1628,1.7,79],[1628,1.7,81],[1630,1.7,43],[1630,1.7,67],[1630,1.7,71],[1630,1.7,74],[1630,1.7,79],[1630,1.7,81],[1632,1.7,52],[1632,1.7,71],[1632,1.7,74],[1632,1.7,76],[1632,1.7,79],[1632,1.7,83],[1635,1.7,52],[1635,1.7,71],[1635,1.7,74],[1635,1.7,76],[1635,1.7,79],[1635,1.7,83],[1638,1.7,52],[1638,1.7,71],[1638,1.7,74],[1638,1.7,76],[1638,1.7,79],[1638,1.7,83],[1642,1.7,42],[1642,1.7,74],[1642,1.7,78],[1642,1.7,81],[1642,1.7,86],[1644,1.7,42],[1644,1.7,74],[1644,1.7,78],[1644,1.7,81],[1644,1.7,86],[1646,1.7,42],[1646,1.7,74],[1646,1.7,78],[1646,1.7,81],[1646,1.7,86],[1648,1.7,43],[1648,1.7,67],[1648,1.7,71],[1648,1.7,74],[1648,1.7,79],[1648,1.7,81],[1651,1.7,43],[1651,1.7,67],[1651,1.7,71],[1651,1.7,74],[1651,1.7,79],[1651,1.7,81],[1654,1.7,43],[1654,1.7,67],[1654,1.7,71],[1654,1.7,74],[1654,1.7,79],[1654,1.7,81],[1664,15.5,35],[1664,15.5,47],[1666,6,59],[1668,6,66],[1672,6,69],[1676,6,62],[1680,15.5,35],[1680,15.5,47],[1682,6,59],[1684,6,66],[1688,6,69],[1692,6,62],[1696,15.5,35],[1696,15.5,47],[1698,6,59],[1700,6,66],[1704,6,69],[1708,6,62],[1712,15.5,33],[1712,15.5,45],[1714,6,59],[1716,6,66],[1720,6,69],[1724,6,62],[1728,15.5,31],[1728,15.5,43],[1730,6,55],[1732,6,62],[1736,6,69],[1740,6,59],[1744,15.5,31],[1744,15.5,43],[1746,6,55],[1748,6,62],[1752,6,69],[1756,6,59],[1760,15.5,30],[1760,15.5,42],[1762,6,62],[1764,6,69],[1768,6,74],[1772,6,66],[1776,15.5,34],[1776,15.5,46],[1778,6,61],[1780,6,66],[1784,6,70],[1788,6,64],[1792,3.2,69],[1792,15.5,35],[1792,15.5,47],[1794,3.2,59],[1796,3.2,62],[1798,3.2,66],[1800,3.2,69],[1802,3.2,62],[1804,3.2,66],[1806,3.2,59],[1808,3.2,69],[1808,15.5,33],[1808,15.5,45],[1810,3.2,59],[1812,3.2,62],[1814,3.2,66],[1816,3.2,69],[1818,3.2,62],[1820,3.2,66],[1822,3.2,59],[1824,3.2,67],[1824,15.5,40],[1824,15.5,52],[1826,3.2,59],[1828,3.2,62],[1830,3.2,64],[1832,3.2,67],[1834,3.2,62],[1836,3.2,64],[1838,3.2,59],[1840,3.2,67],[1840,15.5,40],[1840,15.5,52],[1842,3.2,59],[1844,3.2,62],[1846,3.2,64],[1848,3.2,67],[1850,3.2,62],[1852,3.2,64],[1854,3.2,59],[1856,3.2,69],[1856,15.5,31],[1856,15.5,43],[1858,3.2,55],[1860,3.2,59],[1862,3.2,62],[1864,3.2,69],[1866,3.2,59],[1868,3.2,62],[1870,3.2,55],[1872,3.2,69],[1872,15.5,31],[1872,15.5,43],[1874,3.2,55],[1876,3.2,59],[1878,3.2,62],[1880,3.2,69],[1882,3.2,59],[1884,3.2,62],[1886,3.2,55],[1888,3.2,67],[1888,15.5,40],[1888,15.5,52],[1890,3.2,59],[1892,3.2,62],[1894,3.2,64],[1896,3.2,67],[1898,3.2,62],[1900,3.2,64],[1902,3.2,59],[1904,3.2,74],[1904,15.5,30],[1904,15.5,42],[1906,3.2,62],[1908,3.2,66],[1910,3.2,69],[1912,3.2,74],[1914,3.2,66],[1916,3.2,69],[1918,3.2,62],[1920,3.2,69],[1920,15.5,31],[1920,15.5,43],[1922,3.2,55],[1924,3.2,59],[1926,3.2,62],[1928,3.2,69],[1930,3.2,59],[1932,3.2,62],[1934,3.2,55],[2688,4,77],[2688,15.5,34],[2688,15.5,46],[2690,6,58],[2692,4,74],[2692,6,65],[2696,4,79],[2696,6,72],[2700,4,76],[2700,6,64],[2704,4,77],[2704,15.5,29],[2704,15.5,41],[2706,6,57],[2708,2,79],[2708,6,67],[2712,6,77],[2720,2,60],[2720,40,41],[2720,40,48],[2720,40,57],[2720,40,67],[2720,40,72]],stabs:[[256,1.4,71],[256,1.4,74],[256,1.4,78],[256,1.4,81],[256,1.4,83],[259,1.4,71],[259,1.4,74],[259,1.4,78],[259,1.4,81],[259,1.4,83],[262,1.4,71],[262,1.4,74],[262,1.4,78],[262,1.4,81],[262,1.4,83],[266,1.4,71],[266,1.4,74],[266,1.4,78],[266,1.4,81],[266,1.4,83],[269,1.4,71],[269,1.4,74],[269,1.4,78],[269,1.4,81],[269,1.4,83],[272,1.4,71],[272,1.4,74],[272,1.4,78],[272,1.4,81],[272,1.4,83],[275,1.4,71],[275,1.4,74],[275,1.4,78],[275,1.4,81],[275,1.4,83],[278,1.4,71],[278,1.4,74],[278,1.4,78],[278,1.4,81],[278,1.4,83],[282,1.4,71],[282,1.4,74],[282,1.4,78],[282,1.4,81],[282,1.4,83],[285,1.4,71],[285,1.4,74],[285,1.4,78],[285,1.4,81],[285,1.4,83],[288,1.4,67],[288,1.4,71],[288,1.4,74],[288,1.4,79],[288,1.4,81],[291,1.4,67],[291,1.4,71],[291,1.4,74],[291,1.4,79],[291,1.4,81],[294,1.4,67],[294,1.4,71],[294,1.4,74],[294,1.4,79],[294,1.4,81],[298,1.4,67],[298,1.4,71],[298,1.4,74],[298,1.4,79],[298,1.4,81],[301,1.4,67],[301,1.4,71],[301,1.4,74],[301,1.4,79],[301,1.4,81],[304,1.4,67],[304,1.4,71],[304,1.4,74],[304,1.4,79],[304,1.4,81],[307,1.4,67],[307,1.4,71],[307,1.4,74],[307,1.4,79],[307,1.4,81],[310,1.4,67],[310,1.4,71],[310,1.4,74],[310,1.4,79],[310,1.4,81],[314,1.4,67],[314,1.4,71],[314,1.4,74],[314,1.4,79],[314,1.4,81],[317,1.4,67],[317,1.4,71],[317,1.4,74],[317,1.4,79],[317,1.4,81],[320,1.4,71],[320,1.4,74],[320,1.4,76],[320,1.4,79],[320,1.4,83],[323,1.4,71],[323,1.4,74],[323,1.4,76],[323,1.4,79],[323,1.4,83],[326,1.4,71],[326,1.4,74],[326,1.4,76],[326,1.4,79],[326,1.4,83],[330,1.4,71],[330,1.4,74],[330,1.4,76],[330,1.4,79],[330,1.4,83],[333,1.4,71],[333,1.4,74],[333,1.4,76],[333,1.4,79],[333,1.4,83],[336,1.4,71],[336,1.4,74],[336,1.4,76],[336,1.4,79],[336,1.4,83],[339,1.4,71],[339,1.4,74],[339,1.4,76],[339,1.4,79],[339,1.4,83],[342,1.4,71],[342,1.4,74],[342,1.4,76],[342,1.4,79],[342,1.4,83],[346,1.4,71],[346,1.4,74],[346,1.4,76],[346,1.4,79],[346,1.4,83],[349,1.4,71],[349,1.4,74],[349,1.4,76],[349,1.4,79],[349,1.4,83],[352,1.4,74],[352,1.4,76],[352,1.4,81],[352,1.4,86],[355,1.4,74],[355,1.4,76],[355,1.4,81],[355,1.4,86],[358,1.4,74],[358,1.4,76],[358,1.4,81],[358,1.4,86],[362,1.4,74],[362,1.4,76],[362,1.4,81],[362,1.4,86],[365,1.4,74],[365,1.4,76],[365,1.4,81],[365,1.4,86],[368,1.4,73],[368,1.4,76],[368,1.4,81],[368,1.4,85],[371,1.4,73],[371,1.4,76],[371,1.4,81],[371,1.4,85],[374,1.4,73],[374,1.4,76],[374,1.4,81],[374,1.4,85],[378,1.4,73],[378,1.4,76],[378,1.4,81],[378,1.4,85],[381,1.4,73],[381,1.4,76],[381,1.4,81],[381,1.4,85],[1024,1.6,67],[1024,1.6,71],[1024,1.6,74],[1024,1.6,79],[1024,1.6,81],[1027,1.6,67],[1027,1.6,71],[1027,1.6,74],[1027,1.6,79],[1027,1.6,81],[1030,1.6,67],[1030,1.6,71],[1030,1.6,74],[1030,1.6,79],[1030,1.6,81],[1032,1.6,73],[1032,1.6,76],[1032,1.6,81],[1032,1.6,85],[1035,1.6,73],[1035,1.6,76],[1035,1.6,81],[1035,1.6,85],[1038,1.6,73],[1038,1.6,76],[1038,1.6,81],[1038,1.6,85],[1040,1.6,73],[1040,1.6,76],[1040,1.6,78],[1040,1.6,81],[1040,1.6,85],[1043,1.6,73],[1043,1.6,76],[1043,1.6,78],[1043,1.6,81],[1043,1.6,85],[1046,1.6,73],[1046,1.6,76],[1046,1.6,78],[1046,1.6,81],[1046,1.6,85],[1048,1.6,71],[1048,1.6,74],[1048,1.6,78],[1048,1.6,81],[1048,1.6,83],[1051,1.6,71],[1051,1.6,74],[1051,1.6,78],[1051,1.6,81],[1051,1.6,83],[1054,1.6,71],[1054,1.6,74],[1054,1.6,78],[1054,1.6,81],[1054,1.6,83],[1056,1.6,67],[1056,1.6,71],[1056,1.6,74],[1056,1.6,79],[1056,1.6,81],[1059,1.6,67],[1059,1.6,71],[1059,1.6,74],[1059,1.6,79],[1059,1.6,81],[1062,1.6,67],[1062,1.6,71],[1062,1.6,74],[1062,1.6,79],[1062,1.6,81],[1064,1.6,73],[1064,1.6,76],[1064,1.6,81],[1064,1.6,85],[1067,1.6,73],[1067,1.6,76],[1067,1.6,81],[1067,1.6,85],[1070,1.6,73],[1070,1.6,76],[1070,1.6,81],[1070,1.6,85],[1072,1.6,74],[1072,1.6,78],[1072,1.6,81],[1072,1.6,86],[1072,1.6,88],[1075,1.6,74],[1075,1.6,78],[1075,1.6,81],[1075,1.6,86],[1075,1.6,88],[1078,1.6,74],[1078,1.6,78],[1078,1.6,81],[1078,1.6,86],[1078,1.6,88],[1080,1.6,74],[1080,1.6,78],[1080,1.6,81],[1080,1.6,86],[1083,1.6,74],[1083,1.6,78],[1083,1.6,81],[1083,1.6,86],[1086,1.6,74],[1086,1.6,78],[1086,1.6,81],[1086,1.6,86],[1088,1.6,67],[1088,1.6,71],[1088,1.6,74],[1088,1.6,79],[1088,1.6,81],[1091,1.6,67],[1091,1.6,71],[1091,1.6,74],[1091,1.6,79],[1091,1.6,81],[1094,1.6,67],[1094,1.6,71],[1094,1.6,74],[1094,1.6,79],[1094,1.6,81],[1096,1.6,73],[1096,1.6,76],[1096,1.6,81],[1096,1.6,85],[1099,1.6,73],[1099,1.6,76],[1099,1.6,81],[1099,1.6,85],[1102,1.6,73],[1102,1.6,76],[1102,1.6,81],[1102,1.6,85],[1104,1.6,73],[1104,1.6,76],[1104,1.6,78],[1104,1.6,82],[1104,1.6,85],[1107,1.6,73],[1107,1.6,76],[1107,1.6,78],[1107,1.6,82],[1107,1.6,85],[1110,1.6,73],[1110,1.6,76],[1110,1.6,78],[1110,1.6,82],[1110,1.6,85],[1112,1.6,71],[1112,1.6,74],[1112,1.6,78],[1112,1.6,81],[1112,1.6,83],[1115,1.6,71],[1115,1.6,74],[1115,1.6,78],[1115,1.6,81],[1115,1.6,83],[1118,1.6,71],[1118,1.6,74],[1118,1.6,78],[1118,1.6,81],[1118,1.6,83],[1120,1.6,71],[1120,1.6,74],[1120,1.6,76],[1120,1.6,79],[1120,1.6,83],[1123,1.6,71],[1123,1.6,74],[1123,1.6,76],[1123,1.6,79],[1123,1.6,83],[1126,1.6,71],[1126,1.6,74],[1126,1.6,76],[1126,1.6,79],[1126,1.6,83],[1128,1.6,74],[1128,1.6,78],[1128,1.6,81],[1128,1.6,86],[1131,1.6,74],[1131,1.6,78],[1131,1.6,81],[1131,1.6,86],[1134,1.6,74],[1134,1.6,78],[1134,1.6,81],[1134,1.6,86],[1136,1.6,67],[1136,1.6,71],[1136,1.6,74],[1136,1.6,79],[1136,1.6,81],[1139,1.6,67],[1139,1.6,71],[1139,1.6,74],[1139,1.6,79],[1139,1.6,81],[1142,1.6,73],[1142,1.6,76],[1142,1.6,81],[1142,1.6,85],[1144,1.6,74],[1144,1.6,78],[1144,1.6,81],[1144,1.6,86],[1144,1.6,88],[1147,1.6,74],[1147,1.6,78],[1147,1.6,81],[1147,1.6,86],[1147,1.6,88],[1150,1.6,74],[1150,1.6,78],[1150,1.6,81],[1150,1.6,86],[1150,1.6,88],[1152,1.6,67],[1152,1.6,71],[1152,1.6,74],[1152,1.6,79],[1152,1.6,81],[1155,1.6,67],[1155,1.6,71],[1155,1.6,74],[1155,1.6,79],[1155,1.6,81],[1158,1.6,67],[1158,1.6,71],[1158,1.6,74],[1158,1.6,79],[1158,1.6,81],[1160,1.6,73],[1160,1.6,76],[1160,1.6,81],[1160,1.6,85],[1163,1.6,73],[1163,1.6,76],[1163,1.6,81],[1163,1.6,85],[1166,1.6,73],[1166,1.6,76],[1166,1.6,81],[1166,1.6,85],[1168,1.6,73],[1168,1.6,76],[1168,1.6,78],[1168,1.6,81],[1168,1.6,85],[1171,1.6,73],[1171,1.6,76],[1171,1.6,78],[1171,1.6,81],[1171,1.6,85],[1174,1.6,73],[1174,1.6,76],[1174,1.6,78],[1174,1.6,81],[1174,1.6,85],[1176,1.6,71],[1176,1.6,74],[1176,1.6,78],[1176,1.6,81],[1176,1.6,83],[1179,1.6,71],[1179,1.6,74],[1179,1.6,78],[1179,1.6,81],[1179,1.6,83],[1182,1.6,71],[1182,1.6,74],[1182,1.6,78],[1182,1.6,81],[1182,1.6,83],[1184,1.6,67],[1184,1.6,71],[1184,1.6,74],[1184,1.6,79],[1184,1.6,81],[1187,1.6,67],[1187,1.6,71],[1187,1.6,74],[1187,1.6,79],[1187,1.6,81],[1190,1.6,67],[1190,1.6,71],[1190,1.6,74],[1190,1.6,79],[1190,1.6,81],[1192,1.6,73],[1192,1.6,76],[1192,1.6,81],[1192,1.6,85],[1195,1.6,73],[1195,1.6,76],[1195,1.6,81],[1195,1.6,85],[1198,1.6,73],[1198,1.6,76],[1198,1.6,81],[1198,1.6,85],[1200,1.6,74],[1200,1.6,78],[1200,1.6,81],[1200,1.6,86],[1200,1.6,88],[1203,1.6,74],[1203,1.6,78],[1203,1.6,81],[1203,1.6,86],[1203,1.6,88],[1206,1.6,74],[1206,1.6,78],[1206,1.6,81],[1206,1.6,86],[1206,1.6,88],[1208,1.6,74],[1208,1.6,78],[1208,1.6,81],[1208,1.6,86],[1211,1.6,74],[1211,1.6,78],[1211,1.6,81],[1211,1.6,86],[1214,1.6,74],[1214,1.6,78],[1214,1.6,81],[1214,1.6,86],[1216,1.6,67],[1216,1.6,71],[1216,1.6,74],[1216,1.6,79],[1216,1.6,81],[1219,1.6,67],[1219,1.6,71],[1219,1.6,74],[1219,1.6,79],[1219,1.6,81],[1222,1.6,67],[1222,1.6,71],[1222,1.6,74],[1222,1.6,79],[1222,1.6,81],[1224,1.6,73],[1224,1.6,76],[1224,1.6,81],[1224,1.6,85],[1227,1.6,73],[1227,1.6,76],[1227,1.6,81],[1227,1.6,85],[1230,1.6,73],[1230,1.6,76],[1230,1.6,81],[1230,1.6,85],[1232,1.6,73],[1232,1.6,76],[1232,1.6,78],[1232,1.6,82],[1232,1.6,85],[1235,1.6,73],[1235,1.6,76],[1235,1.6,78],[1235,1.6,82],[1235,1.6,85],[1238,1.6,73],[1238,1.6,76],[1238,1.6,78],[1238,1.6,82],[1238,1.6,85],[1240,1.6,71],[1240,1.6,74],[1240,1.6,78],[1240,1.6,81],[1240,1.6,83],[1243,1.6,71],[1243,1.6,74],[1243,1.6,78],[1243,1.6,81],[1243,1.6,83],[1246,1.6,71],[1246,1.6,74],[1246,1.6,78],[1246,1.6,81],[1246,1.6,83],[1248,1.6,71],[1248,1.6,74],[1248,1.6,76],[1248,1.6,79],[1248,1.6,83],[1251,1.6,71],[1251,1.6,74],[1251,1.6,76],[1251,1.6,79],[1251,1.6,83],[1254,1.6,71],[1254,1.6,74],[1254,1.6,76],[1254,1.6,79],[1254,1.6,83],[1256,1.6,74],[1256,1.6,78],[1256,1.6,81],[1256,1.6,86],[1259,1.6,74],[1259,1.6,78],[1259,1.6,81],[1259,1.6,86],[1262,1.6,74],[1262,1.6,78],[1262,1.6,81],[1262,1.6,86],[1264,1.6,67],[1264,1.6,71],[1264,1.6,74],[1264,1.6,79],[1264,1.6,81],[1267,1.6,67],[1267,1.6,71],[1267,1.6,74],[1267,1.6,79],[1267,1.6,81],[1270,1.6,73],[1270,1.6,76],[1270,1.6,81],[1270,1.6,85],[1272,1.6,74],[1272,1.6,78],[1272,1.6,81],[1272,1.6,86],[1272,1.6,88],[1275,1.6,74],[1275,1.6,78],[1275,1.6,81],[1275,1.6,86],[1275,1.6,88],[1278,1.6,74],[1278,1.6,78],[1278,1.6,81],[1278,1.6,86],[1278,1.6,88],[1280,1.6,67],[1280,1.6,71],[1280,1.6,74],[1280,1.6,79],[1280,1.6,81],[1283,1.6,67],[1283,1.6,71],[1283,1.6,74],[1283,1.6,79],[1283,1.6,81],[1286,1.6,67],[1286,1.6,71],[1286,1.6,74],[1286,1.6,79],[1286,1.6,81],[1288,1.6,67],[1288,1.6,71],[1288,1.6,74],[1288,1.6,79],[1288,1.6,81],[1291,1.6,67],[1291,1.6,71],[1291,1.6,74],[1291,1.6,79],[1291,1.6,81],[1294,1.6,67],[1294,1.6,71],[1294,1.6,74],[1294,1.6,79],[1294,1.6,81],[1296,1.6,73],[1296,1.6,76],[1296,1.6,81],[1296,1.6,85],[1299,1.6,73],[1299,1.6,76],[1299,1.6,81],[1299,1.6,85],[1302,1.6,73],[1302,1.6,76],[1302,1.6,81],[1302,1.6,85],[1304,1.6,73],[1304,1.6,76],[1304,1.6,81],[1304,1.6,85],[1307,1.6,73],[1307,1.6,76],[1307,1.6,81],[1307,1.6,85],[1310,1.6,73],[1310,1.6,76],[1310,1.6,81],[1310,1.6,85],[1312,1.6,73],[1312,1.6,76],[1312,1.6,78],[1312,1.6,81],[1312,1.6,85],[1315,1.6,73],[1315,1.6,76],[1315,1.6,78],[1315,1.6,81],[1315,1.6,85],[1318,1.6,73],[1318,1.6,76],[1318,1.6,78],[1318,1.6,81],[1318,1.6,85],[1320,1.6,73],[1320,1.6,76],[1320,1.6,78],[1320,1.6,81],[1320,1.6,85],[1323,1.6,73],[1323,1.6,76],[1323,1.6,78],[1323,1.6,81],[1323,1.6,85],[1326,1.6,73],[1326,1.6,76],[1326,1.6,78],[1326,1.6,81],[1326,1.6,85],[1328,1.6,71],[1328,1.6,74],[1328,1.6,78],[1328,1.6,81],[1328,1.6,83],[1331,1.6,71],[1331,1.6,74],[1331,1.6,78],[1331,1.6,81],[1331,1.6,83],[1334,1.6,71],[1334,1.6,74],[1334,1.6,78],[1334,1.6,81],[1334,1.6,83],[1336,1.6,71],[1336,1.6,74],[1336,1.6,78],[1336,1.6,81],[1336,1.6,83],[1339,1.6,71],[1339,1.6,74],[1339,1.6,78],[1339,1.6,81],[1339,1.6,83],[1342,1.6,71],[1342,1.6,74],[1342,1.6,78],[1342,1.6,81],[1342,1.6,83],[1344,1.6,67],[1344,1.6,71],[1344,1.6,74],[1344,1.6,79],[1344,1.6,81],[1347,1.6,67],[1347,1.6,71],[1347,1.6,74],[1347,1.6,79],[1347,1.6,81],[1350,1.6,67],[1350,1.6,71],[1350,1.6,74],[1350,1.6,79],[1350,1.6,81],[1352,1.6,67],[1352,1.6,71],[1352,1.6,74],[1352,1.6,79],[1352,1.6,81],[1355,1.6,67],[1355,1.6,71],[1355,1.6,74],[1355,1.6,79],[1355,1.6,81],[1358,1.6,67],[1358,1.6,71],[1358,1.6,74],[1358,1.6,79],[1358,1.6,81],[1360,1.6,73],[1360,1.6,76],[1360,1.6,81],[1360,1.6,85],[1363,1.6,73],[1363,1.6,76],[1363,1.6,81],[1363,1.6,85],[1366,1.6,73],[1366,1.6,76],[1366,1.6,81],[1366,1.6,85],[1368,1.6,73],[1368,1.6,76],[1368,1.6,81],[1368,1.6,85],[1371,1.6,73],[1371,1.6,76],[1371,1.6,81],[1371,1.6,85],[1374,1.6,73],[1374,1.6,76],[1374,1.6,81],[1374,1.6,85],[1376,1.6,74],[1376,1.6,78],[1376,1.6,81],[1376,1.6,86],[1376,1.6,88],[1379,1.6,74],[1379,1.6,78],[1379,1.6,81],[1379,1.6,86],[1379,1.6,88],[1382,1.6,74],[1382,1.6,78],[1382,1.6,81],[1382,1.6,86],[1382,1.6,88],[1384,1.6,74],[1384,1.6,78],[1384,1.6,81],[1384,1.6,86],[1384,1.6,88],[1387,1.6,74],[1387,1.6,78],[1387,1.6,81],[1387,1.6,86],[1387,1.6,88],[1390,1.6,74],[1390,1.6,78],[1390,1.6,81],[1390,1.6,86],[1390,1.6,88],[1392,1.6,74],[1392,1.6,78],[1392,1.6,81],[1392,1.6,86],[1395,1.6,74],[1395,1.6,78],[1395,1.6,81],[1395,1.6,86],[1398,1.6,74],[1398,1.6,78],[1398,1.6,81],[1398,1.6,86],[1400,1.6,74],[1400,1.6,78],[1400,1.6,81],[1400,1.6,86],[1403,1.6,74],[1403,1.6,78],[1403,1.6,81],[1403,1.6,86],[1406,1.6,74],[1406,1.6,78],[1406,1.6,81],[1406,1.6,86],[1408,1.6,67],[1408,1.6,71],[1408,1.6,74],[1408,1.6,79],[1408,1.6,81],[1411,1.6,67],[1411,1.6,71],[1411,1.6,74],[1411,1.6,79],[1411,1.6,81],[1414,1.6,67],[1414,1.6,71],[1414,1.6,74],[1414,1.6,79],[1414,1.6,81],[1416,1.6,67],[1416,1.6,71],[1416,1.6,74],[1416,1.6,79],[1416,1.6,81],[1419,1.6,67],[1419,1.6,71],[1419,1.6,74],[1419,1.6,79],[1419,1.6,81],[1422,1.6,67],[1422,1.6,71],[1422,1.6,74],[1422,1.6,79],[1422,1.6,81],[1424,1.6,73],[1424,1.6,76],[1424,1.6,81],[1424,1.6,85],[1427,1.6,73],[1427,1.6,76],[1427,1.6,81],[1427,1.6,85],[1430,1.6,73],[1430,1.6,76],[1430,1.6,81],[1430,1.6,85],[1432,1.6,73],[1432,1.6,76],[1432,1.6,81],[1432,1.6,85],[1435,1.6,73],[1435,1.6,76],[1435,1.6,81],[1435,1.6,85],[1438,1.6,73],[1438,1.6,76],[1438,1.6,81],[1438,1.6,85],[1440,1.6,73],[1440,1.6,76],[1440,1.6,78],[1440,1.6,82],[1440,1.6,85],[1443,1.6,73],[1443,1.6,76],[1443,1.6,78],[1443,1.6,82],[1443,1.6,85],[1446,1.6,73],[1446,1.6,76],[1446,1.6,78],[1446,1.6,82],[1446,1.6,85],[1448,1.6,73],[1448,1.6,76],[1448,1.6,78],[1448,1.6,82],[1448,1.6,85],[1451,1.6,73],[1451,1.6,76],[1451,1.6,78],[1451,1.6,82],[1451,1.6,85],[1454,1.6,73],[1454,1.6,76],[1454,1.6,78],[1454,1.6,82],[1454,1.6,85],[1456,1.6,71],[1456,1.6,74],[1456,1.6,78],[1456,1.6,81],[1456,1.6,83],[1459,1.6,71],[1459,1.6,74],[1459,1.6,78],[1459,1.6,81],[1459,1.6,83],[1462,1.6,71],[1462,1.6,74],[1462,1.6,78],[1462,1.6,81],[1462,1.6,83],[1464,1.6,71],[1464,1.6,74],[1464,1.6,78],[1464,1.6,81],[1464,1.6,83],[1467,1.6,71],[1467,1.6,74],[1467,1.6,78],[1467,1.6,81],[1467,1.6,83],[1470,1.6,71],[1470,1.6,74],[1470,1.6,78],[1470,1.6,81],[1470,1.6,83],[1472,1.6,71],[1472,1.6,74],[1472,1.6,76],[1472,1.6,79],[1472,1.6,83],[1475,1.6,71],[1475,1.6,74],[1475,1.6,76],[1475,1.6,79],[1475,1.6,83],[1478,1.6,71],[1478,1.6,74],[1478,1.6,76],[1478,1.6,79],[1478,1.6,83],[1480,1.6,71],[1480,1.6,74],[1480,1.6,76],[1480,1.6,79],[1480,1.6,83],[1483,1.6,71],[1483,1.6,74],[1483,1.6,76],[1483,1.6,79],[1483,1.6,83],[1486,1.6,71],[1486,1.6,74],[1486,1.6,76],[1486,1.6,79],[1486,1.6,83],[1488,1.6,74],[1488,1.6,78],[1488,1.6,81],[1488,1.6,86],[1491,1.6,74],[1491,1.6,78],[1491,1.6,81],[1491,1.6,86],[1494,1.6,74],[1494,1.6,78],[1494,1.6,81],[1494,1.6,86],[1496,1.6,74],[1496,1.6,78],[1496,1.6,81],[1496,1.6,86],[1499,1.6,74],[1499,1.6,78],[1499,1.6,81],[1499,1.6,86],[1502,1.6,74],[1502,1.6,78],[1502,1.6,81],[1502,1.6,86],[1504,1.6,67],[1504,1.6,71],[1504,1.6,74],[1504,1.6,79],[1504,1.6,81],[1507,1.6,67],[1507,1.6,71],[1507,1.6,74],[1507,1.6,79],[1507,1.6,81],[1510,1.6,67],[1510,1.6,71],[1510,1.6,74],[1510,1.6,79],[1510,1.6,81],[1512,1.6,73],[1512,1.6,76],[1512,1.6,81],[1512,1.6,85],[1515,1.6,73],[1515,1.6,76],[1515,1.6,81],[1515,1.6,85],[1518,1.6,73],[1518,1.6,76],[1518,1.6,81],[1518,1.6,85],[1520,1.6,74],[1520,1.6,78],[1520,1.6,81],[1520,1.6,86],[1520,1.6,88],[1523,1.6,74],[1523,1.6,78],[1523,1.6,81],[1523,1.6,86],[1523,1.6,88],[1526,1.6,74],[1526,1.6,78],[1526,1.6,81],[1526,1.6,86],[1526,1.6,88],[1528,1.6,74],[1528,1.6,78],[1528,1.6,81],[1528,1.6,86],[1528,1.6,88],[1531,1.6,74],[1531,1.6,78],[1531,1.6,81],[1531,1.6,86],[1531,1.6,88],[1534,1.6,74],[1534,1.6,78],[1534,1.6,81],[1534,1.6,86],[1534,1.6,88],[2112,1.6,70],[2112,1.6,74],[2112,1.6,77],[2112,1.6,82],[2112,1.6,84],[2115,1.6,70],[2115,1.6,74],[2115,1.6,77],[2115,1.6,82],[2115,1.6,84],[2118,1.6,70],[2118,1.6,74],[2118,1.6,77],[2118,1.6,82],[2118,1.6,84],[2120,1.6,70],[2120,1.6,74],[2120,1.6,77],[2120,1.6,82],[2120,1.6,84],[2123,1.6,70],[2123,1.6,74],[2123,1.6,77],[2123,1.6,82],[2123,1.6,84],[2126,1.6,70],[2126,1.6,74],[2126,1.6,77],[2126,1.6,82],[2126,1.6,84],[2128,1.6,72],[2128,1.6,76],[2128,1.6,79],[2128,1.6,84],[2131,1.6,72],[2131,1.6,76],[2131,1.6,79],[2131,1.6,84],[2134,1.6,72],[2134,1.6,76],[2134,1.6,79],[2134,1.6,84],[2136,1.6,72],[2136,1.6,76],[2136,1.6,79],[2136,1.6,84],[2139,1.6,72],[2139,1.6,76],[2139,1.6,79],[2139,1.6,84],[2142,1.6,72],[2142,1.6,76],[2142,1.6,79],[2142,1.6,84],[2144,1.6,72],[2144,1.6,76],[2144,1.6,79],[2144,1.6,81],[2144,1.6,84],[2147,1.6,72],[2147,1.6,76],[2147,1.6,79],[2147,1.6,81],[2147,1.6,84],[2150,1.6,72],[2150,1.6,76],[2150,1.6,79],[2150,1.6,81],[2150,1.6,84],[2152,1.6,72],[2152,1.6,76],[2152,1.6,79],[2152,1.6,81],[2152,1.6,84],[2155,1.6,72],[2155,1.6,76],[2155,1.6,79],[2155,1.6,81],[2155,1.6,84],[2158,1.6,72],[2158,1.6,76],[2158,1.6,79],[2158,1.6,81],[2158,1.6,84],[2160,1.6,72],[2160,1.6,74],[2160,1.6,77],[2160,1.6,81],[2160,1.6,84],[2163,1.6,72],[2163,1.6,74],[2163,1.6,77],[2163,1.6,81],[2163,1.6,84],[2166,1.6,72],[2166,1.6,74],[2166,1.6,77],[2166,1.6,81],[2166,1.6,84],[2168,1.6,72],[2168,1.6,74],[2168,1.6,77],[2168,1.6,81],[2168,1.6,84],[2171,1.6,72],[2171,1.6,74],[2171,1.6,77],[2171,1.6,81],[2171,1.6,84],[2174,1.6,72],[2174,1.6,74],[2174,1.6,77],[2174,1.6,81],[2174,1.6,84],[2176,1.6,70],[2176,1.6,74],[2176,1.6,77],[2176,1.6,82],[2176,1.6,84],[2179,1.6,70],[2179,1.6,74],[2179,1.6,77],[2179,1.6,82],[2179,1.6,84],[2182,1.6,70],[2182,1.6,74],[2182,1.6,77],[2182,1.6,82],[2182,1.6,84],[2184,1.6,70],[2184,1.6,74],[2184,1.6,77],[2184,1.6,82],[2184,1.6,84],[2187,1.6,70],[2187,1.6,74],[2187,1.6,77],[2187,1.6,82],[2187,1.6,84],[2190,1.6,70],[2190,1.6,74],[2190,1.6,77],[2190,1.6,82],[2190,1.6,84],[2192,1.6,72],[2192,1.6,76],[2192,1.6,79],[2192,1.6,84],[2195,1.6,72],[2195,1.6,76],[2195,1.6,79],[2195,1.6,84],[2198,1.6,72],[2198,1.6,76],[2198,1.6,79],[2198,1.6,84],[2200,1.6,72],[2200,1.6,76],[2200,1.6,79],[2200,1.6,84],[2203,1.6,72],[2203,1.6,76],[2203,1.6,79],[2203,1.6,84],[2206,1.6,72],[2206,1.6,76],[2206,1.6,79],[2206,1.6,84],[2208,1.6,69],[2208,1.6,72],[2208,1.6,79],[2208,1.6,81],[2208,1.6,89],[2211,1.6,69],[2211,1.6,72],[2211,1.6,79],[2211,1.6,81],[2211,1.6,89],[2214,1.6,69],[2214,1.6,72],[2214,1.6,79],[2214,1.6,81],[2214,1.6,89],[2216,1.6,69],[2216,1.6,72],[2216,1.6,79],[2216,1.6,81],[2216,1.6,89],[2219,1.6,69],[2219,1.6,72],[2219,1.6,79],[2219,1.6,81],[2219,1.6,89],[2222,1.6,69],[2222,1.6,72],[2222,1.6,79],[2222,1.6,81],[2222,1.6,89],[2224,1.6,72],[2224,1.6,77],[2224,1.6,81],[2224,1.6,84],[2227,1.6,72],[2227,1.6,77],[2227,1.6,81],[2227,1.6,84],[2230,1.6,72],[2230,1.6,77],[2230,1.6,81],[2230,1.6,84],[2232,1.6,72],[2232,1.6,77],[2232,1.6,81],[2232,1.6,84],[2235,1.6,72],[2235,1.6,77],[2235,1.6,81],[2235,1.6,84],[2238,1.6,72],[2238,1.6,77],[2238,1.6,81],[2238,1.6,84],[2240,1.6,70],[2240,1.6,74],[2240,1.6,77],[2240,1.6,82],[2240,1.6,84],[2243,1.6,70],[2243,1.6,74],[2243,1.6,77],[2243,1.6,82],[2243,1.6,84],[2246,1.6,70],[2246,1.6,74],[2246,1.6,77],[2246,1.6,82],[2246,1.6,84],[2248,1.6,70],[2248,1.6,74],[2248,1.6,77],[2248,1.6,82],[2248,1.6,84],[2251,1.6,70],[2251,1.6,74],[2251,1.6,77],[2251,1.6,82],[2251,1.6,84],[2254,1.6,70],[2254,1.6,74],[2254,1.6,77],[2254,1.6,82],[2254,1.6,84],[2256,1.6,72],[2256,1.6,76],[2256,1.6,79],[2256,1.6,84],[2259,1.6,72],[2259,1.6,76],[2259,1.6,79],[2259,1.6,84],[2262,1.6,72],[2262,1.6,76],[2262,1.6,79],[2262,1.6,84],[2264,1.6,72],[2264,1.6,76],[2264,1.6,79],[2264,1.6,84],[2267,1.6,72],[2267,1.6,76],[2267,1.6,79],[2267,1.6,84],[2270,1.6,72],[2270,1.6,76],[2270,1.6,79],[2270,1.6,84],[2272,1.6,73],[2272,1.6,76],[2272,1.6,79],[2272,1.6,81],[2272,1.6,85],[2275,1.6,73],[2275,1.6,76],[2275,1.6,79],[2275,1.6,81],[2275,1.6,85],[2278,1.6,73],[2278,1.6,76],[2278,1.6,79],[2278,1.6,81],[2278,1.6,85],[2280,1.6,73],[2280,1.6,76],[2280,1.6,79],[2280,1.6,81],[2280,1.6,85],[2283,1.6,73],[2283,1.6,76],[2283,1.6,79],[2283,1.6,81],[2283,1.6,85],[2286,1.6,73],[2286,1.6,76],[2286,1.6,79],[2286,1.6,81],[2286,1.6,85],[2288,1.6,72],[2288,1.6,74],[2288,1.6,77],[2288,1.6,81],[2288,1.6,84],[2291,1.6,72],[2291,1.6,74],[2291,1.6,77],[2291,1.6,81],[2291,1.6,84],[2294,1.6,72],[2294,1.6,74],[2294,1.6,77],[2294,1.6,81],[2294,1.6,84],[2296,1.6,72],[2296,1.6,74],[2296,1.6,77],[2296,1.6,81],[2296,1.6,84],[2299,1.6,72],[2299,1.6,74],[2299,1.6,77],[2299,1.6,81],[2299,1.6,84],[2302,1.6,72],[2302,1.6,74],[2302,1.6,77],[2302,1.6,81],[2302,1.6,84],[2304,1.6,74],[2304,1.6,77],[2304,1.6,79],[2304,1.6,82],[2304,1.6,86],[2307,1.6,74],[2307,1.6,77],[2307,1.6,79],[2307,1.6,82],[2307,1.6,86],[2310,1.6,74],[2310,1.6,77],[2310,1.6,79],[2310,1.6,82],[2310,1.6,86],[2312,1.6,74],[2312,1.6,77],[2312,1.6,79],[2312,1.6,82],[2312,1.6,86],[2315,1.6,74],[2315,1.6,77],[2315,1.6,79],[2315,1.6,82],[2315,1.6,86],[2318,1.6,74],[2318,1.6,77],[2318,1.6,79],[2318,1.6,82],[2318,1.6,86],[2320,1.6,72],[2320,1.6,77],[2320,1.6,81],[2320,1.6,84],[2323,1.6,72],[2323,1.6,77],[2323,1.6,81],[2323,1.6,84],[2326,1.6,72],[2326,1.6,77],[2326,1.6,81],[2326,1.6,84],[2328,1.6,72],[2328,1.6,77],[2328,1.6,81],[2328,1.6,84],[2331,1.6,72],[2331,1.6,77],[2331,1.6,81],[2331,1.6,84],[2334,1.6,72],[2334,1.6,77],[2334,1.6,81],[2334,1.6,84],[2336,1.6,70],[2336,1.6,74],[2336,1.6,77],[2336,1.6,82],[2336,1.6,84],[2339,1.6,70],[2339,1.6,74],[2339,1.6,77],[2339,1.6,82],[2339,1.6,84],[2342,1.6,70],[2342,1.6,74],[2342,1.6,77],[2342,1.6,82],[2342,1.6,84],[2344,1.6,72],[2344,1.6,76],[2344,1.6,79],[2344,1.6,84],[2347,1.6,72],[2347,1.6,76],[2347,1.6,79],[2347,1.6,84],[2350,1.6,72],[2350,1.6,76],[2350,1.6,79],[2350,1.6,84],[2352,1.6,69],[2352,1.6,72],[2352,1.6,79],[2352,1.6,81],[2352,1.6,89],[2355,1.6,69],[2355,1.6,72],[2355,1.6,79],[2355,1.6,81],[2355,1.6,89],[2358,1.6,69],[2358,1.6,72],[2358,1.6,79],[2358,1.6,81],[2358,1.6,89],[2360,1.6,69],[2360,1.6,72],[2360,1.6,79],[2360,1.6,81],[2360,1.6,89],[2363,1.6,69],[2363,1.6,72],[2363,1.6,79],[2363,1.6,81],[2363,1.6,89],[2366,1.6,69],[2366,1.6,72],[2366,1.6,79],[2366,1.6,81],[2366,1.6,89],[2368,1.6,70],[2368,1.6,74],[2368,1.6,77],[2368,1.6,82],[2368,1.6,84],[2371,1.6,70],[2371,1.6,74],[2371,1.6,77],[2371,1.6,82],[2371,1.6,84],[2374,1.6,70],[2374,1.6,74],[2374,1.6,77],[2374,1.6,82],[2374,1.6,84],[2376,1.6,72],[2376,1.6,76],[2376,1.6,79],[2376,1.6,84],[2379,1.6,72],[2379,1.6,76],[2379,1.6,79],[2379,1.6,84],[2382,1.6,72],[2382,1.6,76],[2382,1.6,79],[2382,1.6,84],[2384,1.6,72],[2384,1.6,76],[2384,1.6,79],[2384,1.6,81],[2384,1.6,84],[2387,1.6,72],[2387,1.6,76],[2387,1.6,79],[2387,1.6,81],[2387,1.6,84],[2390,1.6,72],[2390,1.6,76],[2390,1.6,79],[2390,1.6,81],[2390,1.6,84],[2392,1.6,72],[2392,1.6,74],[2392,1.6,77],[2392,1.6,81],[2392,1.6,84],[2395,1.6,72],[2395,1.6,74],[2395,1.6,77],[2395,1.6,81],[2395,1.6,84],[2398,1.6,72],[2398,1.6,74],[2398,1.6,77],[2398,1.6,81],[2398,1.6,84],[2400,1.6,70],[2400,1.6,74],[2400,1.6,77],[2400,1.6,82],[2400,1.6,84],[2403,1.6,70],[2403,1.6,74],[2403,1.6,77],[2403,1.6,82],[2403,1.6,84],[2406,1.6,70],[2406,1.6,74],[2406,1.6,77],[2406,1.6,82],[2406,1.6,84],[2408,1.6,72],[2408,1.6,76],[2408,1.6,79],[2408,1.6,84],[2411,1.6,72],[2411,1.6,76],[2411,1.6,79],[2411,1.6,84],[2414,1.6,72],[2414,1.6,76],[2414,1.6,79],[2414,1.6,84],[2416,1.6,69],[2416,1.6,72],[2416,1.6,79],[2416,1.6,81],[2416,1.6,89],[2419,1.6,69],[2419,1.6,72],[2419,1.6,79],[2419,1.6,81],[2419,1.6,89],[2422,1.6,69],[2422,1.6,72],[2422,1.6,79],[2422,1.6,81],[2422,1.6,89],[2424,1.6,72],[2424,1.6,77],[2424,1.6,81],[2424,1.6,84],[2427,1.6,72],[2427,1.6,77],[2427,1.6,81],[2427,1.6,84],[2430,1.6,72],[2430,1.6,77],[2430,1.6,81],[2430,1.6,84],[2432,1.6,70],[2432,1.6,74],[2432,1.6,77],[2432,1.6,82],[2432,1.6,84],[2435,1.6,70],[2435,1.6,74],[2435,1.6,77],[2435,1.6,82],[2435,1.6,84],[2438,1.6,70],[2438,1.6,74],[2438,1.6,77],[2438,1.6,82],[2438,1.6,84],[2440,1.6,72],[2440,1.6,76],[2440,1.6,79],[2440,1.6,84],[2443,1.6,72],[2443,1.6,76],[2443,1.6,79],[2443,1.6,84],[2446,1.6,72],[2446,1.6,76],[2446,1.6,79],[2446,1.6,84],[2448,1.6,73],[2448,1.6,76],[2448,1.6,79],[2448,1.6,81],[2448,1.6,85],[2451,1.6,73],[2451,1.6,76],[2451,1.6,79],[2451,1.6,81],[2451,1.6,85],[2454,1.6,73],[2454,1.6,76],[2454,1.6,79],[2454,1.6,81],[2454,1.6,85],[2456,1.6,72],[2456,1.6,74],[2456,1.6,77],[2456,1.6,81],[2456,1.6,84],[2459,1.6,72],[2459,1.6,74],[2459,1.6,77],[2459,1.6,81],[2459,1.6,84],[2462,1.6,72],[2462,1.6,74],[2462,1.6,77],[2462,1.6,81],[2462,1.6,84],[2464,1.6,74],[2464,1.6,77],[2464,1.6,79],[2464,1.6,82],[2464,1.6,86],[2467,1.6,74],[2467,1.6,77],[2467,1.6,79],[2467,1.6,82],[2467,1.6,86],[2470,1.6,74],[2470,1.6,77],[2470,1.6,79],[2470,1.6,82],[2470,1.6,86],[2472,1.6,72],[2472,1.6,77],[2472,1.6,81],[2472,1.6,84],[2475,1.6,72],[2475,1.6,77],[2475,1.6,81],[2475,1.6,84],[2478,1.6,72],[2478,1.6,77],[2478,1.6,81],[2478,1.6,84],[2480,1.6,70],[2480,1.6,74],[2480,1.6,77],[2480,1.6,82],[2480,1.6,84],[2483,1.6,70],[2483,1.6,74],[2483,1.6,77],[2483,1.6,82],[2483,1.6,84],[2486,1.6,72],[2486,1.6,76],[2486,1.6,79],[2486,1.6,84],[2488,1.6,69],[2488,1.6,72],[2488,1.6,79],[2488,1.6,81],[2488,1.6,89],[2491,1.6,69],[2491,1.6,72],[2491,1.6,79],[2491,1.6,81],[2491,1.6,89],[2494,1.6,69],[2494,1.6,72],[2494,1.6,79],[2494,1.6,81],[2494,1.6,89],[2496,1.6,70],[2496,1.6,74],[2496,1.6,77],[2496,1.6,82],[2496,1.6,84],[2499,1.6,70],[2499,1.6,74],[2499,1.6,77],[2499,1.6,82],[2499,1.6,84],[2502,1.6,70],[2502,1.6,74],[2502,1.6,77],[2502,1.6,82],[2502,1.6,84],[2504,1.6,70],[2504,1.6,74],[2504,1.6,77],[2504,1.6,82],[2504,1.6,84],[2507,1.6,70],[2507,1.6,74],[2507,1.6,77],[2507,1.6,82],[2507,1.6,84],[2510,1.6,70],[2510,1.6,74],[2510,1.6,77],[2510,1.6,82],[2510,1.6,84],[2512,1.6,72],[2512,1.6,76],[2512,1.6,79],[2512,1.6,84],[2515,1.6,72],[2515,1.6,76],[2515,1.6,79],[2515,1.6,84],[2518,1.6,72],[2518,1.6,76],[2518,1.6,79],[2518,1.6,84],[2520,1.6,72],[2520,1.6,76],[2520,1.6,79],[2520,1.6,84],[2523,1.6,72],[2523,1.6,76],[2523,1.6,79],[2523,1.6,84],[2526,1.6,72],[2526,1.6,76],[2526,1.6,79],[2526,1.6,84],[2528,1.6,73],[2528,1.6,76],[2528,1.6,79],[2528,1.6,81],[2528,1.6,85],[2531,1.6,73],[2531,1.6,76],[2531,1.6,79],[2531,1.6,81],[2531,1.6,85],[2534,1.6,73],[2534,1.6,76],[2534,1.6,79],[2534,1.6,81],[2534,1.6,85],[2536,1.6,73],[2536,1.6,76],[2536,1.6,79],[2536,1.6,81],[2536,1.6,85],[2539,1.6,73],[2539,1.6,76],[2539,1.6,79],[2539,1.6,81],[2539,1.6,85],[2542,1.6,73],[2542,1.6,76],[2542,1.6,79],[2542,1.6,81],[2542,1.6,85],[2544,1.6,72],[2544,1.6,74],[2544,1.6,77],[2544,1.6,81],[2544,1.6,84],[2547,1.6,72],[2547,1.6,74],[2547,1.6,77],[2547,1.6,81],[2547,1.6,84],[2550,1.6,72],[2550,1.6,74],[2550,1.6,77],[2550,1.6,81],[2550,1.6,84],[2552,1.6,72],[2552,1.6,74],[2552,1.6,77],[2552,1.6,81],[2552,1.6,84],[2555,1.6,72],[2555,1.6,74],[2555,1.6,77],[2555,1.6,81],[2555,1.6,84],[2558,1.6,72],[2558,1.6,74],[2558,1.6,77],[2558,1.6,81],[2558,1.6,84],[2560,1.6,74],[2560,1.6,77],[2560,1.6,79],[2560,1.6,82],[2560,1.6,86],[2563,1.6,74],[2563,1.6,77],[2563,1.6,79],[2563,1.6,82],[2563,1.6,86],[2566,1.6,74],[2566,1.6,77],[2566,1.6,79],[2566,1.6,82],[2566,1.6,86],[2568,1.6,74],[2568,1.6,77],[2568,1.6,79],[2568,1.6,82],[2568,1.6,86],[2571,1.6,74],[2571,1.6,77],[2571,1.6,79],[2571,1.6,82],[2571,1.6,86],[2574,1.6,74],[2574,1.6,77],[2574,1.6,79],[2574,1.6,82],[2574,1.6,86],[2576,1.6,72],[2576,1.6,77],[2576,1.6,81],[2576,1.6,84],[2579,1.6,72],[2579,1.6,77],[2579,1.6,81],[2579,1.6,84],[2582,1.6,72],[2582,1.6,77],[2582,1.6,81],[2582,1.6,84],[2584,1.6,72],[2584,1.6,77],[2584,1.6,81],[2584,1.6,84],[2587,1.6,72],[2587,1.6,77],[2587,1.6,81],[2587,1.6,84],[2590,1.6,72],[2590,1.6,77],[2590,1.6,81],[2590,1.6,84],[2592,1.6,70],[2592,1.6,74],[2592,1.6,77],[2592,1.6,82],[2592,1.6,84],[2595,1.6,70],[2595,1.6,74],[2595,1.6,77],[2595,1.6,82],[2595,1.6,84],[2598,1.6,70],[2598,1.6,74],[2598,1.6,77],[2598,1.6,82],[2598,1.6,84],[2600,1.6,72],[2600,1.6,76],[2600,1.6,79],[2600,1.6,84],[2603,1.6,72],[2603,1.6,76],[2603,1.6,79],[2603,1.6,84],[2606,1.6,72],[2606,1.6,76],[2606,1.6,79],[2606,1.6,84],[2608,1.6,69],[2608,1.6,72],[2608,1.6,79],[2608,1.6,81],[2608,1.6,89],[2611,1.6,69],[2611,1.6,72],[2611,1.6,79],[2611,1.6,81],[2611,1.6,89],[2614,1.6,69],[2614,1.6,72],[2614,1.6,79],[2614,1.6,81],[2614,1.6,89],[2616,1.6,69],[2616,1.6,72],[2616,1.6,79],[2616,1.6,81],[2616,1.6,89],[2619,1.6,69],[2619,1.6,72],[2619,1.6,79],[2619,1.6,81],[2619,1.6,89],[2622,1.6,69],[2622,1.6,72],[2622,1.6,79],[2622,1.6,81],[2622,1.6,89]],level:[.185,.148,.196,.217,.179,.239,.168,.194,.168,.125,.245,.177,.259,.2,.179,.245,.258,.233,.313,.241,.29,.233,.183,.298,.285,.265,.232,.276,.285,.243,.29,.24,.306,.254,.343,.298,.291,.319,.319,.33,.334,.506,.549,.585,.458,.566,.53,.603,.491,.505,.525,.575,.581,.441,.568,.556,.558,.476,.488,.554,.557,.563,.429,.563,.483,.577,.481,.514,.548,.495,.597,.405,.554,.54,.582,.476,.511,.481,.562,.556,.448,.56,.578,.549,.468,.487,.504,.493,.547,.408,.576,.519,.586,.472,.491,.559,.527,.576,.436,.521,.583,.583,.519,.506,.508,.584,.551,.45,.558,.499,.583,.548,.526,.524,.512,.563,.452,.541,.521,.589,.487,.455,.576,.548,.579,.491,.585,.553,.595,.537,.535,.566,.537,.581,.488,.562,.582,.607,.543,.577,.532,.581,.574,.485,.583,.509,.615,.547,.484,.574,.559,.578,.494,.539,.572,.584,.543,.559,.556,.536,.57,.487,.557,.531,.577,.542,.523,.555,.553,.582,.463,.559,.564,.58,.509,.559,.546,.582,.595,.429,.649,.553,.602,.567,.508,.572,.534,.586,.497,.576,.545,.582,.552,.564,.54,.592,.58,.526,.622,.535,.626,.558,.53,.527,.513,.454,.464,.345,.365,.282,.278,.378,.319,.398,.364,.272,.338,.275,.326,.333,.312,.315,.281,.36,.378,.302,.325,.331,.283,.34,.321,.327,.352,.312,.355,.346,.325,.346,.291,.368,.327,.379,.414,.339,.408,.419,.421,.474,.384,.41,.323,.321,.381,.314,.478,.436,.39,.421,.323,.404,.412,.343,.392,.416,.446,.43,.399,.389,.427,.441,.442,.358,.378,.414,.451,.45,.424,.411,.397,.385,.434,.348,.346,.45,.428,.494,.486,.491,.482,.415,.46,.437,.415,.427,.381,.466,.452,.468,.452,.452,.507,.509,.498,.472,.481,.471,.5,.527,.403,.508,.526,.524,.551,.555,.554,.549,.554,.572,.564,.587,.574,.58,.611,.618,.56,.51,.535,.358,.433,.63,.642,.628,.571,.642,.647,.679,.589,.645,.645,.669,.64,.579,.654,.652,.688,.636,.608,.638,.632,.692,.574,.64,.65,.662,.602,.639,.629,.643,.647,.578,.655,.631,.684,.593,.628,.653,.641,.636,.64,.732,.68,.677,.577,.635,.642,.679,.663,.566,.655,.64,.678,.587,.599,.633,.667,.658,.631,.643,.65,.682,.661,.63,.639,.633,.643,.579,.65,.638,.671,.599,.619,.65,.632,.625,.61,.65,.654,.655,.619,.701,.753,.727,.695,.616,.658,.652,.682,.627,.664,.704,.724,.642,.628,.692,.707,.721,.648,.678,.662,.728,.707,.632,.693,.643,.701,.672,.656,.681,.654,.669,.655,.691,.711,.707,.598,.684,.67,.675,.709,.633,.724,.744,.767,.672,.647,.658,.637,.66,.628,.659,.704,.739,.62,.649,.643,.698,.654,.608,.691,.635,.703,.707,.663,.695,.678,.668,.606,.681,.675,.709,.651,.702,.634,.636,.626,.599,.681,.632,.682,.636,.639,.734,.75,.72,.626,.588,.524,.652,.576,.624,.547,.522,.663,.575,.616,.555,.578,.612,.568,.615,.543,.534,.511,.601,.644,.581,.543,.576,.596,.616,.605,.502,.583,.596,.649,.623,.566,.521,.607,.634,.614,.621,.526,.531,.302,.459,.303,.276,.24,.207,.268,.235,.215,.184,.164,.355,.271,.311,.314,.304,.324,.323,.344,.377,.295,.299,.293,.323,.351,.437,.313,.331,.336,.427,.388,.294,.211,.192,.239,.162,.196,.226,.198,.242,.191,.285,.412,.318,.455,.397,.247,.45,.482,.41,.434,.39,.393,.379,.413,.465,.435,.414,.459,.37,.452,.422,.34,.304,.239,.36,.232,.324,.328,.296,.309,.388,.438,.431,.412,.445,.414,.395,.443,.307,.316,.341,.435,.506,.468,.493,.472,.367,.42,.451,.416,.512,.433,.477,.421,.472,.437,.457,.441,.433,.475,.432,.484,.53,.496,.495,.522,.474,.484,.381,.348,.345,.368,.511,.543,.533,.519,.51,.498,.54,.516,.544,.527,.47,.479,.49,.532,.561,.601,.566,.564,.58,.561,.602,.572,.579,.582,.617,.545,.619,.527,.535,.535,.468,.655,.714,.672,.751,.623,.66,.68,.631,.729,.697,.622,.695,.668,.711,.67,.69,.676,.675,.652,.718,.713,.732,.711,.641,.72,.678,.694,.648,.667,.693,.691,.644,.675,.686,.722,.695,.623,.705,.681,.707,.711,.654,.698,.661,.741,.595,.645,.7,.619,.708,.731,.648,.687,.678,.653,.677,.683,.69,.721,.661,.75,.746,.75,.693,.688,.703,.69,.661,.729,.66,.702,.706,.566,.649,.66,.659,.624,.615,.709,.646,.732,.72,.705,.666,.66,.638,.592,.659,.643,.669,.586,.641,.646,.67,.654,.599,.662,.667,.695,.618,.634,.667,.719,.734,.613,.646,.636,.677,.602,.659,.66,.668,.659,.611,.652,.642,.69,.643,.66,.676,.664,.629,.627,.733,.737,.728,.698,.693,.677,.697,.689,.661,.733,.691,.704,.664,.672,.694,.693,.648,.712,.709,.775,.749,.718,.737,.719,.728,.714,.616,.725,.665,.735,.708,.622,.661,.669,.689,.608,.687,.689,.672,.677,.713,.706,.654,.629,.506,.614,.553,.645,.521,.523,.606,.576,.626,.472,.56,.62,.61,.538,.57,.549,.647,.566,.44,.477,.381,.421,.347,.277,.451,.334,.509,.4,.345,.436,.37,.325,.292,.234,.212,.211,.22,.185,.163,.152,.148,.161,.16,.138,.133,.14,.155,.121,.115,.09,.076,.052,.041,.026,.011]};var vs=688/60,Yi=16/vs,Ap=244.2,Uh=Xn.lines,H0=(n,t)=>{let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1},Lr=(n,t,e)=>{let i=H0(n,t);return i<0?0:Math.exp(-(t-n[i])/e)},Ep=Xn.mouth.map(n=>n[0]);var Rp=[];for(let n=16;n<23.5*16;n+=4)Rp.push(n);function Pa(n){let t=n*vs,e=t/16,i=H0(Ep,t),s="flat",r=0;if(i>=0){let[c,l,h,f]=Xn.mouth[i],u=t-c;u<l&&(s=h,r=Math.min(1,u/.7+(f?0:.4))*Math.min(1,(l-u)/.8+.25))}let a=Xn.level,o=Math.min(a.length-1,Math.max(0,n/Ap*a.length));return{t:n,st:t,b:e,beat:t/4,kick:Lr(Xn.drums.kick,t,1.5),clap:Lr(Xn.drums.clap,t,1.6),snare:Lr(Xn.drums.snare,t,1.2),crash:Lr(Xn.drums.crash,t,10),hoover:Lr(Xn.hoover.map(c=>c[0]),t,3),lead:Lr(Fh,t,1.4),leadN:H0(Fh,t),kickN:H0(Xn.drums.kick,t),vow:s,open:r,level:a[Math.floor(o)]}}var Fh=Xn.lead.map(n=>n[0]),bt=(n,t=0)=>Uh.filter(e=>e.bar===n)[t],Oh=n=>{let t=null;for(let e of Uh){let i=e.s[0][0]-1.5,s=e.s[e.s.length-1];n>=i&&n<s[0]+s[1]+5&&(t=e)}return t},Bh=Xn.chops;var un={};Lu(un,{back:()=>Cp,clamp:()=>La,crouch:()=>Dp,ease:()=>W0,joPony:()=>Nl,kneel:()=>Op,land:()=>Fp,leap:()=>Np,lerp:()=>hn,mixP:()=>kh,pant:()=>Lp,rest:()=>Ni,run:()=>q0,sit:()=>Up,span:()=>Ia,stand:()=>Ip,walk:()=>Pp});var cn=Math.PI*2,La=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),hn=(n,t,e)=>n+(t-n)*e,W0=n=>(n=La(n),n*n*(3-2*n)),Ia=(n,t,e)=>La((e-n)/(t-n)),Cp=n=>{n=La(n);let t=1.9;return 1+(t+1)*Math.pow(n-1,3)+t*Math.pow(n-1,2)},Dr=(n,t,e)=>{let i=0;for(;i<n.length-2&&e>n[i+1];)i++;let s=La((e-n[i])/(n[i+1]-n[i])),r=t[i],a=t[i+1],o=n[i+1]-n[i],c=i>0?(a-t[i-1])/(n[i+1]-n[i-1])*o:a-r,l=i<n.length-2?(t[i+2]-r)/(n[i+2]-n[i])*o:a-r,h=s*s,f=h*s;return(2*f-3*h+1)*r+(f-2*h+s)*c+(-2*f+3*h)*a+(f-h)*l},kh=(n,t,e)=>{if(e<=0)return n;if(e>=1)return t;let i={};for(let s of new Set([...Object.keys(n),...Object.keys(t)])){let r=n[s],a=t[s];i[s]=r===void 0?a:a===void 0?r:typeof r=="number"?hn(r,a,e):Array.isArray(r)?a.map((o,c)=>hn(r[c]??o,o,e)):typeof r=="object"?kh(r,a,e):e<.5?r:a}return i},Ni=()=>({x:0,y:0,z:0,yaw:0,pitch:0,roll:0,hx:0,hy:.858,hz:0,hipX:0,hipY:0,hipZ:0,spX:0,spY:0,spZ:0,chX:0,chY:0,chZ:0,nkX:0,nkY:0,nkZ:0,arL:[.02,.14,.1,.25,.1],arR:[.02,.14,.1,.25,.1],ftL:[0,.082,0,0,.12,.12],ftR:[0,.082,0,0,.12,.12],lace:[0,0,0],x_:Zi(0,0)}),Zi=(n,t)=>({x0:[n,0,t],x1:[n*.6,0,t*.8],x2:[n*.6,0,t*.8],x3:[n*.5,0,.02+t],x4:[n*.5,0,-.02+t],x5:[0,0,0]});function zh(n,t){n=(n%1+1)%1;let e=t.st;if(n<e){let a=n/e,o=hn(t.zc,t.zt,a),c=W0(Ia(.55,1,a));return[o,.082+c*.085,hn(-.12,0,Ia(0,.18,a))+c*.85,t.wide,.06,.05]}let i=(n-e)/(1-e),s=[0,.18,.38,.58,.76,.9,1],r=t.lift;return[Dr(s,[t.zt,t.zt-.07,t.zt*.42,.1,t.zc+.06,t.zc+.07,t.zc],i),Dr(s,[.167,.17+.25*r,.17+.42*r,.13+.36*r,.13+.27*r,.17,.09],i),Dr(s,[.9,1.25,1.3,.75,.2,-.16,-.12],i),t.wide,.06,.05]}function q0(n,t={}){t={lean:.24,arm:.95,elbow:1.55,zc:.31,zt:-.55,st:.27,lift:1,hy:.822,bob:.036,twist:1,wind:1,head:0,look:0,wide:-.03,ab:.24,...t};let e=n*cn,i=Math.cos(e),s=n*2,r=-Math.cos((s-t.st)*cn)*t.bob,a=Ni(),o=t;a.hy=t.hy+r,a.hz=.02,a.hipX=t.lean*.42,a.hipY=-.17*i*t.twist,a.hipZ=.05*Math.cos((n-.13)*cn),a.spX=t.lean*.3,a.spY=.16*i*t.twist,a.spZ=-.03*Math.cos((n-.13)*cn),a.chX=t.lean*.3,a.chY=.26*i*t.twist,a.nkX=-t.lean*.78+t.head+.03*Math.cos((s-.4)*cn),a.nkY=-.24*i*t.twist+t.look,a.nkZ=.02*i;let c=d=>[.05-t.arm*d+(d<0?-.05*d:0),t.ab,.45+.35*-d,t.elbow-.32*d,.1];a.arL=c(i),a.arR=c(-i),a.ftL=zh(n,o),a.ftR=zh(n+.5,o);let l=Math.cos((s-.55)*cn),h=Math.cos((s-.75)*cn),f=Math.sin((n-.1)*cn),u=t.wind;return a.x_={x0:[.42*u+.26*l,0,.1*f],x1:[.4*u+.12*l,0,.2+.16*l+.06*f],x2:[.4*u+.12*l,0,-.2-.16*l+.06*f],x3:[.62*u+.22*l-.2*i,0,.1],x4:[.62*u+.22*l+.2*i,0,-.1],x5:[.05*h,0,.04*f]},a.lace=[.5*Math.sin((s+.2)*cn)-.2,.7*Math.sin((n*2+.55)*cn),.5*Math.cos((s+.1)*cn)],a}var Nl=(n,t,e=1)=>{let i=t*2,s=a=>Math.cos((i-a)*cn),r=a=>Math.sin((t-a)*cn);return n.x_={...n.x_,x0:[.35*e+.22*s(.5),0,.12*r(.05)],x1:[.32*e+.28*s(.68),0,.18*r(.15)],x2:[.2*e+.32*s(.88),0,.22*r(.25)]},n};function Pp(n,t={}){t={lean:.04,arm:.4,elbow:.35,st:.6,wide:-.02,zc:.29,zt:-.3,head:0,look:0,...t};let e=n*cn,i=Math.cos(e),s=Ni(),r=n*2,a=c=>{if(c=(c%1+1)%1,c<t.st){let h=c/t.st,f=W0(Ia(.68,1,h));return[hn(t.zc,t.zt,h),.082+f*.07,hn(-.25,0,Ia(0,.15,h))+f*.6,t.wide]}let l=(c-t.st)/(1-t.st);return[Dr([0,.4,.8,1],[t.zt,-.02,t.zc+.02,t.zc],l),Dr([0,.4,.8,1],[.152,.17,.115,.082],l),Dr([0,.4,.8,1],[.6,.35,-.28,-.25],l),t.wide]};s.hy=.842-.014*Math.cos((r-.1)*cn),s.hipX=t.lean,s.hipY=-.1*i,s.spY=.1*i,s.chY=.09*i,s.nkX=-t.lean+t.head,s.nkY=t.look-.08*i;let o=c=>[-t.arm*c+.04,.13,.1,t.elbow-.15*c,.1];return s.arL=o(i),s.arR=o(-i),s.ftL=a(n),s.ftR=a(n+.5),s.x_=Zi(.12+.05*Math.cos(r*cn),.04*Math.sin(e)),s}function Ip(n=0,t={}){let e=Ni(),i=Math.sin(n*cn*(t.rate||.25));Object.assign(e,{hy:.853+.004*i,chX:-.02*i},t.set||{}),e.ftL=[.03,.082,0,.012,.12,.22],e.ftR=[-.03,.082,0,.012,.12,.22];let s=t.wind||0;return e.x_=Zi(.1*s+.06*s*Math.sin(n*2.1),.22*s+.1*s*Math.sin(n*1.7)),e}function Lp(n){let t=Math.sin(n*cn),e=Ni();return Object.assign(e,{hy:.775-.008*t,hz:-.12,hipX:.62+.04*t,spX:.3,chX:.22+.07*t,nkX:-.28+.08*t}),e.ftL=[.06,.082,0,.05,.3,.25],e.ftR=[-.05,.082,0,.05,.3,.25],e.arL=[1.05,.1,.35,.28,.1],e.arR=[1.05,.1,.35,.28,.1],e.haL=[.115,.54,.17],e.haR=[-.115,.54,.12],e.x_=Zi(-.55,0),e}function Dp(n=0){let t=Ni();return Object.assign(t,{hy:.5,hz:-.2,hipX:.95,spX:.25,chX:.12,nkX:-.75}),t.ftL=[.2,.082,0,0,.1,.05],t.ftR=[-.42,.17,.95,0,.1,.05],t.arL=[-.75,.3,.3,1,0],t.arR=[1,.12,.3,.5,0],t.x_=Zi(-.1,0),t}function Np(n){let t=Ni(),e=W0(n);return Object.assign(t,{hy:.86,hipX:hn(.25,.05,e),hipY:-.3,spX:.05,spY:.22,chX:hn(.1,-.12,e),chY:.22,nkX:hn(-.4,-.1,e),nkY:-.1}),t.ftL=[hn(.5,.66,e),hn(.42,.36,e),hn(.2,-.25,e),0,.1,.05],t.ftR=[hn(-.62,-.7,e),hn(.24,.42,e),hn(1,1.4,e),0,.1,.05],t.arL=[hn(-.9,-1.25,e),.6,.2,.55,0],t.arR=[hn(1.3,2.35,e),.85,.1,.3,0],t.x_={...Zi(.7+.12*Math.sin(n*9),0),x1:[.5,0,.45],x2:[.5,0,-.45]},t.lace=[.6,.6,.4],t}var Fp=()=>{let n=Ni();return Object.assign(n,{hy:.56,hz:-.06,hipX:.6,spX:.25,chX:.1,nkX:-.6}),n.ftL=[.3,.082,0,0,.15,.05],n.ftR=[-.42,.167,.9,0,.1,.05],n.arL=[-.5,.75,0,.7,0],n.arR=[.7,.8,0,.7,0],n.x_={...Zi(-.25,0),x1:[0,0,.5],x2:[0,0,-.5]},n};function Up(n=0){let t=Ni(),e=Math.sin(n*1.6);return Object.assign(t,{hy:.56,hz:-.02,hipX:.25,spX:.4,chX:.3+.03*e,nkX:.45}),t.ftL=[.42,.082,0,.02,.1,.05],t.ftR=[.36,.082,0,.02,.1,.05],t.arL=[.9,.05,.3,.9,0],t.arR=[.9,.05,.3,.9,0],t.haL=[.06,.62,.42],t.haR=[-.05,.64,.4],t.x_=Zi(-.35,0),t}function Op(n=0){let t=Ni(),e=Math.sin(n*5);return Object.assign(t,{hy:.42,hz:-.05,hipX:.45,spX:.4,chX:.25,nkX:.15}),t.ftL=[.3,.082,0,.02,.15,.05],t.ftR=[-.42,.13,1.2,0,.1,.05,.6],t.arL=[.9,.1,.3,.9,0],t.arR=[.9,.1,.3,.9,0],t.haL=[.07+.03*e,.2,.46],t.haR=[-.07-.03*e,.2,.46],t.x_=Zi(-.2,0),t}var{clamp:An,lerp:Pe,ease:ge,span:Ke,back:Gh,mixP:qe}=un,nt="#ffdc00",Fr="#14110f",re="#fffbe6",Et="#ff2f7a";var Me=4.8,It=Math.PI,X9=172/60*8,En=(n,t=0)=>{let e=n*32;return Math.floor(e+1e-4)/32+t},Mt=(n,t=Me,e=0)=>e+t*n.t,Nr=(n,t,e=Me,i=0)=>i+e*(t-n.s0*16)/vs,Vh=(n,t=0)=>(n*.31+t+.13*Math.sin(n*.7))%1<.035?0:1,Bp=(n,t={})=>n.open>.05?{m:n.vow,mo:n.open}:t.m?{}:{m:"flat"},zp=(n,t=0)=>{let e=((n*2+t)%1+1)%1;return e<.45?{m:"pant",mo:Math.sin(e/.45*It)}:{m:"flat",mo:0}},Yn=(n,t={},e=!0,i=0)=>({open:Vh(n.t,i)*(t.open??1),...t,...Vh(n.t,i)===0?{open:0}:{},...e&&n.open>.05?Bp(n):t.m?{}:zp(n.b,i)}),le={will:{ba:.55,by:-.25,open:.95},worry:{ba:-.7,by:.35,open:1},joy:{ba:-.1,by:.5,open:1,blush:.8},tired:{ba:-.6,by:.1,open:.62,sweat:.01},shock:{by:.9,ba:-.3,open:1.12,small:.7}},Rt=(n,t={})=>({P:q0(En(n.b)*2+(t.ph||0),t.o),x:t.x||0,y:t.y||0,z:t.z||0,yaw:t.yaw||0,roll:t.roll||0,pitch:t.pitch||0,face:Yn(n,{...le[t.e||"will"],...t.f},t.sing!==!1),fl:t.fl,tint:t.tint,hull:t.hull}),Ji=(n,t={})=>{let e=En(n.b)*2-.25+(t.ph||0);return{P:Nl(q0(e,{arm:.85,...t.o}),e),x:t.x||0,y:t.y||0,z:t.z||0,yaw:t.yaw||0,roll:t.roll||0,pitch:t.pitch||0,face:Yn(n,{...le[t.e||"joy"],...t.f},t.sing!==!1,.4),fl:t.fl,tint:t.tint}},Vt=(n,t={})=>({P:n,...t}),Zs={calm:!1},kp=(n,t=1)=>{if(Zs.calm)return[0,0];let e=n.t;return[t*(.012*Math.sin(e*7.1)+.008*Math.sin(e*12.7+1)),t*(.012*Math.sin(e*8.3+2)+.007*Math.sin(e*15.1)-.02*n.kick)]},q=(n,t,e,i=40,s={})=>{let[r,a]=kp(n,s.sh??1);return{p:[t[0],t[1],t[2]],t:[e[0]+r,e[1]+a,e[2]+r*.6],fov:i,roll:s.roll||0,up:s.up}},Yt=(n,t=1,e=0,i=0)=>{if(Zs.calm)return[0,0,0,i];let s=n.kick*t,r=n.kickN%2;return[r?s:s*.25,r?s*.25:s,e,i]};function $i(n,t,e={}){let{v:i=Me,z0:s=0,x:r=2.4,y:a=.13,size:o=.95,lead:c=.4,side:l=1,front:h=nt,sd:f=Fr,mode:u=0,gap:d=.45,y2:p=0,depth:_=.28,colors:m,rise:g=3}=e,v=-1e9,S=`rd${n.s0}:${t.bar}:${t.s[0][0]}`;return Nn(t).map((b,E)=>{let T=`${S}:${E}:${o}`,x=m?m[E%m.length]:h,w=()=>Ce(b.ch,{size:o,depth:_,front:x,side:f,align:0,mode:u,rise:g,stagger:.35}),N=fn(T,w),C=(l>0,Math.max(v+d,Nr(n,b.on,i,s)+c));return v=C+N,{key:T,make:w,p:[r,a+(E%2?p:0),l>0?C:C+N],r:[0,-l*It/2,0]}})}var Fl=new Map,fn=(n,t)=>(Fl.has(n)||Fl.set(n,t().width),Fl.get(n));function Da(n,t,e={}){let{v:i=Me,z0:s=0,ahead:r=5,size:a=1.5,front:o=re,step:c=2.1,x:l=0,maxw:h=5.6,flip:f}=e,u=-1e9,d=`pt${n.s0}:${t.bar}:${t.s[0][0]}`;return Nn(t).map((p,_)=>{let m=`${d}:${_}`,g=()=>Ce(p.ch,{size:a,depth:0,front:o,mode:1,rise:2}),v=fn(m,g),S=Math.min(1.35,h/v),b=Math.max(u,Nr(n,p.on,i,s)+r);return u=b+c*S,{key:m,make:g,p:[l,.02,f?b+.74*a*S:b],r:[-It/2,f?0:It,0],s:S}})}function ve(n,t,e={}){let{rows:i=1,size:s=.3,x:r=0,y:a=0,D:o=3,front:c=nt,sd:l=Fr,depth:h=.12,lead:f=1.12,align:u=.5,r:d=0,ry:p=0,mode:_=1,from:m=0,to:g=99,maxw:v=3.2,rise:S=2.4,only:b,fit:E=1,colors:T,off:x}=e,w=Nn(t).slice(m,g),N=[],C=Array.isArray(i)?i:null,D=[];if(C){let U=0;for(let V of C)D.push(w.slice(U,U+V)),U+=V}else{let U=Math.ceil(w.length/i);for(let V=0;V<w.length;V+=U)D.push(w.slice(V,V+U))}return D.forEach((U,V)=>{let P=`hd${n.s0}:${t.bar}:${t.s[0][0]}:${m}:${V}`,W=T?T[V%T.length]:c,Y=()=>Ce(U.flatMap((G,j)=>[...j?[{c:" ",on:G.on}]:[],...G.ch]),{size:s,depth:h,front:W,side:l,align:u,mode:_,rise:S,stagger:.25}),k=fn(P,Y),et=Math.min(1,v/k);N.push({key:P,make:Y,hud:[r+0,a-(V-(D.length-1)/2)*s*f,o,d,p,et],fit:E})}),N}var Zn=(n,t,e,i={})=>{let{size:s=.5,x:r=0,y:a=0,D:o=3,front:c=nt,sd:l=Fr,depth:h=.16,r:f=0,ry:u=0,mode:d=1,rise:p=1.6,maxw:_=3.3,align:m=.5,fit:g=1,track:v=.02}=i,S=()=>Ce(yi(t,e),{size:s,depth:h,front:c,side:l,mode:d,rise:p,align:m,track:v}),b=fn(n,S);return{key:n,make:S,hud:[r,a,o,f,u,Math.min(1,_/b)],fit:g}};var Mi=(n,t)=>t[(n%t.length+t.length)%t.length],bi=(n,t,e)=>Array.from({length:t},(i,s)=>e(s,n)),Jn=(n,t)=>{let e=(n%1+1)%1;return 4*t*e*(1-e)},X0=[];Bh.forEach((n,t)=>{let e=X0[X0.length-1];e&&n[0]-e[e.length-1][0]<=5?e.push(n):X0.push([n])});function Ee(n,t,e={}){let i=[];for(let s of X0){let r=s[s.length-1];if(n.st<s[0][0]||n.st>r[0]+(e.hold??6)||s[0][0]<(e.from??0))continue;let a=s.map(o=>o[2]);s.forEach((o,c)=>{if(n.st>=o[0]){let l=t(c,o[2],a,n.st-o[0]);l&&i.push(Zn(`ch${e.k||""}${o[0]}`,o[2],o[0],{rise:1,maxw:9,...l}))}})}return i}var Vp=n=>fn("tw"+n,()=>Ce(yi(n),{size:1,track:.02})),$n=(n={})=>(t,e,i)=>{let{n:s=e==="RUN"?1:e==="FAST"||e==="ER"?2:3,D:r=6,size:a=.7,y:o=.4,x:c=0,gap:l=1.02,cs:h=[nt,Et,re],maxw:f=3.25,sp:u=.05}=n,d=Math.floor(t/s),p=i.slice(d*s,d*s+s),_=p.map(Vp),m=_.reduce((S,b)=>S+b,0)+(s>2?.3:u)*(s-1),g=Math.min(a,f/m),v=c-m*g/2;for(let S=0;S<t%s;S++)v+=(_[S]+(s>2?.3:u))*g;return{D:r,size:g,x:v+_[t%s]*g/2,y:o-d*l*g,front:h[d%h.length]}},Ki=$n;function Hh(n,t,e,i={}){let{w:s=5.4,top:r=8.4,st:a=1.6,gap:o=.4,colors:c=[nt],leaf:l=0}=i,h=Nn(t),f=0,u=r;return e.map((d,p)=>{let _=h.slice(f,f+d),m=n+p;f+=d;let g=()=>Ce(_.flatMap((T,x)=>[...x?[{c:" ",on:T.on}]:[],...T.ch]),{size:1,depth:0,front:c[p%c.length],mode:1,rise:2}),v=fn(m,g),S=Math.min(1.7,s/v),b=(i.h||1.2)/.74;u-=.74*b;let E={key:m,make:g,p:[0,.03,u],r:[-It/2,It,0],s:[S,b,1],leaf:l};return u-=o,E})}var Rn=(n,t,e={})=>{let i=Nn(t),s=e.S,r=-1;if(i.forEach((h,f)=>{s.st>=h.on&&(r=f)}),r<0)return[];let a=i[r],o=`ea${n.s0}:${r}`,c=()=>Ce(a.ch,{size:1,depth:.12,front:Mi(r,e.cs||[nt,Et,re]),side:e.sd||Fr,mode:1,rise:1.6}),l=fn(o,c);return[{key:o,make:c,hud:[e.x||0,e.y||0,e.D||8,0,0,Math.min(e.max||1.25,(e.maxw||3.35)/l)]}]},Ur=(n,t,e,i,s,r,a=0,o=8.6)=>[[e,i,2]].flatMap(()=>{let c=Nn(t).slice(e,i);return[c.slice(0,2),c.slice(2)].map((l,h)=>{let f=n+h,u=()=>Ce(l.flatMap((p,_)=>[..._?[{c:" ",on:p.on}]:[],...p.ch]),{size:1,depth:.5,front:r[h],side:"#2a1238",mode:1,rise:2}),d=Math.min(1.9,o/fn(f,u));return{key:f,make:u,p:[a,h?2.25:3.95,s],r:[0,It,0],s:d}})});var{run:Ul,stand:Na,pant:dg,crouch:pg,leap:Gp,land:qh,walk:Hp,rest:mg}=un,Ol=[],Ie=(n,t)=>Ol.push([n,t]),Ge=qt("sodium"),Y0=qt("blue"),Wp=[0,It,0],Bl=(n,t,e,i={})=>({hide:-1,cam:q(t,[-1.7,.24,e+.42],[.1,.34,e+.05],36,{sh:.4}),m:Rt(t,{z:e,...i}),span:6}),Xh=(n,t,e,i={})=>({cam:q(t,[.16,1.44,e+1],[0,1.44,e],i.fov||17,{sh:.3,roll:i.roll||0}),m:Rt(t,{z:e,...i}),span:6});Ie(0,(n,t)=>{let e=52-Math.max(0,t.t-Yi)*Me;return{set:"brick",pal:qt(Ge,{cut:60+15*Math.floor((t.b-.4)*2)}),cam:q(t,[.9,.55+.1*n.u,11-n.u*1.2],[.1,1.5,40],17,{sh:.5}),m:t.b>.96?Rt(t,{z:e,yaw:It,sing:!1,e:"tired"}):null,focus:[0,1,e],span:20}});Ie(2.75,(n,t)=>{let e=Mt(n,Me,36);return{set:"brick",pal:Ge,...Bl(n,t,e)}});Ie(4,(n,t)=>{let e=Mt(n,Me,82.6);return{set:"brick",pal:Ge,hide:1,cam:q(t,[1.55-.25*n.u,1.36,e+.75],[0,1.32,e+.12],27,{sh:.6}),m:Rt(t,{z:e,e:"tired",o:{look:.12}}),span:6}});var Wh=(n,t,e,i,s=9.4)=>{let r=Ce(yi(n,t),{size:1,depth:.32,front:e,side:i,mode:0,rise:5,stagger:.5,track:.03});return r.scale0=s/r.width,r},qp=[["FASTER",80,nt],["THAN",88,Et],["GOODBYE",96,nt]];Ie(5,(n,t)=>{let s=(f,u,d,p)=>fn("ti"+p,()=>Wh(f,u,d,"#2a1604")),r=qp.map(([f,u,d],p)=>({k:"ti"+p,t:f,on:u,f:d,s:9.6/s(f,u,d,p)})),a=r.map(f=>f.s*.76),o=1.95,c=o+a[2]+.22,l=c+a[1]+.22,h=1.9+3.4*n.t;return{set:"brick",pal:qt(Ge,{win:.1}),cars:!1,cam:q(t,[.3,.42,Pe(-1.2,2.2,ge(n.u))],[0,Pe(3.4,4.1,n.u),12.4],54,{sh:.4}),m:Rt(t,{z:h,x:.1,sing:!1}),type:r.map((f,u)=>({key:f.k,make:()=>Wh(f.t,f.on,f.f,"#2a1604"),p:[0,[l,c,o][u],12.4],r:Wp,s:f.s})),focus:[0,1,h],span:18}});Ie(8,(n,t)=>{let e=Mt(n,Me,32);return{set:"brick",pal:Ge,hide:-1,cam:q(t,[-7,1.2,e+.9],[0,1.15,e+1.1],34),m:Rt(t,{z:e})}});Ie(10,(n,t)=>{let e=Mt(n,Me,46);return{set:"brick",pal:Ge,cam:q(t,[.4,8.5-n.u,e+1.4],[.35,0,e+1.6],42,{up:[-.35,0,1]}),m:Rt(t,{z:e})}});Ie(11,(n,t)=>{let e=Mt(n,Me,60);return{set:"brick",pal:Ge,cars:!1,cam:q(t,[.55,.3,e-2.7],[0,1.15,e+3],52,{roll:.06}),m:Rt(t,{z:e}),type:Ee(t,Ki({D:4.2,size:.66,y:.42}))}});Ie(12,(n,t)=>{let e=Mt(n,Me,66);return{set:"brick",pal:Ge,hide:1,cam:q(t,[4.3,1.5,e+.3],[0,1.2,e+.7],42),m:Rt(t,{z:e})}});Ie(14,(n,t)=>{let e=Mt(n,Me,84);return{set:"brick",pal:Ge,cars:!1,cam:q(t,[.75,1.2,e+2.9-n.u*.4],[0,1.2,e],34),m:Rt(t,{z:e})}});Ie(15,(n,t)=>{let e=Mt(n,Me,92),i=Math.min(3,Math.floor(n.b*4)),s={set:"brick",pal:Ge,cars:!1},r=i>1?[Zn("c15"+i,Mi(i,["","","FAST","ER"]),248+(i-2)*4,{size:.9,D:6,front:i>2?Et:nt})]:[];return i===0?{...s,...Bl(n,t,e)}:i===1?{...s,...Xh(n,t,e)}:i===2?{...s,type:r,hide:-1,cam:q(t,[-1.9,1.15,e+1.5],[0,1.15,e],34,{roll:.12}),m:Rt(t,{z:e})}:{...s,type:r,cam:q(t,[-.7,1.7,e-2],[0,1.2,e+1.5],46,{roll:-.12}),m:Rt(t,{z:e})}});Ie(16,(n,t)=>{let e=Mt(n,Me,20),i=ge(n.u);return{set:"pastel",pal:qt(Ge,{win:.3}),cam:q(t,[-3.6,Pe(10,3.2,i),e-Pe(13,5.5,i)],[.4,Pe(3,1.6,i),e+Pe(18,6,i)],48),m:Rt(t,{z:e}),span:20}});Ie(18,(n,t)=>{let e=Mt(n,Me,40);return{set:"shops",pal:qt(Ge,{win:.4}),hide:-1,cam:q(t,[-6.2,.9,e+1.6],[.6,1.45,e+1.2],40),m:Rt(t,{z:e}),type:t.st>312?["r1","r2","r3"].map((i,s)=>Zn("l19"+i,"RUN",314+s*2,{x:-.95+s*.95,y:.62,D:11,size:.42,front:Mi(s,[nt,Et,re])})):[]}});var Xp=n=>()=>{let t=new oe;t.still();let e=26;return t.poly(Array.from({length:e},(i,s)=>{let r=s/e*-6.2832,a=1+.18*Math.sin(r*3)+.1*Math.sin(r*5+1);return[Math.cos(r)*1.7*a,.012,n+Math.sin(r)*.9*a]}),"#ffe9a8",0),t.mesh(!1)};Ie(20,(n,t)=>{let i=74-Me*(1.3*Yi-n.t),s=An((i-74+2.2)/4.4),r=s>0&&s<1,a=4*s*(1-s)*1.05,o=r?qe(Ul(En(t.b)*2),Gp(s),Math.min(1,5*s,5*(1-s))):Ul(En(t.b)*2);return{set:"pastel",pal:qt(Ge,{win:.3}),cars:!1,cam:q(t,[.28,.1,74],[.05,.1+Pe(1,3.3,ge(Ke(.4,.72,n.u))),71+3.4*ge(Ke(.48,.8,n.u))],58,{sh:.2}),m:{...Rt(t,{z:i}),P:o,y:a},extra:[{key:"puddle",make:Xp(74-2.9)}]}});Ie(21.5,(n,t)=>{let e=78.4+Me*n.t,i=An(n.t/.24);return{set:"pastel",pal:qt(Ge,{win:.3}),cars:!1,cam:q(t,[-1.1,.34,75.4],[.1,1.15,80.6],50,{roll:-.08}),m:{...Rt(t,{z:e}),P:qe(qh(),Ul(En(t.b)*2),ge(i)),y:.35*(1-i)*(1-i)},type:[0,1,2].map(s=>Zn("l21r"+s,"RUN",346+s*2,{x:.95,y:.6-s*.5,D:3.6,size:.42,front:Mi(s,[nt,Et,re])}))}});Ie(22,(n,t)=>{let e=Mt(n,Me,60);return{set:"pastel",pal:qt(Ge,{win:.3}),cars:!1,cam:q(t,[.4,1,e+17-2*n.u],[0,1.25,e],11,{sh:.3}),m:Rt(t,{z:e}),type:t.b>=23?[0,1,2].flatMap(i=>[Zn("l23a"+i,"FAST",368+i*4,{x:-.72,y:.62-i*.6,D:22,size:.56,front:Mi(i,[nt,Et,nt])}),Zn("l23b"+i,"ER",370+i*4,{x:1.05,y:.62-i*.6,D:22,size:.56,front:Mi(i,[nt,Et,nt])})]):[]}});Ie(23.5,(n,t)=>({set:"pastel",pal:Ge,...Xh(n,t,71,{sing:!1,f:{m:"flat",open:1.05},fov:13-n.u}),m:{...Rt({...t,b:23.5},{z:71}),face:{...le.will,open:1.05,m:"flat"}}}));Ie(24,(n,t)=>{let e=Mt(n,Me,50),i=[0,4,6,10,16,19,22].filter(s=>t.st>=384+s).length;return{set:"brick",pal:qt(Ge,{cut:e+8+(7-i)*12,win:.02}),cars:!1,cam:q(t,[.2,3.9,e-6.2],[0,.7,e+7],52),m:Rt(t,{z:e}),type:Da(n,bt(24),{z0:50,ahead:2.6,size:1.35,front:nt,step:1.75}),span:20}});var Yp=n=>()=>{let t=new oe;t.still();let e=[0,4,6,10,16,19].map(s=>Nr(n,416+s,Me,30)+.9),i=Nr(n,438,Me,30)+1.6;t.keep=1,t.box(3,1.38,24,3.08,1.6,i,"#ff3a30",14);for(let s of e)t.tube([[2.9,1.49,s],[3.02,1.49,s]],.36,"#fffbe6",14,24),t.tube([[2.86,1.49,s],[2.92,1.49,s]],.22,"#14110f",14,24),t.box(3,.13,s-.03,3.06,1.2,s+.03,"#14110f");return t.tube([[2.9,1.49,i+.3],[3.02,1.49,i+.3]],.62,"#ff3a30",14,28),t.tube([[2.86,1.49,i+.3],[2.92,1.49,i+.3]],.44,"#14110f",14,28),t.mesh()};Ie(26,(n,t)=>{let e=Mt(n,Me,30);return{set:"brick",pal:qt(Ge,{cut:58}),hide:-1,cars:!1,cam:q(t,[-6,1.45,e+1.3],[0,1.5,e+1.4],38),m:Rt(t,{z:e}),type:$i(n,bt(26),{z0:30,x:2.95,y:2,size:.72,lead:.2,depth:.1,front:re}),extra:[{key:"lmap",make:Yp(n)}]}});Ie(28,(n,t)=>{let e=Mt(n,Me,100);return{set:"pastel",pal:Ge,cars:!1,...Bl(n,t,e),type:ve(n,bt(28),{from:0,to:2,rows:2,size:.72,D:4.2,y:.12,front:nt,maxw:3.2})}});Ie(29,(n,t)=>{let e=Mt(n,Me,122);return{set:"pastel",pal:Ge,hide:1,cars:!1,cam:q(t,[1.5,1.4,e+.55],[0,1.36,e+.45],31,{sh:.6}),m:Rt(t,{z:e,e:"tired"}),type:ve(n,bt(28),{from:2,rows:[2,2],size:.5,D:5,x:-.72,y:.3,front:nt,maxw:1.7}),span:6}});Ie(30,(n,t)=>{let e=Mt(n,Me,50),i=ge(n.u);return{set:"brick",pal:li(qt(Ge,{cut:1e6}),Y0,ge(Ke(.35,.95,n.u))),cars:!1,cam:q(t,[.2,Pe(7,22,i),e+3.5],[.2,0,e+3.7],44,{up:[0,0,-1]}),m:Rt(t,{z:e}),type:Da(n,bt(30),{z0:50,ahead:1.6,size:1.6,front:nt,step:1.6,flip:1}),span:26}});var Yh=qt("memory");Ie(32,(n,t)=>{let i=t.t;return{set:"shops",pal:Yh,hide:-1,cars:!1,cam:q(t,[-3.9+.3*n.u,1.3,45],[0,1.28,45],33,{sh:.3}),m:Vt(qe(Na(i,{wind:1}),{...Na(i),nkX:.32},ge(Ke(.4,.7,n.u))),{z:45-.62,x:.5,face:{...le.worry,m:"flat",open:n.u>.55?.6:1,gy:.8}}),j:Vt({...Na(i+1,{wind:1}),arR:[.6,.15,.6,1.9,0]},{z:45+.62,x:.5,yaw:It,face:{m:"smile",open:1,by:.2,ba:-.4}}),signs:!1,focus:[0,1,45],type:ve(n,bt(32),{rows:1,size:.34,D:7,y:.72,front:re,sd:"#a8502a",maxw:3.2}),span:9}});Ie(34,(n,t)=>{let i=46.6+n.t*1.35;return{set:"shops",pal:Yh,cars:!1,signs:!1,cam:q(t,[1.25,1.28,45-2.1],[-.25,1.62,51],38,{sh:.4}),m:Vt(Na(t.t,{wind:1,set:{nkX:.12}}),{z:45,x:1.25,face:{}}),j:Vt(un.joPony(Hp(t.b*1,{}),t.b,.4),{z:i,x:-.6,face:{}}),focus:[0,1,47],type:ve(n,bt(34),{rows:[3,3],size:.33,D:7,x:.3,y:.55,front:re,sd:"#a8502a",maxw:2.4}),span:10}});Ie(36,(n,t)=>{let e=Mt(n,Me,60),i=li(Ge,Y0,0);return{set:"brick",pal:qt(Ge,{cut:1e6}),cars:!1,cam:q(t,[.12,1.42,e+1.75-.35*n.u],[0,1.4,e],32,{sh:.7}),m:Rt(t,{z:e,o:{twist:.6,bob:.02},f:{by:.1,ba:.1}}),type:ve(n,bt(36),{rows:[2,3,2],size:.62,D:4.6,y:0,front:nt,colors:[nt,re,Et],maxw:3.4,lead:1}),span:6}});Ie(38,(n,t)=>{let e=Mt(n,Me,20);return{set:"pastel",pal:qt(Y0,{win:.25}),hide:-1,cars:!1,cam:q(t,[-6.6,1.1,e+1.7],[0,1.5,e+1.6],36),m:Rt(t,{z:e}),type:$i(n,bt(38),{z0:20,size:1.3,lead:.5,colors:[nt,nt,nt,nt,Et,Et,Et,Et],y:.13})}});Ie(39.5,(n,t)=>({set:"bridge",pal:qt(Y0,{win:.1}),bridge:{open:1,bars:0},cam:q(t,[2.9,1.42,-14.6],[-2.6,1.3,-14.5],32,{sh:.2}),m:Vt(qe(qh(),Na(0),.35+.2*n.u),{z:-14.6-1,x:-1.2,face:{...le.shock,m:"flat"}}),span:8,fade:[.88,.05,.08,n.u<.12?.85:0]}));var{run:Z0,stand:ys,pant:Zp,crouch:Jh,leap:$h,land:Jp,walk:$p,rest:Pg,sit:Ig,kneel:Lg}=un,zl=[],Te=(n,t)=>zl.push([n,t]);var ji=qt("blue",{win:.12,C:"#ffcf96",B:"#4a6cc0",cov:.3,cl:"#7fa0e6",cd:"#26408c"}),On=12.5,ci=-10.1;Te(40,(n,t)=>({set:"bridge",pal:ji,bridge:{open:1.15,bars:0},birds:{x:0,y:7,z:-4,r:9},cam:q(t,[.35-.2*n.u,1.95,-16.6+.6*n.u],[0,4.1,-8.5],62,{sh:.4}),m:Vt(ys(t.t,{wind:.8,set:{nkX:-.3}}),{x:-1.75,z:-14,face:{}}),type:Hh("lf40",bt(40),[2,1,1,1],{colors:[re,nt,nt,Et],h:1.12,gap:.42,top:8.7}),focus:[-1,1,-15],span:18}));Te(42,(n,t)=>({set:"bridge",pal:qt(ji,{sea2:"#ffe0b0"}),bridge:{open:1.15,bars:0},birds:{x:10,y:3,z:0,r:12},cam:q(t,[-27+2*n.u,-2.3,1.2-1.6*n.u],[30,3.4,0],36,{sh:.5}),m:Vt(ys(t.t,{wind:1}),{x:0,z:-13.9,yaw:.9,face:{}}),type:ve(n,bt(42),{rows:[3,3],size:.46,D:9.5,y:-.02,lead:2.3,colors:[nt,re],sd:"#0c1438",mode:0,rise:3,maxw:3.2}),focus:[0,0,0],span:24}));Te(44,(n,t)=>{let e=ge(Ke(.74,.92,n.u));return{set:"bridge",pal:ji,bridge:{open:1.15,bars:0},birds:null,cam:q(t,[.5,.78,-13.75-.25*n.u],[0,.98+.2*e,-16],35,{sh:.5}),m:Vt(qe(Zp(t.b*2),ys(t.t,{wind:1,set:{nkX:-.05}}),e),{z:-16,face:Yn(t,e>.4?{...le.will}:{...le.tired})}),type:ve(n,bt(44),{rows:[3,3],size:.38,D:1.9,lead:3.55,y:0,colors:[nt,re],maxw:3.1}),span:7}});Te(46,(n,t)=>({set:"station",pal:li(oi.cold,oi.blue,.42),cam:q(t,[5.9,1,4.2-.5*n.u],[1.2,1.36,.45],29,{sh:.3}),j:Vt(ys(t.t,{wind:.8,set:{nkX:.1,nkY:.25*Math.sin(t.t*.8)}}),{x:1.55,z:1.2,yaw:It/2,face:{...le.worry,m:"flat"}}),focus:[1.5,1,1.5],type:ve(n,bt(46),{rows:[3,1,3],size:.3,D:7,x:.78,y:.2,front:re,lead:1.2,maxw:1.5}),span:10}));Te(48,(n,t)=>{let e=Pe(3.4,17.5,n.u*.9+.1*ge(n.u));return{set:"bridge",pal:ji,bridge:{open:1.15,bars:0},birds:{x:12,y:2.4,z:-8,r:6},cam:q(t,[e,1.15+.12*Math.sin(t.t*1.3),1.2],[Pe(e,On,.3),-.6,-9],52,{sh:.3,roll:.012*Math.sin(t.t*1.1)}),m:Vt(ys(t.t,{wind:1,set:{nkY:An((e-On)*.09,-.8,.8)}}),{x:On,y:.04,z:ci+.3,face:{...le.worry}}),type:[{key:"wall48",make:()=>Ce(Ll(bt(48)),{size:1,depth:.12,align:0,front:nt,side:"#0c1438",mode:1,rise:2}),p:[.6,-2.75,-8.6],r:[0,0,0],s:1.34}],focus:[On,0,ci],span:14}});var Zh=n=>.9-(n-800)/32*It*1.9;Te(50,(n,t)=>{let e=Zh(t.st),i=3.1;return{set:"bridge",pal:ji,bridge:{open:1.15,bars:0},birds:{x:On,y:1.6,z:ci,r:7},cam:q(t,[On+i*Math.sin(e),.95,ci+i*Math.cos(e)],[On,1.52,ci],52,{sh:.4}),m:Vt(ys(t.t,{wind:1.3,set:{nkX:-.18}}),{x:On,y:.04,z:ci,yaw:.6,face:Yn(t,{...le.will,by:.1})}),type:Nn(bt(50)).map((s,r)=>{let a=Zh(s.on+2.6);return{key:"or"+r,make:()=>Ce(s.ch,{size:.86,depth:.16,front:Mi(r,[nt,re,Et]),side:"#0c1438",mode:1,rise:2}),p:[On-4.4*Math.sin(a),r%2?2.5:2.72,ci-4.4*Math.cos(a)],r:[0,a,0]}}),span:8}});var Kp=n=>{let t=n.beat/2%1;return Math.exp(-t*9)+.7*Math.exp(-((t-.25+1)%1)*9)};Te(52,(n,t)=>{let e=n.b>=1,i=Kp(t);return{set:"bridge",pal:li(ji,oi.dawn,.18*n.u),bridge:{open:1.15,bars:0},birds:null,cam:e?q(t,[On-.12,1.45,ci+1.32-.25*n.u],[On,1.46,ci],22,{sh:.3}):q(t,[On+.8,1.05,ci+1.55],[On+.02,1.27,ci],36,{sh:.3}),m:Vt(ys(t.t,{wind:.7,set:{nkX:e?-.03:.16,chX:.02-.03*i}}),{x:On,y:.04,z:ci,yaw:e?0:.15,face:Yn(t,e?{...le.will,open:An((n.b-1.12)*9)*1.05}:{open:0,by:.2})}),type:ve(n,bt(52),{from:e?4:0,to:e?7:4,rows:e?[3]:[2,2],size:.5,D:4,y:e?-.62:.02,lead:2.4,colors:[nt,Et],maxw:3}).map(s=>({...s,hud:s.hud.map((r,a)=>a===5?r*(1+.09*i):r)})),span:6}});Te(54,(n,t)=>{let e=-16.4-1.45*n.t;return{set:"bridge",pal:li(ji,oi.dawn,.18),bridge:{open:Pe(1.15,.72,ge(n.u)),bars:0},birds:{x:0,y:6,z:-6,r:9},cam:q(t,[.5,.62,-24.4],[0,2.3,-12],42,{sh:.4}),m:Vt($p(t.b*2,{}),{z:e,yaw:It,face:Yn(t,le.will)}),type:ve(n,bt(54),{rows:[1,1,2],size:.5,D:8,y:.02,lead:1.16,colors:[nt,Et,re],maxw:3.3}),span:14}});Te(55.5,(n,t)=>({set:"bridge",pal:li(ji,oi.dawn,.18),birds:null,bridge:{open:.72},cam:q(t,[-1.5,.2,-39.2],[.1,.32,-39.6],34,{sh:.4}),m:Vt({...qe(ys(0),Jh(),ge(n.u*1.6)),lace:[.3*Math.sin(t.t*5),.4*Math.sin(t.t*4),.2]},{z:-39.6,face:{}}),span:5}));var dn=.72,Or=n=>-13.4-(60.5-n)*Me*Yi,Js=li(ji,oi.dawn,.3),Kh=n=>[n*Math.sin(dn),-9+n*Math.cos(dn)];Te(56,(n,t)=>{let e=An((n.b-.5)/.16),i=n.b<.6?-39.6:Or(t.b);return{set:"bridge",pal:Js,birds:null,bridge:{open:dn},cam:q(t,[1.35,.42,-36.3+.8*e*n.u],[0,.7+.35*e,i+.3],32,{sh:.6}),m:Vt(qe(Jh(),Z0(En(t.b)*2,{lean:.42}),ge(e)),{z:i,face:Yn(t,le.will)}),type:ve(n,bt(56,0),{rows:1,size:.42,D:6.4,y:.62,front:nt,maxw:3.1}),span:7}});Te(57,(n,t)=>{let e=Or(t.b);return{set:"bridge",pal:Js,birds:null,bridge:{open:dn},cam:q(t,[-5.6,.95,e+1.5],[0,1.25,e+1.4],38,{sh:1}),m:Rt(t,{z:e}),type:$i({...n,s0:57},bt(56,1),{z0:Or(57),x:3,size:1.15,lead:.5,colors:[nt,nt,Et,Et],y:.14,rise:2}),span:14}});Te(58,(n,t)=>{let e=Or(t.b);return{set:"bridge",pal:Js,birds:null,bridge:{open:dn},cam:q(t,[.25,.8,e+7.6-1.2*n.u],[0,1.22,e],17,{sh:.5}),m:Rt(t,{z:e,o:{lean:.32}}),type:ve({...n,s0:58},bt(57),{rows:[2,2],size:.55,D:11,y:.02,lead:2.05,colors:[nt,Et],maxw:3.1}),span:7}});Te(59,(n,t)=>{let e=Or(t.b);return{set:"bridge",pal:Js,birds:{x:0,y:7,z:-2,r:9},bridge:{open:dn},cam:q(t,[.55,.75,e-2.7],[0,2.1,e+9],56,{sh:1.4}),m:Rt(t,{z:e,o:{lean:.32}}),type:ve({...n,s0:59},bt(58),{rows:1,size:.44,D:5,y:.66,front:Et,maxw:3.2}),focus:[0,1,e+3],span:18,lines:[.55+.3*n.u,0,.1,0],lineC:"#fff3c8"}});Te(60,(n,t)=>{let e=Or(t.b),i=An((e+15.6)/4.4),s=4*i*(1-i)*1,r=i>0&&i<1;return{set:"bridge",pal:Js,birds:null,bridge:{open:dn},cam:q(t,[1.25,.22,-9.9],[0,1.45,-14.2+1.6*n.u],50,{sh:1}),m:{...Rt(t,{z:e}),P:r?qe(Z0(En(t.b)*2),$h(i),Math.min(1,5*i,5*(1-i))):Z0(En(t.b)*2),y:s},type:Ee(t,$n({D:9,size:.62,y:.52}),{hold:1}),focus:[0,1,-13.4],span:10}});Te(61,(n,t)=>{let e=.4+6.2*n.u,[i,s]=Kh(e);return{set:"bridge",pal:Js,birds:{x:0,y:8,z:0,r:8},bridge:{open:dn},cam:q(t,[-2.4,i+3.6,s+2.9],[.15,i+.95,s+.2],46,{sh:1.4,roll:.1}),m:{...Rt(t,{z:s,y:i,o:{lean:.6}}),pitch:-dn},type:Ee(t,$n({D:11,size:.62,y:.52}),{hold:1}),focus:[0,i+.8,s],span:8}});Te(62,(n,t)=>{let e=Math.floor(n.b*4),i=6.6+1.7*n.u,[s,r]=Kh(i),a={set:"bridge",pal:Js,birds:null,bridge:{open:dn},focus:[0,s+.6,r],span:6},o={...Rt(t,{z:r,y:s,o:{lean:.6}}),pitch:-dn},c=[0,Math.cos(dn),-Math.sin(dn)],l=(d,p,_)=>[d,s+p*Math.cos(dn)+_*Math.sin(dn),r-p*Math.sin(dn)+_*Math.cos(dn)],h=Math.floor(t.st)-992,f=[Zn("wy"+h,"WAY",992+Math.max(0,h),{D:7,size:.95+.05*Math.max(0,h-7),front:h%2?Et:nt,rise:.8})];if(e===0)return{...a,m:o,cam:{...q(t,l(-1.6,.3,.3),l(0,.36,.05),38),up:c}};if(e===1)return{...a,m:o,type:f,cam:{...q(t,l(1.7,1.2,2.2),l(0,.98,.35),40),up:c}};let u=h-8;return{...a,m:{...o,face:{...le.will,open:1.08,m:"grit"}},type:f,cam:{...q(t,l(.15,1.28,2.6),l(0,1.36-.012*u,.42),30-2.4*u),up:c}}});var jp=qt("blue",{A:nt,B:nt,C:nt,lit:"#17131a",shd:"#17131a",fog:"#17131a",fa:0,ink:nt,stars:0,rimA:0,win:0,sun:[18,2.2,.8],sunR:.2,sunC:"#fffbe6",sea0:"#17131a",sea1:"#17131a",sea2:"#17131a",far0:1e5,far1:2e5});Te(63,(n,t)=>{let e=An(n.u*.94+.03),i=Pe(-2.7,2.9,e),s=5.75+4*e*(1-e)*1.7;return{set:"bridge",pal:jp,birds:{x:6,y:5,z:0,r:7},bridge:{open:dn},cam:q({...t,kick:0},[-18.5,4.6,-1.5+1.8*n.u],[0,6.5,0],31-8*n.u,{sh:0}),m:Vt($h(e),{z:i,y:s,flat:1,hull:0,face:{m:"flat"}}),type:Ee(t,$n({D:40,size:.74,y:-.3,cs:[Et]}),{hold:9,from:1010}),focus:[0,6,0],span:12}});var $s=qt("rave"),Fa=qt("rave",{A:"#1fb5a8",B:"#7fe0c0",C:"#fff6a0",r1:"#ffdc00",r2:"#1fb5a8",shd:"#4a5fc0",fog:"#ffe98a",sea0:"#0e6f8a",sea1:"#1fb5a8"}),Qi=7,Si=(n,t)=>({...t,spin:n.t*.35}),jh=(n,t,e=10,i=0)=>bi(n,e,s=>{let r=n.beat/2+s%2*.5,a=r%1,o=Jn(r,1),c=.42+.16*(s*7%3);return{x:(s%2?1:-1)*(1.7+.55*(s*5%4)),z:t+(Math.floor(s/2)-e/5)*2.3+.8*(s%2),y:c+o*(1.5+.25*(s%3)),r:c,ry:i,rz:.25*Math.sin(r*It+s),sq:.28*Math.max(0,1-Math.min(a,1-a)*9)}});Te(64,(n,t)=>{let e=An(n.t/.5),i=14.6+1.2*ge(e);return{set:"bridge",pal:Si(t,$s),birds:{x:0,y:5,z:6,r:9},bridge:{open:.22,bars:1.2},cam:q(t,[.7,.26,17.6+.7*n.u],[0,1,i],46,{sh:3,roll:.07}),m:Vt(qe(Jp(),Z0(En(t.b)*2),ge((e-.55)/.45)),{z:i,y:.5*Math.max(0,1-n.t/.07),face:{...le.will,m:"grin"}}),inv:n.b<.09?[nt,Fr]:null,lines:[1-.45*n.u,0,-.1,0],lineC:"#fffbe6",span:9}});Te(64.5,(n,t)=>{let e=Mt(n,Qi,6);return{set:"shops",pal:Si(t,$s),cars:!1,hop:Yt(t,1),cam:q(t,[.5,.42,e+4.6-.8*n.u],[0,1.35,e],48,{sh:1.6,roll:.05*Math.sin(t.beat*It)}),m:Rt(t,{z:e,f:{m:"grin",blush:.6}}),balls:jh(t,e-1.2,10),type:Ee(t,Ki({D:4.9,size:.72,y:.55}))}});Te(66,(n,t)=>{let e=Mt(n,Qi,6),i=7.62+.42*t.kick;return{set:"pastel",pal:Si(t,$s),cars:!1,hop:[t.kick*.35,t.kick*.35,0,0],cam:q(t,[6.1,8.15+.3*n.u,e+4.4],[8.2,8.6,e-1],50,{sh:1}),m:Rt(t,{x:8,y:i,z:e,f:{m:"grin",blush:.6}}),balls:bi(t,5,s=>{let r=t.beat/2+s%2*.5,a=r%1;return{x:8+(s%2?.5:-.5),z:e-1.6-s*1.9,y:8.05+Jn(r,1.5),r:.42,ry:0,sq:.28*Math.max(0,1-Math.min(a,1-a)*9)}}),type:Ee(t,Ki({D:4.6,size:.72,y:.55})),span:14}});Te(68,(n,t)=>{let e=Mt(n,Qi,20);return{set:"shops",pal:Si(t,$s),hop:Yt(t,1.5),cam:q(t,[-2+4*n.u,21-3*n.u,e-15],[0,1.5,e+9],48,{sh:1.2,roll:.1-.2*n.u}),m:Rt(t,{z:e}),balls:bi(t,12,i=>{let s=t.beat/2+i%2*.5,r=.9;return{x:(i%2?1:-1)*2.2,z:e+5+Math.floor(i/2)*4.4,y:r+Jn(s,3.4),r,ry:It,rx:-.5,sq:0}}),type:Ee(t,Ki({D:9,size:.72,y:-.1})),focus:[0,0,e+6],span:24}});Te(70,(n,t)=>{let e=Mt(n,Qi,6);return{set:"pastel",pal:Si(t,$s),cars:!1,hop:Yt(t,1.2,.8*Math.sin(t.beat*It*.5)),cam:q(t,[-.5,.55,e-2.9],[0,1.4,e+5],58,{sh:1.6,roll:-.08}),m:Rt(t,{z:e}),balls:jh(t,e+5.5,12,It),span:16}});var Qp=(n,t,e={})=>({cam:q(n,[.14,1.44,t+1],[0,1.43,t],e.fov||19,{sh:.6,roll:e.roll||0})}),Qh=(n,t,e={})=>({hide:-1,cam:q(n,[-1.7,.26,t+.4],[.1,.36,t+.05],38,{sh:1,roll:e.roll||0})}),t5=(n,t,e,i,s)=>Te(n,(r,a)=>{let o=Mt(r,Qi,30),c=Math.min(3,Math.floor(r.b*4)),l={set:e,pal:Si(a,i),cars:!1,hop:Yt(a,1.2),m:Rt(a,{z:o,f:{m:"grin",blush:.6}})};return c===0?{...l,...Qh(a,o),span:6}:c===1?{...l,...Qp(a,o),span:6}:c===2?{...l,balls:[{x:-.6,y:1.2+.2*a.kick,z:o+1.5,r:.62,rz:.2},{x:.9,y:.7,z:o+.4,r:.6,rz:-.2}],cam:q(a,[.1,.9,o+4],[0,1.1,o],40,{sh:1.5,roll:-.15})}:{...l,...s(r,a,o)}});t5(71,"a","shops",$s,(n,t,e)=>({cam:q(t,[.9,.2,e+2.4],[0,1.2,e],52,{sh:1.5,roll:.2}),lines:[.8,0,0,0],lineC:"#fffbe6"}));Te(72,(n,t)=>{let e=Mt(n,9,0);return{set:"shops",pal:Si(t,Fa),cars:!1,hide:-1,hop:Yt(t,1.3),cam:q(t,[-5.8,.85,e+1.5-.6*n.u],[0,1.5,e+1.2],44,{sh:1.4,roll:.04}),m:Rt(t,{z:e,o:{lean:.36},f:{m:"grin",blush:.6}}),lines:[.3,.05,0,1],lineC:"#fffbe6",balls:bi(t,6,i=>{let s=t.beat/2+i%2*.5,r=s%1;return{x:2.9,z:e-5+i*2.6,y:.7+Jn(s,1.9),r:.62,ry:-It/2,rz:.3*Math.sin(s*3),sq:.28*Math.max(0,1-Math.min(r,1-r)*9)}}),type:Ee(t,Ki({D:9.5,size:.72,y:.45,cs:[Et]}))}});Te(74,(n,t)=>{let e=Mt(n,Qi,0),i=-2*It*ge(n.u);return{set:"pastel",pal:Si(t,Fa),cars:!1,hop:Yt(t,1.2),cam:q(t,[0,1.75,e-3.6],[0,1.75,e+6],62,{sh:1,roll:i}),m:Rt(t,{z:e}),lines:[.6,0,0,0],lineC:"#fffbe6",type:Ee(t,Ki({D:4.1,size:.72,y:.5,cs:[Et]})),span:18}});Te(76,(n,t)=>{let e=Mt(n,Qi,0),i=t.beat/2,s=i%1;return{set:"shops",pal:Si(t,qt(Fa,{fa:.25})),cars:!1,hop:Yt(t,1.4),cam:q(t,[.3,.6,e-4.2],[0,5.2,e+20],50,{sh:1.2}),m:Rt(t,{z:e}),balls:[{x:0,y:15.5+Jn(i,6),z:e+60,r:15,ry:It,rz:.12*Math.sin(i*It),sq:.14*Math.max(0,1-Math.min(s,1-s)*9)}],type:Ee(t,$n({D:4.9,size:.6,y:-.42,cs:[Et]})),focus:[0,1,e+5],span:20}});Te(78,(n,t)=>{let e=Mt(n,Qi,24);return{set:"shops",pal:Si(t,Fa),hop:[t.kick*2.6,t.kick*2.6,.5*Math.sin(t.beat*It*.5),0],cam:q(t,[-.7,.5,e+5.4],[.5,1.4,e-2],50,{sh:1.6,roll:-.06}),m:Rt(t,{z:e,f:{m:"grin",blush:.6}}),type:Ee(t,Ki({D:5.2,size:.72,y:.6,cs:[Et]})),span:16}});Te(79,(n,t)=>{let e=Mt(n,Qi,30),i=[1272,1274,1276,1277,1278].filter(a=>t.st>=a).length,s={set:"shops",pal:Si(t,i%2?$s:Fa),cars:!1,hop:Yt(t,1.2),m:Rt(t,{z:e,f:{m:"grin",blush:.6}})};if(n.b<.25)return{...s,...Qh(t,e),span:6};if(n.b<.5)return{...s,cam:q(t,[-.4,.5,e-2.2],[0,1.4,e+5],58,{sh:1.5,roll:.1})};let r=[1272,1274,1276,1277,1278][i-1];return{...s,cam:q(t,[[.6,-.8,.2,-.3,0][i-1],1.1,e+[3.4,3,2.2,1.8,1.4][i-1]],[0,1.28,e],42,{sh:1.5,roll:[.12,-.12,.08,-.08,0][i-1]}),type:[Zn("rn"+r,"RUN",r,{D:4.4,size:1.05,front:i%2?nt:Et,rise:1})],span:8}});var{run:e5,stand:Kn,pant:n5,crouch:Jg,leap:tu,land:$g,walk:Kg,rest:eu,sit:kl,kneel:jg}=un,Gl=[],pe=(n,t)=>Gl.push([n,t]),Ms=qt("dawn",{sun:[.22,.13,1],sunR:.1}),i5=qt("dawn",{sun:[1,.12,.1],sunR:.1,key:[-.55,.8,-.3]}),s5=[0,It,0],wi=9,r5={m:"grin",blush:.6};pe(80,(n,t)=>{let e=Mt(n,wi,0);return{set:"pastel",pal:i5,cars:!1,hide:-1,hop:Yt(t,.8),cam:q(t,[-5.8,.75,e+2],[0,1.6,e+1.6],46,{sh:1.2}),m:Rt(t,{z:e,o:{lean:.34},e:"joy"}),type:$i(n,bt(80),{v:wi,size:1.32,x:2.9,lead:.2,gap:.7,colors:[nt,nt,Et,Et,nt]})}});pe(82,(n,t)=>{let e=Mt(n,wi,0);return{set:"shops",pal:Ms,cars:!1,hop:Yt(t,.8),cam:q(t,[.35,.8,e-3.4],[0,2.25,e+8],56,{sh:1.2}),m:Rt(t,{z:e,e:"joy"}),type:[...Ur("g82a",bt(82),0,3,16.5,[nt,Et]),...Ur("g82b",bt(82),3,6,30,[nt,Et])],span:20}});pe(84,(n,t)=>{let e=Mt(n,wi,0),i=.16*Math.sin(n.u*It*2);return{set:"pastel",pal:Ms,cars:!1,hop:Yt(t,.8,.5*Math.sin(t.beat*It*.5)),cam:q(t,[-.9+1.8*n.u,.7,e+3.6],[0,1.22,e],44,{sh:1.2,roll:i}),m:{...Rt(t,{z:e,e:"will"}),roll:-i*.6},type:ve(n,bt(84),{rows:[3,3],size:.46,D:5.2,y:.02,lead:2.4,colors:[nt,Et],maxw:3.2}),span:9}});pe(86,(n,t)=>{let e=Mt(n,wi,0);return{set:"shops",pal:Ms,cars:!1,hop:Yt(t,.6),cam:q(t,[1.3-.5*n.u,1.05,e+3.5],[-.35,1.28,e],40,{sh:.8}),m:Rt(t,{x:.32,z:e,e:"joy",o:{look:-.12}}),j:{...Ji(t,{x:-.72,z:e-.1,sing:!1}),tint:"#fff3c4",y:.03*Math.sin(t.t*6)},type:ve(n,bt(86),{rows:[3,1,3],size:.4,D:4.6,y:.06,lead:1.5,colors:[nt,Et,nt],maxw:3.2}),span:9}});pe(88,(n,t)=>{let e=Mt(n,wi,0);return{set:"pastel",pal:Ms,cars:!1,hop:Yt(t,.8),cam:q(t,[.1,1.2,e+2.15-.3*n.u],[0,1.36,e],38,{sh:.9,roll:.05*Math.sin(t.beat*It*.5)}),m:Rt(t,{z:e,e:"will",o:{twist:.75},f:{blush:.6}}),type:Rn(n,bt(88),{S:t,D:6,y:.05}),span:7}});pe(90,(n,t)=>{let e=Mt(n,wi,0),i=1.25*Math.pow(n.u,1.7);return{set:"pastel",pal:Ms,cars:!1,hop:Yt(t,.8,0,i),cam:q(t,[.2,3.2,e-5.6],[0,1.6,e+7],56,{sh:1.2}),m:Rt(t,{z:e,e:"joy"}),type:Da(n,bt(90),{v:wi,ahead:3.4,size:1.6,colors:1,front:nt,step:2,maxw:6}),span:22}});pe(92,(n,t)=>{let e=Mt(n,wi,0),i=ge(n.u);return{set:"pastel",pal:Ms,cars:!1,hide:2,cam:q(t,[1.4,Pe(.9,6.4,i),e-Pe(4.2,7.5,i)],[0,Pe(1.7,6.6,i),e+9],54,{sh:.8}),m:Rt(t,{z:e,e:"joy"}),birds:null,type:Nn(bt(92)).map((s,r)=>({key:"cl"+r,make:()=>Ce(s.ch,{size:1.75,depth:.5,front:Mi(r,[nt,re,Et]),side:"#2a1238",mode:1,rise:2}),p:[[3.2,.2,-3.2,.4,3,.4,-2.6][r],[.5,2.1,3.7,5.3,6.9,8.5,10.1][r]+.12*Math.sin(t.t*3+r),e+9+r*.35],r:s5})),span:20}});pe(94,(n,t)=>{let e=Mt(n,wi,0);return{set:"shops",pal:Ms,cars:!1,hop:Yt(t,1),cam:q(t,[.55,.3,e+3.1],[0,1.25,e],50,{sh:1.6,roll:-.07}),m:Rt(t,{z:e,e:"will",o:{lean:.36}}),type:Rn(n,bt(94),{S:t,D:4.6,y:.4}),lines:[.7,0,0,0],lineC:"#fffbe6",span:9}});pe(95,(n,t)=>{let e=Mt(n,wi,20),i=Math.min(3,Math.floor(n.b*4)),s={set:"shops",pal:Ms,cars:!1,hop:Yt(t,1),m:Rt(t,{z:e,e:"will"}),span:7,type:Rn({s0:94},bt(94),{S:t,D:5,y:i===0?.45:.3})};return i===0?{...s,hide:-1,cam:q(t,[-1.7,.26,e+.4],[.1,.36,e+.05],38,{sh:1})}:i===1?{...s,cam:q(t,[.14,1.44,e+1],[0,1.43,e],20,{sh:.6})}:i===2?{...s,cam:q(t,[-.6,.5,e-2.3],[0,1.5,e+5],58,{sh:1.4,roll:.12})}:{...s,cam:q(t,[-.8,1.9,e+2.2],[0,1.1,e],46,{sh:1.4,roll:.14})}});var Hl=qt("rave",{A:nt,B:nt,C:nt,r1:nt,r2:"#ffc21a",shd:"#5a1c50",fog:nt,f0:20,f1:90}),su=qt("rave",{A:"#1fb5a8",B:"#1fb5a8",C:"#1fb5a8",r1:"#1fb5a8",r2:"#199a90",shd:"#16406a",fog:"#1fb5a8",f0:20,f1:90}),Ua=(n,t,e=.3)=>({...t,spin:n.t*e}),J0=(n,t)=>({...Ji(n,{sing:!1,e:"will",...t})});pe(96,(n,t)=>{let e=Mt(n,Br,0),i=Mt(n,Br,50);return{set:"shops",pal:Ua(t,Hl),hide:-1,cars:!1,hop:Yt(t,1),cam:q(t,[-1.9,.62,e+.35],[.1,.72,e+.05],42,{sh:1}),m:Rt(t,{z:e,sing:!1}),span:6,type:Ee(t,(s,r,a)=>r==="FAST"?{D:5,size:.62,x:.62,y:-.55,front:Et}:null),split:{m:[2,0,.16,0],b:{set:"pastel",pal:Ua(t,su,-.3),hide:1,cars:!1,hop:Yt(t,1),cam:q(t,[1.9,.35,i+.35],[-.1,-.22,i+.05],42,{sh:1}),j:J0(t,{z:i}),span:6,type:Ee(t,(s,r)=>r==="ER"?{D:5,size:.62,x:-.9,y:.6,front:nt}:null)}}}});var Br=7;pe(98,(n,t)=>{let e=Mt(n,Br,0);return{set:"void",pal:Ua(t,qt(Hl,{r2:Et})),cam:q(t,[0,1.3,e+7.5],[0,1.9,e],44,{sh:1.2,roll:.08*Math.sin(t.beat*It*.5)}),m:{...Rt(t,{z:e+1.6,sing:!1,f:r5}),y:-.45},balls:bi(t,21,i=>{let s=i%7-3,r=Math.floor(i/7),a=t.beat/2+(s+r+20)%2*.5,o=a%1;return{x:s*1.75+r%2*.6,y:-.6+r*1.9+Jn(a,.9),z:e-1.5-r*1.4,r:.72,rz:.3*Math.sin(a*It+s),sq:.25*Math.max(0,1-Math.min(o,1-o)*9)}}),type:Ee(t,$n({D:6.4,size:.8,y:.3,cs:[Et,re]})),span:12}});pe(100,(n,t)=>{let e=Mt(n,Br,0),i=Mt(n,Br,50),s=Math.floor(n.b*2)%2?1:-1;return{set:"shops",pal:Ua(t,Hl),cars:!1,hop:Yt(t,1),cam:q(t,[.12*s,1.52,e+1],[0,1.535,e],27,{sh:.5}),m:Rt(t,{z:e,sing:!1,f:{gx:.5*s}}),span:6,type:Ee(t,(r,a)=>a==="FAST"?{D:.8,size:.5,x:0,y:-.78,front:Et}:null),split:{m:[2,0,-.1,0],b:{set:"pastel",pal:Ua(t,su,-.3),cars:!1,hop:Yt(t,1),cam:q(t,[-.12*s,1.36,i+1],[0,1.4,i],27,{sh:.5}),j:J0(t,{z:i,f:{gx:-.5*s,m:"flat"}}),span:6,type:Ee(t,(r,a)=>a==="ER"?{D:.8,size:.5,x:0,y:.8,front:nt}:null)}}}});var Vl=n=>qt("rave",{A:n,B:n,C:n,ray:0,fog:n,lit:"#17131a",shd:"#17131a",ink:n,rimA:0});pe(102,(n,t)=>{let i=Pe(1.5,.35,n.u);return{set:"void",pal:Vl(nt),cam:q(t,[-6,.95,0],[0,.9,0],28,{sh:.6}),m:{...Rt(t,{z:-i,sing:!1}),flat:.8,hull:0},span:6,split:{m:[1,0,.18,0],b:{set:"void",pal:Vl(Et),cam:q(t,[-6,.95,0],[0,.9,0],28,{sh:.6}),j:{...J0(t,{z:i,yaw:It}),flat:.8,hull:0},span:6}}}});pe(103,(n,t)=>{let e=[0,2,4,6,8].filter(o=>n.b*16>=o).length-1,i=1648+[0,2,4,6,8][e],s=Mt(n,Br,0),r=e%2,a=o=>({P:un.run(En(t.b)*2)});return{set:"void",pal:Vl(r?Et:nt),cam:q(t,[[-6,0,-4,0,-3.4][e],[.95,.5,.6,.9,1][e],[0,4.2,3,-3.6,3.4][e]],[0,.95,0],30,{sh:.6,roll:[0,.14,-.14,.1,0][e]}),[r?"j":"m"]:{...r?J0(t,{}):Rt(t,{sing:!1}),flat:.8,hull:0},type:[Zn("sw"+e,"RUN",i,{D:9,size:1.2,front:r?nt:Et,sd:"#17131a",rise:1})],fade:[.04,.03,.05,n.b>.875?1:0],span:6}});var bs=qt("cold"),a5=1.55;pe(104,(n,t)=>{let e=ge(Ke(0,.62,n.u)),i=Pe(-14.5,-2.6,e),s=Math.max(0,1-n.u/.6);return{set:"station",pal:bs,cam:q(t,[1.75,1.55+.1*n.u,-13.2],[-.9,1.95,3],46,{sh:.4}),m:Vt(qe(Kn(t.t,{wind:.6}),e5(t.b*2,{}),ge(s*2.2)),{x:.55,z:i,face:{}}),focus:[0,1,-3],span:16}});var nu=(n,t,e,i,s)=>{let r=()=>Ce(t.flatMap((a,o)=>[...o?[{c:" ",on:a.on}]:[],...a.ch]),{size:1,depth:.25,front:s,side:"#1a2030",mode:0,rise:3});return{key:n,make:r,p:[e,-1.12,0],r:[0,It/2,0],s:Math.min(1.5,i/fn(n,r))}};pe(106,(n,t)=>{let e=Nn(bt(106));return{set:"station",fence:!1,pal:bs,cam:q(t,[13,1.5+.2*n.u,.6-.8*n.u],[0,.35,.2-.6*n.u],38,{sh:.3}),m:Vt(Kn(t.t,{wind:.6,set:{nkX:.12,nkY:.4*Math.sin(t.t*.7)}}),{x:a5,z:0,yaw:It/2,face:{...le.worry,m:"flat"}}),type:[nu("tk1",e.slice(0,3),4.45,9.5,nt),nu("tk2",e.slice(3),6.75,5.9,re)],focus:[2,0,0],span:14}});var o5=[[-1.7,3.2,2.6],[.9,6.4,3.6],[-3.4,7.6,1.2],[-.9,10.5,2.9],[1.3,13.6,3.3],[-2.6,14.8,2.2],[.1,18.5,3]],l5=[0,4,6,10,16,20,24];pe(108,(n,t)=>({set:"station",pal:bs,cam:q(t,[.35,1.5,-6.6+.9*n.u],[-.6,1.62,6],40,{sh:.3}),m:Vt(Kn(t.t,{wind:.5,set:{nkY:.25*Math.sin(t.t*1.3)}}),{x:.35,z:-3.6,face:{}}),ghosts:o5.filter((e,i)=>t.st>=1728+l5[i]).map(([e,i,s],r)=>({...Vt(Kn(t.t+r,{wind:.8}),{x:e,z:i,yaw:s,y:.02}),tint:"#f4fbff",hull:.8})),type:ve(n,bt(108),{rows:[3,1],size:.34,D:2.4,y:.5,lead:1.1,colors:[nt,re],maxw:3}),focus:[-.5,1,4],span:18}));pe(110,(n,t)=>({set:"station",pal:bs,cam:q(t,[4.6-.5*n.u,.62,1.5],[-2.7,1.12,.35],25,{sh:.3}),m:Vt(kl(t.t),{x:-2.92,y:-.02,z:.1,yaw:It/2,face:{open:.55,gy:.8,by:.2,ba:-.7,m:"frown"}}),focus:[-2,1,0],span:12}));pe(111,(n,t)=>{let e=t.b>=111.9;return{set:"station",pal:bs,cam:q(t,[-1.75,.72,1.05],[-2.62,1.02,.1],30-2*n.u,{sh:.3}),m:Vt(qe(kl(t.t),{...kl(t.t),nkX:-.25,nkY:.7,chX:.1},ge(Ke(111.86,111.98,t.b))),{x:-2.92,y:-.02,z:.1,yaw:It/2,face:e?{...le.shock,m:"flat"}:{open:.4,gy:.9,by:.2,ba:-.8,m:"frown",tear:.35}}),focus:[-2.8,.8,0],span:6}});var ru=n=>4.8-An((n+45.2)/7.2)*4.8;pe(112,(n,t)=>({set:"station",pal:bs,cam:q(t,[-2.85,1.7,-34.6-.6*n.u],[-3.3,2.75,-42],46,{sh:.3}),type:Nn(bt(112)).map((e,i)=>{let s="st"+i,r=-44.7+i*1.18,a=()=>Ce(e.ch,{size:1,depth:.2,front:i%2?re:nt,side:"#1a2030",mode:3,rise:1.5,drop:2.6}),o=Math.min(.8,2.35/fn(s,a));return{key:s,make:a,p:[-3.3,ru(r)+.02,r],s:[o,[.95,.95,.85,.8,.7,.62][i],1]}}),focus:[-3.3,2.4,-41.5],span:12}));var c5=Math.atan(4.8/7.2);pe(114,(n,t)=>{let e=-44.6+6.2*n.u,i=ru(e);return{set:"station",pal:bs,cam:q(t,[-2.7,Math.max(.3,i-.35),e+2.5],[-3.3,i+.42,e],40,{sh:.8}),j:{...Ji(t,{x:-3.3,z:e,y:i+.03,sing:!1,o:{lean:.02,lift:.8}}),pitch:c5},type:ve(n,bt(114),{from:0,to:2,rows:1,size:.4,D:1.9,y:-.72,front:nt,maxw:3}),focus:[-3.3,i+.5,e],span:7}});pe(115,(n,t)=>({set:"station",pal:bs,cam:q(t,[-.85,1.46,-1.7+.35*n.u],[-1,1.44,0],26,{sh:.3}),m:Vt(Kn(t.t,{wind:.7}),{x:-1,z:0,yaw:It,face:{...le.shock,m:"o",mo:.35}}),type:ve(n,bt(114),{from:2,rows:1,size:.44,D:1.35,y:-.7,front:nt,maxw:3}),focus:[-1,1,0],span:6}));var $0=n=>li(oi.cold,oi.gold,ge(Ke(120.8,122.4,n.b))*.95+.05*Ke(116,121,n.b));pe(116,(n,t)=>{let e=Pe(-20,-2.3,n.u);return{set:"station",pal:$0(t),cam:q(t,[-.35,1.62,2.15],[-1.35,1.15,-8],36,{sh:.6}),m:Vt(Kn(t.t,{wind:.7}),{x:-1,z:.25,yaw:It,face:{}}),j:Ji(t,{x:-1.55,z:e,sing:!1,e:"worry"}),focus:[-1.2,1,Pe(-9,-1.5,n.u)],span:12}});pe(118,(n,t)=>{let e=ge(Ke(.55,.8,n.u));return{set:"station",pal:$0(t),cam:q(t,[-.85,.98,.15],[-1.2,1.02+.22*e,-1.9],34,{sh:.4}),j:Vt(un.joPony?qe(n5(t.b*2.5),Kn(t.t,{wind:.4}),e):0,{x:-1.2,z:-1.9,face:e>.4?{...le.joy,m:"smile",sweat:.2}:{...le.tired,m:"pant",mo:.6+.4*Math.sin(t.b*16)}}),type:ve(n,bt(118),{rows:1,size:.4,D:1.55,y:-.7,front:nt,maxw:3.1}),focus:[-1.2,1,-1.9],span:7}});pe(120,(n,t)=>{let e=n.b>=1;return{set:"station",pal:$0(t),cam:e?q(t,[-1+.05,1.45,-1.18],[-1,1.445,.25],27,{sh:.3}):q(t,[-.62,1.4,-1.75],[-1,1.36,.25],30,{sh:.3}),m:Vt(Kn(t.t,{wind:.7}),{x:-1,z:.25,yaw:It,face:e?{open:1,smile:1,m:"smile",by:.5,blush:1,tear:.35+.5*n.u}:Yn(t,{...le.worry,m:t.open>.05?void 0:"wave",tear:.2+.5*n.u,blush:.5})}),type:e?ve(n,bt(120),{from:3,rows:1,size:.6,D:5,y:.44,front:nt,maxw:3.2}):ve(n,bt(120),{from:0,to:3,rows:1,size:.4,D:1.3,y:-.7,front:nt,maxw:3.1}),focus:[-1,1,0],span:6}});var au=(n,t,e={})=>({m:Vt(qe(Kn(n.t,{wind:.8}),e.mp||eu(),e.k||0),{x:1.35,z:2.5+t,yaw:It,face:{...le.joy,m:"smile",tear:.5,...e.mf}}),j:Vt(qe(Kn(n.t+.7,{wind:.8}),e.jp||eu(),e.k||0),{x:1.35,z:2.5-t,face:{...le.joy,m:"smile",...e.jf}})});pe(121.5,(n,t)=>({set:"station",pal:$0(t),birds:null,cam:q(t,[-4.3+.5*n.u,1.35,1],[1.35,1.36,2.5],33-3*n.u,{sh:.3}),...au(t,.72),type:ve(n,bt(120),{from:3,rows:1,size:.5,D:40,y:.54,front:re,sd:"#7a2038",maxw:3.2}),focus:[1.35,1,2.5],span:9}));var zr=qt("gold"),iu=(n,t)=>{let e=Kn(0,{wind:.8}),i=[t*.05,.98,Pe(.16,.475,n)];return t>0?(e.haL=i,e.arL=[.8,.1,.2,.6,0]):(e.haR=i,e.arR=[.8,.1,.2,.6,0]),e};pe(124,(n,t)=>{let e=Gh(Ke(0,.2,n.b));return{set:"station",pal:zr,cam:q(t,[-.35,1.06,2.02],[1.35,1,2.5],30,{sh:.4}),...au(t,.5,{mp:iu(e,1),jp:iu(e,-1),k:1}),focus:[1.35,1,2.5],span:6,lines:[n.b<.4?.7:0,0,0,0],lineC:"#fffdf0"}});pe(125,(n,t)=>({set:"station",pal:zr,cam:q(t,[1.1,1.28,5.2-.3*n.u],[1.3,1.3,2.2],30,{sh:.5}),m:Vt(Kn(t.t,{wind:.8}),{x:.92,z:2.4,yaw:.35,face:{...le.joy,m:"smile",tear:n.u<.6?.5:0,gx:.6}}),j:Vt(Kn(t.t+1,{wind:.8}),{x:1.7,z:2.3,yaw:-.35,face:{...le.joy,m:"grin",gx:-.6}}),focus:[1.3,1,2.3],span:7}));var K0=6,Wl=(n,t,e={})=>({m:Rt(n,{x:e.xm??.55,z:t,e:"joy",f:{m:void 0,...e.mf},o:e.o}),j:Ji(n,{x:e.xj??1.45,z:t+(e.dz??.12),e:"joy",f:e.jf,o:e.o})});pe(126,(n,t)=>{let e=Mt(n,K0,-24);return{set:"station",pal:zr,cam:q(t,[1.35,.72,e+3.9+.3*n.u],[.95,1.28,e],42,{sh:.8}),...Wl(t,e),type:ve(n,bt(126),{rows:[2,2],size:.46,D:3.7,y:.06,lead:2.6,colors:[re,nt],sd:"#7a2038",maxw:3.2}),span:9}});pe(128,(n,t)=>{let e=Mt(n,K0,-21);return{set:"station",pal:qt(zr,{lit:"#7a2a3a",shd:"#3a1024",rimA:0}),cam:q(t,[-4.9,1,e+1.1],[1,1.42,e+1.9],40,{sh:.8}),m:{...Rt(t,{x:.8,z:e}),flat:1,hull:0},j:{...Ji(t,{x:1.7,z:e+1.25}),flat:1,hull:0},type:Ee(t,(i,s,r)=>{let a=$n({n:3,D:9.5,size:.6,y:.1,cs:[re,nt]})(i,s,r);return i%3===1?{...a,x:a.x-.1}:a},{hold:1}),span:10}});pe(129,(n,t)=>{let e=Mt(n,K0,0),i=n.b>=.5;return{set:"station",pal:zr,...Wl(t,e),type:Ee(t,$n({n:3,D:4.4,size:.6,y:i?.45:.62,cs:[re,nt]}),{hold:1}),cam:i?q(t,[.95,.62,e-2.7],[1,1.5,e+6],54,{sh:1.2,roll:.06}):q(t,[-1.35,.3,e+.5],[1,.42,e+.15],40,{sh:.8}),span:7}});pe(130,(n,t)=>{let e=Mt(n,K0,8),i=Math.max(0,Math.floor(n.b*16)),s=i<8?i>>1:i-4,r=s%2,a=r?1.45:.55,o=30-1.1*s;return{set:"station",pal:zr,...Wl(t,e,{mf:{m:"grin"},jf:{m:"grin"}}),cam:q(t,[a+(r?-.2:.2),1.4,e+2],[a,r?1.46:1.42,e],o,{sh:.8,roll:r?-.06:.06}),type:[Zn("rr"+s,"RUN",2080+(s<4?s*2:s+4),{D:6,size:.85+.03*s,front:r?re:nt,sd:"#7a2038",rise:1})],span:6}});var h5=qt("gold",{A:"#ff7a5a",B:"#ffb04a",C:"#ffe27a",lit:"#2a0f1c",shd:"#2a0f1c",fog:"#ffb04a",fa:0,cov:0,ink:"#ffe27a",rimA:0,sun:[1,.02,0],sunR:.34,sunC:"#fffdf0"});pe(131,(n,t)=>{let e=An(n.u*.9+.05),i=4*e*(1-e)*.9,s=Pe(-.5,.5,e);return{set:"void",pal:h5,cam:q({...t,kick:0},[-9+1.2*n.u,-.4,0],[0,1.45+i*.5,0],30,{sh:0}),m:{...Vt(tu(e),{x:.1,z:s-.95,y:i,face:{}}),flat:1,hull:0},j:{...Vt(un.joPony(tu(An(e+.05)),.4),{x:-.1,z:s+.75,y:i+.08,face:{}}),flat:1,hull:0},type:Ee(t,$n({D:16,size:.5,y:-.72,cs:[Et]}),{hold:9,from:2100}),focus:[0,1,0],span:8}});var{run:ou,stand:kr,pant:_x,crouch:vx,leap:u5,land:yx,walk:lu,rest:Mx,sit:bx,kneel:cu}=un,Xl=[],He=(n,t)=>Xl.push([n,t]),jn=qt("day"),Oa=qt("day",{key:[-.55,.72,-.3]}),Bn="#12204a",zn=9,ql={m:"grin",blush:.7},pn=(n,t,e={})=>({m:Rt(n,{x:e.xm??-.45,y:e.y||0,z:t+(e.dm??0),e:"joy",f:e.mf,o:{lean:.3,...e.o},sing:e.sing}),j:Ji(n,{x:e.xj??.55,y:e.y||0,z:t+(e.dz??.15),e:"joy",f:e.jf,o:{lean:.3,...e.o},sing:e.sing})}),f5=(n,t,e,i)=>{let s=An(e/i);if(s>=1)return t;let r=a=>({...a,y:(a.y||0)+1.1*(1-s*s),P:qe(u5(.75),a.P,ge(s))});return{m:r(t.m),j:r(t.j)}},Qn=(n,t=9,e=4)=>({x:t,y:e,z:n+12,r:9});He(132,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:Oa,hop:Yt(t,.8),birds:Qn(e,14,3),cam:q(t,[-3.15,.72,e+1.9],[1.2,1.35,e+1.7],58,{sh:1.2}),...f5(t,pn(t,e,{xm:.4,xj:1.3,dz:1.25}),n.t,.26),type:$i(n,bt(132),{v:zn,size:1.3,x:3.55,y:.12,lead:.5,gap:.7,colors:[nt,nt,Et,Et,nt],sd:Bn}),lines:[n.b<.5?.9*(1-2*n.b):0,0,0,0],lineC:"#ffffff",span:14}});He(134,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:jn,hop:Yt(t,1),birds:Qn(e),cam:q(t,[-.6,.85,e-3.7],[-.2,2.3,e+8],56,{sh:1.2}),...pn(t,e,{xm:-.9,xj:.35}),type:[...Ur("g134a",bt(134),0,3,16.5,[nt,Et],-.5,7.6),...Ur("g134b",bt(134),3,6,30,[nt,Et],-.5,7.6)],span:20}});He(136,(n,t)=>{let e=Mt(n,zn,0),i=.12*Math.sin(n.u*It*2);return{set:"sea",pal:jn,hop:Yt(t,1),birds:Qn(e-26),cam:q(t,[-.6+1.4*n.u,.55,e+3.9],[0,1.25,e],46,{sh:1.2,roll:i}),...pn(t,e),type:ve(n,bt(136),{rows:[3,3],size:.44,D:6,y:.04,lead:2.6,colors:[nt,Et],sd:Bn,maxw:3.2}),span:9}});He(138,(n,t)=>{let e=Mt(n,zn,0),i=ge(Ke(.2,.4,n.u));return{set:"sea",pal:jn,hop:Yt(t,.8),birds:Qn(e-26),cam:q(t,[.1,1.28,e+2.75-.3*n.u],[.03,1.4,e],38,{sh:.8}),...pn(t,e,{xm:-.42,xj:.46,dz:.05,o:{twist:.7},mf:{gx:.7*i},jf:{gx:-.7*i}}),type:[...ve(n,bt(138),{from:0,to:3,rows:[2,1],size:.4,D:4.2,y:.42,lead:1.15,colors:[nt,Et],sd:Bn,maxw:3.2}),...ve(n,bt(138),{from:3,rows:[3],size:.36,D:1.7,y:-.68,colors:[re],sd:Bn,maxw:3.2})],span:8}});He(140,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:qt("day",{key:[.6,.72,-.3]}),hop:Yt(t,1.4,.4*Math.sin(t.beat*It*.5)),birds:null,cam:q(t,[3.5,.75,e+1.5],[-3,1.75,e+1.1],50,{sh:1.2}),...pn(t,e,{xm:.3,xj:-.7,dz:1.2}),type:Rn(n,bt(140),{S:t,D:6.6,y:.42,sd:Bn}),span:14}});He(142,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:Oa,hop:Yt(t,1.5),birds:{x:4,y:5,z:e+14,r:10},cam:q(t,[-17,9.5+1.5*n.u,e-2],[8,-1,e+7.5],46,{sh:1}),...pn(t,e),type:ve(n,bt(142),{rows:[4,3],size:.34,D:24,y:.43,lead:1.25,colors:[nt,Et],sd:Bn,maxw:3.3}),focus:[0,0,e+5],span:24}});He(144,(n,t)=>{let e=Mt(n,zn,0),i=Math.floor(n.b*2)%2;return{set:"sea",pal:jn,hop:Yt(t,.8),birds:null,cam:i?q(t,[.75,1.42,e+1.75],[.5,1.45,e+.15],34,{sh:.9,roll:-.07}):q(t,[-.65,1.36,e+1.65],[-.42,1.4,e],34,{sh:.9,roll:.07}),...pn(t,e,{o:{twist:.75}}),type:Rn(n,bt(144),{S:t,D:4.5,y:.5,max:.55,sd:Bn,cs:[nt,re,Et]}),span:7}});He(146,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:jn,hop:Yt(t,1),birds:null,cam:q(t,[.7,.28,e+3.3],[0,1.25,e],52,{sh:1.6,roll:-.07}),...pn(t,e,{mf:t.open>.05?{}:ql}),type:Rn(n,bt(146),{S:t,D:4.8,y:.45,sd:Bn}),lines:[.7,0,0,0],lineC:"#ffffff",span:9}});var Yl=(n,t,e)=>He(n,(i,s)=>{let r=Mt(i,zn,e),a=Math.min(3,Math.floor(i.b*4)),o={set:"sea",pal:jn,birds:null,hop:Yt(s,1),...pn(s,r),span:7,type:t?Rn({s0:n-1},t,{S:s,D:5,y:.35,sd:Bn}):[]};return a===0?{...o,pal:Oa,...pn(s,r,{xm:.4,xj:1.2,dz:.5}),cam:q(s,[-2.2,.2,r+.6],[.4,.34,r+.3],27,{sh:1})}:a===1?{...o,cam:q(s,[-.35,1.44,r+1.05],[-.45,1.42,r],22,{sh:.6})}:a===2?{...o,cam:q(s,[.62,1.52,r+1.2],[.55,1.48,r+.15],22,{sh:.6})}:{...o,cam:q(s,[-.6,.6,r-2.6],[0,1.6,r+5],58,{sh:1.5,roll:.12})}});Yl(147,bt(146),20);var d5=(n,t,e,i,s=0)=>bi(n,e,r=>{let a=n.beat/2+r%2*.5,o=a%1,c=.42+.16*(r*7%3);return{x:s+(r%2?1:-1)*(1.9+.55*(r*5%4)),z:t+(Math.floor(r/2)-e/5)*2.3+.8*(r%2),y:c+Jn(a,1)*(1.5+.25*(r%3)),r:c,ry:i,rz:.25*Math.sin(a*It+r),sq:.28*Math.max(0,1-Math.min(o,1-o)*9)}}),j0=(n,t=.9)=>({dm:t*Math.sin(n.b*It*.5),dz:-t*Math.sin(n.b*It*.5)}),Q0=n=>$n({cs:[Et,nt],...n});He(148,(n,t)=>{let e=Mt(n,8,0);return{set:"sea",pal:jn,hop:Yt(t,1.6),birds:null,cam:q(t,[-1.4+.9*n.u,.5,e+5],[-.4,1.5,e],50,{sh:1.5,roll:.05*Math.sin(t.beat*It)}),...pn(t,e,{...j0(t),sing:!1,mf:ql,jf:ql}),balls:d5(t,e-1.4,10,0,-.6),type:Ee(t,Q0({D:6.4,size:.62,y:.42})),span:14}});He(150,(n,t)=>{let e=Mt(n,8,62),i=t.beat/2,s=i%1;return{set:"sea",pal:jn,hop:Yt(t,1.4),birds:Qn(e,10,5),cam:q(t,[-2.6,1,e-4],[5.5,3.6,e+14],54,{sh:1.3}),...pn(t,e,{...j0(t),sing:!1}),balls:[{x:41,y:9+Jn(i,6),z:e+50,r:12,ry:It+.72,rz:.14*Math.sin(i*It),sq:.14*Math.max(0,1-Math.min(s,1-s)*9)}],type:Ee(t,Q0({D:12,size:.56,y:.5})),span:20}});He(152,(n,t)=>{let e=Mt(n,9,0);return{set:"sea",pal:Oa,hop:Yt(t,1),birds:Qn(e,14,2),cam:q(t,[-3.1,.34,e+.6],[1,1.3,e+.5],52,{sh:1.5,roll:.05}),...pn(t,e,{xm:.3,xj:1.2,...j0(t,1),sing:!1}),balls:bi(t,6,i=>{let s=t.beat/2+i%2*.5,r=s%1;return{x:2.7,z:e-5+i*2.3,y:.6+Jn(s,2),r:.55,ry:-It/2,rz:.3*Math.sin(s*3),sq:.28*Math.max(0,1-Math.min(r,1-r)*9)}}),type:Ee(t,Q0({D:9,size:.66,y:.42})),span:14}});He(154,(n,t)=>{let e=Mt(n,8,0);return{set:"sea",pal:jn,hop:Yt(t,1),birds:null,cam:q(t,[0,6.9-1*n.u,e+.9],[0,0,e+1],46,{sh:1.2,up:[Math.sin(.5-n.u),0,Math.cos(.5-n.u)]}),...pn(t,e,{...j0(t),sing:!1}),balls:bi(t,8,i=>{let s=t.beat/2+i%2*.5,r=.5;return{x:(i%2?1:-1)*(1.7+i%3*.6),z:e+(Math.floor(i/2)-1.4)*2.2,y:r+Jn(s,1.7),r,ry:0,rz:It,rx:-1.35}}),type:Ee(t,Q0({D:5.4,size:.8,y:0})),span:14}});Yl(155,null,0);var Zl=qt("sodium"),Jl=(n,t,e)=>Rt(n,{z:t,...e});He(156,(n,t)=>{let e=Mt(n,zn,0);return{set:"brick",pal:Zl,hide:-1,cars:!1,cam:q(t,[-6,.95,e+2.5],[0,1.45,e+2.3],42,{sh:1}),m:Jl(t,e),type:Rn(n,bt(156),{S:t,D:9,y:.42,max:.5,cs:[nt]}),span:12,split:{m:[1,.02*Math.sin(t.beat*It*.5),.32,0],b:{set:"sea",pal:Oa,hop:Yt(t,1),birds:Qn(e,14,3),cam:q(t,[-3.1,.95,e-.75],[.8,1.45,e-.95],58,{sh:1}),...pn(t,e,{xm:.5,xj:1.4,dz:1.15}),type:Rn({s0:156.5},bt(156),{S:t,D:9,y:.42,max:.5,cs:[Et],sd:Bn}),span:12}}}});He(158,(n,t)=>{let e=Mt(n,zn,0),i=s=>({cam:q(t,[s?-.3:-.5,s?1.6:.9,e-5.3],[0,s?-.22:2.28,e],50,{sh:1.1})});return{set:"brick",pal:Zl,cars:!1,...i(0),m:Jl(t,e),type:Rn(n,bt(158),{S:t,D:3.6,y:-.2,max:.6,cs:[nt]}),span:16,split:{m:[2,0,.1,0],b:{set:"sea",pal:jn,hop:Yt(t,1.2),birds:Qn(e),...i(1),...pn(t,e),type:Rn({s0:158.5},bt(158),{S:t,D:3.6,y:-.2,max:.6,cs:[Et],sd:Bn}),span:16}}}});He(160,(n,t)=>{let e=Mt(n,zn,0),i=Pe(.24,.52,n.u)+.07*t.kick+1.1*Math.pow(Ke(.93,1,n.u),2);return{set:"sea",pal:jn,hop:Yt(t,1),birds:null,cam:q(t,[0,1.3,e+2.7],[0,1.4,e],38,{sh:.8}),...pn(t,e,{xm:-.36,xj:.4,dz:.05,o:{twist:.7}}),type:Rn({s0:160},bt(160),{S:t,D:1.4,y:-.6,max:.5,cs:[nt,re,Et],sd:Bn}),span:8,split:{m:[3,i,0,.02],b:{set:"brick",pal:Zl,cars:!1,cam:q(t,[.1,.9,e+6.5],[0,1.25,e],52,{sh:1}),m:Jl(t,e),type:Rn({s0:160.5},bt(160),{S:t,D:1.4,y:-.6,max:.5,cs:[nt,re,Et]}),span:12}}}});He(162,(n,t)=>{let e=Mt(n,zn,0);return{set:"sea",pal:jn,hop:Yt(t,1.4),birds:null,cam:q(t,[-.7,.3,e+3.4-.4*n.u],[0,1.25,e],52,{sh:1.6,roll:.07}),...pn(t,e),type:Rn(n,bt(162),{S:t,D:4.8,y:.45,sd:Bn}),lines:[.75,0,0,0],lineC:"#ffffff",balls:[],span:9}});Yl(163,bt(162),20);var Be=11.2,ts=-2,Ba=qt("day",{key:[-.5,.75,-.42],C:"#fff3d2",lit:"#fffaf0",shd:"#9aa2e0"}),t1=n=>{let t=e=>6.2*e*Yi-.31*(e*Yi)**2;return n<168?t(n-164):t(4)+(n-168)*1.32},p5=()=>{let n=new oe;n.still();let t=0,e=(i,s)=>{n.poly(Array.from({length:9},(r,a)=>{let o=a/9*-6.2832;return[i+Math.cos(o)*.06,ts+.012,s+Math.sin(o)*.15]}),"#d9b06c",0),t++};for(let i=0;i<28;i++){let s=i<16?164+i/4:168+(i-16)/2,r=t1(s)+.28,a=i%2?1:-1;e(Be-.42+a*.08,r),e(Be+.5+a*.08,r+.2)}return n.mesh(!1)},$l=n=>({key:"prints",make:p5,set:t=>{let e=n.b<168?Math.floor((n.b-164)*4)+1:17+Math.floor((Math.min(n.b,171.4)-168)*2);t.geometry.setDrawRange(0,e*2*21)}}),Kl=(n,t={})=>{let e=t1(n.b),i=ge(Ke(167.5,168.1,n.b)),s=qe(ou(En(n.b)*2,{lean:.18}),lu(n.b,{}),i),r=un.joPony(qe(ou(En(n.b)*2-.25,{lean:.18}),lu(n.b-.05,{}),i),n.b*2,.6);return{z:e,m:Vt(s,{x:Be-.42,y:ts,z:e,face:Yn(n,{...le.joy,gx:.5})}),j:Vt(r,{x:Be+.5,y:ts,z:e+.2,face:Yn(n,{...le.joy,gx:-.5},!0,.4)})}};He(164,(n,t)=>{let e=Kl(t);return{set:"sea",pal:Ba,hop:Yt(t,.8),birds:Qn(e.z,18,1),cam:q(t,[6.4,-1.25,e.z+1.6],[Be+1,-.55,e.z+1.5],46,{sh:1}),m:e.m,j:{...e.j,z:e.j.z+.8},extra:[$l(t)],focus:[Be,-1,e.z],span:12,lines:[n.b<.4?.8*(1-n.b/.4):0,0,0,0],lineC:"#ffffff"}});He(166,(n,t)=>{let e=Kl(t);return{set:"sea",pal:jn,hop:Yt(t,1),birds:Qn(e.z-20,14,2),cam:q(t,[Be-.9+.8*n.u,-1.35,e.z+4.4],[Be-.2,-.75,e.z],42,{sh:.9}),m:e.m,j:e.j,extra:[$l(t)],focus:[Be,-1,e.z],span:12}});He(168,(n,t)=>{let e=Kl(t),i=Nn(bt(168)),s="sea168",r=(l,h,f,u)=>{let d=()=>Ce(i.slice(h,f).flatMap((_,m)=>[...m?[{c:" ",on:_.on}]:[],..._.ch]),{size:1,depth:.5,front:u,side:Bn,mode:0,rise:6}),p=fn(s+l,d);return{key:s+l,make:d,s:13.5/p}},a=t1(169.6),o=[r(0,0,1,nt),r(1,1,3,re),r(2,3,4,Et)],c=o.map(l=>l.s*.74);return{set:"sea",pal:Ba,birds:Qn(a-6,26,6),cam:q(t,[4.75,-.95,a-.5+.6*n.u],[Be+8,1.7,a+.2],45,{sh:.4}),m:e.m,j:e.j,extra:[$l(t)],type:[[c[1]+c[2]+.7,0],[c[2]+.35,1],[0,2]].map(([l,h])=>({key:o[h].key,make:o[h].make,s:o[h].s,p:[19,-2.35+l,a+.3],r:[0,-It/2,0]})),focus:[Be,-1,e.z],span:10}});var _n=t1(171)+.4;He(171,(n,t)=>{let e=ge(Ke(0,.3,n.u));return{set:"sea",pal:Ba,birds:Qn(_n-8,22,2),cam:q(t,[6.9,-1.2,_n-.5-.2*n.u],[Be,-1.15,_n-.05],26,{sh:.3}),m:Vt(kr(t.t,{wind:.8,set:{nkX:.4}}),{x:Be,y:ts,z:_n+.36,yaw:It,face:{...le.joy,open:.7,gy:.7,m:"smile"}}),j:Vt(qe(kr(t.t),cu(t.t),e),{x:Be,y:ts,z:_n-.42,face:{...le.joy,gy:.4,m:"smile"}}),focus:[Be,-1.2,_n],span:7}});He(172.7,(n,t)=>({set:"sea",pal:Ba,birds:null,cam:q(t,[Be-1.25,-1.62,_n-.05],[Be,-1.86,_n+.06],30,{sh:.2}),m:{...Vt(kr(t.t),{x:Be,y:ts,z:_n+.36,yaw:It,face:{}}),P:{...kr(t.t),lace:[0,0,0]}},j:Vt(cu(t.t),{x:Be,y:ts,z:_n-.42,face:{}}),focus:[Be,-1.8,_n],span:4}));He(173.6,(n,t)=>{let e=ge(n.u);return{set:"sea",pal:Ba,birds:Qn(_n+2,24,4),cam:q(t,[5.2-1.2*e,-.9+1.4*e,_n-.3],[Be+2,-.8+1.5*e,_n+.1],38,{sh:.2}),m:Vt(kr(t.t,{wind:.8,set:{nkX:-.05}}),{x:Be,y:ts,z:_n+.42,yaw:It*.5,face:{...le.joy,m:"smile"}}),j:Vt(kr(t.t+1,{wind:.9}),{x:Be,y:ts,z:_n-.42,yaw:It*.5,face:{...le.joy,m:"smile"}}),focus:[Be,-1,_n],span:8,fade:[1,.985,.93,ge(Ke(.4,.72,n.u))]}});var Ti=[...Ol,...zl,...Gl,...Xl].sort((n,t)=>n[0]-t[0]);var Ks=244.18,Ze,hu=n=>{let t=0;for(;t<Ti.length-1&&n>=Ti[t+1][0]-1e-6;)t++;return t};async function uu(n,t=""){return await Mh(t+"figures.json"),Ze=new G0(n),Ze}function jl(n,t){Ze.ink.size(n,t),Ze.asp=n/t}var m5=()=>["FASTER","THAN","GOODBYE"].reduce((n,t,e)=>{let i="poster"+e,s=()=>Ce(yi(t),{size:1,depth:.12,front:[nt,re,Et][e],side:"#0b0a0c"}),r=2/fn(i,s);return n.y-=.74*r+.09,n.l.push({key:i,make:s,hud:[-.62,n.y,4.6,0,0,r]}),n},{y:.92,l:[]}).l;function e1(){let n=Pa(11.2),t=4;Ze.view({set:"brick",pal:qt("sodium"),cars:!1,cam:{p:[.2,.5,t+2.9],t:[.35,1.2,t],fov:40,roll:-.05},m:Vt(un.run(.62,{lean:.3}),{x:1.4,z:t,face:{m:"open",open:.5}}),type:m5(),span:12},n,Ze.ink.a),du({},n)}function fu(n){let t=Pa(n*960/688),e=hu(n),i=e<Ti.length-1?Ti[e+1][0]:175.5,s=Ti[e][0],r=Ti[e][1]({s0:s,s1:i,b:n-s,u:(n-s)/(i-s),t:(n-s)*16*60/688},t);Ze.view(r,t,Ze.ink.a),r.split&&Ze.view(r.split.b,t,Ze.ink.b)}function Ql(n){let t=Pa(n),e=hu(t.b),i=Ti[e][0],s=e<Ti.length-1?Ti[e+1][0]:175.5,r={s0:i,s1:s,b:t.b-i,u:(t.b-i)/(s-i),t:(t.b-i)*16/vs},a=Ti[e][1](r,t);return Ze.view(a,t,Ze.ink.a),a.split&&Ze.view(a.split.b,t,Ze.ink.b),du(a,t),{S:t,i:e,s:a}}function du(n,t){let e=Hs;e.uMode.value.set(...n.split?n.split.m:[0,0,0,0]),e.uLines.value.set(...!Zs.calm&&n.lines||[0,0,0,0]),e.uLineC.value.copy(Kt(n.lineC||"#ffffff")),e.uTick.value=Math.floor(t.beat*4),e.uInvert.value=n.inv?1:0,e.uFade.value.set(...n.fade||[0,0,0,0]),n.inv&&(e.uInvA.value.copy(Kt(n.inv[0]||"#ffdc00")),e.uInvB.value.copy(Kt(n.inv[1]||"#0b0a0c"))),Ze.ink.final()}function pu(n,t,e){let i,s,r,a,o=0,c=!1,l=0,h=0,f=0,u=0,d=0,p=1,_=!1,m=T=>Math.min(t,Math.max(0,T)),g=(async()=>{let T=await fetch(n);if(!T.ok)throw new Error(String(T.status));let x=+T.headers.get("content-length")||0,w=T.body.getReader(),N=[];for(let C=0;;){let{done:D,value:U}=await w.read();if(D)break;N.push(U),C+=U.length,e(x?Math.min(.95,C/x):.5)}s=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await new Blob(N).arrayBuffer()),o=s.duration>244.21?1105/48e3:0,e(1)})(),v=()=>{if(r){r.onended=null;try{r.stop()}catch{}r.disconnect(),r=null}},S=T=>{v(),r=i.createBufferSource(),r.buffer=s,r.connect(a);let x=i.currentTime+.04;l=x-T,r.start(x,T+o),h=f=T,u=performance.now()},b=()=>a&&a.gain.setTargetAtTime(_?0:p*p,i.currentTime,.01),E=()=>{let T=i.outputLatency||i.baseLatency||0;return d=d?d+(T-d)*.05:T,m(i.currentTime-l-d)};return{ready:g,unlock(){return i||(navigator.audioSession&&(navigator.audioSession.type="playback"),i=new AudioContext({sampleRate:48e3}),a=i.createGain(),a.gain.value=_?0:p*p,a.connect(i.destination)),i.resume()},get playing(){return c},get muted(){return _},async play(T=h){await this.unlock(),await g,S(T>=t-.05?0:T),c=!0},pause(){c&&(h=f,c=!1,v())},seek(T){T=Math.min(m(T),t-.02),c?S(T):h=f=T},volume(T){p=T,_=T===0,b()},mute(){return _=!_,b(),_},time(){if(!c)return h;let T=performance.now(),x=(T-u)/1e3,w=E(),N=f+x,C=w-N;return u=T,f=Math.abs(C)>.06||x>.2?w:N+C*.08,w>=t-.02&&(c=!1,h=f=t,v()),f},debug:()=>({buf:s,trim:o,lat:d,shown:f,raw:i&&c?E():0})}}var te=n=>document.getElementById(n),Va=document.documentElement,Fi=document.body,xu=te("v"),_u=te("frame"),mu=[[0,"#e08600"],[32,"#c58a5c"],[36,"#e08600"],[38,"#2a3f8f"],[56,"#8a7fc0"],[64,"#ff3d7f"],[72,"#ffdc00"],[80,"#b765ad"],[96,"#ff3d7f"],[104,"#8a97a3"],[121,"#ff9a2e"],[132,"#1f86e8"],[156,"#e08600"],[160,"#1f86e8"],[164,"#f0d08a"],[175.1,""]],gu=n=>n*960/688,g5=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,tc=matchMedia("(prefers-reduced-motion: reduce)");Zs.calm=tc.matches;tc.addEventListener("change",()=>{Zs.calm=tc.matches,Gr=!0});var Xe,es=!1,js=!1,rc=!1,Gr=!0,i1=1,Hr=!1,vu=!1,yu=0,Mu=0,ec=0,nc=null,za=!0,n1=null,ic=0,Vr=[],ac=!1,bu=!1;te("strip").style.background=`linear-gradient(90deg,${mu.slice(0,-1).flatMap(([n,t],e)=>[`${t} ${gu(n)/Ks*100}%`,`${t} ${Math.min(100,gu(mu[e+1][0])/Ks*100)}%`]).join(",")})`;var oc=()=>{let n=_u.getBoundingClientRect(),t=Math.max(320,Math.min(1920,Math.round(n.width*Math.min(devicePixelRatio||1,2)*i1)));Va.style.setProperty("--w",n.width+"px"),Va.style.setProperty("--lift",Math.max(0,n.bottom-(innerHeight-te("bar").offsetHeight))+"px"),Ze&&Ze.ink.w!==t&&jl(t,Math.round(t*9/16)),Gr=!0},Wr=()=>{yu=performance.now()+2600,Fi.classList.remove("idle")},s1=()=>{let n=Xe.playing;te("pp").classList.toggle("on",n),te("pp").setAttribute("aria-label",n?"\u4E00\u6642\u505C\u6B62":"\u518D\u751F"),Fi.classList.toggle("playing",n),Fi.classList.toggle("started",js)},r1=async n=>{try{n&&navigator.wakeLock?n1=await navigator.wakeLock.request("screen"):n1&&(await n1.release(),n1=null)}catch{}},a1=async()=>{if(ac)return location.reload();if(Xe.unlock(),!es)return rc=!0,te("go").classList.add("wait"),ka();js=!0,await Xe.play(),r1(!0),Wr(),s1()},lc=()=>{if(!Xe.playing)return a1();Xe.pause(),r1(!1),Wr(),s1(),Gr=!0},ka=()=>{let n=Math.round((Mu*.6+ec*.4)*100);te("go").style.setProperty("--p",n+"%"),te("gt").textContent=rc&&!es?`\u8AAD\u307F\u8FBC\u307F\u4E2D ${n}%`:js?"\u3082\u3046\u4E00\u5EA6\u518D\u751F":"\u518D\u751F"},sc=n=>{ac=!0,es=!1,Fi.classList.add("dead"),te("msg").textContent=n,te("gt").textContent="\u8AAD\u307F\u8FBC\u307F\u76F4\u3059",Fi.classList.remove("started","playing","idle")},Su=n=>{js=!0,Xe.seek(n),Gr=!0,Wr(),s1()},x5=n=>{let t=za&&js?Oh(n*vs):null;t!==nc&&(nc=t,te("ja").textContent=t?t.ja:"")},_5=n=>{te("strip").style.setProperty("--t",n/Ks*100+"%"),Hr||(te("seek").value=Math.round(n*10));let t=g5(n);te("tm").textContent!==t&&(te("tm").textContent=t,te("seek").setAttribute("aria-valuetext",t))},wu=n=>{if(requestAnimationFrame(wu),!es||ac)return;let t=Xe.playing,e=Xe.time();if(t){Ql(e);let i=n-ic;if(i<200&&Vr.push(i),Vr.length>=45){let s=Vr.sort((r,a)=>r-a)[30];Vr=[],s>23&&i1>.36&&(i1*=.8,oc())}Xe.playing||(r1(!1),s1(),ka(),Wr())}else Gr&&(js?Ql(e):e1(),Gr=!1);Fi.classList.toggle("ended",js&&!Xe.playing&&e>=Ks-.05),ic=n,_5(e),x5(e),Xe.playing&&!Hr&&n>yu&&!te("bar").matches(":focus-within:has(:focus-visible)")&&Fi.classList.add("idle")},v5=async()=>{Xe=pu("faster-than-goodbye.mp3",Ks,e=>{Mu=e,ka()}),Xe.ready.catch(()=>sc("\u97F3\u58F0\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002"));try{await uu(xu)}catch(e){return console.error(e),sc("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F3D\u63CF\u753B\uFF08WebGL 2\uFF09\u304C\u4F7F\u3048\u307E\u305B\u3093\u3002")}await Promise.all([document.fonts.load("20px kaku","\u3055"),document.fonts.load("20px dela","\u518D")]).catch(()=>{}),oc(),e1(),Fi.classList.add("seen");let n=performance.now(),t=Ze.ink.w;await new Promise(e=>setTimeout(e,60)),Ze.ink.size(256,144,!0);for(let e=.1;e<175.4;){let i=performance.now();for(;performance.now()-i<24&&e<175.4;)fu(e),e+=.25;if(ec=e/175.4,ka(),performance.now()-n>12e3)break;await new Promise(s=>setTimeout(s))}jl(t,Math.round(t*9/16)),e1();try{await Xe.ready}catch{return}ec=1,es=!0,ka(),te("go").classList.remove("wait"),rc&&a1()};te("go").onclick=a1;te("pp").onclick=lc;te("hit").onclick=()=>{!bu&&es&&lc()};te("seek").max=Math.round(Ks*10);te("seek").oninput=n=>{es&&(Hr||(Hr=!0,vu=Xe.playing,Xe.pause()),Su(n.target.value/10))};te("seek").onchange=()=>{Hr&&(Hr=!1,vu&&a1())};te("mu").onclick=()=>{let n=Xe.mute();te("mu").classList.toggle("off",n),te("mu").setAttribute("aria-pressed",n)};te("vol").oninput=n=>{Xe.volume(n.target.value/100),te("mu").classList.toggle("off",n.target.value==="0")};te("cc").onclick=()=>{za=!za,nc=void 0,te("cc").setAttribute("aria-pressed",za),Fi.classList.toggle("nosub",!za)};var Tu=Va.requestFullscreen||Va.webkitRequestFullscreen;(!Tu||document.fullscreenEnabled===!1)&&(te("fs").hidden=!0);te("fs").onclick=()=>{document.fullscreenElement||document.webkitFullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen).call(document):Promise.resolve(Tu.call(Va)).catch(()=>{})};addEventListener("pointerdown",n=>{bu=n.pointerType!=="mouse"&&Fi.classList.contains("idle")},!0);for(let n of["pointermove","pointerdown","focusin"])addEventListener(n,Wr);addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let t=n.key.toLowerCase(),e=n.target.tagName==="BUTTON";if(t===" "&&!e||t==="k")n.preventDefault(),lc();else if(es&&(t==="arrowleft"||t==="arrowright")&&n.target.id!=="vol")n.preventDefault(),Su(Xe.time()+(t==="arrowleft"?-5:5));else if(t==="m")te("mu").click();else if(t==="c")te("cc").click();else if(t==="f"&&!te("fs").hidden)te("fs").click();else return;Wr()});new ResizeObserver(()=>{Vr=[],oc()}).observe(_u);xu.addEventListener("webglcontextlost",n=>{n.preventDefault(),Xe.pause(),sc("\u63CF\u753B\u304C\u6B62\u307E\u308A\u307E\u3057\u305F\u3002")});document.addEventListener("visibilitychange",()=>{Vr=[],ic=performance.now(),!document.hidden&&Xe.playing&&r1(!0)});window.mv={get a(){return Xe},get q(){return i1},get up(){return es},stage:()=>Ze};requestAnimationFrame(wu);v5();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
