const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./solid-DO7JypMH.js","./GLTFExporter-CwXqrnRc.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const za="180",ds={ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wh=0,vc=1,Xh=2,Ll=1,Yh=2,Xn=3,$n=0,Ze=1,Ye=2,li=0,fs=1,zo=2,xc=3,yc=4,qh=5,Li=100,jh=101,Kh=102,Zh=103,$h=104,Jh=200,Qh=201,tu=202,eu=203,Vo=204,Ho=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,cu=212,lu=213,hu=214,Go=0,Wo=1,Xo=2,gs=3,Yo=4,qo=5,jo=6,Ko=7,Ul=0,uu=1,du=2,hi=0,fu=1,pu=2,mu=3,gu=4,_u=5,vu=6,xu=7,Il=300,_s=301,vs=302,Zo=303,$o=304,Xr=306,Ir=1e3,Ii=1001,Nr=1002,gn=1003,yu=1004,Qs=1005,mn=1006,io=1007,Yn=1008,Jn=1009,Nl=1010,Fl=1011,ks=1012,Va=1013,Oi=1014,qn=1015,qs=1016,Ha=1017,Ga=1018,zs=1020,Ol=35902,Bl=35899,kl=1021,zl=1022,Cn=1023,Vs=1026,Hs=1027,Wa=1028,Xa=1029,Vl=1030,Ya=1031,qa=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,Jo=35840,Qo=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,ca=37811,la=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,_a=37820,va=37821,xa=36492,ya=36494,Ma=36495,Sa=36283,Ea=36284,ba=36285,Ta=36286,Z_=2300,$_=2301,Mu=3200,Su=3201,Hl=0,Eu=1,ai="",rn="srgb",xs="srgb-linear",Fr="linear",ge="srgb",qi=7680,Mc=519,bu=512,Tu=513,wu=514,Gl=515,Au=516,Ru=517,Cu=518,Pu=519,wa=35044,Sc="300 es",In=2e3,Or=2001;class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Fs=Math.PI/180,Gs=180/Math.PI;function Kn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function ja(n,t){return(n%t+t)%t}function Du(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lu(n,t,e){return n!==t?(e-n)/(t-n):0}function Os(n,t,e){return(1-e)*n+e*t}function Uu(n,t,e,i){return Os(n,t,1-Math.exp(-e*i))}function Iu(n,t=1){return t-Math.abs(ja(n,t*2)-t)}function Nu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ou(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bu(n,t){return n+Math.random()*(t-n)}function ku(n){return n*(.5-Math.random())}function zu(n){n!==void 0&&(Ec=n);let t=Ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vu(n){return n*Fs}function Hu(n){return n*Gs}function Gu(n){return(n&n-1)===0&&n!==0}function Wu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yu(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qu={DEG2RAD:Fs,RAD2DEG:Gs,generateUUID:Kn,clamp:ne,euclideanModulo:ja,mapLinear:Du,inverseLerp:Lu,lerp:Os,damp:Uu,pingpong:Iu,smoothstep:Nu,smootherstep:Fu,randInt:Ou,randFloat:Bu,randFloatSpread:ku,seededRandom:zu,degToRad:Vu,radToDeg:Hu,isPowerOfTwo:Gu,ceilPowerOfTwo:Wu,floorPowerOfTwo:Xu,setQuaternionFromProperEuler:Yu,normalize:de,denormalize:An};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*_,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),x=Math.atan2(R,p*E);m=Math.sin(m*x)/R,a=Math.sin(a*x)/R}const v=a*E;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,i=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const so=new Y,bc=new Bi;class Qt{constructor(t,e,i,s,r,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],y=s[4],v=s[7],R=s[2],x=s[5],w=s[8];return r[0]=o*_+a*E+c*R,r[3]=o*m+a*y+c*x,r[6]=o*p+a*v+c*w,r[1]=l*_+u*E+h*R,r[4]=l*m+u*y+h*x,r[7]=l*p+u*v+h*w,r[2]=f*_+d*E+g*R,r[5]=f*m+d*y+g*x,r[8]=f*p+d*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new Qt;function Wl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ju(){const n=Br("canvas");return n.style.display="block",n}const Tc={};function Ws(n){n in Tc||(Tc[n]=!0,console.warn(n))}function Ku(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const wc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){const n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const oe=Zu();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class $u{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=Br("canvas")),ji.width=t.width,ji.height=t.height;const s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ju=0;class Ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oo(s[o].image)):r.push(oo(s[o]))}else r=oo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qu=0;const ao=new Y;class We extends Gi{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,i=Ii,s=Ii,r=mn,o=Yn,a=Cn,c=Jn,l=We.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Kn(),this.name="",this.source=new Ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Il;We.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,i=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,R=(p+1)/2,x=(u+f)/4,w=(h+_)/4,D=(g+m)/4;return y>v&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=x/i,r=w/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=x/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=w/r,s=D/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(f-u)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class td extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new We(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ka(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends td{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xl extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),er.subVectors(this.max,Cs),Ki.subVectors(t.a,Cs),Zi.subVectors(t.b,Cs),$i.subVectors(t.c,Cs),ti.subVectors(Zi,Ki),ei.subVectors($i,Zi),Ei.subVectors(Ki,$i);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Ei.z,Ei.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Ei.z,0,-Ei.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Ei.y,Ei.x,0];return!co(e,Ki,Zi,$i,er)||(e=[1,0,0,0,1,0,0,0,1],!co(e,Ki,Zi,$i,er))?!1:(nr.crossVectors(ti,ei),e=[nr.x,nr.y,nr.z],co(e,Ki,Zi,$i,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],En=new Y,tr=new Wi,Ki=new Y,Zi=new Y,$i=new Y,ti=new Y,ei=new Y,Ei=new Y,Cs=new Y,er=new Y,nr=new Y,bi=new Y;function co(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bi.fromArray(n,r);const a=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),u=i.dot(bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const nd=new Wi,Ps=new Y,lo=new Y;class bs{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):nd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(lo)),this.expandByPoint(Ps.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Vn=new Y,ho=new Y,ir=new Y,ni=new Y,uo=new Y,sr=new Y,fo=new Y;class Yr{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ho.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ir),a=ni.dot(this.direction),c=-ni.dot(ir),l=ni.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ho).addScaledVector(ir,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,s,r){uo.subVectors(e,t),sr.subVectors(i,t),fo.crossVectors(uo,sr);let o=this.direction.dot(fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(ni,sr));if(c<0)return null;const l=a*this.direction.dot(uo.cross(ni));if(l<0||c+l>o)return null;const u=-a*ni.dot(fo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,i,s,r,o,a,c,l,u,h,f,d,g,_,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,_,m)}set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,i){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ii.crossVectors(i,fn),ii.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ii.crossVectors(i,fn)),ii.normalize(),rr.crossVectors(fn,ii),s[0]=ii.x,s[4]=rr.x,s[8]=fn.x,s[1]=ii.y,s[5]=rr.y,s[9]=fn.y,s[2]=ii.z,s[6]=rr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],y=i[7],v=i[11],R=i[15],x=s[0],w=s[4],D=s[8],b=s[12],S=s[1],L=s[5],C=s[9],F=s[13],N=s[2],U=s[6],O=s[10],j=s[14],z=s[3],tt=s[7],at=s[11],dt=s[15];return r[0]=o*x+a*S+c*N+l*z,r[4]=o*w+a*L+c*U+l*tt,r[8]=o*D+a*C+c*O+l*at,r[12]=o*b+a*F+c*j+l*dt,r[1]=u*x+h*S+f*N+d*z,r[5]=u*w+h*L+f*U+d*tt,r[9]=u*D+h*C+f*O+d*at,r[13]=u*b+h*F+f*j+d*dt,r[2]=g*x+_*S+m*N+p*z,r[6]=g*w+_*L+m*U+p*tt,r[10]=g*D+_*C+m*O+p*at,r[14]=g*b+_*F+m*j+p*dt,r[3]=E*x+y*S+v*N+R*z,r[7]=E*w+y*L+v*U+R*tt,r[11]=E*D+y*C+v*O+R*at,r[15]=E*b+y*F+v*j+R*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,y=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,v=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,R=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,x=e*E+i*y+s*v+r*R;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=E*w,t[1]=(_*f*r-h*m*r-_*s*d+i*m*d+h*s*p-i*f*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*w,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*w,t[4]=y*w,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=v*w,t[9]=(g*h*r-u*_*r-g*i*d+e*_*d+u*i*p-e*h*p)*w,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*d-e*a*d)*w,t[12]=R*w,t[13]=(u*_*s-g*h*s+g*i*f-e*_*f-u*i*m+e*h*m)*w,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,E=c*l,y=c*u,v=c*h,R=i.x,x=i.y,w=i.z;return s[0]=(1-(_+p))*R,s[1]=(d+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(d-v)*x,s[5]=(1-(f+p))*x,s[6]=(m+E)*x,s[7]=0,s[8]=(g+y)*w,s[9]=(m-E)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);const l=1/r,u=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=In,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=In,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===In)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ji=new Y,bn=new Pe,id=new Y(0,0,0),sd=new Y(1,1,1),ii=new Y,rr=new Y,fn=new Y,Rc=new Pe,Cc=new Bi;class Fn{constructor(t=0,e=0,i=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rd=0;const Pc=new Y,Qi=new Bi,Hn=new Pe,or=new Y,Ds=new Y,od=new Y,ad=new Bi,Dc=new Y(1,0,0),Lc=new Y(0,1,0),Uc=new Y(0,0,1),Ic={type:"added"},cd={type:"removed"},ts={type:"childadded",child:null},po={type:"childremoved",child:null};class cn extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new Y,e=new Fn,i=new Bi,s=new Y(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Qt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?or.copy(t):or.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ds,or,this.up):Hn.lookAt(or,Ds,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new Y(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new Y,Gn=new Y,mo=new Y,Wn=new Y,es=new Y,ns=new Y,Nc=new Y,go=new Y,_o=new Y,vo=new Y,xo=new Ce,yo=new Ce,Mo=new Ce;class Rn{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),Gn.subVectors(i,e),mo.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(Gn),c=Tn.dot(mo),l=Gn.dot(Gn),u=Gn.dot(mo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return xo.setScalar(0),yo.setScalar(0),Mo.setScalar(0),xo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,i),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xo,r.x),o.addScaledVector(yo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),Gn.subVectors(t,e),Tn.cross(Gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Tn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;es.subVectors(s,i),ns.subVectors(r,i),go.subVectors(t,i);const c=es.dot(go),l=ns.dot(go);if(c<=0&&l<=0)return e.copy(i);_o.subVectors(t,s);const u=es.dot(_o),h=ns.dot(_o);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(es,o);vo.subVectors(t,r);const d=es.dot(vo),g=ns.dot(vo);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ns,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Nc.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Nc,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ar={h:0,s:0,l:0};function So(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class se{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=ja(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=So(o,r,t+1/3),this.g=So(o,r,t),this.b=So(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=Yl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return oe.workingToColorSpace(je.copy(this),t),Math.round(ne(je.r*255,0,255))*65536+Math.round(ne(je.g*255,0,255))*256+Math.round(ne(je.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(je.copy(this),e);const i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=rn){oe.workingToColorSpace(je.copy(this),t);const e=je.r,i=je.g,s=je.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(ar);const i=Os(si.h,ar.h,e),s=Os(si.s,ar.s,e),r=Os(si.l,ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new se;se.NAMES=Yl;let ld=0;class Ts extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=fs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ho&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class qr extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new Y,cr=new Kt;let hd=0;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wa,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=An(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class $a extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ql extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Oe extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ud=0;const yn=new Pe,Eo=new cn,is=new Y,pn=new Wi,Ls=new Wi,Ve=new Y;class hn extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?ql:$a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(pn.min,Ls.min),pn.expandByPoint(Ve),Ve.addVectors(pn.max,Ls.max),pn.expandByPoint(Ve)):(pn.expandByPoint(Ls.min),pn.expandByPoint(Ls.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ve.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(t,l),Ve.add(is)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new Y,c[D]=new Y;const l=new Y,u=new Y,h=new Y,f=new Kt,d=new Kt,g=new Kt,_=new Y,m=new Y;function p(D,b,S){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[D].add(_),a[b].add(_),a[S].add(_),c[D].add(m),c[b].add(m),c[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,b=E.length;D<b;++D){const S=E[D],L=S.start,C=S.count;for(let F=L,N=L+C;F<N;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new Y,v=new Y,R=new Y,x=new Y;function w(D){R.fromBufferAttribute(s,D),x.copy(R);const b=a[D];y.copy(b),y.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(x,b);const L=v.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,b=E.length;D<b;++D){const S=E[D],L=S.start,C=S.count;for(let F=L,N=L+C;F<N;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new ln(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new Pe,Ti=new Yr,lr=new bs,Oc=new Y,hr=new Y,ur=new Y,dr=new Y,bo=new Y,fr=new Y,Bc=new Y,pr=new Y;class Be extends cn{constructor(t=new hn,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(bo.fromBufferAttribute(h,t),o?fr.addScaledVector(bo,u):fr.addScaledVector(bo.sub(e),u))}e.add(fr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(lr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(lr,Oc)===null||Ti.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,R=y;v<R;v+=3){const x=a.getX(v),w=a.getX(v+1),D=a.getX(v+2);s=mr(this,p,t,i,l,u,h,x,w,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=mr(this,o,t,i,l,u,h,E,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=E,R=y;v<R;v+=3){const x=v,w=v+1,D=v+2;s=mr(this,p,t,i,l,u,h,x,w,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=m,y=m+1,v=m+2;s=mr(this,o,t,i,l,u,h,E,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function dd(n,t,e,i,s,r,o,a){let c;if(t.side===Ze?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===$n,a),c===null)return null;pr.copy(a),pr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:n}}function mr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,hr),n.getVertexPosition(c,ur),n.getVertexPosition(l,dr);const u=dd(n,t,e,i,hr,ur,dr,Bc);if(u){const h=new Y;Rn.getBarycoord(Bc,hr,ur,dr,h),s&&(u.uv=Rn.getInterpolatedAttribute(s,a,c,l,h,new Kt)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,a,c,l,h,new Kt)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,c,l,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new Y,materialIndex:0};Rn.getNormal(hr,ur,dr,f.normal),u.face=f,u.barycoord=h}return u}class js extends hn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function g(_,m,p,E,y,v,R,x,w,D,b){const S=v/w,L=R/D,C=v/2,F=R/2,N=x/2,U=w+1,O=D+1;let j=0,z=0;const tt=new Y;for(let at=0;at<O;at++){const dt=at*L-F;for(let Q=0;Q<U;Q++){const vt=Q*S-C;tt[_]=vt*E,tt[m]=dt*y,tt[p]=N,l.push(tt.x,tt.y,tt.z),tt[_]=0,tt[m]=0,tt[p]=x>0?1:-1,u.push(tt.x,tt.y,tt.z),h.push(Q/w),h.push(1-at/D),j+=1}}for(let at=0;at<D;at++)for(let dt=0;dt<w;dt++){const Q=f+dt+U*at,vt=f+dt+U*(at+1),St=f+(dt+1)+U*(at+1),yt=f+(dt+1)+U*at;c.push(Q,vt,yt),c.push(vt,St,yt),z+=6}a.addGroup(d,z,b),d+=z,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ys(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){const t={};for(let e=0;e<n.length;e++){const i=ys(n[e]);for(const s in i)t[s]=i[s]}return t}function fd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jl(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const pd={clone:ys,merge:Qe};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Kl extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new Y,kc=new Kt,zc=new Kt;class on extends Kl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,kc,zc),e.subVectors(zc,kc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class _d extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(ss,rs,t,e);s.layers=this.layers,this.add(s);const r=new on(ss,rs,t,e);r.layers=this.layers,this.add(r);const o=new on(ss,rs,t,e);o.layers=this.layers,this.add(o);const a=new on(ss,rs,t,e);a.layers=this.layers,this.add(a);const c=new on(ss,rs,t,e);c.layers=this.layers,this.add(c);const l=new on(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zl extends We{constructor(t=[],e=_s,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:li});r.uniforms.tEquirect.value=e;const o=new Be(s,r),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=mn),new _d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class gr extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xd={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new gr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Aa extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $l{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new Y;class ci{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=An(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ci(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ja extends We{constructor(t=null,e=1,i=1,s,r,o,a,c,l=gn,u=gn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wo=new Y,yd=new Y,Md=new Qt;class oi{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=wo.subVectors(i,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(wo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Md.getNormalMatrix(t),s=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new bs,Sd=new Kt(.5,.5),_r=new Y;class Jl{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=In,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],E=r[12],y=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-o,d-u,p-g,R-E).normalize(),s[1].setComponents(l+o,d+u,p+g,R+E).normalize(),s[2].setComponents(l+a,d+h,p+_,R+y).normalize(),s[3].setComponents(l-a,d-h,p-_,R-y).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,R-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-v).normalize(),e===In)s[5].setComponents(l+c,d+f,p+m,R+v).normalize();else if(e===Or)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Sd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ed extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vc=new Pe,Ra=new Yr,vr=new bs,xr=new Y;class Ql extends cn{constructor(t=new hn,e=new Ed){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;Vc.copy(s).invert(),Ra.copy(t.ray).applyMatrix4(Vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){const m=l.getX(g);xr.fromBufferAttribute(h,m),Hc(xr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)xr.fromBufferAttribute(h,g),Hc(xr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hc(n,t,e,i,s,r,o){const a=Ra.distanceSqToPoint(n);if(a<e){const c=new Y;Ra.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class J_ extends We{constructor(t,e,i,s,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class jr extends We{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class th extends We{constructor(t,e,i=Oi,s,r,o,a=gn,c=gn,l,u=Vs,h=1){if(u!==Vs&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class eh extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xi extends hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const E=p*f-o;for(let y=0;y<l;y++){const v=y*h-r;g.push(v,-E,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const y=E+l*p,v=E+l*(p+1),R=E+1+l*(p+1),x=E+1+l*p;d.push(y,v,x),d.push(v,R,x)}this.setIndex(d),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ks extends hn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new Y,f=new Y,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const E=[],y=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const x=R/e;h.x=-t*Math.cos(s+x*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+x*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(x+v,1-y),E.push(l++)}u.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const y=u[p][E+1],v=u[p][E],R=u[p+1][E],x=u[p+1][E+1];(p!==0||o>0)&&d.push(y,v,x),(p!==i-1||c<Math.PI)&&d.push(v,R,x)}this.setIndex(d),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gc extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Td extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wd extends Kl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ad extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Rd extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Qa="\\[\\]\\.:\\/",Cd=new RegExp("["+Qa+"]","g"),tc="[^"+Qa+"]",Pd="[^"+Qa.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",tc),Ld=/(WCOD+)?/.source.replace("WCOD",Pd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),Nd=new RegExp("^"+Dd+Ld+Ud+Id+"$"),Fd=["material","materials","bones","map"];class Od{constructor(t,e,i){const s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class _e{constructor(t,e,i){this.path=e,this.parsedPath=i||_e.parseTrackName(e),this.node=_e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new _e.Composite(t,e,i):new _e(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){const e=Nd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=_e.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_e.Composite=Od;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Bd extends $l{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Wc=new Pe;class kd{constructor(t,e,i=0,s=1/0){this.ray=new Yr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wc),this}intersectObject(t,e=!0,i=[]){return Ca(t,this,i,e),i.sort(Xc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ca(t[s],this,i,e);return i.sort(Xc),i}}function Xc(n,t){return n.distance-t.distance}function Ca(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ca(r[o],t,e,!0)}}class Yc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class zd extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function qc(n,t,e,i){const s=Vd(i);switch(e){case kl:return n*t;case Wa:return n*t/s.components*s.byteLength;case Xa:return n*t/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case Ya:return n*t*2/s.components*s.byteLength;case zl:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case qa:return n*t*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:case ea:return Math.max(n,16)*Math.max(t,8)/4;case Jo:case ta:return Math.max(n,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xa:case ya:case Ma:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sa:case Ea:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ba:case Ta:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(n){switch(n){case Jn:case Nl:return{byteLength:1,components:1};case ks:case Fl:case qs:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Oi:case Va:case qn:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);function nh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hd(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ff=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,h0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:qd,alphatest_pars_fragment:jd,aomap_fragment:Kd,aomap_pars_fragment:Zd,batching_pars_vertex:$d,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:tf,bsdfs:ef,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:cf,color_fragment:lf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:_f,emissivemap_fragment:vf,emissivemap_pars_fragment:xf,colorspace_fragment:yf,colorspace_pars_fragment:Mf,envmap_fragment:Sf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:bf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:wf,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:Pf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Lf,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:If,lights_pars_begin:Nf,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Gf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Kf,map_fragment:Zf,map_pars_fragment:$f,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:_p,packing:vp,premultiplied_alpha_fragment:xp,project_vertex:yp,dithering_fragment:Mp,dithering_pars_fragment:Sp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Dp,skinnormal_vertex:Lp,specularmap_fragment:Up,specularmap_pars_fragment:Ip,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:kp,uv_pars_vertex:zp,uv_vertex:Vp,worldpos_vertex:Hp,background_vert:Gp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:qp,cube_frag:jp,depth_vert:Kp,depth_frag:Zp,distanceRGBA_vert:$p,distanceRGBA_frag:Jp,equirect_vert:Qp,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:v0,shadow_vert:x0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},Tt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Un={basic:{uniforms:Qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Qe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Qe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Qe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Qe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Qe([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Qe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Qe([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Qe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Qe([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Qe([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Qe([Tt.lights,Tt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Un.physical={uniforms:Qe([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const yr={r:0,b:0,g:0},Ai=new Fn,E0=new Pe;function b0(n,t,e,i,s,r,o){const a=new se(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const R=g(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);const x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===Xr)?(u===void 0&&(u=new Be(new js(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ys(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(x,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ai.copy(v.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(Ai)),u.material.toneMapped=oe.getTransfer(R.colorSpace)!==ge,(h!==R||f!==R.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Be(new xi(2,2),new an({name:"BackgroundMaterial",uniforms:ys(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(R.colorSpace)!==ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(yr,jl(n)),i.buffers.color.setClear(yr.r,yr.g,yr.b,v,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:E}}function T0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(S,L,C,F,N){let U=!1;const O=h(F,C,L);r!==O&&(r=O,l(r.object)),U=d(S,F,C,N),U&&g(S,F,C,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(S,L,C,F),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,C){const F=C.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let U=N[L.id];U===void 0&&(U={},N[L.id]=U);let O=U[F];return O===void 0&&(O=f(c()),U[F]=O),O}function f(S){const L=[],C=[],F=[];for(let N=0;N<e;N++)L[N]=0,C[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,L,C,F){const N=r.attributes,U=L.attributes;let O=0;const j=C.getAttributes();for(const z in j)if(j[z].location>=0){const at=N[z];let dt=U[z];if(dt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function g(S,L,C,F){const N={},U=L.attributes;let O=0;const j=C.getAttributes();for(const z in j)if(j[z].location>=0){let at=U[z];at===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),N[z]=dt,O++}r.attributes=N,r.attributesNum=O,r.index=F}function _(){const S=r.newAttributes;for(let L=0,C=S.length;L<C;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const C=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;C[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),N[S]!==L&&(n.vertexAttribDivisor(S,L),N[S]=L)}function E(){const S=r.newAttributes,L=r.enabledAttributes;for(let C=0,F=L.length;C<F;C++)L[C]!==S[C]&&(n.disableVertexAttribArray(C),L[C]=0)}function y(S,L,C,F,N,U,O){O===!0?n.vertexAttribIPointer(S,L,C,N,U):n.vertexAttribPointer(S,L,C,F,N,U)}function v(S,L,C,F){_();const N=F.attributes,U=C.getAttributes(),O=L.defaultAttributeValues;for(const j in U){const z=U[j];if(z.location>=0){let tt=N[j];if(tt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const at=tt.normalized,dt=tt.itemSize,Q=t.get(tt);if(Q===void 0)continue;const vt=Q.buffer,St=Q.type,yt=Q.bytesPerElement,K=St===n.INT||St===n.UNSIGNED_INT||tt.gpuType===Va;if(tt.isInterleavedBufferAttribute){const W=tt.data,et=W.stride,k=tt.offset;if(W.isInstancedInterleavedBuffer){for(let H=0;H<z.locationSize;H++)p(z.location+H,W.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let H=0;H<z.locationSize;H++)y(z.location+H,dt/z.locationSize,St,at,et*yt,(k+dt/z.locationSize*H)*yt,K)}else{if(tt.isInstancedBufferAttribute){for(let W=0;W<z.locationSize;W++)p(z.location+W,tt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let W=0;W<z.locationSize;W++)m(z.location+W);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let W=0;W<z.locationSize;W++)y(z.location+W,dt/z.locationSize,St,at,dt*yt,dt/z.locationSize*W*yt,K)}}else if(O!==void 0){const at=O[j];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(z.location,at);break;case 3:n.vertexAttrib3fv(z.location,at);break;case 4:n.vertexAttrib4fv(z.location,at);break;default:n.vertexAttrib1fv(z.location,at)}}}}E()}function R(){D();for(const S in i){const L=i[S];for(const C in L){const F=L[C];for(const N in F)u(F[N].object),delete F[N];delete L[C]}delete i[S]}}function x(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const C in L){const F=L[C];for(const N in F)u(F[N].object),delete F[N];delete L[C]}delete i[S.id]}function w(S){for(const L in i){const C=i[L];if(C[S.id]===void 0)continue;const F=C[S.id];for(const N in F)u(F[N].object),delete F[N];delete C[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:x,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function w0(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function A0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Cn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const D=w===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qn&&!D)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:x}}function R0(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new oi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const E=r?0:i,y=E*4;let v=p.clippingState||null;c.value=v,v=u(g,f,y,d);for(let R=0;R!==y;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(h[y]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function C0(n){let t=new WeakMap;function e(o,a){return a===Zo?o.mapping=_s:a===$o&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===$o)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new vd(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const cs=4,jc=[.125,.215,.35,.446,.526,.582],Ui=20,Ao=new wd,Kc=new se;let Ro=null,Co=0,Po=0,Do=!1;const Pi=(1+Math.sqrt(5))/2,os=1/Pi,Zc=[new Y(-Pi,os,0),new Y(Pi,os,0),new Y(-os,0,Pi),new Y(os,0,Pi),new Y(0,Pi,-os),new Y(0,Pi,os),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],P0=new Y;class $c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=P0}=r;Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Co,Po),this._renderer.xr.enabled=Do,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:qs,format:Cn,colorSpace:xs,depthBuffer:!1},s=Jc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=L0(r,t,e)}return s}_compileMaterial(t){const e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,i,s,r){const c=new on(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Kc),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new qr({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new Be(new js,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Kc),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const R=this._cubeSize;Mr(s,v*R,y>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Mr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ao)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Be(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let E=0;for(let w=0;w<Ui;++w){const D=w/_,b=Math.exp(-D*D/2);p.push(b),w===0?E+=b:w<m&&(E+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],R=3*v*(s>y-cs?s-y+cs:0),x=4*(this._cubeSize-v);Mr(e,R,x,3*v,2*v),c.setRenderTarget(e),c.render(h,Ao)}}function D0(n){const t=[],e=[],i=[];let s=n;const r=n-cs+1+jc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-cs?c=jc[o-n+cs-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let x=0;x<d;x++){const w=x%3*2/3-1,D=x>2?0:-1,b=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];E.set(b,_*g*x),y.set(f,m*g*x);const S=[x,x,x,x,x,x];v.set(S,p*g*x)}const R=new hn;R.setAttribute("position",new ln(E,_)),R.setAttribute("uv",new ln(y,m)),R.setAttribute("faceIndex",new ln(v,p)),t.push(R),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jc(n,t,e){const i=new mi(n,t,e);return i.texture.mapping=Xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function L0(n,t,e){const i=new Float32Array(Ui),s=new Y(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Qc(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function tl(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zo||c===$o,u=c===_s||c===vs;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new $c(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new $c(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function N0(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let y=0,v=E.length;y<v;y+=3){const R=E[y+0],x=E[y+1],w=E[y+2];f.push(R,x,x,w,w,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let y=0,v=E.length/3-1;y<v;y+=3){const R=y+0,x=y+1,w=y+2;f.push(R,x,x,w,w,R)}}else return;const m=new(Wl(f)?ql:$a)(f,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function F0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function O0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function B0(n,t,e){const i=new WeakMap,s=new Ce;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const x=new Float32Array(v*R*4*h),w=new Xl(x,v,R,h);w.type=qn,w.needsUpdate=!0;const D=y*4;for(let S=0;S<h;S++){const L=m[S],C=p[S],F=E[S],N=v*R*4*S;for(let U=0;U<L.count;U++){const O=U*D;d===!0&&(s.fromBufferAttribute(L,U),x[N+O+0]=s.x,x[N+O+1]=s.y,x[N+O+2]=s.z,x[N+O+3]=0),g===!0&&(s.fromBufferAttribute(C,U),x[N+O+4]=s.x,x[N+O+5]=s.y,x[N+O+6]=s.z,x[N+O+7]=0),_===!0&&(s.fromBufferAttribute(F,U),x[N+O+8]=s.x,x[N+O+9]=s.y,x[N+O+10]=s.z,x[N+O+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new Kt(v,R)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function k0(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const ih=new We,el=new th(1,1),sh=new Xl,rh=new ed,oh=new Zl,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function ws(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kr(n,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function H0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function G0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function W0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;ol.set(i),n.uniformMatrix2fv(this.addr,!1,ol),ze(e,i)}}function X0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;rl.set(i),n.uniformMatrix3fv(this.addr,!1,rl),ze(e,i)}}function Y0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;sl.set(i),n.uniformMatrix4fv(this.addr,!1,sl),ze(e,i)}}function q0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function j0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function K0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function Z0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function $0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function Q0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function tm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function em(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(el.compareFunction=Gl,r=el):r=ih,e.setTexture2D(t||r,s)}function nm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rh,s)}function im(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||oh,s)}function sm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sh,s)}function rm(n){switch(n){case 5126:return z0;case 35664:return V0;case 35665:return H0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return q0;case 35667:case 35671:return j0;case 35668:case 35672:return K0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return Q0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}function om(n,t){n.uniform1fv(this.addr,t)}function am(n,t){const e=ws(t,this.size,2);n.uniform2fv(this.addr,e)}function cm(n,t){const e=ws(t,this.size,3);n.uniform3fv(this.addr,e)}function lm(n,t){const e=ws(t,this.size,4);n.uniform4fv(this.addr,e)}function hm(n,t){const e=ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function um(n,t){const e=ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dm(n,t){const e=ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fm(n,t){n.uniform1iv(this.addr,t)}function pm(n,t){n.uniform2iv(this.addr,t)}function mm(n,t){n.uniform3iv(this.addr,t)}function gm(n,t){n.uniform4iv(this.addr,t)}function _m(n,t){n.uniform1uiv(this.addr,t)}function vm(n,t){n.uniform2uiv(this.addr,t)}function xm(n,t){n.uniform3uiv(this.addr,t)}function ym(n,t){n.uniform4uiv(this.addr,t)}function Mm(n,t,e){const i=this.cache,s=t.length,r=Kr(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ih,r[o])}function Sm(n,t,e){const i=this.cache,s=t.length,r=Kr(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rh,r[o])}function Em(n,t,e){const i=this.cache,s=t.length,r=Kr(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||oh,r[o])}function bm(n,t,e){const i=this.cache,s=t.length,r=Kr(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sh,r[o])}function Tm(n){switch(n){case 5126:return om;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return bm}}class wm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rm(e.type)}}class Am{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tm(e.type)}}class Rm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function al(n,t){n.seq.push(t),n.map[t.id]=t}function Cm(n,t,e){const i=n.name,s=i.length;for(Lo.lastIndex=0;;){const r=Lo.exec(i),o=Lo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){al(e,l===void 0?new wm(a,n,t):new Am(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Rm(a),al(e,h)),e=h}}}class Dr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cm(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function cl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Pm=37297;let Dm=0;function Lm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ll=new Qt;function Um(n){oe._getMatrix(ll,oe.workingColorSpace,n);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Fr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lm(n.getShaderSource(t),a)}else return r}function Im(n,t){const e=Um(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nm(n,t){let e;switch(t){case fu:e="Linear";break;case pu:e="Reinhard";break;case mu:e="Cineon";break;case gu:e="ACESFilmic";break;case vu:e="AgX";break;case xu:e="Neutral";break;case _u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new Y;function Fm(){oe.getLuminanceCoefficients(Sr);const n=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Bm(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function km(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Is(n){return n!==""}function ul(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(n){return n.replace(zm,Hm)}const Vm=new Map;function Hm(n,t){let e=te[t];if(e===void 0){const i=Vm.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}const Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(n){return n.replace(Gm,Wm)}function Wm(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Xm(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function jm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function Km(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Zm(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Xm(e),l=Ym(e),u=qm(e),h=jm(e),f=Km(e),d=Om(e),g=Bm(r),_=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?te.tonemapping_pars_fragment:"",e.toneMapping!==hi?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),Fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Pa(o),o=ul(o,e),o=dl(o,e),a=Pa(a),a=ul(a,e),a=dl(a,e),o=fl(o),a=fl(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=E+m+o,v=E+p+a,R=cl(s,s.VERTEX_SHADER,y),x=cl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(L){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(x)||"",U=C.trim(),O=F.trim(),j=N.trim();let z=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,x);else{const at=hl(s,R,"vertex"),dt=hl(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+at+`
`+dt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||j==="")&&(tt=!1);tt&&(L.diagnostics={runnable:z,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(R),s.deleteShader(x),D=new Dr(s,_),b=km(s,_)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Pm)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=x,this}let $m=0;class Jm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Qm(t),e.set(t,i)),i}}class Qm{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}}function tg(n,t,e,i,s,r,o){const a=new Za,c=new Jm,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,C,F){const N=C.fog,U=F.geometry,O=b.isMeshStandardMaterial?C.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),z=j&&j.mapping===Xr?j.image.height:null,tt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const at=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=at!==void 0?at.length:0;let Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let vt,St,yt,K;if(tt){const he=Un[tt];vt=he.vertexShader,St=he.fragmentShader}else vt=b.vertexShader,St=b.fragmentShader,c.update(b),yt=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);const W=n.getRenderTarget(),et=n.state.buffers.depth.getReversed(),k=F.isInstancedMesh===!0,H=F.isBatchedMesh===!0,lt=!!b.map,I=!!b.matcap,A=!!j,_t=!!b.aoMap,ct=!!b.lightMap,ot=!!b.bumpMap,ut=!!b.normalMap,kt=!!b.displacementMap,xt=!!b.emissiveMap,It=!!b.metalnessMap,ee=!!b.roughnessMap,Zt=b.anisotropy>0,P=b.clearcoat>0,M=b.dispersion>0,q=b.iridescence>0,nt=b.sheen>0,it=b.transmission>0,Z=Zt&&!!b.anisotropyMap,Nt=P&&!!b.clearcoatMap,mt=P&&!!b.clearcoatNormalMap,Rt=P&&!!b.clearcoatRoughnessMap,Ct=q&&!!b.iridescenceMap,ht=q&&!!b.iridescenceThicknessMap,bt=nt&&!!b.sheenColorMap,Vt=nt&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,Mt=!!b.specularColorMap,qt=!!b.specularIntensityMap,B=it&&!!b.transmissionMap,gt=it&&!!b.thicknessMap,Et=!!b.gradientMap,Ut=!!b.alphaMap,ft=b.alphaTest>0,rt=!!b.alphaHash,Bt=!!b.extensions;let $t=hi;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&($t=n.toneMapping);const Me={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:vt,fragmentShader:St,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:H,batchingColor:H&&F._colorsTexture!==null,instancing:k,instancingColor:k&&F.instanceColor!==null,instancingMorph:k&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:xs,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:I,envMap:A,envMapMode:A&&j.mapping,envMapCubeUVHeight:z,aoMap:_t,lightMap:ct,bumpMap:ot,normalMap:ut,displacementMap:f&&kt,emissiveMap:xt,normalMapObjectSpace:ut&&b.normalMapType===Eu,normalMapTangentSpace:ut&&b.normalMapType===Hl,metalnessMap:It,roughnessMap:ee,anisotropy:Zt,anisotropyMap:Z,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Rt,dispersion:M,iridescence:q,iridescenceMap:Ct,iridescenceThicknessMap:ht,sheen:nt,sheenColorMap:bt,sheenRoughnessMap:Vt,specularMap:Pt,specularColorMap:Mt,specularIntensityMap:qt,transmission:it,transmissionMap:B,thicknessMap:gt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===fs&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ft,alphaHash:rt,combine:b.combine,mapUv:lt&&_(b.map.channel),aoMapUv:_t&&_(b.aoMap.channel),lightMapUv:ct&&_(b.lightMap.channel),bumpMapUv:ot&&_(b.bumpMap.channel),normalMapUv:ut&&_(b.normalMap.channel),displacementMapUv:kt&&_(b.displacementMap.channel),emissiveMapUv:xt&&_(b.emissiveMap.channel),metalnessMapUv:It&&_(b.metalnessMap.channel),roughnessMapUv:ee&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:Nt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Pt&&_(b.specularMap.channel),specularColorMapUv:Mt&&_(b.specularColorMap.channel),specularIntensityMapUv:qt&&_(b.specularIntensityMap.channel),transmissionMapUv:B&&_(b.transmissionMap.channel),thicknessMapUv:gt&&_(b.thicknessMap.channel),alphaMapUv:Ut&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ut||Zt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(lt||Ut),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:et,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ye,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||H)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(E(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function E(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=g[b.type];let L;if(S){const C=Un[S];L=pd.clone(C.uniforms)}else L=b.uniforms;return L}function R(b,S){let L;for(let C=0,F=u.length;C<F;C++){const N=u[C];if(N.cacheKey===S){L=N,++L.usedTimes;break}}return L===void 0&&(L=new Zm(n,S,b,r),u.push(L)),L}function x(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:x,releaseShaderCache:w,programs:u,dispose:D}}function eg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ng(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ml(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||ng),i.length>1&&i.sort(f||ml),s.length>1&&s.sort(f||ml)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ig(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new gl,n.set(i,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function sg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new se};break;case"SpotLight":e={position:new Y,direction:new Y,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function rg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let og=0;function ag(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cg(n){const t=new sg,e=rg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);const s=new Y,r=new Pe,o=new Pe;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,E=0,y=0,v=0,R=0,x=0,w=0;l.sort(ag);for(let b=0,S=l.length;b<S;b++){const L=l[b],C=L.color,F=L.intensity,N=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=C.r*F,h+=C.g*F,f+=C.b*F;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],F);w++}else if(L.isDirectionalLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,z=e.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=L.shadow.matrix,E++}i.directional[d]=O,d++}else if(L.isSpotLight){const O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(C).multiplyScalar(F),O.distance=N,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[_]=O;const j=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,j.updateMatrices(L),L.castShadow&&x++),i.spotLightMatrix[_]=j.matrix,L.castShadow){const z=e.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=U,v++}_++}else if(L.isRectAreaLight){const O=t.get(L);O.color.copy(C).multiplyScalar(F),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=O,m++}else if(L.isPointLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const j=L.shadow,z=e.get(L);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=O,g++}else if(L.isHemisphereLight){const O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(F),O.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==E||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+R-x,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=w,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=E,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=w,i.version=og++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const y=l[p];if(y.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function _l(n){const t=new cg(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lg(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _l(n),t.set(s,[a])):r>=o.length?(a=new _l(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dg(n,t,e){let i=new Jl;const s=new Kt,r=new Kt,o=new Ce,a=new bd({depthPacking:Su}),c=new Td,l={},u=e.maxTextureSize,h={[$n]:Ze,[Ze]:$n,[Ye]:Ye},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let p=this.type;this.render=function(x,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),C=n.state;C.setBlending(li),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const F=p!==Xn&&this.type===Xn,N=p===Xn&&this.type!==Xn;for(let U=0,O=x.length;U<O;U++){const j=x[U],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const tt=z.getFrameExtents();if(s.multiply(tt),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y)),z.map===null||F===!0||N===!0){const dt=this.type!==Xn?{minFilter:gn,magFilter:gn}:{};z.map!==null&&z.map.dispose(),z.map=new mi(s.x,s.y,dt),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const at=z.getViewportCount();for(let dt=0;dt<at;dt++){const Q=z.getViewport(dt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o),z.updateMatrices(j,dt),i=z.getFrustum(),v(w,D,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Xn&&E(z,D),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function E(x,w){const D=t.update(_);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(w,null,D,f,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(w,null,D,d,_,null)}function y(x,w,D,b){let S=null;const L=D.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const C=S.uuid,F=w.uuid;let N=l[C];N===void 0&&(N={},l[C]=N);let U=N[F];U===void 0&&(U=S.clone(),N[F]=U,w.addEventListener("dispose",R)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Xn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const C=n.properties.get(S);C.light=D}return S}function v(x,w,D,b,S){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&S===Xn)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,x.matrixWorld);const F=t.update(x),N=x.material;if(Array.isArray(N)){const U=F.groups;for(let O=0,j=U.length;O<j;O++){const z=U[O],tt=N[z.materialIndex];if(tt&&tt.visible){const at=y(x,tt,b,S);x.onBeforeShadow(n,x,w,D,F,at,z),n.renderBufferDirect(D,null,F,at,x,z),x.onAfterShadow(n,x,w,D,F,at,z)}}}else if(N.visible){const U=y(x,N,b,S);x.onBeforeShadow(n,x,w,D,F,U,null),n.renderBufferDirect(D,null,F,U,x,null),x.onAfterShadow(n,x,w,D,F,U,null)}}const C=x.children;for(let F=0,N=C.length;F<N;F++)v(C[F],w,D,b,S)}function R(x){x.target.removeEventListener("dispose",R);for(const D in l){const b=l[D],S=x.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const fg={[Go]:Wo,[Xo]:jo,[Yo]:Ko,[gs]:qo,[Wo]:Go,[jo]:Xo,[Ko]:Yo,[qo]:gs};function pg(n,t){function e(){let B=!1;const gt=new Ce;let Et=null;const Ut=new Ce(0,0,0,0);return{setMask:function(ft){Et!==ft&&!B&&(n.colorMask(ft,ft,ft,ft),Et=ft)},setLocked:function(ft){B=ft},setClear:function(ft,rt,Bt,$t,Me){Me===!0&&(ft*=$t,rt*=$t,Bt*=$t),gt.set(ft,rt,Bt,$t),Ut.equals(gt)===!1&&(n.clearColor(ft,rt,Bt,$t),Ut.copy(gt))},reset:function(){B=!1,Et=null,Ut.set(-1,0,0,0)}}}function i(){let B=!1,gt=!1,Et=null,Ut=null,ft=null;return{setReversed:function(rt){if(gt!==rt){const Bt=t.get("EXT_clip_control");rt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),gt=rt;const $t=ft;ft=null,this.setClear($t)}},getReversed:function(){return gt},setTest:function(rt){rt?W(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(rt){Et!==rt&&!B&&(n.depthMask(rt),Et=rt)},setFunc:function(rt){if(gt&&(rt=fg[rt]),Ut!==rt){switch(rt){case Go:n.depthFunc(n.NEVER);break;case Wo:n.depthFunc(n.ALWAYS);break;case Xo:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=rt}},setLocked:function(rt){B=rt},setClear:function(rt){ft!==rt&&(gt&&(rt=1-rt),n.clearDepth(rt),ft=rt)},reset:function(){B=!1,Et=null,Ut=null,ft=null,gt=!1}}}function s(){let B=!1,gt=null,Et=null,Ut=null,ft=null,rt=null,Bt=null,$t=null,Me=null;return{setTest:function(he){B||(he?W(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(he){gt!==he&&!B&&(n.stencilMask(he),gt=he)},setFunc:function(he,kn,Dn){(Et!==he||Ut!==kn||ft!==Dn)&&(n.stencilFunc(he,kn,Dn),Et=he,Ut=kn,ft=Dn)},setOp:function(he,kn,Dn){(rt!==he||Bt!==kn||$t!==Dn)&&(n.stencilOp(he,kn,Dn),rt=he,Bt=kn,$t=Dn)},setLocked:function(he){B=he},setClear:function(he){Me!==he&&(n.clearStencil(he),Me=he)},reset:function(){B=!1,gt=null,Et=null,Ut=null,ft=null,rt=null,Bt=null,$t=null,Me=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,y=null,v=null,R=null,x=null,w=new se(0,0,0),D=0,b=!1,S=null,L=null,C=null,F=null,N=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=j>=2);let tt=null,at={};const dt=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),vt=new Ce().fromArray(dt),St=new Ce().fromArray(Q);function yt(B,gt,Et,Ut){const ft=new Uint8Array(4),rt=n.createTexture();n.bindTexture(B,rt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Et;Bt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(gt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return rt}const K={};K[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(gs),ot(!1),ut(vc),W(n.CULL_FACE),_t(li);function W(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function et(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function k(B,gt){return h[B]!==gt?(n.bindFramebuffer(B,gt),h[B]=gt,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=gt),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function H(B,gt){let Et=d,Ut=!1;if(B){Et=f.get(gt),Et===void 0&&(Et=[],f.set(gt,Et));const ft=B.textures;if(Et.length!==ft.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Bt=ft.length;rt<Bt;rt++)Et[rt]=n.COLOR_ATTACHMENT0+rt;Et.length=ft.length,Ut=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(Et)}function lt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const I={[Li]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};I[Zh]=n.MIN,I[$h]=n.MAX;const A={[Jh]:n.ZERO,[Qh]:n.ONE,[tu]:n.SRC_COLOR,[Vo]:n.SRC_ALPHA,[ou]:n.SRC_ALPHA_SATURATE,[su]:n.DST_COLOR,[nu]:n.DST_ALPHA,[eu]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[ru]:n.ONE_MINUS_DST_COLOR,[iu]:n.ONE_MINUS_DST_ALPHA,[au]:n.CONSTANT_COLOR,[cu]:n.ONE_MINUS_CONSTANT_COLOR,[lu]:n.CONSTANT_ALPHA,[hu]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(B,gt,Et,Ut,ft,rt,Bt,$t,Me,he){if(B===li){_===!0&&(et(n.BLEND),_=!1);return}if(_===!1&&(W(n.BLEND),_=!0),B!==qh){if(B!==m||he!==b){if((p!==Li||v!==Li)&&(n.blendEquation(n.FUNC_ADD),p=Li,v=Li),he)switch(B){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}E=null,y=null,R=null,x=null,w.set(0,0,0),D=0,m=B,b=he}return}ft=ft||gt,rt=rt||Et,Bt=Bt||Ut,(gt!==p||ft!==v)&&(n.blendEquationSeparate(I[gt],I[ft]),p=gt,v=ft),(Et!==E||Ut!==y||rt!==R||Bt!==x)&&(n.blendFuncSeparate(A[Et],A[Ut],A[rt],A[Bt]),E=Et,y=Ut,R=rt,x=Bt),($t.equals(w)===!1||Me!==D)&&(n.blendColor($t.r,$t.g,$t.b,Me),w.copy($t),D=Me),m=B,b=!1}function ct(B,gt){B.side===Ye?et(n.CULL_FACE):W(n.CULL_FACE);let Et=B.side===Ze;gt&&(Et=!Et),ot(Et),B.blending===fs&&B.transparent===!1?_t(li):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const Ut=B.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function ut(B){B!==Wh?(W(n.CULL_FACE),B!==L&&(B===vc?n.cullFace(n.BACK):B===Xh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),L=B}function kt(B){B!==C&&(O&&n.lineWidth(B),C=B)}function xt(B,gt,Et){B?(W(n.POLYGON_OFFSET_FILL),(F!==gt||N!==Et)&&(n.polygonOffset(gt,Et),F=gt,N=Et)):et(n.POLYGON_OFFSET_FILL)}function It(B){B?W(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function ee(B){B===void 0&&(B=n.TEXTURE0+U-1),tt!==B&&(n.activeTexture(B),tt=B)}function Zt(B,gt,Et){Et===void 0&&(tt===null?Et=n.TEXTURE0+U-1:Et=tt);let Ut=at[Et];Ut===void 0&&(Ut={type:void 0,texture:void 0},at[Et]=Ut),(Ut.type!==B||Ut.texture!==gt)&&(tt!==Et&&(n.activeTexture(Et),tt=Et),n.bindTexture(B,gt||K[B]),Ut.type=B,Ut.texture=gt)}function P(){const B=at[tt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(B){vt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),vt.copy(B))}function Vt(B){St.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),St.copy(B))}function Pt(B,gt){let Et=l.get(gt);Et===void 0&&(Et=new WeakMap,l.set(gt,Et));let Ut=Et.get(B);Ut===void 0&&(Ut=n.getUniformBlockIndex(gt,B.name),Et.set(B,Ut))}function Mt(B,gt){const Ut=l.get(gt).get(B);c.get(gt)!==Ut&&(n.uniformBlockBinding(gt,Ut,B.__bindingPointIndex),c.set(gt,Ut))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},tt=null,at={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,y=null,v=null,R=null,x=null,w=new se(0,0,0),D=0,b=!1,S=null,L=null,C=null,F=null,N=null,vt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:et,bindFramebuffer:k,drawBuffers:H,useProgram:lt,setBlending:_t,setMaterial:ct,setFlipSided:ot,setCullFace:ut,setLineWidth:kt,setPolygonOffset:xt,setScissorTest:It,activeTexture:ee,bindTexture:Zt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:Ct,texImage3D:ht,updateUBOMapping:Pt,uniformBlockBinding:Mt,texStorage2D:mt,texStorage3D:Rt,texSubImage2D:nt,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Nt,scissor:bt,viewport:Vt,reset:qt}}function mg(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return d?new OffscreenCanvas(P,M):Br("canvas")}function _(P,M,q){let nt=1;const it=Zt(P);if((it.width>q||it.height>q)&&(nt=q/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(nt*it.width),Nt=Math.floor(nt*it.height);h===void 0&&(h=g(Z,Nt));const mt=M?g(Z,Nt):h;return mt.width=Z,mt.height=Nt,mt.getContext("2d").drawImage(P,0,0,Z,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Nt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,M,q,nt,it=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=M;if(M===n.RED&&(q===n.FLOAT&&(Z=n.R32F),q===n.HALF_FLOAT&&(Z=n.R16F),q===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.R8UI),q===n.UNSIGNED_SHORT&&(Z=n.R16UI),q===n.UNSIGNED_INT&&(Z=n.R32UI),q===n.BYTE&&(Z=n.R8I),q===n.SHORT&&(Z=n.R16I),q===n.INT&&(Z=n.R32I)),M===n.RG&&(q===n.FLOAT&&(Z=n.RG32F),q===n.HALF_FLOAT&&(Z=n.RG16F),q===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RG8UI),q===n.UNSIGNED_SHORT&&(Z=n.RG16UI),q===n.UNSIGNED_INT&&(Z=n.RG32UI),q===n.BYTE&&(Z=n.RG8I),q===n.SHORT&&(Z=n.RG16I),q===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),q===n.UNSIGNED_INT&&(Z=n.RGB32UI),q===n.BYTE&&(Z=n.RGB8I),q===n.SHORT&&(Z=n.RGB16I),q===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),q===n.UNSIGNED_INT&&(Z=n.RGBA32UI),q===n.BYTE&&(Z=n.RGBA8I),q===n.SHORT&&(Z=n.RGBA16I),q===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){const Nt=it?Fr:oe.getTransfer(nt);q===n.FLOAT&&(Z=n.RGBA32F),q===n.HALF_FLOAT&&(Z=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Z=Nt===ge?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(P,M){let q;return P?M===null||M===Oi||M===zs?q=n.DEPTH24_STENCIL8:M===qn?q=n.DEPTH32F_STENCIL8:M===ks&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===zs?q=n.DEPTH_COMPONENT24:M===qn?q=n.DEPTH_COMPONENT32F:M===ks&&(q=n.DEPTH_COMPONENT16),q}function R(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function x(P){const M=P.target;M.removeEventListener("dispose",x),D(M),M.isVideoTexture&&u.delete(M)}function w(P){const M=P.target;M.removeEventListener("dispose",w),S(M)}function D(P){const M=i.get(P);if(M.__webglInit===void 0)return;const q=P.source,nt=f.get(q);if(nt){const it=nt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(P),Object.keys(nt).length===0&&f.delete(q)}i.remove(P)}function b(P){const M=i.get(P);n.deleteTexture(M.__webglTexture);const q=P.source,nt=f.get(q);delete nt[M.__cacheKey],o.memory.textures--}function S(P){const M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let it=0;it<M.__webglFramebuffer[nt].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[nt][it]);else n.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[nt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const q=P.textures;for(let nt=0,it=q.length;nt<it;nt++){const Z=i.get(q[nt]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(q[nt])}i.remove(P)}let L=0;function C(){L=0}function F(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function N(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function U(P,M){const q=i.get(P);if(P.isVideoTexture&&It(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function O(P,M){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){K(q,P,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function j(P,M){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){K(q,P,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function z(P,M){const q=i.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}const tt={[Ir]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Nr]:n.MIRRORED_REPEAT},at={[gn]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[Qs]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},dt={[bu]:n.NEVER,[Pu]:n.ALWAYS,[Tu]:n.LESS,[Gl]:n.LEQUAL,[wu]:n.EQUAL,[Cu]:n.GEQUAL,[Au]:n.GREATER,[Ru]:n.NOTEQUAL};function Q(P,M){if(M.type===qn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===io||M.magFilter===Qs||M.magFilter===Yn||M.minFilter===mn||M.minFilter===io||M.minFilter===Qs||M.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,tt[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,tt[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,tt[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,at[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,at[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==Qs&&M.minFilter!==Yn||M.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function vt(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",x));const nt=M.source;let it=f.get(nt);it===void 0&&(it={},f.set(nt,it));const Z=N(M);if(Z!==P.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),it[Z].usedTimes++;const Nt=it[P.__cacheKey];Nt!==void 0&&(it[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(M)),P.__cacheKey=Z,P.__webglTexture=it[Z].texture}return q}function St(P,M,q){return Math.floor(Math.floor(P/q)/M)}function yt(P,M,q,nt){const Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,nt,M.data);else{Z.sort((ht,bt)=>ht.start-bt.start);let Nt=0;for(let ht=1;ht<Z.length;ht++){const bt=Z[Nt],Vt=Z[ht],Pt=bt.start+bt.count,Mt=St(Vt.start,M.width,4),qt=St(bt.start,M.width,4);Vt.start<=Pt+1&&Mt===qt&&St(Vt.start+Vt.count-1,M.width,4)===Mt?bt.count=Math.max(bt.count,Vt.start+Vt.count-bt.start):(++Nt,Z[Nt]=Vt)}Z.length=Nt+1;const mt=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ht=0,bt=Z.length;ht<bt;ht++){const Vt=Z[ht],Pt=Math.floor(Vt.start/4),Mt=Math.ceil(Vt.count/4),qt=Pt%M.width,B=Math.floor(Pt/M.width),gt=Mt,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,qt,B,gt,Et,q,nt,M.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function K(P,M,q){let nt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=n.TEXTURE_3D);const it=vt(P,M),Z=M.source;e.bindTexture(nt,P.__webglTexture,n.TEXTURE0+q);const Nt=i.get(Z);if(Z.version!==Nt.__version||it===!0){e.activeTexture(n.TEXTURE0+q);const mt=oe.getPrimaries(oe.workingColorSpace),Rt=M.colorSpace===ai?null:oe.getPrimaries(M.colorSpace),Ct=M.colorSpace===ai||mt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ht=_(M.image,!1,s.maxTextureSize);ht=ee(M,ht);const bt=r.convert(M.format,M.colorSpace),Vt=r.convert(M.type);let Pt=y(M.internalFormat,bt,Vt,M.colorSpace,M.isVideoTexture);Q(nt,M);let Mt;const qt=M.mipmaps,B=M.isVideoTexture!==!0,gt=Nt.__version===void 0||it===!0,Et=Z.dataReady,Ut=R(M,ht);if(M.isDepthTexture)Pt=v(M.format===Hs,M.type),gt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Pt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ht.width,ht.height,0,bt,Vt,null));else if(M.isDataTexture)if(qt.length>0){B&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,qt[0].width,qt[0].height);for(let ft=0,rt=qt.length;ft<rt;ft++)Mt=qt[ft],B?Et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,bt,Vt,Mt.data):e.texImage2D(n.TEXTURE_2D,ft,Pt,Mt.width,Mt.height,0,bt,Vt,Mt.data);M.generateMipmaps=!1}else B?(gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ht.width,ht.height),Et&&yt(M,ht,bt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Pt,ht.width,ht.height,0,bt,Vt,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,qt[0].width,qt[0].height,ht.depth);for(let ft=0,rt=qt.length;ft<rt;ft++)if(Mt=qt[ft],M.format!==Cn)if(bt!==null)if(B){if(Et)if(M.layerUpdates.size>0){const Bt=qc(Mt.width,Mt.height,M.format,M.type);for(const $t of M.layerUpdates){const Me=Mt.data.subarray($t*Bt/Mt.data.BYTES_PER_ELEMENT,($t+1)*Bt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,$t,Mt.width,Mt.height,1,bt,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ht.depth,bt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Pt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ht.depth,bt,Vt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Pt,Mt.width,Mt.height,ht.depth,0,bt,Vt,Mt.data)}else{B&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,qt[0].width,qt[0].height);for(let ft=0,rt=qt.length;ft<rt;ft++)Mt=qt[ft],M.format!==Cn?bt!==null?B?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,bt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Pt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,bt,Vt,Mt.data):e.texImage2D(n.TEXTURE_2D,ft,Pt,Mt.width,Mt.height,0,bt,Vt,Mt.data)}else if(M.isDataArrayTexture)if(B){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,ht.width,ht.height,ht.depth),Et)if(M.layerUpdates.size>0){const ft=qc(ht.width,ht.height,M.format,M.type);for(const rt of M.layerUpdates){const Bt=ht.data.subarray(rt*ft/ht.data.BYTES_PER_ELEMENT,(rt+1)*ft/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ht.width,ht.height,1,bt,Vt,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Vt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ht.width,ht.height,ht.depth,0,bt,Vt,ht.data);else if(M.isData3DTexture)B?(gt&&e.texStorage3D(n.TEXTURE_3D,Ut,Pt,ht.width,ht.height,ht.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Vt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ht.width,ht.height,ht.depth,0,bt,Vt,ht.data);else if(M.isFramebufferTexture){if(gt)if(B)e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ht.width,ht.height);else{let ft=ht.width,rt=ht.height;for(let Bt=0;Bt<Ut;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Pt,ft,rt,0,bt,Vt,null),ft>>=1,rt>>=1}}else if(qt.length>0){if(B&&gt){const ft=Zt(qt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ft.width,ft.height)}for(let ft=0,rt=qt.length;ft<rt;ft++)Mt=qt[ft],B?Et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,bt,Vt,Mt):e.texImage2D(n.TEXTURE_2D,ft,Pt,bt,Vt,Mt);M.generateMipmaps=!1}else if(B){if(gt){const ft=Zt(ht);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,ft.width,ft.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Vt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Pt,bt,Vt,ht);m(M)&&p(nt),Nt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function W(P,M,q){if(M.image.length!==6)return;const nt=vt(P,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const Z=i.get(it);if(it.version!==Z.__version||nt===!0){e.activeTexture(n.TEXTURE0+q);const Nt=oe.getPrimaries(oe.workingColorSpace),mt=M.colorSpace===ai?null:oe.getPrimaries(M.colorSpace),Rt=M.colorSpace===ai||Nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=M.isCompressedTexture||M.image[0].isCompressedTexture,ht=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let rt=0;rt<6;rt++)!Ct&&!ht?bt[rt]=_(M.image[rt],!0,s.maxCubemapSize):bt[rt]=ht?M.image[rt].image:M.image[rt],bt[rt]=ee(M,bt[rt]);const Vt=bt[0],Pt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),qt=y(M.internalFormat,Pt,Mt,M.colorSpace),B=M.isVideoTexture!==!0,gt=Z.__version===void 0||nt===!0,Et=it.dataReady;let Ut=R(M,Vt);Q(n.TEXTURE_CUBE_MAP,M);let ft;if(Ct){B&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,Vt.width,Vt.height);for(let rt=0;rt<6;rt++){ft=bt[rt].mipmaps;for(let Bt=0;Bt<ft.length;Bt++){const $t=ft[Bt];M.format!==Cn?Pt!==null?B?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,$t.width,$t.height,Pt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,0,0,$t.width,$t.height,Pt,Mt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt,qt,$t.width,$t.height,0,Pt,Mt,$t.data)}}}else{if(ft=M.mipmaps,B&&gt){ft.length>0&&Ut++;const rt=Zt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ht){B?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,bt[rt].width,bt[rt].height,Pt,Mt,bt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,bt[rt].width,bt[rt].height,0,Pt,Mt,bt[rt].data);for(let Bt=0;Bt<ft.length;Bt++){const Me=ft[Bt].image[rt].image;B?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Me.width,Me.height,Pt,Mt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,qt,Me.width,Me.height,0,Pt,Mt,Me.data)}}else{B?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt,Mt,bt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,Pt,Mt,bt[rt]);for(let Bt=0;Bt<ft.length;Bt++){const $t=ft[Bt];B?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,0,0,Pt,Mt,$t.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Bt+1,qt,Pt,Mt,$t.image[rt])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Z.__version=it.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function et(P,M,q,nt,it,Z){const Nt=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),Rt=y(q.internalFormat,Nt,mt,q.colorSpace),Ct=i.get(M),ht=i.get(q);if(ht.__renderTarget=M,!Ct.__hasExternalTextures){const bt=Math.max(1,M.width>>Z),Vt=Math.max(1,M.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Rt,bt,Vt,M.depth,0,Nt,mt,null):e.texImage2D(it,Z,Rt,bt,Vt,0,Nt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),xt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,ht.__webglTexture,0,kt(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,ht.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(P,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){const nt=M.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,Z=v(M.stencilBuffer,it),Nt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=kt(M);xt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,Z,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,P)}else{const nt=M.textures;for(let it=0;it<nt.length;it++){const Z=nt[it],Nt=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),Rt=y(Z.internalFormat,Nt,mt,Z.colorSpace),Ct=kt(M);q&&xt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Rt,M.width,M.height):xt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,Rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(M.depthTexture);nt.__renderTarget=M,(!nt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);const it=nt.__webglTexture,Z=kt(M);if(M.depthTexture.format===Vs)xt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===Hs)xt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function lt(P){const M=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const nt=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){const it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=nt}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const nt=P.texture.mipmaps;nt&&nt.length>0?H(M.__webglFramebuffer[0],P):H(M.__webglFramebuffer,P)}else if(q){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=n.createRenderbuffer(),k(M.__webglDepthbuffer[nt],P,!1);else{const it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{const nt=P.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),k(M.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function I(P,M,q){const nt=i.get(P);M!==void 0&&et(nt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&lt(P)}function A(P){const M=P.texture,q=i.get(P),nt=i.get(M);P.addEventListener("dispose",w);const it=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Nt=it.length>1;if(Nt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=M.version,o.memory.textures++),Z){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)q.__webglFramebuffer[mt][Rt]=n.createFramebuffer()}else q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)q.__webglFramebuffer[mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let mt=0,Rt=it.length;mt<Rt;mt++){const Ct=i.get(it[mt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Rt=it[mt];q.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);const Ct=r.convert(Rt.format,Rt.colorSpace),ht=r.convert(Rt.type),bt=y(Rt.internalFormat,Ct,ht,Rt.colorSpace,P.isXRRenderTarget===!0),Vt=kt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,bt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),k(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(n.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)et(q.__webglFramebuffer[mt][Rt],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Rt);else et(q.__webglFramebuffer[mt],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,Rt=it.length;mt<Rt;mt++){const Ct=it[mt],ht=i.get(Ct);let bt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),Q(bt,Ct),et(q.__webglFramebuffer,P,Ct,n.COLOR_ATTACHMENT0+mt,bt,0),m(Ct)&&p(bt)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),Q(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)et(q.__webglFramebuffer[Rt],P,M,n.COLOR_ATTACHMENT0,mt,Rt);else et(q.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,mt,0);m(M)&&p(mt),e.unbindTexture()}P.depthBuffer&&lt(P)}function _t(P){const M=P.textures;for(let q=0,nt=M.length;q<nt;q++){const it=M[q];if(m(it)){const Z=E(P),Nt=i.get(it).__webglTexture;e.bindTexture(Z,Nt),p(Z),e.unbindTexture()}}}const ct=[],ot=[];function ut(P){if(P.samples>0){if(xt(P)===!1){const M=P.textures,q=P.width,nt=P.height;let it=n.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(P),mt=M.length>1;if(mt)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ct]);const ht=i.get(M[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,q,nt,0,0,q,nt,it,n.NEAREST),c===!0&&(ct.length=0,ot.length=0,ct.push(n.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(Z),ot.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ct]);const ht=i.get(M[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function kt(P){return Math.min(s.maxSamples,P.samples)}function xt(P){const M=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(P){const M=o.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function ee(P,M){const q=P.colorSpace,nt=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==xs&&q!==ai&&(oe.getTransfer(q)===ge?(nt!==Cn||it!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=I,this.setupRenderTarget=A,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=xt}function gg(n,t){function e(i,s=ai){let r;const o=oe.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Ha)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ol)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nl)return n.BYTE;if(i===Fl)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Va)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===qs)return n.HALF_FLOAT;if(i===kl)return n.ALPHA;if(i===zl)return n.RGB;if(i===Cn)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Wa)return n.RED;if(i===Xa)return n.RED_INTEGER;if(i===Vl)return n.RG;if(i===Ya)return n.RG_INTEGER;if(i===qa)return n.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===Qo||i===ta||i===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===na||i===ia||i===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===na||i===ia)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ra||i===oa||i===aa||i===ca||i===la||i===ha||i===ua||i===da||i===fa||i===pa||i===ma||i===ga||i===_a||i===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ra)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===la)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ha)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ga)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xa||i===ya||i===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xa)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sa||i===Ea||i===ba||i===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new eh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new an({vertexShader:_g,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends Gi{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new xg,p={},E=e.getContextAttributes();let y=null,v=null;const R=[],x=[],w=new Kt;let D=null;const b=new on;b.viewport=new Ce;const S=new on;S.viewport=new Ce;const L=[b,S],C=new Rd;let F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let W=R[K];return W===void 0&&(W=new To,R[K]=W),W.getTargetRaySpace()},this.getControllerGrip=function(K){let W=R[K];return W===void 0&&(W=new To,R[K]=W),W.getGripSpace()},this.getHand=function(K){let W=R[K];return W===void 0&&(W=new To,R[K]=W),W.getHandSpace()};function U(K){const W=x.indexOf(K.inputSource);if(W===-1)return;const et=R[W];et!==void 0&&(et.update(K.inputSource,K.frame,l||o),et.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let K=0;K<R.length;K++){const W=x[K];W!==null&&(x[K]=null,R[K].disconnect(W))}F=null,N=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(y),d=null,f=null,h=null,s=null,v=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,k=null,H=null;E.depth&&(H=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=E.stencil?Hs:Vs,k=E.stencil?zs:Oi);const lt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new mi(f.textureWidth,f.textureHeight,{format:Cn,type:Jn,depthTexture:new th(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new mi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let W=0;W<K.removed.length;W++){const et=K.removed[W],k=x.indexOf(et);k>=0&&(x[k]=null,R[k].disconnect(et))}for(let W=0;W<K.added.length;W++){const et=K.added[W];let k=x.indexOf(et);if(k===-1){for(let lt=0;lt<R.length;lt++)if(lt>=x.length){x.push(et),k=lt;break}else if(x[lt]===null){x[lt]=et,k=lt;break}if(k===-1)break}const H=R[k];H&&H.connect(et)}}const z=new Y,tt=new Y;function at(K,W,et){z.setFromMatrixPosition(W.matrixWorld),tt.setFromMatrixPosition(et.matrixWorld);const k=z.distanceTo(tt),H=W.projectionMatrix.elements,lt=et.projectionMatrix.elements,I=H[14]/(H[10]-1),A=H[14]/(H[10]+1),_t=(H[9]+1)/H[5],ct=(H[9]-1)/H[5],ot=(H[8]-1)/H[0],ut=(lt[8]+1)/lt[0],kt=I*ot,xt=I*ut,It=k/(-ot+ut),ee=It*-ot;if(W.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ee),K.translateZ(It),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),H[10]===-1)K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Zt=I+It,P=A+It,M=kt-ee,q=xt+(k-ee),nt=_t*A/P*Zt,it=ct*A/P*Zt;K.projectionMatrix.makePerspective(M,q,nt,it,Zt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,W){W===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(W.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let W=K.near,et=K.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(et=m.depthFar)),C.near=S.near=b.near=W,C.far=S.far=b.far=et,(F!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,N=C.far),C.layers.mask=K.layers.mask|6,b.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;const k=K.parent,H=C.cameras;dt(C,k);for(let lt=0;lt<H.length;lt++)dt(H[lt],k);H.length===2?at(C,b,S):C.projectionMatrix.copy(b.projectionMatrix),Q(K,C,k)};function Q(K,W,et){et===null?K.matrix.copy(W.matrixWorld):(K.matrix.copy(et.matrixWorld),K.matrix.invert(),K.matrix.multiply(W.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(W.projectionMatrix),K.projectionMatrixInverse.copy(W.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(K){return p[K]};let vt=null;function St(K,W){if(u=W.getViewerPose(l||o),g=W,u!==null){const et=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let k=!1;et.length!==C.cameras.length&&(C.cameras.length=0,k=!0);for(let A=0;A<et.length;A++){const _t=et[A];let ct=null;if(d!==null)ct=d.getViewport(_t);else{const ut=h.getViewSubImage(f,_t);ct=ut.viewport,A===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let ot=L[A];ot===void 0&&(ot=new on,ot.layers.enable(A),ot.viewport=new Ce,L[A]=ot),ot.matrix.fromArray(_t.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(_t.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),A===0&&(C.matrix.copy(ot.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),k===!0&&C.cameras.push(ot)}const H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const A=h.getDepthInformation(et[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(H&&H.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let A=0;A<et.length;A++){const _t=et[A].camera;if(_t){let ct=p[_t];ct||(ct=new eh,p[_t]=ct);const ot=h.getCameraImage(_t);ct.sourceTexture=ot}}}}for(let et=0;et<R.length;et++){const k=x[et],H=R[et];k!==null&&H!==void 0&&H.update(k,W,l||o)}vt&&vt(K,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}const yt=new nh;yt.setAnimationLoop(St),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}}const Ri=new Fn,Mg=new Pe;function Sg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jl(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),y=E.envMap,v=E.envMapRotation;y&&(m.envMap.value=y,Ri.copy(v),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Ri)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Eg(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){const v=y.program;i.uniformBlockBinding(E,v)}function l(E,y){let v=s[E.id];v===void 0&&(g(E),v=u(E),s[E.id]=v,E.addEventListener("dispose",m));const R=y.program;i.updateUBOMapping(E,R);const x=t.render.frame;r[E.id]!==x&&(f(E),r[E.id]=x)}function u(E){const y=h();E.__bindingPointIndex=y;const v=n.createBuffer(),R=E.__size,x=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const y=s[E.id],v=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let x=0,w=v.length;x<w;x++){const D=Array.isArray(v[x])?v[x]:[v[x]];for(let b=0,S=D.length;b<S;b++){const L=D[b];if(d(L,x,b,R)===!0){const C=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let U=0;U<F.length;U++){const O=F[U],j=_(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,C+N,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,y,v,R){const x=E.value,w=y+"_"+v;if(R[w]===void 0)return typeof x=="number"||typeof x=="boolean"?R[w]=x:R[w]=x.clone(),!0;{const D=R[w];if(typeof x=="number"||typeof x=="boolean"){if(D!==x)return R[w]=x,!0}else if(D.equals(x)===!1)return D.copy(x),!0}return!1}function g(E){const y=E.uniforms;let v=0;const R=16;for(let w=0,D=y.length;w<D;w++){const b=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,L=b.length;S<L;S++){const C=b[S],F=Array.isArray(C.value)?C.value:[C.value];for(let N=0,U=F.length;N<U;N++){const O=F[N],j=_(O),z=v%R,tt=z%j.boundary,at=z+tt;v+=tt,at!==0&&R-at<j.storage&&(v+=R-at),C.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=j.storage}}}const x=v%R;return x>0&&(v+=R-x),E.__size=v,E.__cache={},this}function _(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){const y=E.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class ah{constructor(t={}){const{canvas:e=ju(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=rn;let x=0,w=0,D=null,b=-1,S=null;const L=new Ce,C=new Ce;let F=null;const N=new se(0);let U=0,O=e.width,j=e.height,z=1,tt=null,at=null;const dt=new Ce(0,0,O,j),Q=new Ce(0,0,O,j);let vt=!1;const St=new Jl;let yt=!1,K=!1;const W=new Pe,et=new Y,k=new Ce,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function I(){return D===null?z:1}let A=i;function _t(T,G){return e.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",ft,!1),A===null){const G="webgl2";if(A=_t(G,T),A===null)throw _t(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ct,ot,ut,kt,xt,It,ee,Zt,P,M,q,nt,it,Z,Nt,mt,Rt,Ct,ht,bt,Vt,Pt,Mt,qt;function B(){ct=new I0(A),ct.init(),Pt=new gg(A,ct),ot=new A0(A,ct,t,Pt),ut=new pg(A,ct),ot.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),kt=new O0(A),xt=new eg,It=new mg(A,ct,ut,xt,ot,Pt,kt),ee=new C0(v),Zt=new U0(v),P=new Hd(A),Mt=new T0(A,P),M=new N0(A,P,kt,Mt),q=new k0(A,M,P,kt),ht=new B0(A,ot,It),mt=new R0(xt),nt=new tg(v,ee,Zt,ct,ot,Mt,mt),it=new Sg(v,xt),Z=new ig,Nt=new lg(ct),Ct=new b0(v,ee,Zt,ut,q,d,c),Rt=new dg(v,q,ot),qt=new Eg(A,kt,ot,ut),bt=new w0(A,ct,kt),Vt=new F0(A,ct,kt),kt.programs=nt.programs,v.capabilities=ot,v.extensions=ct,v.properties=xt,v.renderLists=Z,v.shadowMap=Rt,v.state=ut,v.info=kt}B();const gt=new yg(v,A);this.xr=gt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(O,j,!1))},this.getSize=function(T){return T.set(O,j)},this.setSize=function(T,G,$=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,j=G,e.width=Math.floor(T*z),e.height=Math.floor(G*z),$===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(O*z,j*z).floor()},this.setDrawingBufferSize=function(T,G,$){O=T,j=G,z=$,e.width=Math.floor(T*$),e.height=Math.floor(G*$),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,G,$,J){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,G,$,J),ut.viewport(L.copy(dt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Q)},this.setScissor=function(T,G,$,J){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,G,$,J),ut.scissor(C.copy(Q).multiplyScalar(z).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){ut.setScissorTest(vt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,$=!0){let J=0;if(T){let X=!1;if(D!==null){const pt=D.texture.format;X=pt===qa||pt===Ya||pt===Xa}if(X){const pt=D.texture.type,wt=pt===Jn||pt===Oi||pt===ks||pt===zs||pt===Ha||pt===Ga,Ot=Ct.getClearColor(),Dt=Ct.getClearAlpha(),Xt=Ot.r,jt=Ot.g,Ht=Ot.b;wt?(g[0]=Xt,g[1]=jt,g[2]=Ht,g[3]=Dt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Xt,_[1]=jt,_[2]=Ht,_[3]=Dt,A.clearBufferiv(A.COLOR,0,_))}else J|=A.COLOR_BUFFER_BIT}G&&(J|=A.DEPTH_BUFFER_BIT),$&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ct.dispose(),Z.dispose(),Nt.dispose(),xt.dispose(),ee.dispose(),Zt.dispose(),q.dispose(),Mt.dispose(),qt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Dn),gt.removeEventListener("sessionend",dc),Mi.stop()};function Et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=kt.autoReset,G=Rt.enabled,$=Rt.autoUpdate,J=Rt.needsUpdate,X=Rt.type;B(),kt.autoReset=T,Rt.enabled=G,Rt.autoUpdate=$,Rt.needsUpdate=J,Rt.type=X}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function rt(T){const G=T.target;G.removeEventListener("dispose",rt),Bt(G)}function Bt(T){$t(T),xt.remove(T)}function $t(T){const G=xt.get(T).programs;G!==void 0&&(G.forEach(function($){nt.releaseProgram($)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,$,J,X,pt){G===null&&(G=H);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Ot=Bh(T,G,$,J,X);ut.setMaterial(J,wt);let Dt=$.index,Xt=1;if(J.wireframe===!0){if(Dt=M.getWireframeAttribute($),Dt===void 0)return;Xt=2}const jt=$.drawRange,Ht=$.attributes.position;let ie=jt.start*Xt,me=(jt.start+jt.count)*Xt;pt!==null&&(ie=Math.max(ie,pt.start*Xt),me=Math.min(me,(pt.start+pt.count)*Xt)),Dt!==null?(ie=Math.max(ie,0),me=Math.min(me,Dt.count)):Ht!=null&&(ie=Math.max(ie,0),me=Math.min(me,Ht.count));const Re=me-ie;if(Re<0||Re===1/0)return;Mt.setup(X,J,Ot,$,Dt);let Te,ye=bt;if(Dt!==null&&(Te=P.get(Dt),ye=Vt,ye.setIndex(Te)),X.isMesh)J.wireframe===!0?(ut.setLineWidth(J.wireframeLinewidth*I()),ye.setMode(A.LINES)):ye.setMode(A.TRIANGLES);else if(X.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),ut.setLineWidth(Gt*I()),X.isLineSegments?ye.setMode(A.LINES):X.isLineLoop?ye.setMode(A.LINE_LOOP):ye.setMode(A.LINE_STRIP)}else X.isPoints?ye.setMode(A.POINTS):X.isSprite&&ye.setMode(A.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Gt=X._multiDrawStarts,we=X._multiDrawCounts,re=X._multiDrawCount,un=Dt?P.get(Dt).bytesPerElement:1,Yi=xt.get(J).currentProgram.getUniforms();for(let dn=0;dn<re;dn++)Yi.setValue(A,"_gl_DrawID",dn),ye.render(Gt[dn]/un,we[dn])}else if(X.isInstancedMesh)ye.renderInstances(ie,Re,X.count);else if($.isInstancedBufferGeometry){const Gt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,we=Math.min($.instanceCount,Gt);ye.renderInstances(ie,Re,we)}else ye.render(ie,Re)};function Me(T,G,$){T.transparent===!0&&T.side===Ye&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Js(T,G,$),T.side=$n,T.needsUpdate=!0,Js(T,G,$),T.side=Ye):Js(T,G,$)}this.compile=function(T,G,$=null){$===null&&($=T),p=Nt.get($),p.init(G),y.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const J=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){const Ot=pt[wt];Me(Ot,$,X),J.add(Ot)}else Me(pt,$,X),J.add(pt)}),p=y.pop(),J},this.compileAsync=function(T,G,$=null){const J=this.compile(T,G,$);return new Promise(X=>{function pt(){if(J.forEach(function(wt){xt.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){X(T);return}setTimeout(pt,10)}ct.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let he=null;function kn(T){he&&he(T)}function Dn(){Mi.stop()}function dc(){Mi.start()}const Mi=new nh;Mi.setAnimationLoop(kn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(T){he=T,gt.setAnimationLoop(T),T===null?Mi.stop():Mi.start()},gt.addEventListener("sessionstart",Dn),gt.addEventListener("sessionend",dc),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(G),G=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,G,D),p=Nt.get(T,y.length),p.init(G),y.push(p),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),St.setFromProjectionMatrix(W,In,G.reversedDepth),K=this.localClippingEnabled,yt=mt.init(this.clippingPlanes,K),m=Z.get(T,E.length),m.init(),E.push(m),gt.enabled===!0&&gt.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&eo(pt,G,-1/0,v.sortObjects)}eo(T,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,at),lt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,lt&&Ct.addToRenderList(m,T),this.info.render.frame++,yt===!0&&mt.beginShadows();const $=p.state.shadowsArray;Rt.render($,T,G),yt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(p.setupLights(),G.isArrayCamera){const pt=G.cameras;if(X.length>0)for(let wt=0,Ot=pt.length;wt<Ot;wt++){const Dt=pt[wt];pc(J,X,T,Dt)}lt&&Ct.render(T);for(let wt=0,Ot=pt.length;wt<Ot;wt++){const Dt=pt[wt];fc(m,T,Dt,Dt.viewport)}}else X.length>0&&pc(J,X,T,G),lt&&Ct.render(T),fc(m,T,G);D!==null&&w===0&&(It.updateMultisampleRenderTarget(D),It.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(v,T,G),Mt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],yt===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function eo(T,G,$,J){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||St.intersectsSprite(T)){J&&k.setFromMatrixPosition(T.matrixWorld).applyMatrix4(W);const wt=q.update(T),Ot=T.material;Ot.visible&&m.push(T,wt,Ot,$,k.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||St.intersectsObject(T))){const wt=q.update(T),Ot=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),k.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),k.copy(wt.boundingSphere.center)),k.applyMatrix4(T.matrixWorld).applyMatrix4(W)),Array.isArray(Ot)){const Dt=wt.groups;for(let Xt=0,jt=Dt.length;Xt<jt;Xt++){const Ht=Dt[Xt],ie=Ot[Ht.materialIndex];ie&&ie.visible&&m.push(T,wt,ie,$,k.z,Ht)}}else Ot.visible&&m.push(T,wt,Ot,$,k.z,null)}}const pt=T.children;for(let wt=0,Ot=pt.length;wt<Ot;wt++)eo(pt[wt],G,$,J)}function fc(T,G,$,J){const X=T.opaque,pt=T.transmissive,wt=T.transparent;p.setupLightsView($),yt===!0&&mt.setGlobalState(v.clippingPlanes,$),J&&ut.viewport(L.copy(J)),X.length>0&&$s(X,G,$),pt.length>0&&$s(pt,G,$),wt.length>0&&$s(wt,G,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function pc(T,G,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new mi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?qs:Jn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const pt=p.state.transmissionRenderTarget[J.id],wt=J.viewport||L;pt.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Dt=v.getActiveCubeFace(),Xt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(N),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),lt&&Ct.render($);const jt=v.toneMapping;v.toneMapping=hi;const Ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),yt===!0&&mt.setGlobalState(v.clippingPlanes,J),$s(T,$,J),It.updateMultisampleRenderTarget(pt),It.updateRenderTargetMipmap(pt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let me=0,Re=G.length;me<Re;me++){const Te=G[me],ye=Te.object,Gt=Te.geometry,we=Te.material,re=Te.group;if(we.side===Ye&&ye.layers.test(J.layers)){const un=we.side;we.side=Ze,we.needsUpdate=!0,mc(ye,$,J,Gt,we,re),we.side=un,we.needsUpdate=!0,ie=!0}}ie===!0&&(It.updateMultisampleRenderTarget(pt),It.updateRenderTargetMipmap(pt))}v.setRenderTarget(Ot,Dt,Xt),v.setClearColor(N,U),Ht!==void 0&&(J.viewport=Ht),v.toneMapping=jt}function $s(T,G,$){const J=G.isScene===!0?G.overrideMaterial:null;for(let X=0,pt=T.length;X<pt;X++){const wt=T[X],Ot=wt.object,Dt=wt.geometry,Xt=wt.group;let jt=wt.material;jt.allowOverride===!0&&J!==null&&(jt=J),Ot.layers.test($.layers)&&mc(Ot,G,$,Dt,jt,Xt)}}function mc(T,G,$,J,X,pt){T.onBeforeRender(v,G,$,J,X,pt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(v,G,$,J,T,pt),X.transparent===!0&&X.side===Ye&&X.forceSinglePass===!1?(X.side=Ze,X.needsUpdate=!0,v.renderBufferDirect($,G,J,X,T,pt),X.side=$n,X.needsUpdate=!0,v.renderBufferDirect($,G,J,X,T,pt),X.side=Ye):v.renderBufferDirect($,G,J,X,T,pt),T.onAfterRender(v,G,$,J,X,pt)}function Js(T,G,$){G.isScene!==!0&&(G=H);const J=xt.get(T),X=p.state.lights,pt=p.state.shadowsArray,wt=X.state.version,Ot=nt.getParameters(T,X.state,pt,G,$),Dt=nt.getProgramCacheKey(Ot);let Xt=J.programs;J.environment=T.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(T.isMeshStandardMaterial?Zt:ee).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",rt),Xt=new Map,J.programs=Xt);let jt=Xt.get(Dt);if(jt!==void 0){if(J.currentProgram===jt&&J.lightsStateVersion===wt)return _c(T,Ot),jt}else Ot.uniforms=nt.getUniforms(T),T.onBeforeCompile(Ot,v),jt=nt.acquireProgram(Ot,Dt),Xt.set(Dt,jt),J.uniforms=Ot.uniforms;const Ht=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=mt.uniform),_c(T,Ot),J.needsLights=zh(T),J.lightsStateVersion=wt,J.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=jt,J.uniformsList=null,jt}function gc(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function _c(T,G){const $=xt.get(T);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Bh(T,G,$,J,X){G.isScene!==!0&&(G=H),It.resetTextureUnits();const pt=G.fog,wt=J.isMeshStandardMaterial?G.environment:null,Ot=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xs,Dt=(J.isMeshStandardMaterial?Zt:ee).get(J.envMap||wt),Xt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,me=!!$.morphAttributes.color;let Re=hi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Te=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ye=Te!==void 0?Te.length:0,Gt=xt.get(J),we=p.state.lights;if(yt===!0&&(K===!0||T!==S)){const $e=T===S&&J.id===b;mt.setState(J,T,$e)}let re=!1;J.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==we.state.version||Gt.outputColorSpace!==Ot||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Dt||J.fog===!0&&Gt.fog!==pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==jt||Gt.morphTargets!==Ht||Gt.morphNormals!==ie||Gt.morphColors!==me||Gt.toneMapping!==Re||Gt.morphTargetsCount!==ye)&&(re=!0):(re=!0,Gt.__version=J.version);let un=Gt.currentProgram;re===!0&&(un=Js(J,G,X));let Yi=!1,dn=!1,Rs=!1;const Ae=un.getUniforms(),vn=Gt.uniforms;if(ut.useProgram(un.program)&&(Yi=!0,dn=!0,Rs=!0),J.id!==b&&(b=J.id,dn=!0),Yi||S!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(A,"projectionMatrix",T.projectionMatrix),Ae.setValue(A,"viewMatrix",T.matrixWorldInverse);const nn=Ae.map.cameraPosition;nn!==void 0&&nn.setValue(A,et.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&Ae.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ae.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,dn=!0,Rs=!0)}if(X.isSkinnedMesh){Ae.setOptional(A,X,"bindMatrix"),Ae.setOptional(A,X,"bindMatrixInverse");const $e=X.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ae.setValue(A,"boneTexture",$e.boneTexture,It))}X.isBatchedMesh&&(Ae.setOptional(A,X,"batchingTexture"),Ae.setValue(A,"batchingTexture",X._matricesTexture,It),Ae.setOptional(A,X,"batchingIdTexture"),Ae.setValue(A,"batchingIdTexture",X._indirectTexture,It),Ae.setOptional(A,X,"batchingColorTexture"),X._colorsTexture!==null&&Ae.setValue(A,"batchingColorTexture",X._colorsTexture,It));const xn=$.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ht.update(X,$,un),(dn||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Ae.setValue(A,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(vn.envMap.value=Dt,vn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),dn&&(Ae.setValue(A,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&kh(vn,Rs),pt&&J.fog===!0&&it.refreshFogUniforms(vn,pt),it.refreshMaterialUniforms(vn,J,z,j,p.state.transmissionRenderTarget[T.id]),Dr.upload(A,gc(Gt),vn,It)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Dr.upload(A,gc(Gt),vn,It),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ae.setValue(A,"center",X.center),Ae.setValue(A,"modelViewMatrix",X.modelViewMatrix),Ae.setValue(A,"normalMatrix",X.normalMatrix),Ae.setValue(A,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const $e=J.uniformsGroups;for(let nn=0,no=$e.length;nn<no;nn++){const Si=$e[nn];qt.update(Si,un),qt.bind(Si,un)}}return un}function kh(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function zh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,G,$){const J=xt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),xt.get(T.texture).__webglTexture=G,xt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const $=xt.get(T);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const Vh=A.createFramebuffer();this.setRenderTarget=function(T,G=0,$=0){D=T,x=G,w=$;let J=!0,X=null,pt=!1,wt=!1;if(T){const Dt=xt.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(Dt.__webglFramebuffer===void 0)It.setupRenderTarget(T);else if(Dt.__hasExternalTextures)It.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ht=T.depthTexture;if(Dt.__boundDepthTexture!==Ht){if(Ht!==null&&xt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(T)}}const Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const jt=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?X=jt[G][$]:X=jt[G],pt=!0):T.samples>0&&It.useMultisampledRTT(T)===!1?X=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[$]:X=jt,L.copy(T.viewport),C.copy(T.scissor),F=T.scissorTest}else L.copy(dt).multiplyScalar(z).floor(),C.copy(Q).multiplyScalar(z).floor(),F=vt;if($!==0&&(X=Vh),ut.bindFramebuffer(A.FRAMEBUFFER,X)&&J&&ut.drawBuffers(T,X),ut.viewport(L),ut.scissor(C),ut.setScissorTest(F),pt){const Dt=xt.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,$)}else if(wt){const Dt=G;for(let Xt=0;Xt<T.textures.length;Xt++){const jt=xt.get(T.textures[Xt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Xt,jt.__webglTexture,$,Dt)}}else if(T!==null&&$!==0){const Dt=xt.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Dt.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(T,G,$,J,X,pt,wt,Ot=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){ut.bindFramebuffer(A.FRAMEBUFFER,Dt);try{const Xt=T.textures[Ot],jt=Xt.format,Ht=Xt.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-J&&$>=0&&$<=T.height-X&&(T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ot),A.readPixels(G,$,J,X,Pt.convert(jt),Pt.convert(Ht),pt))}finally{const Xt=D!==null?xt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,G,$,J,X,pt,wt,Ot=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt)if(G>=0&&G<=T.width-J&&$>=0&&$<=T.height-X){ut.bindFramebuffer(A.FRAMEBUFFER,Dt);const Xt=T.textures[Ot],jt=Xt.format,Ht=Xt.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.bufferData(A.PIXEL_PACK_BUFFER,pt.byteLength,A.STREAM_READ),T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ot),A.readPixels(G,$,J,X,Pt.convert(jt),Pt.convert(Ht),0);const me=D!==null?xt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,me);const Re=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ku(A,Re,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,pt),A.deleteBuffer(ie),A.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,$=0){const J=Math.pow(2,-$),X=Math.floor(T.image.width*J),pt=Math.floor(T.image.height*J),wt=G!==null?G.x:0,Ot=G!==null?G.y:0;It.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,$,0,0,wt,Ot,X,pt),ut.unbindTexture()};const Hh=A.createFramebuffer(),Gh=A.createFramebuffer();this.copyTextureToTexture=function(T,G,$=null,J=null,X=0,pt=null){pt===null&&(X!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let wt,Ot,Dt,Xt,jt,Ht,ie,me,Re;const Te=T.isCompressedTexture?T.mipmaps[pt]:T.image;if($!==null)wt=$.max.x-$.min.x,Ot=$.max.y-$.min.y,Dt=$.isBox3?$.max.z-$.min.z:1,Xt=$.min.x,jt=$.min.y,Ht=$.isBox3?$.min.z:0;else{const xn=Math.pow(2,-X);wt=Math.floor(Te.width*xn),Ot=Math.floor(Te.height*xn),T.isDataArrayTexture?Dt=Te.depth:T.isData3DTexture?Dt=Math.floor(Te.depth*xn):Dt=1,Xt=0,jt=0,Ht=0}J!==null?(ie=J.x,me=J.y,Re=J.z):(ie=0,me=0,Re=0);const ye=Pt.convert(G.format),Gt=Pt.convert(G.type);let we;G.isData3DTexture?(It.setTexture3D(G,0),we=A.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(It.setTexture2DArray(G,0),we=A.TEXTURE_2D_ARRAY):(It.setTexture2D(G,0),we=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,G.unpackAlignment);const re=A.getParameter(A.UNPACK_ROW_LENGTH),un=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Yi=A.getParameter(A.UNPACK_SKIP_PIXELS),dn=A.getParameter(A.UNPACK_SKIP_ROWS),Rs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Te.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Te.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Xt),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ht);const Ae=T.isDataArrayTexture||T.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const xn=xt.get(T),$e=xt.get(G),nn=xt.get(xn.__renderTarget),no=xt.get($e.__renderTarget);ut.bindFramebuffer(A.READ_FRAMEBUFFER,nn.__webglFramebuffer),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,no.__webglFramebuffer);for(let Si=0;Si<Dt;Si++)Ae&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,X,Ht+Si),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(G).__webglTexture,pt,Re+Si)),A.blitFramebuffer(Xt,jt,wt,Ot,ie,me,wt,Ot,A.DEPTH_BUFFER_BIT,A.NEAREST);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||xt.has(T)){const xn=xt.get(T),$e=xt.get(G);ut.bindFramebuffer(A.READ_FRAMEBUFFER,Hh),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,Gh);for(let nn=0;nn<Dt;nn++)Ae?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xn.__webglTexture,X,Ht+nn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,xn.__webglTexture,X),vn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Re+nn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,$e.__webglTexture,pt),X!==0?A.blitFramebuffer(Xt,jt,wt,Ot,ie,me,wt,Ot,A.COLOR_BUFFER_BIT,A.NEAREST):vn?A.copyTexSubImage3D(we,pt,ie,me,Re+nn,Xt,jt,wt,Ot):A.copyTexSubImage2D(we,pt,ie,me,Xt,jt,wt,Ot);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else vn?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(we,pt,ie,me,Re,wt,Ot,Dt,ye,Gt,Te.data):G.isCompressedArrayTexture?A.compressedTexSubImage3D(we,pt,ie,me,Re,wt,Ot,Dt,ye,Te.data):A.texSubImage3D(we,pt,ie,me,Re,wt,Ot,Dt,ye,Gt,Te):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,pt,ie,me,wt,Ot,ye,Gt,Te.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,pt,ie,me,Te.width,Te.height,ye,Te.data):A.texSubImage2D(A.TEXTURE_2D,pt,ie,me,wt,Ot,ye,Gt,Te);A.pixelStorei(A.UNPACK_ROW_LENGTH,re),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,un),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Yi),A.pixelStorei(A.UNPACK_SKIP_ROWS,dn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Rs),pt===0&&G.generateMipmaps&&A.generateMipmap(we),ut.unbindTexture()},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&It.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?It.setTextureCube(T,0):T.isData3DTexture?It.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?It.setTexture2DArray(T,0):It.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){x=0,w=0,D=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const vl={type:"change"},nc={type:"start"},ch={type:"end"},Er=new Yr,xl=new oi,bg=Math.cos(70*qu.DEG2RAD),Ne=new Y,sn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uo=1e-6;class Tg extends zd{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Bi,this._lastTargetPosition=new Y,this._quat=new Bi().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yc,this._sphericalDelta=new Yc,this._scale=1,this._panOffset=new Y,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new Y,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ag.bind(this),this._onPointerDown=wg.bind(this),this._onPointerUp=Rg.bind(this),this._onContextMenu=Ng.bind(this),this._onMouseWheel=Dg.bind(this),this._onKeyDown=Lg.bind(this),this._onTouchStart=Ug.bind(this),this._onTouchMove=Ig.bind(this),this._onMouseDown=Cg.bind(this),this._onMouseMove=Pg.bind(this),this._interceptControlDown=Fg.bind(this),this._interceptControlUp=Og.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vl),this.update(),this.state=ve.NONE}update(t=null){const e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),s<-Math.PI?s+=sn:s>Math.PI&&(s-=sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ne.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new Y(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Er.origin.copy(this.object.position),Er.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Er.direction))<bg?this.object.lookAt(this.target):(xl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Er.intersectPlane(xl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uo||this._lastTargetPosition.distanceToSquared(this.target)>Uo?(this.dispatchEvent(vl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?sn/60*this.autoRotateSpeed*t:sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ne.copy(s).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function wg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ag(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Rg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ch),this.state=ve.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cg(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ve.DOLLY;break;case ds.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ve.ROTATE}break;case ds.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(nc)}function Pg(n){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Dg(n){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(n.preventDefault(),this.dispatchEvent(nc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ch))}function Lg(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ug(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ve.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ve.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(nc)}function Ig(n){switch(this._trackPointer(n),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ve.NONE}}function Ng(n){this.enabled!==!1&&n.preventDefault()}function Fg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Og(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Bg={upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',add:'<path d="M4 12h16M12 4v16"/>',sound:'<path d="M3 10v4m4.5-7v10M12 4v16m4.5-13v10m4.5-7v4"/>',mute:'<path d="M3 10v4m4.5-7v10M12 4v16m5-10 5 5m0-5-5 5"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',left:'<path d="M14.8 5.7 8.4 12l6.4 6.3"/>',right:'<path d="m9.2 5.7 6.4 6.3-6.4 6.3"/>',back:'<path d="M21 12H3m7-7-7 7 7 7"/>',arrow:'<path d="M2 12h19m-6-6 6 6-6 6"/>',arrowout:'<path d="M5 19 19 5M6 5h13v13"/>',book:'<path d="M12 6.1Q7.9 3.4 2.5 5v14Q7.7 17.5 12 20q4.3-2.5 9.5-1V5Q16 3.4 12 6.1Zm0 0V20"/>',cube:'<path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 10L3 7m9 5 9-5m-9 5v10"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',home:'<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-7h4v7"/>',photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 5-4 3.3 2.6 4.2-5 5.5 6.7"/>',camera:'<path d="M3 7h4l1.8-3h6.4L17 7h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',help:'<circle cx="12" cy="12" r="9.3"/><path d="M9 9a3.1 3.1 0 1 1 4.8 2.5C12.5 12.3 12 12.8 12 14m0 3v.2"/>',way:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',reset:'<path d="M4 11a8 8 0 1 1 2 6M4 5v6h6"/>',play:'<path d="M7 4v16l13-8Z" fill="currentColor" stroke="none"/>',pause:'<path stroke-width="3.6" d="M8.5 5v14m7-14v14"/>',download:'<path d="M12 3v13m5-5-5 5-5-5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',tune:'<path d="M4 7h4m4 0h8M4 17h9m4 0h3"/><circle cx="10" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',eye:'<path d="M2 12s3.3-7 10-7 10 7 10 7-3.3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3.1"/>',hidden:'<path d="M2 12s3.3 6 10 6 10-6 10-6M5 16l-2 2m16-2 2 2m-9 0v3M2 3l20 18"/>',mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>',diamond:'<path d="M12 1c1.4 7.8 3.2 9.6 11 11-7.8 1.4-9.6 3.2-11 11C10.6 15.2 8.8 13.4 1 12 8.8 10.6 10.6 8.8 12 1Z" fill="currentColor" stroke="none"/>',read:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',stop:'<rect x="5" y="5" width="14" height="14" fill="currentColor" stroke="none" rx="2"/>',check:'<path d="m4 12 5 5L20 6"/>'},pe=(n,t=21)=>'<svg class="icon" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Bg[n]||"")+"</svg>",kg=`<svg viewBox="0 0 56 56" fill="currentColor" aria-hidden="true">
  <path d="M48 14C35-4 9 2 3 22-2 37 10 54 28 53 44 53 55 38 51 26 52 39 40 50 28 49 15 49 5 37 8 25 13 5 35 2 48 14Z"/>
  <path d="M7 35C1 17 25 1 40 14 50 22 44 38 31 37 20 36 20 23 29 22 23 24 25 32 31 32 41 32 42 20 35 16 25 9 7 18 7 35Z"/>
  <path d="M12 23C3 44 35 58 48 34 41 42 28 44 20 38 14 34 13 28 17 21 20 16 25 15 29 15 21 13 15 17 12 23Z"/>
  <path d="M49 7c.6 6.9 2.3 8.4 7 9-5 1-6.2 2.2-7 9-.9-6.6-2-8-7-9 4.6-.6 6.1-2 7-9Z"/>
  </svg>`;function zg(n,t,e,i,s){n.innerHTML=`
    <div class="object-stage">
      <div class="object-frame"><canvas aria-label="可旋转的建筑模型" tabindex="0"></canvas></div>
      <div class="object-tools">
        <button data-spin aria-pressed="false"></button>
        <button data-reset title="复位" aria-label="复位">${pe("reset",17)}</button>
        <button data-shot title="保存透明背景的建筑图片" aria-label="拍摄建筑">${pe("camera",18)}</button>
      </div>
    </div>
    <article>
      <p class="kicker">星月夜　 /　 环看建筑</p>
      <h2 id="sheetTitle"></h2>
      <div class="pieces" role="group" aria-label="选择建筑">${t.map((H,lt)=>`<button data-piece="${lt}" aria-pressed="false">${H.name}</button>`).join("")}</div>
      <p class="object-hint"></p>
      <div class="object-adjust">
        <label>笔触厚度<output></output><input type="range" data-thick min="0" max="195" value="${i}"></label>
        <label>侧光角度<output></output><input type="range" data-angle min="-150" max="150" value="${s}"></label>
      </div>
      <div class="object-compare">
        <button data-press aria-pressed="false" title="按住 B 暂时把厚度归零">按住对比</button>
        <button data-sweep aria-pressed="false">${pe("sun",16)} 扫光</button>
      </div>
      <button data-export hidden>${pe("download",18)} 导出建筑模型 · GLB</button>
      <p class="object-guide"></p>
      <p class="object-status" role="status"></p>
    </article>`;const r=H=>n.querySelector(H),o=r("[data-spin]"),a=r("[data-sweep]"),c=r("[data-press]"),l=r("canvas"),u=r("[data-thick]"),h=r("[data-angle]"),f=r(".object-status"),[d,g]=Array.from(n.querySelectorAll("output")),_=Array.from(n.querySelectorAll("[data-piece]")),m=matchMedia("(pointer:coarse)").matches;r(".object-guide").textContent=m?"单指旋转　·　双指移动或缩放":"拖动旋转　·　滚轮缩放　·　右键平移";const p=new AbortController,E={signal:p.signal},y=matchMedia("(prefers-reduced-motion: reduce)").matches,v=new ah({canvas:l,alpha:!0,antialias:!0,powerPreference:"high-performance"});v.setClearColor(0,0);const R=new on(32,1,.025,155),x=new Tg(R,l);x.enableDamping=!y,x.dampingFactor=.105,x.minPolarAngle=.04,x.maxPolarAngle=Math.PI*.54,x.autoRotateSpeed=.84,x.rotateSpeed=.69,x.panSpeed=.73,x.zoomToCursor=!0;const w=r(".object-frame");let D,b=t[e],S=0,L=0,C=0,F=0,N=0,U=!1,O=!1,j=!0;function z(H){x.autoRotate=H,o.setAttribute("aria-pressed",String(H)),o.innerHTML=pe(H?"pause":"play",16)+(H?"暂停旋转":"自动旋转")}function tt(H){O=H,H&&(N=Math.asin(+h.value/150)),a.setAttribute("aria-pressed",String(H)),a.innerHTML=pe(H?"pause":"sun",16)+(H?"暂停":"扫光")}function at(){const H=U?0:+u.value;d.textContent=H+"%",g.textContent=h.value+"°",D?.adjust?.(1,H/100),D?.light?.(+h.value*Math.PI/180),j=!0}function dt(H){U!==H&&(U=H,c.textContent=H?"松开还原":"按住对比",c.setAttribute("aria-pressed",String(H)),at())}function Q(){D&&(D.frame(F,R),v.render(D.scene,R),j=!1)}function vt(){const H=Math.max(1,w.clientWidth),lt=Math.max(1,w.clientHeight);R.aspect=H/lt,R.updateProjectionMatrix();const I=Math.min(2,devicePixelRatio,Math.sqrt(248e4/(H*lt)));v.setPixelRatio(I),v.setSize(H,lt,!1),R.userData.height=lt*I;const A=Math.min(1,H/lt)*Math.tan(R.fov*Math.PI/360),_t=b.size*1.06/Math.sin(Math.atan(A));S&&R.position.sub(x.target).multiplyScalar(_t/S).add(x.target),S=_t,x.minDistance=b.size*.57,x.maxDistance=S*2.15,x.maxTargetRadius=b.size*.92,j=!0}function St(){const H=x.autoRotate;x.autoRotate=!1,x.enableDamping=!1,x.update(0),x.cursor.set(...b.centre),x.target.copy(x.cursor),R.position.setFromSphericalCoords(S,e?1.145:1.243,b.bearing).add(x.target),R.lookAt(x.target),x.update(0),x.enableDamping=!y,x.autoRotate=H,Q()}function yt(H){const lt=t[H].create();D?.dispose(),D=lt,b=t[H],e=H,r("#sheetTitle").textContent=b.name,r(".object-hint").textContent=b.hint,f.textContent="",_.forEach((I,A)=>I.setAttribute("aria-pressed",String(H===A))),vt(),at(),St()}function K(H){if(C=requestAnimationFrame(K),document.hidden)return;const lt=L?Math.min(.06,(H-L)/1e3):0;L=H,F+=y?0:lt,O&&(N+=lt*.61,h.value=String(Math.round(Math.sin(N)*150)),at()),(x.update(lt)||j)&&Q()}function W(H,lt,I=b.name){if(p.signal.aborted)return;const A=document.createElement("a");A.href=URL.createObjectURL(H),A.download="入画-星月夜-"+I+lt,A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),2e4)}const et=new ResizeObserver(vt);function k(){cancelAnimationFrame(C),p.abort(),et.disconnect(),x.dispose(),D?.dispose(),D=void 0,v.dispose(),v.forceContextLoss()}try{_.forEach((I,A)=>I.onclick=()=>{A!==e&&yt(A)}),o.onclick=()=>z(!x.autoRotate),a.onclick=()=>tt(!O),r("[data-reset]").onclick=St,r("[data-shot]").onclick=()=>{const I=b.name;Q(),l.toBlob(A=>{A&&W(A,".png",I)},"image/png")};const H=r("[data-export]");H.hidden=!1,H.onclick=async()=>{if(!D?.exportGLB)return;dt(!1);const I=b.name,A=H.innerHTML;H.disabled=!0,H.textContent="正在生成立体笔触…",f.textContent="";try{const _t=await D.exportGLB();W(_t,".glb",I)}catch(_t){console.error(_t),f.textContent="模型生成失败，请重试。"}finally{H.disabled=!1,H.innerHTML=A}},u.oninput=at,h.oninput=()=>{tt(!1),at()},c.onpointerdown=I=>{I.button||!I.isPrimary||(c.setPointerCapture(I.pointerId),dt(!0))},c.oncontextmenu=I=>I.preventDefault();for(const I of["pointerup","pointercancel","lostpointercapture","blur"])c.addEventListener(I,()=>dt(!1));const lt=I=>I.code==="KeyB"||I.target===c&&(I.code==="Enter"||I.code==="Space");return window.addEventListener("keydown",I=>{if(!(I.metaKey||I.ctrlKey||I.altKey)&&(lt(I)&&(I.preventDefault(),dt(!0)),I.target===l)){if(I.code==="KeyR"){St();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(I.code))return;I.preventDefault(),z(!1);const A=R.position.clone().sub(x.target);I.code==="ArrowLeft"||I.code==="ArrowRight"?A.applyAxisAngle(new Y(0,1,0),I.code==="ArrowLeft"?-.12:.12):A.multiplyScalar(I.code==="ArrowUp"?.91:1.09),R.position.copy(x.target).add(A),x.update(0),j=!0}},E),window.addEventListener("keyup",I=>{lt(I)&&dt(!1)},E),window.addEventListener("blur",()=>dt(!1),E),l.addEventListener("webglcontextlost",I=>{I.preventDefault(),n.closest("dialog")?.close()},E),x.addEventListener("start",()=>z(!1)),z(!y),et.observe(w),yt(e),C=requestAnimationFrame(K),k}catch(H){throw k(),H}}function lh(){let e=891403;function i(){return e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296}const s=new Float32Array(589824),r=new Float32Array(589824),{min:o,max:a,sqrt:c,abs:l,sin:u,cos:h,floor:f}=Math;for(let g=0;g<589824;g++)s[g]=.062+i()*.029,r[g]=.5+i()*.084;for(let g=0;g<3;g++){const _=[250,440,510][g];for(let m=0;m<_;m++){const p=i()*768,E=i()*768,y=(.52+i()*.87)*[112,74,52][g],v=(.42+i()*.94)*[37,22,13][g],R=(i()-.5)*1.32,x=(i()-.5)*(.51+g*.19)+.11*u(p*.017),w=h(x),D=u(x),b=i()*.85+.075,S=(.13+i()*.225)*(g===2?.85:1),L=i()*7,C=v*(1.15+i()*1.29),F=(i()-.5)*.45,N=(i()-.5)*.3,U=Math.ceil(y*1.25+l(D*v)*2),O=Math.ceil(v*1.86+l(D*y)*1.14);for(let j=-O;j<=O;j++){const z=(f(E)+j+768)%768*768;for(let tt=-U;tt<=U;tt++){const at=(tt*w+j*D)/y;if(l(at)>1.16)continue;const dt=(j*w-tt*D)/v-R*(at*at-.3)-F*at-.062*u(5*at+L);if(l(dt)>1.28)continue;const Q=at+.046*u(dt*6.3+L)+.023*u(dt*27+L)+N*dt;if(l(Q)>1)continue;const vt=dt/(.43+.55*c(1-Q*Q)+.092*u(3*Q+L));if(l(vt)>1)continue;const St=o((1-l(Q))*3.2,1-l(vt)),yt=o(1,St*8),K=.064*u(C*dt+L)+.036*h(C*dt*1.73+1.8*Q)+.045*u(14*vt+L),W=a(0,1-l(St-.112)*7.65)**2,et=.53+.38*c(1-vt*vt)+.275*W+.065*u(9*Q+L)-.135*Q,k=S*(et+K+i()*.023),H=z+(f(p)+tt+768)%768;s[H]+=yt*(k-s[H]*.45),r[H]+=yt*.88*(b+K*.75-r[H])}}}}const d=new Uint8Array(589824*4);for(let g=0;g<768;g++){const _=(g+768-1)%768*768,m=(g+1)%768*768;for(let p=0;p<768;p++){const E=p+g*768,y=s[g*768+(p+1)%768]-s[g*768+(p+768-1)%768],v=s[m+p]-s[_+p];d[E*4]=o(255,a(0,s[E]*342)),d[E*4+1]=o(255,a(0,r[E]*255)),d[E*4+2]=o(255,a(0,128+y*694)),d[E*4+3]=o(255,a(0,128+v*694))}}return{data:d,size:768}}let hh,Io;function kr(){return Io||(Io=new Promise(n=>{let t;const e="data:text/javascript,"+encodeURIComponent("const ink=("+lh.toString()+")();postMessage(ink,[ink.data.buffer])"),i=()=>{t?.terminate(),n()};try{t=new Worker(e),t.onmessage=s=>{hh=s.data,i()},t.onerror=i}catch{i()}})),Io}function Vg(){const{data:n,size:t}=hh??=lh(),e=new Ja(n,t,t);return e.wrapS=e.wrapT=Ir,e.generateMipmaps=!0,e.magFilter=mn,e.minFilter=Yn,e.anisotropy=4,e.needsUpdate=!0,e}const ic=`
uniform sampler2D relief;
uniform float body;
uniform float azimuth;
varying vec2 brushUV;
varying vec3 point3;
varying vec3 normal3;
vec3 impasto(vec3 base,vec2 coords,float gain){
  vec4 paintDab=texture2D(relief,coords);
  vec3 n=normalize(normal3);
  vec3 ex=dFdx(point3),ey=dFdy(point3);
  vec2 ux=dFdx(coords),uy=dFdy(coords);
  vec3 udir=(ex*uy.y-ey*ux.y)*sign(ux.x*uy.y-ux.y*uy.x);
  vec3 vdir=(ey*ux.x-ex*uy.x)*sign(ux.x*uy.y-ux.y*uy.x);
  udir*=inversesqrt(max(1.e-16,dot(udir,udir)));
  vdir*=inversesqrt(max(1.e-16,dot(vdir,vdir)));
  vec2 gradient=(paintDab.ba-.502)*gain;
  vec3 facets=cross(ex,ey);
  facets*=inversesqrt(max(dot(facets,facets),1.e-23));
  facets*=sign(dot(facets,n));
  vec3 raised=normalize(mix(n,facets,min(.29,body*.25))-gradient.x*udir-gradient.y*vdir);
  vec3 V=normalize(cameraPosition-point3);
  vec3 L=normalize(vec3(sin(azimuth),.62,cos(azimuth))+.26*V);
  vec3 H=normalize(V+L);
  float grazing=1.-abs(dot(n,V));
  float light=dot(raised,L)-dot(n,L);
  float spec=pow(max(0.,dot(raised,H)),27.);
  float shine=spec*(.262+.212*grazing)+max(light,0.)*.135;
  // Grazing light catches raised pigment and throws short, soft shadows on neighbouring strokes.
  vec2 toLight=vec2(dot(udir,L),dot(vdir,L));
  vec2 delta=toLight*.003;
  float lip=max(texture2D(relief,coords+delta).r-.037,texture2D(relief,coords+delta*2.4).r-.086);
  float trough=clamp((lip-paintDab.r)*gain,0.,.77);
  float lightOcclusion=max(0.,1.-trough*.58);
  float response=clamp(body*.96,0.,1.);
  float pigment=paintDab.g-.5,high=paintDab.r-.52;
  vec3 col=base*(1.+.43*pigment+high*.37+.49*light);
  col+=vec3(.058,.025,-.045)*pigment;
  col+=shine*vec3(.94,.934,.861)*(.65+.35*min(1.,length(base)*2.));
  return max(mix(base*(1.+.21*pigment),col*lightOcclusion,response),.0);
}
`,uh=`
// Coherent in world space so a window and its wall bend together.
uniform float wobble;
vec3 crooked(vec3 p){
  vec3 q=vec3(
    .026*sin(p.y*4.27+p.x*.79)+.017*sin(p.z*7.43+p.y*2.2),
    .029*sin(p.x*3.15+p.z*2.26)+.017*cos(p.z*4.63-p.y)+.009*sin(10.4*p.x+2.*p.z),
    .024*cos(p.x*5.21-p.y*1.7)+.025*sin(p.y*2.4+p.z)
  );
  return p+q*wobble;
}
`,{sin:V,cos:st,abs:Jt,pow:yl,sqrt:dh,PI:le,min:ue,max:be,exp:Da}=Math,Yt=le*2,Lt=(n,t=0,e=1)=>be(t,ue(e,n)),xe=(n,t,e)=>n+(t-n)*e,Zr=n=>Lt(n)**2*(3-2*Lt(n)),Wt=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Ie=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],zt=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Hg=n=>Math.hypot(...n),Ns=(n,t=1)=>zt(n,t/(Hg(n)||1)),No=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Xe=(n,t,e)=>[xe(n[0],t[0],e),xe(n[1],t[1],e),xe(n[2],t[2],e)],ae=(n,t,e)=>[V(n)*e,t,-st(n)*e],Se=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255],Nn=(n,t=1)=>zt(typeof n=="number"?Se(n):n,t);function yi(n){const t=(e=0,i=1)=>{n=n+1831565813|0;let s=Math.imul(n^n>>>15,1|n);return s=s+Math.imul(s^s>>>7,61|s)^s,xe(e,i,((s^s>>>14)>>>0)/4294967296)};return t.state=()=>n,t}class Gg{texture;pixels;w=850;h;constructor(t){this.texture=new We(t),this.texture.needsUpdate=!0,this.texture.flipY=!1,this.texture.anisotropy=4,this.texture.wrapS=this.texture.wrapT=Nr;const e=document.createElement("canvas");e.width=this.w;const i=t instanceof HTMLImageElement?t.naturalWidth/t.naturalHeight:t.width/t.height;this.h=e.height=Math.round(this.w/i);const s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,e.width,e.height),this.pixels=s.getImageData(0,0,e.width,e.height).data}sample(t,e){const i=4*((Lt(e)*(this.h-1)|0)*this.w+(Lt(t)*(this.w-1)|0));return[this.pixels[i]/255,this.pixels[i+1]/255,this.pixels[i+2]/255]}}const fh=`
uniform vec3 mist;
uniform float fog;
varying float dist;
vec3 air(vec3 c){
  float amount=1.-exp(-pow(max(0.,dist-5.)*fog,1.6));
  return mix(c,mist,amount*.82);
}
`,ph=`
uniform float tick;
vec3 breeze(vec2 origin,float amount){
  float sway=sin(origin.x*.78+origin.y*.45+tick*1.3)
    +.5*sin(origin.x*2.7+tick*2.15-origin.y*.72);
  return vec3(1.,0.,.23)*sway*amount;
}
`,Wg=uh+ph+`
uniform sampler2D relief;
uniform float body;
attribute vec2 bUV;
attribute vec4 paintNormal;
varying vec2 brushUV;
varying vec3 point3,normal3;
attribute vec3 pigment;
attribute float weight;
attribute float deposit;
#ifdef WIND_SURFACES
attribute vec3 stem;
#endif
varying vec3 shade;
varying float dist;
varying vec2 st;
varying float factor;
void main(){
  shade=pigment; st=uv;factor=weight;
  brushUV=bUV;
  point3=position;normal3=paintNormal.xyz;
  if(paintNormal.w>0.){
    float ridge=texture2D(relief,bUV).r;
    float height=paintNormal.w*body*(ridge-.27);
    // The painted facets sit on the same underlying field as the wall.
    // Bury their tips and the entire facet at zero thickness.
    if(deposit>0.)height+=deposit*body-.012;
    point3+=paintNormal.xyz*height;
  }
  #ifdef WIND_SURFACES
    if(stem.z!=0.)point3+=breeze(stem.xy,stem.z);
  #endif
  point3=crooked(point3);
  vec4 pos=modelViewMatrix*vec4(point3,1.);
  dist=length(pos.xyz);
  gl_Position=projectionMatrix*pos;
}`,Xg=ic+`
uniform sampler2D paint;
varying vec3 shade;
varying vec2 st;
varying float factor;
`+fh+`
void main(){
  vec3 original=texture2D(paint,st).rgb;
  float value=dot(original,vec3(.25,.6,.15));
  float relief=clamp((dFdx(value)-dFdy(value))*.52,-.095,.12);
  vec3 col=mix(shade*(.85+value*.35),original,abs(factor));
  if(factor<0.) col=shade*(.61+value*.86)+.1*(original-vec3(value));
  col+=relief*(.36+.44*abs(factor));
  if(dot(normal3,normal3)>.01)col=impasto(col,brushUV,1.42*body);
  gl_FragColor=vec4(air(col),1.);
}`,Yg=uh+ph+`
uniform float body;
attribute vec3 root,axis,side,pigment;
attribute vec4 params;
varying vec3 shade;
varying vec2 coords;
varying float dist,seed;
void main(){
  float t=position.x, k=position.y;
  float hump=4.*t*(1.-t);
  seed=params.z;
  float shape=.185+.815*sqrt(hump);
  float warp=(.10*sin(6.283*t+seed*37.)+params.x)*hump;
  float w=length(side);
  vec3 n=cross(axis,side);
  vec3 normalDir=n*inversesqrt(max(1e-12,dot(n,n)));
  vec3 local=axis*t+side*(k*shape*.5+warp)+normalDir*(1.-k*k)*w*.205*hump*body;
  local+=axis*(.033*k*sin(27.*seed+3.*t));
  vec3 origin=root+local;
  if(params.y!=0.){
    origin+=breeze(root.xz,params.y*mix(t*t,1.,params.w));
  }
  vec4 pos=modelViewMatrix*vec4(params.w<-.5 ? origin+cameraPosition*.964 : crooked(origin),1.);
  dist=params.w<-.5 ? 0. : length(pos.xyz);
  gl_Position=projectionMatrix*pos;
  coords=vec2(t,k);
  shade=pigment*(.935+.115*t+.06*hump*(1.-k*k)-.048*k);
}`,qg=`
uniform sampler2D relief;
uniform float body;
uniform float azimuth;
varying vec3 shade;
varying vec2 coords;
varying float seed;
`+fh+`
void main(){
  float t=coords.x,k=coords.y;
  float s=k+.07*sin(7.*t+seed*23.)+.045*sin(3.*t);
  float glint=sin(s*19.+seed*38.)*.056+sin(s*42.-t*2.)*.046+sin(s*81.+seed*16.)*.028;
  float grainShade=(glint+.055*sin(s*6.-t*.8))*(1.-smoothstep(.015,.38,fwidth(k)));
  float thick=1.-smoothstep(.07,.65,fwidth(k));
  float ridge=.16*exp(-pow(abs(k+.68)*7.,2.))+.14*sin(k*4.);
  vec3 c=shade*(1.+grainShade*1.08+ridge*thick)+(.045+.045*thick)*smoothstep(.65,.96,-k);
  vec4 fibre=texture2D(relief,vec2(t*.28+seed*3.,s*.047+seed));
  float gleam=(fibre.b-.5)*sin(azimuth)+(fibre.a-.5)*cos(azimuth);
  c*=1.+thick*(.23*(fibre.g-.5)+.24*(fibre.r-.5)+gleam*.56*body);
  c+=max(0.,gleam)*.128*body*thick;
  if(abs(k)>.81+fibre.r*.38&&thick>.3)discard;
  gl_FragColor=vec4(air(c),1.);
}`,jg=`
attribute vec3 pigment;
attribute vec3 params;
varying vec3 shade;
varying float intensity;
uniform float tick;
uniform float resolution;
void main(){
  float seed=params.z;
  vec3 p=position+(params.y<-.5?cameraPosition*.964:vec3(0.));
  p+=max(0.,params.y)*vec3(sin(seed*34.+tick*.37),cos(seed*92.-tick*.53),cos(seed*32.+tick*.31));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(params.x*resolution/max(0.05,-v.z),1.,384.);
  shade=pigment;
  intensity=.81+.19*sin(seed*63.+tick*(.9+seed));
  if(params.y>0.)intensity*=smoothstep(.25,1.2,-v.z);
}`,Kg=`
varying vec3 shade;
varying float intensity;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  float glow=pow(max(0.,1.-r),2.3)+.12*exp(-7.*r);
  gl_FragColor=vec4(shade,glow*intensity);
}`;function mh(n,t,e=!0){const i=new Map,s=new Y,r=new Y;for(let o=0;o<n.length;o+=t){s.fromArray(n,o);const a=t===16&&n[o+15]<-.5,c=t===13?3.5:Math.max(Math.abs(s.x),Math.abs(s.z))>32?24:7,l=a?"sky":e?c+":"+Math.floor(s.x/c)+":"+Math.floor(s.z/c):"study";let u=i.get(l);if(u||(u={offsets:[],box:new Wi,dome:a},i.set(l,u)),u.offsets.push(o),!a)if(t===16){const h=(.9+Jt(n[o+12]))*r.fromArray(n,o+6).length()+Jt(n[o+13])*1.65+.14;r.fromArray(n,o+3),u.box.expandByPoint(s.addScaledVector(r,-.04).addScalar(-h)),u.box.expandByPoint(s.addScalar(2*h)),u.box.expandByPoint(s.addScaledVector(r,1.08)),u.box.expandByPoint(s.addScalar(-2*h))}else{const h=n[o+7]+n[o+8]*1.4+n[o+9]*2.7;u.box.expandByPoint(s.addScalar(-h)),u.box.expandByPoint(s.addScalar(2*h))}}return Array.from(i.values(),({offsets:o,box:a,dome:c})=>{const l=new Float32Array(o.length*t);for(let h=0;h<o.length;h++){const f=o[h];for(let d=0;d<t;d++)l[h*t+d]=n[f+d]}const u=new Ad;return u.instanceCount=o.length,c||(u.boundingSphere=a.getBoundingSphere(new bs)),{g:u,data:new Bd(l,t),dome:c,box:a}})}class Xs{scene=new Aa;pal;rand;readSeed;uniforms;pos=[];colors=[];uv=[];bump=[];normals=[];weight=[];deposits=[];indices=[];cuts=[0];endSurface(){this.scene.background!==null&&this.cuts[this.cuts.length-1]!==this.indices.length&&this.cuts.push(this.indices.length)}brush=[];halos=[];cleanups=[];windSpans=[];anim=[];boxes=[];floor=()=>0;speed=3.8;limit=26;ceiling=15;fov=64;constructor(t,e,i,s=5){this.pal=new Gg(t);const r=yi(s);this.rand=r,this.readSeed=r.state,this.scene.background=new se().setRGB(...Se(e));const o=Vg();this.onDispose(()=>o.dispose()),this.uniforms={relief:{value:o},wobble:{value:1},body:{value:1.12},azimuth:{value:-.825},paint:{value:this.pal.texture},mist:{value:new Y(...Se(e))},fog:{value:i},tick:{value:0},resolution:{value:900}}}sample(t,e){return this.pal.sample(t,e)}color(t,e=.85,i=1.16){return Nn(t[this.rand(0,t.length)|0],this.rand(e,i))}vertex({p:t,c:e,u:i=0,v:s=0,m:r=0,brush:o=[0,0],normal:a=[0,0,0],depth:c=.08,deposit:l=0}){return this.deposits.push(l),this.bump.push(...o),this.normals.push(...a,c),this.pos.push(...t),this.colors.push(...e),this.uv.push(i,s),this.weight.push(r),this.weight.length-1}grid(t,e,i){const s=this.weight.length;for(let r=0;r<=e;r++)for(let o=0;o<=t;o++)if(this.vertex(i(o/t,r/e)),r<e&&o<t){const a=s+r*(t+1)+o,c=a+t+1;this.indices.push(a,c,a+1,a+1,c,c+1)}}onStem(t,e,i){const s=this.weight.length;i(),this.windSpans.push([s,this.weight.length,t,e])}daub(t,e,i,s){this.grid(4,7,(r,o)=>{const a=r*2-1,c=.026+.94*o+.017*V(a*5.9+s)+.014*a*st(s+5*o),l=V(o*le),u=a*(.34+.66*l**.54)*(.94+.07*V(s+8*o))+.16*V(o*4.5+s)*l,h=t(c,u),f=be(0,1-a*a)**.45,d=l**.6*f*(1-.26*a+.12*V(s+14*o+a));return h.deposit=2e-4+i*d*Lt((h.depth??.08)/.081),h.c=zt(e,.76+.21*f+.15*o-.073*a+.04*V(s+17*a+3*o)),h})}quad(t,e,i,s,r,o=[.4,.1,.12,.11],a=-1){const[c,l,u,h]=o;this.grid(1,1,(f,d)=>({p:d?f?i:s:f?e:t,c:r,u:c+u*f,v:l+h*d,m:a}))}stroke(t,e,i,s,r=0,o=0,a=0){this.brush.push(...t,...e,...i,...s,r,o,this.rand(),a)}mark(t,e,i,s,r=0,o=0,a=0){const c=Ie(e,t),l=Jt(c[1])>Jt(c[0])+Jt(c[2])?[0,0,1]:[0,1,0];this.stroke(t,c,Ns(No(c,l),i),s,r,o,a)}tube(t,e,i,s=9,r=6,o=-1){let a=[1,0,0],c=[0,1,0],l=[0,0,0],u=0;const h=this.rand(.1,.7),f=this.rand(.1,.5);this.grid(r,s,(d,g)=>{if(d===0){l=t(g),u=e(g);const m=Ns(Ie(t(ue(1,g+.004)),t(be(g-.004,0))));g===0&&Jt(m[0])>.86&&(a=[0,0,1]),c=Ns(No(m,a)),a=Ns(No(c,m))}const _=Wt(zt(a,st(Yt*d)),zt(c,V(Yt*d)));return{p:Wt(l,zt(_,u)),c:zt(i,.92+.14*_[1]-.1*_[0]+.09*_[2]),u:h+.09*d,v:f+.23*g,m:o,normal:_,brush:[g*1.09,d],depth:ue(u*.42,.066)}})}beam(t,e,i,s,r=4,o=[0,0,0],a=6,c=1){this.tube(l=>Wt(Xe(t,e,l),zt(o,V(l*le))),l=>i*xe(1,c,l),s,r,a)}oval(t,e,i,s=.06,r=14,o=-1){const a=this.rand(0,6);this.grid(r,Math.ceil(r*.65),(c,l)=>{const u=c*Yt,h=l*le,f=1+s*(V(3*u+a)*V(h)+.5*st(7*u-h*3)*V(h)+.31*V(5*h+a)),d=f*st(u)*V(h),g=f*st(h),_=f*V(u)*V(h);return{p:Wt(t,[d*e[0],g*e[1],_*e[2]]),c:zt(i,.86-.1*d+.21*g+.08*_),u:.38+c*.16,v:.15+l*.13,m:o,normal:[d,g,_],brush:[l*e[1]*1.32,c*3],depth:.095*ue(e[0],e[1],e[2])}})}glow(t,e,i,s=0){this.halos.push(...t,...i,e,s,this.rand())}motes(t,e){const i=this.rand;for(let s=0;s<t;s++){const r=ae(i(0,Yt),i(.15,6.5),i(1,25));this.glow(r,i(.035,.18),Nn(e,i(.24,.86)),i(.25,1.2))}}block(t,e,i,s,r,o=0){this.boxes.push([t,e,i*.5+.28,s*.5+.28,r,st(o),V(o)])}custom(t,e,i,s={},r={}){const o=new an({vertexShader:e,fragmentShader:i,uniforms:{...this.uniforms,...r},side:Ye,...s}),a=new Be(t,o);return this.scene.add(a),a}onFrame(t){this.anim.push(t)}onDispose(t){this.cleanups.push(t)}finish(t,e){const i=[];if(this.pos.length){const r=new hn;if(r.setAttribute("position",new Oe(this.pos,3)),r.setAttribute("pigment",new Oe(this.colors,3)),r.setAttribute("uv",new Oe(this.uv,2)),r.setAttribute("deposit",new Oe(this.deposits,1)),this.deposits=[],r.setAttribute("weight",new Oe(this.weight,1)),r.setAttribute("bUV",new Oe(this.bump,2)),r.setAttribute("paintNormal",new Oe(this.normals,4)),this.bump=[],this.normals=[],r.setIndex(this.indices),this.windSpans.length){const c=new Float32Array(this.weight.length*3);for(const[l,u,h,f]of this.windSpans)for(let d=l;d<u;d++)c[d*3]=h[0],c[d*3+1]=h[2],c[d*3+2]=f;r.setAttribute("stem",new ln(c,3)),this.windSpans=[]}const o=new an({vertexShader:Wg,fragmentShader:Xg,uniforms:this.uniforms,side:Ye,defines:r.hasAttribute("stem")?{WIND_SURFACES:1}:{}});this.cuts[this.cuts.length-1]!==this.indices.length&&this.cuts.push(this.indices.length);const a=new Y;for(let c=1;c<this.cuts.length;c++){const l=this.cuts[c-1],u=this.cuts[c],h=c===1?r:new hn;if(h!==r){h.setIndex(r.index);for(const g in r.attributes)h.setAttribute(g,r.attributes[g])}const f=new Wi;for(let g=l;g<u;g++)f.expandByPoint(a.fromArray(this.pos,3*this.indices[g]));h.boundingSphere=f.expandByScalar(.62).getBoundingSphere(new bs),h.setDrawRange(l,u-l);const d=new Be(h,o);this.scene.add(d),i.push(d)}this.pos=[],this.indices=[],this.colors=[],this.uv=[],this.weight=[]}if(this.brush.length){const r=this.scene.background!==null&&this.brush.length>16e4,o=r?4:5,a=[],c=[];for(let f=0;f<=o;f++)for(let d=-1;d<=1;d++)a.push(f/o,d,0);const l=f=>{for(let d=0;d<o;d+=f)for(let g=0;g<2;g++){const _=d*3+g,m=_+f*3;c.push(_,_+1,m,m,_+1,m+1)}};l(1);const u=c.length;r&&l(2);const h=new an({uniforms:this.uniforms,vertexShader:Yg,fragmentShader:qg,side:Ye});for(const{g:f,data:d,dome:g,box:_}of mh(this.brush,16,r)){f.setAttribute("position",new Oe(a,3)),f.setIndex(c),f.setDrawRange(0,u),["root","axis","side","pigment","params"].forEach((p,E)=>f.setAttribute(p,new ci(d,E===4?4:3,E*3)));const m=new Be(f,h);if(m.frustumCulled=!g,this.scene.add(m),r&&!g){let p=!0;this.onFrame((E,y)=>{const R=_.distanceToPoint(y.position)<(p?10:8)*(y.view?.enabled?2.8:1);R!==p&&(p=R,f.setDrawRange(p?0:u,p?u:u/2))})}}this.brush=[]}if(this.halos.length){const r=new hn,o=new $l(new Float32Array(this.halos),9);["position","pigment","params"].forEach((l,u)=>r.setAttribute(l,new ci(o,3,u*3)));const a=new an({uniforms:this.uniforms,vertexShader:jg,fragmentShader:Kg,depthWrite:!1,transparent:!0,blending:zo}),c=new Ql(r,a);c.frustumCulled=!1,c.renderOrder=3,this.scene.add(c),this.halos=[]}const s=(r,o)=>{const a=Math.hypot(r.x,r.z);a>this.limit&&(r.x*=this.limit/a,r.z*=this.limit/a),r.y=Lt(r.y,this.floor(r.x,r.z)+.65,this.ceiling);for(const[c,l,u,h,f,d,g]of this.boxes){if(r.y>f+.24)continue;const _=(r.x-c)*d-(r.z-l)*g,m=(r.z-l)*d+(r.x-c)*g;if(!(Jt(_)>=u||Jt(m)>=h)){if(o.y>f+.239){r.y=f+.24;continue}if(u-Jt(_)<h-Jt(m)){const p=(_>0?u:-u)-_;r.x+=d*p,r.z-=g*p}else{const p=(m>0?h:-h)-m;r.x+=g*p,r.z+=d*p}}}};return{pick:(r,o)=>i.length?new kd(r,o,.07,39).intersectObjects(i,!1)[0]?.distance??null:null,start:t,marks:e,adjust:(r,o)=>this.uniforms.body.value=o*1.12,light:r=>this.uniforms.azimuth.value=r,scene:this.scene,speed:this.speed,fov:this.fov,floor:this.floor,constrain:s,frame:(r,o)=>{this.uniforms.tick.value=r,this.uniforms.resolution.value=o.userData.height||innerHeight;for(const a of this.anim)a(r,o)},dispose:()=>{for(const r of this.cleanups)r();La(this.scene),this.pal.texture.dispose()}}}}function La(n){n.traverse(t=>{if(t instanceof Be||t instanceof Ql){t.geometry.dispose();const e=t.material;Array.isArray(e)?e.forEach(i=>i.dispose()):e.dispose()}}),n.clear()}function Fo(n){n.computeVertexNormals();const t=n.getAttribute("normal");for(let e=0;e<t.count;e++)t.getX(e)**2+t.getY(e)**2+t.getZ(e)**2>.95||t.setXYZ(e,0,0,1)}const Ci=n=>new Y(...n),Ln=n=>n.toArray(),Zg=n=>Lt(n,-1.46,1.46),$g=(n,t)=>Math.atan2(V(t-n),st(t-n));function Ml(n){const[t,e,i]=Ie(n.look,n.eye);return{yaw:Math.atan2(t,-i),pitch:Math.atan2(e,Math.hypot(t,i))}}const Jg=["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];class Qg{constructor(t,e,i=!1){this.stage=t,this.content=e,this.flat=i;const s=document.createElement("canvas"),r=s.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!r)throw new Error("WEBGL");this.renderer=new ah({canvas:s,context:r,alpha:!1,antialias:!0}),this.renderer.setClearColor(1053986),this.camera=new on(e.fov,1,.035,445),this.camera.rotation.order="YXZ",this.resize(),this.setPose(e.start),this.stage.replaceChildren(s),this.bind(s),this.draw(),this.raf=requestAnimationFrame(this.update)}stage;content;flat;camera;renderer;yaw=0;pitch=0;ay=0;ap=0;clock=0;prev=0;raf=0;glide=null;keys=new Set;pointers=new Map;velocity=new Y;slide=new Kt;pinch=0;wheel=0;stick=null;pad=new Kt;abort=new AbortController;paused=!1;cursorTimer=0;risen=!1;reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;lastTap=0;tapX=0;tapY=0;steady=0;frames=0;avg=0;factor=1;magnify=!1;lens=1;focus=new Kt(.5,.5);aim=new Kt(.5,.5);onInput=()=>{};onFrame=t=>{};onLost=()=>{};resize=()=>{const t=innerWidth,e=innerHeight;this.camera.clearViewOffset(),this.camera.aspect=t/e,this.camera.fov=this.flat?this.content.fitFov?.(t/e)??this.content.fov:Math.min(88,this.content.fov+Math.max(0,1.38-t/e)*23),this.camera.updateProjectionMatrix();const i=Math.min(devicePixelRatio,1.75,Math.sqrt(245e4/(t*e)))*this.factor;this.renderer.setDrawingBufferSize(t,e,i),this.camera.userData.height=e*i,this.lens>1.001&&this.updateLens(0)};get pose(){const t=Ln(this.camera.position);return{eye:t,look:Wt(t,[V(this.yaw)*st(this.pitch)*5,V(this.pitch)*5,-st(this.yaw)*st(this.pitch)*5])}}setPose(t){const{yaw:e,pitch:i}=Ml(t);this.camera.position.set(...t.eye),this.yaw=this.ay=e,this.pitch=this.ap=i}clearMovement(){this.velocity.setScalar(0),this.wheel=0,this.pad.set(0,0),this.keys.clear(),this.slide.set(0,0),this.magnify=!1}manual(){this.glide=null,this.onInput()}fly(t,e=1.8,i=!1,s){this.clearMovement();const{yaw:r,pitch:o}=Ml(t);if(this.reduced||!e){const a=this.camera.position.clone();this.setPose(t),i&&this.content.constrain(this.camera.position,a),this.glide=null,this.draw();return}this.glide={to:t,from:Ln(this.camera.position),sy:this.yaw,sp:this.pitch,ey:this.yaw+$g(this.yaw,r),ep:o,elapsed:0,duration:e,free:i,via:s}}entry(){if(this.reduced||this.flat)return;const t=this.content.start;this.camera.position.add(Ci(zt(Ns(Ie(t.eye,t.look)),1.74))).add(new Y(-.22,.35,0)),this.fly(t,2)}reset(){this.risen=!1,this.fly(this.content.start,1.42)}stop(){this.glide=null,this.clearMovement()}pause(t){this.paused=t,this.showCursor(),this.clearMovement(),t||(this.prev=0,this.draw())}turn(t,e){this.ay+=t,this.ap=Zg(this.ap+e),this.flat&&(this.ay=Lt(this.ay,-.5,.5),this.ap=Lt(this.ap,-.44,.44))}lookWithKeys(t){const e=Number(this.keys.has("ArrowRight"))-Number(this.keys.has("ArrowLeft")),i=Number(this.keys.has("ArrowUp"))-Number(this.keys.has("ArrowDown"));if(!e&&!i)return;const s=t*(this.flat?.55:1.6)/(Math.hypot(e,i)*this.lens);this.turn(e*s,i*s*.75)}move(t){const e=this.camera,i=e.position,s=i.clone();if(this.glide){const g=this.glide;g.elapsed+=t;const _=Math.min(1,g.elapsed/g.duration),m=Zr(_);if(g.via){const p=Ci(g.from),E=Ci(g.to.eye),y=Ci(g.via).multiplyScalar(2).sub(p.clone().add(E).multiplyScalar(.5));i.copy(p.lerp(y,m).lerp(y.lerp(E,m),m))}else i.copy(Ci(g.from).lerp(Ci(g.to.eye),m));g.free&&this.content.constrain(i,s),this.ay=this.yaw=xe(g.sy,g.ey,m),this.ap=this.pitch=xe(g.sp,g.ep,m),_>=1&&(this.glide=null);return}this.lookWithKeys(t);const r=1-Math.exp(-t*18);this.yaw=xe(this.yaw,this.ay,r),this.pitch=xe(this.pitch,this.ap,r);const o=(...g)=>g.some(_=>this.keys.has(_))?1:0,a=this.content.speed*(o("ShiftLeft","ShiftRight")?1.72:1),c=o("KeyW")-o("KeyS")-this.pad.y,l=o("KeyD")-o("KeyA")+this.pad.x,u=o("KeyE")-o("KeyQ"),h=Math.max(1,Math.hypot(c,l)),f=new Y((l*st(this.yaw)+c*V(this.yaw))/h,u*.68,(l*V(this.yaw)-c*st(this.yaw))/h);this.velocity.lerp(f.multiplyScalar(a),1-Math.exp(-t*9.4)),u&&(this.risen=!0),i.addScaledVector(this.velocity,t);const d=this.wheel*(1-Math.exp(-t*12));if(i.x+=d*V(this.yaw)+this.slide.x*r,i.z-=d*st(this.yaw),i.y+=this.slide.y*r,this.wheel-=d,this.slide.multiplyScalar(1-r),!this.flat&&!this.risen&&(c||l||Math.abs(d)>.002)){const g=this.content.floor(i.x,i.z)+1.64;i.y=xe(i.y,g,1-Math.exp(-t*.72))}this.content.constrain(i,s)}updateLens(t){const e=this.magnify?2.8:1,i=this.reduced||!t?1:1-Math.exp(-t*15);this.lens=xe(this.lens,e,i),!this.magnify&&this.lens<1.003&&(this.lens=1),this.focus.lerp(this.aim,i);const s=innerWidth/this.lens,r=innerHeight/this.lens;this.lens===1?this.camera.clearViewOffset():this.camera.setViewOffset(innerWidth,innerHeight,this.focus.x*(innerWidth-s),this.focus.y*(innerHeight-r),s,r),this.camera.userData.height=innerHeight*this.renderer.getPixelRatio()*this.lens}draw(){this.camera.rotation.set(this.pitch,-this.yaw,0,"YXZ"),this.content.frame(this.clock,this.camera),this.renderer.render(this.content.scene,this.camera)}update=t=>{if(this.raf=requestAnimationFrame(this.update),document.hidden||this.paused){this.prev=0;return}const e=this.prev?Lt((t-this.prev)/1e3,0,.064):.016;if(this.prev&&t-this.prev<150&&(this.avg+=t-this.prev,this.frames++),this.prev=t,this.clock+=this.reduced?0:e,this.move(e),(this.magnify||this.lens!==1)&&this.updateLens(e),this.draw(),this.onFrame(e),this.avg>=900&&this.frames>=12){const i=this.avg/this.frames,s=this.factor;this.steady=i<18.6?this.steady+1:0,i>23.5?this.factor=Math.max(.64,s*Lt(Math.sqrt(20/i),.8,.94)):this.steady>=4&&s<1&&(this.factor=Math.min(1,s+.055),this.steady=0),this.avg=this.frames=0,this.factor!==s&&this.resize()}};key(t,e){return t==="KeyZ"?(e&&!this.magnify&&(this.lens===1&&this.focus.copy(this.aim),this.onInput()),this.magnify=e,!0):Jg.includes(t)?(e?this.keys.has(t)||(this.manual(),this.keys.add(t),t.startsWith("Arrow")&&this.lookWithKeys(1/60)):this.keys.delete(t),!0):!1}project(t){const e=Ci(t).project(this.camera);return{x:(e.x+1)*innerWidth*.5,y:(1-e.y)*innerHeight*.5,valid:e.z>-1&&e.z<1}}walkTo=(t,e)=>{this.manual();const i=new Y(2*t/innerWidth-1,1-2*e/innerHeight,.5).unproject(this.camera).sub(this.camera.position).normalize();if(this.flat){const s=this.camera.position.clone().addScaledVector(i,.95);this.fly({eye:Ln(s),look:Ln(s.clone().add(new Y(0,0,-4)))},.72,!0)}else{const s=this.camera.position,r=this.content.pick?.(s,i);if(r!=null&&r>0){const c=s.clone().addScaledVector(i,r);if(c.y>this.content.floor(c.x,c.z)+.22){const l=Lt(.66+.053*r,.72,1.75),u=s.clone().addScaledVector(i,Lt(r-l,0,18.5));u.y=Math.max(u.y,this.content.floor(u.x,u.z)+.84),this.fly({eye:Ln(u),look:Ln(c)},Lt(.56+r*.112,.72,2.28),!0);return}}if(i.y>.13){this.fly({eye:Ln(s),look:Ln(s.clone().add(i))},.69);return}const o=Lt((s.y-this.content.floor(s.x,s.z))/Math.max(.16,-i.y),1.62,7.8),a=s.clone().addScaledVector(i,o);a.y=this.content.floor(a.x,a.z)+1.64,this.fly({eye:Ln(a),look:Ln(a.clone().add(i.setY(.047).multiplyScalar(4)))},1.21,!0)}};showCursor=()=>{clearTimeout(this.cursorTimer),this.stage.classList.remove("cursor-idle"),!(this.paused||this.abort.signal.aborted)&&(this.cursorTimer=window.setTimeout(()=>{this.pointers.size||this.stage.classList.add("cursor-idle")},3e3))};bind(t){const e={signal:this.abort.signal};window.addEventListener("resize",this.resize,e),this.showCursor();for(const c of["pointermove","pointerdown","pointerup","pointercancel","wheel","focus"])window.addEventListener(c,this.showCursor,{...e,passive:!0});window.addEventListener("blur",()=>{this.clearMovement(),this.pointers.clear()},e),t.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.onLost()},e),t.addEventListener("contextmenu",c=>c.preventDefault(),e),t.addEventListener("wheel",c=>{c.preventDefault(),this.manual();const l=c.deltaMode===1?16:c.deltaMode===2?innerHeight:1;this.wheel=Lt(this.wheel-c.deltaY*l*(this.flat?.0036:.0102),-5.6,5.6)},{...e,passive:!1}),t.addEventListener("pointerdown",c=>{if(c.button!==0&&c.button!==2)return;this.manual(),this.pointers.set(c.pointerId,[c.clientX,c.clientY]),t.setPointerCapture(c.pointerId);const l=[...this.pointers.values()];if(l.length===2&&(this.pinch=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1])),c.button===0&&l.length===1){const u=performance.now();u-this.lastTap<305&&Math.hypot(c.clientX-this.tapX,c.clientY-this.tapY)<30?(this.walkTo(c.clientX,c.clientY),this.lastTap=0):(this.lastTap=u,this.tapX=c.clientX,this.tapY=c.clientY)}},e),t.addEventListener("pointermove",c=>{c.pointerType==="mouse"&&this.aim.set(c.clientX/innerWidth,c.clientY/innerHeight);const l=this.pointers.get(c.pointerId);if(!l)return;const u=c.clientX-l[0],h=c.clientY-l[1];if(this.pointers.set(c.pointerId,[c.clientX,c.clientY]),this.pointers.size===2){const d=[...this.pointers.values()],g=Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1]);this.wheel=Lt(this.wheel+(g-this.pinch)*(this.flat?.011:.031),-4,4),this.pinch=g,this.lastTap=0;return}if(!u&&!h)return;Math.abs(c.clientX-this.tapX)+Math.abs(c.clientY-this.tapY)>8&&(this.lastTap=0);const f=Math.min(3,850/Math.min(innerWidth,innerHeight));if(this.flat&&c.buttons!==2&&!c.shiftKey){const d=Lt(2*Math.tan(this.camera.fov*Math.PI/360)*this.camera.position.z/innerHeight,.001,.065);this.slide.x-=u*d,this.slide.y+=h*d,this.ay=Lt(this.ay+u*65e-5,-.32,.32),this.ap=Lt(this.ap-h*65e-5,-.24,.24)}else{const d=c.pointerType==="touch"?-1:1;this.turn(u*.0031*f*d,-h*.00285*f*d)}},e),t.addEventListener("pointerleave",()=>{this.magnify||this.aim.set(.5,.5)},e);const i=c=>{this.pointers.delete(c.pointerId)};t.addEventListener("pointerup",i,e),t.addEventListener("pointercancel",i,e),t.addEventListener("lostpointercapture",i,e);const s=document.querySelector("#stick");if(!s)return;const r=s.querySelector("b"),o=c=>{if(c.pointerId!==this.stick)return;const l=s.getBoundingClientRect();this.pad.set((c.clientX-l.left-l.width/2)/32,(c.clientY-l.top-l.height/2)/32).clampLength(0,1),r.style.transform="translate("+this.pad.x*29+"px,"+this.pad.y*29+"px)"};s.addEventListener("pointerdown",c=>{this.stick=c.pointerId,this.manual(),s.setPointerCapture(c.pointerId),o(c)},e),s.addEventListener("pointermove",o,e);const a=c=>{c.pointerId===this.stick&&(this.pad.setScalar(0),r.style.transform="",this.stick=null)};s.addEventListener("lostpointercapture",a,e),s.addEventListener("pointerup",a,e),s.addEventListener("pointercancel",a,e)}photo(){return this.draw(),new Promise((t,e)=>this.renderer.domElement.toBlob(i=>i?t(i):e(),"image/png"))}dispose(){cancelAnimationFrame(this.raf),this.abort.abort(),this.showCursor(),this.content.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.stage.replaceChildren()}}class t_{ctx;output;loops=[];playing=[];active=!1;key="star";fade(t){if(!this.ctx||!this.output)return;const e=this.ctx.currentTime;this.output.gain.cancelScheduledValues(e),this.output.gain.setTargetAtTime(t,e,.24)}async toggle(){return this.ctx||(this.ctx=new AudioContext,this.output=this.ctx.createGain(),this.output.gain.value=0,this.output.connect(this.ctx.destination)),await this.ctx.resume(),this.active=!this.active,this.active?this.play():this.stop(),this.active}select(t){t!==this.key&&(this.key=t,this.active&&(this.stop(),this.play()))}duck(t){this.active&&this.fade(t?.17:.55)}stop(){this.fade(0),this.loops.forEach(t=>window.clearInterval(t)),this.loops=[],this.ctx&&this.playing.forEach(t=>{try{t.stop(this.ctx.currentTime+.77)}catch{}}),this.playing=[]}play(){const t=this.ctx,e=this.output,i=this.key==="star",s=this.key==="bridge",r=t.createGain();r.gain.value=0,r.connect(e),r.gain.setTargetAtTime(1,t.currentTime,.62);const o=t.createBuffer(1,t.sampleRate*7,t.sampleRate),a=o.getChannelData(0);for(let p=0;p<a.length;p++)a[p]=2*Math.random()-1;const c=t.createBufferSource();c.buffer=o,c.loop=!0;const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=s?820:i?284:443;const u=t.createGain();u.gain.value=s?.083:.071,c.connect(l),l.connect(u),u.connect(r),c.start();const h=t.createOscillator(),f=t.createGain();h.frequency.value=.104,f.gain.value=215,h.connect(f),f.connect(l.frequency),h.start(),this.playing.push(h,c);const d=i?[146.83,220,293.66,329.63,440,493.88,587.33]:s?[174.61,220,261.63,329.63,392,440,523.25]:[164.81,246.94,329.63,369.99,415.3,493.88,659.25];let g=0;const _=(p,E,y,v,R)=>{const x=t.currentTime+E,w=t.createOscillator(),D=t.createGain();w.frequency.value=p,w.type="sine",D.gain.setValueAtTime(2e-5,x),D.gain.linearRampToValueAtTime(y,x+v),D.gain.exponentialRampToValueAtTime(2e-5,x+R),w.connect(D),D.connect(r),w.start(x),w.stop(x+R+.1),this.playing.push(w),w.onended=()=>{this.playing=this.playing.filter(b=>b!==w),w.disconnect(),D.disconnect()}},m=()=>{const p=[2,4,5,3,2,6,5,1,3,4,2,1],E=d[p[g%p.length]];if(g%3===0&&(_(d[0],0,.084,1.88,14),_(d[1]*1.002,.09,.056,2.1,13)),_(E,.1,.058,.39,7),_(E*2.003,.13,.012,.18,5),g%4===1&&_(d[5],1.4,.027,.38,5.6),s)for(let y=0;y<4;y++)_(700+Math.random()*910,y*.41,.004,.025,.28);g++};m(),this.loops.push(window.setInterval(m,s?3360:3950)),this.fade(.55)}}const e_="modulepreload",n_=function(n,t){return new URL(n,t).href},Sl={},gh=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(u=>{if(u=n_(u,i),u in Sl)return;Sl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===u&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":e_,h||(d.as="script"),d.crossOrigin="",d.href=u,c&&d.setAttribute("nonce",c),document.head.appendChild(d),h)return new Promise((g,_)=>{d.addEventListener("load",g),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};function i_(n){const t=n.pal.texture.image,e=yi(82855),i=matchMedia("(pointer:coarse)").matches?1024:1536,s=document.createElement("canvas");s.width=s.height=i*2;const r=s.getContext("2d",{alpha:!1});r.fillStyle="#28467a",r.fillRect(0,0,s.width,s.height);const o=(m,p,E,y,v=.39)=>{const R=document.createElement("canvas");R.width=Math.ceil(t.naturalWidth*E),R.height=Math.ceil(t.naturalHeight*y);const x=R.getContext("2d");x.drawImage(t,(m-E/2)*t.naturalWidth,(p-y/2)*t.naturalHeight,E*t.naturalWidth,y*t.naturalHeight,0,0,R.width,R.height),x.scale(R.width,R.height);const w=x.createRadialGradient(.5,.5,0,.5,.5,.5);return w.addColorStop(v,"#fff"),w.addColorStop(.77,"#ffffff82"),w.addColorStop(1,"#ffffff00"),x.globalCompositeOperation="destination-in",x.fillStyle=w,x.fillRect(0,0,1,1),R};function a(m,p,E,y,v,R,x=1){const w=i/(1+V(E)),D=w*st(E);r.setTransform(st(p+R),V(p+R),-V(p+R),st(p+R),i+D*V(p),i-D*st(p)),r.globalAlpha=x,r.drawImage(m,-y*w/2,-v*w/2,y*w,v*w)}const c=[o(.492,.147,.204,.15),o(.586,.356,.177,.178),o(.774,.343,.144,.159),o(.726,.093,.126,.158),o(.435,.398,.119,.177),o(.296,.244,.109,.115)];for(let m=0;m<12;m++){const p=-.025+m*.146,E=Math.max(2,Math.ceil(36*st(p)));for(let y=0;y<E;y++){const v=Yt*(y+e(-.32,.32))/E;a(c[e(0,c.length)|0],v,p+e(-.045,.045),e(.38,.61),e(.34,.49),.58*V(3*v+2*p)+.26*st(7*v-3*p))}}const l=o(.47,.244,.31,.173),u=o(.545,.577,.29,.085),h=o(.532,.333,.303,.34,.49),f=o(.686,.48,.19,.196,.51),d=m=>.39+.095*V(m*3+.6)+.055*V(6*m-.1);for(let m=0;m<38;m++){const p=Yt*m/38,E=Math.atan(.285*st(3*p+.6)+.33*st(6*p-.1));a(l,p,d(p),.52,.204,E-.22,.85),a(u,p,.195+.039*V(5*p)+.013*st(12*p),.43,.092,.21*st(5*p)-.17,.78)}for(const[m,p,E,y]of[[1.64,.38,.49,.58],[2.97,.49,-.57,-.17],[4.54,.52,.55,-.57],[5.21,.38,-.27,.5],[2.46,1.12,.55,.93],[5.43,1.13,-.49,.15],[.32,1.54,.32,.6]])a(l,m-.25*E,p+.128,Math.abs(E)*1.23,.18,y-.42,.94),a(h,m,p,E,Math.abs(E)*.88,y,.96),a(f,m+E*.53,p+Math.abs(E)*.29,E*.5,Math.abs(E)*.47,y+.43,.9);const g=[o(.614,.078,.134,.166,.64),o(.321,.33,.085,.103,.59),o(.711,.233,.129,.158,.56),o(.228,.171,.089,.112,.6),o(.354,.533,.172,.208,.64)];for(const[m,p,E,y]of[[1.01,.36,.096,2],[1.19,.73,.136,0],[1.49,.65,.071,1],[1.92,.8,.15,3],[1.99,.24,.123,4],[2.32,.53,.12,2],[2.59,.7,.063,1],[2.81,.31,.098,3],[3.04,.88,.12,0],[3.37,.72,.088,1],[3.68,.43,.158,4],[3.84,.78,.136,2],[4.23,.24,.102,0],[4.49,.84,.111,3],[4.72,.75,.074,1],[4.89,.27,.143,2],[5.14,.61,.126,0],[5.39,.47,.07,1],[5.51,.83,.121,3],[.03,1.02,.078,2],[.84,1.18,.126,0],[1.61,1.39,.085,1],[2.12,1.02,.084,2],[3.38,1.26,.104,3],[4.39,1.09,.14,0],[5.12,1.33,.085,1]]){a(g[y],m,p,E,E,e(-le,le),.98);const v=ae(m,105*V(p),105*st(p));n.glow(v,E*161,[.28,.176,.028],-1);const R=(x,w)=>Wt(v,zt([st(m)*st(x)-V(m)*V(p)*V(x),st(p)*V(x),V(m)*st(x)+st(m)*V(p)*V(x)],105*w*E));for(let x=0;x<53;x++){const w=e(0,Yt),D=e(.14,.46),b=R(w,D);n.stroke(b,Ie(R(w+e(.12,.56),D+.01),b),Ie(R(w,D+e(.011,.031)),b),zt(Se(D<.27?16768114:12441534),e(.73,1.05)),.22,0,-1)}}const _=new jr(s);return _.flipY=!1,n.onDispose(()=>_.dispose()),_}const s_=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position=p.xyww;
}`,r_=`
uniform sampler2D paint;
uniform float tick;
uniform bool night;
uniform sampler2D vault;
varying vec3 ray;
const float PI=3.14159265;
vec2 swirl(vec2 st,vec2 core,float size,float speed){
 vec2 p=(st-core)*vec2(1.,.8);
 float d=length(p)/size;
 float angle=sin(tick*.37+d*1.2)*speed*max(0.,1.-d*d);
 return core+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p*vec2(1.,1.25);
}
float sat(float v){return clamp(v,0.,1.);}
vec3 pigment(vec2 p){
 vec2 uv=clamp(p,.003,.997);
 vec3 c=texture2D(paint,uv).rgb;
 return c;
}
vec3 starSky(vec2 p){
 // Extend the short ribbons from either side into the gap behind the foreground cypress.
 float y=p.y;
 float left=.164-.031*smoothstep(.12,.45,y)-.018*smoothstep(.5,.65,y);
 float right=.209+.034*smoothstep(.18,.39,y)+.070*smoothstep(.44,.614,y)+.077*smoothstep(.56,.66,y);
 float m=smoothstep(left-.014,left+.006,p.x)*(1.-smoothstep(right-.007,right+.013,p.x));
 {
   float t=smoothstep(left,right,p.x);
   vec2 a=vec2(left-.022-.048*t,p.y+.01*sin(9.*t));
   vec2 b=vec2(right+.023+.082*(1.-t),p.y-.039*(1.-t)+.006*sin(8.*t));
   b.x=mix(.294+.05*(1.-t),b.x,smoothstep(.17,.279,y));
   vec3 fill=mix(pigment(a),pigment(b),smoothstep(.16,.82,t));
   vec3 strand=pigment(vec2(.277+p.x*.37,.181+p.y*.35-p.x*.19+.004*sin(16.*p.x)));
   fill=mix(fill,strand,.55*sin(3.14159*t)*smoothstep(.16,.27,y)*(1.-smoothstep(.44,.55,y)));
   return mix(pigment(p),fill,m);
 }
}
vec3 around(vec3 n,float a,float h){
 // Continuous sky outside the canvas. Project the direction onto two planes to avoid a pole seam.
 float t=.102*sin(5.*a+.7*cos(8.*h))+.057*cos(9.*a+h*7.);
 vec2 q=vec2(a*.51+h*.24,.65*h+t);
 vec2 grid=fract(q*1.6+.028*sin(18.*q.yx));
 grid=.5-abs(grid-.5);
 vec2 s=vec2(.368,.207)+grid*vec2(.644,.497);
 vec2 l=vec2(.449,.222)+vec2(n.x,n.z)*.142;
 vec3 c=pigment(s);
 vec3 c2=pigment(vec2(.54+.134*sin(4.*a+h*1.3),.323+.147*sin(4.7*h+1.72*cos(3.*a))));
 c=mix(c,c2,.32+.15*sin(3.*h+5.*a));
 c=mix(c,pigment(l),smoothstep(1.05,1.53,h));
 float deep=smoothstep(.03,.89,h);
 return mix(c,vec3(.31,.6,.79),.27*deep);
}
void main(){
  vec3 n=normalize(ray);
  float a=atan(n.x,-n.z);
  float side=abs(a);
  float height=asin(clamp(n.y,-.99999,.99999));
  float x=.5+.635*a;
  float y=(night?.68:.596)-height*(night?.9:.81);
  vec2 dome=.5+.5*n.xz/max(1.,1.+n.y);
  vec3 extra=night?texture2D(vault,dome).rgb*vec3(.925,.945,.96):around(n,a,height);
  vec2 st=vec2(clamp(x,.001,.999),y);
  vec3 col;
  if(night){
    st=swirl(st,vec2(.529,.328),.212,.059);
    st=swirl(st,vec2(.685,.477),.106,-.075);
    float wave=.014*sin(18.*a+height*6.)+.011*sin(12.*a+height*15.);
    float lower=.643-.18*smoothstep(.64,1.,x)+wave;
    vec2 scud=vec2(.51+.095*sin(7.3*a+height*2.4),.61+.035*sin(y*18.+4.*a)-.015*sin(a*4.8));
    vec3 horizon=mix(pigment(scud),vec3(.21,.4,.68),.23);
    col=mix(starSky(st),horizon,smoothstep(lower-.047,lower+.017,y));
    float edge=max(smoothstep(.705,.823,side),1.-smoothstep(-.003,.046,y+.011*sin(a*12.)));
    col=mix(col,extra,edge);
    col=pow(max(col,0.),vec3(1.14,1.055,.955))*vec3(.98,1.005,1.054);
    col+=(col-vec3(dot(col,vec3(.26,.61,.13))))*.11;
    col+=vec3(.064,.039,0.)*smoothstep(.6,.96,col.r);
  }else{
    st.x+=.002*sin(tick*.15+y*5.);
    float yEnd=.427+.029*sin(st.x*5.3);
    float turn=st.x;
    st.y=yEnd-abs(yEnd-st.y)+.085*smoothstep(.664,.818,turn)*sin(16.*turn+st.y*8.);
    st.x=.713-abs(.713-st.x);
    col=mix(pigment(st),extra,.62*smoothstep(.676,.752,turn));
    float edge=max(smoothstep(.681,.786,side),1.-smoothstep(-.013,.049,y));
    col=mix(col,extra,edge);
    col*=vec3(1.07,1.1,1.13);
  }
  float lum=dot(col,vec3(.27,.6,.13));
  col+=clamp((dFdx(lum)-dFdy(lum))*.29,-.08,.074);
  col=mix(col,night?vec3(.09,.16,.28):vec3(.57,.67,.7),1.-smoothstep(-.24,.045,height));
  gl_FragColor=vec4(col,1.);
}`;function _h(n,t){const e=n.custom(new Ks(1,80,44),s_,r_,{depthWrite:!1,side:Ze},{night:{value:t},vault:{value:t?i_(n):null}});if(e.renderOrder=100,e.frustumCulled=!1,!t)return;const i=n.rand,s=(o,a,c)=>{const l=(o-.5)/.635,u=Math.tan((.68-a)/.9);return ae(l,u*c,c)},r=[[.095,.034,.049],[.226,.028,.024],[.342,.035,.037],[.41,.057,.027],[.615,.079,.056],[.227,.171,.034],[.32,.327,.025],[.354,.535,.067],[.71,.231,.052],[.92,.173,.092],[.039,.451,.024],[.122,.485,.045]];for(const[o,a,c]of r){const l=i(98,117),u=s(o,a,l);n.glow(u,c*l*6.3,[.21,.158,.045],-1),n.glow(u,c*l*1.63,[.31,.197,.045],-1);for(let h=0;h<118;h++){const f=i(0,Yt),d=i(.062,.37),g=c*i(.65,1.24),_=l+i(-.12,.12),m=(R,x)=>s(o+x*st(R),a+x*V(R)*1.25,_),p=m(f,g),E=m(f+d,g),y=n.sample(o+g*st(f),a+g*V(f)*1.25),v=Xe(y,Se(16771986),i(.07,.31));n.stroke(p,Ie(E,p),Ie(m(f,g+i(9e-4,.0032)),p),zt(v,i(.93,1.14)),.23,0,-1)}}for(const[o,a,c,l,u]of[[.528,.323,.154,-.7,1],[.688,.483,.086,2.6,-1]])for(let h=0;h<1010;h++){const f=i(.01,1),d=c*(.14+.91*f),g=l+f*7*u+i(-.94,.94),_=i(86,108),m=i(.045,.22)*u,p=(R,x)=>s(o+x*st(R),a+x*V(R)*1.13,_),E=p(g,d),y=p(g+m,d*1.02),v=n.sample(o+d*st(g),a+d*V(g)*1.13);n.stroke(E,Ie(y,E),Ie(p(g,d+i(78e-5,.0023)),E),zt(v,i(.95,1.23)),.18,0,-1)}}function vh(n,t){const e=n.rand,i=t?[2440564,1715034,2707084,3823767,2570356,1254205]:[4418976,6000812,7573422,6522267,4947336,6984602];for(let s=0;s<4;s++){const r=[92,70,52,36][s],o=[13.5,9.8,6.6,3.6][s]+(t?0:3.2),a=l=>o*(.83+.14*V(5*l-3.1+s*.91)+.1*st(11*l+s)+.043*V(23*l)+.023*st(41*l+1.1))+(t?2.9:4.4)*Da(-(((l-.71)/.28)**2))-o*.28*Da(-((l/.5)**2)),c=(l,u,h)=>ae(l,xe(-2.5,a(l),u),r+h+V(7*l)*1.2-(1-u)*r*.17);n.grid(330,8,(l,u)=>{const h=(l-.5)*Yt,f=.91+.066*V(h*14)+.17*V(u*7+h*6+s);return{p:c(h,u,0),c:Nn(i[s+1],f),u:.68+.12*V(h*3.7),v:(t?.669:.503)+.036*u+.015*V(h*13),m:t?.39:.36,brush:[l*38+s,u*2.8],normal:[-V(h),.4,st(h)],depth:.22}});for(let l=0;l<2100;l++){const u=e(-le,le),h=1-e(.01,.98)**1.8,f=e(-.59,-.08),d=c(u,h,f),g=c(u+e(.013,.092),Lt(h+e(-.08,.046)),f),_=.75+.39*h+.15*st(u*14+s),m=h>.963&&t?n.color([792114,1185585,2638201]):n.color(i,.78,1.23);n.stroke(d,Ie(g,d),[0,e(.05,.42)*r/60,0],zt(m,_),e(-.35,.97))}}}function Ua(n,t,e,i,s,r,o=!1){const a=n.rand,c=s?[527897,1186334,1057826,1778720,922914,2106651,1516579]:[1386023,1718573,1127731,1259308,927795,1585953],l=s?[4470826,3944740,1914676,1980481,2108456,2832932,1317665]:[3102507,3498544,2705457,1588288,3891234,4479787],u=s?[6448193,4215883,7098419,3294035,5391665]:[6386473,8226095,5275733,5730361,3244426];n.beam(t,Wt(t,[0,e*.5,0]),i*.23,n.color(c),5,[0,0,0],7,.35);const h=(d,g,_=1)=>{const m=i*_*(.97+.12*st(14*g+r)+.18*V(g*9+r))*(.15+.85*yl(1-g,.62))*(1+.13*st(d*5+11*g)+.045*V(d*9-5*g))*Lt((1-g)*18);return Wt(t,[i*(.14*V(g*8+r)+.14*st(g*13+r)+.078*st(22*g-r))+st(d)*m,e*g,i*(.16*V(g*12+r)+.09*V(15*g+r))+V(d)*m*.87])};n.grid(o?34:13,o?39:16,(d,g)=>({p:h(d*Yt,g),c:n.color(c),u:(s?.158:.826)+.032*d,v:(s?.827:.581)-g*(s?.366:.24),m:.34,normal:[st(d*Yt),.16,V(d*Yt)],brush:[g*e*.35,3*d+.12*V(16*g+4*d)],depth:.08}));const f=o?1800:268;for(let d=0;d<f;d++){const g=a(0,Yt),_=a(.015,.994),m=a(.042,s?.125:.107),p=ue(1,_+m),E=a(-.181,.21),y=i*a(.016,.16)*yl(1-_,.4),v=a(.94,1.14),R=h(g,_,v),x=h(g+E,p,v+a(.02,.24)),w=[-V(g)*y,y*.08,st(g)*y],D=.87+.16*V(g)+.1*st(g+2),b=n.color(d%24===0?u:d%3===0?l:c);n.stroke(R,Ie(x,R),w,zt(b,D),a(-1.05,1.1))}if(o)for(let d=0;d<142;d++){const g=a(0,Yt),_=a(.05,.7),m=a(.14,.4),p=a(1.06,1.36),E=R=>g+.41*V(R*18+r),y=a(.009,.033)*i,v=n.color(d%5?l:u);n.tube(R=>{const x=ue(.99,_+R*m);return h(E(x),x,p-.2*R)},R=>y*(1-.89*R),v,10,4)}}function ui(n,t,e,i=!0,s=70){const r=i?[1253944,1584960,2245704,2438740,3494001,2570807]:[2969915,3430457,4876601,6519089,8294465,5008722],o=i?[4680587,4943208,6653623,8550485,3297116,2834031]:[8951365,9148765,8097105,5474407,10200667,11841129],a=n.rand;n.oval(t,[e,e*.91,e],n.color(r),.09,s>65?12:8);for(let c=0;c<s*(i?1:1.83);c++){const l=a(0,Yt),u=a(-.49,1.47),h=e*a(.084,.304),f=[st(l)*st(u),V(u),V(l)*st(u)],d=Wt(t,zt(f,e*a(.82,1.14))),g=a(-1,1),_=[-V(l)*h*g,h*a(.69,1.72),st(l)*h*g],m=[-V(l)*h*.82,-h*.5*g,st(l)*h*.82],p=n.color(c%5===0||u>.66?o:r);n.stroke(d,_,m,zt(p,.82+.2*V(u)),a(-.3,.52),i?.022:.095,1)}for(let c=0;c<s;c++){const l=a(0,Yt),u=a(-.25,1.46),h=st(l),f=V(l),d=a(.19,.74),g=y=>Wt(t,zt([h*st(y),V(y)*.94,f*st(y)],e*1.04)),_=g(u),m=g(u+d),p=a(.037,.18)*e,E=n.color(u>.64&&c%2===0||c%9===0?o:r);n.stroke(_,Ie(m,_),[-f*p,p*.05,h*p],E,a(-.55,.85))}}const o_=[6650001,5071737,7961721,4675183,6580567,4018798,5266282,5660520],a_=[2900569,3558504,3359841,6503986,7686452,4478320,4539711,2438236,4735293],c_=[660774,1185579,1316897,1516076],ls=n=>-.64+.045*n+.88*V(.38*n+.64),tn=(n,t)=>.11*V(n*.58+t*.25)+.15*st(.42*t)+.018*be(t-5,0)**1.58+.085*V(n*.6-t*.77);function l_(n){const t=n.rand;n.floor=tn;const e=[1254962,1650231,2505528,2767941,3161684,3160359,793131],i=[3622748,3885412,4870489,2964561,5328200,6841945];n.grid(100,100,(s,r)=>{const o=(s-.5)*85,a=(r-.5)*85,c=Jt(ls(a)-o)<1.3;return{p:[o,tn(o,a)-.035,a],c:n.color(c?i:e),u:.45+s*1.4,v:.68+.1*V(36*r+s*4),m:c?.08:.12,normal:[0,1,0],brush:[.3*o+.06*a,a*.26],depth:.05}}),n.grid(11,126,(s,r)=>{const o=22-r*33,a=ls(o)+(s-.5)*(2.4+.32*st(o*1.5));return{p:[a,tn(a,o)+.015,o],c:n.color(i),u:.47+s*.205,v:.708+.094*V(53*r),m:.07,normal:[0,1,0],brush:[.42*a+.12*o,o*.47],depth:.052}});for(let s=0;s<12600;s++){const r=t(-27,27),o=t(-28,27),a=Jt(r-ls(o)),c=a<1.3&&o>-10,l=c?.027:t(.06,.14),u=t(.093,c?.62:1.24),h=c?t(-.15,.15):t(-.26,.33),f=t(.032,.19),d=[r,tn(r,o)+l,o],g=tn(r+u,o+h)-tn(r,o),_=c?n.color(i):n.color(e);if(n.stroke(d,[u,g+t(-.025,.04),h],[0,t(-.052,.083),f],_,t(-.55,.73)),!(c||s%3))for(let m=0;m<3;m++)n.stroke(Wt(d,[m*.073,-.08,m*.05]),[t(-.18,.19),t(.11,.4),t(-.17,.14)],[t(.03,.094),0,.031],n.color([6516792,5202490,3755600,2900534,3494746,4017198,1783877]),t(-.57,.75),.036)}for(let s=0;s<240;s++){const r=t(-9,19),o=s%2===0?1:-1,a=ls(r)+o*t(1.3,1.88);n.stroke([a,tn(a,r)+.08,r],[t(-.05,.12),t(.04,.35),t(.08,.29)],[.09,.01,0],n.color([9733961,5593916,3425617,7499334,4284490,7176278]),.3,.02)}}function br(n,t,e,i,s,r,o,a=!1,c=!1,l=!1){n.endSurface();const u=n.rand,h=st(o),f=V(o),d=yi(Math.round(t*15147+e*43089)),g=tn(t,e)-.28,_=V(t*7+e*3),m=(C,F,N)=>[t+h*C+f*N+F*.041*_,g+F+C*(.027+.029*_)+N*.036*st(e),e+h*N-f*C-F*.026*_],p=n.color(c_),E=a?Se(10595776):n.color(o_,.87,1.13),y=a?Se(3228003):n.color(a_,.93,1.09),v=(C,F,N=.036,U=p)=>n.beam(C,F,N*1.13,U,l?11:4,[.011,.017,.01],5,.84),R=r+(a?.53:u(.23,.39))*i,x=i/2,w=s/2,D=u(-.073,.093)*i,b=Se(1056822);n.block(t,e,i,s,g+(c?r+2.54:R),o);const S=l||a;for(let C=0;C<4;C++){const F=C%2?x:w,N=C%2?s:i,U=(W,et,k=0)=>C===0?m(W,et,F+k):C===1?m(F+k,et,-W):C===2?m(-W,et,-F-k):m(-F-k,et,W),O=W=>r+.028*V(3*W+C),j=[1.01,.62,.77,.87][C],z=Ie(U(0,0,1),U(0,0,0)),tt=S?a?28:19:5,at=t*.42+C*.59,dt=[],Q=(W,et)=>{const k=N*(W-.5),H=-.22+et*(O(k)+.24);let lt=ue(1,14*W,14*(1-W),10*(1-et));for(const I of dt){const A=be(Jt(k-I.x)-I.w,Jt(H-I.y-.5*I.h)-.5*I.h);lt=ue(lt,Lt((A-.023)*8.5))}return{p:U(k,H),c:zt(E,j*(.62+.33*et+.079*V(W*7+et*5))),u:.32+.13*W,v:.12+.19*et,m:-1,normal:z,depth:(S?.097:.053)*(.025+.975*lt),brush:[at+et*r*.6-.12*W,.45*k+.04*V(et*3)+C*.43]}};if(!c&&C%2===0){const W=U(D*(C===2?-1:1),R);n.grid(S?44:10,S?19:5,(et,k)=>({p:Xe(U((et-.5)*N,r-.068),W,k),c:zt(E,j*.88),u:.39+et*.07,v:.39+.13*k,m:-1,normal:z,brush:[(et-.5)*N*(1-k)*.48+.05*k,.54*k+.4],depth:.096*ue(1,12*et,12*(1-et),12*k,5*(1-k))}))}v(U(-N*.5,-.03),U(-N*.5,r),a?.059:.043),v(U(-N*.5,r-.017),U(N*.5,r-.017),.057);const vt=c?1:Math.max(1,Math.floor(N/1.05)),St=(W,et,k,H,lt,I=!1)=>{dt.push({x:W,y:et,w:k,h:H+(a?k*1.4:0),warm:lt});const A=zt(b,u(.56,.97)),_t=lt?n.color([16766047,16296758,16771207,16761928],.96,1.11):n.color([1385273,1780024,1385002,2305078]),ct=(ot,ut,kt,xt,It)=>{n.grid(S?10:2,S?13:2,(ee,Zt)=>({p:U(W+(ee*2-1)*ot*(1-.03*Zt),xe(ut,kt,Zt)+.011*ee,.071+xt),c:lt&&It===_t?zt(Xe(Se(15498276),_t,.42+.51*V(le*ee)*V(le*Zt)),.86+.21*V(le*Zt)+.067*st(ee*12+Zt*5)):It,u:.44+.043*ee,v:.15+.035*Zt,m:0,normal:z,depth:.013,brush:[.37*Zt+.37*W,.29*ee+t]}))};if(ct(k+.052,et-.066,et+H+.055,.023,A),ct(k,et,et+H,.033,_t),a&&n.grid(12,5,(ot,ut)=>({p:U(W+k*st(ot*le)*ut,et+H+k*1.35*V(ot*le)*ut,.112),c:_t,normal:z,depth:.018,brush:[ut*.23,ot*.28]})),a&&S){const ot=n.rand;n.rand=(kt=0,xt=1)=>kt+(xt-kt)*.26;const ut=kt=>U(W+(k+.028)*st(le*kt),et+H+(1.35*k+.029)*V(le*kt),.134);n.tube(ut,kt=>.024+.004*V(kt*11),zt(E,.54),15,5);for(const kt of[-1,1]){const xt=W+kt*(k+.033);v(U(xt,et-.029,.117),U(xt,et+H,.122),.028,zt(E,.49))}n.rand=ot}if(I||c)for(let ot=-2;ot<=2;ot++)n.mark(U(W+ot*k/2.7,et,.126),U(W+ot*k/2.7,et+H,.126),.024,I?Se(7623218):b);else S&&(v(U(W,et,.129),U(W-.008,et+H,.129),.016,A),v(U(W-k,et+H*.64,.129),U(W+k,et+H*.64,.129),.016,A),v(U(W-k-.08,et-.025,.115),U(W+k+.06,et-.025,.118),.032,zt(E,.57)));lt&&(n.glow(U(W,et+H/2,.16),k*9,[.62,.37,.093]),n.glow(U(W,et+H/2,.176),k*3.9,[.95,.49,.082]),n.glow(U(W,.36,.3),k*8,[.16,.082,.018]))};if(c)St(0,r-.87,.142,.46,!1),C===0&&St(0,.3,.19,.87,!1,!0),v(U(-N*.55,r-.94,.029),U(N*.55,r-.94,.029),.034);else if(a&&!(C%2))St(0,.25,.295,1.15,!1,!0),St(.014,r+.08,.12,.29,!1),C===0&&(v(U(-.42,.25,.11),U(.42,.25,.11),.084,zt(E,.52)),v(U(-.5,.16,.22),U(.5,.16,.22),.089,zt(E,.39)));else for(let W=0;W<vt;W++){const et=((W+.5)/vt-.5)*N;!a&&W===0&&C===0?St(et,.21,.205,ue(r-.31,1.23),!1,!0):St(et,be(.64,r-.93),a?.155:u(.113,.205),a?.56:.45,a?W===1:u()<.43)}n.grid(Math.ceil(N*tt),Math.ceil(r*tt),Q);const yt=d(-.51,.53),K=Math.ceil(N*r*(S?11.4:2.6));for(let W=0;W<K;W++){const et=d(-N*.5+.11,N*.5-.11),k=d(.26,r-.24);let H=0,lt=!1;for(const It of dt){const ee=Jt(et-It.x)-It.w,Zt=Jt(k-It.y-.5*It.h)-.5*It.h;ee<.096&&Zt<.17&&(lt=!0),It.warm&&(H=be(H,Da(-5.1*Math.hypot(be(ee,0),be(Zt,0)))))}if(lt)continue;const I=yt+.21*V(k*4+et*1.8)+d(-.32,.27)+(W%9===2?1.57:0),A=d(.085,.304),_t=d(.026,.097),ct=et/N+.5,ot=(k+.22)/(O(et)+.24),ut=Q(ct,ot).c,kt=Xe(zt(ut,d(.72,1.28)),Se(W%3===0?6520240:7440770),d(.012,.245)),xt=Xe(kt,Se(16434528),H*d(.29,.81));n.daub((It,ee)=>{const Zt=(It*2-1)*A,P=ee*_t,M=et+V(I)*Zt+st(I)*P,q=k+st(I)*Zt-V(I)*P;return Q(Lt(M/N+.5,.023,.977),Lt((q+.22)/(O(M)+.24),.06,.98))},xt,d(.027,.05),d(0,Yt))}}if(c){const C=m(-.072,r+3.22,.08),F=N=>m(x*1.33*st(N),r+.02,w*1.33*V(N));for(let N=0;N<8;N++){const U=Yt*(N+.5)/8,O=Yt*(N+1.5)/8,j=F(U);n.grid(7,42,(z,tt)=>({p:Xe(Xe(j,F(O),z),C,tt),c:Nn(7111571,.68+.28*V(U)-.22*st(U)),u:.37+.04*z,v:.05+.42*tt,m:-1,normal:[st(U),.18,V(U)],brush:[tt*1.08,N*.21+z*.21],depth:.049})),v(j,C,.021,N===2?Se(10921857):p),v(j,F(O),.036)}n.beam(C,Wt(C,[0,.36,0]),.021,b),n.beam(Wt(C,[-.116,.242,0]),Wt(C,[.116,.242,0]),.019,b);return}const L=C=>m(D,R,C);for(const C of[-1,1]){const F=(O,j)=>Xe(m((x+.139)*C,r-.045,O),L(O),j),N=w+.14,U=(O,j)=>({p:F((O*2-1)*N,j),c:zt(y,(C===1?.83:1.07)*(.91+.15*j)),u:.411+O*.097,v:.091+.06*j,m:-1,normal:[C*.55*h,.832,-C*.55*f],depth:.097*ue(1,14*O,14*(1-O),9*j,9*(1-j)),brush:[j*x*.73+e+.09*O,O*s*.516+.044*V(8*j+O*5)]});n.grid(S?56:12,S?38:8,U);for(let O=0;O<(S?47:18);O++){const j=u(-N+.081,N-.081),z=u(-.07,.74),tt=j+u(-.063,.065),at=ue(1,z+u(.17,.63)),dt=u(.017,.092),Q=O%9?zt(y,u(.54,1.53)):n.color([6836545,8473399,3625837,7832714]),vt=u(0,Yt);n.daub((St,yt)=>U(Lt(.5+(xe(j,tt,St)+dt*yt)*.5/N,.018,.982),Lt(xe(z,at,St),.021,.984)),Q,d(.038,.063),vt)}for(const O of[-N,N])v(F(O,0),F(O,1),a?.068:.056);v(F(-N,0),F(N,0),.055),v(F(-N,1),F(N,1),.052)}if(!a&&u()<.57){const C=m(-i*.17,R-i*.19,-s*.22);n.beam(C,Wt(C,[.009,.78,0]),.135,Se(3686480),2,[0,0,0],4),n.beam(Wt(C,[0,.72,0]),Wt(C,[0,.81,0]),.158,p,2,[0,0,0],4)}n.endSurface()}function h_(n,t,e,i,s){const r=yi(93038),o=l=>1+.029*V(l*7)+.033*st(l*4)+.014*V(l*21+.5),a=(l,u,h=0)=>Wt([t,i,e],ae(l,.019*V(l*4)*u+.022*st(l*12)*u*u+h,Math.max(1e-4,u)*s*o(l))),c=[3361881,3622486,2570309,2440012,1649979,5400926,3228520];n.grid(124,25,(l,u)=>{const h=l*Yt,f=a(h,u);return{p:f,c:zt(Se(3293531),.36+.62*u+.09*st(h*7)+.07*V(h*9+u*6)),u:.21+.08*st(h)*u,v:.31+.094*V(h)*u,m:-1,normal:[0,1,0],brush:[f[0]*.35,f[2]*.63],depth:.064*u}}),n.grid(124,8,(l,u)=>{const h=l*Yt,f=Math.min(u*2,1),d=f*(.63+.081*V(h*7)+.027*V(h*28)),g=u<.5?1-.093*f+.025*V(f*le):.907*(2-2*u);return{p:a(h,g,-d*(.6+.4*g)),c:zt(Se(2700620),1.14-.8*f+.11*st(h*7)),normal:ae(h,-(1-g),g),depth:.028,brush:[l*5,u*.7],m:-1}});for(let l=0;l<525;l++){const u=r(-le,le),h=r(.49,1),f=r(.045,.3),d=r(.013,.073),g=a(u,h,d);n.stroke(g,Ie(a(u+f,h+r(-.06,.04),d),g),ae(u,r(.01,.07),r(.035,.18)),Nn(c[l%c.length],r(.53,1.51)),r(-.4,.4))}}function u_(n){const t=new Xs(n,5268123,.0096,737371906),e=t.rand;t.fov=68,t.limit=23,t.ceiling=16,t.rand=yi(4188),_h(t,!0),t.rand=e,vh(t,!0),l_(t);const i=[],s=c=>{br(c,.78,-9.33,3.02,4.16,2.13,-.18,!0,!1,!0),br(c,2.58,-7.86,1.03,1.05,4.16,-.18,!0,!0,!0)},r=(c,l,u,h,f,d,g,_,m,p)=>{const E=t.readSeed(),y=[h,tn(h,f)+g,f];i[c]={name:l,hint:u,centre:y,size:d,bearing:m,create:()=>{const v=new Xs(n,1648185,0,E);v.scene.background=null,p(v);const R=tn(h,f)-.095;h_(v,h,f,R,_);const x=v.finish({eye:[h,y[1]+.98,f+10],look:y},[]);return x.exportGLB=async()=>{const{exportStudy:w}=await gh(async()=>{const{exportStudy:D}=await import("./solid-DO7JypMH.js");return{exportStudy:D}},__vite__mapDeps([0,1]),import.meta.url);return w(v,y,l)},x}}};r(0,"教堂","沿门拱绕到背面，看白墙上的短笔怎样贴着墙角转向。",1.15,-9.19,4.95,3.1,3.54,-.66,s),s(t);for(const[c,l,u,h,f,d]of[[-4.83,3.32,2.9,2.57,1.93,-.34],[4.98,4.04,2.67,3.32,2.1,.33],[-4.13,-.92,3.17,3.01,1.96,.18],[3.62,-.77,3.67,2.67,1.81,-.4],[-5.7,-5.46,3.18,3.6,2.52,-.49],[6.85,-5.27,3.65,3.13,2.39,.27],[-9.45,7.15,3.5,3.15,2.05,.13],[9.18,7.6,2.97,2.91,2.44,-.62],[-8.9,-1.2,3.52,3.75,2.17,.18],[8.8,-.32,3.62,3.02,1.99,-.23],[-1.6,-14.41,3.9,3.18,2.46,.39],[4.75,-13.63,3.64,2.64,2.35,.1]]){const g=_=>br(_,c,l,u,h,f,d,!1,!1,!0);c===4.98&&r(1,"坡顶小屋","俯身看屋顶，灰褐色的长笔顺着两道斜坡滑向屋檐。",c,l,3.12,1.29,2.77,-.46,g),c===-4.83&&r(2,"暖窗小屋","转到亮着灯的那一面。窗框挤出的深蓝色油彩，压在暖黄的边缘。",c,l,2.96,1.14,2.61,.76,g),g(t)}for(let c=-3;c<=3;c++)for(let l=-4;l<=4;l++){const u=l*4.62+e(-.52,.52),h=c*4.84+e(-.56,.56)-2.14;Jt(u)<10.68&&h>=-10||Jt(u)<7&&h>-16||u>0&&u<8&&h>8||e()<.16||br(t,u,h,e(2.1,3.64),e(2.28,3.32),e(1.51,2.94),e(-1.36,1.36))}for(let c=0;c<175;c++){const l=e(-le,le),u=e(20,33),h=ae(l,e(.5,1.53),u);h[1]+=tn(h[0],h[2])*.43,ui(t,h,e(1.03,2.48),!0,36)}for(let c=0;c<91;c++){const l=e(-18,18),u=e(-16,22);Jt(l-ls(u))<2.7||Jt(l)<4&&u<-6||ui(t,[l,.42+tn(l,u),u],e(.41,1.32),!0,98)}for(let c=0;c<24;c++){const l=e(-11,10),u=ls(l)+(c%2?-1:1)*e(1.91,2.45);l<-6&&u>0||ui(t,[u,tn(u,l)+.24,l],e(.28,.82),!0,87)}for(const[c,l,u,h,f]of[[-5.59,5.67,11.32,1.07,.5],[-4.67,5.14,8.35,1.04,3.67],[-6.87,5.76,9.66,.81,3.4],[-4.21,6.49,5.75,.75,2.31],[-3.59,6.62,4.52,.69,.26],[-5.64,7.23,7.78,.86,2.23]])Ua(t,[c,tn(c,l)-.11,l],u,h,!0,f,!0),t.block(c,l,h*1.36,h*1.21,u*.71);for(const[c,l,u]of[[-12,3,6],[13,1,5.3],[14.7,2.6,6.2],[14,-12,8.48],[-13,-15,6.3],[6,16,8.4],[-9,14,7]])Ua(t,[c,tn(c,l),l],u,.83,!0,e(.1,5)),t.block(c,l,1.26,1.18,u*.67);t.motes(175,16768620);const o={eye:[0,4.32,13.8],look:[.45,8.52,-9]},a=t.finish(o,[{pin:[-9.9,10.26,-20],eye:[-.58,3.17,9.9],look:[-8.34,7.87,-8]},{pin:[-5.43,7.4,6.4],eye:[-.65,2.19,8.38],look:[-5.39,5.73,5.75]},{pin:[2.48,3.22,-6.97],eye:[-1.47,1.78,-2.16],look:[1.37,3.07,-8.45],via:[-.19,1.78,2.77]},{pin:[2.01,18.97,-18.6],eye:[-.24,6.1,2.43],look:[4,14.84,-15.35],via:[-1.07,4.7,-1.34]}]);return a.studies=i,a.details=[{name:"白墙",eye:[-1.28,1.63,-6.12],look:[.38,1.61,-7.68],hint:"转动侧光，看墙上的短笔触怎样在门拱旁投下细小的阴影。"},{name:"屋瓦",eye:[2.84,2.94,5.44],look:[4.86,2.23,4.57],hint:"从烟囱往下看。较长的褐色笔触沿着屋顶的坡度叠在一起。"},{name:"窗沿",eye:[-2.18,1.34,4.24],look:[-3.32,1.24,3.26],hint:"留意灯光旁的蓝黑色窗框，横竖两笔交叠处尤其厚。"}],a}const zr=[2509880,5269811,5076798,7701569,6260040,5796928,6325332,4480561],Ia=[6520425,8494195,8689752,5670506,4945765,7112780,7904357],xh=[10465120,14143588,12892481,10335607,9481312,6523984],Tr=[6526359,6395032,7511966,7706523,5603970],d_=[16768987,16043219,15909839,16772327,16773083,16774633,16771034],f_=[11818357,14188690,13601689,10377062,13723793],yh=n=>2.58-.029*n*n,Fi=-1.6,Di=8.18,El=n=>1+.036*V(5*n+.7)+.06*st(3*n+1.1);function p_(n){const t=new mi(768,512,{depthBuffer:!0}),e=new on,i=new Pe,s=n.custom(new xi(50,50),`
  uniform mat4 reflection;
  varying vec4 projected;
  varying vec3 world;
  void main(){
    world=vec3(position.x,0.,position.y);
    projected=reflection*vec4(world,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,`
  uniform sampler2D imageReflection;
  uniform sampler2D paint;
  uniform sampler2D relief;
  uniform float tick;
  varying vec4 projected;
  varying vec3 world;
  void main(){
    vec2 uv=world.xz;
    vec2 coords=projected.xy/projected.w*.5+.5;
    vec4 pigment=texture2D(relief,uv*vec2(.114,.294)+.015*vec2(cos(tick*.32),sin(tick*.4)));
    float ripples=.48*sin(uv.y*12.+uv.x*1.5+tick*1.26)+.26*sin(uv.y*18.1+sin(3.1*uv.x)-tick*.81)+.41*sin(uv.x*3.+uv.y*5.7+tick*.9);
    vec2 offset=vec2(.003,.006)*(ripples+1.95*(pigment.r-.48))+.008*(pigment.ba-.5);
    vec3 view=normalize(cameraPosition-world);
    vec3 ref=texture2D(imageReflection,clamp(coords+offset,.002,.998)).rgb;
    vec2 surface=vec2(.53+.38*sin(.33*uv.x+.12*uv.y),.671+.232*sin(uv.y*.44+.13*sin(uv.x*1.1)));
    vec3 under=texture2D(paint,surface+offset).rgb;
    vec3 colour=mix(vec3(.165,.31,.318),under,.45);
    float fresnel=.36+.36*pow(1.-clamp(view.y,0.,1.),2.);
    colour=mix(colour,ref,fresnel);
    colour*=.975+.159*(pigment.g-.5)+.086*(pigment.r-.5);
    colour+=vec3(.156,.172,.15)*smoothstep(.56,1.19,ripples)*pigment.r;
    gl_FragColor=vec4(colour,1.);
  }`,{},{reflection:{value:i},imageReflection:{value:t.texture}});s.frustumCulled=!1;const r=new Y;s.onBeforeRender=(o,a,c)=>{if(!s.visible)return;const l=o.getRenderTarget();e.position.copy(c.position),e.position.y*=-1,c.getWorldDirection(r),r.y*=-1,e.up.set(0,-1,0),e.lookAt(r.add(e.position)),e.projectionMatrix.copy(c.projectionMatrix),e.updateMatrixWorld(),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.visible=!1,o.setRenderTarget(t),o.clear(),o.render(a,e),o.setRenderTarget(l),s.visible=!0},n.onDispose(()=>t.dispose())}function m_(n){const t=n.rand,e=(s,r,o)=>[s,yh(s)+r,Fi+o],i=[6654340,5338489,6982790,6585208,7575440,6915713];for(let s=0;s<62;s++){const r=n.color(i,.87,1.09);n.grid(4,31,(o,a)=>{const c=Di*(-1+2*(s+o)/62);return{p:e(c,0,a*2.22-1.11),c:zt(r,o===0?.7:1),u:.1+o*.046,v:.2+.14*a,m:-1,brush:[a*1.21,c*.46],normal:[c*.058,1,0],depth:.051}})}n.grid(100,10,(s,r)=>{const o=(s*2-1)*Di;return{p:e(o,-.26,r*2.25-1.125),c:Nn(5326670,.81+.13*V(o*26)),u:.43+s*.25,v:.139+r*.14,m:-1,normal:[-o*.058,-1,0],brush:[r,o*.4],depth:.061}});for(const s of[-1,1]){const r=(a,c,l,u,h)=>{for(let f=0;f<4;f++){const d=[1,1,-1,-1],g=[-1,1,1,-1];n.grid(188,4,(_,m)=>{const p=(_*2-1)*Di,E=xe(d[f],d[(f+1)%4],m),y=xe(g[f],g[(f+1)%4],m);return{p:e(p,a+u*E,c+l*y),c:zt(h,[1.21,1,.56,.84][f]*(1+.043*V(p*2))),u:.046+.888*_,v:.269-.045*E,m:.12,normal:[[p*.058,1,0],[0,0,1],[-p*.058,-1,0],[0,0,-1]][f],brush:[p*.32+c*.3,m*u+c+.042*V(p*3)],depth:.038}})}},o=s;r(-.105,o*1.1,.093,.176,Se(4816256)),r(-.289,o*1.09,.08,.037,Se(5323850)),r(.035,o*1.18,.026,.022,Se(8167330)),r(.603,o,.044,.052,n.color(Tr)),r(1.209,o,.067,.076,n.color(Tr,.91,1.02)),r(1.055,o,.046,.023,Se(9678510));for(let a=0;a<=8;a++){const c=(a/4-1)*Di,l=n.color(Tr),u=(h,f)=>e(c+h*.096,f,o+.098*s);for(let h=0;h<4;h++){const f=st(h*le/2),d=V(h*le/2);n.grid(4,22,(g,_)=>({p:e(c+.091*(f*(2*g-1)-d),.023+_*1.25,o+.091*(d*(2*g-1)+f)),c:zt(l,(1.07+.12*f)*(_<.07?.62:1)),u:.43+.04*g,v:.137+.24*_,m:.076,brush:[_*.72+c,g*.17],normal:[-d,0,f],depth:.033}))}n.beam(e(c,-.015,o),e(c,.151,o),.164,Nn(5204329),3,[0,0,0],6),n.beam(e(c,.137,o),e(c,.179,o),.159,Nn(10336428),2,[0,0,0],6);for(let h=0;h<7;h++){const f=t(-.9,.9),d=t(.17,.97);n.stroke(u(f,d),[.012,t(.05,.287),.005],[t(.008,.039),0,.009],n.color(Tr,.95,1.51),t(-.5,.5))}}for(let a=0;a<600;a++){const c=t(-Di,Di-.73),l=a%3===0?1.25:t(-.22,.034),u=s*(l>1?1.081:1.205),h=e(c,l,u),f=e(c+t(.07,.79),l+t(-.033,.031),u);n.stroke(h,Ie(f,h),[0,t(.014,.057),.008],n.color([6131856,8100267,5603206,4351857,6853014,10203818,8100242]),t(-.43,.44))}n.block(s*7.36,Fi,1.16,2.36,1.52);for(let a=0;a<2;a++)n.beam([7.3*s,-.16,Fi+.91*(2*a-1)],e(7.3*s,-.11,.91*(2*a-1)),.212,Nn(5002828))}}function g_(n,t,e,i=!1){const s=n.rand,r=Jt(t[0])<4.8&&t[2]>.5&&t[2]<8.4;for(let o=0;o<3;o++){const a=[11,9,7][o];for(let c=0;c<a;c++){const l=Yt*(c/a+o*.147)+s(-.09,.09),u=st(l),h=V(l),f=e*s(.85,1.14)*(1-o*.275),d=e*s(.94,1.1)*(.36+o*.28),g=n.color(i?[14788682,15644769,16431717]:f_),_=n.color(i?[16774324,16775641,16773009]:d_),m=e*(.236-.032*o);n.grid(r?6:4,r?11:7,(p,E)=>{const y=2*p-1,v=V(E*le),R=.023+.985*v**.71,x=m*y*R*(1+.062*V(l*6+E*13)),w=m*(.103*V(E*5+3*l)*v+y*.043),D=f*(.067+E)+e*.055*v*st(3*l+E),b=d*E*(.77+.23*E)+Jt(x)*(.31+.11*E)+e*(.096*V(l*2.47+o)*E**3+.052*v+.017*st(y*6+E)*v),S=Xe(g,_,Math.pow(E,.83)),L=zt(S,.921+.047*y+.034*V(y*5.6+E)+.04*v),C=y*.42*v+.1*V(l*4+E*3),F=-.32-o*.21-.06*V(E*Yt);return{p:Wt(t,[u*D-h*(x+w),b,h*D+u*(x+w)]),c:L,u:.52+.016*p,v:.646+.037*E,m:0,normal:[u*F+h*C,.95-o*.172,h*F-u*C],brush:[E*.21+l,p*.117+.006*V(6*E+l*2)],depth:e*.042}})}}for(let o=0;o<21;o++){const a=s(0,Yt);n.mark(Wt(t,ae(a,e*.36,e*s(.02,.07))),Wt(t,ae(a,e*s(.62,.92),e*s(.06,.206))),e*.086,n.color([16496449,16767559,16770915,16031267]))}n.glow(Wt(t,[0,e*.77,0]),e*2.4,Nn(i?16763740:16758689,.24))}function __(n){const t=n.rand,e=[[-3,7,2.45],[-.84,6.41,1.68],[2.32,6.36,1.96],[4.95,7.88,1.43],[-3.47,3.17,1.72],[1.17,3.48,2.41],[4.56,2.29,1.72],[-5.02,.18,1.18],[-1.57,-4.62,2.27],[3.33,-5.3,2.39],[-3.38,-7.23,1.86],[.16,-9,3.64],[4.5,-10,1.42],[-4.71,9.32,1.42],[1.57,10.51,3.47]],i=[],s=(r,o,a,c=!1)=>{if(i.some(([g,_,m])=>(r-g)**2+(o-_)**2<((a+m)*.765)**2))return;i.push([r,o,a]);const l=n.color([...Ia,...Ia,6722937,10923880,9940628,9602976],.85,1.26),u=t(0,Yt),h=t(.041,.074),f=(g,_)=>{const m=u+g*(Yt-.25),p=a*(1-.1*st(3*m)+.056*V(5*m))*(1-.05*st(9*m));return[r+p*st(m)*_,h+a*(.12*_*_+.046*V(4*m)*_),o+.81*p*V(m)*_]},d=Jt(r)<5&&o>.5&&o<8.4;n.grid(d?33:20,d?5:3,(g,_)=>({p:f(g,_),c:zt(l,.79+.23*_+.082*st(g*23)),u:.15+.12*g,v:.67+.034*_,m:.14,normal:[0,1,0],brush:[r+st(g*Yt)*_*a*.33,o+V(g*Yt)*_*a*.62],depth:.026}));for(let g=0;g<11;g++){const _=t(),m=f(_,.12),p=f(_,.95);m[1]+=.012,p[1]+=.009;const E=Ie(p,m);n.stroke(m,E,[-E[2]*.21,.009,E[0]*.21],zt(l,t(.72,1.37)),.41)}c&&g_(n,[r+.018,h+.034,o],a*t(.52,.78),t()<.19)};for(const[r,o,a]of e){s(r,o,.355,!0);for(let c=0;c<52;c++){const l=t(0,Yt),u=a*dh(t()),h=r+st(l)*u,f=o+V(l)*u*.57,d=t(.102,.318);s(h,f,d,d>.17&&t()<.2)}}for(let r=0;r<2200;r++){const o=t(-7.6,7.6),a=t(-11,12.7);n.stroke([o,.017,a],[t(.047,.485),0,t(-.02,.03)],[0,.018,t(.017,.088)],n.color([6918265,7244665,10331785,9021860,8883363,9745070,9480311,6710147]),t(-.51,.4))}}function v_(n,t,e,i,s){const r=n.rand,o=a=>[t+s*.24*V(4*a+.4*t),.11+i*a,e+s*.19*st(6*a)];n.tube(o,a=>s*(.193-.131*a),n.color([3950129,4602412,5787706,4536891]),15,10);for(let a=0;a<9;a++){const c=r(0,Yt),l=o(r(.32,.77)),u=Wt(o(1),ae(c,r(-.88,.87),s*r(.71,1.5)));n.beam(l,u,s*.054,n.color([4933934,5460275,4080179]),7,ae(c+.65,-.33,.54),5,.14),ui(n,u,s*.813,!1,78);for(let h=0;h<22;h++){const f=r(0,Yt),d=Wt(u,ae(f,r(-.7,.49)*s,r(.51,1.08)*s)),g=r(1.4,4.28),_=n.color(a%4?zr:Ia,.97,1.34),m=p=>Wt(d,[.12*V(p*5+f)+.24*p,-g*p,.12*st(p*4)]);for(let p=0;p<8;p++){const E=p/8,y=m(E),v=m(E+.167);n.stroke(y,Ie(v,y),[r(.047,.175),.02,r(-.122,.114)],zt(_,r(.76,1.35)),r(-.54,.54),.137,1),h%2===0&&n.stroke(Wt(y,[.042,0,.02]),[r(-.2,.17),-.36,.087],[.075,.01,.044],n.color(a%3?zr:xh),.58,.137,1)}}}}function x_(n){const t=n.rand;n.grid(148,17,(e,i)=>{const s=e*Yt,r=El(s)+i*.89,o=st(s)*r*8.11,a=V(s)*r*14.5;return{p:[o,-.12+dh(i)*2+.24*st(s*8)*i,a],c:n.color(zr),u:.14+.2*st(3*s),v:.25+.17*i,m:.13,normal:[0,1,0],brush:[o*.37,a*.37],depth:.125}});for(let e=0;e<3;e++)n.grid(122,21,(i,s)=>{const r=i*Yt,o=[32,23,16][e]+V(r*8+e*2)*1.47;return{p:[(o-4)*st(r),(.94+.11*V(7*r))*s*(31-e*9.12)-.32,(o+3)*V(r)],c:zt(Se(e===0?9022324:5865553),.75+.14*V(43*r)+.38*s),u:.25+.23*V(r*3),v:.36+.063*st(s*3-.3+r*4),m:.34,normal:[-st(r),0,-V(r)],brush:[s*3,i*32],depth:.14}});for(let e=0;e<10;e++){const i=(e/10+.021)*Yt;v_(n,st(i)*11.34,V(i)*15.45,t(6.34,9.2),t(1.64,2.62))}for(let e=0;e<147;e++){const i=t(0,Yt),s=t(1.11,1.49),r=[st(i)*8.3*s,t(.48,3.48),V(i)*14.6*s];Jt(r[2]-Fi)<1.37||ui(n,r,t(.84,2.31),!1,53)}for(let e=0;e<237;e++){const i=t(0,Yt),s=El(i)+t(-.18,.096),r=st(i)*8.24*s,o=V(i)*14.55*s;if(Jt(o-Fi)<1.32)continue;const a=t(.37,1.57);for(let c=0;c<18;c++){const l=[r+t(-.31,.31),t(-.15,.2),o+t(-.39,.39)],u=t(.58,1.2)*a,f=[t(-.62,.61)*u,u,t(-.62,.62)*u];if(n.stroke(l,f,[t(.027,.118),.02,t(-.086,.09)],n.color(c%8?zr:xh),t(-2.6,2.6),t(.046,.224)),c%9===0&&e%4===0){const d=Wt(l,f);for(let g=0;g<4;g++)n.stroke(d,ae(g*1.57,.103,.08),[.068,0,.08],n.color([15053617,16041034,16049315]),.27)}}}}function y_(n){const t=new Xs(n,11782556,.026,882);t.uniforms.wobble.value=.59,t.fov=53,t.speed=2.82,t.limit=12.48,t.ceiling=7.61,t.scene.background=new se().setRGB(.78,.854,.759);const e=t.custom(new Ks(1,32,16),`
    varying vec3 dir;
    void main(){dir=position;vec4 pos=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=pos.xyww;}
    `,`
    uniform sampler2D paint;
    varying vec3 dir;
    void main(){
      vec3 p=normalize(dir);
      vec3 shade=texture2D(paint,vec2(.36+p.x*.27,.368+p.z*.063)).rgb;
      vec3 light=mix(vec3(.63,.767,.619),vec3(.91,.945,.83),smoothstep(.43,1.,p.y));
      gl_FragColor=vec4(mix(shade,light,.61),1.);
    }
    `,{depthWrite:!1,depthTest:!1});e.renderOrder=-100,e.frustumCulled=!1,p_(t),m_(t),__(t),x_(t),t.motes(306,16773034);const i=t.finish({eye:[.14,1.79,8.68],look:[0,.42,Fi]},[{pin:[.95,.38,3.48],eye:[.06,.72,5.36],look:[1.4,.46,2.02]},{pin:[-.79,3.66,-.43],eye:[-.45,1.12,-3.57],look:[1.53,1.99,-.16],via:[-.93,1.15,-1.31]},{pin:[5.31,2.9,-1.88],eye:[-1.93,4.12,-1.58],look:[6.87,2.51,-1.31],via:[-1.74,4.68,-3.42]},{pin:[-2.77,.28,2.07],eye:[3.27,2.29,5.79],look:[-1.06,.61,-1.04],via:[1.33,4.44,2.49]}]),s=i.constrain;return i.constrain=(r,o)=>{s(r,o),r.x=Lt(r.x,-8.33,8.33);const a=yh(r.x);Jt(r.z-Fi)<1.42&&Jt(r.x)<Di&&(o.y<a-.21&&a>1.13?r.y=ue(r.y,a-.53):r.y=be(r.y,a+.58))},i.details=[{name:"花瓣",eye:[.83,.66,4.16],look:[1.21,.21,3.44],hint:"每层花瓣都从深粉扫到亮白。转动侧光，看看翘起的花尖。"},{name:"桥栏",eye:[-1.39,3.95,-1.21],look:[.84,3.22,-1.06],hint:"沿着桥面望过去，蓝绿色的长笔触顺着桥拱弯向岸边。"},{name:"浮叶",eye:[.11,.81,1.57],look:[1.65,.03,3.14],hint:"斜着看叶面上的短笔触，和底下随水波断开的倒影。"}],i}function M_(n){const t=yi(4873),e=[[-5.8,3.08,-1.8],[5.5,3.43,-1.4],[-4.3,3.66,4.1],[4.6,3.45,5.2],[-7.7,3.82,1.3],[7.64,4.35,1.8],[-.72,3.44,8.7],[7.44,3.6,7.25],[-6.72,4.04,7.7],[-9.76,4.25,-6],[9.87,3.82,-6.1],[-4.73,2.67,-12.7],[.92,2.33,-13.76],[6.87,2.53,-13.54]];for(const[i,s]of[[13.1,16],[18.6,21],[24.1,29]])for(let r=0;r<s;r++){const o=(r+t(-.31,.31))*Yt/s,[a,c,l]=ae(o,t(2.67,4.35),i+t(-1.44,1.35));e.every(([u,,h])=>Math.hypot(u-a,h-l)>3.85)&&e.push([a,l<-9?c*.77:c,l])}for(const[i,s,r]of[[.23,.741,.286],[.65,.81,.398],[.922,.718,.442],[.515,.678,.406],[.808,.681,.458],[.063,.683,.426]]){const[o,,a]=n.project(i,s,n.expected(s)),c=n.project(i,r,n.expected(s))[1];e.push([o,.85*c,a-.96])}return e}function S_(n){const{w:t,h:e,subject:i,d:s,extent:r,index:o}=n,a=s.slice();for(let c=0;c<n.N;c++){if(!i[c]||c/t>e*.625||r[c]>9)continue;const l=c%t,u=Math.floor(c/t);let h=a[c];for(let d=-6;d<=9;d+=3)for(let g=-6;g<=6;g+=3){const _=o(l+g,u+d);i[_]&&r[_]>4&&(h=Math.max(h,a[_]))}const f=.51+.11*st(l/t*9);s[c]=Math.max(a[c],Math.min(h*.93,.92),f)}}const Us=[5585202,5846848,6443577,6766635,5452577],bl=[3425841,3619627,5136427,4544566,2571057,4215874],E_=[9672520,10398581,8751682,7636056,7836029,11906405];function Mh(n,t,e,i,s=!0){n.endSurface();const r=n.rand,o=Math.hypot(t,i)<11,a=[t,n.floor(t,i)-.076,i],c=r(0,Yt),l=Wt(a,ae(c,.43*e,.105*e)),u=ae(c+1.3,0,e*.094),h=f=>Wt(Xe(a,l,f),zt(u,V(Math.PI*f)));n.tube(h,f=>e*(.088-.031*f+.01*V(10*f)),n.color(Us),8,9,.08),n.block(t,i,e*.115,e*.115,l[1]);for(let f=0;f<10;f++){const d=f*Yt/10,g=Wt(a,ae(d,.053*e,.19*e));n.beam(g,h(.24),.011*e,n.color(Us),4,ae(d,.021*e,-.068*e),4,2.8);const _=n.color(f%3?Us:[9732932,9072720,7963467]);n.tube(m=>Wt(h(m),ae(d+.65*m,0,e*(.084-.03*m))),m=>e*(.009+.006*V(3.14*m)),_,7,4,.03)}for(let f=0;f<7;f++){const d=c+f*2.4+r(-.29,.29),g=Wt(l,ae(d,r(.163,.423)*e,(f===0?.05:r(.211,.411))*e)),_=Wt(Xe(l,g,.51),ae(d+1.4,r(-.13,.024)*e,.094*e));n.beam(h(r(.56,.98)),_,e*.036,n.color(Us),4,ae(d,-.054*e,.022*e),5,.67),n.beam(_,g,e*.028,n.color(Us),4,ae(d+.78,0,.048*e),5,.39);const m=r(.202,.304)*e,p=m*r(.71,1.07),[E,y]=s?[[.249,.474],[.553,.493],[.339,.511],[.834,.547],[.188,.544]][r()*5|0]:[.274,.562],v=n.color(bl,.94,1.28),R=(w,D)=>{const b=1+.123*V(w*4+d+3*D)*st(D)+.11*V(D*6.2+w*2)*st(D);return zt(ae(w,V(D)*p,m*st(D)),b)};n.grid(o?14:9,o?8:6,(w,D)=>{const b=w*Yt,S=(.5-D)*Math.PI,L=R(b,S),C=ae(b,V(S),st(S));return{p:Wt(g,L),c:zt(v,.92+.37*C[1]+.15*C[0]),u:E+.074*C[0]+.026*C[2],v:y-.061*C[1]+.014*C[2],m:s?.68:.23,normal:C,brush:[w*4,D*1.75],depth:m*.134}});const x=o?146:53;for(let w=0;w<x;w++){const D=r(0,Yt),b=r(-1.19,1.32),S=r(.984,1.086),L=(j,z)=>Wt(g,zt(R(j,z),S)),C=L(D,b),F=L(D+.32*V(3*D+d+b)+r(-.19,.19),b+r(.159,.406)),N=m*r(.056,o?.13:.19),U=V(b)*.47+.21*st(D-.8)+r(-.46,.41),O=n.color(U>.171?E_:bl,.82,1.29);n.stroke(C,Ie(F,C),[N*st(D),N*r(-.39,.38),N*V(D)],O,r(-.68,.69),.018,1)}}for(let f=0;f<(o?122:38);f++){const d=r(-.28,.49)*e,g=t+d,_=i+r(-.32,.32)*e-.32*d,m=r(.068,.25)*e,p=n.floor(g,_)+r(.02,.085);n.stroke([g,p,_],[m,n.floor(g+m,_-.3*m)-p+.06,-.3*m],[.023,.018,r(.031,.117)],n.color([6767961,8935739,10119488,6766666,11830090]),r(-.42,.47))}n.endSurface()}const wr=[12155410,13931541,13207062,14986543,14590763,15054400,11826966,11234069],b_=[9001243,10510353,12486428,10056748,8937497,11636020,10910996],Tl=[15382077,16764241,15845207,15382084,16307569,16767865,15185711,15972665],hs=[6844471,5598775,6320446,7897155,5072190,5599567,9341505],Na=[7506775,10855274,10329699,6522217,7638132,7506279,11907724],Vr=(n,t)=>.275*V(n*.32+.71)*st(t*.28)+.44*V(.33*t+.11*n)+.18*st(.43*n-.22*t)+.083*be(0,-t-2),Oo=(n,t)=>Jt(t-.46*n-9.65-.82*V(n*.63)),di=(n,t)=>[n,Vr(n,t),t];function T_(n,t,e,i){const s=n.rand,r=[3294777,4671541,4018492,4017199,5329980],o=di(t,e),a=Wt(o,[.081*i,i*.52,0]);n.beam(o,a,.083*i,n.color(r),8,[.114*i,.09,-.08*i],8,.42),n.block(t,e,i*.17,i*.17,o[1]+.62*i);for(let c=0;c<11;c++){const l=s(0,Yt),u=Wt(a,ae(l,i*s(.15,.47),s(.23,.73)*i));n.beam(Xe(o,a,.84),u,i*.037,n.color(r),7,ae(l+.2,s(-.43,.29),.36),5,.16);const h=i*s(.251,.409);ui(n,u,h*.93,!1,57);for(let f=0;f<392;f++){const d=s(0,Yt),g=s(-.69,1.38),_=v=>Wt(u,ae(d+v*.26,h*.84*V(g+v),h*1.03*st(g+v))),m=_(0),p=_(s(.12,.57)),E=s(.047,.109)*h,y=n.color(f%4===0||g>.69?Na:hs,.81,1.3);n.stroke(m,Ie(p,m),[st(d)*E,.08*E,V(d)*E],y,s(-1.15,1.34),.062,1)}}}function Bo(n,t,e,i){const s=n.rand,r=di(t,e),o=[s(-.23,.23),i,s(-.21,.17)],a=n.color([12068625,13905682,15613459,11478802,15222039]);n.stroke(r,o,[.023,0,.01],n.color(hs),.54,.079);const c=Wt(r,o),l=Array.from({length:5},(f,d)=>({angle:d*Yt/5+t+e*.41,rise:s(.047,.092),reach:s(.091,.153),tone:s(.88,1.13),curl:s(0,Yt)})),u=s(0,1e9)|0,h=Jt(t)<4.72&&Jt(e-4.3)<6.9;n.onStem(r,.079,()=>{n.rand=yi(u);for(const{angle:d,rise:g,reach:_,tone:m,curl:p}of l)n.grid(h?12:7,h?8:4,(E,y)=>{const v=E*2-1,R=d+v*(.92-.15*y)+.12*V(y*2.42+p),x=V(v*7.2+p+y*.53)+.61*st(v*14-p),w=1-v*v,b=.005+(.83+.17*w+.047*x*y)*_*y,S=g*y*(.39+.61*y+.13*w+.11*x*y+.05*V(10*y+p))+.006*st(p),L=Xe(Se(5640487),zt(a,m),Math.min(1,.1+y*2.7)),C=Xe(L,Se(16742449),y**4*(.19+.115*x)),F=.912+.111*w+.067*x-.064*V(1.9*R);return{p:Wt(c,ae(R,S,b)),c:zt(C,F),u:.45+.021*y,v:.64+.028*E,m:0,normal:ae(R,.98-.4*y,-.17-.62*y),brush:[p+y*.18,E*.102+.008*V(6*y+p)],depth:.009}});const f=Wt(c,[0,.026,0]);if(n.oval(f,[.036,.023,.035],Se(4530218),.15,h?11:6,0),h){for(let d=0;d<15;d++){const g=d*Yt/15,_=Wt(f,ae(g,n.rand(.007,.02),n.rand(.025,.042)));n.oval(_,[.004,.007,.0045],Se(d%4===0?13862962:2759993),.14,5,0)}n.oval(Wt(f,[0,.017,0]),[.012,.012,.012],Se(14394936),.2,7,0)}n.rand=s})}function w_(n){const t=n.rand;n.grid(128,128,(i,s)=>{const r=(i-.5)*75,o=(s-.5)*75,a=Oo(r,o)<1.27;return{p:[r,Vr(r,o)-.01,o],c:n.color(a?hs:wr),u:.44+i*.52,v:.74+.05*V(45*s)+.035*V(42*i+s*22),m:a?.11:.43,normal:[0,1,0],brush:[r*.34+o*.19,o*.46],depth:.089}});const e=(i,s,r,o,a)=>{const c=.12+.14*st(i[0]*2+i[2]*1.72),l=[.72*s[0]+.055,r,.6*s[2]],u=Wt(i,s),h=n.color(Tl),f=n.color(b_),d=.108;if(n.stroke(i,s,[o*.48,.004,.013],f,-.59,d),n.stroke(Wt(i,[.015,.009,.006]),s,[o*.31,.007,-.014],n.color(wr),-.41,d),n.stroke(u,l,[o,.004,.027],h,c,d,1),a){const g=[o*.58,0,-o*.46];for(let _=0;_<5;_++){const m=_*.17,p=_%2===0?1:-1;n.stroke(Wt(u,zt(l,m)),Wt(zt(l,.41),zt(g,p)),[o*.43,-o*.09,.013],_%3===0?zt(h,.81):zt(h,1.14),.23,d,1)}}};for(let i=0;i<14600;i++){const s=t(-26,26),r=t(-23,26);if(Jt(s)<9&&Jt(r-5)<11)continue;const o=Oo(s,r),a=.72+.12*V(.76*s+r*.5),c=n.color(o<1.1?hs:wr),l=t(.092,.43);n.stroke(di(s,r),[.17+.21*V(s*.71),t(.66,1.19)*a,t(-.24,.2)],[l,.04,.085],c,-.3,.126),n.stroke(Wt(di(s,r),[0,a*.84,0]),[t(.24,.67),.14,t(-.19,.16)],[l*.21,.128,.034],o<1.1?n.color(hs):n.color(Tl),.21,.11,1)}for(let i=0;i<17300;i++){const s=t(-10.5,10.5),r=t(-7,16),o=di(s,r),a=Oo(s,r);if(a<.56){t()<.13&&n.stroke(o,[.28,.137,.064],[.068,.007,.066],n.color(Na),.31);continue}if(a<1.72||r<-5.8){t()<.037&&Bo(n,s,r,t(.44,.88));const f=t(.21,.45);n.stroke(o,[t(-.18,.34),f,t(-.15,.18)],[.081,.01,.048],n.color(hs),-.46,.074),n.stroke(o,[t(-.28,.24),f*.82,t(-.1,.12)],[.056,.009,.038],n.color(Na),.81,.081);continue}if(t()<.0045){Bo(n,s,r,t(.91,1.18));continue}const c=t(.47,.78)+.113*V(s*.94+r*.7)+.12*st(.68*s+.86*r),l=.147+.11*V(s*.6+r*.93),u=[t(.014,.22)+l,c,t(-.11,.133)],h=t(.033,.085);e(o,u,t(.154,.286),h,Jt(s)<5&&Jt(r-4)<6&&i%2===1),i%3===0&&n.stroke(o,[l+.2,.56,.01],[h,.006,.043],n.color(wr),.76,.15)}for(let i=0;i<137;i++){const s=t(-9.8,9),r=.46*s+9.65+.82*V(s*.63)+t(.84,1.6)*(i%2===0?1:-1);Bo(n,s,r,t(.35,.94))}}function A_(n){const t=new Xs(n,10073524,.0142,8608),e=t.rand;t.floor=Vr,t.fov=58,t.limit=17.4,t.ceiling=10.5,t.speed=3.06,t.uniforms.wobble.value=.82,_h(t,!1),vh(t,!1),w_(t);for(let r=0;r<143;r++){const o=e(-le,le),a=e(15,28),c=st(o)*a,l=V(o)*a-2,u=l>9&&Jt(c)<10?l+13:l;ui(t,Wt(di(c,u),[0,e(0,.64),0]),e(.89,2.61),!1,38)}for(const[r,o,a,c]of[[8.15,-3.22,10.16,1.48],[7.44,-3.5,7.72,1.21],[6.21,-3.06,5.54,1.15],[9.35,-4.33,6.41,.97],[8.55,-4.15,9.79,1.35],[-12,-8,6,1.24],[-14,-8,7.6,1.29],[-12,12,5.58,1.07],[6.78,24.6,7.6,1.48]]){Ua(t,di(r,o),a,c,!1,e(0,5.86),r>5&&o<0),t.block(r,o,c*1.26,c*1.18,a*.69);for(let l=0;l<4;l++){const u=r+e(-1.16,1.21),h=o+e(.39,1.41);ui(t,Wt(di(u,h),[0,.51,0]),e(.64,1.38),!1,86)}}for(const[r,o,a]of[[-5.99,-1.62,2.8],[-8.54,-5.82,2.63],[-3.46,-11.41,2.19],[2.08,-8.43,2.04],[11,-7,2.53],[7.67,13.76,3.63],[-8.11,15.27,3.2]])T_(t,r,o,a);t.motes(191,16768389);for(const[r,o,a]of[[-3.9,3.7,19.7],[4.7,3.12,17.9],[.6,3.53,24],[-13.5,3.84,2],[-10.5,3.68,9.9],[-15.4,3.19,-2.4]])Mh(t,r,o,a,!1);const i=t.finish({eye:[0,2.31,11.1],look:[-.15,4.87,-5.43]},[{pin:[.32,1.18,4.71],eye:[-.62,1.91,5.87],look:[2.32,.97,-1.57]},{pin:[8.22,6.13,-3.31],eye:[4.73,1.89,1.77],look:[7.39,4.83,-2.68]},{pin:[-5.73,2.19,-.71],eye:[-3.52,1.6,1.64],look:[-6.22,2.17,-1.47],via:[.19,2.13,2.49]},{pin:[-6.72,15.93,-22.15],eye:[-.78,4.07,7.78],look:[1.83,10.14,-8.04]}]);i.details=[{name:"野花",eye:[-.42,2.116,5.34],look:[-.12,1.435,4.39],hint:"几笔朱红从花心向外翻起，每一片花瓣都有自己的弧度。"},{name:"麦穗",eye:[1.63,1.81,4.3],look:[1.36,1.32,3.41],hint:"靠近看，短小的淡黄笔触在深色的麦秆上交替分叉。"},{name:"柏树",eye:[4.75,2.21,-1.24],look:[7.78,4.6,-3.81],hint:"顺着树冠向上看，蓝黑与深绿的弯笔交错着向上延伸。"}];const s=i.constrain;return i.constrain=(r,o)=>{s(r,o),r.y=be(r.y,Vr(r.x,r.z)+1.26)},i}const jn=n=>window.__assets?.[n]||"./"+n;function ko(n){return jn("art/"+n+".webp")}const fi=[{id:"star",title:"星月夜",titleEn:"The Starry Night",author:"文森特·梵高",authorEn:"Vincent van Gogh",year:"1889",place:"法国 · 圣雷米",size:"73.7 × 92.1 cm",collection:"纽约现代艺术博物馆",source:"https://www.moma.org/collection/works/79802",introduction:"天还没亮，梵高从圣雷米疗养院的窗前望出去。田野上空，只有一颗格外大的晨星。后来他在白天分几次画下这片夜空，还为它添上了窗外看不到的村庄。",stops:[{name:"晨星",title:"比日出更早的光",photo:[.353,.535],story:"梵高写信告诉弟弟提奥，日出前很久，他就从窗子里看见了一颗很大的晨星。找找柏树右边那团白光，藏在一圈圈浅黄和蓝白笔触里的，正是金星。",hint:"沿着光晕的边缘看，短笔触一圈接着一圈。"},{name:"柏树",title:"把柏树移到眼前",photo:[.207,.39],story:"梵高把远处的柏树拉到画面前方，让树梢几乎碰到画布的上沿。顺着暗绿和褐色的长线往上看，树像一簇火焰，把山脚和夜空连在一起。",hint:"从树旁向村庄移动，留意树和远山错开的速度。"},{name:"村庄",title:"窗外看不见的村庄",photo:[.568,.82],story:"从疗养院那扇窗户望出去，其实看不见这座村庄。梵高把从别处看来的景色放到蓝色山丘下。只有教堂的尖顶冲破屋脊，和左边高高的柏树遥遥呼应。",hint:"站到屋檐下，抬头找那道细长的尖顶。"},{name:"星涡",title:"在白天画一片夜空",photo:[.534,.314],story:"这片星空的灵感来自夜色，画布却是在白天分几次完成的。梵高改变了星月的形状，给它们添上光晕。顺着蓝白色的长笔触走，目光会在天空中绕上一个大圈。",hint:"抬头看，两股笔触在天空中向相反的方向卷起。"}],src:ko("star"),thumbnail:jn("art/star-small.webp"),accent:"#f2d590"},{id:"bridge",title:"日本桥",titleEn:"The Japanese Footbridge",author:"克劳德·莫奈",authorEn:"Claude Monet",year:"1899",place:"法国 · 吉维尼",size:"81.3 × 101.6 cm",collection:"美国国家美术馆",source:"https://www.nga.gov/artworks/74796-japanese-footbridge",introduction:"莫奈提起画笔之前，先做了园丁。他在吉维尼的家附近辟出池塘，栽上睡莲，架起一座小桥。1899 年，他站在同一个位置，画了十二次这座水园。",stops:[{name:"睡莲",title:"浮在水面的几笔粉白",photo:[.57,.685],story:"池塘的形状、水里的睡莲和岸边的植物，都经过莫奈的安排。靠近水面，花瓣只剩下几小块粉白和淡黄。向后退一点，零散的色点就连成了横穿池塘的花带。",hint:"从花瓣的高度望向对岸，看睡莲如何排成一条曲线。"},{name:"拱桥",title:"同一个位置，十二次凝望",photo:[.51,.245],story:"1899 年，莫奈从一个固定位置画了十二幅以拱桥和水园为主题的作品。这一幅里，桥拱几乎贴住画面上沿，天际线被挤了出去，眼前只剩下花园。",hint:"从桥底穿过，再回望桥的弧线。"},{name:"水园",title:"画家先造了一座花园",photo:[.866,.48],story:"1893 年，莫奈在自家铁路对面买下一片湿地，向村议会申请引水。几年后，这座亲手营造的水园才频频出现在他的画布上。",hint:"沿桥面看向两岸，找一找桥栏和水中相同的蓝绿色。"},{name:"倒影",title:"桥在水里还有一座",photo:[.395,.897],story:"沿着画布下缘，有一道暗色弧线。那是桥底在水中的倒影。岸上的绿意向下延伸，水面上的睡莲却横向铺开。莫奈让这两个方向的笔触在池塘里相遇。",hint:"俯身看水，让视线在水草和桥影之间移动。"}],src:ko("bridge"),thumbnail:jn("art/bridge-small.webp"),accent:"#dbecd0"},{id:"wheat",title:"有柏树的麦田",titleEn:"Wheat Field with Cypresses",author:"文森特·梵高",authorEn:"Vincent van Gogh",year:"1889",place:"法国 · 圣雷米",size:"73.2 × 93.4 cm",collection:"纽约大都会艺术博物馆",source:"https://www.metmuseum.org/art/collection/search/436535",introduction:"南法盛夏，梵高把画架支在麦田前。被太阳晒热的麦穗、骤然拔起的柏树，连天上的云都在动。他用厚厚的颜料，给看不见的风画出了形状。",stops:[{name:"麦浪",title:"一层层堆起的热风",photo:[.505,.788],story:"这幅画是梵高在户外对着实景画的。厚重的颜料留住了笔锋扫过的痕迹。前方的麦穗一齐向斜上方弯去，远处金黄的短线又几乎横了过来。",hint:"放低视线，看看风怎样从一排麦穗传到下一排。"},{name:"柏树",title:"阳光下的深色剪影",photo:[.851,.415],story:"1889 年 6 月底，梵高开始集中描绘圣雷米的柏树。他曾把树形比作方尖碑。画里这一对深绿的树从金黄里直立起来，最高的树梢几乎探出画布。",hint:"绕到树旁，再回头看天空和金色的麦田。"},{name:"橄榄树",title:"不同方向的笔锋",photo:[.248,.704],story:"左侧低矮的橄榄树上，银绿色的小笔弯来折去。把它和旁边斜落的麦秆、远处竖起的柏树放在一起看，三种植物各有自己的生长方向。",hint:"靠近枝叶，找出银绿色里最亮的那一笔。"},{name:"云山",title:"又画了两次的夏天",photo:[.44,.234],story:"梵高很喜欢这幅夏日风景。到了九月，他又在画室里画了两幅，一幅和原作大小相近，另一幅更小，打算送给母亲和妹妹。",hint:"追着白云的轮廓，看看它怎样重复蓝色山脊的起伏。"}],src:ko("wheat"),thumbnail:jn("art/wheat-small.webp"),accent:"#ffdf99"}],Hr=[{id:"own",title:"普罗旺斯的农舍",titleEn:"Farmhouse in Provence",author:"文森特·梵高",authorEn:"Vincent van Gogh",year:"1888",place:"法国 · 阿尔勒",size:"46.1 × 60.9 cm",collection:"美国国家美术馆",source:"https://www.nga.gov/artworks/52178-farmhouse-provence",introduction:"1888 年 2 月，梵高来到法国南方的阿尔勒。抵达的时候，地上还积着雪。他想画的是能把景物照成一片片纯色的阳光。这幅农舍里，连浅色的石墙都闪着蓝和橙。",stops:[{name:"田埂",title:"麦田里的一点红",photo:[.355,.748],story:"梵高在金色的田埂上点了些红花。靠近看，花周围还穿插着墨绿色的短线。红和绿挨在一起，两种颜色看上去都亮了一点。",hint:"先看红花，再退远一步，让红和绿在眼里交织。"},{name:"石墙",title:"石头上有几种灰",photo:[.526,.635],story:"从远处看这道矮墙是灰的。近一点，仔细找找，蓝紫的笔触之间夹着一点橙黄。两种颜色留在各自的位置上，一直延伸到拐弯处。",hint:"让光线横扫同一块石头，观察笔触之间细小的阴影。"},{name:"门柱",title:"一条拐了弯的白路",photo:[.635,.363],story:"顺着近处的墙往前走，石墙拐了个弯，在两根门柱之间留下一段窄窄的入口。梵高很喜欢日本浮世绘，画里醒目的轮廓和大片平涂的颜色，正好让人想起那些版画。",hint:"看看一条深蓝的轮廓，怎样把石柱从草垛前分出来。"},{name:"农舍",title:"南方的光落在墙上",photo:[.168,.299],story:"梵高到阿尔勒时，想找到一种强烈的南方日光。看这栋小屋，照亮的墙面几乎连成整块明黄，屋顶边缘却压着一道深蓝。只用很少的线条，屋子就立了起来。",hint:"沿着橙色屋顶找蓝色边线，再看墙上的青绿门窗。"}],src:jn("art/farm.webp"),thumbnail:jn("art/farm-small.webp"),accent:"#f2d590"},{id:"own",orchard:!0,title:"橄榄树",titleEn:"Olive Trees",author:"文森特·梵高",authorEn:"Vincent van Gogh",year:"1889",place:"法国 · 圣雷米",size:"72.7 × 92.1 cm",collection:"纽约大都会艺术博物馆",source:"https://www.metmuseum.org/art/collection/search/437998",introduction:"1889 年 11 月，梵高画了五幅橄榄园。这幅画里，树冠上的碎色、树干的曲线和地面上的长笔触各有方向。梵高希望看画的人，仿佛能闻到泥土的气味。",stops:[{name:"泥土",title:"从泥土的颜色开始",photo:[.45,.837],story:"谈起这组作品时，梵高说自己想让画带着乡野的气息，甚至让人闻到土地的味道。脚下的土路掺着紫、赭黄和绿，几道长长的笔触像一道道浅沟。",hint:"看一眼树下的暗紫色，再把视线移向近处的暖黄。"},{name:"树干",title:"弯曲的树干",photo:[.637,.701],story:"这组橄榄园是梵高对着实景画的。走近一棵树，在树冠下找找那些有棱角的转折。树干往上分叉的地方，弯曲的笔迹也跟着一分为二。",hint:"从这里沿着树干抬头看，长线逐渐散成短笔触。"},{name:"枝叶",title:"一片绿里藏着多少颜色",photo:[.256,.485],story:"梵高在这些画里用上了让人想起修拉的点状笔法。树冠上，墨绿之间夹着柠檬黄、蓝和赭色。隔着一段距离看，它们合在一起，像叶子在反光。",hint:"对比相邻的亮色点，找出最接近金黄的一笔。"},{name:"天空",title:"同一片果园，五次落笔",photo:[.52,.191],story:"画这些橄榄树时，梵高也在回应朋友高更和贝尔纳的新作。他选择从眼前的果园出发。看看树梢以上，天空里也能找到树叶那样一点一点排开的颜色。",hint:"对照原画，看看天空和树叶之间相似的点状笔迹。"}],src:jn("art/olive.webp"),thumbnail:jn("art/olive-small.webp"),accent:"#f3d39c"}];function On(n,t,e,i=0){const s=document.createElement("canvas");s.width=t,s.height=e;const r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle="#e3dccb",r.fillRect(0,0,t,e),r.imageSmoothingQuality="high";const o=n instanceof HTMLImageElement?n.naturalWidth:n.width,a=n instanceof HTMLImageElement?n.naturalHeight:n.height;return r.drawImage(n,i*o,i*a,o*(1-2*i),a*(1-2*i),0,0,t,e),r}async function R_(n){const t=new Image,e=URL.createObjectURL(n);try{t.src=e;try{await t.decode()}catch{t.src=await new Promise((o,a)=>{const c=new FileReader;c.onerror=()=>a(c.error),c.onload=()=>o(String(c.result)),c.readAsDataURL(n)}),await t.decode()}const{naturalWidth:i,naturalHeight:s}=t;if(Math.min(i,s)<32||Math.max(i/s,s/i)>6)throw new Error("DIM");const r=Math.min(1,2400/Math.max(i,s));return On(t,Math.round(r*i),Math.round(r*s)).canvas}finally{URL.revokeObjectURL(e)}}function wl(n,t){const e=On(n,34,27,t).getImageData(0,0,34,27).data,i=new Float32Array(e.length*.75),s=[0,0,0];for(let a=0;a<e.length;a+=4)for(let c=0;c<3;c++)s[c]+=e[a+c]/918;let r=0;for(let a=0;a<e.length;a+=4)for(let c=0;c<3;c++){const l=e[a+c]-s[c];r+=l*l,i[a*.75+c]=l}const o=1/Math.max(1,Math.sqrt(r));return i.map(a=>a*o)}async function Al(n,t,e=.87){if(n.width/n.height<.89||n.width/n.height>1.78)return-1;const i=[.018,.047,.079,.114].map(o=>wl(n,o));await Promise.all(t.map(o=>o.decode().catch(()=>null)));let s=-1,r=e;for(const[o,a]of t.entries())if(a.naturalWidth)for(const c of[.024,.052,.087,.12]){const l=wl(a,c);for(const u of i){let h=0;for(let f=0;f<l.length;f++)h+=l[f]*u[f];h>r&&(s=o,r=h)}}return s}function C_(n,t,e){const i=On(n,t,e).getImageData(0,0,t,e).data,s=new Float32Array(t*e);for(let r=0;r<e;r++)for(let o=0;o<t;o++){const a=r*t+o,c=a*4,l=o/t,u=r/e,h=(i[c]+2*i[c+1]+i[c+2])/1020,f=Math.abs(h-.5)*.24;s[a]=Lt(.1+.49*u*u+.21*Math.exp(-((l-.48)**2+(u-.55)**2)*7)+f)}return{values:s,width:t,height:e,engine:"heuristic"}}async function P_(n,t){const e=jn("engine/"+n);if(e.startsWith("data:")){const s=atob(e.slice(e.indexOf(",")+1)),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);return r.buffer}const i=await fetch(e,{signal:t});if(!i.ok)throw new Error("Missing asset "+n);return i.arrayBuffer()}async function D_(n,t,e){const i=matchMedia("(max-width: 720px)").matches?350:434,s=d=>Math.max(8,Math.round(d/14))*14,r=i/Math.max(n.width,n.height),o=s(n.width*r),a=s(n.height*r),c=o*a,l=On(n,o,a).getImageData(0,0,o,a).data,u=new Float32Array(c*3);for(let d=0;d<c;d++)u[d]=(l[4*d]/255-.485)/.229,u[d+c]=(l[4*d+1]/255-.456)/.224,u[d+c*2]=(l[4*d+2]/255-.406)/.225;e("正在载入本地深度模型");let h="",f;try{const[d,g,_]=await Promise.all(["estimate.js","depth-small-q8.onnx","runtime.wasm"].map(R=>P_(R,t)));t.throwIfAborted(),h=window.__assets?.["engine/estimate.js"]||URL.createObjectURL(new Blob([d],{type:"text/javascript"})),f=new Worker(h);const m=f,p=await new Promise((R,x)=>{const w=window.setTimeout(()=>x(new Error("timeout")),75e3),D=()=>{clearTimeout(w),x(t.reason)};t.addEventListener("abort",D,{once:!0}),m.onmessage=b=>{if(b.data.phase==="ready")return e("正在估计画面中的远近关系");clearTimeout(w),t.removeEventListener("abort",D),b.data.error?x(new Error(b.data.error)):R(b.data)},m.onerror=b=>{clearTimeout(w),x(b.error||b.message)},m.postMessage({values:u,width:o,height:a,model:g,wasm:_},[u.buffer,g,_])}),E=p.values.slice().sort(),y=E[Math.floor(E.length*.019)],v=E[Math.floor(E.length*.988)];if(!Number.isFinite(v-y)||v-y<1e-5)throw new Error("depth response is constant");for(let R=0;R<p.values.length;R++)p.values[R]=Lt((p.values[R]-y)/(v-y));return{...p,engine:"depth"}}catch(d){return t.throwIfAborted(),console.warn("Depth estimator unavailable. Using local relief.",d),C_(n,o,a)}finally{f?.terminate(),h.startsWith("blob:")&&URL.revokeObjectURL(h)}}function L_(n,t,e,i,s,r){const o=i+1,a=s+1,c=o*a,l=On(n,o,a).getImageData(0,0,o,a).data,u=e.slice(),h=(k,H)=>{const lt=4*k,I=4*H;return Math.abs(l[lt]-l[I])+Math.abs(l[lt+1]-l[I+1])+Math.abs(l[lt+2]-l[I+2])};for(let k=0;k<a;k++)for(let H=0;H<o;H++){const lt=k*o+H;let I=lt,A=lt;for(let ut=-4;ut<=4;ut++){const kt=k*o+Lt(H+ut,0,i),xt=H+o*Lt(k+ut,0,s);u[kt]<u[I]&&(I=kt),u[xt]<u[I]&&(I=xt),u[kt]>u[A]&&(A=kt),u[xt]>u[A]&&(A=xt)}const _t=u[A]-u[I];if(_t<r*.145)continue;const ot=(u[lt]-u[I])/_t+.14*Lt((h(lt,I)-h(lt,A))/140,-1,1)>.5;e[lt]=xe(u[lt],u[ot?A:I],.94)}const f=t.index.array,d=[];let g=0;for(let k=0;k<f.length;k+=3){const H=f[k],lt=f[k+1],I=f[k+2];Math.max(e[H],e[lt],e[I])-Math.min(e[H],e[lt],e[I])>r*.067?g++:d.push(H,lt,I)}if(!g)return null;t.setIndex(d);const _=e.slice(),m=r*.0081,p=(k,H,lt)=>{for(const I of[1,-1]){const A=(_t,ct,ot)=>{k[ct]+ot>=k[_t]||(k[_t]=k[ct]+ot,lt&&(lt[_t]=lt[ct]))};for(let _t=0;_t<c;_t++){const ct=I===1?_t:c-1-_t,ot=ct%o,ut=I===1?ot>0:ot<i;ut&&A(ct,ct-I,H),_t>=o&&(A(ct,ct-o*I,H),ut&&A(ct,ct-(o+1)*I,H*1.414),(I===1?ot<i:ot>0)&&A(ct,ct-(o-1)*I,H*1.414))}}};p(_,m);const E=new Int32Array(c),y=new Float32Array(c),v=new Float32Array(c);for(let k=0;k<c;k++)E[k]=k,v[k]=e[k]-_[k]>r*.044?0:1e5;p(v,1);for(let k=0;k<c;k++)y[k]=v[k]>2.02?0:1e5;p(y,1,E);const R=Math.min(3,Math.max(1,Math.round(n.width/o))),x=R*o,w=R*a,D=On(n,x,w).getImageData(0,0,x,w).data,b=document.createElement("canvas");b.width=x,b.height=w;const S=b.getContext("2d").createImageData(x,w),L=S.data;L.set(D);const C=new Float32Array(x*w*4),F=[],N=6,U=6;for(let k=0;k<a;k+=N)for(let H=0;H<o;H+=N){const lt=k*o+H;(y[lt]>.25||v[lt]<=U+4)&&F.push({x:H,y:k,distance:y[lt]})}F.sort((k,H)=>k.distance-H.distance);const O=Math.ceil(o/N),j=Math.ceil(a/N),z=new Int32Array(O*j).fill(-1);let tt=1737;const at=()=>((tt=Math.imul(tt,1664525)+1013904223|0)>>>0)/4294967296,dt=(k,H)=>Lt(H,0,a-1)*o+Lt(k,0,o-1);for(const{x:k,y:H,distance:lt}of F){if(lt>120)break;const I=H*o+k,A=E[I],_t=A%o,ct=A/o|0,ot=H/N*O+k/N,ut=e[A],kt=[z[ot-1],z[ot+1],z[ot-O],z[ot+O]],xt=Math.max(1,Math.hypot(k-_t,H-ct)),It=Math.round(_t+9*(_t-k)/xt),ee=Math.round(ct+9*(ct-H)/xt);let Zt=1e24,P=_t,M=ct;const q=(it,Z,Nt=0)=>{if(it<U||Z<U||it>=o-U||Z>=a-U)return;const mt=Z*o+it;if(v[mt]<4.5)return;const Rt=Math.abs(e[mt]-ut)/r;if(Rt>.219)return;let Ct=8*Rt+.25*Math.hypot(it-_t,Z-ct)/32-Nt,ht=0,bt=0;for(let Vt=-6;Vt<=6;Vt+=3)for(let Pt=-6;Pt<=6;Pt+=3){const Mt=dt(k+Pt,H+Vt),qt=(Z+Vt)*o+it+Pt;v[qt]<1.5&&(Ct+=.69),y[Mt]||(bt+=h(qt,Mt)/240,ht++)}Ct+=ht?bt/ht*2.17:h(A,mt)/410,Ct<Zt&&(Zt=Ct,P=it,M=Z)};lt===0&&q(k,H,.4),q(It,ee,.065);for(let it=0;it<kt.length;it++){const Z=kt[it];Z<0||Z===void 0||q(Z%o+(it===0?N:it===1?-N:0),(Z/o|0)+(it===2?N:it===3?-N:0),.41)}for(let it=0;it<57;it++){const Z=it<34?15:39;q(Math.round(It+Z*(at()*2-1)),Math.round(ee+Z*(at()*2-1)))}z[ot]=M*o+P;const nt=R*U;for(let it=-nt+1;it<nt;it++){const Z=R*H+it,Nt=R*M+it;if(Z<0||Z>=w||Nt<0||Nt>=w)continue;const mt=1-Math.abs(it)/nt;for(let Rt=-nt+1;Rt<nt;Rt++){const Ct=R*k+Rt,ht=R*P+Rt;if(Ct<0||Ct>=x||ht<0||ht>=x)continue;const bt=(Z/R|0)*o+(Ct/R|0);if(!y[bt])continue;const Vt=mt*(1-Math.abs(Rt)/nt),Pt=Vt*Vt*Vt,Mt=(Z*x+Ct)*4,qt=(Nt*x+ht)*4;C[Mt]+=Pt*D[qt],C[Mt+1]+=Pt*D[qt+1],C[Mt+2]+=Pt*D[qt+2],C[Mt+3]+=Pt}}}for(let k=0;k<L.length;k+=4)C[k+3]&&(L[k]=C[k]/C[k+3],L[k+1]=C[k+1]/C[k+3],L[k+2]=C[k+2]/C[k+3]);b.getContext("2d").putImageData(S,0,0);const Q=new jr(b);Q.flipY=!1,Q.colorSpace=rn,Q.anisotropy=4;const vt=new xi(1,1,Math.ceil(i/2),Math.ceil(s/2)),St=vt.getAttribute("uv"),yt=vt.getAttribute("position");for(let k=0;k<St.count;k++)St.setY(k,1-St.getY(k));const K=new qr({map:Q,side:Ye}),W=new Be(vt,K);return W.frustumCulled=!1,W.name="Occluded paint (estimated)",{below:W,move:(k,H,lt,I)=>{for(let A=0;A<yt.count;A++){const _t=St.getX(A),ct=St.getY(A),ot=Math.round(ct*s)*o+Math.round(_t*i),ut=_[ot]*k-.112,kt=1-ut/I;yt.setXYZ(A,(_t-.5)*H*kt,(.5-ct)*lt*kt,ut)}yt.needsUpdate=!0,vt.computeBoundingSphere()},texture:Q}}function Rl(n,t,e,i,s){const r=Lt(i)*(t-1),o=Lt(s)*(e-1),a=Math.floor(r),c=Math.floor(o),l=Math.min(a+1,t-1),u=Math.min(c+1,e-1);return xe(xe(n[c*t+a],n[c*t+l],r-a),xe(n[u*t+a],n[u*t+l],r-a),o-c)}function U_(n){const t=n.width/n.height,e=Math.round(1e3*Math.min(t,1)),i=Math.round(1e3/Math.max(t,1)),s=e*i,r=yi(4411),o=On(n,e,i).getImageData(0,0,e,i).data,a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s);for(let d=0;d<s;d++)a[d]=(.28*o[d*4]+.58*o[d*4+1]+.14*o[d*4+2])/255,c[d]=r(.07,.14),l[d]=.5;const u=Math.floor(s*.032);for(let d=0;d<u;d++){const g=Math.floor(r(1,e-1)),_=Math.floor(r(1,i-1));let m=0,p=0,E=0;for(let U=Math.max(1,_-5);U<=Math.min(i-2,_+5);U+=2)for(let O=Math.max(1,g-5);O<=Math.min(e-2,g+5);O+=2){const j=U*e+O,z=a[j+1]-a[j-1],tt=a[j+e]-a[j-e];m+=z*z,p+=tt*tt,E+=z*tt}const y=Math.hypot(m-p,2*E)/(1e-4+m+p),v=y<.11?r(-.42,.42):.5*Math.atan2(2*E,m-p)+Math.PI/2+r(-.19,.19),R=Math.cos(v),x=Math.sin(v),w=r(5,22)*(.8+.35*y),D=r(1.52,5.34),b=Math.ceil(Math.abs(R*w)+D*1.8),S=Math.ceil(Math.abs(x*w)+D*1.8),L=r(.16,.49),C=r(-.6,.6),F=r(6,14),N=r(.06,.94);for(let U=Math.max(0,_-S);U<=Math.min(i-1,_+S);U++)for(let O=Math.max(0,g-b);O<=Math.min(e-1,g+b);O++){const j=O-g,z=U-_,tt=(j*R+z*x)/w;if(Math.abs(tt)>1)continue;const at=(z*R-j*x)/D+C*tt*tt,dt=1-tt*tt-at*at;if(dt<0)continue;const Q=U*e+O,vt=Math.min(1,dt*6)*(1-Lt(Math.abs(a[Q]-a[_*e+g])-.09)*.83),St=.25*Math.max(0,1-Math.abs(dt-.243)*9)+.092*Math.sin(F*at+.3*tt);c[Q]+=vt*(L*(.68+.34*Math.sqrt(dt)+St-.19*tt)-.64*c[Q]),l[Q]=xe(l[Q],N,vt*.87)}}const h=new Uint8Array(s*4);for(let d=0;d<s;d++){const g=d/e|0,_=d-g*e,m=c[d+(_<e-1?1:0)]-c[d-(_>0?1:0)],p=c[d+(g<i-1?e:0)]-c[d-(g>0?e:0)];c[d]=Lt(c[d]),h[d*4]=c[d]*255,h[d*4+1]=l[d]*255,h[d*4+2]=Lt(.502+m*1.16)*255,h[d*4+3]=Lt(.502+p*1.16)*255}const f=new Ja(h,e,i);return f.generateMipmaps=!0,f.minFilter=Yn,f.magFilter=mn,f.anisotropy=4,f.needsUpdate=!0,{texture:f,field:c,width:e,height:i}}const I_=`
  varying vec2 brushUV;
  varying vec3 point3,normal3;
  void main(){
    brushUV=uv;
    point3=position;
    normal3=vec3(0.,0.,1.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,N_=ic+`
  uniform sampler2D picture;
  void main(){
    vec3 base=texture2D(picture,brushUV).rgb;
    vec3 n=normalize(cross(dFdx(point3),dFdy(point3)));
    if(n.z<0.)n=-n;
    float angle=dot(n,normalize(vec3(.66*sin(azimuth),.58,.79)));
    float amount=clamp(body*.86,.0,1.);
    vec3 imp=impasto(base,brushUV,1.23*body);
    vec3 result=mix(base,imp,amount*.76);
    result*=1.+.235*(angle-.67);
    gl_FragColor=vec4(result,1.);
  }
`;function F_(n,t){const e=new Aa;e.background=new se(1120290);const i=n.width/n.height,s=54,r=6.5/Math.max(1,i/1.78),o=r*i,a=Q=>1.035*Math.max(r,o/Q)*.5,c=a(1.6)/Math.tan(s*Math.PI/360),l=Q=>Math.atan(a(Q)/c)*360/Math.PI,u=Math.min(2.86,c*.451,Math.max(o,r)*.38),h=Math.round(486*Math.min(1,i)),f=Math.round(486/Math.max(1,i)),d=new xi(o,r,h,f),g=d.getAttribute("uv"),_=d.getAttribute("position"),m=new jr(n);m.flipY=!1,m.anisotropy=5;const p=U_(n),E=new an({uniforms:{picture:{value:m},relief:{value:p.texture},body:{value:1},azimuth:{value:-.83}},vertexShader:I_,fragmentShader:N_,side:Ye}),y=new Be(d,E);y.name="Painted relief",y.frustumCulled=!1,e.add(y);const v=new Float32Array(_.count),R=new Float32Array(_.count),x=(Q,vt)=>Rl(t.values,t.width,t.height,Q,vt);for(let Q=0;Q<_.count;Q++){const vt=g.getX(Q),St=1-g.getY(Q);g.setY(Q,St);const yt=x(vt,St);let K=yt*3,W=3;for(let et=-2;et<=2;et++)for(let k=-2;k<=2;k++){const H=x(vt+k/t.width,St+et/t.height),lt=1/(1+23*Math.abs(H-yt));K+=H*lt,W+=lt}v[Q]=(K/W-.41)*u,R[Q]=(Rl(p.field,p.width,p.height,vt,St)-.38)*.116}const w=L_(n,d,v,h,f,u);w&&e.add(w.below);let D=1;const b=(Q,vt)=>{w?.move(Q,o,r,c),E.uniforms.body.value=vt;let St=0;for(let yt=0;yt<_.count;yt++){const K=v[yt]*Q+R[yt]*vt,W=1-K/c;_.setXYZ(yt,(g.getX(yt)-.5)*o*W,(.5-g.getY(yt))*r*W,K),St=Math.max(St,K)}_.needsUpdate=!0,D=St+.87,d.computeBoundingSphere()};b(1,1);const S=[];for(let Q=0;Q<h;Q++)S.push(Q);for(let Q=0;Q<f;Q++)S.push(Q*(h+1)+h);for(let Q=h;Q>0;Q--)S.push(f*(h+1)+Q);for(let Q=f;Q>0;Q--)S.push(Q*(h+1));const L=new hn,C=new ln(new Float32Array((S.length*2+1)*3),3),F=new ln(new Float32Array((S.length*2+1)*2),2),N=[];S.forEach((Q,vt)=>{const St=2*vt,yt=2*((vt+1)%S.length);N.push(St,yt,St+1,yt,yt+1,St+1,St+1,yt+1,S.length*2);for(let K=0;K<2;K++)F.setXY(St+K,g.getX(Q),g.getY(Q))}),L.setIndex(N),L.setAttribute("position",C),L.setAttribute("uv",F);const U=()=>{let Q=0;for(let vt=0;vt<_.count;vt++)Q=Math.min(Q,_.getZ(vt));Q-=.22,S.forEach((vt,St)=>{C.setXYZ(St*2,_.getX(vt),_.getY(vt),_.getZ(vt)),C.setXYZ(St*2+1,(g.getX(vt)-.5)*o*(1-Q/c),(.5-g.getY(vt))*r*(1-Q/c),Q)}),C.setXYZ(S.length*2,0,0,Q),C.needsUpdate=!0};U();const O=new Be(L,new qr({color:2500139,side:Ye}));O.frustumCulled=!1,O.name="Canvas edge",e.add(O);const j=[0,0,0],z=Math.min(o,r)*.16,tt=Math.min(c*.93,Math.max(4.9,c*.82)),at=[0,0,c],dt=Math.min(2.85,o*.364);return{scene:e,marks:[{eye:[-z,.19,tt],look:[-.26,.05,0],pin:j},{eye:[z,-.24,tt],look:[.32,.06,0],pin:j},{eye:[z*.28,z*.66,tt*.95],look:j,pin:j},{eye:at,look:j,pin:j}],start:{eye:at,look:j},speed:1.94,fov:s,fitFov:l,locate:(Q,vt)=>{const St=Math.round(vt*f)*(h+1)+Math.round(Q*h),yt=[_.getX(St),_.getY(St),_.getZ(St)];return{eye:[yt[0]*.62,yt[1]*.67,Math.max(D+.26,tt*.77)],look:yt,pin:yt}},closeup:{eye:[z*.56,.23,tt*.89],look:j},floor:()=>-r,adjust:(Q,vt)=>{b(Q,vt),U()},light:Q=>E.uniforms.azimuth.value=Q,constrain:Q=>{Q.x=Lt(Q.x,-dt,dt),Q.y=Lt(Q.y,-r*.4,r*.4),Q.z=Lt(Q.z,D,c*1.22)},frame:()=>{},dispose:()=>{w?.texture.dispose(),m.dispose(),p.texture.dispose(),La(e)},exportGLB:async()=>{const{GLTFExporter:Q}=await gh(async()=>{const{GLTFExporter:k}=await import("./GLTFExporter-CwXqrnRc.js");return{GLTFExporter:k}},[],import.meta.url),vt=new Aa,St=d.clone();Fo(St);const yt=m.clone();yt.colorSpace=rn,yt.needsUpdate=!0;const K=new Gc({map:yt,roughness:.69,metalness:0,side:Ye}),W=new Be(St,K);W.name="Impasto";const et=L.clone();if(Fo(et),vt.add(W,new Be(et,new Gc({color:2565417,roughness:.85,side:Ye}))),w){const k=w.below.clone();k.geometry=k.geometry.clone(),Fo(k.geometry),k.material=k.material.clone(),vt.add(k)}try{const k=await new Q().parseAsync(vt,{binary:!0,maxTextureSize:2400});if(!(k instanceof ArrayBuffer))throw new Error("GLB");return new Blob([k],{type:"model/gltf-binary"})}finally{La(vt),yt.dispose()}}}}function O_(n,t){const{width:e,height:i}=t,s=e*i,r=t.values,o=n.width/n.height,a=On(n,e,i).getImageData(0,0,e,i).data,c=(I,A)=>Lt(Math.round(I),0,e-1)+e*Lt(Math.round(A),0,i-1),l=(I,A=.2)=>{const _t=Lt(Math.floor(I*i),2,i-4);return r.slice((_t-2)*e,(_t+2)*e).sort()[Math.floor(4*A*e)]},u=be(.22,l(.976)),h=[];for(const I of[.718,.748,.78,.82,.856,.882]){const A=l(I);A>u*.09&&A<u*.94&&h.push((1-A/u)/(.976-I))}h.sort((I,A)=>I-A);const f=h[Math.floor(h.length*.5)]||2.15,d=.114,g=l(.13,.58)<.012*u&&l(.21,.47)<.013*u,_=Lt(.976-(1+d)/be(.2,f),.237,.705),m=Lt(1.49/o,.59,1.15),p=o*m,E=Math.atan((_-.5)*m),y=V(E),v=st(E),R=2.24,x=.976-_,w=R/(m*v*x),D=I=>(I-_)/x*(1+d)-d,b=I=>w*(1+d)/(Lt(I,.032,1.027)+d),S=(I,A,_t)=>{const ct=b(_t),ot=(.5-A)*m;return[(I-.5)*p*ct,R+(v*ot+y)*ct,(y*ot-v)*ct]},L=I=>[a[4*I]/255,a[4*I+1]/255,a[4*I+2]/255],C=new Float32Array(s),F=new Float32Array(s);for(let I=0;I<s;I++)C[I]=(.27*a[4*I]+.62*a[4*I+1]+.11*a[4*I+2])/255,F[I]=ue(1.04,r[I]/u);const N=new Float32Array(s),U=new Float32Array(s),O=new Float32Array(s),j=new Float32Array(s);for(let I=0;I<s;I++){let A=0,_t=0,ct=0,ot=.1,ut=F[I]*.1;const kt=I%e,xt=I/e|0;let It=1,ee=0;for(let Zt=-3;Zt<=3;Zt+=2)for(let P=-3;P<=3;P+=2){const M=Lt(kt+P,1,e-2)+Lt(xt+Zt,1,i-2)*e,q=C[M+1]-C[M-1],nt=C[M+e]-C[M-e];A+=q*q,_t+=q*nt,ct+=nt*nt,It=ue(It,F[M]),ee=be(ee,F[M]);const it=1/(1+((F[M]-F[I])*26)**2);ut+=F[M]*it,ot+=it}U[I]=ut/ot,j[I]=ee-It,O[I]=Math.hypot(A-ct,2*_t)/(.002+A+ct),N[I]=.5*Math.atan2(2*_t,A-ct)+Math.PI*.5}const z=new Uint8Array(s),tt=new Int32Array(s);let at=0,dt=0;const Q=I=>{z[I]||(I/e|0)/i>_+.044||U[I]>(g?.043:.448)||j[I]>.055&&U[I]>.083||(z[I]=1,tt[dt++]=I)};for(let I=0;I<s;I++)U[I]<.044&&Q(I);for(;at<dt;){const I=tt[at++];I%e&&Q(I-1),I%e!==e-1&&Q(I+1),I>=e&&Q(I-e),I<s-e&&Q(I+e)}const vt=new Uint8Array(s),St=new Uint8Array(s),yt=new Uint8Array(s),K=new Float32Array(s),W=new Float32Array(s),et=new Float32Array(e).fill(_),k=[];for(let I=0;I<s;I++){const A=I%e,_t=I/e|0,ct=(_t+.5)/i,ot=U[I],ut=D(ct),kt=R*(ot-ut)/(ot+d),xt=A<.028*e||A>.972*e||ct<.03,It=(U[c(A,_t+6)]-U[c(A,_t-6)])*i*x/((1+d)*12),Zt=It>.53&&It<1.86&&ct>_+.09?.72:xe(.104,.31,Lt((ct-_)*7)),P=!z[I]&&ot>(g?.044:.147)&&kt>Zt&&ct<.981&&!xt;vt[I]=P&&!(u<.41&&ct<_-.13&&ot<.48)?1:0,P&&kt>1.1&&kt<3.1&&ot>.185&&k.push(b(ot)),St[I]=ct>_+.047&&(!P||kt<.17)?1:0,W[I]=kt,P&&(et[A]=be(et[A],ct))}for(let I=0;I<s;I++){const A=I%e,_t=I/e|0;let ct=0;for(let ot=-1;ot<=1;ot++)for(let ut=-1;ut<=1;ut++)ct+=vt[c(A+ut,_t+ot)];yt[I]=vt[I]&&ct>=3?1:0,K[I]=yt[I]?999:0,yt[I]&&(A>0&&(K[I]=ue(K[I],K[I-1]+1)),_t>0&&(K[I]=ue(K[I],K[I-e]+1)))}const H=new Uint8Array(s);for(let I=0;I<s;I++){if(!yt[I]||H[I])continue;let A=1;tt[0]=I,H[I]=1;for(let _t=0;_t<A;_t++){const ct=tt[_t];for(const ot of[ct-e,ct+1,ct+e,ct-1])H[ot]||!yt[ot]||Jt(U[ot]-U[ct])>be(.015,U[ct]*.1)||(H[ot]=1,tt[A++]=ot)}if(A<24)for(let _t=0;_t<A;_t++)yt[tt[_t]]=0}for(let I=s-1;I>=0;I--)I%e!==e-1&&(K[I]=ue(K[I],K[I+1]+1)),I<s-e&&(K[I]=ue(K[I],K[I+e]+1));k.sort((I,A)=>I-A);const lt=k[Math.floor(k.length*.095)]||w*1.64;return{w:e,h:i,N:s,index:c,sample:L,pixels:a,height:R,sx:p,sy:m,horizon:_,foot:w,pitch:E,sp:y,cp:v,project:S,expected:D,distance:b,closest:lt,dirs:N,strength:O,gray:C,near:u,subject:yt,ground:St,far:z,d:U,levels:W,extent:K,bottom:et}}function B_(n,t){const{w:e,h:i,N:s,index:r,subject:o}=t,a=new Float32Array(s),c=new Int32Array(s);for(let x=0;x<s;x++)a[x]=o[x]?0:2e3;const l=(x,w=!1)=>{for(const D of[1,-1]){const b=(S,L,C)=>{x[L]+C<x[S]&&(x[S]=x[L]+C,w&&(c[S]=c[L]))};for(let S=0;S<s;S++){const L=D===1?S:s-S-1,C=D===1?L%e>0:L%e<e-1;C&&b(L,L-D,1),S>=e&&(b(L,L-e*D,1),C&&b(L,L-(e+1)*D,1.414),(D===1?L%e<e-1:L%e>0)&&b(L,L-(e-1)*D,1.414))}}};l(a);const u=new Float32Array(s);for(let x=0;x<s;x++){const w=x%e,D=x/e|0;c[x]=x,u[x]=a[x]>4.75&&w>.04*e&&w<.96*e&&D>.039*i&&D<.96*i?0:1e4}l(u,!0);const h=3,f=e*h,d=i*h,g=On(n,f,d),_=g.getImageData(0,0,f,d),m=_.data,p=m.slice(),E=new Float32Array(2*s);for(let x=0;x<s;x++){if(!u[x])continue;const w=c[x],D=w%e,b=w/e|0,S=D-x%e,L=b-(x/e|0),C=S/be(1,u[x]),F=L/be(1,u[x]),N=V(x%e*.13+b*.097)*4.8+st((x/e|0)*.055)*4.3;let U=w;for(const O of[1,.55,.25,0]){const j=O*(2.35+ue(33,u[x]*.68)),z=r(D+j*C+O*N*F,b+j*F-O*N*C);if(u[z]===0){U=z;break}}E[2*x]=U%e-x%e,E[2*x+1]=(U/e|0)-(x/e|0)}const y=(x,w)=>4*(Lt(Math.round(x),0,f-1)+Lt(Math.round(w),0,d-1)*f);for(let x=0;x<s;x++){if(!u[x])continue;const w=x%e,D=x/e|0;let b=0,S=0,L=0;for(let C=-2;C<=2;C++)for(let F=-2;F<=2;F++){const N=r(w+F,D+C),U=E[2*N],O=E[2*N+1];Jt(U-E[2*x])+Jt(O-E[2*x+1])<7.5&&(S+=U,L+=O,b++)}for(let C=0;C<h;C++)for(let F=0;F<h;F++){const N=w*h+F,U=D*h+C,O=y(N,U),j=y(N+S*h/b,U+L*h/b),z=Zr(u[x]/3.18);m[O]=xe(p[O],p[j],z),m[O+1]=xe(p[O+1],p[j+1],z),m[O+2]=xe(p[O+2],p[j+2],z)}}g.putImageData(_,0,0);const v=new jr(g.canvas);return v.flipY=!1,v.anisotropy=4,{texture:v,pick:(x,w)=>{const D=y(x*f,w*d);return[m[D]/255,m[D+1]/255,m[D+2]/255]},labels:c}}const Cl=`
uniform sampler2D backgroundArt;
uniform vec4 projectionFrame;
uniform vec3 atmosphere;
uniform float eyeHeight;
uniform float horizon;
uniform sampler2D stain;
vec2 projectSource(vec3 v){
  float d=-v.z*projectionFrame.w+v.y*projectionFrame.z;
  float t= v.y*projectionFrame.w+v.z*projectionFrame.z;
  if(d<=.00001)return vec2(-4.);
  return vec2(.5)+vec2(v.x,-t)/max(.0001,d)/projectionFrame.xy;
}
float outside(vec2 p){
  return 1.-smoothstep(.423,.484,max(abs(p.x-.5),abs(p.y-.5)));
}
vec3 tone(vec2 p){
  return texture2D(backgroundArt,clamp(p,.025,.975)).rgb;
}
`;function k_(n,t,e){const s=new Float32Array(65536);for(let a=0;a<t.N;a+=2){if(!t.subject[a])continue;const[c,l,u]=t.project((a%t.w+.5)/t.w,((a/t.w|0)+.5)/t.h,t.d[a]),h=Math.round(256*(.5+(c+l*.12)/40)),f=Math.round(256*(.5+(u-l*.14)/40));h>0&&h<256&&f>0&&f<256&&(s[h+256*f]+=1/(.6+l*l))}for(const[a,c,l]of e){const u=(.5+(a+c*.13)/40)*256,h=(.5+(l-c*.09)/40)*256,f=c*256/80;for(let d=be(0,Math.floor(h-f));d<=ue(255,h+f);d++)for(let g=be(0,Math.floor(u-f));g<=ue(255,u+f);g++){const _=(g-u)/f,m=(d-h)/f;s[d*256+g]+=be(0,1-_*_-(m+.4*_)**2*1.55)*1.56}}const r=new Uint8Array(256*256);for(let a=0;a<s.length;a++){const c=a%256,l=a/256|0;if(c<5||c>=251||l<5||l>=251)continue;let u=0;for(let h=-5;h<=5;h++)for(let f=-5;f<=5;f++)u+=s[a+h*256+f]/(1+.3*(f*f+h*h));r[a]=255*(1-Math.exp(-u*.047))}const o=new Ja(r,256,256,Wa);return o.minFilter=o.magFilter=mn,o.needsUpdate=!0,n.onDispose(()=>o.dispose()),o}function z_(n,t,e,i,s){const{height:r,horizon:o,sx:a,sy:c,sp:l,cp:u}=t,f={stain:{value:k_(n,t,s)},backgroundArt:{value:e.texture},projectionFrame:{value:new Ce(a,c,l,u)},atmosphere:{value:new Y(...i)},eyeHeight:{value:r},horizon:{value:o}},d=n.custom(new Ks(1,60,32),`
    varying vec3 dir;
    void main(){
      dir=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,Cl+`
    varying vec3 dir;
    void main(){
      vec3 r=normalize(dir);
      vec2 uv=projectSource(r);
      // Two skewed, reflected patches preserve the size of a painted stroke.
      // Select the projection that sees each part of the dome face-on.
      vec2 q=r.xz*.64+vec2(.21,-.17)*r.y;
      vec2 side=vec2(atan(r.x,-r.z)*.63661977,asin(clamp(r.y,-1.,1.))*.88);
      float band=clamp(horizon-.114,.09,.42);
      vec2 srcSize=vec2(.76,band*.71);
      vec2 lane=side+vec2(.173,.114);
      lane+=vec2(.032,.017)*sin(vec2(14.,9.)*lane.yx+sin(lane.xy*8.));
      vec2 a=vec2(.12,.055)+srcSize*abs(fract(lane*.5/srcSize+.5)-.5)*2.;
      vec2 lane2=side*mat2(.854,-.52,.52,.854)+vec2(.37,.17);
      vec2 b=vec2(.073,.047)+srcSize*abs(fract(lane2*.5/srcSize+.5)-.5)*2.;
      vec3 extra=mix(tone(a),tone(b),.29+.141*sin(side.x*11.+side.y*6.));
      vec2 pole=vec2(.089,.05)+srcSize*abs(fract((q+.21)*.53/srcSize+.5)-.5)*2.;
      extra=mix(extra,tone(pole),smoothstep(.62,.955,r.y));
      vec3 src=tone(uv);
      vec3 c=mix(extra,src,outside(uv));
      c=mix(atmosphere,c,smoothstep(-.059,.09,r.y));
      gl_FragColor=vec4(c,1.);
    }`,{side:Ze,depthWrite:!1},f);d.renderOrder=100,d.frustumCulled=!1;const g=(y,v)=>.066*V(.91*y+.27*v)+.085*st(.55*v+V(y*.6))+.049*st(.31*y-v);n.floor=g;const _=new xi(112,112,208,208);_.rotateX(-le/2);const m=_.getAttribute("position");for(let y=0;y<m.count;y++)m.setY(y,g(m.getX(y),m.getZ(y)));n.custom(_,`
    uniform sampler2D relief;
    uniform float body;
    varying vec3 point3,normal3;
    varying vec2 brushUV;
    void main(){
      point3=position;
      brushUV=vec2(point3.x*.29+point3.z*.127,point3.z*.53);
      point3.y+=body*.066*(texture2D(relief,brushUV).r-.4);
      normal3=vec3(0.,1.,0.);
      gl_Position=projectionMatrix*viewMatrix*vec4(point3,1.);
    }
  `,Cl+ic+`
    void main(){
      vec3 eye=point3-vec3(0.,eyeHeight,0.);
      vec2 uv=projectSource(eye);
      vec2 p=point3.xz;
      vec2 other=vec2(.5+.414*sin(p.x*.4+p.y*.16+.21*cos(p.y)),.877+.078*sin(p.y*.69+p.x*.349));
      vec2 under=vec2(.5+.41*cos(p.y*.41-p.x*.18),.865+.096*cos(p.y*.55+.33*sin(p.x)));
      vec3 alternate=mix(tone(other),tone(under),.24);
      vec3 c=mix(alternate,tone(uv),outside(uv));
      c=impasto(c,brushUV,1.16*body);
      c*=1.-texture2D(stain,.5+p/40.).r*.31;
      float d=distance(point3,cameraPosition);
      c=mix(c,atmosphere,smoothstep(17.,52.,d));
      gl_FragColor=vec4(c,1.);
    }`,{},f).frustumCulled=!1;const p=n.rand,E=matchMedia("(pointer:coarse)").matches?15e3:29e3;for(let y=0;y<E;y++){const v=p(-le,le),R=p(.37,19),x=V(v)*R,w=st(v)*R,D=g(x,w)+p(.01,.068),b=-w*u+(D-r)*l;let S=.5+x/a/b,L=.5-((D-r)*u+w*l)/c/b;(b<.1||Jt(S-.5)>.455||L>.946)&&(S=.5+.414*V(x*.4+w*.16+.21*st(w)),L=.877+.078*V(w*.69+x*.349));const C=t.index(S*t.w,L*t.h),F=t.dirs[C]+p(-.2,.2),N=p(.095,.377)*be(.53,.11*R),U=st(F)*N,O=V(F)*N,j=p(.12,.24);n.stroke([x,D,w],[U,g(x+U,w+O)-g(x,w)+p(-.024,.052),O],[-O*j,.039,U*j],zt(e.pick(S,L),p(.79,1.16)),p(-.65,.75),0)}}const V_=`
  attribute vec3 centre;
  attribute vec3 pigment;
  attribute vec4 paintShape;
  attribute vec3 seed;
  uniform float body;
  uniform vec2 tilt;
  uniform vec2 pixels;
  varying vec3 shade,pt,nrm;
  varying vec2 uv2d,source;
  varying float rough;
  void main(){
    float angle=paintShape.x;
    vec3 x=vec3(1.,0.,0.),y=vec3(0.,tilt.y,tilt.x),z=vec3(0.,-tilt.x,tilt.y);
    vec3 u=x*cos(angle)-y*sin(angle);
    vec3 v=x*sin(angle)+y*cos(angle);
    vec3 a=paintShape.yzw;
    float tail=.82+.15*position.x;
    float l=position.x;
    float k=position.y*tail;
    float crease=.025*sin(seed.z*18.+k*9.)+.05*sin(19.*k+4.*l+seed.z);
    k+=.4*l*l*sin(seed.z*7.);
    float thickness=a.z*(.78+.22*body);
    vec3 move=u*a.x*l+v*a.y*k;
    pt=centre+move+z*(thickness*(position.z*(1.+body*crease*.39)-.96));
    vec3 shape=vec3(position.x*min(1.,a.y/a.x),position.y,position.z);
    nrm=normalize(u*shape.x+v*shape.y+z*shape.z);
    uv2d=vec2(l,k);
    shade=pigment;
    source=seed.xy+vec2(move.x,-dot(move,y))/max(.1,dot(vec3(-centre.x,2.24-centre.y,-centre.z),z))/pixels;
    rough=seed.z;
    gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
  }`,H_=`
  uniform sampler2D relief;
  uniform sampler2D paint;
  uniform vec3 mist;
  uniform float azimuth;
  uniform float body;
  varying vec3 shade,pt,nrm;
  varying vec2 uv2d,source;
  varying float rough;
  void main(){
    vec3 n=normalize(nrm);
    vec3 V=normalize(cameraPosition-pt);
    vec3 light=normalize(vec3(sin(azimuth),.81,cos(azimuth)));
    vec2 st=uv2d*vec2(.16,.076)+vec2(rough*8.,rough*4.);
    vec4 paintDab=texture2D(relief,st);
    float grain=sin(uv2d.y*25.+uv2d.x*1.94+rough*32.)+.51*sin(uv2d.y*63.+.83*uv2d.x);
    float ridges=(paintDab.b-.5)*sin(azimuth)+(paintDab.a-.5)*cos(azimuth);
    float k=1.-smoothstep(.04,.42,fwidth(uv2d.y));
    vec3 detail=texture2D(paint,source).rgb;
    vec3 c=mix(shade,detail,.71);
    float brightness=dot(n,light);
    float spec=pow(max(0.,dot(n,normalize(V+light))),23.);
    c*=.943+.117*brightness+(.14*uv2d.y+.15*uv2d.x)*.5;
    c*=1.+body*(.058*grain*k+.51*ridges+.295*(paintDab.g-.5));
    c+=body*vec3(.95,.87,.79)*(.109*spec+.105*max(ridges,0.))*k;
    c=mix(c,mist,.69*smoothstep(12.,45.,distance(pt,cameraPosition)));
    gl_FragColor=vec4(c,1.);
  }`;function G_(n,t){const e=n.rand,i=[],{w:s,h:r,N:o,sx:a,sy:c,sp:l,cp:u,subject:h,extent:f,dirs:d,d:g,strength:_,levels:m}=t,p=[];for(let C=0;C<o;C++)h[C]&&p.push(C);if(!p.length)return;const E=matchMedia("(pointer:coarse)").matches,y=(C,F)=>{const N=C%s,U=C/s|0,O=(N+e(.1,.91))/s,j=(U+e(.1,.91))/r,z=t.sample(C),tt=g[C],at=t.distance(tt)*c/r,dt=f[C],Q=d[C]+e(-.35,.35)*(1.3-_[C]),vt=F?ue(4.26,.94+dt*.53):e(.68,1.83),St=ue(vt*e(1.89,3.82),2.36+dt*1.44)*at,yt=vt*at,K=be(.018,ue(.85+at*3,at*(1.02+dt*(F?.55:.12))))*e(.77,1.09),W=t.project(O,j,tt);W[2]+=F?-at*e(.54,1.34):at*e(.69,1.8),F&&m[C]<.86&&(W[1]-=e(.035,.17));const et=zt(z,e(.928,1.122));i.push(...W,...et,Q,St,yt,K,O,j,e());const k=ue(O,1-O),H=t.index((O<.5?.033:.967)*s,U);if(k<.14&&h[H]&&Jt(g[H]-tt)<.126&&h[t.index(xe(N,H%s,.5),U)]){const lt=O<.5?-1:1,I=(k-.027)/.113,A=Q+.6*V(j*29+I*4)*I,_t=t.distance(tt),ct=Zr(I),ot=lt*_t*a*(.472+(k-.027)*(1.32+.97*I)),ut=W[1]*(1-.48*ct)+.082*ct*V(8*I+j*4),kt=W[2]-ct*(_t*.235+V(7*j+I*5)*.16),xt=.86+.14*st(4*I);ut>-.21&&i.push(ot,ut,kt,...zt(et,xt),A,St,yt,K,O,j,e())}},v=ue(21500,Math.ceil(p.length*.36)),R=ue(E?28e3:58e3,Math.ceil(p.length*1.27));for(let C=0;C<v;C++)y(p[Math.floor(e(0,p.length))],!0);for(let C=0;C<R;C++)y(p[Math.floor(e(0,p.length))],!1);for(const C of p){if(h[C+s]||m[C]>.73)continue;const F=(C%s+.5)/s,N=((C/s|0)+.5)/r,U=t.project(F,N,g[C]),O=t.sample(C),j=n.floor(U[0],U[2])-.035,z=Lt(t.distance(g[C])*c*2.45/r,.037,.16);for(let tt=U[1];tt>j;tt-=z*1.3)i.push(U[0]+e(-.02,.02),tt,U[2]-.04,...zt(O,e(.61,.87)),le*.5+e(-.32,.32),z*1.97,z,.112,F,N,e())}const x=[0,0,1,0,0,-1],w=[],D=7;for(let C=0;C<D;C++){const F=C*Yt/D;x.push(.714*st(F),.714*V(F),.7,st(F),V(F),-.09);const N=2+C*2,U=2+(C+1)%D*2;w.push(0,N,U,N,N+1,U,U,N+1,U+1,1,U+1,N+1)}const b=new Oe(x,3),S=new $a(w,1),L=new an({vertexShader:V_,fragmentShader:H_,side:$n,uniforms:{...n.uniforms,tilt:{value:new Kt(l,u)},pixels:{value:new Kt(a,c)}}});for(const{g:C,data:F}of mh(i,13))C.setAttribute("position",b),C.setIndex(S),C.setAttribute("centre",new ci(F,3,0)),C.setAttribute("pigment",new ci(F,3,3)),C.setAttribute("paintShape",new ci(F,4,6)),C.setAttribute("seed",new ci(F,3,10)),n.scene.add(new Be(C,L))}function W_(n,t,e,i,s){const r=n.rand,o=Math.atan(t.sx*.49),a=[];for(let h=0;h<t.N;h+=24)t.subject[h]&&t.levels[h]>.51&&a.push(t.sample(h));if(!a.length)for(let h=0;h<40;h++)a.push(e.pick(r(.05,.95),t.horizon+.097));const c=h=>{const f=Lt((Jt(h)-o*.51)/(o*.92));return(.44+1.02*f+.91*V(4*h)*f+.53*V(h*12+.91)+.24*V(24*h))*(.55+f)},l=(h,f,d)=>[f*V(h),d,-f*st(h)];for(let h=0;h<3;h++){const f=27+h*4.2;n.grid(410,7,(d,g)=>{const _=(d-.5)*Yt,m=(c(_)*(1+.19*h)+h*.63+g*.13*V(_*63))*Zr((Jt(_)-o*.86)/.64),p=Xe(i,e.pick(.5+.375*V(_*2.2+h),ue(.916,t.horizon+.174)),.77-h*.18);return{p:l(_,f+g*.053,m*g-.32),c:zt(p,.72+.21*g+.15*st(8*_)+.067*V(_*51+g*6)),u:.5+.32*V(4*_+h),v:t.horizon+.123+.03*g,m:.13,normal:[-V(_),.36,st(_)],brush:[d*62,g*2.6+h],depth:.21}})}for(const[h,f,d]of s)Mh(n,h,f,d);const u=Lt(t.closest,5,11);for(let h=0;h<62;h++){const f=(o+r(.27,le-o))*(h%2===0?1:-1),d=s.length?r(21,28):r(u*1.5,24),g=r(.92,2.57),_=r(.97,2.92)*(.84+.17*st(f*3)),m=a[Math.floor(r(0,a.length))];for(let p=0;p<(s.length?69:231);p++){const E=r(-g,g),y=f+E/d,v=Math.sqrt(be(0,1-E*E/(g*g))),R=r(-.095,v*_+.015),x=l(y,d+r(-1.1,1.1),R),w=Xe(m,a[Math.floor(r(0,a.length))],r(.14,.67)),D=r(.183,.37);n.stroke(x,[r(-.23,.26),r(.27,.71),r(-.19,.26)],[D*st(f),r(-.084,.11),D*V(f)],zt(w,r(.78,1.14)*(.75+.31*R/_)),r(-.66,.85),.008)}}}function X_(n,t,e=!1){const i=O_(n,t),{height:s,horizon:r,closest:o,cp:a,sp:c}=i;e&&S_(i);const l=B_(n,i);let u=[0,0,0];for(let y=1;y<38;y++)u=Wt(u,zt(l.pick(y/38,r*.76),1/37));const h=new Xs(n,10201241,.024,8319);h.uniforms.wobble.value=.36,h.uniforms.mist.value=new Y(...u),h.fov=2*Math.atan(i.sy*.49)*180/le,h.limit=Lt(o*1.72,12,21),h.speed=Lt(o*.42,2,3.5),h.ceiling=Lt(o*.86,4.7,10),h.onDispose(()=>l.texture.dispose());const f=e?M_(i):[];z_(h,i,l,u,f),G_(h,i),W_(h,i,l,u,f);const d=ue(12,o),g={eye:[0,s,0],look:[0,s+c*10,-a*10]},_=[{eye:[-.09*d,2.08,-d*.22],look:[.07*d,2.27,-d],pin:[0,0,0]},{eye:[.14*d,1.53,-d*.41],look:[-.18*d,2.08,-d],pin:[0,0,0]},{eye:[-.06*d,1.38,-d*.68],look:[-.27*d,1.66,-d],pin:[0,0,0]},{eye:[.11*d,1.53,-d*.9],look:[.31*d,2.2,-d*1.15],pin:[0,0,0]}],m=h.finish(g,_),p=[];for(let y=0;y<i.N;y+=2)i.subject[y]&&p.push(...i.project((y%i.w+.5)/i.w,((y/i.w|0)+.5)/i.h,i.d[y]));const E=Float32Array.from(p);return m.pick=(y,v)=>{let R=39;for(let x=0;x<E.length;x+=3){const w=E[x]-y.x,D=E[x+1]-y.y,b=E[x+2]-y.z,S=w*v.x+D*v.y+b*v.z;S<=.06||S>=R||w*w+D*D+b*b-S*S<(.081+.012*S)**2&&(R=S)}return R<39?R:null},m.closeup=_[2],m.locate=(y,v)=>{const R=i.index(y*i.w,v*i.h),x=i.subject[R],w=i.project(y,v,x?i.d[R]:v>r?i.expected(v):.038),D=Math.hypot(w[0],w[2]),S=(x?Lt(D*.575,.62,h.limit*.739):v<r?d*.106:Lt(D*.45,.34,d*.62))/be(.1,D),L=[w[0]*S,Lt(xe(s,w[1],S*.75),1.17,h.ceiling*.8),w[2]*S],C=[w[0],w[1],w[2]];return{eye:L,look:C,pin:w}},m}const ki=new t_,Pn=n=>document.querySelector(n),Ft=n=>Pn("#"+n),ce=(n,t)=>{Ft(n).onclick=t},Ue=(n,t)=>{Ft(n).textContent=t},He=(n,t)=>{Ft(n).hidden=!t},sc=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches,Pl=n=>n.replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Gr=n=>String(n).padStart(2,"0"),Ys=()=>new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(()=>n())));let Dl=0;function en(n){Ue("toast",n),Ft("toast").classList.add("up"),clearTimeout(Dl),Dl=window.setTimeout(()=>Ft("toast").classList.remove("up"),3200)}for(const n of document.querySelectorAll("[data-i]"))n.outerHTML=pe(n.dataset.i,Number(n.dataset.s)||21);Ft("mark").innerHTML=Ft("spindle").innerHTML=kg;let Mn=0,Ke=fi[0];const rc=fi.map((n,t)=>{const e=document.createElement("div");e.className="print",e.dataset.id=n.id;const i=new Image;i.fetchPriority=t===0?"high":"low",window.__assets||(i.style.background=`url("${n.thumbnail}") center / 100% 100% no-repeat`,i.onload=()=>i.style.removeProperty("background")),i.src=n.src,i.alt="",i.draggable=!1,e.append(i),Ft("backdrops").append(e);const s=document.createElement("button");return s.className="choice",s.setAttribute("aria-label",n.title),s.innerHTML='<img alt="" draggable="false" src="'+n.thumbnail+'"/><span class="caption">'+n.title+"</span>",s.onclick=()=>gi(t),Pn(".choices").append(s),{img:i,btn:s,layer:e}});function gi(n){const t=Mn!==n;Mn=(n+fi.length)%fi.length,Ke=fi[Mn],ki.select(Ke.id);for(const[e,i]of rc.entries())i.btn.setAttribute("aria-current",String(e===Mn)),i.layer.classList.toggle("active",e===Mn);Ft("gallery").dataset.key=Ke.id,document.documentElement.style.setProperty("--accent",Ke.accent),Ue("title",Ke.title),Ue("en",Ke.titleEn),Ue("author",Ke.author),Ue("year",Ke.year),Ue("num",Gr(Mn+1)),Pn(".track i").style.transform="translateX("+Mn*100+"%)",t&&sc()&&Ft("label").animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:440,easing:"ease-out"})}gi(0);ce("prev",()=>gi(Mn-1));ce("next",()=>gi(Mn+1));let us=null;Ft("gallery").onpointerdown=n=>{n.target.closest("button")||(us=n.clientX)};Ft("gallery").onpointerup=n=>{us!==null&&Math.abs(n.clientX-us)>60&&gi(Mn+(n.clientX>us?-1:1)),us=null};Ft("gallery").onpointercancel=()=>us=null;Ft("gallery").onpointermove=n=>{n.pointerType==="mouse"&&sc()&&(Ft("backdrops").style.transform="translate("+(.5-n.clientX/innerWidth)*1.38+"%, "+(.5-n.clientY/innerHeight)*1.3+"%)")};const Y_=Hr.map(n=>{const t=new Image;return t.src=n.thumbnail,t});let Ee=Ke,At,_n,De;const wn=()=>De?.view==="relief";function Sh(n){return n.view==="volume"?X_(n.image,n.estimate,Ee.orchard):F_(n.image,n.estimate)}let Fe=-1,Sn=!1,Bs=0,Ms=!1,Wr,Fa="",As=!1,Oa=0,Ba=!1,Ni,Lr,$r=0;const fe=Pn("#sheet"),Ss=()=>{Ft("hint").classList.add("dismiss"),clearTimeout($r)},Ge=n=>Pn("#"+n),q_={star:u_,bridge:y_,wheat:A_},Eh=()=>At?Ee:Ke,Ur=()=>matchMedia("(pointer: coarse)").matches;function Xi(n,t){pi(),Bn(!1),At?.pause(!0),fe.className=n,fe.innerHTML='<button class="x" aria-label="关闭" data-close>'+pe("close")+"</button>"+t,fe.querySelectorAll("[data-close]").forEach(e=>e.onclick=()=>fe.close()),fe.open||fe.showModal(),fe.scrollTop=0}function pi(){Ni&&(Ni.onend=null,Ni.onerror=null,speechSynthesis.cancel(),Ni=void 0,ki.duck(!1),Lr&&(Lr.innerHTML=pe("read",17)+"听讲解",Lr=void 0))}function bh(n,t){if(Ni){pi();return}if(!("speechSynthesis"in window)){t.textContent="设备没有语音功能";return}const e=new SpeechSynthesisUtterance(n);e.lang="zh-CN";const i=speechSynthesis.getVoices().find(s=>s.localService&&/^zh[-_]CN/i.test(s.lang));i&&(e.voice=i),e.rate=.93,e.onend=pi,e.onerror=()=>{pi(),t.textContent="朗读暂不可用"},Ni=e,Lr=t,ki.duck(!0),t.innerHTML=pe("stop",16)+"停止朗读",speechSynthesis.speak(e)}fe.addEventListener("cancel",n=>{n.preventDefault(),fe.close()});fe.addEventListener("close",()=>{fe.open||(pi(),At?.pause(!1),fe.replaceChildren())});fe.addEventListener("click",n=>{if(n.target!==fe||fe.classList.contains("inspection"))return;const t=fe.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&fe.close()});function Th(){const n=Eh();if(!n.stops.length)return;const t=n.stops.map((e,i)=>'<button class="stop-link" data-way="'+i+'"><i>'+Gr(i+1)+"</i><span>"+e.title+"</span>"+pe("arrow",17)+"</button>").join("");Xi("story-panel",`
    <div class="story-hero"><img src="${n.src}" alt="《${n.title}》"/></div>
    <article>
      <span class="kicker">画 作 故 事</span>
      <h2 id="sheetTitle">${n.title}</h2>
      <div class="small-line"><span>${n.author} · ${n.year} · ${n.place}</span><button id="listen" class="listen">${pe("read",17)}听讲解</button></div>
      <p class="story-copy">${n.introduction}</p>
      <p class="jump-label">${pe("way",16)}选择一处，去画里看看</p>
      <div class="chapters">${t}</div>
      <div class="credit">布面油画 &nbsp; ${n.size} <br>资料来自 <a href="${n.source}" target="_blank" rel="noopener noreferrer">${n.collection} ${pe("arrowout",13)}</a></div>
      <p class="art-note">${n.id==="own"?"场景由单张图像自动生成，画外、背面和遮挡部分为推测。":"漫游场景依原画重新构建。画框外的景物、背面和路径为艺术想象。"}</p>
    </article>
  `),ce("listen",()=>bh(n.title+"。"+n.introduction,Ft("listen"))),fe.querySelectorAll("[data-way]").forEach(e=>e.onclick=()=>{const i=Number(e.dataset.way);fe.close(),At?(At.pause(!1),Vi(i)):Jr(n,i)})}function oc(){const n=Eh(),t=De?.source||n.src;Xi("full-art",`
    <img class="original" src="${t}" alt="${Pl(n.title)}"/>
    <div class="original-info">
      <div><h2 id="sheetTitle">${Pl(n.title)}</h2><p>${n.source?n.author+"　·　"+n.year+"　·　"+n.collection:"导入原图"}</p></div>
      <button data-close class="outlined">${pe("back",18)}${At?"回到画中":"回到画廊"}</button>
    </div>`)}function wh(){const n=wn(),t=Ur()?[["单指拖动",n?"移动视角":"环顾四周"],["左下摇杆","前后左右移动"],["双指捏合","拉近或退远"],["双击画面","走近选中的位置"]]:[["拖动鼠标",n?"平移视角，按住 Shift 拖动可转向":"环顾四周"],["方向键","左右转向，上下看，按住可连续转动"],["W A S D","前进、左移、后退、右移"],["Q / E","降低或抬高视角"],["滚轮 / 双击","前后移动或靠近选中的笔触"],["按住 Z","放大鼠标指向的笔触，松开还原"],["按住 B","暂时把笔触厚度降到零，松开还原"],["H / P","收起界面或保存当前画面"],["R / O / Esc","复位、对照原画、返回"]];Xi("simple help-panel",`
    <span class="kicker">漫 游 指 南</span>
    <h2 id="sheetTitle">在画中移动</h2>
    <p class="bodycopy">${n?"这是一幅根据单张图片推测远近的立体浮雕。可在正面附近移动，原图没有记录的遮挡处会有补色或接缝。":De?"从单图推测地面和前景。适合有远近层次的风景画，遮挡处和画外景物为程序补绘。切换到「浮雕」可调整景深、导出模型。":"点画中的光点听故事，或开启自动漫游。想看颜料的厚度，可以在「笔触」里切换特写、移动侧光。"}</p>
    <div class="keys">${t.map(([e,i])=>"<p><b>"+e+"</b><span>"+i+"</span></p>").join("")}</div>
    <button data-close class="primary">继续漫游 ${pe("arrow",18)}</button>`)}function j_(){_n||At||(Xi("simple import-panel",`
    <span class="kicker">个人画廊</span><h2 id="sheetTitle">导入画作</h2>
    <p class="bodycopy">试一张风景画。程序会估计地平线和景深，把画面铺成可以走进去的立体笔触。</p>
    <button id="drop">${pe("upload",30)}<span>选择图片，或拖到这里</span><small>JPG · PNG · WebP · AVIF</small></button>
    <label class="match"><input type="checkbox" id="useMatch" checked/>匹配到馆藏时，进入已搭建的漫游场景</label>
    <div class="trial-label">也可直接选一幅，现场生成</div>
    <div class="trials">${Hr.map((n,t)=>'<button data-trial="'+t+'"><img alt="" src="'+n.thumbnail+'"><span>'+n.title+"</span>"+pe("arrow",17)+"</button>").join("")}</div>
    <p class="art-note">图片只在本机处理。自动漫游中的画外与背面为推测。切换到浮雕可导出 GLB 模型。</p>
    <div class="upload-error" aria-live="polite"></div>`),ce("drop",()=>Ge("pick").click()),fe.querySelectorAll("[data-trial]").forEach(n=>{n.onclick=()=>lc(Hr[Number(n.dataset.trial)])}))}function ms(n){Ue("loadPhase",n)}function ac(n){return _n=new AbortController,He("loading",!0),Ue("loadTitle",n),Ft("gallery").inert=!0,Ft("space").inert=!0,Pn(".top").inert=!0,_n.signal}function zi(){_n=void 0,He("loading",!1),Ft("gallery").inert=!1,Ft("space").inert=!1,Pn(".top").inert=!1}function cc(n){console.error(n),zi(),At&&Qr(),De=void 0;const t=String(n);t.includes("WEBGL")?Xi("simple",'<h2 id="sheetTitle">无法启动三维画面</h2><p class="bodycopy">浏览器未能创建 WebGL 2 画布。请用开启硬件加速的 Chrome、Safari 或 Edge 打开。画廊和故事仍可浏览。</p><button class="primary" data-close>回到画廊</button>'):t.includes("DIM")?en("请选用短边至少 32 像素、长宽比在 6∶1 以内的图片。"):en("图片或场景读取失败，请重新选择一张可打开的图片。")}async function lc(n){if(_n||At)return;if(n instanceof File&&!["image/jpeg","image/png","image/webp","image/avif"].includes(n.type)&&!(!n.type&&/\.(png|jpe?g|webp|avif)$/i.test(n.name))){const i="请选择 JPG、PNG、WebP 或 AVIF 图片。",s=fe.querySelector(".upload-error");s?s.textContent=i:en(i);return}const t=Ge("useMatch")?.checked??!0;fe.open&&fe.close();const e=ac("读入画作");try{ms("正在读取本地图片");let i,s;if(n instanceof File)s=await R_(n);else{i=n;const l=new Image;l.src=n.src,await l.decode(),s=On(l,l.naturalWidth,l.naturalHeight).canvas}if(e.throwIfAborted(),t&&!i){const l=await Al(s,rc.map(h=>h.img));if(e.throwIfAborted(),l>=0){gi(l),zi(),await Jr(fi[l]),At&&en("匹配到《"+fi[l].title+"》，已进入馆藏场景");return}const u=await Al(s,Y_,.924);e.throwIfAborted(),u>=0&&(i=Hr[u])}Ue("loadTitle",i?.title??"走入画中");const r=await D_(s,e,l=>{e.aborted||ms(l)});e.throwIfAborted();const o=s.width/s.height,a=r.engine==="depth"&&o>=.78&&o<=2.64?"volume":"relief";Ue("loadTitle",a==="volume"?"构建漫游场景":"建立立体浮雕"),ms(a==="volume"?"估计地平线，沿画面轮廓堆叠颜料":"沿原图的笔触方向堆叠颜料"),await Promise.all([kr(),Ys()]),e.throwIfAborted();const c=n instanceof File?n.name.replace(/\.[^.]*$/,"").slice(0,65)||"我的画作":n.title;De={image:s,estimate:r,source:s.toDataURL("image/jpeg",.95),label:c,view:a},Ee=i?{...i,src:De.source}:{...Ke,id:"own",title:c,stops:[],author:"个人画廊",collection:"",source:"",year:"",titleEn:"",src:De.source},hc(Sh(De)),zi(),r.engine==="heuristic"&&en("深度模型不可用，已改用明暗与位置估计浅浮雕。")}catch(i){e.aborted||cc(i)}}function Ah(){_n&&(_n.abort(),zi(),At?.pause(!1),Ft(At?wn()?"reliefMode":"volumeMode":"enter").focus())}async function Rh(n){if(!De||!At||_n||De.view===n)return;At.pause(!0);const t=At,e=ac(n==="volume"?"构建漫游场景":"建立立体浮雕");ms(n==="volume"?"在原画方位铺开地面与远景":"根据笔触方向堆叠颜料");try{await Ys(),e.throwIfAborted();const i={...De,view:n},s=Sh(i);_i(),vi(!1),Qn(),clearTimeout($r),t.dispose(),At=void 0,De=i,hc(s),zi()}catch(i){if(e.aborted)return;At===t?(t.pause(!1),console.error(i),zi(),en("没有足够的资源切换视图，已保留原画面。")):cc(i)}}ce("reliefMode",()=>Rh("relief"));ce("volumeMode",()=>Rh("volume"));async function Jr(n,t=-1){if(n.id==="own"||_n||At)return;const e=ac(n.title);ms("正在铺开画布");try{const i=rc[fi.indexOf(n)].img;await Promise.all([i.decode(),kr(),Ys()]),e.throwIfAborted(),ms("正在堆叠立体笔触"),await Ys(),e.throwIfAborted(),Ee=n,De=void 0;const s=q_[n.id](i);if(e.aborted){s.dispose();return}hc(s),zi(),t>=0&&Vi(t)}catch(i){e.aborted||cc(i)}}function ka(n){He("gallery",!n),He("space",n),Pn(".identity").hidden=n,Pn(".location").hidden=!n,He("import",!n),He("details",n&&!!Ee.stops.length),He("renderModes",n&&!!De),Ft("volumeMode").setAttribute("aria-pressed",String(!wn())),Ft("reliefMode").setAttribute("aria-pressed",String(wn())),document.body.classList.toggle("inside",n),document.body.classList.toggle("own",n&&!!De),n?(Ue("now",Ee.title),document.title=Ee.title+" · 入画",ki.select(Ee.id),document.documentElement.style.setProperty("--accent",Ee.accent)):(document.title="入画 · 沉浸式油画漫游",ki.select(Ke.id),document.documentElement.style.setProperty("--accent",Ke.accent))}function hc(n){ka(!0);try{At=new Qg(Ft("stage"),n,wn())}catch(i){throw n.dispose(),ka(!1),i}At.onLost=()=>{Qr(),en("显卡连接中断，已返回画廊。可以重新进入。")},Ge("brush").value="100",Ge("depth").value="100",Ge("light").value="-47",He("depthLabel",wn()),He("exportModel",wn()),He("study",!!n.studies?.length),Fa=De&&!wn()?"自动漫游 · 画外与遮挡区域为推测补绘。切换「浮雕」可导出模型。":De?(De.estimate.engine==="depth"?"单图估深 · Depth Anything V2":"简化浮雕 · 明暗与位置估计")+"。遮挡区域为推测补色。":"用侧光观察颜料边缘的高光和阴影。",Ue("typeNote",Fa),Ft("closeups").replaceChildren(...(n.details??[]).map(({name:i},s)=>{const r=document.createElement("button");return r.textContent=i,r.onclick=()=>Oh(s),r})),uc(),Ft("points").innerHTML=Ee.stops.map((i,s)=>'<button class="pin" aria-label="前往'+i.name+'" data-index="'+s+'"><i></i><span>'+i.name+"</span></button>").join("");const t=Array.from(document.querySelectorAll(".pin"));t.forEach((i,s)=>i.onclick=()=>Vi(s)),At.onInput=()=>{Ss(),Sn&&Es(!1),Ee.stops.length||(Fe=-1)},At.onFrame=i=>{if(!At)return;if(!Ms&&!Sn&&Fe<0&&Ft("knobs").hidden){const o=[];t.forEach((a,c)=>{const{x:l,y:u,valid:h}=At.project(n.marks[c].pin),f=!h||l<42||l>innerWidth-42||u<94||u>innerHeight-137||o.some(d=>Math.abs(l-d.x)<84&&Math.abs(u-d.y)<49);f!==a.hidden&&(a.hidden=f),f||(o.push({x:l,y:u}),a.style.transform="translate3d("+Math.round(l-23)+"px,"+Math.round(u-23)+"px,0)")})}if(As){Oa+=i*.57;const o=150*Math.sin(Oa);Ge("light").value=String(Math.round(o)),Ue("aOut",Math.round(o)+"°"),At.content.light?.(o*Math.PI/180)}if(!Sn)return;Bs+=i;const s=Ee.stops.length?13.6:5.2,r=Ft("elapsed");r&&(r.style.transform="scaleX("+Math.min(1,Bs/s)+")"),Bs>=s&&(Fe+1<n.marks.length?Vi(Fe+1,!0):(_i(),At.reset()))},vi(!1),_i(),Qn(),At.entry(),sc()&&Ft("space").animate([{opacity:.08,transform:"scale(.991)"},{opacity:1,transform:"scale(1)"}],{duration:910,easing:"ease-out"});const e=De&&!wn()?Ur()?"试验漫游 · 摇杆移动，滑动环顾":"方向键或拖动环顾　·　W A S D 移动　·　切换「浮雕」导出模型":wn()?Ur()?"单指移动 · 双指缩放":"拖动平移　·　滚轮靠近　·　方向键转向":Ur()?"滑动环顾 · 摇杆移动 · 轻点光点看故事":"方向键或拖动环顾　·　W A S D 移动　·　双击靠近　·　按住 Z 细看　·　点击光点看故事";Ue("hint",e),Ft("hint").classList.remove("dismiss"),$r=window.setTimeout(Ss,8200),wn()&&Dh()}function Qr(){At&&(pi(),_i(),Qn(),vi(!1),clearTimeout($r),At.dispose(),At=void 0,Ft("points").replaceChildren(),Ft("walk-info").replaceChildren(),De=void 0,Ee=Ke,ka(!1),Ft("enter").focus({preventScroll:!0}))}function Zs(){He("points",!!Ee.stops.length&&Fe===-1&&!Ms&&Ft("knobs").hidden)}function Es(n){Sn=n,Ft("auto").innerHTML=pe(n?"pause":"play")+"<span>"+(n?"暂停漫游":"自动漫游")+"</span>",Ft("auto").classList.toggle("chosen",Sn),Ft("auto").setAttribute("aria-label",Sn?"暂停漫游":"自动漫游"),Ft("auto").setAttribute("aria-pressed",String(Sn)),Ft("walk-info").classList.toggle("tour",Sn),Zs()}function _i(){pi(),Fe=-1,Bs=0,Es(!1),He("walk-info",!1),Ft("walk-info").replaceChildren(),Zs()}function Vi(n,t=!1){if(!At)return;pi(),Qn(),Ss();const e=Fe,i=At.content.marks.length;Fe=(n+i)%i,Bs=0,Es(t);const s=At.content.marks[Fe],r=At.pose.eye;let o=e===Fe-1?s.via:void 0;const a=Math.hypot(...r.map((u,h)=>s.eye[h]-u));if(!De&&!o&&a>9.1&&(o=[(r[0]+s.eye[0])*.5,Math.max(4.56,r[1],s.eye[1]),(r[2]+s.eye[2])*.5]),Ee.id==="bridge"&&e!==0&&Fe===1&&r[2]>0&&(o=[-.41,1.15,-.61]),Ee.id==="bridge"&&Fe===2&&r[2]>0&&(o=[-.97,4.85,.86]),At.fly(s,Ee.stops.length?Math.min(3.55,1.85+a*.089):4.75,!1,o),!Ee.stops.length)return;const c=Ee.stops[Fe],l=Ft("walk-info");l.hidden=!1,l.innerHTML=`
    <div class="annot-head"><i>${Gr(Fe+1)} / ${Gr(i)}</i><button class="listen" id="say">${pe("read",16)}听讲解</button>
    <button aria-label="上一个故事" id="stop-prev">${pe("left",18)}</button><button aria-label="下一个故事" id="stop-next">${pe("right",18)}</button><button aria-label="关闭故事" id="story-x">${pe("close",18)}</button></div>
    <h2>${c.title}</h2>
    <p>${c.story}</p>
    <div class="corner"><button id="focus-src" style="background-image:url('${Ee.src}');background-position:${c.photo[0]*100}% ${c.photo[1]*100}%" title="查看完整原画" aria-label="查看完整原画"></button><small>${c.hint}</small></div><i id="elapsed"></i>`,ce("story-x",_i),ce("stop-prev",()=>Vi(Fe-1,Sn)),ce("stop-next",()=>Vi(Fe+1,Sn)),ce("say",()=>{Sn&&Es(!1),bh(c.story,Ft("say"))}),ce("focus-src",oc)}function Ch(){if(At){if(Sn){At.stop(),Es(!1);return}Ss(),Qn(),Fe<0?Vi(0,!0):(Es(!0),At.fly(At.content.marks[Fe],1.5))}}function Ph(){At&&(vi(!1),Ss(),_i(),Qn(),At.reset())}function vi(n){Bn(!1),Ms=n,document.body.classList.toggle("quiet",n),He("showUI",Ms),Zs()}function uc(){const n=+Ge("depth").value,t=Ba?0:+Ge("brush").value,e=+Ge("light").value;Ue("zOut",n+"%"),Ue("bOut",t+"%"),Ue("aOut",e+"°"),At?.content.adjust?.(n/100,t/100);const i=At?.content;i?.locate&&Ee.stops.length&&(i.marks=Ee.stops.map(s=>i.locate(...s.photo))),At?.content.light?.(e*Math.PI/180)}function Dh(){At&&(_i(),Ss(),He("knobs",!0),Ft("edit").classList.add("chosen"),Ft("edit").setAttribute("aria-pressed","true"),Zs())}function to(n){As=n,n&&(Oa=Math.asin(+Ge("light").value/150));const t=Ft("sweep");t.setAttribute("aria-pressed",String(n)),t.title=n?"停在当前光线角度":"让侧光自动掠过笔触",t.innerHTML=pe(n?"pause":"sun",16)+(n?"暂停":"扫光")}ce("sweep",()=>to(!As));const Hi=Ft("pressFlat");function Bn(n){Ba===n||!At&&n||(Ba=n,Hi.setAttribute("aria-pressed",String(n)),Hi.textContent=n?"松开还原":"按住对比",Ft("knobs").classList.toggle("comparing",n),uc())}Hi.addEventListener("pointerdown",n=>{n.button!==0||!n.isPrimary||(Hi.setPointerCapture(n.pointerId),Bn(!0))});for(const n of["pointerup","pointercancel","lostpointercapture","blur"])Hi.addEventListener(n,()=>Bn(!1));Hi.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("blur",()=>Bn(!1));document.addEventListener("visibilitychange",()=>{document.hidden&&Bn(!1)});const Lh=n=>n.code==="KeyB"||n.target===Hi&&(n.code==="Space"||n.code==="Enter");function Qn(){Bn(!1),As&&to(!1),He("knobs",!1),Fh(),Ft("edit").classList.remove("chosen"),Ft("edit").setAttribute("aria-pressed","false"),Zs()}function Uh(n,t){const e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="入画-"+Ee.title.replace(/[\\/:*?"<>|]/g,"-")+t,document.body.append(e),e.click(),e.remove(),window.setTimeout(()=>URL.revokeObjectURL(e.href),16e3)}async function Ih(){if(At)try{Uh(await At.photo(),".png"),en("已生成不含界面的画面")}catch{en("保存失败，请重试")}}async function K_(){try{const n=await ki.toggle(),t=Ft("sound"),e=n?"关闭环境声":"开启环境声";t.innerHTML=pe(n?"sound":"mute",22),t.setAttribute("aria-label",e),t.title=e,t.setAttribute("aria-pressed",String(n)),Ni&&ki.duck(!0)}catch{en("此设备暂时无法播放环境声")}}async function Nh(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():en("当前浏览器不支持网页全屏")}catch{en("浏览器阻止了全屏显示")}}document.addEventListener("fullscreenchange",()=>{const n=!!document.fullscreenElement,t=n?"退出全屏":"进入全屏",e=Ft("full");e.innerHTML=pe(n?"shrink":"full",23),e.setAttribute("aria-label",t),e.title=t+" (F)"});ce("auto",Ch);ce("story",Th);if(location.protocol==="https:"||location.protocol==="http:"){const n="1Qf87eD8E-M",t=()=>{Xi("film",`
      <header><strong id="sheetTitle">五幅画漫游</strong><span>44 s</span></header>
      <iframe title="入画 · 五幅画漫游实录" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerpolicy="strict-origin-when-cross-origin"
        src="https://www.youtube.com/embed/${n}?autoplay=1&amp;mute=1&amp;playsinline=1&amp;loop=1&amp;playlist=${n}"></iframe>
      <footer>
        <button data-close>返回画廊</button>
        <a href="https://www.youtube.com/watch?v=${n}" target="_blank" rel="noopener">在 YouTube 观看 ↗</a>
      </footer>`)};He("trailer",!0),ce("trailer",t);const e=()=>{location.hash!=="#trailer"||At||_n||fe.open||(history.replaceState(null,"",location.pathname+location.search),t())};window.addEventListener("hashchange",e),e()}ce("details",Th);ce("help",wh);ce("compare",oc);ce("cancel",Ah);ce("import",j_);ce("enter",()=>Jr(Ke));ce("leave",Qr);ce("reset",Ph);ce("shot",Ih);ce("sound",K_);ce("full",Nh);ce("hideUI",()=>vi(!0));ce("showUI",()=>vi(!1));ce("study",()=>{const n=At?.content.studies;if(!At||!n?.length)return;const t=[...Ft("closeups").children].findIndex(e=>e.getAttribute("aria-pressed")==="true");As&&to(!1),Xi("inspection",'<div id="exhibit"></div>');try{const e=zg(Ft("exhibit"),n,Math.max(0,t),+Ge("brush").value,+Ge("light").value);fe.addEventListener("close",e,{once:!0})}catch(e){console.error(e),fe.close(),en("无法打开单独视图，请返回画廊后重试。")}});ce("edit",()=>Ft("knobs").hidden?Dh():Qn());Pn('[data-close="knobs"]').onclick=Qn;function Fh(){He("closeups",!1),Wr=void 0,Ue("typeNote",Fa),Ft("zoomBrush").innerHTML=pe("eye",17)+"笔触特写"}function Oh(n){if(!At)return;const t=At.content.details?.[n],e=t??At.content.closeup;if(!e)return;Wr??=At.pose,Ft("zoomBrush").innerHTML=pe("back",17)+"返回视角",t&&(He("closeups",!0),Ft("closeups").querySelectorAll("button").forEach((c,l)=>c.setAttribute("aria-pressed",String(l===n))),Ue("typeNote",t.hint));const[i,,s]=At.pose.eye,r=Math.hypot(e.eye[0]-i,e.eye[2]-s);let o;Ee.id==="star"&&r>8.3&&(o=[-.28,2.94,(s+e.eye[2])/2]),Ee.id==="bridge"&&e.eye[2]<0!=s<0&&(o=[-.3,4.93,.65]),At.fly(e,Math.min(2.6,1.27+.087*r),!1,o)}ce("zoomBrush",()=>{At&&(Wr?(At.fly(Wr),Fh()):Oh(0))});for(const n of["depth","brush"])Ge(n).oninput=uc;Ge("light").oninput=()=>{As&&to(!1);const n=+Ge("light").value;Ue("aOut",n+"°"),At?.content.light?.(n*Math.PI/180)};ce("exportModel",async()=>{const n=At,t=At?.content.exportGLB;if(!t)return;Bn(!1);const e=Pn("#exportModel");e.disabled=!0,e.textContent="正在打包网格与贴图…";try{if(await Ys(),n!==At)return;const i=await t();if(n!==At)return;Uh(i,".glb"),en("已生成 GLB 模型")}catch(i){console.error(i),en("导出失败，请重试")}finally{e.disabled=!1,e.innerHTML=pe("download",17)+"导出 3D 模型 · GLB"}});Ge("pick").onchange=()=>{const n=Ge("pick").files?.[0];Ge("pick").value="",n&&lc(n)};window.addEventListener("dragover",n=>{n.dataTransfer?.types.includes("Files")&&(n.preventDefault(),!At&&!_n&&Ft("drop")?.classList.add("over"))});window.addEventListener("dragleave",()=>Ft("drop")?.classList.remove("over"));window.addEventListener("drop",n=>{n.dataTransfer?.files.length&&(n.preventDefault(),Ft("drop")?.classList.remove("over"),!At&&!_n&&lc(n.dataTransfer.files[0]))});window.addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)){if(_n){n.key==="Escape"&&Ah();return}if(fe.open){n.code==="KeyO"&&fe.classList.contains("full-art")&&fe.close();return}if(n.code==="KeyF"&&!n.repeat){Nh();return}if(n.code==="KeyO"&&!n.repeat){oc();return}if(!(n.target?.matches("input[type=range]")&&n.code.startsWith("Arrow"))){if(!At){n.key==="ArrowLeft"&&gi(Mn-1),n.key==="ArrowRight"&&gi(Mn+1),n.key==="Enter"&&!n.repeat&&!n.target?.closest("button")&&Jr(Ke);return}if(Lh(n)){n.preventDefault(),Bn(!0);return}if(At.key(n.code,!0)){n.preventDefault();return}if(!n.repeat){if(n.code==="KeyH"){vi(!Ms);return}if(n.code==="KeyP"){Ih();return}if(n.code==="KeyR"){Ph();return}if(n.key==="?"){wh();return}if(n.key==="Escape"){Ms?vi(!1):Ft("knobs").hidden?Fe>=0&&Ee.stops.length?_i():Qr():Qn();return}n.code==="Space"&&!n.target.closest("button")&&(n.preventDefault(),Ch())}}}});window.addEventListener("keyup",n=>{Lh(n)&&Bn(!1),At?.key(n.code,!1)});"speechSynthesis"in window&&window.speechSynthesis.getVoices();"requestIdleCallback"in window?window.requestIdleCallback(()=>kr(),{timeout:1700}):setTimeout(kr,650);export{ln as B,se as C,Ye as D,gr as G,$u as I,mn as L,Be as M,ai as N,_e as P,Bi as Q,Ir as R,rn as S,Y as V,hn as a,Gc as b,Lt as c,st as d,jr as e,Pe as f,za as g,J_ as h,Ka as i,qu as j,Cn as k,Z_ as l,xe as m,Fo as n,Aa as o,gn as p,yu as q,Qs as r,V as s,io as t,Yn as u,Ii as v,Nr as w,$_ as x};
