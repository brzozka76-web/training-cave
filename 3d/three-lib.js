/*! three.js r170 (z OrbitControls i Water), skrocone.
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
window.THREE3=(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mp="170",xa={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ya={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ih=0,qp=1,Ah=2;var rg=1,gp=2,Bn=3,WA=0,MA=1,Pi=2,zn=0,es=1,cr=2,Pp=3,vp=4,nh=5,pa=100,ah=101,sh=102,oh=103,rh=104,ch=200,lh=201,ph=202,mh=203,Vc=204,Lc=205,gh=206,hh=207,Mh=208,uh=209,kh=210,Ih=211,Sh=212,dh=213,Bh=214,fc=0,Hc=1,qc=2,as=3,Pc=4,vc=5,Xc=6,_c=7,hp=0,xh=1,yh=2,Vn=0,Gh=1,Uh=2,Rh=3,Mp=4,Qh=5,Eh=6,Fh=7;var cg=300,ss=301,os=302,rs=303,$c=304,Zr=306,ha=1e3,ga=1001,tl=1002,UA=1003,Yh=1004;var Fo=1005;var yA=1006,lc=1007;var xn=1008;var Un=1009,lg=1010,pg=1011,Xs=1012,up=1013,Ma=1014,nn=1015,Ga=1016,kp=1017,Ip=1018,cs=1020,mg=35902,gg=1021,hg=1022,hA=1023,Mg=1024,ug=1025,is=1026,ls=1027,Sp=1028,dp=1029,kg=1030,Bp=1031;var xp=1033,nr=33776,ar=33777,sr=33778,or=33779,il=35840,Al=35841,nl=35842,al=35843,sl=36196,ol=37492,rl=37496,cl=37808,ll=37809,pl=37810,ml=37811,gl=37812,hl=37813,Ml=37814,ul=37815,kl=37816,Il=37817,Sl=37818,dl=37819,Bl=37820,xl=37821,rr=36492,yl=36494,Gl=36495,Ig=36283,Ul=36284,Rl=36285,Ql=36286;var lr=2300,El=2301,pc=2302,Xp=2400,_p=2401,$p=2402;var Kh=3200,Ch=3201;var yp=0,Dh=1,bn="",Di="srgb",us="srgb-linear",Jr="linear",Si="srgb";var Na=7680;var tm=519,Nh=512,Wh=513,Th=514,Sg=515,jh=516,wh=517,Oh=518,Zh=519,Fl=35044;var em="300 es",yn=2e3,pr=2001,Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,t);t.target=null}}},iA=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],im=1234567,Ls=Math.PI/180,_s=180/Math.PI;function an(){let A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(iA[A&255]+iA[A>>8&255]+iA[A>>16&255]+iA[A>>24&255]+"-"+iA[t&255]+iA[t>>8&255]+"-"+iA[t>>16&15|64]+iA[t>>24&255]+"-"+iA[e&63|128]+iA[e>>8&255]+"-"+iA[e>>16&255]+iA[e>>24&255]+iA[i&255]+iA[i>>8&255]+iA[i>>16&255]+iA[i>>24&255]).toLowerCase()}function wi(A,t,e){return Math.max(t,Math.min(e,A))}function Gp(A,t){return(A%t+t)%t}function Jh(A,t,e,i,n){return i+(A-t)*(n-i)/(e-t)}function bh(A,t,e){return A!==t?(e-A)/(t-A):0}function fs(A,t,e){return(1-e)*A+e*t}function zh(A,t,e,i){return fs(A,t,1-Math.exp(-e*i))}function Vh(A,t=1){return t-Math.abs(Gp(A,t*2)-t)}function Lh(A,t,e){return A<=t?0:A>=e?1:(A=(A-t)/(e-t),A*A*(3-2*A))}function fh(A,t,e){return A<=t?0:A>=e?1:(A=(A-t)/(e-t),A*A*A*(A*(A*6-15)+10))}function Hh(A,t){return A+Math.floor(Math.random()*(t-A+1))}function qh(A,t){return A+Math.random()*(t-A)}function Ph(A){return A*(.5-Math.random())}function vh(A){A!==void 0&&(im=A);let t=im+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xh(A){return A*Ls}function _h(A){return A*_s}function $h(A){return(A&A-1)===0&&A!==0}function tM(A){return Math.pow(2,Math.ceil(Math.log(A)/Math.LN2))}function eM(A){return Math.pow(2,Math.floor(Math.log(A)/Math.LN2))}function iM(A,t,e,i,n){let a=Math.cos,s=Math.sin,o=a(e/2),r=s(e/2),c=a((t+i)/2),p=s((t+i)/2),h=a((t-i)/2),m=s((t-i)/2),g=a((i-t)/2),u=s((i-t)/2);switch(n){case"XYX":A.set(o*p,r*h,r*m,o*c);break;case"YZY":A.set(r*m,o*p,r*h,o*c);break;case"ZXZ":A.set(r*h,r*m,o*p,o*c);break;case"XZX":A.set(o*p,r*u,r*g,o*c);break;case"YXY":A.set(r*g,o*p,r*u,o*c);break;case"ZYZ":A.set(r*u,r*g,o*p,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function HA(A,t){switch(t.constructor){case Float32Array:return A;case Uint32Array:return A/4294967295;case Uint16Array:return A/65535;case Uint8Array:return A/255;case Int32Array:return Math.max(A/2147483647,-1);case Int16Array:return Math.max(A/32767,-1);case Int8Array:return Math.max(A/127,-1);default:throw new Error("Invalid component type.")}}function Ii(A,t){switch(t.constructor){case Float32Array:return A;case Uint32Array:return Math.round(A*4294967295);case Uint16Array:return Math.round(A*65535);case Uint8Array:return Math.round(A*255);case Int32Array:return Math.round(A*2147483647);case Int16Array:return Math.round(A*32767);case Int8Array:return Math.round(A*127);default:throw new Error("Invalid component type.")}}var Mo={DEG2RAD:Ls,RAD2DEG:_s,generateUUID:an,clamp:wi,euclideanModulo:Gp,mapLinear:Jh,inverseLerp:bh,lerp:fs,damp:zh,pingpong:Vh,smoothstep:Lh,smootherstep:fh,randInt:Hh,randFloat:qh,randFloatSpread:Ph,seededRandom:vh,degToRad:Xh,radToDeg:_h,isPowerOfTwo:$h,ceilPowerOfTwo:tM,floorPowerOfTwo:eM,setQuaternionFromProperEuler:iM,normalize:Ii,denormalize:HA},Dt=class A{constructor(t=0,e=0){A.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class A{constructor(t,e,i,n,a,s,o,r,c){A.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,s,o,r,c)}set(t,e,i,n,a,s,o,r,c){let p=this.elements;return p[0]=t,p[1]=n,p[2]=o,p[3]=e,p[4]=a,p[5]=r,p[6]=i,p[7]=s,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,a=this.elements,s=i[0],o=i[3],r=i[6],c=i[1],p=i[4],h=i[7],m=i[2],g=i[5],u=i[8],x=n[0],I=n[3],M=n[6],C=n[1],R=n[4],G=n[7],v=n[2],D=n[5],z=n[8];return a[0]=s*x+o*C+r*v,a[3]=s*I+o*R+r*D,a[6]=s*M+o*G+r*z,a[1]=c*x+p*C+h*v,a[4]=c*I+p*R+h*D,a[7]=c*M+p*G+h*z,a[2]=m*x+g*C+u*v,a[5]=m*I+g*R+u*D,a[8]=m*M+g*G+u*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],r=t[6],c=t[7],p=t[8];return e*s*p-e*o*c-i*a*p+i*o*r+n*a*c-n*s*r}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],r=t[6],c=t[7],p=t[8],h=p*s-o*c,m=o*r-p*a,g=c*a-s*r,u=e*h+i*m+n*g;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=h*x,t[1]=(n*c-p*i)*x,t[2]=(o*i-n*s)*x,t[3]=m*x,t[4]=(p*e-n*r)*x,t[5]=(n*a-o*e)*x,t[6]=g*x,t[7]=(i*r-c*e)*x,t[8]=(s*e-i*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,s,o){let r=Math.cos(a),c=Math.sin(a);return this.set(i*r,i*c,-i*(r*s+c*o)+s+t,-n*c,n*r,-n*(-c*s+r*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Xe;function dg(A){for(let t=A.length-1;t>=0;--t)if(A[t]>=65535)return!0;return!1}function mr(A){return document.createElementNS("http://www.w3.org/1999/xhtml",A)}function AM(){let A=mr("canvas");return A.style.display="block",A}var Am={};function zs(A){A in Am||(Am[A]=!0,console.warn(A))}function nM(A,t,e){return new Promise(function(i,n){function a(){switch(A.clientWaitSync(t,A.SYNC_FLUSH_COMMANDS_BIT,0)){case A.WAIT_FAILED:n();break;case A.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function aM(A){let t=A.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sM(A){let t=A.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var gi={enabled:!0,workingColorSpace:us,spaces:{},convert:function(A,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Si&&(A.r=Gn(A.r),A.g=Gn(A.g),A.b=Gn(A.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(A.applyMatrix3(this.spaces[t].toXYZ),A.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Si&&(A.r=As(A.r),A.g=As(A.g),A.b=As(A.b))),A},fromWorkingColorSpace:function(A,t){return this.convert(A,this.workingColorSpace,t)},toWorkingColorSpace:function(A,t){return this.convert(A,t,this.workingColorSpace)},getPrimaries:function(A){return this.spaces[A].primaries},getTransfer:function(A){return A===bn?Jr:this.spaces[A].transfer},getLuminanceCoefficients:function(A,t=this.workingColorSpace){return A.fromArray(this.spaces[t].luminanceCoefficients)},define:function(A){Object.assign(this.spaces,A)},_getMatrix:function(A,t,e){return A.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(A){return this.spaces[A].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(A=this.workingColorSpace){return this.spaces[A].workingColorSpaceConfig.unpackColorSpace}};function Gn(A){return A<.04045?A*.0773993808:Math.pow(A*.9478672986+.0521327014,2.4)}function As(A){return A<.0031308?A*12.92:1.055*Math.pow(A,.41666)-.055}var nm=[.64,.33,.3,.6,.15,.06],am=[.2126,.7152,.0722],sm=[.3127,.329],om=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gi.define({[us]:{primaries:nm,whitePoint:sm,transfer:Jr,toXYZ:om,fromXYZ:rm,luminanceCoefficients:am,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:nm,whitePoint:sm,transfer:Si,toXYZ:om,fromXYZ:rm,luminanceCoefficients:am,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}});var Wa,Yl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wa===void 0&&(Wa=mr("canvas")),Wa.width=t.width,Wa.height=t.height;let i=Wa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Wa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=Gn(a[s]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oM=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=an(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(gc(n[s].image)):a.push(gc(n[s]))}else a=gc(n);i.url=a}return e||(t.images[this.uuid]=i),i}};function gc(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap?Yl.getDataURL(A):A.data?{data:Array.from(A.data),width:A.width,height:A.height,type:A.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rM=0,nA=class A extends Rn{constructor(t=A.DEFAULT_IMAGE,e=A.DEFAULT_MAPPING,i=ga,n=ga,a=yA,s=xn,o=hA,r=Un,c=A.DEFAULT_ANISOTROPY,p=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=an(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=r,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case ga:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case ga:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nA.DEFAULT_IMAGE=null;nA.DEFAULT_MAPPING=cg;nA.DEFAULT_ANISOTROPY=1;var mi=class A{constructor(t=0,e=0,i=0,n=1){A.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*e+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*e+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*e+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a,r=t.elements,c=r[0],p=r[4],h=r[8],m=r[1],g=r[5],u=r[9],x=r[2],I=r[6],M=r[10];if(Math.abs(p-m)<.01&&Math.abs(h-x)<.01&&Math.abs(u-I)<.01){if(Math.abs(p+m)<.1&&Math.abs(h+x)<.1&&Math.abs(u+I)<.1&&Math.abs(c+g+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,G=(g+1)/2,v=(M+1)/2,D=(p+m)/4,z=(h+x)/4,Z=(u+I)/4;return R>G&&R>v?R<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(R),n=D/i,a=z/i):G>v?G<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(G),i=D/n,a=Z/n):v<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(v),i=z/a,n=Z/a),this.set(i,n,a,e),this}let C=Math.sqrt((I-u)*(I-u)+(h-x)*(h-x)+(m-p)*(m-p));return Math.abs(C)<.001&&(C=1),this.x=(I-u)/C,this.y=(h-x)/C,this.z=(m-p)/C,this.w=Math.acos((c+g+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Rn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new mi(0,0,t,e),this.scissorTest=!1,this.viewport=new mi(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new nA(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},RA=class extends Kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hr=class extends nA{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=UA,this.minFilter=UA,this.wrapR=ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends nA{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=UA,this.minFilter=UA,this.wrapR=ga,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uA=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,s,o){let r=i[n+0],c=i[n+1],p=i[n+2],h=i[n+3],m=a[s+0],g=a[s+1],u=a[s+2],x=a[s+3];if(o===0){t[e+0]=r,t[e+1]=c,t[e+2]=p,t[e+3]=h;return}if(o===1){t[e+0]=m,t[e+1]=g,t[e+2]=u,t[e+3]=x;return}if(h!==x||r!==m||c!==g||p!==u){let I=1-o,M=r*m+c*g+p*u+h*x,C=M>=0?1:-1,R=1-M*M;if(R>Number.EPSILON){let v=Math.sqrt(R),D=Math.atan2(v,M*C);I=Math.sin(I*D)/v,o=Math.sin(o*D)/v}let G=o*C;if(r=r*I+m*G,c=c*I+g*G,p=p*I+u*G,h=h*I+x*G,I===1-o){let v=1/Math.sqrt(r*r+c*c+p*p+h*h);r*=v,c*=v,p*=v,h*=v}}t[e]=r,t[e+1]=c,t[e+2]=p,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,a,s){let o=i[n],r=i[n+1],c=i[n+2],p=i[n+3],h=a[s],m=a[s+1],g=a[s+2],u=a[s+3];return t[e]=o*u+p*h+r*g-c*m,t[e+1]=r*u+p*m+c*h-o*g,t[e+2]=c*u+p*g+o*m-r*h,t[e+3]=p*u-o*h-r*m-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,a=t._z,s=t._order,o=Math.cos,r=Math.sin,c=o(i/2),p=o(n/2),h=o(a/2),m=r(i/2),g=r(n/2),u=r(a/2);switch(s){case"XYZ":this._x=m*p*h+c*g*u,this._y=c*g*h-m*p*u,this._z=c*p*u+m*g*h,this._w=c*p*h-m*g*u;break;case"YXZ":this._x=m*p*h+c*g*u,this._y=c*g*h-m*p*u,this._z=c*p*u-m*g*h,this._w=c*p*h+m*g*u;break;case"ZXY":this._x=m*p*h-c*g*u,this._y=c*g*h+m*p*u,this._z=c*p*u+m*g*h,this._w=c*p*h-m*g*u;break;case"ZYX":this._x=m*p*h-c*g*u,this._y=c*g*h+m*p*u,this._z=c*p*u-m*g*h,this._w=c*p*h+m*g*u;break;case"YZX":this._x=m*p*h+c*g*u,this._y=c*g*h+m*p*u,this._z=c*p*u-m*g*h,this._w=c*p*h-m*g*u;break;case"XZY":this._x=m*p*h-c*g*u,this._y=c*g*h-m*p*u,this._z=c*p*u+m*g*h,this._w=c*p*h+m*g*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],a=e[8],s=e[1],o=e[5],r=e[9],c=e[2],p=e[6],h=e[10],m=i+o+h;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(p-r)*g,this._y=(a-c)*g,this._z=(s-n)*g}else if(i>o&&i>h){let g=2*Math.sqrt(1+i-o-h);this._w=(p-r)/g,this._x=.25*g,this._y=(n+s)/g,this._z=(a+c)/g}else if(o>h){let g=2*Math.sqrt(1+o-i-h);this._w=(a-c)/g,this._x=(n+s)/g,this._y=.25*g,this._z=(r+p)/g}else{let g=2*Math.sqrt(1+h-i-o);this._w=(s-n)/g,this._x=(a+c)/g,this._y=(r+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wi(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,a=t._z,s=t._w,o=e._x,r=e._y,c=e._z,p=e._w;return this._x=i*p+s*o+n*c-a*r,this._y=n*p+s*r+a*o-i*c,this._z=a*p+s*c+i*r-n*o,this._w=s*p-i*o-n*r-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,a=this._z,s=this._w,o=s*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=i,this._y=n,this._z=a,this;let r=1-o*o;if(r<=Number.EPSILON){let g=1-e;return this._w=g*s+e*this._w,this._x=g*i+e*this._x,this._y=g*n+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}let c=Math.sqrt(r),p=Math.atan2(c,o),h=Math.sin((1-e)*p)/c,m=Math.sin(e*p)/c;return this._w=s*h+this._w*m,this._x=i*h+this._x*m,this._y=n*h+this._y*m,this._z=a*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,r=t.w,c=2*(s*n-o*i),p=2*(o*e-a*n),h=2*(a*i-s*e);return this.x=e+r*c+s*h-o*p,this.y=i+r*p+o*c-a*h,this.z=n+r*h+a*p-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,a=t.z,s=e.x,o=e.y,r=e.z;return this.x=n*r-a*o,this.y=a*s-i*r,this.z=i*o-n*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new w,cm=new uA,Qn=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(VA.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(VA.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=VA.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,VA):VA.fromBufferAttribute(a,s),VA.applyMatrix4(t.matrixWorld),this.expandByPoint(VA);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let n=t.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,VA),VA.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Ko.subVectors(this.max,Ds),Ta.subVectors(t.a,Ds),ja.subVectors(t.b,Ds),wa.subVectors(t.c,Ds),Tn.subVectors(ja,Ta),jn.subVectors(wa,ja),na.subVectors(Ta,wa);let e=[0,-Tn.z,Tn.y,0,-jn.z,jn.y,0,-na.z,na.y,Tn.z,0,-Tn.x,jn.z,0,-jn.x,na.z,0,-na.x,-Tn.y,Tn.x,0,-jn.y,jn.x,0,-na.y,na.x,0];return!Mc(e,Ta,ja,wa,Ko)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Ta,ja,wa,Ko))?!1:(Co.crossVectors(Tn,jn),e=[Co.x,Co.y,Co.z],Mc(e,Ta,ja,wa,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,VA).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(VA).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},un=[new w,new w,new w,new w,new w,new w,new w,new w],VA=new w,Yo=new Qn,Ta=new w,ja=new w,wa=new w,Tn=new w,jn=new w,na=new w,Ds=new w,Ko=new w,Co=new w,aa=new w;function Mc(A,t,e,i,n){for(let a=0,s=A.length-3;a<=s;a+=3){aa.fromArray(A,a);let o=n.x*Math.abs(aa.x)+n.y*Math.abs(aa.y)+n.z*Math.abs(aa.z),r=t.dot(aa),c=e.dot(aa),p=i.dot(aa);if(Math.max(-Math.max(r,c,p),Math.min(r,c,p))>o)return!1}return!0}var cM=new Qn,Ns=new w,uc=new w,ua=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cM.setFromPoints(t).getCenter(i);let n=0;for(let a=0,s=t.length;a<s;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ns,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(uc)),this.expandByPoint(Ns.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new w,kc=new w,Do=new w,wn=new w,Ic=new w,No=new w,Sc=new w,ps=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){kc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(kc);let a=t.distanceTo(e)*.5,s=-this.direction.dot(Do),o=wn.dot(this.direction),r=-wn.dot(Do),c=wn.lengthSq(),p=Math.abs(1-s*s),h,m,g,u;if(p>0)if(h=s*r-o,m=s*o-r,u=a*p,h>=0)if(m>=-u)if(m<=u){let x=1/p;h*=x,m*=x,g=h*(h+s*m+2*o)+m*(s*h+m+2*r)+c}else m=a,h=Math.max(0,-(s*m+o)),g=-h*h+m*(m+2*r)+c;else m=-a,h=Math.max(0,-(s*m+o)),g=-h*h+m*(m+2*r)+c;else m<=-u?(h=Math.max(0,-(-s*a+o)),m=h>0?-a:Math.min(Math.max(-a,-r),a),g=-h*h+m*(m+2*r)+c):m<=u?(h=0,m=Math.min(Math.max(-a,-r),a),g=m*(m+2*r)+c):(h=Math.max(0,-(s*a+o)),m=h>0?a:Math.min(Math.max(-a,-r),a),g=-h*h+m*(m+2*r)+c);else m=s>0?-a:a,h=Math.max(0,-(s*m+o)),g=-h*h+m*(m+2*r)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(kc).addScaledVector(Do,m),g}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),n=kn.dot(kn)-i*i,a=t.radius*t.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,r=i+s;return r<0?null:o<0?this.at(r,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,s,o,r,c=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,n=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,n=(t.min.x-m.x)*c),p>=0?(a=(t.min.y-m.y)*p,s=(t.max.y-m.y)*p):(a=(t.max.y-m.y)*p,s=(t.min.y-m.y)*p),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),h>=0?(o=(t.min.z-m.z)*h,r=(t.max.z-m.z)*h):(o=(t.max.z-m.z)*h,r=(t.min.z-m.z)*h),i>r||o>n)||((o>i||i!==i)&&(i=o),(r<n||n!==n)&&(n=r),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,n,a){Ic.subVectors(e,t),No.subVectors(i,t),Sc.crossVectors(Ic,No);let s=this.direction.dot(Sc),o;if(s>0){if(n)return null;o=1}else if(s<0)o=-1,s=-s;else return null;wn.subVectors(this.origin,t);let r=o*this.direction.dot(No.crossVectors(wn,No));if(r<0)return null;let c=o*this.direction.dot(Ic.cross(wn));if(c<0||r+c>s)return null;let p=-o*wn.dot(Sc);return p<0?null:this.at(p/s,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class A{constructor(t,e,i,n,a,s,o,r,c,p,h,m,g,u,x,I){A.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,s,o,r,c,p,h,m,g,u,x,I)}set(t,e,i,n,a,s,o,r,c,p,h,m,g,u,x,I){let M=this.elements;return M[0]=t,M[4]=e,M[8]=i,M[12]=n,M[1]=a,M[5]=s,M[9]=o,M[13]=r,M[2]=c,M[6]=p,M[10]=h,M[14]=m,M[3]=g,M[7]=u,M[11]=x,M[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new A().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Oa.setFromMatrixColumn(t,0).length(),a=1/Oa.setFromMatrixColumn(t,1).length(),s=1/Oa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),r=Math.cos(n),c=Math.sin(n),p=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){let m=s*p,g=s*h,u=o*p,x=o*h;e[0]=r*p,e[4]=-r*h,e[8]=c,e[1]=g+u*c,e[5]=m-x*c,e[9]=-o*r,e[2]=x-m*c,e[6]=u+g*c,e[10]=s*r}else if(t.order==="YXZ"){let m=r*p,g=r*h,u=c*p,x=c*h;e[0]=m+x*o,e[4]=u*o-g,e[8]=s*c,e[1]=s*h,e[5]=s*p,e[9]=-o,e[2]=g*o-u,e[6]=x+m*o,e[10]=s*r}else if(t.order==="ZXY"){let m=r*p,g=r*h,u=c*p,x=c*h;e[0]=m-x*o,e[4]=-s*h,e[8]=u+g*o,e[1]=g+u*o,e[5]=s*p,e[9]=x-m*o,e[2]=-s*c,e[6]=o,e[10]=s*r}else if(t.order==="ZYX"){let m=s*p,g=s*h,u=o*p,x=o*h;e[0]=r*p,e[4]=u*c-g,e[8]=m*c+x,e[1]=r*h,e[5]=x*c+m,e[9]=g*c-u,e[2]=-c,e[6]=o*r,e[10]=s*r}else if(t.order==="YZX"){let m=s*r,g=s*c,u=o*r,x=o*c;e[0]=r*p,e[4]=x-m*h,e[8]=u*h+g,e[1]=h,e[5]=s*p,e[9]=-o*p,e[2]=-c*p,e[6]=g*h+u,e[10]=m-x*h}else if(t.order==="XZY"){let m=s*r,g=s*c,u=o*r,x=o*c;e[0]=r*p,e[4]=-h,e[8]=c*p,e[1]=m*h+x,e[5]=s*p,e[9]=g*h-u,e[2]=u*h-g,e[6]=o*p,e[10]=x*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lM,t,pM)}lookAt(t,e,i){let n=this.elements;return BA.subVectors(t,e),BA.lengthSq()===0&&(BA.z=1),BA.normalize(),On.crossVectors(i,BA),On.lengthSq()===0&&(Math.abs(i.z)===1?BA.x+=1e-4:BA.z+=1e-4,BA.normalize(),On.crossVectors(i,BA)),On.normalize(),Wo.crossVectors(BA,On),n[0]=On.x,n[4]=Wo.x,n[8]=BA.x,n[1]=On.y,n[5]=Wo.y,n[9]=BA.y,n[2]=On.z,n[6]=Wo.z,n[10]=BA.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,a=this.elements,s=i[0],o=i[4],r=i[8],c=i[12],p=i[1],h=i[5],m=i[9],g=i[13],u=i[2],x=i[6],I=i[10],M=i[14],C=i[3],R=i[7],G=i[11],v=i[15],D=n[0],z=n[4],Z=n[8],E=n[12],U=n[1],T=n[5],$=n[9],ct=n[13],at=n[2],Gt=n[6],et=n[10],Yt=n[14],nt=n[3],wt=n[7],It=n[11],K=n[15];return a[0]=s*D+o*U+r*at+c*nt,a[4]=s*z+o*T+r*Gt+c*wt,a[8]=s*Z+o*$+r*et+c*It,a[12]=s*E+o*ct+r*Yt+c*K,a[1]=p*D+h*U+m*at+g*nt,a[5]=p*z+h*T+m*Gt+g*wt,a[9]=p*Z+h*$+m*et+g*It,a[13]=p*E+h*ct+m*Yt+g*K,a[2]=u*D+x*U+I*at+M*nt,a[6]=u*z+x*T+I*Gt+M*wt,a[10]=u*Z+x*$+I*et+M*It,a[14]=u*E+x*ct+I*Yt+M*K,a[3]=C*D+R*U+G*at+v*nt,a[7]=C*z+R*T+G*Gt+v*wt,a[11]=C*Z+R*$+G*et+v*It,a[15]=C*E+R*ct+G*Yt+v*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],r=t[9],c=t[13],p=t[2],h=t[6],m=t[10],g=t[14],u=t[3],x=t[7],I=t[11],M=t[15];return u*(+a*r*h-n*c*h-a*o*m+i*c*m+n*o*g-i*r*g)+x*(+e*r*g-e*c*m+a*s*m-n*s*g+n*c*p-a*r*p)+I*(+e*c*h-e*o*g-a*s*h+i*s*g+a*o*p-i*c*p)+M*(-n*o*p-e*r*h+e*o*m+n*s*h-i*s*m+i*r*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],r=t[6],c=t[7],p=t[8],h=t[9],m=t[10],g=t[11],u=t[12],x=t[13],I=t[14],M=t[15],C=h*I*c-x*m*c+x*r*g-o*I*g-h*r*M+o*m*M,R=u*m*c-p*I*c-u*r*g+s*I*g+p*r*M-s*m*M,G=p*x*c-u*h*c+u*o*g-s*x*g-p*o*M+s*h*M,v=u*h*r-p*x*r-u*o*m+s*x*m+p*o*I-s*h*I,D=e*C+i*R+n*G+a*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=C*z,t[1]=(x*m*a-h*I*a-x*n*g+i*I*g+h*n*M-i*m*M)*z,t[2]=(o*I*a-x*r*a+x*n*c-i*I*c-o*n*M+i*r*M)*z,t[3]=(h*r*a-o*m*a-h*n*c+i*m*c+o*n*g-i*r*g)*z,t[4]=R*z,t[5]=(p*I*a-u*m*a+u*n*g-e*I*g-p*n*M+e*m*M)*z,t[6]=(u*r*a-s*I*a-u*n*c+e*I*c+s*n*M-e*r*M)*z,t[7]=(s*m*a-p*r*a+p*n*c-e*m*c-s*n*g+e*r*g)*z,t[8]=G*z,t[9]=(u*h*a-p*x*a-u*i*g+e*x*g+p*i*M-e*h*M)*z,t[10]=(s*x*a-u*o*a+u*i*c-e*x*c-s*i*M+e*o*M)*z,t[11]=(p*o*a-s*h*a-p*i*c+e*h*c+s*i*g-e*o*g)*z,t[12]=v*z,t[13]=(p*x*n-u*h*n+u*i*m-e*x*m-p*i*I+e*h*I)*z,t[14]=(u*o*n-s*x*n-u*i*r+e*x*r+s*i*I-e*o*I)*z,t[15]=(s*h*n-p*o*n+p*i*r-e*h*r-s*i*m+e*o*m)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),a=1-i,s=t.x,o=t.y,r=t.z,c=a*s,p=a*o;return this.set(c*s+i,c*o-n*r,c*r+n*o,0,c*o+n*r,p*o+i,p*r-n*s,0,c*r-n*o,p*r+n*s,a*r*r+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,a=e._x,s=e._y,o=e._z,r=e._w,c=a+a,p=s+s,h=o+o,m=a*c,g=a*p,u=a*h,x=s*p,I=s*h,M=o*h,C=r*c,R=r*p,G=r*h,v=i.x,D=i.y,z=i.z;return n[0]=(1-(x+M))*v,n[1]=(g+G)*v,n[2]=(u-R)*v,n[3]=0,n[4]=(g-G)*D,n[5]=(1-(m+M))*D,n[6]=(I+C)*D,n[7]=0,n[8]=(u+R)*z,n[9]=(I-C)*z,n[10]=(1-(m+x))*z,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,a=Oa.set(n[0],n[1],n[2]).length(),s=Oa.set(n[4],n[5],n[6]).length(),o=Oa.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],LA.copy(this);let c=1/a,p=1/s,h=1/o;return LA.elements[0]*=c,LA.elements[1]*=c,LA.elements[2]*=c,LA.elements[4]*=p,LA.elements[5]*=p,LA.elements[6]*=p,LA.elements[8]*=h,LA.elements[9]*=h,LA.elements[10]*=h,e.setFromRotationMatrix(LA),i.x=a,i.y=s,i.z=o,this}makePerspective(t,e,i,n,a,s,o=yn){let r=this.elements,c=2*a/(e-t),p=2*a/(i-n),h=(e+t)/(e-t),m=(i+n)/(i-n),g,u;if(o===yn)g=-(s+a)/(s-a),u=-2*s*a/(s-a);else if(o===pr)g=-s/(s-a),u=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return r[0]=c,r[4]=0,r[8]=h,r[12]=0,r[1]=0,r[5]=p,r[9]=m,r[13]=0,r[2]=0,r[6]=0,r[10]=g,r[14]=u,r[3]=0,r[7]=0,r[11]=-1,r[15]=0,this}makeOrthographic(t,e,i,n,a,s,o=yn){let r=this.elements,c=1/(e-t),p=1/(i-n),h=1/(s-a),m=(e+t)*c,g=(i+n)*p,u,x;if(o===yn)u=(s+a)*h,x=-2*h;else if(o===pr)u=a*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return r[0]=2*c,r[4]=0,r[8]=0,r[12]=-m,r[1]=0,r[5]=2*p,r[9]=0,r[13]=-g,r[2]=0,r[6]=0,r[10]=x,r[14]=-u,r[3]=0,r[7]=0,r[11]=0,r[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Oa=new w,LA=new oi,lM=new w(0,0,0),pM=new w(1,1,1),On=new w,Wo=new w,BA=new w,lm=new oi,pm=new uA,qA=class A{constructor(t=0,e=0,i=0,n=A.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],r=n[1],c=n[5],p=n[9],h=n[2],m=n[6],g=n[10];switch(e){case"XYZ":this._y=Math.asin(wi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wi(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(r,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(wi(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(r,a));break;case"ZYX":this._y=Math.asin(-wi(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(r,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(wi(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-wi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pm.setFromEuler(this),this.setFromQuaternion(pm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qA.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mM=0,mm=new w,Za=new uA,In=new oi,To=new w,Ws=new w,gM=new w,hM=new uA,gm=new w(1,0,0),hm=new w(0,1,0),Mm=new w(0,0,1),um={type:"added"},MM={type:"removed"},Ja={type:"childadded",child:null},dc={type:"childremoved",child:null},bi=class A extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=A.DEFAULT_UP.clone();let t=new w,e=new qA,i=new uA,n=new w(1,1,1);function a(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oi},normalMatrix:{value:new Xe}}),this.matrix=new oi,this.matrixWorld=new oi,this.matrixAutoUpdate=A.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=A.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Za.setFromAxisAngle(t,e),this.quaternion.multiply(Za),this}rotateOnWorldAxis(t,e){return Za.setFromAxisAngle(t,e),this.quaternion.premultiply(Za),this}rotateX(t){return this.rotateOnAxis(gm,t)}rotateY(t){return this.rotateOnAxis(hm,t)}rotateZ(t){return this.rotateOnAxis(Mm,t)}translateOnAxis(t,e){return mm.copy(t).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gm,t)}translateY(t){return this.translateOnAxis(hm,t)}translateZ(t){return this.translateOnAxis(Mm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ws,To,this.up):In.lookAt(To,Ws,this.up),this.quaternion.setFromRotationMatrix(In),n&&(In.extractRotation(n.matrixWorld),Za.setFromRotationMatrix(In),this.quaternion.premultiply(Za.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(um),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(MM),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(um),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,gM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,hM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,r){return o[r.uuid]===void 0&&(o[r.uuid]=r.toJSON(t)),r.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let r=o.shapes;if(Array.isArray(r))for(let c=0,p=r.length;c<p;c++){let h=r[c];a(t.shapes,h)}else a(t.shapes,r)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let r=0,c=this.material.length;r<c;r++)o.push(a(t.materials,this.material[r]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let r=this.animations[o];n.animations.push(a(t.animations,r))}}if(e){let o=s(t.geometries),r=s(t.materials),c=s(t.textures),p=s(t.images),h=s(t.shapes),m=s(t.skeletons),g=s(t.animations),u=s(t.nodes);o.length>0&&(i.geometries=o),r.length>0&&(i.materials=r),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),u.length>0&&(i.nodes=u)}return i.object=n,i;function s(o){let r=[];for(let c in o){let p=o[c];delete p.metadata,r.push(p)}return r}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};bi.DEFAULT_UP=new w(0,1,0);bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fA=new w,Sn=new w,Bc=new w,dn=new w,ba=new w,za=new w,km=new w,xc=new w,yc=new w,Gc=new w,Uc=new mi,Rc=new mi,Qc=new mi,An=class A{constructor(t=new w,e=new w,i=new w){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),fA.subVectors(t,e),n.cross(fA);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){fA.subVectors(n,e),Sn.subVectors(i,e),Bc.subVectors(t,e);let s=fA.dot(fA),o=fA.dot(Sn),r=fA.dot(Bc),c=Sn.dot(Sn),p=Sn.dot(Bc),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let m=1/h,g=(c*r-o*p)*m,u=(s*p-o*r)*m;return a.set(1-g-u,u,g)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,n,a,s,o,r){return this.getBarycoord(t,e,i,n,dn)===null?(r.x=0,r.y=0,"z"in r&&(r.z=0),"w"in r&&(r.w=0),null):(r.setScalar(0),r.addScaledVector(a,dn.x),r.addScaledVector(s,dn.y),r.addScaledVector(o,dn.z),r)}static getInterpolatedAttribute(t,e,i,n,a,s){return Uc.setScalar(0),Rc.setScalar(0),Qc.setScalar(0),Uc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,i),Qc.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Uc,a.x),s.addScaledVector(Rc,a.y),s.addScaledVector(Qc,a.z),s}static isFrontFacing(t,e,i,n){return fA.subVectors(i,e),Sn.subVectors(t,e),fA.cross(Sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fA.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),fA.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return A.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return A.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return A.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return A.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return A.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,a=this.c,s,o;ba.subVectors(n,i),za.subVectors(a,i),xc.subVectors(t,i);let r=ba.dot(xc),c=za.dot(xc);if(r<=0&&c<=0)return e.copy(i);yc.subVectors(t,n);let p=ba.dot(yc),h=za.dot(yc);if(p>=0&&h<=p)return e.copy(n);let m=r*h-p*c;if(m<=0&&r>=0&&p<=0)return s=r/(r-p),e.copy(i).addScaledVector(ba,s);Gc.subVectors(t,a);let g=ba.dot(Gc),u=za.dot(Gc);if(u>=0&&g<=u)return e.copy(a);let x=g*c-r*u;if(x<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(za,o);let I=p*u-g*h;if(I<=0&&h-p>=0&&g-u>=0)return km.subVectors(a,n),o=(h-p)/(h-p+(g-u)),e.copy(n).addScaledVector(km,o);let M=1/(I+x+m);return s=x*M,o=m*M,e.copy(i).addScaledVector(ba,s).addScaledVector(za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Ec(A,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?A+(t-A)*6*e:e<1/2?t:e<2/3?A+(t-A)*6*(2/3-e):A}var De=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,gi.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=gi.workingColorSpace){return this.r=t,this.g=e,this.b=i,gi.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=gi.workingColorSpace){if(t=Gp(t,1),e=wi(e,0,1),i=wi(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,s=2*i-a;this.r=Ec(s,a,t+1/3),this.g=Ec(s,a,t),this.b=Ec(s,a,t-1/3)}return gi.toWorkingColorSpace(this,n),this}setStyle(t,e=Di){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){let i=Bg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return gi.fromWorkingColorSpace(AA.copy(this),t),Math.round(wi(AA.r*255,0,255))*65536+Math.round(wi(AA.g*255,0,255))*256+Math.round(wi(AA.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=gi.workingColorSpace){gi.fromWorkingColorSpace(AA.copy(this),e);let i=AA.r,n=AA.g,a=AA.b,s=Math.max(i,n,a),o=Math.min(i,n,a),r,c,p=(o+s)/2;if(o===s)r=0,c=0;else{let h=s-o;switch(c=p<=.5?h/(s+o):h/(2-s-o),s){case i:r=(n-a)/h+(n<a?6:0);break;case n:r=(a-i)/h+2;break;case a:r=(i-n)/h+4;break}r/=6}return t.h=r,t.s=c,t.l=p,t}getRGB(t,e=gi.workingColorSpace){return gi.fromWorkingColorSpace(AA.copy(this),e),t.r=AA.r,t.g=AA.g,t.b=AA.b,t}getStyle(t=Di){gi.fromWorkingColorSpace(AA.copy(this),t);let e=AA.r,i=AA.g,n=AA.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(jo);let i=fs(Zn.h,jo.h,e),n=fs(Zn.s,jo.s,e),a=fs(Zn.l,jo.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},AA=new De;De.NAMES=Bg;var uM=0,sn=class extends Rn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=an(),this.name="",this.blending=es,this.side=WA,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Lc,this.blendEquation=pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==WA&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Lc&&(i.blendDst=this.blendDst),this.blendEquation!==pa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Na&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Na&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Na&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){let s=[];for(let o in a){let r=a[o];delete r.metadata,s.push(r)}return s}if(e){let a=n(t.textures),s=n(t.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ka=class extends sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qA,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ji=new w,wo=new Dt,Ci=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ji.fromBufferAttribute(this,e),ji.applyMatrix3(t),this.setXYZ(e,ji.x,ji.y,ji.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ji.fromBufferAttribute(this,e),ji.applyMatrix4(t),this.setXYZ(e,ji.x,ji.y,ji.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ji.fromBufferAttribute(this,e),ji.applyNormalMatrix(t),this.setXYZ(e,ji.x,ji.y,ji.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ji.fromBufferAttribute(this,e),ji.transformDirection(t),this.setXYZ(e,ji.x,ji.y,ji.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=HA(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ii(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=HA(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=HA(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=HA(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=HA(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array),n=Ii(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array),n=Ii(n,this.array),a=Ii(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}};var Mr=class extends Ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ur=class extends Ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends Ci{constructor(t,e,i){super(new Float32Array(t),e,i)}},kM=0,NA=new oi,Fc=new bi,Va=new w,xA=new Qn,Ts=new Qn,qi=new w,Fi=class A extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dg(t)?ur:Mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Xe().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return NA.makeRotationFromQuaternion(t),this.applyMatrix4(NA),this}rotateX(t){return NA.makeRotationX(t),this.applyMatrix4(NA),this}rotateY(t){return NA.makeRotationY(t),this.applyMatrix4(NA),this}rotateZ(t){return NA.makeRotationZ(t),this.applyMatrix4(NA),this}translate(t,e,i){return NA.makeTranslation(t,e,i),this.applyMatrix4(NA),this}scale(t,e,i){return NA.makeScale(t,e,i),this.applyMatrix4(NA),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Va).negate(),this.translate(Va.x,Va.y,Va.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ri(i,3))}else{for(let i=0,n=e.count;i<n;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let a=e[i];xA.setFromBufferAttribute(a),this.morphTargetsRelative?(qi.addVectors(this.boundingBox.min,xA.min),this.boundingBox.expandByPoint(qi),qi.addVectors(this.boundingBox.max,xA.max),this.boundingBox.expandByPoint(qi)):(this.boundingBox.expandByPoint(xA.min),this.boundingBox.expandByPoint(xA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let i=this.boundingSphere.center;if(xA.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){let o=e[a];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(qi.addVectors(xA.min,Ts.min),xA.expandByPoint(qi),qi.addVectors(xA.max,Ts.max),xA.expandByPoint(qi)):(xA.expandByPoint(Ts.min),xA.expandByPoint(Ts.max))}xA.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)qi.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(qi));if(e)for(let a=0,s=e.length;a<s;a++){let o=e[a],r=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)qi.fromBufferAttribute(o,c),r&&(Va.fromBufferAttribute(t,c),qi.add(Va)),n=Math.max(n,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ci(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],r=[];for(let Z=0;Z<i.count;Z++)o[Z]=new w,r[Z]=new w;let c=new w,p=new w,h=new w,m=new Dt,g=new Dt,u=new Dt,x=new w,I=new w;function M(Z,E,U){c.fromBufferAttribute(i,Z),p.fromBufferAttribute(i,E),h.fromBufferAttribute(i,U),m.fromBufferAttribute(a,Z),g.fromBufferAttribute(a,E),u.fromBufferAttribute(a,U),p.sub(c),h.sub(c),g.sub(m),u.sub(m);let T=1/(g.x*u.y-u.x*g.y);isFinite(T)&&(x.copy(p).multiplyScalar(u.y).addScaledVector(h,-g.y).multiplyScalar(T),I.copy(h).multiplyScalar(g.x).addScaledVector(p,-u.x).multiplyScalar(T),o[Z].add(x),o[E].add(x),o[U].add(x),r[Z].add(I),r[E].add(I),r[U].add(I))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let Z=0,E=C.length;Z<E;++Z){let U=C[Z],T=U.start,$=U.count;for(let ct=T,at=T+$;ct<at;ct+=3)M(t.getX(ct+0),t.getX(ct+1),t.getX(ct+2))}let R=new w,G=new w,v=new w,D=new w;function z(Z){v.fromBufferAttribute(n,Z),D.copy(v);let E=o[Z];R.copy(E),R.sub(v.multiplyScalar(v.dot(E))).normalize(),G.crossVectors(D,E);let T=G.dot(r[Z])<0?-1:1;s.setXYZW(Z,R.x,R.y,R.z,T)}for(let Z=0,E=C.length;Z<E;++Z){let U=C[Z],T=U.start,$=U.count;for(let ct=T,at=T+$;ct<at;ct+=3)z(t.getX(ct+0)),z(t.getX(ct+1)),z(t.getX(ct+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ci(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);let n=new w,a=new w,s=new w,o=new w,r=new w,c=new w,p=new w,h=new w;if(t)for(let m=0,g=t.count;m<g;m+=3){let u=t.getX(m+0),x=t.getX(m+1),I=t.getX(m+2);n.fromBufferAttribute(e,u),a.fromBufferAttribute(e,x),s.fromBufferAttribute(e,I),p.subVectors(s,a),h.subVectors(n,a),p.cross(h),o.fromBufferAttribute(i,u),r.fromBufferAttribute(i,x),c.fromBufferAttribute(i,I),o.add(p),r.add(p),c.add(p),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(x,r.x,r.y,r.z),i.setXYZ(I,c.x,c.y,c.z)}else for(let m=0,g=e.count;m<g;m+=3)n.fromBufferAttribute(e,m+0),a.fromBufferAttribute(e,m+1),s.fromBufferAttribute(e,m+2),p.subVectors(s,a),h.subVectors(n,a),p.cross(h),i.setXYZ(m+0,p.x,p.y,p.z),i.setXYZ(m+1,p.x,p.y,p.z),i.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(o,r){let c=o.array,p=o.itemSize,h=o.normalized,m=new c.constructor(r.length*p),g=0,u=0;for(let x=0,I=r.length;x<I;x++){o.isInterleavedBufferAttribute?g=r[x]*o.data.stride+o.offset:g=r[x]*p;for(let M=0;M<p;M++)m[u++]=c[g++]}return new Ci(m,p,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new A,i=this.index.array,n=this.attributes;for(let o in n){let r=n[o],c=t(r,i);e.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let r=[],c=a[o];for(let p=0,h=c.length;p<h;p++){let m=c[p],g=t(m,i);r.push(g)}e.morphAttributes[o]=r}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,r=s.length;o<r;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let r=this.parameters;for(let c in r)r[c]!==void 0&&(t[c]=r[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let r in i){let c=i[r];t.data.attributes[r]=c.toJSON(t.data)}let n={},a=!1;for(let r in this.morphAttributes){let c=this.morphAttributes[r],p=[];for(let h=0,m=c.length;h<m;h++){let g=c[h];p.push(g.toJSON(t.data))}p.length>0&&(n[r]=p,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let p=n[c];this.setAttribute(c,p.clone(e))}let a=t.morphAttributes;for(let c in a){let p=[],h=a[c];for(let m=0,g=h.length;m<g;m++)p.push(h[m].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,p=s.length;c<p;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let r=t.boundingSphere;return r!==null&&(this.boundingSphere=r.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Im=new oi,sa=new ps,Oo=new ua,Sm=new w,Zo=new w,Jo=new w,bo=new w,Yc=new w,zo=new w,dm=new w,Vo=new w,Be=class extends bi{constructor(t=new Fi,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=n.length;a<s;a++){let o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(a&&o){zo.set(0,0,0);for(let r=0,c=a.length;r<c;r++){let p=o[r],h=a[r];p!==0&&(Yc.fromBufferAttribute(h,t),s?zo.addScaledVector(Yc,p):zo.addScaledVector(Yc.sub(e),p))}e.add(zo)}return e}raycast(t,e){let i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(a),sa.copy(t.ray).recast(t.near),!(Oo.containsPoint(sa.origin)===!1&&(sa.intersectSphere(Oo,Sm)===null||sa.origin.distanceToSquared(Sm)>(t.far-t.near)**2))&&(Im.copy(a).invert(),sa.copy(t.ray).applyMatrix4(Im),!(i.boundingBox!==null&&sa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sa)))}_computeIntersections(t,e,i){let n,a=this.geometry,s=this.material,o=a.index,r=a.attributes.position,c=a.attributes.uv,p=a.attributes.uv1,h=a.attributes.normal,m=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(s))for(let u=0,x=m.length;u<x;u++){let I=m[u],M=s[I.materialIndex],C=Math.max(I.start,g.start),R=Math.min(o.count,Math.min(I.start+I.count,g.start+g.count));for(let G=C,v=R;G<v;G+=3){let D=o.getX(G),z=o.getX(G+1),Z=o.getX(G+2);n=Lo(this,M,t,i,c,p,h,D,z,Z),n&&(n.faceIndex=Math.floor(G/3),n.face.materialIndex=I.materialIndex,e.push(n))}}else{let u=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let I=u,M=x;I<M;I+=3){let C=o.getX(I),R=o.getX(I+1),G=o.getX(I+2);n=Lo(this,s,t,i,c,p,h,C,R,G),n&&(n.faceIndex=Math.floor(I/3),e.push(n))}}else if(r!==void 0)if(Array.isArray(s))for(let u=0,x=m.length;u<x;u++){let I=m[u],M=s[I.materialIndex],C=Math.max(I.start,g.start),R=Math.min(r.count,Math.min(I.start+I.count,g.start+g.count));for(let G=C,v=R;G<v;G+=3){let D=G,z=G+1,Z=G+2;n=Lo(this,M,t,i,c,p,h,D,z,Z),n&&(n.faceIndex=Math.floor(G/3),n.face.materialIndex=I.materialIndex,e.push(n))}}else{let u=Math.max(0,g.start),x=Math.min(r.count,g.start+g.count);for(let I=u,M=x;I<M;I+=3){let C=I,R=I+1,G=I+2;n=Lo(this,s,t,i,c,p,h,C,R,G),n&&(n.faceIndex=Math.floor(I/3),e.push(n))}}}};function IM(A,t,e,i,n,a,s,o){let r;if(t.side===MA?r=i.intersectTriangle(s,a,n,!0,o):r=i.intersectTriangle(n,a,s,t.side===WA,o),r===null)return null;Vo.copy(o),Vo.applyMatrix4(A.matrixWorld);let c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:A}}function Lo(A,t,e,i,n,a,s,o,r,c){A.getVertexPosition(o,Zo),A.getVertexPosition(r,Jo),A.getVertexPosition(c,bo);let p=IM(A,t,e,i,Zo,Jo,bo,dm);if(p){let h=new w;An.getBarycoord(dm,Zo,Jo,bo,h),n&&(p.uv=An.getInterpolatedAttribute(n,o,r,c,h,new Dt)),a&&(p.uv1=An.getInterpolatedAttribute(a,o,r,c,h,new Dt)),s&&(p.normal=An.getInterpolatedAttribute(s,o,r,c,h,new w),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let m={a:o,b:r,c,normal:new w,materialIndex:0};An.getNormal(Zo,Jo,bo,m.normal),p.face=m,p.barycoord=h}return p}var vi=class A extends Fi{constructor(t=1,e=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let r=[],c=[],p=[],h=[],m=0,g=0;u("z","y","x",-1,-1,i,e,t,s,a,0),u("z","y","x",1,-1,i,e,-t,s,a,1),u("x","z","y",1,1,t,i,e,n,s,2),u("x","z","y",1,-1,t,i,-e,n,s,3),u("x","y","z",1,-1,t,e,i,n,a,4),u("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(r),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(p,3)),this.setAttribute("uv",new ri(h,2));function u(x,I,M,C,R,G,v,D,z,Z,E){let U=G/z,T=v/Z,$=G/2,ct=v/2,at=D/2,Gt=z+1,et=Z+1,Yt=0,nt=0,wt=new w;for(let It=0;It<et;It++){let K=It*T-ct;for(let Pe=0;Pe<Gt;Pe++){let hi=Pe*U-$;wt[x]=hi*C,wt[I]=K*R,wt[M]=at,c.push(wt.x,wt.y,wt.z),wt[x]=0,wt[I]=0,wt[M]=D>0?1:-1,p.push(wt.x,wt.y,wt.z),h.push(Pe/z),h.push(1-It/Z),Yt+=1}}for(let It=0;It<Z;It++)for(let K=0;K<z;K++){let Pe=m+K+Gt*It,hi=m+K+Gt*(It+1),Ut=m+(K+1)+Gt*(It+1),Tt=m+(K+1)+Gt*It;r.push(Pe,hi,Tt),r.push(hi,Ut,Tt),nt+=6}o.addGroup(g,nt,E),g+=nt,m+=Yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ms(A){let t={};for(let e in A){t[e]={};for(let i in A[e]){let n=A[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function oA(A){let t={};for(let e=0;e<A.length;e++){let i=ms(A[e]);for(let n in i)t[n]=i[n]}return t}function SM(A){let t=[];for(let e=0;e<A.length;e++)t.push(A[e].clone());return t}function xg(A){let t=A.getRenderTarget();return t===null?A.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gi.workingColorSpace}var br={clone:ms,merge:oA},dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,TA=class extends sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=BM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=SM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?e.uniforms[n]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[n]={type:"m4",value:s.toArray()}:e.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},kr=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oi,this.projectionMatrix=new oi,this.projectionMatrixInverse=new oi,this.coordinateSystem=yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new w,Bm=new Dt,xm=new Dt,Ji=class extends kr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Bm,xm),e.subVectors(xm,Bm)}setViewOffset(t,e,i,n,a,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let r=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/r,e-=s.offsetY*i/c,n*=s.width/r,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},La=-90,fa=1,Cl=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ji(La,fa,t,e);n.layers=this.layers,this.add(n);let a=new Ji(La,fa,t,e);a.layers=this.layers,this.add(a);let s=new Ji(La,fa,t,e);s.layers=this.layers,this.add(s);let o=new Ji(La,fa,t,e);o.layers=this.layers,this.add(o);let r=new Ji(La,fa,t,e);r.layers=this.layers,this.add(r);let c=new Ji(La,fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,a,s,o,r]=e;for(let c of e)this.remove(c);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),r.up.set(0,1,0),r.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),r.up.set(0,-1,0),r.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,r,c,p]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,s),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,r),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,p),t.setRenderTarget(h,m,g),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},gs=class extends nA{constructor(t,e,i,n,a,s,o,r,c,p){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,i,n,a,s,o,r,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dl=class extends RA{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gs(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yA}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vi(5,5,5),a=new TA({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:MA,blending:zn});a.uniforms.tEquirect.value=e;let s=new Be(n,a),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=yA),new Cl(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,i,n){let a=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,n);t.setRenderTarget(a)}},Kc=new w,xM=new w,yM=new Xe,rA=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Kc.subVectors(i,e).cross(xM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yM.getNormalMatrix(t),n=this.coplanarPoint(Kc).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oa=new ua,fo=new w,eo=class{constructor(t=new rA,e=new rA,i=new rA,n=new rA,a=new rA,s=new rA){this.planes=[t,e,i,n,a,s]}set(t,e,i,n,a,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn){let i=this.planes,n=t.elements,a=n[0],s=n[1],o=n[2],r=n[3],c=n[4],p=n[5],h=n[6],m=n[7],g=n[8],u=n[9],x=n[10],I=n[11],M=n[12],C=n[13],R=n[14],G=n[15];if(i[0].setComponents(r-a,m-c,I-g,G-M).normalize(),i[1].setComponents(r+a,m+c,I+g,G+M).normalize(),i[2].setComponents(r+s,m+p,I+u,G+C).normalize(),i[3].setComponents(r-s,m-p,I-u,G-C).normalize(),i[4].setComponents(r-o,m-h,I-x,G-R).normalize(),e===yn)i[5].setComponents(r+o,m+h,I+x,G+R).normalize();else if(e===pr)i[5].setComponents(o,h,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(t){return oa.center.set(0,0,0),oa.radius=.7071067811865476,oa.applyMatrix4(t.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(fo.x=n.normal.x>0?t.max.x:t.min.x,fo.y=n.normal.y>0?t.max.y:t.min.y,fo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yg(){let A=null,t=!1,e=null,i=null;function n(a,s){e(a,s),i=A.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=A.requestAnimationFrame(n),t=!0)},stop:function(){A.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){A=a}}}function GM(A){let t=new WeakMap;function e(o,r){let c=o.array,p=o.usage,h=c.byteLength,m=A.createBuffer();A.bindBuffer(r,m),A.bufferData(r,c,p),o.onUploadCallback();let g;if(c instanceof Float32Array)g=A.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=A.HALF_FLOAT:g=A.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=A.SHORT;else if(c instanceof Uint32Array)g=A.UNSIGNED_INT;else if(c instanceof Int32Array)g=A.INT;else if(c instanceof Int8Array)g=A.BYTE;else if(c instanceof Uint8Array)g=A.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=A.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,r,c){let p=r.array,h=r.updateRanges;if(A.bindBuffer(c,o),h.length===0)A.bufferSubData(c,0,p);else{h.sort((g,u)=>g.start-u.start);let m=0;for(let g=1;g<h.length;g++){let u=h[m],x=h[g];x.start<=u.start+u.count+1?u.count=Math.max(u.count,x.start+x.count-u.start):(++m,h[m]=x)}h.length=m+1;for(let g=0,u=h.length;g<u;g++){let x=h[g];A.bufferSubData(c,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}r.clearUpdateRanges()}r.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let r=t.get(o);r&&(A.deleteBuffer(r.buffer),t.delete(o))}function s(o,r){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,r));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,r),c.version=o.version}}return{get:n,remove:a,update:s}}var Yi=class A extends Fi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let a=t/2,s=e/2,o=Math.floor(i),r=Math.floor(n),c=o+1,p=r+1,h=t/o,m=e/r,g=[],u=[],x=[],I=[];for(let M=0;M<p;M++){let C=M*m-s;for(let R=0;R<c;R++){let G=R*h-a;u.push(G,-C,0),x.push(0,0,1),I.push(R/o),I.push(1-M/r)}}for(let M=0;M<r;M++)for(let C=0;C<o;C++){let R=C+c*M,G=C+c*(M+1),v=C+1+c*(M+1),D=C+1+c*M;g.push(R,G,D),g.push(G,v,D)}this.setIndex(g),this.setAttribute("position",new ri(u,3)),this.setAttribute("normal",new ri(x,3)),this.setAttribute("uv",new ri(I,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.width,t.height,t.widthSegments,t.heightSegments)}},UM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RM=`#ifdef USE_ALPHAHASH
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
#endif`,QM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KM=`#ifdef USE_AOMAP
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
#endif`,CM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,DM=`#ifdef USE_BATCHING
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
#endif`,NM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wM=`#ifdef USE_IRIDESCENCE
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
#endif`,OM=`#ifdef USE_BUMPMAP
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
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,LM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,HM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qM=`#define PI 3.141592653589793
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
} // validated`,PM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vM=`vec3 transformedNormal = objectNormal;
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
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,nu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,au=`#ifdef USE_ENVMAP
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
#endif`,su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mu=`#ifdef USE_GRADIENTMAP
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
}`,gu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uu=`uniform bool receiveShadow;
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
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xu=`PhysicalMaterial material;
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
#endif`,yu=`struct PhysicalMaterial {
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
}`,Gu=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Du=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nu=`#if defined( USE_POINTS_UV )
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
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hu=`#ifdef USE_NORMALMAP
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
#endif`,qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tk=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ek=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ik=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ak=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nk=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ak=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sk=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ok=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rk=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ck=`float getShadowMask() {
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
}`,lk=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pk=`#ifdef USE_SKINNING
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
#endif`,mk=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gk=`#ifdef USE_SKINNING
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
#endif`,hk=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mk=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uk=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kk=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ik=`#ifdef USE_TRANSMISSION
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
#endif`,Sk=`#ifdef USE_TRANSMISSION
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
#endif`,dk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yk=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gk=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uk=`uniform sampler2D t2D;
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
}`,Rk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qk=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ek=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fk=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yk=`#include <common>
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
}`,Kk=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ck=`#define DISTANCE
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
}`,Dk=`#define DISTANCE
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
}`,Nk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wk=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tk=`uniform float scale;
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
}`,jk=`uniform vec3 diffuse;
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
}`,wk=`#include <common>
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
}`,Ok=`uniform vec3 diffuse;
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
}`,Zk=`#define LAMBERT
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
}`,Jk=`#define LAMBERT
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
}`,bk=`#define MATCAP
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
}`,zk=`#define MATCAP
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
}`,Vk=`#define NORMAL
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
}`,Lk=`#define NORMAL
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
}`,fk=`#define PHONG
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
}`,Hk=`#define PHONG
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
}`,qk=`#define STANDARD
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
}`,Pk=`#define STANDARD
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
}`,vk=`#define TOON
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
}`,Xk=`#define TOON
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
}`,_k=`uniform float size;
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
}`,$k=`uniform vec3 diffuse;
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
}`,tI=`#include <common>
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
}`,eI=`uniform vec3 color;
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
}`,iI=`uniform float rotation;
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
}`,AI=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:UM,alphahash_pars_fragment:RM,alphamap_fragment:QM,alphamap_pars_fragment:EM,alphatest_fragment:FM,alphatest_pars_fragment:YM,aomap_fragment:KM,aomap_pars_fragment:CM,batching_pars_vertex:DM,batching_vertex:NM,begin_vertex:WM,beginnormal_vertex:TM,bsdfs:jM,iridescence_fragment:wM,bumpmap_pars_fragment:OM,clipping_planes_fragment:ZM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:bM,clipping_planes_vertex:zM,color_fragment:VM,color_pars_fragment:LM,color_pars_vertex:fM,color_vertex:HM,common:qM,cube_uv_reflection_fragment:PM,defaultnormal_vertex:vM,displacementmap_pars_vertex:XM,displacementmap_vertex:_M,emissivemap_fragment:$M,emissivemap_pars_fragment:tu,colorspace_fragment:eu,colorspace_pars_fragment:iu,envmap_fragment:Au,envmap_common_pars_fragment:nu,envmap_pars_fragment:au,envmap_pars_vertex:su,envmap_physical_pars_fragment:ku,envmap_vertex:ou,fog_vertex:ru,fog_pars_vertex:cu,fog_fragment:lu,fog_pars_fragment:pu,gradientmap_pars_fragment:mu,lightmap_pars_fragment:gu,lights_lambert_fragment:hu,lights_lambert_pars_fragment:Mu,lights_pars_begin:uu,lights_toon_fragment:Iu,lights_toon_pars_fragment:Su,lights_phong_fragment:du,lights_phong_pars_fragment:Bu,lights_physical_fragment:xu,lights_physical_pars_fragment:yu,lights_fragment_begin:Gu,lights_fragment_maps:Uu,lights_fragment_end:Ru,logdepthbuf_fragment:Qu,logdepthbuf_pars_fragment:Eu,logdepthbuf_pars_vertex:Fu,logdepthbuf_vertex:Yu,map_fragment:Ku,map_pars_fragment:Cu,map_particle_fragment:Du,map_particle_pars_fragment:Nu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:Tu,morphinstance_vertex:ju,morphcolor_vertex:wu,morphnormal_vertex:Ou,morphtarget_pars_vertex:Zu,morphtarget_vertex:Ju,normal_fragment_begin:bu,normal_fragment_maps:zu,normal_pars_fragment:Vu,normal_pars_vertex:Lu,normal_vertex:fu,normalmap_pars_fragment:Hu,clearcoat_normal_fragment_begin:qu,clearcoat_normal_fragment_maps:Pu,clearcoat_pars_fragment:vu,iridescence_pars_fragment:Xu,opaque_fragment:_u,packing:$u,premultiplied_alpha_fragment:tk,project_vertex:ek,dithering_fragment:ik,dithering_pars_fragment:Ak,roughnessmap_fragment:nk,roughnessmap_pars_fragment:ak,shadowmap_pars_fragment:sk,shadowmap_pars_vertex:ok,shadowmap_vertex:rk,shadowmask_pars_fragment:ck,skinbase_vertex:lk,skinning_pars_vertex:pk,skinning_vertex:mk,skinnormal_vertex:gk,specularmap_fragment:hk,specularmap_pars_fragment:Mk,tonemapping_fragment:uk,tonemapping_pars_fragment:kk,transmission_fragment:Ik,transmission_pars_fragment:Sk,uv_pars_fragment:dk,uv_pars_vertex:Bk,uv_vertex:xk,worldpos_vertex:yk,background_vert:Gk,background_frag:Uk,backgroundCube_vert:Rk,backgroundCube_frag:Qk,cube_vert:Ek,cube_frag:Fk,depth_vert:Yk,depth_frag:Kk,distanceRGBA_vert:Ck,distanceRGBA_frag:Dk,equirect_vert:Nk,equirect_frag:Wk,linedashed_vert:Tk,linedashed_frag:jk,meshbasic_vert:wk,meshbasic_frag:Ok,meshlambert_vert:Zk,meshlambert_frag:Jk,meshmatcap_vert:bk,meshmatcap_frag:zk,meshnormal_vert:Vk,meshnormal_frag:Lk,meshphong_vert:fk,meshphong_frag:Hk,meshphysical_vert:qk,meshphysical_frag:Pk,meshtoon_vert:vk,meshtoon_frag:Xk,points_vert:_k,points_frag:$k,shadow_vert:tI,shadow_frag:eI,sprite_vert:iI,sprite_frag:AI},Lt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},tn={basic:{uniforms:oA([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:oA([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new De(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:oA([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:oA([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:oA([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new De(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:oA([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:oA([Lt.points,Lt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:oA([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:oA([Lt.common,Lt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:oA([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:oA([Lt.sprite,Lt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:oA([Lt.common,Lt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:oA([Lt.lights,Lt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};tn.physical={uniforms:oA([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Ho={r:0,b:0,g:0},ra=new qA,nI=new oi;function aI(A,t,e,i,n,a,s){let o=new De(0),r=a===!0?0:1,c,p,h=null,m=0,g=null;function u(C){let R=C.isScene===!0?C.background:null;return R&&R.isTexture&&(R=(C.backgroundBlurriness>0?e:t).get(R)),R}function x(C){let R=!1,G=u(C);G===null?M(o,r):G&&G.isColor&&(M(G,1),R=!0);let v=A.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(A.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil))}function I(C,R){let G=u(R);G&&(G.isCubeTexture||G.mapping===Zr)?(p===void 0&&(p=new Be(new vi(1,1,1),new TA({name:"BackgroundCubeMaterial",uniforms:ms(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:MA,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(v,D,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(p)),ra.copy(R.backgroundRotation),ra.x*=-1,ra.y*=-1,ra.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(ra.y*=-1,ra.z*=-1),p.material.uniforms.envMap.value=G,p.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(nI.makeRotationFromEuler(ra)),p.material.toneMapped=gi.getTransfer(G.colorSpace)!==Si,(h!==G||m!==G.version||g!==A.toneMapping)&&(p.material.needsUpdate=!0,h=G,m=G.version,g=A.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)):G&&G.isTexture&&(c===void 0&&(c=new Be(new Yi(2,2),new TA({name:"BackgroundMaterial",uniforms:ms(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:WA,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=G,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=gi.getTransfer(G.colorSpace)!==Si,G.matrixAutoUpdate===!0&&G.updateMatrix(),c.material.uniforms.uvTransform.value.copy(G.matrix),(h!==G||m!==G.version||g!==A.toneMapping)&&(c.material.needsUpdate=!0,h=G,m=G.version,g=A.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function M(C,R){C.getRGB(Ho,xg(A)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,R,s)}return{getClearColor:function(){return o},setClearColor:function(C,R=1){o.set(C),r=R,M(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(C){r=C,M(o,r)},render:x,addToRenderList:I}}function sI(A,t){let e=A.getParameter(A.MAX_VERTEX_ATTRIBS),i={},n=m(null),a=n,s=!1;function o(U,T,$,ct,at){let Gt=!1,et=h(ct,$,T);a!==et&&(a=et,c(a.object)),Gt=g(U,ct,$,at),Gt&&u(U,ct,$,at),at!==null&&t.update(at,A.ELEMENT_ARRAY_BUFFER),(Gt||s)&&(s=!1,G(U,T,$,ct),at!==null&&A.bindBuffer(A.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function r(){return A.createVertexArray()}function c(U){return A.bindVertexArray(U)}function p(U){return A.deleteVertexArray(U)}function h(U,T,$){let ct=$.wireframe===!0,at=i[U.id];at===void 0&&(at={},i[U.id]=at);let Gt=at[T.id];Gt===void 0&&(Gt={},at[T.id]=Gt);let et=Gt[ct];return et===void 0&&(et=m(r()),Gt[ct]=et),et}function m(U){let T=[],$=[],ct=[];for(let at=0;at<e;at++)T[at]=0,$[at]=0,ct[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:$,attributeDivisors:ct,object:U,attributes:{},index:null}}function g(U,T,$,ct){let at=a.attributes,Gt=T.attributes,et=0,Yt=$.getAttributes();for(let nt in Yt)if(Yt[nt].location>=0){let It=at[nt],K=Gt[nt];if(K===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),It===void 0||It.attribute!==K||K&&It.data!==K.data)return!0;et++}return a.attributesNum!==et||a.index!==ct}function u(U,T,$,ct){let at={},Gt=T.attributes,et=0,Yt=$.getAttributes();for(let nt in Yt)if(Yt[nt].location>=0){let It=Gt[nt];It===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(It=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(It=U.instanceColor));let K={};K.attribute=It,It&&It.data&&(K.data=It.data),at[nt]=K,et++}a.attributes=at,a.attributesNum=et,a.index=ct}function x(){let U=a.newAttributes;for(let T=0,$=U.length;T<$;T++)U[T]=0}function I(U){M(U,0)}function M(U,T){let $=a.newAttributes,ct=a.enabledAttributes,at=a.attributeDivisors;$[U]=1,ct[U]===0&&(A.enableVertexAttribArray(U),ct[U]=1),at[U]!==T&&(A.vertexAttribDivisor(U,T),at[U]=T)}function C(){let U=a.newAttributes,T=a.enabledAttributes;for(let $=0,ct=T.length;$<ct;$++)T[$]!==U[$]&&(A.disableVertexAttribArray($),T[$]=0)}function R(U,T,$,ct,at,Gt,et){et===!0?A.vertexAttribIPointer(U,T,$,at,Gt):A.vertexAttribPointer(U,T,$,ct,at,Gt)}function G(U,T,$,ct){x();let at=ct.attributes,Gt=$.getAttributes(),et=T.defaultAttributeValues;for(let Yt in Gt){let nt=Gt[Yt];if(nt.location>=0){let wt=at[Yt];if(wt===void 0&&(Yt==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),Yt==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),wt!==void 0){let It=wt.normalized,K=wt.itemSize,Pe=t.get(wt);if(Pe===void 0)continue;let hi=Pe.buffer,Ut=Pe.type,Tt=Pe.bytesPerElement,te=Ut===A.INT||Ut===A.UNSIGNED_INT||wt.gpuType===up;if(wt.isInterleavedBufferAttribute){let Pt=wt.data,Se=Pt.stride,ce=wt.offset;if(Pt.isInstancedInterleavedBuffer){for(let it=0;it<nt.locationSize;it++)M(nt.location+it,Pt.meshPerAttribute);U.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let it=0;it<nt.locationSize;it++)I(nt.location+it);A.bindBuffer(A.ARRAY_BUFFER,hi);for(let it=0;it<nt.locationSize;it++)R(nt.location+it,K/nt.locationSize,Ut,It,Se*Tt,(ce+K/nt.locationSize*it)*Tt,te)}else{if(wt.isInstancedBufferAttribute){for(let Pt=0;Pt<nt.locationSize;Pt++)M(nt.location+Pt,wt.meshPerAttribute);U.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Pt=0;Pt<nt.locationSize;Pt++)I(nt.location+Pt);A.bindBuffer(A.ARRAY_BUFFER,hi);for(let Pt=0;Pt<nt.locationSize;Pt++)R(nt.location+Pt,K/nt.locationSize,Ut,It,K*Tt,K/nt.locationSize*Pt*Tt,te)}}else if(et!==void 0){let It=et[Yt];if(It!==void 0)switch(It.length){case 2:A.vertexAttrib2fv(nt.location,It);break;case 3:A.vertexAttrib3fv(nt.location,It);break;case 4:A.vertexAttrib4fv(nt.location,It);break;default:A.vertexAttrib1fv(nt.location,It)}}}}C()}function v(){Z();for(let U in i){let T=i[U];for(let $ in T){let ct=T[$];for(let at in ct)p(ct[at].object),delete ct[at];delete T[$]}delete i[U]}}function D(U){if(i[U.id]===void 0)return;let T=i[U.id];for(let $ in T){let ct=T[$];for(let at in ct)p(ct[at].object),delete ct[at];delete T[$]}delete i[U.id]}function z(U){for(let T in i){let $=i[T];if($[U.id]===void 0)continue;let ct=$[U.id];for(let at in ct)p(ct[at].object),delete ct[at];delete $[U.id]}}function Z(){E(),s=!0,a!==n&&(a=n,c(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:Z,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:D,releaseStatesOfProgram:z,initAttributes:x,enableAttribute:I,disableUnusedAttributes:C}}function oI(A,t,e){let i;function n(c){i=c}function a(c,p){A.drawArrays(i,c,p),e.update(p,i,1)}function s(c,p,h){h!==0&&(A.drawArraysInstanced(i,c,p,h),e.update(p,i,h))}function o(c,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,h);let g=0;for(let u=0;u<h;u++)g+=p[u];e.update(g,i,1)}function r(c,p,h,m){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<c.length;u++)s(c[u],p[u],m[u]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,p,0,m,0,h);let u=0;for(let x=0;x<h;x++)u+=p[x]*m[x];e.update(u,i,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=r}function rI(A,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let z=t.get("EXT_texture_filter_anisotropic");n=A.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(z){return!(z!==hA&&i.convert(z)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let Z=z===Ga&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Un&&i.convert(z)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==nn&&!Z)}function r(z){if(z==="highp"){if(A.getShaderPrecisionFormat(A.VERTEX_SHADER,A.HIGH_FLOAT).precision>0&&A.getShaderPrecisionFormat(A.FRAGMENT_SHADER,A.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&A.getShaderPrecisionFormat(A.VERTEX_SHADER,A.MEDIUM_FLOAT).precision>0&&A.getShaderPrecisionFormat(A.FRAGMENT_SHADER,A.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=r(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let h=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=A.getParameter(A.MAX_TEXTURE_IMAGE_UNITS),u=A.getParameter(A.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=A.getParameter(A.MAX_TEXTURE_SIZE),I=A.getParameter(A.MAX_CUBE_MAP_TEXTURE_SIZE),M=A.getParameter(A.MAX_VERTEX_ATTRIBS),C=A.getParameter(A.MAX_VERTEX_UNIFORM_VECTORS),R=A.getParameter(A.MAX_VARYING_VECTORS),G=A.getParameter(A.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,D=A.getParameter(A.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:r,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:g,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:I,maxAttributes:M,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:G,vertexTextures:v,maxSamples:D}}function cI(A){let t=this,e=null,i=0,n=!1,a=!1,s=new rA,o=new Xe,r={value:null,needsUpdate:!1};this.uniform=r,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let g=h.length!==0||m||i!==0||n;return n=m,i=h.length,g},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,m){e=p(h,m,0)},this.setState=function(h,m,g){let u=h.clippingPlanes,x=h.clipIntersection,I=h.clipShadows,M=A.get(h);if(!n||u===null||u.length===0||a&&!I)a?p(null):c();else{let C=a?0:i,R=C*4,G=M.clippingState||null;r.value=G,G=p(u,m,R,g);for(let v=0;v!==R;++v)G[v]=e[v];M.clippingState=G,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function c(){r.value!==e&&(r.value=e,r.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(h,m,g,u){let x=h!==null?h.length:0,I=null;if(x!==0){if(I=r.value,u!==!0||I===null){let M=g+x*4,C=m.matrixWorldInverse;o.getNormalMatrix(C),(I===null||I.length<M)&&(I=new Float32Array(M));for(let R=0,G=g;R!==x;++R,G+=4)s.copy(h[R]).applyMatrix4(C,o),s.normal.toArray(I,G),I[G+3]=s.constant}r.value=I,r.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,I}}function lI(A){let t=new WeakMap;function e(s,o){return o===rs?s.mapping=ss:o===$c&&(s.mapping=os),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===rs||o===$c)if(t.has(s)){let r=t.get(s).texture;return e(r,s.mapping)}else{let r=s.image;if(r&&r.height>0){let c=new Dl(r.height);return c.fromEquirectangularTexture(A,s),t.set(s,c),s.addEventListener("dispose",n),e(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let r=t.get(o);r!==void 0&&(t.delete(o),r.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Ir=class extends kr{constructor(t=-1,e=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-t,s=i+t,o=n+e,r=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=p*this.view.offsetY,r=o-p*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,r,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$a=4,ym=[.125,.215,.35,.446,.526,.582],ma=20,Cc=new Ir,Gm=new De,Dc=null,Nc=0,Wc=0,Tc=!1,la=(1+Math.sqrt(5))/2,Ha=1/la,Um=[new w(-la,Ha,0),new w(la,Ha,0),new w(-Ha,0,la),new w(Ha,0,la),new w(0,la,-Ha),new w(0,la,Ha),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dc,Nc,Wc),this._renderer.xr.enabled=Tc,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yA,minFilter:yA,generateMipmaps:!1,type:Ga,format:hA,colorSpace:us,depthBuffer:!1},n=Rm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rm(t,e,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pI(a)),this._blurMaterial=mI(a,t,e)}return n}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,i,n){let o=new Ji(90,1,e,i),r=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,m=p.toneMapping;p.getClearColor(Gm),p.toneMapping=Vn,p.autoClear=!1;let g=new ka({name:"PMREM.Background",side:MA,depthWrite:!1,depthTest:!1}),u=new Be(new vi,g),x=!1,I=t.background;I?I.isColor&&(g.color.copy(I),t.background=null,x=!0):(g.color.copy(Gm),x=!0);for(let M=0;M<6;M++){let C=M%3;C===0?(o.up.set(0,r[M],0),o.lookAt(c[M],0,0)):C===1?(o.up.set(0,0,r[M]),o.lookAt(0,c[M],0)):(o.up.set(0,r[M],0),o.lookAt(0,0,c[M]));let R=this._cubeSize;qo(n,C*R,M>2?R:0,R,R),p.setRenderTarget(n),x&&p.render(u,o),p.render(t,o)}u.geometry.dispose(),u.material.dispose(),p.toneMapping=m,p.autoClear=h,t.background=I}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ss||t.mapping===os;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qm());let a=n?this._cubemapMaterial:this._equirectMaterial,s=new Be(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let r=this._cubeSize;qo(e,0,0,3*r,2*r),i.setRenderTarget(e),i.render(s,Cc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let a=1;a<n;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Um[(n-a-1)%Um.length];this._blur(t,a-1,a,s,o)}e.autoClear=i}_blur(t,e,i,n,a){let s=this._pingPongRenderTarget;this._halfBlur(t,s,e,i,n,"latitudinal",a),this._halfBlur(s,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,s,o){let r=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,h=new Be(this._lodPlanes[n],c),m=c.uniforms,g=this._sizeLods[i]-1,u=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*ma-1),x=a/u,I=isFinite(a)?1+Math.floor(p*x):ma;I>ma&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${I} samples when the maximum is set to ${ma}`);let M=[],C=0;for(let z=0;z<ma;++z){let Z=z/x,E=Math.exp(-Z*Z/2);M.push(E),z===0?C+=E:z<I&&(C+=2*E)}for(let z=0;z<M.length;z++)M[z]=M[z]/C;m.envMap.value=t.texture,m.samples.value=I,m.weights.value=M,m.latitudinal.value=s==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:R}=this;m.dTheta.value=u,m.mipInt.value=R-i;let G=this._sizeLods[n],v=3*G*(n>R-$a?n-R+$a:0),D=4*(this._cubeSize-G);qo(e,v,D,3*G,2*G),r.setRenderTarget(e),r.render(h,Cc)}};function pI(A){let t=[],e=[],i=[],n=A,a=A-$a+1+ym.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);e.push(o);let r=1/o;s>A-$a?r=ym[s-A+$a-1]:s===0&&(r=0),i.push(r);let c=1/(o-2),p=-c,h=1+c,m=[p,p,h,p,h,h,p,p,h,h,p,h],g=6,u=6,x=3,I=2,M=1,C=new Float32Array(x*u*g),R=new Float32Array(I*u*g),G=new Float32Array(M*u*g);for(let D=0;D<g;D++){let z=D%3*2/3-1,Z=D>2?0:-1,E=[z,Z,0,z+2/3,Z,0,z+2/3,Z+1,0,z,Z,0,z+2/3,Z+1,0,z,Z+1,0];C.set(E,x*u*D),R.set(m,I*u*D);let U=[D,D,D,D,D,D];G.set(U,M*u*D)}let v=new Fi;v.setAttribute("position",new Ci(C,x)),v.setAttribute("uv",new Ci(R,I)),v.setAttribute("faceIndex",new Ci(G,M)),t.push(v),n>$a&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rm(A,t,e){let i=new RA(A,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(A,t,e,i,n){A.viewport.set(t,e,i,n),A.scissor.set(t,e,i,n)}function mI(A,t,e){let i=new Float32Array(ma),n=new w(0,1,0);return new TA({name:"SphericalGaussianBlur",defines:{n:ma,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${A}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Up(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Qm(){return new TA({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Up(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Em(){return new TA({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Up(){return`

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
	`}function gI(A){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let r=o.mapping,c=r===rs||r===$c,p=r===ss||r===os;if(c||p){let h=t.get(o),m=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new Sr(A)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let g=o.image;return c&&g&&g.height>0||p&&g&&n(g)?(e===null&&(e=new Sr(A)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function n(o){let r=0,c=6;for(let p=0;p<c;p++)o[p]!==void 0&&r++;return r===c}function a(o){let r=o.target;r.removeEventListener("dispose",a);let c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:s}}function hI(A){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=A.getExtension("WEBGL_depth_texture")||A.getExtension("MOZ_WEBGL_depth_texture")||A.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=A.getExtension("EXT_texture_filter_anisotropic")||A.getExtension("MOZ_EXT_texture_filter_anisotropic")||A.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=A.getExtension("WEBGL_compressed_texture_s3tc")||A.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||A.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=A.getExtension("WEBGL_compressed_texture_pvrtc")||A.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=A.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&zs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function MI(A,t,e,i){let n={},a=new WeakMap;function s(h){let m=h.target;m.index!==null&&t.remove(m.index);for(let u in m.attributes)t.remove(m.attributes[u]);for(let u in m.morphAttributes){let x=m.morphAttributes[u];for(let I=0,M=x.length;I<M;I++)t.remove(x[I])}m.removeEventListener("dispose",s),delete n[m.id];let g=a.get(m);g&&(t.remove(g),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(h,m){return n[m.id]===!0||(m.addEventListener("dispose",s),n[m.id]=!0,e.memory.geometries++),m}function r(h){let m=h.attributes;for(let u in m)t.update(m[u],A.ARRAY_BUFFER);let g=h.morphAttributes;for(let u in g){let x=g[u];for(let I=0,M=x.length;I<M;I++)t.update(x[I],A.ARRAY_BUFFER)}}function c(h){let m=[],g=h.index,u=h.attributes.position,x=0;if(g!==null){let C=g.array;x=g.version;for(let R=0,G=C.length;R<G;R+=3){let v=C[R+0],D=C[R+1],z=C[R+2];m.push(v,D,D,z,z,v)}}else if(u!==void 0){let C=u.array;x=u.version;for(let R=0,G=C.length/3-1;R<G;R+=3){let v=R+0,D=R+1,z=R+2;m.push(v,D,D,z,z,v)}}else return;let I=new(dg(m)?ur:Mr)(m,1);I.version=x;let M=a.get(h);M&&t.remove(M),a.set(h,I)}function p(h){let m=a.get(h);if(m){let g=h.index;g!==null&&m.version<g.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:r,getWireframeAttribute:p}}function uI(A,t,e){let i;function n(m){i=m}let a,s;function o(m){a=m.type,s=m.bytesPerElement}function r(m,g){A.drawElements(i,g,a,m*s),e.update(g,i,1)}function c(m,g,u){u!==0&&(A.drawElementsInstanced(i,g,a,m*s,u),e.update(g,i,u))}function p(m,g,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,m,0,u);let I=0;for(let M=0;M<u;M++)I+=g[M];e.update(I,i,1)}function h(m,g,u,x){if(u===0)return;let I=t.get("WEBGL_multi_draw");if(I===null)for(let M=0;M<m.length;M++)c(m[M]/s,g[M],x[M]);else{I.multiDrawElementsInstancedWEBGL(i,g,0,a,m,0,x,0,u);let M=0;for(let C=0;C<u;C++)M+=g[C]*x[C];e.update(M,i,1)}}this.setMode=n,this.setIndex=o,this.render=r,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=h}function kI(A){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(e.calls++,s){case A.TRIANGLES:e.triangles+=o*(a/3);break;case A.LINES:e.lines+=o*(a/2);break;case A.LINE_STRIP:e.lines+=o*(a-1);break;case A.LINE_LOOP:e.lines+=o*a;break;case A.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function II(A,t,e){let i=new WeakMap,n=new mi;function a(s,o,r){let c=s.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=p!==void 0?p.length:0,m=i.get(o);if(m===void 0||m.count!==h){let E=function(){z.dispose(),i.delete(o),o.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let g=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,I=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],R=0;g===!0&&(R=1),u===!0&&(R=2),x===!0&&(R=3);let G=o.attributes.position.count*R,v=1;G>t.maxTextureSize&&(v=Math.ceil(G/t.maxTextureSize),G=t.maxTextureSize);let D=new Float32Array(G*v*4*h),z=new hr(D,G,v,h);z.type=nn,z.needsUpdate=!0;let Z=R*4;for(let U=0;U<h;U++){let T=I[U],$=M[U],ct=C[U],at=G*v*4*U;for(let Gt=0;Gt<T.count;Gt++){let et=Gt*Z;g===!0&&(n.fromBufferAttribute(T,Gt),D[at+et+0]=n.x,D[at+et+1]=n.y,D[at+et+2]=n.z,D[at+et+3]=0),u===!0&&(n.fromBufferAttribute($,Gt),D[at+et+4]=n.x,D[at+et+5]=n.y,D[at+et+6]=n.z,D[at+et+7]=0),x===!0&&(n.fromBufferAttribute(ct,Gt),D[at+et+8]=n.x,D[at+et+9]=n.y,D[at+et+10]=n.z,D[at+et+11]=ct.itemSize===4?n.w:1)}}m={count:h,texture:z,size:new Dt(G,v)},i.set(o,m),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)r.getUniforms().setValue(A,"morphTexture",s.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let u=o.morphTargetsRelative?1:1-g;r.getUniforms().setValue(A,"morphTargetBaseInfluence",u),r.getUniforms().setValue(A,"morphTargetInfluences",c)}r.getUniforms().setValue(A,"morphTargetsTexture",m.texture,e),r.getUniforms().setValue(A,"morphTargetsTextureSize",m.size)}return{update:a}}function SI(A,t,e,i){let n=new WeakMap;function a(r){let c=i.render.frame,p=r.geometry,h=t.get(r,p);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),r.isInstancedMesh&&(r.hasEventListener("dispose",o)===!1&&r.addEventListener("dispose",o),n.get(r)!==c&&(e.update(r.instanceMatrix,A.ARRAY_BUFFER),r.instanceColor!==null&&e.update(r.instanceColor,A.ARRAY_BUFFER),n.set(r,c))),r.isSkinnedMesh){let m=r.skeleton;n.get(m)!==c&&(m.update(),n.set(m,c))}return h}function s(){n=new WeakMap}function o(r){let c=r.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:s}}var dr=class extends nA{constructor(t,e,i,n,a,s,o,r,c,p=is){if(p!==is&&p!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===is&&(i=Ma),i===void 0&&p===ls&&(i=cs),super(null,n,a,s,o,r,p,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:UA,this.minFilter=r!==void 0?r:UA,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gg=new nA,Fm=new dr(1,1),Ug=new hr,Rg=new $s,Qg=new gs,Ym=[],Km=[],Cm=new Float32Array(16),Dm=new Float32Array(9),Nm=new Float32Array(4);function ks(A,t,e){let i=A[0];if(i<=0||i>0)return A;let n=t*e,a=Ym[n];if(a===void 0&&(a=new Float32Array(n),Ym[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=e,A[s].toArray(a,o)}return a}function zi(A,t){if(A.length!==t.length)return!1;for(let e=0,i=A.length;e<i;e++)if(A[e]!==t[e])return!1;return!0}function Vi(A,t){for(let e=0,i=t.length;e<i;e++)A[e]=t[e]}function zr(A,t){let e=Km[t];e===void 0&&(e=new Int32Array(t),Km[t]=e);for(let i=0;i!==t;++i)e[i]=A.allocateTextureUnit();return e}function dI(A,t){let e=this.cache;e[0]!==t&&(A.uniform1f(this.addr,t),e[0]=t)}function BI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(A.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zi(e,t))return;A.uniform2fv(this.addr,t),Vi(e,t)}}function xI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(A.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(A.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zi(e,t))return;A.uniform3fv(this.addr,t),Vi(e,t)}}function yI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(A.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zi(e,t))return;A.uniform4fv(this.addr,t),Vi(e,t)}}function GI(A,t){let e=this.cache,i=t.elements;if(i===void 0){if(zi(e,t))return;A.uniformMatrix2fv(this.addr,!1,t),Vi(e,t)}else{if(zi(e,i))return;Nm.set(i),A.uniformMatrix2fv(this.addr,!1,Nm),Vi(e,i)}}function UI(A,t){let e=this.cache,i=t.elements;if(i===void 0){if(zi(e,t))return;A.uniformMatrix3fv(this.addr,!1,t),Vi(e,t)}else{if(zi(e,i))return;Dm.set(i),A.uniformMatrix3fv(this.addr,!1,Dm),Vi(e,i)}}function RI(A,t){let e=this.cache,i=t.elements;if(i===void 0){if(zi(e,t))return;A.uniformMatrix4fv(this.addr,!1,t),Vi(e,t)}else{if(zi(e,i))return;Cm.set(i),A.uniformMatrix4fv(this.addr,!1,Cm),Vi(e,i)}}function QI(A,t){let e=this.cache;e[0]!==t&&(A.uniform1i(this.addr,t),e[0]=t)}function EI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(A.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zi(e,t))return;A.uniform2iv(this.addr,t),Vi(e,t)}}function FI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(A.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zi(e,t))return;A.uniform3iv(this.addr,t),Vi(e,t)}}function YI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(A.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zi(e,t))return;A.uniform4iv(this.addr,t),Vi(e,t)}}function KI(A,t){let e=this.cache;e[0]!==t&&(A.uniform1ui(this.addr,t),e[0]=t)}function CI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(A.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zi(e,t))return;A.uniform2uiv(this.addr,t),Vi(e,t)}}function DI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(A.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zi(e,t))return;A.uniform3uiv(this.addr,t),Vi(e,t)}}function NI(A,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(A.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zi(e,t))return;A.uniform4uiv(this.addr,t),Vi(e,t)}}function WI(A,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(A.uniform1i(this.addr,n),i[0]=n);let a;this.type===A.SAMPLER_2D_SHADOW?(Fm.compareFunction=Sg,a=Fm):a=Gg,e.setTexture2D(t||a,n)}function TI(A,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(A.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rg,n)}function jI(A,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(A.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Qg,n)}function wI(A,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(A.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ug,n)}function OI(A){switch(A){case 5126:return dI;case 35664:return BI;case 35665:return xI;case 35666:return yI;case 35674:return GI;case 35675:return UI;case 35676:return RI;case 5124:case 35670:return QI;case 35667:case 35671:return EI;case 35668:case 35672:return FI;case 35669:case 35673:return YI;case 5125:return KI;case 36294:return CI;case 36295:return DI;case 36296:return NI;case 35678:case 36198:case 36298:case 36306:case 35682:return WI;case 35679:case 36299:case 36307:return TI;case 35680:case 36300:case 36308:case 36293:return jI;case 36289:case 36303:case 36311:case 36292:return wI}}function ZI(A,t){A.uniform1fv(this.addr,t)}function JI(A,t){let e=ks(t,this.size,2);A.uniform2fv(this.addr,e)}function bI(A,t){let e=ks(t,this.size,3);A.uniform3fv(this.addr,e)}function zI(A,t){let e=ks(t,this.size,4);A.uniform4fv(this.addr,e)}function VI(A,t){let e=ks(t,this.size,4);A.uniformMatrix2fv(this.addr,!1,e)}function LI(A,t){let e=ks(t,this.size,9);A.uniformMatrix3fv(this.addr,!1,e)}function fI(A,t){let e=ks(t,this.size,16);A.uniformMatrix4fv(this.addr,!1,e)}function HI(A,t){A.uniform1iv(this.addr,t)}function qI(A,t){A.uniform2iv(this.addr,t)}function PI(A,t){A.uniform3iv(this.addr,t)}function vI(A,t){A.uniform4iv(this.addr,t)}function XI(A,t){A.uniform1uiv(this.addr,t)}function _I(A,t){A.uniform2uiv(this.addr,t)}function $I(A,t){A.uniform3uiv(this.addr,t)}function t0(A,t){A.uniform4uiv(this.addr,t)}function e0(A,t,e){let i=this.cache,n=t.length,a=zr(e,n);zi(i,a)||(A.uniform1iv(this.addr,a),Vi(i,a));for(let s=0;s!==n;++s)e.setTexture2D(t[s]||Gg,a[s])}function i0(A,t,e){let i=this.cache,n=t.length,a=zr(e,n);zi(i,a)||(A.uniform1iv(this.addr,a),Vi(i,a));for(let s=0;s!==n;++s)e.setTexture3D(t[s]||Rg,a[s])}function A0(A,t,e){let i=this.cache,n=t.length,a=zr(e,n);zi(i,a)||(A.uniform1iv(this.addr,a),Vi(i,a));for(let s=0;s!==n;++s)e.setTextureCube(t[s]||Qg,a[s])}function n0(A,t,e){let i=this.cache,n=t.length,a=zr(e,n);zi(i,a)||(A.uniform1iv(this.addr,a),Vi(i,a));for(let s=0;s!==n;++s)e.setTexture2DArray(t[s]||Ug,a[s])}function a0(A){switch(A){case 5126:return ZI;case 35664:return JI;case 35665:return bI;case 35666:return zI;case 35674:return VI;case 35675:return LI;case 35676:return fI;case 5124:case 35670:return HI;case 35667:case 35671:return qI;case 35668:case 35672:return PI;case 35669:case 35673:return vI;case 5125:return XI;case 36294:return _I;case 36295:return $I;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return n0}}var Nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=OI(e.type)}},Wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a0(e.type)}},Tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(t,e[o.id],i)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Wm(A,t){A.seq.push(t),A.map[t.id]=t}function s0(A,t,e){let i=A.name,n=i.length;for(jc.lastIndex=0;;){let a=jc.exec(i),s=jc.lastIndex,o=a[1],r=a[2]==="]",c=a[3];if(r&&(o=o|0),c===void 0||c==="["&&s+2===n){Wm(e,c===void 0?new Nl(o,A,t):new Wl(o,A,t));break}else{let h=e.map[o];h===void 0&&(h=new Tl(o),Wm(e,h)),e=h}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=t.getActiveUniform(e,n),s=t.getUniformLocation(e,a.name);s0(a,s,this)}}setValue(t,e,i,n){let a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,s=e.length;a!==s;++a){let o=e[a],r=i[o.id];r.needsUpdate!==!1&&o.setValue(t,r.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.id in e&&i.push(s)}return i}};function Tm(A,t,e){let i=A.createShader(t);return A.shaderSource(i,e),A.compileShader(i),i}var o0=37297,r0=0;function c0(A,t){let e=A.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return i.join(`
`)}var jm=new Xe;function l0(A){gi._getMatrix(jm,gi.workingColorSpace,A);let t=`mat3( ${jm.elements.map(e=>e.toFixed(4))} )`;switch(gi.getTransfer(A)){case Jr:return[t,"LinearTransferOETF"];case Si:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",A),[t,"LinearTransferOETF"]}}function wm(A,t,e){let i=A.getShaderParameter(t,A.COMPILE_STATUS),n=A.getShaderInfoLog(t).trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+c0(A.getShaderSource(t),s)}else return n}function p0(A,t){let e=l0(t);return[`vec4 ${A}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m0(A,t){let e;switch(t){case Gh:e="Linear";break;case Uh:e="Reinhard";break;case Rh:e="Cineon";break;case Mp:e="ACESFilmic";break;case Eh:e="AgX";break;case Fh:e="Neutral";break;case Qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+A+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new w;function g0(){gi.getLuminanceCoefficients(Po);let A=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${A}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(A){return[A.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",A.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function M0(A){let t=[];for(let e in A){let i=A[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u0(A,t){let e={},i=A.getProgramParameter(t,A.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=A.getActiveAttrib(t,n),s=a.name,o=1;a.type===A.FLOAT_MAT2&&(o=2),a.type===A.FLOAT_MAT3&&(o=3),a.type===A.FLOAT_MAT4&&(o=4),e[s]={type:a.type,location:A.getAttribLocation(t,s),locationSize:o}}return e}function Vs(A){return A!==""}function Om(A,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return A.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zm(A,t){return A.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(A){return A.replace(k0,S0)}var I0=new Map;function S0(A,t){let e=_e[t];if(e===void 0){let i=I0.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jl(e)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(A){return A.replace(d0,B0)}function B0(A,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function bm(A){let t=`precision ${A.precision} float;
	precision ${A.precision} int;
	precision ${A.precision} sampler2D;
	precision ${A.precision} samplerCube;
	precision ${A.precision} sampler3D;
	precision ${A.precision} sampler2DArray;
	precision ${A.precision} sampler2DShadow;
	precision ${A.precision} samplerCubeShadow;
	precision ${A.precision} sampler2DArrayShadow;
	precision ${A.precision} isampler2D;
	precision ${A.precision} isampler3D;
	precision ${A.precision} isamplerCube;
	precision ${A.precision} isampler2DArray;
	precision ${A.precision} usampler2D;
	precision ${A.precision} usampler3D;
	precision ${A.precision} usamplerCube;
	precision ${A.precision} usampler2DArray;
	`;return A.precision==="highp"?t+=`
#define HIGH_PRECISION`:A.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:A.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x0(A){let t="SHADOWMAP_TYPE_BASIC";return A.shadowMapType===rg?t="SHADOWMAP_TYPE_PCF":A.shadowMapType===gp?t="SHADOWMAP_TYPE_PCF_SOFT":A.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function y0(A){let t="ENVMAP_TYPE_CUBE";if(A.envMap)switch(A.envMapMode){case ss:case os:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G0(A){let t="ENVMAP_MODE_REFLECTION";if(A.envMap)switch(A.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function U0(A){let t="ENVMAP_BLENDING_NONE";if(A.envMap)switch(A.combine){case hp:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case yh:t="ENVMAP_BLENDING_ADD";break}return t}function R0(A){let t=A.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Q0(A,t,e,i){let n=A.getContext(),a=e.defines,s=e.vertexShader,o=e.fragmentShader,r=x0(e),c=y0(e),p=G0(e),h=U0(e),m=R0(e),g=h0(e),u=M0(a),x=n.createProgram(),I,M,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Vs).join(`
`),I.length>0&&(I+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Vs).join(`
`),M.length>0&&(M+=`
`)):(I=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+r:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),M=[bm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+r:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?_e.tonemapping_pars_fragment:"",e.toneMapping!==Vn?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),s=jl(s),s=Om(s,e),s=Zm(s,e),o=jl(o),o=Om(o,e),o=Zm(o,e),s=Jm(s),o=Jm(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,I=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,M=["#define varying in",e.glslVersion===em?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let R=C+I+s,G=C+M+o,v=Tm(n,n.VERTEX_SHADER,R),D=Tm(n,n.FRAGMENT_SHADER,G);n.attachShader(x,v),n.attachShader(x,D),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function z(T){if(A.debug.checkShaderErrors){let $=n.getProgramInfoLog(x).trim(),ct=n.getShaderInfoLog(v).trim(),at=n.getShaderInfoLog(D).trim(),Gt=!0,et=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Gt=!1,typeof A.debug.onShaderError=="function")A.debug.onShaderError(n,x,v,D);else{let Yt=wm(n,v,"vertex"),nt=wm(n,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+$+`
`+Yt+`
`+nt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(ct===""||at==="")&&(et=!1);et&&(T.diagnostics={runnable:Gt,programLog:$,vertexShader:{log:ct,prefix:I},fragmentShader:{log:at,prefix:M}})}n.deleteShader(v),n.deleteShader(D),Z=new ns(n,x),E=u0(n,x)}let Z;this.getUniforms=function(){return Z===void 0&&z(this),Z};let E;this.getAttributes=function(){return E===void 0&&z(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=n.getProgramParameter(x,o0)),U},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=D,this}var E0=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ol(t),e.set(t,i)),i}},Ol=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function F0(A,t,e,i,n,a,s){let o=new to,r=new wl,c=new Set,p=[],h=n.logarithmicDepthBuffer,m=n.vertexTextures,g=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function I(E,U,T,$,ct){let at=$.fog,Gt=ct.geometry,et=E.isMeshStandardMaterial?$.environment:null,Yt=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),nt=Yt&&Yt.mapping===Zr?Yt.image.height:null,wt=u[E.type];E.precision!==null&&(g=n.getMaxPrecision(E.precision),g!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));let It=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,K=It!==void 0?It.length:0,Pe=0;Gt.morphAttributes.position!==void 0&&(Pe=1),Gt.morphAttributes.normal!==void 0&&(Pe=2),Gt.morphAttributes.color!==void 0&&(Pe=3);let hi,Ut,Tt,te;if(wt){let ci=tn[wt];hi=ci.vertexShader,Ut=ci.fragmentShader}else hi=E.vertexShader,Ut=E.fragmentShader,r.update(E),Tt=r.getVertexShaderID(E),te=r.getFragmentShaderID(E);let Pt=A.getRenderTarget(),Se=A.state.buffers.depth.getReversed(),ce=ct.isInstancedMesh===!0,it=ct.isBatchedMesh===!0,Re=!!E.map,At=!!E.matcap,He=!!Yt,J=!!E.aoMap,Bi=!!E.lightMap,Me=!!E.bumpMap,ni=!!E.normalMap,le=!!E.displacementMap,xi=!!E.emissiveMap,Qe=!!E.metalnessMap,N=!!E.roughnessMap,y=E.anisotropy>0,st=E.clearcoat>0,Qt=E.dispersion>0,Rt=E.iridescence>0,St=E.sheen>0,Ae=E.transmission>0,bt=y&&!!E.anisotropyMap,vt=st&&!!E.clearcoatMap,ti=st&&!!E.clearcoatNormalMap,Kt=st&&!!E.clearcoatRoughnessMap,ne=Rt&&!!E.iridescenceMap,Ye=Rt&&!!E.iridescenceThicknessMap,je=St&&!!E.sheenColorMap,ae=St&&!!E.sheenRoughnessMap,ai=!!E.specularMap,ze=!!E.specularColorMap,ki=!!E.specularIntensityMap,H=Ae&&!!E.transmissionMap,ft=Ae&&!!E.thicknessMap,ut=!!E.gradientMap,yt=!!E.alphaMap,Nt=E.alphaTest>0,_t=!!E.alphaHash,Oe=!!E.extensions,Gi=Vn;E.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Gi=A.toneMapping);let Oi={shaderID:wt,shaderType:E.type,shaderName:E.name,vertexShader:hi,fragmentShader:Ut,defines:E.defines,customVertexShaderID:Tt,customFragmentShaderID:te,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:it,batchingColor:it&&ct._colorsTexture!==null,instancing:ce,instancingColor:ce&&ct.instanceColor!==null,instancingMorph:ce&&ct.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Pt===null?A.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:us,alphaToCoverage:!!E.alphaToCoverage,map:Re,matcap:At,envMap:He,envMapMode:He&&Yt.mapping,envMapCubeUVHeight:nt,aoMap:J,lightMap:Bi,bumpMap:Me,normalMap:ni,displacementMap:m&&le,emissiveMap:xi,normalMapObjectSpace:ni&&E.normalMapType===Dh,normalMapTangentSpace:ni&&E.normalMapType===yp,metalnessMap:Qe,roughnessMap:N,anisotropy:y,anisotropyMap:bt,clearcoat:st,clearcoatMap:vt,clearcoatNormalMap:ti,clearcoatRoughnessMap:Kt,dispersion:Qt,iridescence:Rt,iridescenceMap:ne,iridescenceThicknessMap:Ye,sheen:St,sheenColorMap:je,sheenRoughnessMap:ae,specularMap:ai,specularColorMap:ze,specularIntensityMap:ki,transmission:Ae,transmissionMap:H,thicknessMap:ft,gradientMap:ut,opaque:E.transparent===!1&&E.blending===es&&E.alphaToCoverage===!1,alphaMap:yt,alphaTest:Nt,alphaHash:_t,combine:E.combine,mapUv:Re&&x(E.map.channel),aoMapUv:J&&x(E.aoMap.channel),lightMapUv:Bi&&x(E.lightMap.channel),bumpMapUv:Me&&x(E.bumpMap.channel),normalMapUv:ni&&x(E.normalMap.channel),displacementMapUv:le&&x(E.displacementMap.channel),emissiveMapUv:xi&&x(E.emissiveMap.channel),metalnessMapUv:Qe&&x(E.metalnessMap.channel),roughnessMapUv:N&&x(E.roughnessMap.channel),anisotropyMapUv:bt&&x(E.anisotropyMap.channel),clearcoatMapUv:vt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ti&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:je&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ae&&x(E.sheenRoughnessMap.channel),specularMapUv:ai&&x(E.specularMap.channel),specularColorMapUv:ze&&x(E.specularColorMap.channel),specularIntensityMapUv:ki&&x(E.specularIntensityMap.channel),transmissionMapUv:H&&x(E.transmissionMap.channel),thicknessMapUv:ft&&x(E.thicknessMap.channel),alphaMapUv:yt&&x(E.alphaMap.channel),vertexTangents:!!Gt.attributes.tangent&&(ni||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!Gt.attributes.uv&&(Re||yt),fog:!!at,useFog:E.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Se,skinning:ct.isSkinnedMesh===!0,morphTargets:Gt.morphAttributes.position!==void 0,morphNormals:Gt.morphAttributes.normal!==void 0,morphColors:Gt.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Pe,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:A.shadowMap.enabled&&T.length>0,shadowMapType:A.shadowMap.type,toneMapping:Gi,decodeVideoTexture:Re&&E.map.isVideoTexture===!0&&gi.getTransfer(E.map.colorSpace)===Si,decodeVideoTextureEmissive:xi&&E.emissiveMap.isVideoTexture===!0&&gi.getTransfer(E.emissiveMap.colorSpace)===Si,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pi,flipSided:E.side===MA,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Oe&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&E.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Oi.vertexUv1s=c.has(1),Oi.vertexUv2s=c.has(2),Oi.vertexUv3s=c.has(3),c.clear(),Oi}function M(E){let U=[];if(E.shaderID?U.push(E.shaderID):(U.push(E.customVertexShaderID),U.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)U.push(T),U.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(C(U,E),R(U,E),U.push(A.outputColorSpace)),U.push(E.customProgramCacheKey),U.join()}function C(E,U){E.push(U.precision),E.push(U.outputColorSpace),E.push(U.envMapMode),E.push(U.envMapCubeUVHeight),E.push(U.mapUv),E.push(U.alphaMapUv),E.push(U.lightMapUv),E.push(U.aoMapUv),E.push(U.bumpMapUv),E.push(U.normalMapUv),E.push(U.displacementMapUv),E.push(U.emissiveMapUv),E.push(U.metalnessMapUv),E.push(U.roughnessMapUv),E.push(U.anisotropyMapUv),E.push(U.clearcoatMapUv),E.push(U.clearcoatNormalMapUv),E.push(U.clearcoatRoughnessMapUv),E.push(U.iridescenceMapUv),E.push(U.iridescenceThicknessMapUv),E.push(U.sheenColorMapUv),E.push(U.sheenRoughnessMapUv),E.push(U.specularMapUv),E.push(U.specularColorMapUv),E.push(U.specularIntensityMapUv),E.push(U.transmissionMapUv),E.push(U.thicknessMapUv),E.push(U.combine),E.push(U.fogExp2),E.push(U.sizeAttenuation),E.push(U.morphTargetsCount),E.push(U.morphAttributeCount),E.push(U.numDirLights),E.push(U.numPointLights),E.push(U.numSpotLights),E.push(U.numSpotLightMaps),E.push(U.numHemiLights),E.push(U.numRectAreaLights),E.push(U.numDirLightShadows),E.push(U.numPointLightShadows),E.push(U.numSpotLightShadows),E.push(U.numSpotLightShadowsWithMaps),E.push(U.numLightProbes),E.push(U.shadowMapType),E.push(U.toneMapping),E.push(U.numClippingPlanes),E.push(U.numClipIntersection),E.push(U.depthPacking)}function R(E,U){o.disableAll(),U.supportsVertexTextures&&o.enable(0),U.instancing&&o.enable(1),U.instancingColor&&o.enable(2),U.instancingMorph&&o.enable(3),U.matcap&&o.enable(4),U.envMap&&o.enable(5),U.normalMapObjectSpace&&o.enable(6),U.normalMapTangentSpace&&o.enable(7),U.clearcoat&&o.enable(8),U.iridescence&&o.enable(9),U.alphaTest&&o.enable(10),U.vertexColors&&o.enable(11),U.vertexAlphas&&o.enable(12),U.vertexUv1s&&o.enable(13),U.vertexUv2s&&o.enable(14),U.vertexUv3s&&o.enable(15),U.vertexTangents&&o.enable(16),U.anisotropy&&o.enable(17),U.alphaHash&&o.enable(18),U.batching&&o.enable(19),U.dispersion&&o.enable(20),U.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),U.fog&&o.enable(0),U.useFog&&o.enable(1),U.flatShading&&o.enable(2),U.logarithmicDepthBuffer&&o.enable(3),U.reverseDepthBuffer&&o.enable(4),U.skinning&&o.enable(5),U.morphTargets&&o.enable(6),U.morphNormals&&o.enable(7),U.morphColors&&o.enable(8),U.premultipliedAlpha&&o.enable(9),U.shadowMapEnabled&&o.enable(10),U.doubleSided&&o.enable(11),U.flipSided&&o.enable(12),U.useDepthPacking&&o.enable(13),U.dithering&&o.enable(14),U.transmission&&o.enable(15),U.sheen&&o.enable(16),U.opaque&&o.enable(17),U.pointsUvs&&o.enable(18),U.decodeVideoTexture&&o.enable(19),U.decodeVideoTextureEmissive&&o.enable(20),U.alphaToCoverage&&o.enable(21),E.push(o.mask)}function G(E){let U=u[E.type],T;if(U){let $=tn[U];T=br.clone($.uniforms)}else T=E.uniforms;return T}function v(E,U){let T;for(let $=0,ct=p.length;$<ct;$++){let at=p[$];if(at.cacheKey===U){T=at,++T.usedTimes;break}}return T===void 0&&(T=new Q0(A,U,E,a),p.push(T)),T}function D(E){if(--E.usedTimes===0){let U=p.indexOf(E);p[U]=p[p.length-1],p.pop(),E.destroy()}}function z(E){r.remove(E)}function Z(){r.dispose()}return{getParameters:I,getProgramCacheKey:M,getUniforms:G,acquireProgram:v,releaseProgram:D,releaseShaderCache:z,programs:p,dispose:Z}}function Y0(){let A=new WeakMap;function t(s){return A.has(s)}function e(s){let o=A.get(s);return o===void 0&&(o={},A.set(s,o)),o}function i(s){A.delete(s)}function n(s,o,r){A.get(s)[o]=r}function a(){A=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function K0(A,t){return A.groupOrder!==t.groupOrder?A.groupOrder-t.groupOrder:A.renderOrder!==t.renderOrder?A.renderOrder-t.renderOrder:A.material.id!==t.material.id?A.material.id-t.material.id:A.z!==t.z?A.z-t.z:A.id-t.id}function zm(A,t){return A.groupOrder!==t.groupOrder?A.groupOrder-t.groupOrder:A.renderOrder!==t.renderOrder?A.renderOrder-t.renderOrder:A.z!==t.z?t.z-A.z:A.id-t.id}function Vm(){let A=[],t=0,e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function s(h,m,g,u,x,I){let M=A[t];return M===void 0?(M={id:h.id,object:h,geometry:m,material:g,groupOrder:u,renderOrder:h.renderOrder,z:x,group:I},A[t]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=g,M.groupOrder=u,M.renderOrder=h.renderOrder,M.z=x,M.group=I),t++,M}function o(h,m,g,u,x,I){let M=s(h,m,g,u,x,I);g.transmission>0?i.push(M):g.transparent===!0?n.push(M):e.push(M)}function r(h,m,g,u,x,I){let M=s(h,m,g,u,x,I);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):e.unshift(M)}function c(h,m){e.length>1&&e.sort(h||K0),i.length>1&&i.sort(m||zm),n.length>1&&n.sort(m||zm)}function p(){for(let h=t,m=A.length;h<m;h++){let g=A[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:r,finish:p,sort:c}}function C0(){let A=new WeakMap;function t(i,n){let a=A.get(i),s;return a===void 0?(s=new Vm,A.set(i,[s])):n>=a.length?(s=new Vm,a.push(s)):s=a[n],s}function e(){A=new WeakMap}return{get:t,dispose:e}}function D0(){let A={};return{get:function(t){if(A[t.id]!==void 0)return A[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new De};break;case"SpotLight":e={position:new w,direction:new w,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new De,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new De,groundColor:new De};break;case"RectAreaLight":e={color:new De,position:new w,halfWidth:new w,halfHeight:new w};break}return A[t.id]=e,e}}}function N0(){let A={};return{get:function(t){if(A[t.id]!==void 0)return A[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return A[t.id]=e,e}}}var W0=0;function T0(A,t){return(t.castShadow?2:0)-(A.castShadow?2:0)+(t.map?1:0)-(A.map?1:0)}function j0(A){let t=new D0,e=N0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new w);let n=new w,a=new oi,s=new oi;function o(c){let p=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let g=0,u=0,x=0,I=0,M=0,C=0,R=0,G=0,v=0,D=0,z=0;c.sort(T0);for(let E=0,U=c.length;E<U;E++){let T=c[E],$=T.color,ct=T.intensity,at=T.distance,Gt=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)p+=$.r*ct,h+=$.g*ct,m+=$.b*ct;else if(T.isLightProbe){for(let et=0;et<9;et++)i.probe[et].addScaledVector(T.sh.coefficients[et],ct);z++}else if(T.isDirectionalLight){let et=t.get(T);if(et.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Yt=T.shadow,nt=e.get(T);nt.shadowIntensity=Yt.intensity,nt.shadowBias=Yt.bias,nt.shadowNormalBias=Yt.normalBias,nt.shadowRadius=Yt.radius,nt.shadowMapSize=Yt.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=Gt,i.directionalShadowMatrix[g]=T.shadow.matrix,C++}i.directional[g]=et,g++}else if(T.isSpotLight){let et=t.get(T);et.position.setFromMatrixPosition(T.matrixWorld),et.color.copy($).multiplyScalar(ct),et.distance=at,et.coneCos=Math.cos(T.angle),et.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),et.decay=T.decay,i.spot[x]=et;let Yt=T.shadow;if(T.map&&(i.spotLightMap[v]=T.map,v++,Yt.updateMatrices(T),T.castShadow&&D++),i.spotLightMatrix[x]=Yt.matrix,T.castShadow){let nt=e.get(T);nt.shadowIntensity=Yt.intensity,nt.shadowBias=Yt.bias,nt.shadowNormalBias=Yt.normalBias,nt.shadowRadius=Yt.radius,nt.shadowMapSize=Yt.mapSize,i.spotShadow[x]=nt,i.spotShadowMap[x]=Gt,G++}x++}else if(T.isRectAreaLight){let et=t.get(T);et.color.copy($).multiplyScalar(ct),et.halfWidth.set(T.width*.5,0,0),et.halfHeight.set(0,T.height*.5,0),i.rectArea[I]=et,I++}else if(T.isPointLight){let et=t.get(T);if(et.color.copy(T.color).multiplyScalar(T.intensity),et.distance=T.distance,et.decay=T.decay,T.castShadow){let Yt=T.shadow,nt=e.get(T);nt.shadowIntensity=Yt.intensity,nt.shadowBias=Yt.bias,nt.shadowNormalBias=Yt.normalBias,nt.shadowRadius=Yt.radius,nt.shadowMapSize=Yt.mapSize,nt.shadowCameraNear=Yt.camera.near,nt.shadowCameraFar=Yt.camera.far,i.pointShadow[u]=nt,i.pointShadowMap[u]=Gt,i.pointShadowMatrix[u]=T.shadow.matrix,R++}i.point[u]=et,u++}else if(T.isHemisphereLight){let et=t.get(T);et.skyColor.copy(T.color).multiplyScalar(ct),et.groundColor.copy(T.groundColor).multiplyScalar(ct),i.hemi[M]=et,M++}}I>0&&(A.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=h,i.ambient[2]=m;let Z=i.hash;(Z.directionalLength!==g||Z.pointLength!==u||Z.spotLength!==x||Z.rectAreaLength!==I||Z.hemiLength!==M||Z.numDirectionalShadows!==C||Z.numPointShadows!==R||Z.numSpotShadows!==G||Z.numSpotMaps!==v||Z.numLightProbes!==z)&&(i.directional.length=g,i.spot.length=x,i.rectArea.length=I,i.point.length=u,i.hemi.length=M,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=G,i.spotShadowMap.length=G,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=G+v-D,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=z,Z.directionalLength=g,Z.pointLength=u,Z.spotLength=x,Z.rectAreaLength=I,Z.hemiLength=M,Z.numDirectionalShadows=C,Z.numPointShadows=R,Z.numSpotShadows=G,Z.numSpotMaps=v,Z.numLightProbes=z,i.version=W0++)}function r(c,p){let h=0,m=0,g=0,u=0,x=0,I=p.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let R=c[M];if(R.isDirectionalLight){let G=i.directional[h];G.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(n),G.direction.transformDirection(I),h++}else if(R.isSpotLight){let G=i.spot[g];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(I),G.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(n),G.direction.transformDirection(I),g++}else if(R.isRectAreaLight){let G=i.rectArea[u];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(I),s.identity(),a.copy(R.matrixWorld),a.premultiply(I),s.extractRotation(a),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),G.halfWidth.applyMatrix4(s),G.halfHeight.applyMatrix4(s),u++}else if(R.isPointLight){let G=i.point[m];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(I),m++}else if(R.isHemisphereLight){let G=i.hemi[x];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(I),x++}}}return{setup:o,setupView:r,state:i}}function Lm(A){let t=new j0(A),e=[],i=[];function n(p){c.camera=p,e.length=0,i.length=0}function a(p){e.push(p)}function s(p){i.push(p)}function o(){t.setup(e)}function r(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:r,pushLight:a,pushShadow:s}}function w0(A){let t=new WeakMap;function e(n,a=0){let s=t.get(n),o;return s===void 0?(o=new Lm(A),t.set(n,[o])):a>=s.length?(o=new Lm(A),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zl=class extends sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z0=`uniform sampler2D shadow_pass;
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
}`;function J0(A,t,e){let i=new eo,n=new Dt,a=new Dt,s=new mi,o=new Zl({depthPacking:Ch}),r=new Jl,c={},p=e.maxTextureSize,h={[WA]:MA,[MA]:WA,[Pi]:Pi},m=new TA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:O0,fragmentShader:Z0}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let u=new Fi;u.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(u,m),I=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rg;let M=this.type;this.render=function(D,z,Z){if(I.enabled===!1||I.autoUpdate===!1&&I.needsUpdate===!1||D.length===0)return;let E=A.getRenderTarget(),U=A.getActiveCubeFace(),T=A.getActiveMipmapLevel(),$=A.state;$.setBlending(zn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let ct=M!==Bn&&this.type===Bn,at=M===Bn&&this.type!==Bn;for(let Gt=0,et=D.length;Gt<et;Gt++){let Yt=D[Gt],nt=Yt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",Yt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;n.copy(nt.mapSize);let wt=nt.getFrameExtents();if(n.multiply(wt),a.copy(nt.mapSize),(n.x>p||n.y>p)&&(n.x>p&&(a.x=Math.floor(p/wt.x),n.x=a.x*wt.x,nt.mapSize.x=a.x),n.y>p&&(a.y=Math.floor(p/wt.y),n.y=a.y*wt.y,nt.mapSize.y=a.y)),nt.map===null||ct===!0||at===!0){let K=this.type!==Bn?{minFilter:UA,magFilter:UA}:{};nt.map!==null&&nt.map.dispose(),nt.map=new RA(n.x,n.y,K),nt.map.texture.name=Yt.name+".shadowMap",nt.camera.updateProjectionMatrix()}A.setRenderTarget(nt.map),A.clear();let It=nt.getViewportCount();for(let K=0;K<It;K++){let Pe=nt.getViewport(K);s.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),$.viewport(s),nt.updateMatrices(Yt,K),i=nt.getFrustum(),G(z,Z,nt.camera,Yt,this.type)}nt.isPointLightShadow!==!0&&this.type===Bn&&C(nt,Z),nt.needsUpdate=!1}M=this.type,I.needsUpdate=!1,A.setRenderTarget(E,U,T)};function C(D,z){let Z=t.update(x);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new RA(n.x,n.y)),m.uniforms.shadow_pass.value=D.map.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,A.setRenderTarget(D.mapPass),A.clear(),A.renderBufferDirect(z,null,Z,m,x,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,A.setRenderTarget(D.map),A.clear(),A.renderBufferDirect(z,null,Z,g,x,null)}function R(D,z,Z,E){let U=null,T=Z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(T!==void 0)U=T;else if(U=Z.isPointLight===!0?r:o,A.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let $=U.uuid,ct=z.uuid,at=c[$];at===void 0&&(at={},c[$]=at);let Gt=at[ct];Gt===void 0&&(Gt=U.clone(),at[ct]=Gt,z.addEventListener("dispose",v)),U=Gt}if(U.visible=z.visible,U.wireframe=z.wireframe,E===Bn?U.side=z.shadowSide!==null?z.shadowSide:z.side:U.side=z.shadowSide!==null?z.shadowSide:h[z.side],U.alphaMap=z.alphaMap,U.alphaTest=z.alphaTest,U.map=z.map,U.clipShadows=z.clipShadows,U.clippingPlanes=z.clippingPlanes,U.clipIntersection=z.clipIntersection,U.displacementMap=z.displacementMap,U.displacementScale=z.displacementScale,U.displacementBias=z.displacementBias,U.wireframeLinewidth=z.wireframeLinewidth,U.linewidth=z.linewidth,Z.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let $=A.properties.get(U);$.light=Z}return U}function G(D,z,Z,E,U){if(D.visible===!1)return;if(D.layers.test(z.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&U===Bn)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld);let ct=t.update(D),at=D.material;if(Array.isArray(at)){let Gt=ct.groups;for(let et=0,Yt=Gt.length;et<Yt;et++){let nt=Gt[et],wt=at[nt.materialIndex];if(wt&&wt.visible){let It=R(D,wt,E,U);D.onBeforeShadow(A,D,z,Z,ct,It,nt),A.renderBufferDirect(Z,null,ct,It,D,nt),D.onAfterShadow(A,D,z,Z,ct,It,nt)}}}else if(at.visible){let Gt=R(D,at,E,U);D.onBeforeShadow(A,D,z,Z,ct,Gt,null),A.renderBufferDirect(Z,null,ct,Gt,D,null),D.onAfterShadow(A,D,z,Z,ct,Gt,null)}}let $=D.children;for(let ct=0,at=$.length;ct<at;ct++)G($[ct],z,Z,E,U)}function v(D){D.target.removeEventListener("dispose",v);for(let Z in c){let E=c[Z],U=D.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}}var b0={[fc]:Hc,[qc]:Xc,[Pc]:_c,[as]:vc,[Hc]:fc,[Xc]:qc,[_c]:Pc,[vc]:as};function z0(A,t){function e(){let H=!1,ft=new mi,ut=null,yt=new mi(0,0,0,0);return{setMask:function(Nt){ut!==Nt&&!H&&(A.colorMask(Nt,Nt,Nt,Nt),ut=Nt)},setLocked:function(Nt){H=Nt},setClear:function(Nt,_t,Oe,Gi,Oi){Oi===!0&&(Nt*=Gi,_t*=Gi,Oe*=Gi),ft.set(Nt,_t,Oe,Gi),yt.equals(ft)===!1&&(A.clearColor(Nt,_t,Oe,Gi),yt.copy(ft))},reset:function(){H=!1,ut=null,yt.set(-1,0,0,0)}}}function i(){let H=!1,ft=!1,ut=null,yt=null,Nt=null;return{setReversed:function(_t){if(ft!==_t){let Oe=t.get("EXT_clip_control");ft?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let Gi=Nt;Nt=null,this.setClear(Gi)}ft=_t},getReversed:function(){return ft},setTest:function(_t){_t?Pt(A.DEPTH_TEST):Se(A.DEPTH_TEST)},setMask:function(_t){ut!==_t&&!H&&(A.depthMask(_t),ut=_t)},setFunc:function(_t){if(ft&&(_t=b0[_t]),yt!==_t){switch(_t){case fc:A.depthFunc(A.NEVER);break;case Hc:A.depthFunc(A.ALWAYS);break;case qc:A.depthFunc(A.LESS);break;case as:A.depthFunc(A.LEQUAL);break;case Pc:A.depthFunc(A.EQUAL);break;case vc:A.depthFunc(A.GEQUAL);break;case Xc:A.depthFunc(A.GREATER);break;case _c:A.depthFunc(A.NOTEQUAL);break;default:A.depthFunc(A.LEQUAL)}yt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){Nt!==_t&&(ft&&(_t=1-_t),A.clearDepth(_t),Nt=_t)},reset:function(){H=!1,ut=null,yt=null,Nt=null,ft=!1}}}function n(){let H=!1,ft=null,ut=null,yt=null,Nt=null,_t=null,Oe=null,Gi=null,Oi=null;return{setTest:function(ci){H||(ci?Pt(A.STENCIL_TEST):Se(A.STENCIL_TEST))},setMask:function(ci){ft!==ci&&!H&&(A.stencilMask(ci),ft=ci)},setFunc:function(ci,yi,OA){(ut!==ci||yt!==yi||Nt!==OA)&&(A.stencilFunc(ci,yi,OA),ut=ci,yt=yi,Nt=OA)},setOp:function(ci,yi,OA){(_t!==ci||Oe!==yi||Gi!==OA)&&(A.stencilOp(ci,yi,OA),_t=ci,Oe=yi,Gi=OA)},setLocked:function(ci){H=ci},setClear:function(ci){Oi!==ci&&(A.clearStencil(ci),Oi=ci)},reset:function(){H=!1,ft=null,ut=null,yt=null,Nt=null,_t=null,Oe=null,Gi=null,Oi=null}}}let a=new e,s=new i,o=new n,r=new WeakMap,c=new WeakMap,p={},h={},m=new WeakMap,g=[],u=null,x=!1,I=null,M=null,C=null,R=null,G=null,v=null,D=null,z=new De(0,0,0),Z=0,E=!1,U=null,T=null,$=null,ct=null,at=null,Gt=A.getParameter(A.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,Yt=0,nt=A.getParameter(A.VERSION);nt.indexOf("WebGL")!==-1?(Yt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),et=Yt>=1):nt.indexOf("OpenGL ES")!==-1&&(Yt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),et=Yt>=2);let wt=null,It={},K=A.getParameter(A.SCISSOR_BOX),Pe=A.getParameter(A.VIEWPORT),hi=new mi().fromArray(K),Ut=new mi().fromArray(Pe);function Tt(H,ft,ut,yt){let Nt=new Uint8Array(4),_t=A.createTexture();A.bindTexture(H,_t),A.texParameteri(H,A.TEXTURE_MIN_FILTER,A.NEAREST),A.texParameteri(H,A.TEXTURE_MAG_FILTER,A.NEAREST);for(let Oe=0;Oe<ut;Oe++)H===A.TEXTURE_3D||H===A.TEXTURE_2D_ARRAY?A.texImage3D(ft,0,A.RGBA,1,1,yt,0,A.RGBA,A.UNSIGNED_BYTE,Nt):A.texImage2D(ft+Oe,0,A.RGBA,1,1,0,A.RGBA,A.UNSIGNED_BYTE,Nt);return _t}let te={};te[A.TEXTURE_2D]=Tt(A.TEXTURE_2D,A.TEXTURE_2D,1),te[A.TEXTURE_CUBE_MAP]=Tt(A.TEXTURE_CUBE_MAP,A.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[A.TEXTURE_2D_ARRAY]=Tt(A.TEXTURE_2D_ARRAY,A.TEXTURE_2D_ARRAY,1,1),te[A.TEXTURE_3D]=Tt(A.TEXTURE_3D,A.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Pt(A.DEPTH_TEST),s.setFunc(as),Me(!1),ni(qp),Pt(A.CULL_FACE),J(zn);function Pt(H){p[H]!==!0&&(A.enable(H),p[H]=!0)}function Se(H){p[H]!==!1&&(A.disable(H),p[H]=!1)}function ce(H,ft){return h[H]!==ft?(A.bindFramebuffer(H,ft),h[H]=ft,H===A.DRAW_FRAMEBUFFER&&(h[A.FRAMEBUFFER]=ft),H===A.FRAMEBUFFER&&(h[A.DRAW_FRAMEBUFFER]=ft),!0):!1}function it(H,ft){let ut=g,yt=!1;if(H){ut=m.get(ft),ut===void 0&&(ut=[],m.set(ft,ut));let Nt=H.textures;if(ut.length!==Nt.length||ut[0]!==A.COLOR_ATTACHMENT0){for(let _t=0,Oe=Nt.length;_t<Oe;_t++)ut[_t]=A.COLOR_ATTACHMENT0+_t;ut.length=Nt.length,yt=!0}}else ut[0]!==A.BACK&&(ut[0]=A.BACK,yt=!0);yt&&A.drawBuffers(ut)}function Re(H){return u!==H?(A.useProgram(H),u=H,!0):!1}let At={[pa]:A.FUNC_ADD,[ah]:A.FUNC_SUBTRACT,[sh]:A.FUNC_REVERSE_SUBTRACT};At[oh]=A.MIN,At[rh]=A.MAX;let He={[ch]:A.ZERO,[lh]:A.ONE,[ph]:A.SRC_COLOR,[Vc]:A.SRC_ALPHA,[kh]:A.SRC_ALPHA_SATURATE,[Mh]:A.DST_COLOR,[gh]:A.DST_ALPHA,[mh]:A.ONE_MINUS_SRC_COLOR,[Lc]:A.ONE_MINUS_SRC_ALPHA,[uh]:A.ONE_MINUS_DST_COLOR,[hh]:A.ONE_MINUS_DST_ALPHA,[Ih]:A.CONSTANT_COLOR,[Sh]:A.ONE_MINUS_CONSTANT_COLOR,[dh]:A.CONSTANT_ALPHA,[Bh]:A.ONE_MINUS_CONSTANT_ALPHA};function J(H,ft,ut,yt,Nt,_t,Oe,Gi,Oi,ci){if(H===zn){x===!0&&(Se(A.BLEND),x=!1);return}if(x===!1&&(Pt(A.BLEND),x=!0),H!==nh){if(H!==I||ci!==E){if((M!==pa||G!==pa)&&(A.blendEquation(A.FUNC_ADD),M=pa,G=pa),ci)switch(H){case es:A.blendFuncSeparate(A.ONE,A.ONE_MINUS_SRC_ALPHA,A.ONE,A.ONE_MINUS_SRC_ALPHA);break;case cr:A.blendFunc(A.ONE,A.ONE);break;case Pp:A.blendFuncSeparate(A.ZERO,A.ONE_MINUS_SRC_COLOR,A.ZERO,A.ONE);break;case vp:A.blendFuncSeparate(A.ZERO,A.SRC_COLOR,A.ZERO,A.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case es:A.blendFuncSeparate(A.SRC_ALPHA,A.ONE_MINUS_SRC_ALPHA,A.ONE,A.ONE_MINUS_SRC_ALPHA);break;case cr:A.blendFunc(A.SRC_ALPHA,A.ONE);break;case Pp:A.blendFuncSeparate(A.ZERO,A.ONE_MINUS_SRC_COLOR,A.ZERO,A.ONE);break;case vp:A.blendFunc(A.ZERO,A.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}C=null,R=null,v=null,D=null,z.set(0,0,0),Z=0,I=H,E=ci}return}Nt=Nt||ft,_t=_t||ut,Oe=Oe||yt,(ft!==M||Nt!==G)&&(A.blendEquationSeparate(At[ft],At[Nt]),M=ft,G=Nt),(ut!==C||yt!==R||_t!==v||Oe!==D)&&(A.blendFuncSeparate(He[ut],He[yt],He[_t],He[Oe]),C=ut,R=yt,v=_t,D=Oe),(Gi.equals(z)===!1||Oi!==Z)&&(A.blendColor(Gi.r,Gi.g,Gi.b,Oi),z.copy(Gi),Z=Oi),I=H,E=!1}function Bi(H,ft){H.side===Pi?Se(A.CULL_FACE):Pt(A.CULL_FACE);let ut=H.side===MA;ft&&(ut=!ut),Me(ut),H.blending===es&&H.transparent===!1?J(zn):J(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),a.setMask(H.colorWrite);let yt=H.stencilWrite;o.setTest(yt),yt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xi(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pt(A.SAMPLE_ALPHA_TO_COVERAGE):Se(A.SAMPLE_ALPHA_TO_COVERAGE)}function Me(H){U!==H&&(H?A.frontFace(A.CW):A.frontFace(A.CCW),U=H)}function ni(H){H!==ih?(Pt(A.CULL_FACE),H!==T&&(H===qp?A.cullFace(A.BACK):H===Ah?A.cullFace(A.FRONT):A.cullFace(A.FRONT_AND_BACK))):Se(A.CULL_FACE),T=H}function le(H){H!==$&&(et&&A.lineWidth(H),$=H)}function xi(H,ft,ut){H?(Pt(A.POLYGON_OFFSET_FILL),(ct!==ft||at!==ut)&&(A.polygonOffset(ft,ut),ct=ft,at=ut)):Se(A.POLYGON_OFFSET_FILL)}function Qe(H){H?Pt(A.SCISSOR_TEST):Se(A.SCISSOR_TEST)}function N(H){H===void 0&&(H=A.TEXTURE0+Gt-1),wt!==H&&(A.activeTexture(H),wt=H)}function y(H,ft,ut){ut===void 0&&(wt===null?ut=A.TEXTURE0+Gt-1:ut=wt);let yt=It[ut];yt===void 0&&(yt={type:void 0,texture:void 0},It[ut]=yt),(yt.type!==H||yt.texture!==ft)&&(wt!==ut&&(A.activeTexture(ut),wt=ut),A.bindTexture(H,ft||te[H]),yt.type=H,yt.texture=ft)}function st(){let H=It[wt];H!==void 0&&H.type!==void 0&&(A.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Qt(){try{A.compressedTexImage2D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{A.compressedTexImage3D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{A.texSubImage2D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{A.texSubImage3D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{A.compressedTexSubImage2D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{A.compressedTexSubImage3D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ti(){try{A.texStorage2D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{A.texStorage3D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{A.texImage2D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{A.texImage3D.apply(A,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(H){hi.equals(H)===!1&&(A.scissor(H.x,H.y,H.z,H.w),hi.copy(H))}function ae(H){Ut.equals(H)===!1&&(A.viewport(H.x,H.y,H.z,H.w),Ut.copy(H))}function ai(H,ft){let ut=c.get(ft);ut===void 0&&(ut=new WeakMap,c.set(ft,ut));let yt=ut.get(H);yt===void 0&&(yt=A.getUniformBlockIndex(ft,H.name),ut.set(H,yt))}function ze(H,ft){let yt=c.get(ft).get(H);r.get(ft)!==yt&&(A.uniformBlockBinding(ft,yt,H.__bindingPointIndex),r.set(ft,yt))}function ki(){A.disable(A.BLEND),A.disable(A.CULL_FACE),A.disable(A.DEPTH_TEST),A.disable(A.POLYGON_OFFSET_FILL),A.disable(A.SCISSOR_TEST),A.disable(A.STENCIL_TEST),A.disable(A.SAMPLE_ALPHA_TO_COVERAGE),A.blendEquation(A.FUNC_ADD),A.blendFunc(A.ONE,A.ZERO),A.blendFuncSeparate(A.ONE,A.ZERO,A.ONE,A.ZERO),A.blendColor(0,0,0,0),A.colorMask(!0,!0,!0,!0),A.clearColor(0,0,0,0),A.depthMask(!0),A.depthFunc(A.LESS),s.setReversed(!1),A.clearDepth(1),A.stencilMask(4294967295),A.stencilFunc(A.ALWAYS,0,4294967295),A.stencilOp(A.KEEP,A.KEEP,A.KEEP),A.clearStencil(0),A.cullFace(A.BACK),A.frontFace(A.CCW),A.polygonOffset(0,0),A.activeTexture(A.TEXTURE0),A.bindFramebuffer(A.FRAMEBUFFER,null),A.bindFramebuffer(A.DRAW_FRAMEBUFFER,null),A.bindFramebuffer(A.READ_FRAMEBUFFER,null),A.useProgram(null),A.lineWidth(1),A.scissor(0,0,A.canvas.width,A.canvas.height),A.viewport(0,0,A.canvas.width,A.canvas.height),p={},wt=null,It={},h={},m=new WeakMap,g=[],u=null,x=!1,I=null,M=null,C=null,R=null,G=null,v=null,D=null,z=new De(0,0,0),Z=0,E=!1,U=null,T=null,$=null,ct=null,at=null,hi.set(0,0,A.canvas.width,A.canvas.height),Ut.set(0,0,A.canvas.width,A.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Pt,disable:Se,bindFramebuffer:ce,drawBuffers:it,useProgram:Re,setBlending:J,setMaterial:Bi,setFlipSided:Me,setCullFace:ni,setLineWidth:le,setPolygonOffset:xi,setScissorTest:Qe,activeTexture:N,bindTexture:y,unbindTexture:st,compressedTexImage2D:Qt,compressedTexImage3D:Rt,texImage2D:ne,texImage3D:Ye,updateUBOMapping:ai,uniformBlockBinding:ze,texStorage2D:ti,texStorage3D:Kt,texSubImage2D:St,texSubImage3D:Ae,compressedTexSubImage2D:bt,compressedTexSubImage3D:vt,scissor:je,viewport:ae,reset:ki}}function fm(A,t,e,i){let n=V0(i);switch(e){case gg:return A*t;case Mg:return A*t;case ug:return A*t*2;case Sp:return A*t/n.components*n.byteLength;case dp:return A*t/n.components*n.byteLength;case kg:return A*t*2/n.components*n.byteLength;case Bp:return A*t*2/n.components*n.byteLength;case hg:return A*t*3/n.components*n.byteLength;case hA:return A*t*4/n.components*n.byteLength;case xp:return A*t*4/n.components*n.byteLength;case nr:case ar:return Math.floor((A+3)/4)*Math.floor((t+3)/4)*8;case sr:case or:return Math.floor((A+3)/4)*Math.floor((t+3)/4)*16;case Al:case al:return Math.max(A,16)*Math.max(t,8)/4;case il:case nl:return Math.max(A,8)*Math.max(t,8)/2;case sl:case ol:return Math.floor((A+3)/4)*Math.floor((t+3)/4)*8;case rl:return Math.floor((A+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((A+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((A+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((A+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((A+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((A+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((A+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((A+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((A+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((A+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((A+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((A+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((A+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((A+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((A+11)/12)*Math.floor((t+11)/12)*16;case rr:case yl:case Gl:return Math.ceil(A/4)*Math.ceil(t/4)*16;case Ig:case Ul:return Math.ceil(A/4)*Math.ceil(t/4)*8;case Rl:case Ql:return Math.ceil(A/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V0(A){switch(A){case Un:case lg:return{byteLength:1,components:1};case Xs:case pg:case Ga:return{byteLength:2,components:1};case kp:case Ip:return{byteLength:2,components:4};case Ma:case up:case nn:return{byteLength:4,components:1};case mg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${A}.`)}function L0(A,t,e,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,r=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,p=new WeakMap,h,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(N,y){return g?new OffscreenCanvas(N,y):mr("canvas")}function x(N,y,st){let Qt=1,Rt=Qe(N);if((Rt.width>st||Rt.height>st)&&(Qt=st/Math.max(Rt.width,Rt.height)),Qt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let St=Math.floor(Qt*Rt.width),Ae=Math.floor(Qt*Rt.height);h===void 0&&(h=u(St,Ae));let bt=y?u(St,Ae):h;return bt.width=St,bt.height=Ae,bt.getContext("2d").drawImage(N,0,0,St,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+St+"x"+Ae+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),N;return N}function I(N){return N.generateMipmaps}function M(N){A.generateMipmap(N)}function C(N){return N.isWebGLCubeRenderTarget?A.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?A.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?A.TEXTURE_2D_ARRAY:A.TEXTURE_2D}function R(N,y,st,Qt,Rt=!1){if(N!==null){if(A[N]!==void 0)return A[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let St=y;if(y===A.RED&&(st===A.FLOAT&&(St=A.R32F),st===A.HALF_FLOAT&&(St=A.R16F),st===A.UNSIGNED_BYTE&&(St=A.R8)),y===A.RED_INTEGER&&(st===A.UNSIGNED_BYTE&&(St=A.R8UI),st===A.UNSIGNED_SHORT&&(St=A.R16UI),st===A.UNSIGNED_INT&&(St=A.R32UI),st===A.BYTE&&(St=A.R8I),st===A.SHORT&&(St=A.R16I),st===A.INT&&(St=A.R32I)),y===A.RG&&(st===A.FLOAT&&(St=A.RG32F),st===A.HALF_FLOAT&&(St=A.RG16F),st===A.UNSIGNED_BYTE&&(St=A.RG8)),y===A.RG_INTEGER&&(st===A.UNSIGNED_BYTE&&(St=A.RG8UI),st===A.UNSIGNED_SHORT&&(St=A.RG16UI),st===A.UNSIGNED_INT&&(St=A.RG32UI),st===A.BYTE&&(St=A.RG8I),st===A.SHORT&&(St=A.RG16I),st===A.INT&&(St=A.RG32I)),y===A.RGB_INTEGER&&(st===A.UNSIGNED_BYTE&&(St=A.RGB8UI),st===A.UNSIGNED_SHORT&&(St=A.RGB16UI),st===A.UNSIGNED_INT&&(St=A.RGB32UI),st===A.BYTE&&(St=A.RGB8I),st===A.SHORT&&(St=A.RGB16I),st===A.INT&&(St=A.RGB32I)),y===A.RGBA_INTEGER&&(st===A.UNSIGNED_BYTE&&(St=A.RGBA8UI),st===A.UNSIGNED_SHORT&&(St=A.RGBA16UI),st===A.UNSIGNED_INT&&(St=A.RGBA32UI),st===A.BYTE&&(St=A.RGBA8I),st===A.SHORT&&(St=A.RGBA16I),st===A.INT&&(St=A.RGBA32I)),y===A.RGB&&st===A.UNSIGNED_INT_5_9_9_9_REV&&(St=A.RGB9_E5),y===A.RGBA){let Ae=Rt?Jr:gi.getTransfer(Qt);st===A.FLOAT&&(St=A.RGBA32F),st===A.HALF_FLOAT&&(St=A.RGBA16F),st===A.UNSIGNED_BYTE&&(St=Ae===Si?A.SRGB8_ALPHA8:A.RGBA8),st===A.UNSIGNED_SHORT_4_4_4_4&&(St=A.RGBA4),st===A.UNSIGNED_SHORT_5_5_5_1&&(St=A.RGB5_A1)}return(St===A.R16F||St===A.R32F||St===A.RG16F||St===A.RG32F||St===A.RGBA16F||St===A.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function G(N,y){let st;return N?y===null||y===Ma||y===cs?st=A.DEPTH24_STENCIL8:y===nn?st=A.DEPTH32F_STENCIL8:y===Xs&&(st=A.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ma||y===cs?st=A.DEPTH_COMPONENT24:y===nn?st=A.DEPTH_COMPONENT32F:y===Xs&&(st=A.DEPTH_COMPONENT16),st}function v(N,y){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==UA&&N.minFilter!==yA?Math.log2(Math.max(y.width,y.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?y.mipmaps.length:1}function D(N){let y=N.target;y.removeEventListener("dispose",D),Z(y),y.isVideoTexture&&p.delete(y)}function z(N){let y=N.target;y.removeEventListener("dispose",z),U(y)}function Z(N){let y=i.get(N);if(y.__webglInit===void 0)return;let st=N.source,Qt=m.get(st);if(Qt){let Rt=Qt[y.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&E(N),Object.keys(Qt).length===0&&m.delete(st)}i.remove(N)}function E(N){let y=i.get(N);A.deleteTexture(y.__webglTexture);let st=N.source,Qt=m.get(st);delete Qt[y.__cacheKey],s.memory.textures--}function U(N){let y=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Qt=0;Qt<6;Qt++){if(Array.isArray(y.__webglFramebuffer[Qt]))for(let Rt=0;Rt<y.__webglFramebuffer[Qt].length;Rt++)A.deleteFramebuffer(y.__webglFramebuffer[Qt][Rt]);else A.deleteFramebuffer(y.__webglFramebuffer[Qt]);y.__webglDepthbuffer&&A.deleteRenderbuffer(y.__webglDepthbuffer[Qt])}else{if(Array.isArray(y.__webglFramebuffer))for(let Qt=0;Qt<y.__webglFramebuffer.length;Qt++)A.deleteFramebuffer(y.__webglFramebuffer[Qt]);else A.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&A.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&A.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Qt=0;Qt<y.__webglColorRenderbuffer.length;Qt++)y.__webglColorRenderbuffer[Qt]&&A.deleteRenderbuffer(y.__webglColorRenderbuffer[Qt]);y.__webglDepthRenderbuffer&&A.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let st=N.textures;for(let Qt=0,Rt=st.length;Qt<Rt;Qt++){let St=i.get(st[Qt]);St.__webglTexture&&(A.deleteTexture(St.__webglTexture),s.memory.textures--),i.remove(st[Qt])}i.remove(N)}let T=0;function $(){T=0}function ct(){let N=T;return N>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+n.maxTextures),T+=1,N}function at(N){let y=[];return y.push(N.wrapS),y.push(N.wrapT),y.push(N.wrapR||0),y.push(N.magFilter),y.push(N.minFilter),y.push(N.anisotropy),y.push(N.internalFormat),y.push(N.format),y.push(N.type),y.push(N.generateMipmaps),y.push(N.premultiplyAlpha),y.push(N.flipY),y.push(N.unpackAlignment),y.push(N.colorSpace),y.join()}function Gt(N,y){let st=i.get(N);if(N.isVideoTexture&&le(N),N.isRenderTargetTexture===!1&&N.version>0&&st.__version!==N.version){let Qt=N.image;if(Qt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Qt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(st,N,y);return}}e.bindTexture(A.TEXTURE_2D,st.__webglTexture,A.TEXTURE0+y)}function et(N,y){let st=i.get(N);if(N.version>0&&st.__version!==N.version){Ut(st,N,y);return}e.bindTexture(A.TEXTURE_2D_ARRAY,st.__webglTexture,A.TEXTURE0+y)}function Yt(N,y){let st=i.get(N);if(N.version>0&&st.__version!==N.version){Ut(st,N,y);return}e.bindTexture(A.TEXTURE_3D,st.__webglTexture,A.TEXTURE0+y)}function nt(N,y){let st=i.get(N);if(N.version>0&&st.__version!==N.version){Tt(st,N,y);return}e.bindTexture(A.TEXTURE_CUBE_MAP,st.__webglTexture,A.TEXTURE0+y)}let wt={[ha]:A.REPEAT,[ga]:A.CLAMP_TO_EDGE,[tl]:A.MIRRORED_REPEAT},It={[UA]:A.NEAREST,[Yh]:A.NEAREST_MIPMAP_NEAREST,[Fo]:A.NEAREST_MIPMAP_LINEAR,[yA]:A.LINEAR,[lc]:A.LINEAR_MIPMAP_NEAREST,[xn]:A.LINEAR_MIPMAP_LINEAR},K={[Nh]:A.NEVER,[Zh]:A.ALWAYS,[Wh]:A.LESS,[Sg]:A.LEQUAL,[Th]:A.EQUAL,[Oh]:A.GEQUAL,[jh]:A.GREATER,[wh]:A.NOTEQUAL};function Pe(N,y){if(y.type===nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yA||y.magFilter===lc||y.magFilter===Fo||y.magFilter===xn||y.minFilter===yA||y.minFilter===lc||y.minFilter===Fo||y.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),A.texParameteri(N,A.TEXTURE_WRAP_S,wt[y.wrapS]),A.texParameteri(N,A.TEXTURE_WRAP_T,wt[y.wrapT]),(N===A.TEXTURE_3D||N===A.TEXTURE_2D_ARRAY)&&A.texParameteri(N,A.TEXTURE_WRAP_R,wt[y.wrapR]),A.texParameteri(N,A.TEXTURE_MAG_FILTER,It[y.magFilter]),A.texParameteri(N,A.TEXTURE_MIN_FILTER,It[y.minFilter]),y.compareFunction&&(A.texParameteri(N,A.TEXTURE_COMPARE_MODE,A.COMPARE_REF_TO_TEXTURE),A.texParameteri(N,A.TEXTURE_COMPARE_FUNC,K[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===UA||y.minFilter!==Fo&&y.minFilter!==xn||y.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");A.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function hi(N,y){let st=!1;N.__webglInit===void 0&&(N.__webglInit=!0,y.addEventListener("dispose",D));let Qt=y.source,Rt=m.get(Qt);Rt===void 0&&(Rt={},m.set(Qt,Rt));let St=at(y);if(St!==N.__cacheKey){Rt[St]===void 0&&(Rt[St]={texture:A.createTexture(),usedTimes:0},s.memory.textures++,st=!0),Rt[St].usedTimes++;let Ae=Rt[N.__cacheKey];Ae!==void 0&&(Rt[N.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(y)),N.__cacheKey=St,N.__webglTexture=Rt[St].texture}return st}function Ut(N,y,st){let Qt=A.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Qt=A.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Qt=A.TEXTURE_3D);let Rt=hi(N,y),St=y.source;e.bindTexture(Qt,N.__webglTexture,A.TEXTURE0+st);let Ae=i.get(St);if(St.version!==Ae.__version||Rt===!0){e.activeTexture(A.TEXTURE0+st);let bt=gi.getPrimaries(gi.workingColorSpace),vt=y.colorSpace===bn?null:gi.getPrimaries(y.colorSpace),ti=y.colorSpace===bn||bt===vt?A.NONE:A.BROWSER_DEFAULT_WEBGL;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,y.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,y.unpackAlignment),A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL,ti);let Kt=x(y.image,!1,n.maxTextureSize);Kt=xi(y,Kt);let ne=a.convert(y.format,y.colorSpace),Ye=a.convert(y.type),je=R(y.internalFormat,ne,Ye,y.colorSpace,y.isVideoTexture);Pe(Qt,y);let ae,ai=y.mipmaps,ze=y.isVideoTexture!==!0,ki=Ae.__version===void 0||Rt===!0,H=St.dataReady,ft=v(y,Kt);if(y.isDepthTexture)je=G(y.format===ls,y.type),ki&&(ze?e.texStorage2D(A.TEXTURE_2D,1,je,Kt.width,Kt.height):e.texImage2D(A.TEXTURE_2D,0,je,Kt.width,Kt.height,0,ne,Ye,null));else if(y.isDataTexture)if(ai.length>0){ze&&ki&&e.texStorage2D(A.TEXTURE_2D,ft,je,ai[0].width,ai[0].height);for(let ut=0,yt=ai.length;ut<yt;ut++)ae=ai[ut],ze?H&&e.texSubImage2D(A.TEXTURE_2D,ut,0,0,ae.width,ae.height,ne,Ye,ae.data):e.texImage2D(A.TEXTURE_2D,ut,je,ae.width,ae.height,0,ne,Ye,ae.data);y.generateMipmaps=!1}else ze?(ki&&e.texStorage2D(A.TEXTURE_2D,ft,je,Kt.width,Kt.height),H&&e.texSubImage2D(A.TEXTURE_2D,0,0,0,Kt.width,Kt.height,ne,Ye,Kt.data)):e.texImage2D(A.TEXTURE_2D,0,je,Kt.width,Kt.height,0,ne,Ye,Kt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ze&&ki&&e.texStorage3D(A.TEXTURE_2D_ARRAY,ft,je,ai[0].width,ai[0].height,Kt.depth);for(let ut=0,yt=ai.length;ut<yt;ut++)if(ae=ai[ut],y.format!==hA)if(ne!==null)if(ze){if(H)if(y.layerUpdates.size>0){let Nt=fm(ae.width,ae.height,y.format,y.type);for(let _t of y.layerUpdates){let Oe=ae.data.subarray(_t*Nt/ae.data.BYTES_PER_ELEMENT,(_t+1)*Nt/ae.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY,ut,0,0,_t,ae.width,ae.height,1,ne,Oe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY,ut,0,0,0,ae.width,ae.height,Kt.depth,ne,ae.data)}else e.compressedTexImage3D(A.TEXTURE_2D_ARRAY,ut,je,ae.width,ae.height,Kt.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?H&&e.texSubImage3D(A.TEXTURE_2D_ARRAY,ut,0,0,0,ae.width,ae.height,Kt.depth,ne,Ye,ae.data):e.texImage3D(A.TEXTURE_2D_ARRAY,ut,je,ae.width,ae.height,Kt.depth,0,ne,Ye,ae.data)}else{ze&&ki&&e.texStorage2D(A.TEXTURE_2D,ft,je,ai[0].width,ai[0].height);for(let ut=0,yt=ai.length;ut<yt;ut++)ae=ai[ut],y.format!==hA?ne!==null?ze?H&&e.compressedTexSubImage2D(A.TEXTURE_2D,ut,0,0,ae.width,ae.height,ne,ae.data):e.compressedTexImage2D(A.TEXTURE_2D,ut,je,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?H&&e.texSubImage2D(A.TEXTURE_2D,ut,0,0,ae.width,ae.height,ne,Ye,ae.data):e.texImage2D(A.TEXTURE_2D,ut,je,ae.width,ae.height,0,ne,Ye,ae.data)}else if(y.isDataArrayTexture)if(ze){if(ki&&e.texStorage3D(A.TEXTURE_2D_ARRAY,ft,je,Kt.width,Kt.height,Kt.depth),H)if(y.layerUpdates.size>0){let ut=fm(Kt.width,Kt.height,y.format,y.type);for(let yt of y.layerUpdates){let Nt=Kt.data.subarray(yt*ut/Kt.data.BYTES_PER_ELEMENT,(yt+1)*ut/Kt.data.BYTES_PER_ELEMENT);e.texSubImage3D(A.TEXTURE_2D_ARRAY,0,0,0,yt,Kt.width,Kt.height,1,ne,Ye,Nt)}y.clearLayerUpdates()}else e.texSubImage3D(A.TEXTURE_2D_ARRAY,0,0,0,0,Kt.width,Kt.height,Kt.depth,ne,Ye,Kt.data)}else e.texImage3D(A.TEXTURE_2D_ARRAY,0,je,Kt.width,Kt.height,Kt.depth,0,ne,Ye,Kt.data);else if(y.isData3DTexture)ze?(ki&&e.texStorage3D(A.TEXTURE_3D,ft,je,Kt.width,Kt.height,Kt.depth),H&&e.texSubImage3D(A.TEXTURE_3D,0,0,0,0,Kt.width,Kt.height,Kt.depth,ne,Ye,Kt.data)):e.texImage3D(A.TEXTURE_3D,0,je,Kt.width,Kt.height,Kt.depth,0,ne,Ye,Kt.data);else if(y.isFramebufferTexture){if(ki)if(ze)e.texStorage2D(A.TEXTURE_2D,ft,je,Kt.width,Kt.height);else{let ut=Kt.width,yt=Kt.height;for(let Nt=0;Nt<ft;Nt++)e.texImage2D(A.TEXTURE_2D,Nt,je,ut,yt,0,ne,Ye,null),ut>>=1,yt>>=1}}else if(ai.length>0){if(ze&&ki){let ut=Qe(ai[0]);e.texStorage2D(A.TEXTURE_2D,ft,je,ut.width,ut.height)}for(let ut=0,yt=ai.length;ut<yt;ut++)ae=ai[ut],ze?H&&e.texSubImage2D(A.TEXTURE_2D,ut,0,0,ne,Ye,ae):e.texImage2D(A.TEXTURE_2D,ut,je,ne,Ye,ae);y.generateMipmaps=!1}else if(ze){if(ki){let ut=Qe(Kt);e.texStorage2D(A.TEXTURE_2D,ft,je,ut.width,ut.height)}H&&e.texSubImage2D(A.TEXTURE_2D,0,0,0,ne,Ye,Kt)}else e.texImage2D(A.TEXTURE_2D,0,je,ne,Ye,Kt);I(y)&&M(Qt),Ae.__version=St.version,y.onUpdate&&y.onUpdate(y)}N.__version=y.version}function Tt(N,y,st){if(y.image.length!==6)return;let Qt=hi(N,y),Rt=y.source;e.bindTexture(A.TEXTURE_CUBE_MAP,N.__webglTexture,A.TEXTURE0+st);let St=i.get(Rt);if(Rt.version!==St.__version||Qt===!0){e.activeTexture(A.TEXTURE0+st);let Ae=gi.getPrimaries(gi.workingColorSpace),bt=y.colorSpace===bn?null:gi.getPrimaries(y.colorSpace),vt=y.colorSpace===bn||Ae===bt?A.NONE:A.BROWSER_DEFAULT_WEBGL;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,y.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,y.unpackAlignment),A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ti=y.isCompressedTexture||y.image[0].isCompressedTexture,Kt=y.image[0]&&y.image[0].isDataTexture,ne=[];for(let yt=0;yt<6;yt++)!ti&&!Kt?ne[yt]=x(y.image[yt],!0,n.maxCubemapSize):ne[yt]=Kt?y.image[yt].image:y.image[yt],ne[yt]=xi(y,ne[yt]);let Ye=ne[0],je=a.convert(y.format,y.colorSpace),ae=a.convert(y.type),ai=R(y.internalFormat,je,ae,y.colorSpace),ze=y.isVideoTexture!==!0,ki=St.__version===void 0||Qt===!0,H=Rt.dataReady,ft=v(y,Ye);Pe(A.TEXTURE_CUBE_MAP,y);let ut;if(ti){ze&&ki&&e.texStorage2D(A.TEXTURE_CUBE_MAP,ft,ai,Ye.width,Ye.height);for(let yt=0;yt<6;yt++){ut=ne[yt].mipmaps;for(let Nt=0;Nt<ut.length;Nt++){let _t=ut[Nt];y.format!==hA?je!==null?ze?H&&e.compressedTexSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,_t.width,_t.height,je,_t.data):e.compressedTexImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,ai,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?H&&e.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,_t.width,_t.height,je,ae,_t.data):e.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,ai,_t.width,_t.height,0,je,ae,_t.data)}}}else{if(ut=y.mipmaps,ze&&ki){ut.length>0&&ft++;let yt=Qe(ne[0]);e.texStorage2D(A.TEXTURE_CUBE_MAP,ft,ai,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Kt){ze?H&&e.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ne[yt].width,ne[yt].height,je,ae,ne[yt].data):e.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ai,ne[yt].width,ne[yt].height,0,je,ae,ne[yt].data);for(let Nt=0;Nt<ut.length;Nt++){let Oe=ut[Nt].image[yt].image;ze?H&&e.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,Oe.width,Oe.height,je,ae,Oe.data):e.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,ai,Oe.width,Oe.height,0,je,ae,Oe.data)}}else{ze?H&&e.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,je,ae,ne[yt]):e.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ai,je,ae,ne[yt]);for(let Nt=0;Nt<ut.length;Nt++){let _t=ut[Nt];ze?H&&e.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,je,ae,_t.image[yt]):e.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,ai,je,ae,_t.image[yt])}}}I(y)&&M(A.TEXTURE_CUBE_MAP),St.__version=Rt.version,y.onUpdate&&y.onUpdate(y)}N.__version=y.version}function te(N,y,st,Qt,Rt,St){let Ae=a.convert(st.format,st.colorSpace),bt=a.convert(st.type),vt=R(st.internalFormat,Ae,bt,st.colorSpace),ti=i.get(y),Kt=i.get(st);if(Kt.__renderTarget=y,!ti.__hasExternalTextures){let ne=Math.max(1,y.width>>St),Ye=Math.max(1,y.height>>St);Rt===A.TEXTURE_3D||Rt===A.TEXTURE_2D_ARRAY?e.texImage3D(Rt,St,vt,ne,Ye,y.depth,0,Ae,bt,null):e.texImage2D(Rt,St,vt,ne,Ye,0,Ae,bt,null)}e.bindFramebuffer(A.FRAMEBUFFER,N),ni(y)?o.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,Qt,Rt,Kt.__webglTexture,0,Me(y)):(Rt===A.TEXTURE_2D||Rt>=A.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=A.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&A.framebufferTexture2D(A.FRAMEBUFFER,Qt,Rt,Kt.__webglTexture,St),e.bindFramebuffer(A.FRAMEBUFFER,null)}function Pt(N,y,st){if(A.bindRenderbuffer(A.RENDERBUFFER,N),y.depthBuffer){let Qt=y.depthTexture,Rt=Qt&&Qt.isDepthTexture?Qt.type:null,St=G(y.stencilBuffer,Rt),Ae=y.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,bt=Me(y);ni(y)?o.renderbufferStorageMultisampleEXT(A.RENDERBUFFER,bt,St,y.width,y.height):st?A.renderbufferStorageMultisample(A.RENDERBUFFER,bt,St,y.width,y.height):A.renderbufferStorage(A.RENDERBUFFER,St,y.width,y.height),A.framebufferRenderbuffer(A.FRAMEBUFFER,Ae,A.RENDERBUFFER,N)}else{let Qt=y.textures;for(let Rt=0;Rt<Qt.length;Rt++){let St=Qt[Rt],Ae=a.convert(St.format,St.colorSpace),bt=a.convert(St.type),vt=R(St.internalFormat,Ae,bt,St.colorSpace),ti=Me(y);st&&ni(y)===!1?A.renderbufferStorageMultisample(A.RENDERBUFFER,ti,vt,y.width,y.height):ni(y)?o.renderbufferStorageMultisampleEXT(A.RENDERBUFFER,ti,vt,y.width,y.height):A.renderbufferStorage(A.RENDERBUFFER,vt,y.width,y.height)}}A.bindRenderbuffer(A.RENDERBUFFER,null)}function Se(N,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(A.FRAMEBUFFER,N),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Qt=i.get(y.depthTexture);Qt.__renderTarget=y,(!Qt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Gt(y.depthTexture,0);let Rt=Qt.__webglTexture,St=Me(y);if(y.depthTexture.format===is)ni(y)?o.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,A.DEPTH_ATTACHMENT,A.TEXTURE_2D,Rt,0,St):A.framebufferTexture2D(A.FRAMEBUFFER,A.DEPTH_ATTACHMENT,A.TEXTURE_2D,Rt,0);else if(y.depthTexture.format===ls)ni(y)?o.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER,A.DEPTH_STENCIL_ATTACHMENT,A.TEXTURE_2D,Rt,0,St):A.framebufferTexture2D(A.FRAMEBUFFER,A.DEPTH_STENCIL_ATTACHMENT,A.TEXTURE_2D,Rt,0);else throw new Error("Unknown depthTexture format")}function ce(N){let y=i.get(N),st=N.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==N.depthTexture){let Qt=N.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Qt){let Rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Qt.removeEventListener("dispose",Rt)};Qt.addEventListener("dispose",Rt),y.__depthDisposeCallback=Rt}y.__boundDepthTexture=Qt}if(N.depthTexture&&!y.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Se(y.__webglFramebuffer,N)}else if(st){y.__webglDepthbuffer=[];for(let Qt=0;Qt<6;Qt++)if(e.bindFramebuffer(A.FRAMEBUFFER,y.__webglFramebuffer[Qt]),y.__webglDepthbuffer[Qt]===void 0)y.__webglDepthbuffer[Qt]=A.createRenderbuffer(),Pt(y.__webglDepthbuffer[Qt],N,!1);else{let Rt=N.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer[Qt];A.bindRenderbuffer(A.RENDERBUFFER,St),A.framebufferRenderbuffer(A.FRAMEBUFFER,Rt,A.RENDERBUFFER,St)}}else if(e.bindFramebuffer(A.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=A.createRenderbuffer(),Pt(y.__webglDepthbuffer,N,!1);else{let Qt=N.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,Rt=y.__webglDepthbuffer;A.bindRenderbuffer(A.RENDERBUFFER,Rt),A.framebufferRenderbuffer(A.FRAMEBUFFER,Qt,A.RENDERBUFFER,Rt)}e.bindFramebuffer(A.FRAMEBUFFER,null)}function it(N,y,st){let Qt=i.get(N);y!==void 0&&te(Qt.__webglFramebuffer,N,N.texture,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,0),st!==void 0&&ce(N)}function Re(N){let y=N.texture,st=i.get(N),Qt=i.get(y);N.addEventListener("dispose",z);let Rt=N.textures,St=N.isWebGLCubeRenderTarget===!0,Ae=Rt.length>1;if(Ae||(Qt.__webglTexture===void 0&&(Qt.__webglTexture=A.createTexture()),Qt.__version=y.version,s.memory.textures++),St){st.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(y.mipmaps&&y.mipmaps.length>0){st.__webglFramebuffer[bt]=[];for(let vt=0;vt<y.mipmaps.length;vt++)st.__webglFramebuffer[bt][vt]=A.createFramebuffer()}else st.__webglFramebuffer[bt]=A.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){st.__webglFramebuffer=[];for(let bt=0;bt<y.mipmaps.length;bt++)st.__webglFramebuffer[bt]=A.createFramebuffer()}else st.__webglFramebuffer=A.createFramebuffer();if(Ae)for(let bt=0,vt=Rt.length;bt<vt;bt++){let ti=i.get(Rt[bt]);ti.__webglTexture===void 0&&(ti.__webglTexture=A.createTexture(),s.memory.textures++)}if(N.samples>0&&ni(N)===!1){st.__webglMultisampledFramebuffer=A.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(A.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let bt=0;bt<Rt.length;bt++){let vt=Rt[bt];st.__webglColorRenderbuffer[bt]=A.createRenderbuffer(),A.bindRenderbuffer(A.RENDERBUFFER,st.__webglColorRenderbuffer[bt]);let ti=a.convert(vt.format,vt.colorSpace),Kt=a.convert(vt.type),ne=R(vt.internalFormat,ti,Kt,vt.colorSpace,N.isXRRenderTarget===!0),Ye=Me(N);A.renderbufferStorageMultisample(A.RENDERBUFFER,Ye,ne,N.width,N.height),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+bt,A.RENDERBUFFER,st.__webglColorRenderbuffer[bt])}A.bindRenderbuffer(A.RENDERBUFFER,null),N.depthBuffer&&(st.__webglDepthRenderbuffer=A.createRenderbuffer(),Pt(st.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(A.FRAMEBUFFER,null)}}if(St){e.bindTexture(A.TEXTURE_CUBE_MAP,Qt.__webglTexture),Pe(A.TEXTURE_CUBE_MAP,y);for(let bt=0;bt<6;bt++)if(y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)te(st.__webglFramebuffer[bt][vt],N,y,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+bt,vt);else te(st.__webglFramebuffer[bt],N,y,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);I(y)&&M(A.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ae){for(let bt=0,vt=Rt.length;bt<vt;bt++){let ti=Rt[bt],Kt=i.get(ti);e.bindTexture(A.TEXTURE_2D,Kt.__webglTexture),Pe(A.TEXTURE_2D,ti),te(st.__webglFramebuffer,N,ti,A.COLOR_ATTACHMENT0+bt,A.TEXTURE_2D,0),I(ti)&&M(A.TEXTURE_2D)}e.unbindTexture()}else{let bt=A.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?A.TEXTURE_3D:A.TEXTURE_2D_ARRAY),e.bindTexture(bt,Qt.__webglTexture),Pe(bt,y),y.mipmaps&&y.mipmaps.length>0)for(let vt=0;vt<y.mipmaps.length;vt++)te(st.__webglFramebuffer[vt],N,y,A.COLOR_ATTACHMENT0,bt,vt);else te(st.__webglFramebuffer,N,y,A.COLOR_ATTACHMENT0,bt,0);I(y)&&M(bt),e.unbindTexture()}N.depthBuffer&&ce(N)}function At(N){let y=N.textures;for(let st=0,Qt=y.length;st<Qt;st++){let Rt=y[st];if(I(Rt)){let St=C(N),Ae=i.get(Rt).__webglTexture;e.bindTexture(St,Ae),M(St),e.unbindTexture()}}}let He=[],J=[];function Bi(N){if(N.samples>0){if(ni(N)===!1){let y=N.textures,st=N.width,Qt=N.height,Rt=A.COLOR_BUFFER_BIT,St=N.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT,Ae=i.get(N),bt=y.length>1;if(bt)for(let vt=0;vt<y.length;vt++)e.bindFramebuffer(A.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+vt,A.RENDERBUFFER,null),e.bindFramebuffer(A.FRAMEBUFFER,Ae.__webglFramebuffer),A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0+vt,A.TEXTURE_2D,null,0);e.bindFramebuffer(A.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),e.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let vt=0;vt<y.length;vt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Rt|=A.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Rt|=A.STENCIL_BUFFER_BIT)),bt){A.framebufferRenderbuffer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.RENDERBUFFER,Ae.__webglColorRenderbuffer[vt]);let ti=i.get(y[vt]).__webglTexture;A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ti,0)}A.blitFramebuffer(0,0,st,Qt,0,0,st,Qt,Rt,A.NEAREST),r===!0&&(He.length=0,J.length=0,He.push(A.COLOR_ATTACHMENT0+vt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(He.push(St),J.push(St),A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER,J)),A.invalidateFramebuffer(A.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(A.READ_FRAMEBUFFER,null),e.bindFramebuffer(A.DRAW_FRAMEBUFFER,null),bt)for(let vt=0;vt<y.length;vt++){e.bindFramebuffer(A.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+vt,A.RENDERBUFFER,Ae.__webglColorRenderbuffer[vt]);let ti=i.get(y[vt]).__webglTexture;e.bindFramebuffer(A.FRAMEBUFFER,Ae.__webglFramebuffer),A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0+vt,A.TEXTURE_2D,ti,0)}e.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&r){let y=N.stencilBuffer?A.DEPTH_STENCIL_ATTACHMENT:A.DEPTH_ATTACHMENT;A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER,[y])}}}function Me(N){return Math.min(n.maxSamples,N.samples)}function ni(N){let y=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function le(N){let y=s.render.frame;p.get(N)!==y&&(p.set(N,y),N.update())}function xi(N,y){let st=N.colorSpace,Qt=N.format,Rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||st!==us&&st!==bn&&(gi.getTransfer(st)===Si?(Qt!==hA||Rt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),y}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=$,this.setTexture2D=Gt,this.setTexture2DArray=et,this.setTexture3D=Yt,this.setTextureCube=nt,this.rebindTextures=it,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Bi,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ni}function f0(A,t){function e(i,n=bn){let a,s=gi.getTransfer(n);if(i===Un)return A.UNSIGNED_BYTE;if(i===kp)return A.UNSIGNED_SHORT_4_4_4_4;if(i===Ip)return A.UNSIGNED_SHORT_5_5_5_1;if(i===mg)return A.UNSIGNED_INT_5_9_9_9_REV;if(i===lg)return A.BYTE;if(i===pg)return A.SHORT;if(i===Xs)return A.UNSIGNED_SHORT;if(i===up)return A.INT;if(i===Ma)return A.UNSIGNED_INT;if(i===nn)return A.FLOAT;if(i===Ga)return A.HALF_FLOAT;if(i===gg)return A.ALPHA;if(i===hg)return A.RGB;if(i===hA)return A.RGBA;if(i===Mg)return A.LUMINANCE;if(i===ug)return A.LUMINANCE_ALPHA;if(i===is)return A.DEPTH_COMPONENT;if(i===ls)return A.DEPTH_STENCIL;if(i===Sp)return A.RED;if(i===dp)return A.RED_INTEGER;if(i===kg)return A.RG;if(i===Bp)return A.RG_INTEGER;if(i===xp)return A.RGBA_INTEGER;if(i===nr||i===ar||i===sr||i===or)if(s===Si)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===nr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===nr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===or)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===Al||i===nl||i===al)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===ol||i===rl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===sl||i===ol)return s===Si?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===rl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ll||i===pl||i===ml||i===gl||i===hl||i===Ml||i===ul||i===kl||i===Il||i===Sl||i===dl||i===Bl||i===xl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===cl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Il)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return s===Si?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rr||i===yl||i===Gl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===rr)return s===Si?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ig||i===Ul||i===Rl||i===Ql)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===rr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?A.UNSIGNED_INT_24_8:A[i]!==void 0?A[i]:null}return{convert:e}}var bl=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},GA=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new GA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new GA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new GA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,s=null,o=this._targetRay,r=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(let x of t.hand.values()){let I=e.getJointPose(x,i),M=this._getHandJoint(c,x);I!==null&&(M.matrix.fromArray(I.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=I.radius),M.visible=I!==null}let p=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=p.position.distanceTo(h.position),g=.02,u=.005;c.inputState.pinching&&m>g+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=g-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else r!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=n!==null),r!==null&&(r.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new GA;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new nA,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new TA({vertexShader:q0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Rn{constructor(t,e){super();let i=this,n=null,a=1,s=null,o="local-floor",r=1,c=null,p=null,h=null,m=null,g=null,u=null,x=new zl,I=e.getContextAttributes(),M=null,C=null,R=[],G=[],v=new Dt,D=null,z=new Ji;z.viewport=new mi;let Z=new Ji;Z.viewport=new mi;let E=[z,Z],U=new bl,T=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ut){let Tt=R[Ut];return Tt===void 0&&(Tt=new Hs,R[Ut]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(Ut){let Tt=R[Ut];return Tt===void 0&&(Tt=new Hs,R[Ut]=Tt),Tt.getGripSpace()},this.getHand=function(Ut){let Tt=R[Ut];return Tt===void 0&&(Tt=new Hs,R[Ut]=Tt),Tt.getHandSpace()};function ct(Ut){let Tt=G.indexOf(Ut.inputSource);if(Tt===-1)return;let te=R[Tt];te!==void 0&&(te.update(Ut.inputSource,Ut.frame,c||s),te.dispatchEvent({type:Ut.type,data:Ut.inputSource}))}function at(){n.removeEventListener("select",ct),n.removeEventListener("selectstart",ct),n.removeEventListener("selectend",ct),n.removeEventListener("squeeze",ct),n.removeEventListener("squeezestart",ct),n.removeEventListener("squeezeend",ct),n.removeEventListener("end",at),n.removeEventListener("inputsourceschange",Gt);for(let Ut=0;Ut<R.length;Ut++){let Tt=G[Ut];Tt!==null&&(G[Ut]=null,R[Ut].disconnect(Tt))}T=null,$=null,x.reset(),t.setRenderTarget(M),g=null,m=null,h=null,n=null,C=null,hi.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ut){a=Ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ut){o=Ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Ut){c=Ut},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return h},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(Ut){if(n=Ut,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",ct),n.addEventListener("selectstart",ct),n.addEventListener("selectend",ct),n.addEventListener("squeeze",ct),n.addEventListener("squeezestart",ct),n.addEventListener("squeezeend",ct),n.addEventListener("end",at),n.addEventListener("inputsourceschange",Gt),I.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(v),n.renderState.layers===void 0){let Tt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new RA(g.framebufferWidth,g.framebufferHeight,{format:hA,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil})}else{let Tt=null,te=null,Pt=null;I.depth&&(Pt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=I.stencil?ls:is,te=I.stencil?cs:Ma);let Se={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:a};h=new XRWebGLBinding(n,e),m=h.createProjectionLayer(Se),n.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new RA(m.textureWidth,m.textureHeight,{format:hA,type:Un,depthTexture:new dr(m.textureWidth,m.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(r),c=null,s=await n.requestReferenceSpace(o),hi.setContext(n),hi.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Gt(Ut){for(let Tt=0;Tt<Ut.removed.length;Tt++){let te=Ut.removed[Tt],Pt=G.indexOf(te);Pt>=0&&(G[Pt]=null,R[Pt].disconnect(te))}for(let Tt=0;Tt<Ut.added.length;Tt++){let te=Ut.added[Tt],Pt=G.indexOf(te);if(Pt===-1){for(let ce=0;ce<R.length;ce++)if(ce>=G.length){G.push(te),Pt=ce;break}else if(G[ce]===null){G[ce]=te,Pt=ce;break}if(Pt===-1)break}let Se=R[Pt];Se&&Se.connect(te)}}let et=new w,Yt=new w;function nt(Ut,Tt,te){et.setFromMatrixPosition(Tt.matrixWorld),Yt.setFromMatrixPosition(te.matrixWorld);let Pt=et.distanceTo(Yt),Se=Tt.projectionMatrix.elements,ce=te.projectionMatrix.elements,it=Se[14]/(Se[10]-1),Re=Se[14]/(Se[10]+1),At=(Se[9]+1)/Se[5],He=(Se[9]-1)/Se[5],J=(Se[8]-1)/Se[0],Bi=(ce[8]+1)/ce[0],Me=it*J,ni=it*Bi,le=Pt/(-J+Bi),xi=le*-J;if(Tt.matrixWorld.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.translateX(xi),Ut.translateZ(le),Ut.matrixWorld.compose(Ut.position,Ut.quaternion,Ut.scale),Ut.matrixWorldInverse.copy(Ut.matrixWorld).invert(),Se[10]===-1)Ut.projectionMatrix.copy(Tt.projectionMatrix),Ut.projectionMatrixInverse.copy(Tt.projectionMatrixInverse);else{let Qe=it+le,N=Re+le,y=Me-xi,st=ni+(Pt-xi),Qt=At*Re/N*Qe,Rt=He*Re/N*Qe;Ut.projectionMatrix.makePerspective(y,st,Qt,Rt,Qe,N),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert()}}function wt(Ut,Tt){Tt===null?Ut.matrixWorld.copy(Ut.matrix):Ut.matrixWorld.multiplyMatrices(Tt.matrixWorld,Ut.matrix),Ut.matrixWorldInverse.copy(Ut.matrixWorld).invert()}this.updateCamera=function(Ut){if(n===null)return;let Tt=Ut.near,te=Ut.far;x.texture!==null&&(x.depthNear>0&&(Tt=x.depthNear),x.depthFar>0&&(te=x.depthFar)),U.near=Z.near=z.near=Tt,U.far=Z.far=z.far=te,(T!==U.near||$!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),T=U.near,$=U.far),z.layers.mask=Ut.layers.mask|2,Z.layers.mask=Ut.layers.mask|4,U.layers.mask=z.layers.mask|Z.layers.mask;let Pt=Ut.parent,Se=U.cameras;wt(U,Pt);for(let ce=0;ce<Se.length;ce++)wt(Se[ce],Pt);Se.length===2?nt(U,z,Z):U.projectionMatrix.copy(z.projectionMatrix),It(Ut,U,Pt)};function It(Ut,Tt,te){te===null?Ut.matrix.copy(Tt.matrixWorld):(Ut.matrix.copy(te.matrixWorld),Ut.matrix.invert(),Ut.matrix.multiply(Tt.matrixWorld)),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.updateMatrixWorld(!0),Ut.projectionMatrix.copy(Tt.projectionMatrix),Ut.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),Ut.isPerspectiveCamera&&(Ut.fov=_s*2*Math.atan(1/Ut.projectionMatrix.elements[5]),Ut.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&g===null))return r},this.setFoveation=function(Ut){r=Ut,m!==null&&(m.fixedFoveation=Ut),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Ut)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)};let K=null;function Pe(Ut,Tt){if(p=Tt.getViewerPose(c||s),u=Tt,p!==null){let te=p.views;g!==null&&(t.setRenderTargetFramebuffer(C,g.framebuffer),t.setRenderTarget(C));let Pt=!1;te.length!==U.cameras.length&&(U.cameras.length=0,Pt=!0);for(let ce=0;ce<te.length;ce++){let it=te[ce],Re=null;if(g!==null)Re=g.getViewport(it);else{let He=h.getViewSubImage(m,it);Re=He.viewport,ce===0&&(t.setRenderTargetTextures(C,He.colorTexture,m.ignoreDepthValues?void 0:He.depthStencilTexture),t.setRenderTarget(C))}let At=E[ce];At===void 0&&(At=new Ji,At.layers.enable(ce),At.viewport=new mi,E[ce]=At),At.matrix.fromArray(it.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(it.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Re.x,Re.y,Re.width,Re.height),ce===0&&(U.matrix.copy(At.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pt===!0&&U.cameras.push(At)}let Se=n.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let ce=h.getDepthInformation(te[0]);ce&&ce.isValid&&ce.texture&&x.init(t,ce,n.renderState)}}for(let te=0;te<R.length;te++){let Pt=G[te],Se=R[te];Pt!==null&&Se!==void 0&&Se.update(Pt,Tt,c||s)}K&&K(Ut,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),u=null}let hi=new yg;hi.setAnimationLoop(Pe),this.setAnimationLoop=function(Ut){K=Ut},this.dispose=function(){}}},ca=new qA,v0=new oi;function X0(A,t){function e(I,M){I.matrixAutoUpdate===!0&&I.updateMatrix(),M.value.copy(I.matrix)}function i(I,M){M.color.getRGB(I.fogColor.value,xg(A)),M.isFog?(I.fogNear.value=M.near,I.fogFar.value=M.far):M.isFogExp2&&(I.fogDensity.value=M.density)}function n(I,M,C,R,G){M.isMeshBasicMaterial||M.isMeshLambertMaterial?a(I,M):M.isMeshToonMaterial?(a(I,M),h(I,M)):M.isMeshPhongMaterial?(a(I,M),p(I,M)):M.isMeshStandardMaterial?(a(I,M),m(I,M),M.isMeshPhysicalMaterial&&g(I,M,G)):M.isMeshMatcapMaterial?(a(I,M),u(I,M)):M.isMeshDepthMaterial?a(I,M):M.isMeshDistanceMaterial?(a(I,M),x(I,M)):M.isMeshNormalMaterial?a(I,M):M.isLineBasicMaterial?(s(I,M),M.isLineDashedMaterial&&o(I,M)):M.isPointsMaterial?r(I,M,C,R):M.isSpriteMaterial?c(I,M):M.isShadowMaterial?(I.color.value.copy(M.color),I.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function a(I,M){I.opacity.value=M.opacity,M.color&&I.diffuse.value.copy(M.color),M.emissive&&I.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(I.map.value=M.map,e(M.map,I.mapTransform)),M.alphaMap&&(I.alphaMap.value=M.alphaMap,e(M.alphaMap,I.alphaMapTransform)),M.bumpMap&&(I.bumpMap.value=M.bumpMap,e(M.bumpMap,I.bumpMapTransform),I.bumpScale.value=M.bumpScale,M.side===MA&&(I.bumpScale.value*=-1)),M.normalMap&&(I.normalMap.value=M.normalMap,e(M.normalMap,I.normalMapTransform),I.normalScale.value.copy(M.normalScale),M.side===MA&&I.normalScale.value.negate()),M.displacementMap&&(I.displacementMap.value=M.displacementMap,e(M.displacementMap,I.displacementMapTransform),I.displacementScale.value=M.displacementScale,I.displacementBias.value=M.displacementBias),M.emissiveMap&&(I.emissiveMap.value=M.emissiveMap,e(M.emissiveMap,I.emissiveMapTransform)),M.specularMap&&(I.specularMap.value=M.specularMap,e(M.specularMap,I.specularMapTransform)),M.alphaTest>0&&(I.alphaTest.value=M.alphaTest);let C=t.get(M),R=C.envMap,G=C.envMapRotation;R&&(I.envMap.value=R,ca.copy(G),ca.x*=-1,ca.y*=-1,ca.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ca.y*=-1,ca.z*=-1),I.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(ca)),I.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,I.reflectivity.value=M.reflectivity,I.ior.value=M.ior,I.refractionRatio.value=M.refractionRatio),M.lightMap&&(I.lightMap.value=M.lightMap,I.lightMapIntensity.value=M.lightMapIntensity,e(M.lightMap,I.lightMapTransform)),M.aoMap&&(I.aoMap.value=M.aoMap,I.aoMapIntensity.value=M.aoMapIntensity,e(M.aoMap,I.aoMapTransform))}function s(I,M){I.diffuse.value.copy(M.color),I.opacity.value=M.opacity,M.map&&(I.map.value=M.map,e(M.map,I.mapTransform))}function o(I,M){I.dashSize.value=M.dashSize,I.totalSize.value=M.dashSize+M.gapSize,I.scale.value=M.scale}function r(I,M,C,R){I.diffuse.value.copy(M.color),I.opacity.value=M.opacity,I.size.value=M.size*C,I.scale.value=R*.5,M.map&&(I.map.value=M.map,e(M.map,I.uvTransform)),M.alphaMap&&(I.alphaMap.value=M.alphaMap,e(M.alphaMap,I.alphaMapTransform)),M.alphaTest>0&&(I.alphaTest.value=M.alphaTest)}function c(I,M){I.diffuse.value.copy(M.color),I.opacity.value=M.opacity,I.rotation.value=M.rotation,M.map&&(I.map.value=M.map,e(M.map,I.mapTransform)),M.alphaMap&&(I.alphaMap.value=M.alphaMap,e(M.alphaMap,I.alphaMapTransform)),M.alphaTest>0&&(I.alphaTest.value=M.alphaTest)}function p(I,M){I.specular.value.copy(M.specular),I.shininess.value=Math.max(M.shininess,1e-4)}function h(I,M){M.gradientMap&&(I.gradientMap.value=M.gradientMap)}function m(I,M){I.metalness.value=M.metalness,M.metalnessMap&&(I.metalnessMap.value=M.metalnessMap,e(M.metalnessMap,I.metalnessMapTransform)),I.roughness.value=M.roughness,M.roughnessMap&&(I.roughnessMap.value=M.roughnessMap,e(M.roughnessMap,I.roughnessMapTransform)),M.envMap&&(I.envMapIntensity.value=M.envMapIntensity)}function g(I,M,C){I.ior.value=M.ior,M.sheen>0&&(I.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),I.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(I.sheenColorMap.value=M.sheenColorMap,e(M.sheenColorMap,I.sheenColorMapTransform)),M.sheenRoughnessMap&&(I.sheenRoughnessMap.value=M.sheenRoughnessMap,e(M.sheenRoughnessMap,I.sheenRoughnessMapTransform))),M.clearcoat>0&&(I.clearcoat.value=M.clearcoat,I.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(I.clearcoatMap.value=M.clearcoatMap,e(M.clearcoatMap,I.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(I.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,e(M.clearcoatRoughnessMap,I.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(I.clearcoatNormalMap.value=M.clearcoatNormalMap,e(M.clearcoatNormalMap,I.clearcoatNormalMapTransform),I.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===MA&&I.clearcoatNormalScale.value.negate())),M.dispersion>0&&(I.dispersion.value=M.dispersion),M.iridescence>0&&(I.iridescence.value=M.iridescence,I.iridescenceIOR.value=M.iridescenceIOR,I.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],I.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(I.iridescenceMap.value=M.iridescenceMap,e(M.iridescenceMap,I.iridescenceMapTransform)),M.iridescenceThicknessMap&&(I.iridescenceThicknessMap.value=M.iridescenceThicknessMap,e(M.iridescenceThicknessMap,I.iridescenceThicknessMapTransform))),M.transmission>0&&(I.transmission.value=M.transmission,I.transmissionSamplerMap.value=C.texture,I.transmissionSamplerSize.value.set(C.width,C.height),M.transmissionMap&&(I.transmissionMap.value=M.transmissionMap,e(M.transmissionMap,I.transmissionMapTransform)),I.thickness.value=M.thickness,M.thicknessMap&&(I.thicknessMap.value=M.thicknessMap,e(M.thicknessMap,I.thicknessMapTransform)),I.attenuationDistance.value=M.attenuationDistance,I.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(I.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(I.anisotropyMap.value=M.anisotropyMap,e(M.anisotropyMap,I.anisotropyMapTransform))),I.specularIntensity.value=M.specularIntensity,I.specularColor.value.copy(M.specularColor),M.specularColorMap&&(I.specularColorMap.value=M.specularColorMap,e(M.specularColorMap,I.specularColorMapTransform)),M.specularIntensityMap&&(I.specularIntensityMap.value=M.specularIntensityMap,e(M.specularIntensityMap,I.specularIntensityMapTransform))}function u(I,M){M.matcap&&(I.matcap.value=M.matcap)}function x(I,M){let C=t.get(M).light;I.referencePosition.value.setFromMatrixPosition(C.matrixWorld),I.nearDistance.value=C.shadow.camera.near,I.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _0(A,t,e,i){let n={},a={},s=[],o=A.getParameter(A.MAX_UNIFORM_BUFFER_BINDINGS);function r(C,R){let G=R.program;i.uniformBlockBinding(C,G)}function c(C,R){let G=n[C.id];G===void 0&&(u(C),G=p(C),n[C.id]=G,C.addEventListener("dispose",I));let v=R.program;i.updateUBOMapping(C,v);let D=t.render.frame;a[C.id]!==D&&(m(C),a[C.id]=D)}function p(C){let R=h();C.__bindingPointIndex=R;let G=A.createBuffer(),v=C.__size,D=C.usage;return A.bindBuffer(A.UNIFORM_BUFFER,G),A.bufferData(A.UNIFORM_BUFFER,v,D),A.bindBuffer(A.UNIFORM_BUFFER,null),A.bindBufferBase(A.UNIFORM_BUFFER,R,G),G}function h(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){let R=n[C.id],G=C.uniforms,v=C.__cache;A.bindBuffer(A.UNIFORM_BUFFER,R);for(let D=0,z=G.length;D<z;D++){let Z=Array.isArray(G[D])?G[D]:[G[D]];for(let E=0,U=Z.length;E<U;E++){let T=Z[E];if(g(T,D,E,v)===!0){let $=T.__offset,ct=Array.isArray(T.value)?T.value:[T.value],at=0;for(let Gt=0;Gt<ct.length;Gt++){let et=ct[Gt],Yt=x(et);typeof et=="number"||typeof et=="boolean"?(T.__data[0]=et,A.bufferSubData(A.UNIFORM_BUFFER,$+at,T.__data)):et.isMatrix3?(T.__data[0]=et.elements[0],T.__data[1]=et.elements[1],T.__data[2]=et.elements[2],T.__data[3]=0,T.__data[4]=et.elements[3],T.__data[5]=et.elements[4],T.__data[6]=et.elements[5],T.__data[7]=0,T.__data[8]=et.elements[6],T.__data[9]=et.elements[7],T.__data[10]=et.elements[8],T.__data[11]=0):(et.toArray(T.__data,at),at+=Yt.storage/Float32Array.BYTES_PER_ELEMENT)}A.bufferSubData(A.UNIFORM_BUFFER,$,T.__data)}}}A.bindBuffer(A.UNIFORM_BUFFER,null)}function g(C,R,G,v){let D=C.value,z=R+"_"+G;if(v[z]===void 0)return typeof D=="number"||typeof D=="boolean"?v[z]=D:v[z]=D.clone(),!0;{let Z=v[z];if(typeof D=="number"||typeof D=="boolean"){if(Z!==D)return v[z]=D,!0}else if(Z.equals(D)===!1)return Z.copy(D),!0}return!1}function u(C){let R=C.uniforms,G=0,v=16;for(let z=0,Z=R.length;z<Z;z++){let E=Array.isArray(R[z])?R[z]:[R[z]];for(let U=0,T=E.length;U<T;U++){let $=E[U],ct=Array.isArray($.value)?$.value:[$.value];for(let at=0,Gt=ct.length;at<Gt;at++){let et=ct[at],Yt=x(et),nt=G%v,wt=nt%Yt.boundary,It=nt+wt;G+=wt,It!==0&&v-It<Yt.storage&&(G+=v-It),$.__data=new Float32Array(Yt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=G,G+=Yt.storage}}}let D=G%v;return D>0&&(G+=v-D),C.__size=G,C.__cache={},this}function x(C){let R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function I(C){let R=C.target;R.removeEventListener("dispose",I);let G=s.indexOf(R.__bindingPointIndex);s.splice(G,1),A.deleteBuffer(n[R.id]),delete n[R.id],delete a[R.id]}function M(){for(let C in n)A.deleteBuffer(n[C]);s=[],n={},a={}}return{bind:r,update:c,dispose:M}}var Br=class{constructor(t={}){let{canvas:e=AM(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:r=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;let u=new Uint32Array(4),x=new Int32Array(4),I=null,M=null,C=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Di,this.toneMapping=Vn,this.toneMappingExposure=1;let G=this,v=!1,D=0,z=0,Z=null,E=-1,U=null,T=new mi,$=new mi,ct=null,at=new De(0),Gt=0,et=e.width,Yt=e.height,nt=1,wt=null,It=null,K=new mi(0,0,et,Yt),Pe=new mi(0,0,et,Yt),hi=!1,Ut=new eo,Tt=!1,te=!1,Pt=new oi,Se=new oi,ce=new w,it=new mi,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function He(){return Z===null?nt:1}let J=i;function Bi(Q,V){return e.getContext(Q,V)}try{let Q={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:r,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mp}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),J===null){let V="webgl2";if(J=Bi(V,Q),J===null)throw Bi(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(Q){throw console.error("THREE.WebGLRenderer: "+Q.message),Q}let Me,ni,le,xi,Qe,N,y,st,Qt,Rt,St,Ae,bt,vt,ti,Kt,ne,Ye,je,ae,ai,ze,ki,H;function ft(){Me=new hI(J),Me.init(),ze=new f0(J,Me),ni=new rI(J,Me,t,ze),le=new z0(J,Me),ni.reverseDepthBuffer&&m&&le.buffers.depth.setReversed(!0),xi=new kI(J),Qe=new Y0,N=new L0(J,Me,le,Qe,ni,ze,xi),y=new lI(G),st=new gI(G),Qt=new GM(J),ki=new sI(J,Qt),Rt=new MI(J,Qt,xi,ki),St=new SI(J,Rt,Qt,xi),je=new II(J,ni,N),Kt=new cI(Qe),Ae=new F0(G,y,st,Me,ni,ki,Kt),bt=new X0(G,Qe),vt=new C0,ti=new w0(Me),Ye=new aI(G,y,st,le,St,g,r),ne=new J0(G,St,ni),H=new _0(J,xi,ni,le),ae=new oI(J,Me,xi),ai=new uI(J,Me,xi),xi.programs=Ae.programs,G.capabilities=ni,G.extensions=Me,G.properties=Qe,G.renderLists=vt,G.shadowMap=ne,G.state=le,G.info=xi}ft();let ut=new Vl(G,J);this.xr=ut,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let Q=Me.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Me.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(Q){Q!==void 0&&(nt=Q,this.setSize(et,Yt,!1))},this.getSize=function(Q){return Q.set(et,Yt)},this.setSize=function(Q,V,rt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=Q,Yt=V,e.width=Math.floor(Q*nt),e.height=Math.floor(V*nt),rt===!0&&(e.style.width=Q+"px",e.style.height=V+"px"),this.setViewport(0,0,Q,V)},this.getDrawingBufferSize=function(Q){return Q.set(et*nt,Yt*nt).floor()},this.setDrawingBufferSize=function(Q,V,rt){et=Q,Yt=V,nt=rt,e.width=Math.floor(Q*rt),e.height=Math.floor(V*rt),this.setViewport(0,0,Q,V)},this.getCurrentViewport=function(Q){return Q.copy(T)},this.getViewport=function(Q){return Q.copy(K)},this.setViewport=function(Q,V,rt,lt){Q.isVector4?K.set(Q.x,Q.y,Q.z,Q.w):K.set(Q,V,rt,lt),le.viewport(T.copy(K).multiplyScalar(nt).round())},this.getScissor=function(Q){return Q.copy(Pe)},this.setScissor=function(Q,V,rt,lt){Q.isVector4?Pe.set(Q.x,Q.y,Q.z,Q.w):Pe.set(Q,V,rt,lt),le.scissor($.copy(Pe).multiplyScalar(nt).round())},this.getScissorTest=function(){return hi},this.setScissorTest=function(Q){le.setScissorTest(hi=Q)},this.setOpaqueSort=function(Q){wt=Q},this.setTransparentSort=function(Q){It=Q},this.getClearColor=function(Q){return Q.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(Q=!0,V=!0,rt=!0){let lt=0;if(Q){let P=!1;if(Z!==null){let Ct=Z.texture.format;P=Ct===xp||Ct===Bp||Ct===dp}if(P){let Ct=Z.texture.type,Xt=Ct===Un||Ct===Ma||Ct===Xs||Ct===cs||Ct===kp||Ct===Ip,ge=Ye.getClearColor(),pe=Ye.getClearAlpha(),Ee=ge.r,Ve=ge.g,ue=ge.b;Xt?(u[0]=Ee,u[1]=Ve,u[2]=ue,u[3]=pe,J.clearBufferuiv(J.COLOR,0,u)):(x[0]=Ee,x[1]=Ve,x[2]=ue,x[3]=pe,J.clearBufferiv(J.COLOR,0,x))}else lt|=J.COLOR_BUFFER_BIT}V&&(lt|=J.DEPTH_BUFFER_BIT),rt&&(lt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),vt.dispose(),ti.dispose(),Qe.dispose(),y.dispose(),st.dispose(),St.dispose(),ki.dispose(),H.dispose(),Ae.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Is),ut.removeEventListener("sessionend",Io),XA.stop()};function yt(Q){Q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let Q=xi.autoReset,V=ne.enabled,rt=ne.autoUpdate,lt=ne.needsUpdate,P=ne.type;ft(),xi.autoReset=Q,ne.enabled=V,ne.autoUpdate=rt,ne.needsUpdate=lt,ne.type=P}function _t(Q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function Oe(Q){let V=Q.target;V.removeEventListener("dispose",Oe),Gi(V)}function Gi(Q){Oi(Q),Qe.remove(Q)}function Oi(Q){let V=Qe.get(Q).programs;V!==void 0&&(V.forEach(function(rt){Ae.releaseProgram(rt)}),Q.isShaderMaterial&&Ae.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,V,rt,lt,P,Ct){V===null&&(V=Re);let Xt=P.isMesh&&P.matrixWorld.determinant()<0,ge=vn(Q,V,rt,lt,P);le.setMaterial(lt,Xt);let pe=rt.index,Ee=1;if(lt.wireframe===!0){if(pe=Rt.getWireframeAttribute(rt),pe===void 0)return;Ee=2}let Ve=rt.drawRange,ue=rt.attributes.position,li=Ve.start*Ee,Ze=(Ve.start+Ve.count)*Ee;Ct!==null&&(li=Math.max(li,Ct.start*Ee),Ze=Math.min(Ze,(Ct.start+Ct.count)*Ee)),pe!==null?(li=Math.max(li,0),Ze=Math.min(Ze,pe.count)):ue!=null&&(li=Math.max(li,0),Ze=Math.min(Ze,ue.count));let Le=Ze-li;if(Le<0||Le===1/0)return;ki.setup(P,lt,ge,rt,pe);let Ni,ei=ae;if(pe!==null&&(Ni=Qt.get(pe),ei=ai,ei.setIndex(Ni)),P.isMesh)lt.wireframe===!0?(le.setLineWidth(lt.wireframeLinewidth*He()),ei.setMode(J.LINES)):ei.setMode(J.TRIANGLES);else if(P.isLine){let re=lt.linewidth;re===void 0&&(re=1),le.setLineWidth(re*He()),P.isLineSegments?ei.setMode(J.LINES):P.isLineLoop?ei.setMode(J.LINE_LOOP):ei.setMode(J.LINE_STRIP)}else P.isPoints?ei.setMode(J.POINTS):P.isSprite&&ei.setMode(J.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)ei.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ei.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let re=P._multiDrawStarts,Ue=P._multiDrawCounts,ii=P._multiDrawCount,cA=pe?Qt.get(pe).bytesPerElement:1,_i=Qe.get(lt).currentProgram.getUniforms();for(let tA=0;tA<ii;tA++)_i.setValue(J,"_gl_DrawID",tA),ei.render(re[tA]/cA,Ue[tA])}else if(P.isInstancedMesh)ei.renderInstances(li,Le,P.count);else if(rt.isInstancedBufferGeometry){let re=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ue=Math.min(rt.instanceCount,re);ei.renderInstances(li,Le,Ue)}else ei.render(li,Le)};function ci(Q,V,rt){Q.transparent===!0&&Q.side===Pi&&Q.forceSinglePass===!1?(Q.side=MA,Q.needsUpdate=!0,Xi(Q,V,rt),Q.side=WA,Q.needsUpdate=!0,Xi(Q,V,rt),Q.side=Pi):Xi(Q,V,rt)}this.compile=function(Q,V,rt=null){rt===null&&(rt=Q),M=ti.get(rt),M.init(V),R.push(M),rt.traverseVisible(function(P){P.isLight&&P.layers.test(V.layers)&&(M.pushLight(P),P.castShadow&&M.pushShadow(P))}),Q!==rt&&Q.traverseVisible(function(P){P.isLight&&P.layers.test(V.layers)&&(M.pushLight(P),P.castShadow&&M.pushShadow(P))}),M.setupLights();let lt=new Set;return Q.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Ct=P.material;if(Ct)if(Array.isArray(Ct))for(let Xt=0;Xt<Ct.length;Xt++){let ge=Ct[Xt];ci(ge,rt,P),lt.add(ge)}else ci(Ct,rt,P),lt.add(Ct)}),R.pop(),M=null,lt},this.compileAsync=function(Q,V,rt=null){let lt=this.compile(Q,V,rt);return new Promise(P=>{function Ct(){if(lt.forEach(function(Xt){Qe.get(Xt).currentProgram.isReady()&&lt.delete(Xt)}),lt.size===0){P(Q);return}setTimeout(Ct,10)}Me.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let yi=null;function OA(Q){yi&&yi(Q)}function Is(){XA.stop()}function Io(){XA.start()}let XA=new yg;XA.setAnimationLoop(OA),typeof self<"u"&&XA.setContext(self),this.setAnimationLoop=function(Q){yi=Q,ut.setAnimationLoop(Q),Q===null?XA.stop():XA.start()},ut.addEventListener("sessionstart",Is),ut.addEventListener("sessionend",Io),this.render=function(Q,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),Q.isScene===!0&&Q.onBeforeRender(G,Q,V,Z),M=ti.get(Q,R.length),M.init(V),R.push(M),Se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ut.setFromProjectionMatrix(Se),te=this.localClippingEnabled,Tt=Kt.init(this.clippingPlanes,te),I=vt.get(Q,C.length),I.init(),C.push(I),ut.enabled===!0&&ut.isPresenting===!0){let Ct=G.xr.getDepthSensingMesh();Ct!==null&&rn(Ct,V,-1/0,G.sortObjects)}rn(Q,V,0,G.sortObjects),I.finish(),G.sortObjects===!0&&I.sort(wt,It),At=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,At&&Ye.addToRenderList(I,Q),this.info.render.frame++,Tt===!0&&Kt.beginShadows();let rt=M.state.shadowsArray;ne.render(rt,Q,V),Tt===!0&&Kt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=I.opaque,P=I.transmissive;if(M.setupLights(),V.isArrayCamera){let Ct=V.cameras;if(P.length>0)for(let Xt=0,ge=Ct.length;Xt<ge;Xt++){let pe=Ct[Xt];Fn(lt,P,Q,pe)}At&&Ye.render(Q);for(let Xt=0,ge=Ct.length;Xt<ge;Xt++){let pe=Ct[Xt];qn(I,Q,pe,pe.viewport)}}else P.length>0&&Fn(lt,P,Q,V),At&&Ye.render(Q),qn(I,Q,V);Z!==null&&(N.updateMultisampleRenderTarget(Z),N.updateRenderTargetMipmap(Z)),Q.isScene===!0&&Q.onAfterRender(G,Q,V),ki.resetDefaultState(),E=-1,U=null,R.pop(),R.length>0?(M=R[R.length-1],Tt===!0&&Kt.setGlobalState(G.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?I=C[C.length-1]:I=null};function rn(Q,V,rt,lt){if(Q.visible===!1)return;if(Q.layers.test(V.layers)){if(Q.isGroup)rt=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(V);else if(Q.isLight)M.pushLight(Q),Q.castShadow&&M.pushShadow(Q);else if(Q.isSprite){if(!Q.frustumCulled||Ut.intersectsSprite(Q)){lt&&it.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(Se);let Xt=St.update(Q),ge=Q.material;ge.visible&&I.push(Q,Xt,ge,rt,it.z,null)}}else if((Q.isMesh||Q.isLine||Q.isPoints)&&(!Q.frustumCulled||Ut.intersectsObject(Q))){let Xt=St.update(Q),ge=Q.material;if(lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),it.copy(Q.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),it.copy(Xt.boundingSphere.center)),it.applyMatrix4(Q.matrixWorld).applyMatrix4(Se)),Array.isArray(ge)){let pe=Xt.groups;for(let Ee=0,Ve=pe.length;Ee<Ve;Ee++){let ue=pe[Ee],li=ge[ue.materialIndex];li&&li.visible&&I.push(Q,Xt,li,rt,it.z,ue)}}else ge.visible&&I.push(Q,Xt,ge,rt,it.z,null)}}let Ct=Q.children;for(let Xt=0,ge=Ct.length;Xt<ge;Xt++)rn(Ct[Xt],V,rt,lt)}function qn(Q,V,rt,lt){let P=Q.opaque,Ct=Q.transmissive,Xt=Q.transparent;M.setupLightsView(rt),Tt===!0&&Kt.setGlobalState(G.clippingPlanes,rt),lt&&le.viewport(T.copy(lt)),P.length>0&&Pn(P,V,rt),Ct.length>0&&Pn(Ct,V,rt),Xt.length>0&&Pn(Xt,V,rt),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Fn(Q,V,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[lt.id]===void 0&&(M.state.transmissionRenderTarget[lt.id]=new RA(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Ga:Un,minFilter:xn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gi.workingColorSpace}));let Ct=M.state.transmissionRenderTarget[lt.id],Xt=lt.viewport||T;Ct.setSize(Xt.z,Xt.w);let ge=G.getRenderTarget();G.setRenderTarget(Ct),G.getClearColor(at),Gt=G.getClearAlpha(),Gt<1&&G.setClearColor(16777215,.5),G.clear(),At&&Ye.render(rt);let pe=G.toneMapping;G.toneMapping=Vn;let Ee=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),M.setupLightsView(lt),Tt===!0&&Kt.setGlobalState(G.clippingPlanes,lt),Pn(Q,rt,lt),N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ue=0,li=V.length;ue<li;ue++){let Ze=V[ue],Le=Ze.object,Ni=Ze.geometry,ei=Ze.material,re=Ze.group;if(ei.side===Pi&&Le.layers.test(lt.layers)){let Ue=ei.side;ei.side=MA,ei.needsUpdate=!0,Ss(Le,rt,lt,Ni,ei,re),ei.side=Ue,ei.needsUpdate=!0,Ve=!0}}Ve===!0&&(N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct))}G.setRenderTarget(ge),G.setClearColor(at,Gt),Ee!==void 0&&(lt.viewport=Ee),G.toneMapping=pe}function Pn(Q,V,rt){let lt=V.isScene===!0?V.overrideMaterial:null;for(let P=0,Ct=Q.length;P<Ct;P++){let Xt=Q[P],ge=Xt.object,pe=Xt.geometry,Ee=lt===null?Xt.material:lt,Ve=Xt.group;ge.layers.test(rt.layers)&&Ss(ge,V,rt,pe,Ee,Ve)}}function Ss(Q,V,rt,lt,P,Ct){Q.onBeforeRender(G,V,rt,lt,P,Ct),Q.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),P.onBeforeRender(G,V,rt,lt,Q,Ct),P.transparent===!0&&P.side===Pi&&P.forceSinglePass===!1?(P.side=MA,P.needsUpdate=!0,G.renderBufferDirect(rt,V,lt,P,Q,Ct),P.side=WA,P.needsUpdate=!0,G.renderBufferDirect(rt,V,lt,P,Q,Ct),P.side=Pi):G.renderBufferDirect(rt,V,lt,P,Q,Ct),Q.onAfterRender(G,V,rt,lt,P,Ct)}function Xi(Q,V,rt){V.isScene!==!0&&(V=Re);let lt=Qe.get(Q),P=M.state.lights,Ct=M.state.shadowsArray,Xt=P.state.version,ge=Ae.getParameters(Q,P.state,Ct,V,rt),pe=Ae.getProgramCacheKey(ge),Ee=lt.programs;lt.environment=Q.isMeshStandardMaterial?V.environment:null,lt.fog=V.fog,lt.envMap=(Q.isMeshStandardMaterial?st:y).get(Q.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&Q.envMap===null?V.environmentRotation:Q.envMapRotation,Ee===void 0&&(Q.addEventListener("dispose",Oe),Ee=new Map,lt.programs=Ee);let Ve=Ee.get(pe);if(Ve!==void 0){if(lt.currentProgram===Ve&&lt.lightsStateVersion===Xt)return cn(Q,ge),Ve}else ge.uniforms=Ae.getUniforms(Q),Q.onBeforeCompile(ge,G),Ve=Ae.acquireProgram(ge,pe),Ee.set(pe,Ve),lt.uniforms=ge.uniforms;let ue=lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(ue.clippingPlanes=Kt.uniform),cn(Q,ge),lt.needsLights=ZA(Q),lt.lightsStateVersion=Xt,lt.needsLights&&(ue.ambientLightColor.value=P.state.ambient,ue.lightProbe.value=P.state.probe,ue.directionalLights.value=P.state.directional,ue.directionalLightShadows.value=P.state.directionalShadow,ue.spotLights.value=P.state.spot,ue.spotLightShadows.value=P.state.spotShadow,ue.rectAreaLights.value=P.state.rectArea,ue.ltc_1.value=P.state.rectAreaLTC1,ue.ltc_2.value=P.state.rectAreaLTC2,ue.pointLights.value=P.state.point,ue.pointLightShadows.value=P.state.pointShadow,ue.hemisphereLights.value=P.state.hemi,ue.directionalShadowMap.value=P.state.directionalShadowMap,ue.directionalShadowMatrix.value=P.state.directionalShadowMatrix,ue.spotShadowMap.value=P.state.spotShadowMap,ue.spotLightMatrix.value=P.state.spotLightMatrix,ue.spotLightMap.value=P.state.spotLightMap,ue.pointShadowMap.value=P.state.pointShadowMap,ue.pointShadowMatrix.value=P.state.pointShadowMatrix),lt.currentProgram=Ve,lt.uniformsList=null,Ve}function ds(Q){if(Q.uniformsList===null){let V=Q.currentProgram.getUniforms();Q.uniformsList=ns.seqWithValue(V.seq,Q.uniforms)}return Q.uniformsList}function cn(Q,V){let rt=Qe.get(Q);rt.outputColorSpace=V.outputColorSpace,rt.batching=V.batching,rt.batchingColor=V.batchingColor,rt.instancing=V.instancing,rt.instancingColor=V.instancingColor,rt.instancingMorph=V.instancingMorph,rt.skinning=V.skinning,rt.morphTargets=V.morphTargets,rt.morphNormals=V.morphNormals,rt.morphColors=V.morphColors,rt.morphTargetsCount=V.morphTargetsCount,rt.numClippingPlanes=V.numClippingPlanes,rt.numIntersection=V.numClipIntersection,rt.vertexAlphas=V.vertexAlphas,rt.vertexTangents=V.vertexTangents,rt.toneMapping=V.toneMapping}function vn(Q,V,rt,lt,P){V.isScene!==!0&&(V=Re),N.resetTextureUnits();let Ct=V.fog,Xt=lt.isMeshStandardMaterial?V.environment:null,ge=Z===null?G.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:us,pe=(lt.isMeshStandardMaterial?st:y).get(lt.envMap||Xt),Ee=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Ve=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ue=!!rt.morphAttributes.position,li=!!rt.morphAttributes.normal,Ze=!!rt.morphAttributes.color,Le=Vn;lt.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Le=G.toneMapping);let Ni=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ei=Ni!==void 0?Ni.length:0,re=Qe.get(lt),Ue=M.state.lights;if(Tt===!0&&(te===!0||Q!==U)){let fi=Q===U&&lt.id===E;Kt.setState(lt,Q,fi)}let ii=!1;lt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ue.state.version||re.outputColorSpace!==ge||P.isBatchedMesh&&re.batching===!1||!P.isBatchedMesh&&re.batching===!0||P.isBatchedMesh&&re.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&re.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&re.instancing===!1||!P.isInstancedMesh&&re.instancing===!0||P.isSkinnedMesh&&re.skinning===!1||!P.isSkinnedMesh&&re.skinning===!0||P.isInstancedMesh&&re.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&re.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&re.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&re.instancingMorph===!1&&P.morphTexture!==null||re.envMap!==pe||lt.fog===!0&&re.fog!==Ct||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Kt.numPlanes||re.numIntersection!==Kt.numIntersection)||re.vertexAlphas!==Ee||re.vertexTangents!==Ve||re.morphTargets!==ue||re.morphNormals!==li||re.morphColors!==Ze||re.toneMapping!==Le||re.morphTargetsCount!==ei)&&(ii=!0):(ii=!0,re.__version=lt.version);let cA=re.currentProgram;ii===!0&&(cA=Xi(lt,V,P));let _i=!1,tA=!1,Yn=!1,pi=cA.getUniforms(),IA=re.uniforms;if(le.useProgram(cA.program)&&(_i=!0,tA=!0,Yn=!0),lt.id!==E&&(E=lt.id,tA=!0),_i||U!==Q){le.buffers.depth.getReversed()?(Pt.copy(Q.projectionMatrix),aM(Pt),sM(Pt),pi.setValue(J,"projectionMatrix",Pt)):pi.setValue(J,"projectionMatrix",Q.projectionMatrix),pi.setValue(J,"viewMatrix",Q.matrixWorldInverse);let Wi=pi.map.cameraPosition;Wi!==void 0&&Wi.setValue(J,ce.setFromMatrixPosition(Q.matrixWorld)),ni.logarithmicDepthBuffer&&pi.setValue(J,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&pi.setValue(J,"isOrthographic",Q.isOrthographicCamera===!0),U!==Q&&(U=Q,tA=!0,Yn=!0)}if(P.isSkinnedMesh){pi.setOptional(J,P,"bindMatrix"),pi.setOptional(J,P,"bindMatrixInverse");let fi=P.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),pi.setValue(J,"boneTexture",fi.boneTexture,N))}P.isBatchedMesh&&(pi.setOptional(J,P,"batchingTexture"),pi.setValue(J,"batchingTexture",P._matricesTexture,N),pi.setOptional(J,P,"batchingIdTexture"),pi.setValue(J,"batchingIdTexture",P._indirectTexture,N),pi.setOptional(J,P,"batchingColorTexture"),P._colorsTexture!==null&&pi.setValue(J,"batchingColorTexture",P._colorsTexture,N));let Kn=rt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&je.update(P,rt,cA),(tA||re.receiveShadow!==P.receiveShadow)&&(re.receiveShadow=P.receiveShadow,pi.setValue(J,"receiveShadow",P.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(IA.envMap.value=pe,IA.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&V.environment!==null&&(IA.envMapIntensity.value=V.environmentIntensity),tA&&(pi.setValue(J,"toneMappingExposure",G.toneMappingExposure),re.needsLights&&So(IA,Yn),Ct&&lt.fog===!0&&bt.refreshFogUniforms(IA,Ct),bt.refreshMaterialUniforms(IA,lt,nt,Yt,M.state.transmissionRenderTarget[Q.id]),ns.upload(J,ds(re),IA,N)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ns.upload(J,ds(re),IA,N),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&pi.setValue(J,"center",P.center),pi.setValue(J,"modelViewMatrix",P.modelViewMatrix),pi.setValue(J,"normalMatrix",P.normalMatrix),pi.setValue(J,"modelMatrix",P.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let fi=lt.uniformsGroups;for(let Wi=0,QA=fi.length;Wi<QA;Wi++){let Bo=fi[Wi];H.update(Bo,cA),H.bind(Bo,cA)}}return cA}function So(Q,V){Q.ambientLightColor.needsUpdate=V,Q.lightProbe.needsUpdate=V,Q.directionalLights.needsUpdate=V,Q.directionalLightShadows.needsUpdate=V,Q.pointLights.needsUpdate=V,Q.pointLightShadows.needsUpdate=V,Q.spotLights.needsUpdate=V,Q.spotLightShadows.needsUpdate=V,Q.rectAreaLights.needsUpdate=V,Q.hemisphereLights.needsUpdate=V}function ZA(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(Q,V,rt){Qe.get(Q.texture).__webglTexture=V,Qe.get(Q.depthTexture).__webglTexture=rt;let lt=Qe.get(Q);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=rt===void 0,lt.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(Q,V){let rt=Qe.get(Q);rt.__webglFramebuffer=V,rt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(Q,V=0,rt=0){Z=Q,D=V,z=rt;let lt=!0,P=null,Ct=!1,Xt=!1;if(Q){let pe=Qe.get(Q);if(pe.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(J.FRAMEBUFFER,null),lt=!1;else if(pe.__webglFramebuffer===void 0)N.setupRenderTarget(Q);else if(pe.__hasExternalTextures)N.rebindTextures(Q,Qe.get(Q.texture).__webglTexture,Qe.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let ue=Q.depthTexture;if(pe.__boundDepthTexture!==ue){if(ue!==null&&Qe.has(ue)&&(Q.width!==ue.image.width||Q.height!==ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(Q)}}let Ee=Q.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Xt=!0);let Ve=Qe.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?P=Ve[V][rt]:P=Ve[V],Ct=!0):Q.samples>0&&N.useMultisampledRTT(Q)===!1?P=Qe.get(Q).__webglMultisampledFramebuffer:Array.isArray(Ve)?P=Ve[rt]:P=Ve,T.copy(Q.viewport),$.copy(Q.scissor),ct=Q.scissorTest}else T.copy(K).multiplyScalar(nt).floor(),$.copy(Pe).multiplyScalar(nt).floor(),ct=hi;if(le.bindFramebuffer(J.FRAMEBUFFER,P)&&lt&&le.drawBuffers(Q,P),le.viewport(T),le.scissor($),le.setScissorTest(ct),Ct){let pe=Qe.get(Q.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+V,pe.__webglTexture,rt)}else if(Xt){let pe=Qe.get(Q.texture),Ee=V||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,pe.__webglTexture,rt||0,Ee)}E=-1},this.readRenderTargetPixels=function(Q,V,rt,lt,P,Ct,Xt){if(!(Q&&Q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Qe.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(ge=ge[Xt]),ge){le.bindFramebuffer(J.FRAMEBUFFER,ge);try{let pe=Q.texture,Ee=pe.format,Ve=pe.type;if(!ni.textureFormatReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ni.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=Q.width-lt&&rt>=0&&rt<=Q.height-P&&J.readPixels(V,rt,lt,P,ze.convert(Ee),ze.convert(Ve),Ct)}finally{let pe=Z!==null?Qe.get(Z).__webglFramebuffer:null;le.bindFramebuffer(J.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(Q,V,rt,lt,P,Ct,Xt){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Qe.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(ge=ge[Xt]),ge){let pe=Q.texture,Ee=pe.format,Ve=pe.type;if(!ni.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ni.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=Q.width-lt&&rt>=0&&rt<=Q.height-P){le.bindFramebuffer(J.FRAMEBUFFER,ge);let ue=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ue),J.bufferData(J.PIXEL_PACK_BUFFER,Ct.byteLength,J.STREAM_READ),J.readPixels(V,rt,lt,P,ze.convert(Ee),ze.convert(Ve),0);let li=Z!==null?Qe.get(Z).__webglFramebuffer:null;le.bindFramebuffer(J.FRAMEBUFFER,li);let Ze=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await nM(J,Ze,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ue),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ct),J.deleteBuffer(ue),J.deleteSync(Ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(Q,V=null,rt=0){Q.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,Q=arguments[1]);let lt=Math.pow(2,-rt),P=Math.floor(Q.image.width*lt),Ct=Math.floor(Q.image.height*lt),Xt=V!==null?V.x:0,ge=V!==null?V.y:0;N.setTexture2D(Q,0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Xt,ge,P,Ct),le.unbindTexture()},this.copyTextureToTexture=function(Q,V,rt=null,lt=null,P=0){Q.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,Q=arguments[1],V=arguments[2],P=arguments[3]||0,rt=null);let Ct,Xt,ge,pe,Ee,Ve,ue,li,Ze,Le=Q.isCompressedTexture?Q.mipmaps[P]:Q.image;rt!==null?(Ct=rt.max.x-rt.min.x,Xt=rt.max.y-rt.min.y,ge=rt.isBox3?rt.max.z-rt.min.z:1,pe=rt.min.x,Ee=rt.min.y,Ve=rt.isBox3?rt.min.z:0):(Ct=Le.width,Xt=Le.height,ge=Le.depth||1,pe=0,Ee=0,Ve=0),lt!==null?(ue=lt.x,li=lt.y,Ze=lt.z):(ue=0,li=0,Ze=0);let Ni=ze.convert(V.format),ei=ze.convert(V.type),re;V.isData3DTexture?(N.setTexture3D(V,0),re=J.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(N.setTexture2DArray(V,0),re=J.TEXTURE_2D_ARRAY):(N.setTexture2D(V,0),re=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment);let Ue=J.getParameter(J.UNPACK_ROW_LENGTH),ii=J.getParameter(J.UNPACK_IMAGE_HEIGHT),cA=J.getParameter(J.UNPACK_SKIP_PIXELS),_i=J.getParameter(J.UNPACK_SKIP_ROWS),tA=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Le.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Le.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,pe),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ee),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Ve);let Yn=Q.isDataArrayTexture||Q.isData3DTexture,pi=V.isDataArrayTexture||V.isData3DTexture;if(Q.isRenderTargetTexture||Q.isDepthTexture){let IA=Qe.get(Q),Kn=Qe.get(V),fi=Qe.get(IA.__renderTarget),Wi=Qe.get(Kn.__renderTarget);le.bindFramebuffer(J.READ_FRAMEBUFFER,fi.__webglFramebuffer),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let QA=0;QA<ge;QA++)Yn&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qe.get(Q).__webglTexture,P,Ve+QA),Q.isDepthTexture?(pi&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qe.get(V).__webglTexture,P,Ze+QA),J.blitFramebuffer(pe,Ee,Ct,Xt,ue,li,Ct,Xt,J.DEPTH_BUFFER_BIT,J.NEAREST)):pi?J.copyTexSubImage3D(re,P,ue,li,Ze+QA,pe,Ee,Ct,Xt):J.copyTexSubImage2D(re,P,ue,li,Ze+QA,pe,Ee,Ct,Xt);le.bindFramebuffer(J.READ_FRAMEBUFFER,null),le.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else pi?Q.isDataTexture||Q.isData3DTexture?J.texSubImage3D(re,P,ue,li,Ze,Ct,Xt,ge,Ni,ei,Le.data):V.isCompressedArrayTexture?J.compressedTexSubImage3D(re,P,ue,li,Ze,Ct,Xt,ge,Ni,Le.data):J.texSubImage3D(re,P,ue,li,Ze,Ct,Xt,ge,Ni,ei,Le):Q.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,P,ue,li,Ct,Xt,Ni,ei,Le.data):Q.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,P,ue,li,Le.width,Le.height,Ni,Le.data):J.texSubImage2D(J.TEXTURE_2D,P,ue,li,Ct,Xt,Ni,ei,Le);J.pixelStorei(J.UNPACK_ROW_LENGTH,Ue),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ii),J.pixelStorei(J.UNPACK_SKIP_PIXELS,cA),J.pixelStorei(J.UNPACK_SKIP_ROWS,_i),J.pixelStorei(J.UNPACK_SKIP_IMAGES,tA),P===0&&V.generateMipmaps&&J.generateMipmap(re),le.unbindTexture()},this.copyTextureToTexture3D=function(Q,V,rt=null,lt=null,P=0){return Q.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,lt=arguments[1]||null,Q=arguments[2],V=arguments[3],P=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(Q,V,rt,lt,P)},this.initRenderTarget=function(Q){Qe.get(Q).__webglFramebuffer===void 0&&N.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?N.setTextureCube(Q,0):Q.isData3DTexture?N.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?N.setTexture2DArray(Q,0):N.setTexture2D(Q,0),le.unbindTexture()},this.resetState=function(){D=0,z=0,Z=null,le.reset(),ki.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=gi._getDrawingBufferColorSpace(t),e.unpackColorSpace=gi._getUnpackColorSpace()}};var xr=class A{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(t),this.near=e,this.far=i}clone(){return new A(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qA,this.environmentIntensity=1,this.environmentRotation=new qA,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sA=new w,io=class A{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sA.fromBufferAttribute(this,e),sA.applyMatrix4(t),this.setXYZ(e,sA.x,sA.y,sA.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sA.fromBufferAttribute(this,e),sA.applyNormalMatrix(t),this.setXYZ(e,sA.x,sA.y,sA.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sA.fromBufferAttribute(this,e),sA.transformDirection(t),this.setXYZ(e,sA.x,sA.y,sA.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=HA(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ii(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ii(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ii(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ii(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ii(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=HA(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=HA(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=HA(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=HA(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array),n=Ii(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ii(e,this.array),i=Ii(i,this.array),n=Ii(n,this.array),a=Ii(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new Ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new A(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ao=class extends sn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qa,js=new w,Pa=new w,va=new w,Xa=new Dt,ws=new Dt,Eg=new oi,vo=new w,Os=new w,Xo=new w,Hm=new Dt,wc=new Dt,qm=new Dt,Ur=class extends bi{constructor(t=new Ao){if(super(),this.isSprite=!0,this.type="Sprite",qa===void 0){qa=new Fi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gr(e,5);qa.setIndex([0,1,2,0,2,3]),qa.setAttribute("position",new io(i,3,0,!1)),qa.setAttribute("uv",new io(i,2,3,!1))}this.geometry=qa,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),Eg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-va.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;_o(vo.set(-.5,-.5,0),va,s,Pa,n,a),_o(Os.set(.5,-.5,0),va,s,Pa,n,a),_o(Xo.set(.5,.5,0),va,s,Pa,n,a),Hm.set(0,0),wc.set(1,0),qm.set(1,1);let o=t.ray.intersectTriangle(vo,Os,Xo,!1,js);if(o===null&&(_o(Os.set(-.5,.5,0),va,s,Pa,n,a),wc.set(0,1),o=t.ray.intersectTriangle(vo,Xo,Os,!1,js),o===null))return;let r=t.ray.origin.distanceTo(js);r<t.near||r>t.far||e.push({distance:r,point:js.clone(),uv:An.getInterpolation(js,vo,Os,Xo,Hm,wc,qm,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _o(A,t,e,i,n,a){Xa.subVectors(A,e).addScalar(.5).multiply(i),n!==void 0?(ws.x=a*Xa.x-n*Xa.y,ws.y=n*Xa.x+a*Xa.y):ws.copy(Xa),A.copy(t),A.x+=ws.x,A.y+=ws.y,A.applyMatrix4(Eg)}var no=class extends nA{constructor(t=null,e=1,i=1,n,a,s,o,r,c=UA,p=UA,h,m){super(null,s,o,r,c,p,n,a,h,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends Ci{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_a=new oi,Pm=new oi,$o=[],vm=new Qn,$0=new oi,Zs=new Be,Js=new ua,so=class extends Be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_a),vm.copy(t.boundingBox).applyMatrix4(_a),this.boundingBox.union(vm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_a),Js.copy(t.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,s=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[s+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),t.ray.intersectsSphere(Js)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,_a),Pm.multiplyMatrices(i,_a),Zs.matrixWorld=Pm,Zs.raycast(t,$o);for(let s=0,o=$o.length;s<o;s++){let r=$o[s];r.instanceId=a,r.object=this,e.push(r)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(n*this.count),n,this.count,Sp,nn));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,r=n*t;a[r]=o,a.set(i,r+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rr=class extends sn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}};var on=class extends nA{constructor(t,e,i,n,a,s,o,r,c){super(t,e,i,n,a,s,o,r,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),a=0;e.push(0);for(let s=1;s<=t;s++)i=this.getPoint(s/t),a+=i.distanceTo(n),e.push(a),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,a=i.length,s;e?s=e:s=t*i[a-1];let o=0,r=a-1,c;for(;o<=r;)if(n=Math.floor(o+(r-o)/2),c=i[n]-s,c<0)o=n+1;else if(c>0)r=n-1;else{r=n;break}if(n=r,i[n]===s)return n/(a-1);let p=i[n],m=i[n+1]-p,g=(s-p)/m;return(n+g)/(a-1)}getTangent(t,e){let n=t-1e-4,a=t+1e-4;n<0&&(n=0),a>1&&(a=1);let s=this.getPoint(n),o=this.getPoint(a),r=e||(s.isVector2?new Dt:new w);return r.copy(o).sub(s).normalize(),r}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new w,n=[],a=[],s=[],o=new w,r=new oi;for(let g=0;g<=t;g++){let u=g/t;n[g]=this.getTangentAt(u,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,p=Math.abs(n[0].x),h=Math.abs(n[0].y),m=Math.abs(n[0].z);p<=c&&(c=p,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),s[g]=s[g-1].clone(),o.crossVectors(n[g-1],n[g]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(wi(n[g-1].dot(n[g]),-1,1));a[g].applyMatrix4(r.makeRotationAxis(o,u))}s[g].crossVectors(n[g],a[g])}if(e===!0){let g=Math.acos(wi(a[0].dot(a[t]),-1,1));g/=t,n[0].dot(o.crossVectors(a[0],a[t]))>0&&(g=-g);for(let u=1;u<=t;u++)a[u].applyMatrix4(r.makeRotationAxis(n[u],g*u)),s[u].crossVectors(n[u],a[u])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oo=class extends jA{constructor(t=0,e=0,i=1,n=1,a=0,s=Math.PI*2,o=!1,r=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=r}getPoint(t,e=new Dt){let i=e,n=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(s?a=0:a=n),this.aClockwise===!0&&!s&&(a===n?a=-n:a=a-n);let o=this.aStartAngle+t*a,r=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=r-this.aX,g=c-this.aY;r=m*p-g*h+this.aX,c=m*h+g*p+this.aY}return i.set(r,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends oo{constructor(t,e,i,n,a,s){super(t,e,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Rp(){let A=0,t=0,e=0,i=0;function n(a,s,o,r){A=a,t=o,e=-3*a+3*s-2*o-r,i=2*a-2*s+o+r}return{initCatmullRom:function(a,s,o,r,c){n(s,o,c*(o-a),c*(r-s))},initNonuniformCatmullRom:function(a,s,o,r,c,p,h){let m=(s-a)/c-(o-a)/(c+p)+(o-s)/p,g=(o-s)/p-(r-s)/(p+h)+(r-o)/h;m*=p,g*=p,n(s,o,m,g)},calc:function(a){let s=a*a,o=s*a;return A+t*a+e*s+i*o}}}var tr=new w,Oc=new Rp,Zc=new Rp,Jc=new Rp,fl=class extends jA{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new w){let i=e,n=this.points,a=n.length,s=(a-(this.closed?0:1))*t,o=Math.floor(s),r=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:r===0&&o===a-1&&(o=a-2,r=1);let c,p;this.closed||o>0?c=n[(o-1)%a]:(tr.subVectors(n[0],n[1]).add(n[0]),c=tr);let h=n[o%a],m=n[(o+1)%a];if(this.closed||o+2<a?p=n[(o+2)%a]:(tr.subVectors(n[a-1],n[a-2]).add(n[a-1]),p=tr),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(h),g),x=Math.pow(h.distanceToSquared(m),g),I=Math.pow(m.distanceToSquared(p),g);x<1e-4&&(x=1),u<1e-4&&(u=x),I<1e-4&&(I=x),Oc.initNonuniformCatmullRom(c.x,h.x,m.x,p.x,u,x,I),Zc.initNonuniformCatmullRom(c.y,h.y,m.y,p.y,u,x,I),Jc.initNonuniformCatmullRom(c.z,h.z,m.z,p.z,u,x,I)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,h.x,m.x,p.x,this.tension),Zc.initCatmullRom(c.y,h.y,m.y,p.y,this.tension),Jc.initCatmullRom(c.z,h.z,m.z,p.z,this.tension));return i.set(Oc.calc(r),Zc.calc(r),Jc.calc(r)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new w().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xm(A,t,e,i,n){let a=(i-t)*.5,s=(n-e)*.5,o=A*A,r=A*o;return(2*e-2*i+a+s)*r+(-3*e+3*i-2*a-s)*o+a*A+e}function tS(A,t){let e=1-A;return e*e*t}function eS(A,t){return 2*(1-A)*A*t}function iS(A,t){return A*A*t}function qs(A,t,e,i){return tS(A,t)+eS(A,e)+iS(A,i)}function AS(A,t){let e=1-A;return e*e*e*t}function nS(A,t){let e=1-A;return 3*e*e*A*t}function aS(A,t){return 3*(1-A)*A*A*t}function sS(A,t){return A*A*A*t}function Ps(A,t,e,i,n){return AS(A,t)+nS(A,e)+aS(A,i)+sS(A,n)}var Qr=class extends jA{constructor(t=new Dt,e=new Dt,i=new Dt,n=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Dt){let i=e,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ps(t,n.x,a.x,s.x,o.x),Ps(t,n.y,a.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends jA{constructor(t=new w,e=new w,i=new w,n=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new w){let i=e,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Ps(t,n.x,a.x,s.x,o.x),Ps(t,n.y,a.y,s.y,o.y),Ps(t,n.z,a.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends jA{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends jA{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends jA{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,n=this.v0,a=this.v1,s=this.v2;return i.set(qs(t,n.x,a.x,s.x),qs(t,n.y,a.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends jA{constructor(t=new w,e=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new w){let i=e,n=this.v0,a=this.v1,s=this.v2;return i.set(qs(t,n.x,a.x,s.x),qs(t,n.y,a.y,s.y),qs(t,n.z,a.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends jA{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,n=this.points,a=(n.length-1)*t,s=Math.floor(a),o=a-s,r=n[s===0?s:s-1],c=n[s],p=n[s>n.length-2?n.length-1:s+1],h=n[s>n.length-3?n.length-1:s+2];return i.set(Xm(o,r.x,c.x,p.x,h.x),Xm(o,r.y,c.y,p.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Dt().fromArray(n))}return this}},_m=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:fl,CubicBezierCurve:Qr,CubicBezierCurve3:Hl,EllipseCurve:oo,LineCurve:Er,LineCurve3:ql,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Pl,SplineCurve:Yr}),vl=class extends jA{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _m[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],r=o.getLength(),c=r===0?0:1-s/r;return o.getPointAt(c,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,r=s.getPoints(o);for(let c=0;c<r.length;c++){let p=r[c];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new _m[n.type]().fromJSON(n))}return this}},Ln=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Er(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let a=new Fr(this.currentPoint.clone(),new Dt(t,e),new Dt(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,a,s){let o=new Qr(this.currentPoint.clone(),new Dt(t,e),new Dt(i,n),new Dt(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,a,s){let o=this.currentPoint.x,r=this.currentPoint.y;return this.absarc(t+o,e+r,i,n,a,s),this}absarc(t,e,i,n,a,s){return this.absellipse(t,e,i,i,n,a,s),this}ellipse(t,e,i,n,a,s,o,r){let c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+c,e+p,i,n,a,s,o,r),this}absellipse(t,e,i,n,a,s,o,r){let c=new oo(t,e,i,n,a,s,o,r);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kr=class A extends Fi{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=wi(n,0,Math.PI*2);let a=[],s=[],o=[],r=[],c=[],p=1/e,h=new w,m=new Dt,g=new w,u=new w,x=new w,I=0,M=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:I=t[C+1].x-t[C].x,M=t[C+1].y-t[C].y,g.x=M*1,g.y=-I,g.z=M*0,x.copy(g),g.normalize(),r.push(g.x,g.y,g.z);break;case t.length-1:r.push(x.x,x.y,x.z);break;default:I=t[C+1].x-t[C].x,M=t[C+1].y-t[C].y,g.x=M*1,g.y=-I,g.z=M*0,u.copy(g),g.x+=x.x,g.y+=x.y,g.z+=x.z,g.normalize(),r.push(g.x,g.y,g.z),x.copy(u)}for(let C=0;C<=e;C++){let R=i+C*p*n,G=Math.sin(R),v=Math.cos(R);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*G,h.y=t[D].y,h.z=t[D].x*v,s.push(h.x,h.y,h.z),m.x=C/e,m.y=D/(t.length-1),o.push(m.x,m.y);let z=r[3*D+0]*G,Z=r[3*D+1],E=r[3*D+0]*v;c.push(z,Z,E)}}for(let C=0;C<e;C++)for(let R=0;R<t.length-1;R++){let G=R+C*t.length,v=G,D=G+t.length,z=G+t.length+1,Z=G+1;a.push(v,D,Z),a.push(z,Z,D)}this.setIndex(a),this.setAttribute("position",new ri(s,3)),this.setAttribute("uv",new ri(o,2)),this.setAttribute("normal",new ri(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class A extends Fi{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let a=[],s=[],o=[],r=[],c=new w,p=new Dt;s.push(0,0,0),o.push(0,0,1),r.push(.5,.5);for(let h=0,m=3;h<=e;h++,m+=3){let g=i+h/e*n;c.x=t*Math.cos(g),c.y=t*Math.sin(g),s.push(c.x,c.y,c.z),o.push(0,0,1),p.x=(s[m]/t+1)/2,p.y=(s[m+1]/t+1)/2,r.push(p.x,p.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new ri(s,3)),this.setAttribute("normal",new ri(o,3)),this.setAttribute("uv",new ri(r,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.radius,t.segments,t.thetaStart,t.thetaLength)}},PA=class A extends Fi{constructor(t=1,e=1,i=1,n=32,a=1,s=!1,o=0,r=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:r};let c=this;n=Math.floor(n),a=Math.floor(a);let p=[],h=[],m=[],g=[],u=0,x=[],I=i/2,M=0;C(),s===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new ri(h,3)),this.setAttribute("normal",new ri(m,3)),this.setAttribute("uv",new ri(g,2));function C(){let G=new w,v=new w,D=0,z=(e-t)/i;for(let Z=0;Z<=a;Z++){let E=[],U=Z/a,T=U*(e-t)+t;for(let $=0;$<=n;$++){let ct=$/n,at=ct*r+o,Gt=Math.sin(at),et=Math.cos(at);v.x=T*Gt,v.y=-U*i+I,v.z=T*et,h.push(v.x,v.y,v.z),G.set(Gt,z,et).normalize(),m.push(G.x,G.y,G.z),g.push(ct,1-U),E.push(u++)}x.push(E)}for(let Z=0;Z<n;Z++)for(let E=0;E<a;E++){let U=x[E][Z],T=x[E+1][Z],$=x[E+1][Z+1],ct=x[E][Z+1];(t>0||E!==0)&&(p.push(U,T,ct),D+=3),(e>0||E!==a-1)&&(p.push(T,$,ct),D+=3)}c.addGroup(M,D,0),M+=D}function R(G){let v=u,D=new Dt,z=new w,Z=0,E=G===!0?t:e,U=G===!0?1:-1;for(let $=1;$<=n;$++)h.push(0,I*U,0),m.push(0,U,0),g.push(.5,.5),u++;let T=u;for(let $=0;$<=n;$++){let at=$/n*r+o,Gt=Math.cos(at),et=Math.sin(at);z.x=E*et,z.y=I*U,z.z=E*Gt,h.push(z.x,z.y,z.z),m.push(0,U,0),D.x=Gt*.5+.5,D.y=et*.5*U+.5,g.push(D.x,D.y),u++}for(let $=0;$<n;$++){let ct=v+$,at=T+$;G===!0?p.push(at,at+1,ct):p.push(at+1,at,ct),Z+=3}c.addGroup(M,Z,G===!0?1:2),M+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class extends Ln{constructor(t){super(t),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ln().fromJSON(n))}return this}},oS={triangulate:function(A,t,e=2){let i=t&&t.length,n=i?t[0]*e:A.length,a=Fg(A,0,n,e,!0),s=[];if(!a||a.next===a.prev)return s;let o,r,c,p,h,m,g;if(i&&(a=mS(A,t,a,e)),A.length>80*e){o=c=A[0],r=p=A[1];for(let u=e;u<n;u+=e)h=A[u],m=A[u+1],h<o&&(o=h),m<r&&(r=m),h>c&&(c=h),m>p&&(p=m);g=Math.max(c-o,p-r),g=g!==0?32767/g:0}return ro(a,s,e,o,r,g,0),s}};function Fg(A,t,e,i,n){let a,s;if(n===yS(A,t,e,i)>0)for(a=t;a<e;a+=i)s=$m(a,A[a],A[a+1],s);else for(a=e-i;a>=t;a-=i)s=$m(a,A[a],A[a+1],s);return s&&Vr(s,s.next)&&(lo(s),s=s.next),s}function Ia(A,t){if(!A)return A;t||(t=A);let e=A,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||Ei(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ro(A,t,e,i,n,a,s){if(!A)return;!s&&a&&kS(A,i,n,a);let o=A,r,c;for(;A.prev!==A.next;){if(r=A.prev,c=A.next,a?cS(A,i,n,a):rS(A)){t.push(r.i/e|0),t.push(A.i/e|0),t.push(c.i/e|0),lo(A),A=c.next,o=c.next;continue}if(A=c,A===o){s?s===1?(A=lS(Ia(A),t,e),ro(A,t,e,i,n,a,2)):s===2&&pS(A,t,e,i,n,a):ro(Ia(A),t,e,i,n,a,1);break}}}function rS(A){let t=A.prev,e=A,i=A.next;if(Ei(t,e,i)>=0)return!1;let n=t.x,a=e.x,s=i.x,o=t.y,r=e.y,c=i.y,p=n<a?n<s?n:s:a<s?a:s,h=o<r?o<c?o:c:r<c?r:c,m=n>a?n>s?n:s:a>s?a:s,g=o>r?o>c?o:c:r>c?r:c,u=i.next;for(;u!==t;){if(u.x>=p&&u.x<=m&&u.y>=h&&u.y<=g&&ts(n,o,a,r,s,c,u.x,u.y)&&Ei(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function cS(A,t,e,i){let n=A.prev,a=A,s=A.next;if(Ei(n,a,s)>=0)return!1;let o=n.x,r=a.x,c=s.x,p=n.y,h=a.y,m=s.y,g=o<r?o<c?o:c:r<c?r:c,u=p<h?p<m?p:m:h<m?h:m,x=o>r?o>c?o:c:r>c?r:c,I=p>h?p>m?p:m:h>m?h:m,M=Xl(g,u,t,e,i),C=Xl(x,I,t,e,i),R=A.prevZ,G=A.nextZ;for(;R&&R.z>=M&&G&&G.z<=C;){if(R.x>=g&&R.x<=x&&R.y>=u&&R.y<=I&&R!==n&&R!==s&&ts(o,p,r,h,c,m,R.x,R.y)&&Ei(R.prev,R,R.next)>=0||(R=R.prevZ,G.x>=g&&G.x<=x&&G.y>=u&&G.y<=I&&G!==n&&G!==s&&ts(o,p,r,h,c,m,G.x,G.y)&&Ei(G.prev,G,G.next)>=0))return!1;G=G.nextZ}for(;R&&R.z>=M;){if(R.x>=g&&R.x<=x&&R.y>=u&&R.y<=I&&R!==n&&R!==s&&ts(o,p,r,h,c,m,R.x,R.y)&&Ei(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;G&&G.z<=C;){if(G.x>=g&&G.x<=x&&G.y>=u&&G.y<=I&&G!==n&&G!==s&&ts(o,p,r,h,c,m,G.x,G.y)&&Ei(G.prev,G,G.next)>=0)return!1;G=G.nextZ}return!0}function lS(A,t,e){let i=A;do{let n=i.prev,a=i.next.next;!Vr(n,a)&&Yg(n,i,i.next,a)&&co(n,a)&&co(a,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),lo(i),lo(i.next),i=A=a),i=i.next}while(i!==A);return Ia(i)}function pS(A,t,e,i,n,a){let s=A;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&dS(s,o)){let r=Kg(s,o);s=Ia(s,s.next),r=Ia(r,r.next),ro(s,t,e,i,n,a,0),ro(r,t,e,i,n,a,0);return}o=o.next}s=s.next}while(s!==A)}function mS(A,t,e,i){let n=[],a,s,o,r,c;for(a=0,s=t.length;a<s;a++)o=t[a]*i,r=a<s-1?t[a+1]*i:A.length,c=Fg(A,o,r,i,!1),c===c.next&&(c.steiner=!0),n.push(SS(c));for(n.sort(gS),a=0;a<n.length;a++)e=hS(n[a],e);return e}function gS(A,t){return A.x-t.x}function hS(A,t){let e=MS(A,t);if(!e)return t;let i=Kg(e,A);return Ia(i,i.next),Ia(e,e.next)}function MS(A,t){let e=t,i=-1/0,n,a=A.x,s=A.y;do{if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=a&&m>i&&(i=m,n=e.x<e.next.x?e:e.next,m===a))return n}e=e.next}while(e!==t);if(!n)return null;let o=n,r=n.x,c=n.y,p=1/0,h;e=n;do a>=e.x&&e.x>=r&&a!==e.x&&ts(s<c?a:i,s,r,c,s<c?i:a,s,e.x,e.y)&&(h=Math.abs(s-e.y)/(a-e.x),co(e,A)&&(h<p||h===p&&(e.x>n.x||e.x===n.x&&uS(n,e)))&&(n=e,p=h)),e=e.next;while(e!==o);return n}function uS(A,t){return Ei(A.prev,A,t.prev)<0&&Ei(t.next,A,A.next)<0}function kS(A,t,e,i){let n=A;do n.z===0&&(n.z=Xl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==A);n.prevZ.nextZ=null,n.prevZ=null,IS(n)}function IS(A){let t,e,i,n,a,s,o,r,c=1;do{for(e=A,A=null,a=null,s=0;e;){for(s++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(r=c;o>0||r>0&&i;)o!==0&&(r===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,r--),a?a.nextZ=n:A=n,n.prevZ=a,a=n;e=i}a.nextZ=null,c*=2}while(s>1);return A}function Xl(A,t,e,i,n){return A=(A-e)*n|0,t=(t-i)*n|0,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,A|t<<1}function SS(A){let t=A,e=A;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==A);return e}function ts(A,t,e,i,n,a,s,o){return(n-s)*(t-o)>=(A-s)*(a-o)&&(A-s)*(i-o)>=(e-s)*(t-o)&&(e-s)*(a-o)>=(n-s)*(i-o)}function dS(A,t){return A.next.i!==t.i&&A.prev.i!==t.i&&!BS(A,t)&&(co(A,t)&&co(t,A)&&xS(A,t)&&(Ei(A.prev,A,t.prev)||Ei(A,t.prev,t))||Vr(A,t)&&Ei(A.prev,A,A.next)>0&&Ei(t.prev,t,t.next)>0)}function Ei(A,t,e){return(t.y-A.y)*(e.x-t.x)-(t.x-A.x)*(e.y-t.y)}function Vr(A,t){return A.x===t.x&&A.y===t.y}function Yg(A,t,e,i){let n=ir(Ei(A,t,e)),a=ir(Ei(A,t,i)),s=ir(Ei(e,i,A)),o=ir(Ei(e,i,t));return!!(n!==a&&s!==o||n===0&&er(A,e,t)||a===0&&er(A,i,t)||s===0&&er(e,A,i)||o===0&&er(e,t,i))}function er(A,t,e){return t.x<=Math.max(A.x,e.x)&&t.x>=Math.min(A.x,e.x)&&t.y<=Math.max(A.y,e.y)&&t.y>=Math.min(A.y,e.y)}function ir(A){return A>0?1:A<0?-1:0}function BS(A,t){let e=A;do{if(e.i!==A.i&&e.next.i!==A.i&&e.i!==t.i&&e.next.i!==t.i&&Yg(e,e.next,A,t))return!0;e=e.next}while(e!==A);return!1}function co(A,t){return Ei(A.prev,A,A.next)<0?Ei(A,t,A.next)>=0&&Ei(A,A.prev,t)>=0:Ei(A,t,A.prev)<0||Ei(A,A.next,t)<0}function xS(A,t){let e=A,i=!1,n=(A.x+t.x)/2,a=(A.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&n<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==A);return i}function Kg(A,t){let e=new _l(A.i,A.x,A.y),i=new _l(t.i,t.x,t.y),n=A.next,a=t.prev;return A.next=t,t.prev=A,e.next=n,n.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function $m(A,t,e,i){let n=new _l(A,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function lo(A){A.next.prev=A.prev,A.prev.next=A.next,A.prevZ&&(A.prevZ.nextZ=A.nextZ),A.nextZ&&(A.nextZ.prevZ=A.prevZ)}function _l(A,t,e){this.i=A,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yS(A,t,e,i){let n=0;for(let a=t,s=e-i;a<e;a+=i)n+=(A[s]-A[a])*(A[a+1]+A[s+1]),s=a;return n}var vs=class A{static area(t){let e=t.length,i=0;for(let n=e-1,a=0;a<e;n=a++)i+=t[n].x*t[a].y-t[a].x*t[n].y;return i*.5}static isClockWise(t){return A.area(t)<0}static triangulateShape(t,e){let i=[],n=[],a=[];tg(t),eg(i,t);let s=t.length;e.forEach(tg);for(let r=0;r<e.length;r++)n.push(s),s+=e[r].length,eg(i,e[r]);let o=oS.triangulate(i,n);for(let r=0;r<o.length;r+=3)a.push(o.slice(r,r+3));return a}};function tg(A){let t=A.length;t>2&&A[t-1].equals(A[0])&&A.pop()}function eg(A,t){for(let e=0;e<t.length;e++)A.push(t[e].x),A.push(t[e].y)}var Hn=class A extends Fi{constructor(t=new En([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],a=[],s=[],o=0,r=0;if(Array.isArray(t)===!1)c(t);else for(let p=0;p<t.length;p++)c(t[p]),this.addGroup(o,r,p),o+=r,r=0;this.setIndex(i),this.setAttribute("position",new ri(n,3)),this.setAttribute("normal",new ri(a,3)),this.setAttribute("uv",new ri(s,2));function c(p){let h=n.length/3,m=p.extractPoints(e),g=m.shape,u=m.holes;vs.isClockWise(g)===!1&&(g=g.reverse());for(let I=0,M=u.length;I<M;I++){let C=u[I];vs.isClockWise(C)===!0&&(u[I]=C.reverse())}let x=vs.triangulateShape(g,u);for(let I=0,M=u.length;I<M;I++){let C=u[I];g=g.concat(C)}for(let I=0,M=g.length;I<M;I++){let C=g[I];n.push(C.x,C.y,0),a.push(0,0,1),s.push(C.x,C.y)}for(let I=0,M=x.length;I<M;I++){let C=x[I],R=C[0]+h,G=C[1]+h,v=C[2]+h;i.push(R,G,v),r+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return GS(e,t)}static fromJSON(t,e){let i=[];for(let n=0,a=t.shapes.length;n<a;n++){let s=e[t.shapes[n]];i.push(s)}return new A(i,t.curveSegments)}};function GS(A,t){if(t.shapes=[],Array.isArray(A))for(let e=0,i=A.length;e<i;e++){let n=A[e];t.shapes.push(n.uuid)}else t.shapes.push(A.uuid);return t}var Sa=class A extends Fi{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let r=Math.min(s+o,Math.PI),c=0,p=[],h=new w,m=new w,g=[],u=[],x=[],I=[];for(let M=0;M<=i;M++){let C=[],R=M/i,G=0;M===0&&s===0?G=.5/e:M===i&&r===Math.PI&&(G=-.5/e);for(let v=0;v<=e;v++){let D=v/e;h.x=-t*Math.cos(n+D*a)*Math.sin(s+R*o),h.y=t*Math.cos(s+R*o),h.z=t*Math.sin(n+D*a)*Math.sin(s+R*o),u.push(h.x,h.y,h.z),m.copy(h).normalize(),x.push(m.x,m.y,m.z),I.push(D+G,1-R),C.push(c++)}p.push(C)}for(let M=0;M<i;M++)for(let C=0;C<e;C++){let R=p[M][C+1],G=p[M][C],v=p[M+1][C],D=p[M+1][C+1];(M!==0||s>0)&&g.push(R,G,D),(M!==i-1||r<Math.PI)&&g.push(G,v,D)}this.setIndex(g),this.setAttribute("position",new ri(u,3)),this.setAttribute("normal",new ri(x,3)),this.setAttribute("uv",new ri(I,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var po=class A extends Fi{constructor(t=1,e=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let s=[],o=[],r=[],c=[],p=new w,h=new w,m=new w;for(let g=0;g<=i;g++)for(let u=0;u<=n;u++){let x=u/n*a,I=g/i*Math.PI*2;h.x=(t+e*Math.cos(I))*Math.cos(x),h.y=(t+e*Math.cos(I))*Math.sin(x),h.z=e*Math.sin(I),o.push(h.x,h.y,h.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),m.subVectors(h,p).normalize(),r.push(m.x,m.y,m.z),c.push(u/n),c.push(g/i)}for(let g=1;g<=i;g++)for(let u=1;u<=n;u++){let x=(n+1)*g+u-1,I=(n+1)*(g-1)+u-1,M=(n+1)*(g-1)+u,C=(n+1)*g+u;s.push(x,I,C),s.push(I,M,C)}this.setIndex(s),this.setAttribute("position",new ri(o,3)),this.setAttribute("normal",new ri(r,3)),this.setAttribute("uv",new ri(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $i=class extends sn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yp,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qA,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hs=class extends $i{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mo=class extends sn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yp,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qA,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ar(A,t,e){return!A||!e&&A.constructor===t?A:typeof t.BYTES_PER_ELEMENT=="number"?new t(A):Array.prototype.slice.call(A)}function US(A){return ArrayBuffer.isView(A)&&!(A instanceof DataView)}var Ms=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],a=e[i-1];i:{t:{let s;e:{A:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<a)break A;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=e[++i],t<n)break t}s=e.length;break e}if(!(t>=a)){let o=e[1];t<o&&(i=2,a=o);for(let r=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===r)break;if(n=a,a=e[--i-1],t>=a)break t}s=i,i=0;break e}break i}for(;i<s;){let o=i+s>>>1;t<e[o]?s=o:i=o+1}if(n=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=t*n;for(let s=0;s!==n;++s)e[s]=i[a+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends Ms{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xp,endingEnd:Xp}}intervalChanged_(t,e,i){let n=this.parameterPositions,a=t-2,s=t+1,o=n[a],r=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case _p:a=t,o=2*e-i;break;case $p:a=n.length-2,o=e+n[a]-n[a+1];break;default:a=t,o=i}if(r===void 0)switch(this.getSettings_().endingEnd){case _p:s=t,r=2*i-e;break;case $p:s=1,r=i+n[1]-n[0];break;default:s=t-1,r=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(r-i),this._offsetPrev=a*p,this._offsetNext=s*p}interpolate_(t,e,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,r=t*o,c=r-o,p=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,g=this._weightNext,u=(i-e)/(n-e),x=u*u,I=x*u,M=-m*I+2*m*x-m*u,C=(1+m)*I+(-1.5-2*m)*x+(-.5+m)*u+1,R=(-1-g)*I+(1.5+g)*x+.5*u,G=g*I-g*x;for(let v=0;v!==o;++v)a[v]=M*s[p+v]+C*s[c+v]+R*s[r+v]+G*s[h+v];return a}},tp=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,r=t*o,c=r-o,p=(i-e)/(n-e),h=1-p;for(let m=0;m!==o;++m)a[m]=s[c+m]*h+s[r+m]*p;return a}},ep=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},vA=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ep(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<t;)++a;for(;s!==-1&&i[s]>e;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==a;o++){let r=i[o];if(typeof r=="number"&&isNaN(r)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,r),t=!1;break}if(s!==null&&s>r){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,r,s),t=!1;break}s=r}if(n!==void 0&&US(n))for(let o=0,r=n.length;o!==r;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===pc,a=t.length-1,s=1;for(let o=1;o<a;++o){let r=!1,c=t[o],p=t[o+1];if(c!==p&&(o!==1||c!==t[0]))if(n)r=!0;else{let h=o*i,m=h-i,g=h+i;for(let u=0;u!==i;++u){let x=e[h+u];if(x!==e[m+u]||x!==e[g+u]){r=!0;break}}}if(r){if(o!==s){t[s]=t[o];let h=o*i,m=s*i;for(let g=0;g!==i;++g)e[m+g]=e[h+g]}++s}}if(a>0){t[s]=t[a];for(let o=a*i,r=s*i,c=0;c!==i;++c)e[r+c]=e[o+c];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};vA.prototype.TimeBufferType=Float32Array;vA.prototype.ValueBufferType=Float32Array;vA.prototype.DefaultInterpolation=El;var da=class extends vA{constructor(t,e,i){super(t,e,i)}};da.prototype.ValueTypeName="bool";da.prototype.ValueBufferType=Array;da.prototype.DefaultInterpolation=lr;da.prototype.InterpolantFactoryMethodLinear=void 0;da.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends vA{};ip.prototype.ValueTypeName="color";var Ap=class extends vA{};Ap.prototype.ValueTypeName="number";var np=class extends Ms{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,r=(i-e)/(n-e),c=t*o;for(let p=c+o;c!==p;c+=4)uA.slerpFlat(a,0,s,c-o,s,c,r);return a}},Cr=class extends vA{InterpolantFactoryMethodLinear(t){return new np(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends vA{constructor(t,e,i){super(t,e,i)}};Ba.prototype.ValueTypeName="string";Ba.prototype.ValueBufferType=Array;Ba.prototype.DefaultInterpolation=lr;Ba.prototype.InterpolantFactoryMethodLinear=void 0;Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends vA{};ap.prototype.ValueTypeName="vector";var sp=class{constructor(t,e,i){let n=this,a=!1,s=0,o=0,r,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(p){o++,a===!1&&n.onStart!==void 0&&n.onStart(p,s,o),a=!0},this.itemEnd=function(p){s++,n.onProgress!==void 0&&n.onProgress(p,s,o),s===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(p){n.onError!==void 0&&n.onError(p)},this.resolveURL=function(p){return r?r(p):p},this.setURLModifier=function(p){return r=p,this},this.addHandler=function(p,h){return c.push(p,h),this},this.removeHandler=function(p){let h=c.indexOf(p);return h!==-1&&c.splice(h,2),this},this.getHandler=function(p){for(let h=0,m=c.length;h<m;h+=2){let g=c[h],u=c[h+1];if(g.global&&(g.lastIndex=0),g.test(p))return u}return null}}},RS=new sp,op=class{constructor(t){this.manager=t!==void 0?t:RS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};op.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends bi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dr=class extends go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bc=new oi,ig=new w,Ag=new w,Nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new oi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ig.setFromMatrixPosition(t.matrixWorld),e.position.copy(ig),Ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ag),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ng=new oi,bs=new w,zc=new w,rp=class extends Nr{constructor(){super(new Ji(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new mi(2,1,1,1),new mi(0,1,1,1),new mi(3,1,1,1),new mi(1,1,1,1),new mi(3,0,1,1),new mi(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),i.position.copy(bs),zc.copy(i.position),zc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zc),i.updateMatrixWorld(),n.makeTranslation(-bs.x,-bs.y,-bs.z),ng.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ng)}},Wr=class extends go{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new rp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cp=class extends Nr{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ag(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ag();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ag(){return performance.now()}var Qp="\\[\\]\\.:\\/",QS=new RegExp("["+Qp+"]","g"),Ep="[^"+Qp+"]",ES="[^"+Qp.replace("\\.","")+"]",FS=/((?:WC+[\/:])*)/.source.replace("WC",Ep),YS=/(WCOD+)?/.source.replace("WCOD",ES),KS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ep),CS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ep),DS=new RegExp("^"+FS+YS+KS+CS+"$"),NS=["material","materials","bones","map"],lp=class{constructor(t,e,i){let n=i||Ri.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ri=class A{constructor(t,e,i){this.path=e,this.parsedPath=i||A.parseTrackName(e),this.node=A.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new A.Composite(t,e,i):new A(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(QS,"")}static parseTrackName(t){let e=DS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);NS.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===e||o.uuid===e)return o;let r=i(o.children);if(r)return r}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,a=e.propertyIndex;if(t||(t=A.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let r=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}r=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(r=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(r=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[r],this.setValue=this.SetterByBindingTypeAndVersioning[r][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ri.Composite=lp;Ri.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ri.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ri.prototype.GetterByBindingType=[Ri.prototype._getValue_direct,Ri.prototype._getValue_array,Ri.prototype._getValue_arrayElement,Ri.prototype._getValue_toArray];Ri.prototype.SetterByBindingTypeAndVersioning=[[Ri.prototype._setValue_direct,Ri.prototype._setValue_direct_setNeedsUpdate,Ri.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ri.prototype._setValue_array,Ri.prototype._setValue_array_setNeedsUpdate,Ri.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ri.prototype._setValue_arrayElement,Ri.prototype._setValue_arrayElement_setNeedsUpdate,Ri.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ri.prototype._setValue_fromArray,Ri.prototype._setValue_fromArray_setNeedsUpdate,Ri.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var sg=new oi,wr=class{constructor(t,e,i=0,n=1/0){this.ray=new ps(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sg),this}intersectObject(t,e=!0,i=[]){return pp(t,this,i,e),i.sort(og),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)pp(t[n],this,i,e);return i.sort(og),i}};function og(A,t){return A.distance-t.distance}function pp(A,t,e,i){let n=!0;if(A.layers.test(t.layers)&&A.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let a=A.children;for(let s=0,o=a.length;s<o;s++)pp(a[s],t,e,!0)}}var ho=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(wi(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Or=class extends Rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mp);var Cg={type:"change"},Yp={type:"start"},Ng={type:"end"},Lr=new ps,Dg=new rA,TS=Math.cos(70*Mo.DEG2RAD),Li=new w,kA=2*Math.PI,di={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fp=1e-6,fr=class extends Or{constructor(t,e=null){super(t,e),this.state=di.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xa.ROTATE,MIDDLE:xa.DOLLY,RIGHT:xa.PAN},this.touches={ONE:ya.ROTATE,TWO:ya.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new uA,this._lastTargetPosition=new w,this._quat=new uA().setFromUnitVectors(t.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ho,this._sphericalDelta=new ho,this._scale=1,this._panOffset=new w,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new w,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wS.bind(this),this._onPointerDown=jS.bind(this),this._onPointerUp=OS.bind(this),this._onContextMenu=fS.bind(this),this._onMouseWheel=bS.bind(this),this._onKeyDown=zS.bind(this),this._onTouchStart=VS.bind(this),this._onTouchMove=LS.bind(this),this._onMouseDown=ZS.bind(this),this._onMouseMove=JS.bind(this),this._interceptControlDown=HS.bind(this),this._interceptControlUp=qS.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cg),this.update(),this.state=di.NONE}update(t=null){let e=this.object.position;Li.copy(e).sub(this.target),Li.applyQuaternion(this._quat),this._spherical.setFromVector3(Li),this.autoRotate&&this.state===di.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=kA:i>Math.PI&&(i-=kA),n<-Math.PI?n+=kA:n>Math.PI&&(n-=kA),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Li.setFromSpherical(this._spherical),Li.applyQuaternion(this._quatInverse),e.copy(this.target).add(Li),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Li.length();s=this._clampDistance(o*this._scale);let r=o-s;this.object.position.addScaledVector(this._dollyDirection,r),this.object.updateMatrixWorld(),a=!!r}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=r!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Li.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Lr.origin.copy(this.object.position),Lr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lr.direction))<TS?this.object.lookAt(this.target):(Dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lr.intersectPlane(Dg,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Fp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fp||this._lastTargetPosition.distanceToSquared(this.target)>Fp?(this.dispatchEvent(Cg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?kA/60*this.autoRotateSpeed*t:kA/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Li.setFromMatrixColumn(e,0),Li.multiplyScalar(-t),this._panOffset.add(Li)}_panUp(t,e){this.screenSpacePanning===!0?Li.setFromMatrixColumn(e,1):(Li.setFromMatrixColumn(e,0),Li.crossVectors(this.object.up,Li)),Li.multiplyScalar(t),this._panOffset.add(Li)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Li.copy(n).sub(this.target);let a=Li.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,s=i.width,o=i.height;this._mouse.x=n/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(kA*this._rotateDelta.x/e.clientHeight),this._rotateUp(kA*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(kA*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-kA*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(kA*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-kA*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(kA*this._rotateDelta.x/e.clientHeight),this._rotateUp(kA*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function jS(A){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(A.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(A)&&(this._addPointer(A),A.pointerType==="touch"?this._onTouchStart(A):this._onMouseDown(A)))}function wS(A){this.enabled!==!1&&(A.pointerType==="touch"?this._onTouchMove(A):this._onMouseMove(A))}function OS(A){switch(this._removePointer(A),this._pointers.length){case 0:this.domElement.releasePointerCapture(A.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ng),this.state=di.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ZS(A){let t;switch(A.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(A),this.state=di.DOLLY;break;case xa.ROTATE:if(A.ctrlKey||A.metaKey||A.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(A),this.state=di.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(A),this.state=di.ROTATE}break;case xa.PAN:if(A.ctrlKey||A.metaKey||A.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(A),this.state=di.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(A),this.state=di.PAN}break;default:this.state=di.NONE}this.state!==di.NONE&&this.dispatchEvent(Yp)}function JS(A){switch(this.state){case di.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(A);break;case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(A);break;case di.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(A);break}}function bS(A){this.enabled===!1||this.enableZoom===!1||this.state!==di.NONE||(A.preventDefault(),this.dispatchEvent(Yp),this._handleMouseWheel(this._customWheelEvent(A)),this.dispatchEvent(Ng))}function zS(A){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(A)}function VS(A){switch(this._trackPointer(A),this._pointers.length){case 1:switch(this.touches.ONE){case ya.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(A),this.state=di.TOUCH_ROTATE;break;case ya.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(A),this.state=di.TOUCH_PAN;break;default:this.state=di.NONE}break;case 2:switch(this.touches.TWO){case ya.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(A),this.state=di.TOUCH_DOLLY_PAN;break;case ya.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(A),this.state=di.TOUCH_DOLLY_ROTATE;break;default:this.state=di.NONE}break;default:this.state=di.NONE}this.state!==di.NONE&&this.dispatchEvent(Yp)}function LS(A){switch(this._trackPointer(A),this.state){case di.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(A),this.update();break;case di.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(A),this.update();break;case di.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(A),this.update();break;case di.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(A),this.update();break;default:this.state=di.NONE}}function fS(A){this.enabled!==!1&&A.preventDefault()}function HS(A){A.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qS(A){A.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var uo=new w;function wA(A,t,e,i,n,a){let s=2*Math.PI*n/4,o=Math.max(a-2*n,0),r=Math.PI/4;uo.copy(t),uo[i]=0,uo.normalize();let c=.5*s/(s+o),p=1-uo.angleTo(A)/r;return Math.sign(uo[e])===1?p*c:o/(s+o)+c+c*(1-p)}var ko=class extends vi{constructor(t=1,e=1,i=1,n=2,a=.1){if(n=n*2+1,a=Math.min(t/2,e/2,i/2,a),super(1,1,1,n,n,n),n===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let o=new w,r=new w,c=new w(t,e,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,g=p.length/6,u=new w,x=.5/n;for(let I=0,M=0;I<p.length;I+=3,M+=2)switch(o.fromArray(p,I),r.copy(o),r.x-=Math.sign(r.x)*x,r.y-=Math.sign(r.y)*x,r.z-=Math.sign(r.z)*x,r.normalize(),p[I+0]=c.x*Math.sign(o.x)+r.x*a,p[I+1]=c.y*Math.sign(o.y)+r.y*a,p[I+2]=c.z*Math.sign(o.z)+r.z*a,h[I+0]=r.x,h[I+1]=r.y,h[I+2]=r.z,Math.floor(I/g)){case 0:u.set(1,0,0),m[M+0]=wA(u,r,"z","y",a,i),m[M+1]=1-wA(u,r,"y","z",a,e);break;case 1:u.set(-1,0,0),m[M+0]=1-wA(u,r,"z","y",a,i),m[M+1]=1-wA(u,r,"y","z",a,e);break;case 2:u.set(0,1,0),m[M+0]=1-wA(u,r,"x","z",a,t),m[M+1]=wA(u,r,"z","x",a,i);break;case 3:u.set(0,-1,0),m[M+0]=1-wA(u,r,"x","z",a,t),m[M+1]=1-wA(u,r,"z","x",a,i);break;case 4:u.set(0,0,1),m[M+0]=1-wA(u,r,"x","y",a,t),m[M+1]=1-wA(u,r,"y","x",a,e);break;case 5:u.set(0,0,-1),m[M+0]=wA(u,r,"x","y",a,t),m[M+1]=1-wA(u,r,"y","x",a,e);break}}};function Tg(A,t=!1){let e=A[0].index!==null,i=new Set(Object.keys(A[0].attributes)),n=new Set(Object.keys(A[0].morphAttributes)),a={},s={},o=A[0].morphTargetsRelative,r=new Fi,c=0;for(let p=0;p<A.length;++p){let h=A[p],m=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.attributes[g]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.morphAttributes[g])}if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;r.addGroup(c,g,p),c+=g}}if(e){let p=0,h=[];for(let m=0;m<A.length;++m){let g=A[m].index;for(let u=0;u<g.count;++u)h.push(g.getX(u)+p);p+=A[m].attributes.position.count}r.setIndex(h)}for(let p in a){let h=Wg(a[p]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;r.setAttribute(p,h)}for(let p in s){let h=s[p][0].length;if(h===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[p]=[];for(let m=0;m<h;++m){let g=[];for(let x=0;x<s[p].length;++x)g.push(s[p][x][m]);let u=Wg(g);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;r.morphAttributes[p].push(u)}}return r}function Wg(A){let t,e,i,n=-1,a=0;for(let c=0;c<A.length;++c){let p=A[c];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=p.normalized),i!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=p.gpuType),n!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.count*e}let s=new t(a),o=new Ci(s,e,i),r=0;for(let c=0;c<A.length;++c){let p=A[c];if(p.isInterleavedBufferAttribute){let h=r/e;for(let m=0,g=p.count;m<g;m++)for(let u=0;u<e;u++){let x=p.getComponent(m,u);o.setComponent(m+h,u,x)}}else s.set(p.array,r);r+=p.count*e}return n!==void 0&&(o.gpuType=n),o}var Hr=class extends Be{constructor(t,e={}){super(t),this.isWater=!0;let i=this,n=e.textureWidth!==void 0?e.textureWidth:512,a=e.textureHeight!==void 0?e.textureHeight:512,s=e.clipBias!==void 0?e.clipBias:0,o=e.alpha!==void 0?e.alpha:1,r=e.time!==void 0?e.time:0,c=e.waterNormals!==void 0?e.waterNormals:null,p=e.sunDirection!==void 0?e.sunDirection:new w(.70707,.70707,0),h=new De(e.sunColor!==void 0?e.sunColor:16777215),m=new De(e.waterColor!==void 0?e.waterColor:8355711),g=e.eye!==void 0?e.eye:new w(0,0,0),u=e.distortionScale!==void 0?e.distortionScale:20,x=e.side!==void 0?e.side:WA,I=e.fog!==void 0?e.fog:!1,M=new rA,C=new w,R=new w,G=new w,v=new oi,D=new w(0,0,-1),z=new mi,Z=new w,E=new w,U=new mi,T=new oi,$=new Ji,ct=new RA(n,a),at={name:"MirrorShader",uniforms:br.merge([Lt.fog,Lt.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new oi},sunColor:{value:new De(8355711)},sunDirection:{value:new w(.70707,.70707,0)},eye:{value:new w},waterColor:{value:new De(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},Gt=new TA({name:at.name,uniforms:br.clone(at.uniforms),vertexShader:at.vertexShader,fragmentShader:at.fragmentShader,lights:!0,side:x,fog:I});Gt.uniforms.mirrorSampler.value=ct.texture,Gt.uniforms.textureMatrix.value=T,Gt.uniforms.alpha.value=o,Gt.uniforms.time.value=r,Gt.uniforms.normalSampler.value=c,Gt.uniforms.sunColor.value=h,Gt.uniforms.waterColor.value=m,Gt.uniforms.sunDirection.value=p,Gt.uniforms.distortionScale.value=u,Gt.uniforms.eye.value=g,i.material=Gt,i.onBeforeRender=function(et,Yt,nt){if(R.setFromMatrixPosition(i.matrixWorld),G.setFromMatrixPosition(nt.matrixWorld),v.extractRotation(i.matrixWorld),C.set(0,0,1),C.applyMatrix4(v),Z.subVectors(R,G),Z.dot(C)>0)return;Z.reflect(C).negate(),Z.add(R),v.extractRotation(nt.matrixWorld),D.set(0,0,-1),D.applyMatrix4(v),D.add(G),E.subVectors(R,D),E.reflect(C).negate(),E.add(R),$.position.copy(Z),$.up.set(0,1,0),$.up.applyMatrix4(v),$.up.reflect(C),$.lookAt(E),$.far=nt.far,$.updateMatrixWorld(),$.projectionMatrix.copy(nt.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply($.projectionMatrix),T.multiply($.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(C,R),M.applyMatrix4($.matrixWorldInverse),z.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let wt=$.projectionMatrix;U.x=(Math.sign(z.x)+wt.elements[8])/wt.elements[0],U.y=(Math.sign(z.y)+wt.elements[9])/wt.elements[5],U.z=-1,U.w=(1+wt.elements[10])/wt.elements[14],z.multiplyScalar(2/z.dot(U)),wt.elements[2]=z.x,wt.elements[6]=z.y,wt.elements[10]=z.z+1-s,wt.elements[14]=z.w,g.setFromMatrixPosition(nt.matrixWorld);let It=et.getRenderTarget(),K=et.xr.enabled,Pe=et.shadowMap.autoUpdate;i.visible=!1,et.xr.enabled=!1,et.shadowMap.autoUpdate=!1,et.setRenderTarget(ct),et.state.buffers.depth.setMask(!0),et.autoClear===!1&&et.clear(),et.render(Yt,$),i.visible=!0,et.xr.enabled=K,et.shadowMap.autoUpdate=Pe,et.setRenderTarget(It);let hi=nt.viewport;hi!==void 0&&et.state.viewport(hi)}}};
return{Scene:yr,Camera:Ji,Renderer:Br,Orbit:fr,Mesh:Be,Geometry:Fi,Attribute:Ci,Std:$i,Basic:ka,Color:De,Hemi:Dr,Dir:Tr,Texture:nA,CanvasTexture:on,Fog:xr,Group:GA,Vector3:w,SRGB:Di,Equirect:rs,Tone:Mp,Soft:gp,Plane:Yi,Circle:fn}})();
