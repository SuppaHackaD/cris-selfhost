(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function Ih(t,e){const n=Object.create(null),i=t.split(",");for(let s=0;s<i.length;s++)n[i[s]]=!0;return e?s=>!!n[s.toLowerCase()]:s=>!!n[s]}const $e={},As=[],dn=()=>{},n0=()=>!1,i0=/^on[^a-z]/,yl=t=>i0.test(t),Ch=t=>t.startsWith("onUpdate:"),Ge=Object.assign,kh=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},s0=Object.prototype.hasOwnProperty,Ce=(t,e)=>s0.call(t,e),re=Array.isArray,xs=t=>bo(t)==="[object Map]",Mg=t=>bo(t)==="[object Set]",r0=t=>bo(t)==="[object RegExp]",de=t=>typeof t=="function",Be=t=>typeof t=="string",_l=t=>typeof t=="symbol",Fe=t=>t!==null&&typeof t=="object",$g=t=>(Fe(t)||de(t))&&de(t.then)&&de(t.catch),Vg=Object.prototype.toString,bo=t=>Vg.call(t),o0=t=>bo(t).slice(8,-1),Fg=t=>bo(t)==="[object Object]",Sh=t=>Be(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,ya=Ih(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),wl=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},a0=/-(\w)/g,gn=wl(t=>t.replace(a0,(e,n)=>n?n.toUpperCase():"")),l0=/\B([A-Z])/g,ds=wl(t=>t.replace(l0,"-$1").toLowerCase()),bl=wl(t=>t.charAt(0).toUpperCase()+t.slice(1)),_a=wl(t=>t?`on${bl(t)}`:""),rs=(t,e)=>!Object.is(t,e),qs=(t,e)=>{for(let n=0;n<t.length;n++)t[n](e)},La=(t,e,n)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,value:n})},mu=t=>{const e=parseFloat(t);return isNaN(e)?t:e},c0=t=>{const e=Be(t)?Number(t):NaN;return isNaN(e)?t:e};let wf;const gu=()=>wf||(wf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function fn(t){if(re(t)){const e={};for(let n=0;n<t.length;n++){const i=t[n],s=Be(i)?f0(i):fn(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Be(t)||Fe(t))return t}const u0=/;(?![^(]*\))/g,h0=/:([^]+)/,d0=/\/\*[^]*?\*\//g;function f0(t){const e={};return t.replace(d0,"").split(u0).forEach(n=>{if(n){const i=n.split(h0);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Le(t){let e="";if(Be(t))e=t;else if(re(t))for(let n=0;n<t.length;n++){const i=Le(t[n]);i&&(e+=i+" ")}else if(Fe(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}function p0(t){if(!t)return null;let{class:e,style:n}=t;return e&&!Be(e)&&(t.class=Le(e)),n&&(t.style=fn(n)),t}const m0="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",g0=Ih(m0);function Ug(t){return!!t||t===""}const pi=t=>Be(t)?t:t==null?"":re(t)||Fe(t)&&(t.toString===Vg||!de(t.toString))?JSON.stringify(t,Bg,2):String(t),Bg=(t,e)=>e&&e.__v_isRef?Bg(t,e.value):xs(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,s])=>(n[`${i} =>`]=s,n),{})}:Mg(e)?{[`Set(${e.size})`]:[...e.values()]}:Fe(e)&&!re(e)&&!Fg(e)?String(e):e;let Ft;class v0{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=Ft,!e&&Ft&&(this.index=(Ft.scopes||(Ft.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){const n=Ft;try{return Ft=this,e()}finally{Ft=n}}}on(){Ft=this}off(){Ft=this.parent}stop(e){if(this._active){let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.scopes)for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0,this._active=!1}}}function y0(t,e=Ft){e&&e.active&&e.effects.push(t)}function Hg(){return Ft}function _0(t){Ft&&Ft.cleanups.push(t)}const Ah=t=>{const e=new Set(t);return e.w=0,e.n=0,e},zg=t=>(t.w&bi)>0,jg=t=>(t.n&bi)>0,w0=({deps:t})=>{if(t.length)for(let e=0;e<t.length;e++)t[e].w|=bi},b0=t=>{const{deps:e}=t;if(e.length){let n=0;for(let i=0;i<e.length;i++){const s=e[i];zg(s)&&!jg(s)?s.delete(t):e[n++]=s,s.w&=~bi,s.n&=~bi}e.length=n}},Na=new WeakMap;let Ir=0,bi=1;const vu=30;let tn;const Zi=Symbol(""),yu=Symbol("");class xh{constructor(e,n=null,i){this.fn=e,this.scheduler=n,this.active=!0,this.deps=[],this.parent=void 0,y0(this,i)}run(){if(!this.active)return this.fn();let e=tn,n=mi;for(;e;){if(e===this)return;e=e.parent}try{return this.parent=tn,tn=this,mi=!0,bi=1<<++Ir,Ir<=vu?w0(this):bf(this),this.fn()}finally{Ir<=vu&&b0(this),bi=1<<--Ir,tn=this.parent,mi=n,this.parent=void 0,this.deferStop&&this.stop()}}stop(){tn===this?this.deferStop=!0:this.active&&(bf(this),this.onStop&&this.onStop(),this.active=!1)}}function bf(t){const{deps:e}=t;if(e.length){for(let n=0;n<e.length;n++)e[n].delete(t);e.length=0}}let mi=!0;const Wg=[];function ar(){Wg.push(mi),mi=!1}function lr(){const t=Wg.pop();mi=t===void 0?!0:t}function Mt(t,e,n){if(mi&&tn){let i=Na.get(t);i||Na.set(t,i=new Map);let s=i.get(n);s||i.set(n,s=Ah()),Kg(s)}}function Kg(t,e){let n=!1;Ir<=vu?jg(t)||(t.n|=bi,n=!zg(t)):n=!t.has(tn),n&&(t.add(tn),tn.deps.push(t))}function An(t,e,n,i,s,r){const o=Na.get(t);if(!o)return;let a=[];if(e==="clear")a=[...o.values()];else if(n==="length"&&re(t)){const l=Number(i);o.forEach((c,u)=>{(u==="length"||!_l(u)&&u>=l)&&a.push(c)})}else switch(n!==void 0&&a.push(o.get(n)),e){case"add":re(t)?Sh(n)&&a.push(o.get("length")):(a.push(o.get(Zi)),xs(t)&&a.push(o.get(yu)));break;case"delete":re(t)||(a.push(o.get(Zi)),xs(t)&&a.push(o.get(yu)));break;case"set":xs(t)&&a.push(o.get(Zi));break}if(a.length===1)a[0]&&_u(a[0]);else{const l=[];for(const c of a)c&&l.push(...c);_u(Ah(l))}}function _u(t,e){const n=re(t)?t:[...t];for(const i of n)i.computed&&Ef(i);for(const i of n)i.computed||Ef(i)}function Ef(t,e){(t!==tn||t.allowRecurse)&&(t.scheduler?t.scheduler():t.run())}function E0(t,e){var n;return(n=Na.get(t))==null?void 0:n.get(e)}const T0=Ih("__proto__,__v_isRef,__isVue"),Gg=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(_l)),Tf=I0();function I0(){const t={};return["includes","indexOf","lastIndexOf"].forEach(e=>{t[e]=function(...n){const i=Te(this);for(let r=0,o=this.length;r<o;r++)Mt(i,"get",r+"");const s=i[e](...n);return s===-1||s===!1?i[e](...n.map(Te)):s}}),["push","pop","shift","unshift","splice"].forEach(e=>{t[e]=function(...n){ar();const i=Te(this)[e].apply(this,n);return lr(),i}}),t}function C0(t){const e=Te(this);return Mt(e,"has",t),e.hasOwnProperty(t)}class Qg{constructor(e=!1,n=!1){this._isReadonly=e,this._shallow=n}get(e,n,i){const s=this._isReadonly,r=this._shallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return r;if(n==="__v_raw"&&i===(s?r?$0:Zg:r?Jg:Xg).get(e))return e;const o=re(e);if(!s){if(o&&Ce(Tf,n))return Reflect.get(Tf,n,i);if(n==="hasOwnProperty")return C0}const a=Reflect.get(e,n,i);return(_l(n)?Gg.has(n):T0(n))||(s||Mt(e,"get",n),r)?a:ct(a)?o&&Sh(n)?a:a.value:Fe(a)?s?ev(a):Bn(a):a}}class Yg extends Qg{constructor(e=!1){super(!1,e)}set(e,n,i,s){let r=e[n];if(Fs(r)&&ct(r)&&!ct(i))return!1;if(!this._shallow&&(!Da(i)&&!Fs(i)&&(r=Te(r),i=Te(i)),!re(e)&&ct(r)&&!ct(i)))return r.value=i,!0;const o=re(e)&&Sh(n)?Number(n)<e.length:Ce(e,n),a=Reflect.set(e,n,i,s);return e===Te(s)&&(o?rs(i,r)&&An(e,"set",n,i):An(e,"add",n,i)),a}deleteProperty(e,n){const i=Ce(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&i&&An(e,"delete",n,void 0),s}has(e,n){const i=Reflect.has(e,n);return(!_l(n)||!Gg.has(n))&&Mt(e,"has",n),i}ownKeys(e){return Mt(e,"iterate",re(e)?"length":Zi),Reflect.ownKeys(e)}}class k0 extends Qg{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const S0=new Yg,A0=new k0,x0=new Yg(!0),qh=t=>t,El=t=>Reflect.getPrototypeOf(t);function Xo(t,e,n=!1,i=!1){t=t.__v_raw;const s=Te(t),r=Te(e);n||(rs(e,r)&&Mt(s,"get",e),Mt(s,"get",r));const{has:o}=El(s),a=i?qh:n?Oh:Gr;if(o.call(s,e))return a(t.get(e));if(o.call(s,r))return a(t.get(r));t!==s&&t.get(e)}function Jo(t,e=!1){const n=this.__v_raw,i=Te(n),s=Te(t);return e||(rs(t,s)&&Mt(i,"has",t),Mt(i,"has",s)),t===s?n.has(t):n.has(t)||n.has(s)}function Zo(t,e=!1){return t=t.__v_raw,!e&&Mt(Te(t),"iterate",Zi),Reflect.get(t,"size",t)}function If(t){t=Te(t);const e=Te(this);return El(e).has.call(e,t)||(e.add(t),An(e,"add",t,t)),this}function Cf(t,e){e=Te(e);const n=Te(this),{has:i,get:s}=El(n);let r=i.call(n,t);r||(t=Te(t),r=i.call(n,t));const o=s.call(n,t);return n.set(t,e),r?rs(e,o)&&An(n,"set",t,e):An(n,"add",t,e),this}function kf(t){const e=Te(this),{has:n,get:i}=El(e);let s=n.call(e,t);s||(t=Te(t),s=n.call(e,t)),i&&i.call(e,t);const r=e.delete(t);return s&&An(e,"delete",t,void 0),r}function Sf(){const t=Te(this),e=t.size!==0,n=t.clear();return e&&An(t,"clear",void 0,void 0),n}function ea(t,e){return function(i,s){const r=this,o=r.__v_raw,a=Te(o),l=e?qh:t?Oh:Gr;return!t&&Mt(a,"iterate",Zi),o.forEach((c,u)=>i.call(s,l(c),l(u),r))}}function ta(t,e,n){return function(...i){const s=this.__v_raw,r=Te(s),o=xs(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=s[t](...i),u=n?qh:e?Oh:Gr;return!e&&Mt(r,"iterate",l?yu:Zi),{next(){const{value:d,done:h}=c.next();return h?{value:d,done:h}:{value:a?[u(d[0]),u(d[1])]:u(d),done:h}},[Symbol.iterator](){return this}}}}function Jn(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function q0(){const t={get(r){return Xo(this,r)},get size(){return Zo(this)},has:Jo,add:If,set:Cf,delete:kf,clear:Sf,forEach:ea(!1,!1)},e={get(r){return Xo(this,r,!1,!0)},get size(){return Zo(this)},has:Jo,add:If,set:Cf,delete:kf,clear:Sf,forEach:ea(!1,!0)},n={get(r){return Xo(this,r,!0)},get size(){return Zo(this,!0)},has(r){return Jo.call(this,r,!0)},add:Jn("add"),set:Jn("set"),delete:Jn("delete"),clear:Jn("clear"),forEach:ea(!0,!1)},i={get(r){return Xo(this,r,!0,!0)},get size(){return Zo(this,!0)},has(r){return Jo.call(this,r,!0)},add:Jn("add"),set:Jn("set"),delete:Jn("delete"),clear:Jn("clear"),forEach:ea(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=ta(r,!1,!1),n[r]=ta(r,!0,!1),e[r]=ta(r,!1,!0),i[r]=ta(r,!0,!0)}),[t,n,e,i]}const[R0,P0,O0,L0]=q0();function Rh(t,e){const n=e?t?L0:O0:t?P0:R0;return(i,s,r)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?i:Reflect.get(Ce(n,s)&&s in i?n:i,s,r)}const N0={get:Rh(!1,!1)},D0={get:Rh(!1,!0)},M0={get:Rh(!0,!1)},Xg=new WeakMap,Jg=new WeakMap,Zg=new WeakMap,$0=new WeakMap;function V0(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function F0(t){return t.__v_skip||!Object.isExtensible(t)?0:V0(o0(t))}function Bn(t){return Fs(t)?t:Ph(t,!1,S0,N0,Xg)}function wu(t){return Ph(t,!1,x0,D0,Jg)}function ev(t){return Ph(t,!0,A0,M0,Zg)}function Ph(t,e,n,i,s){if(!Fe(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const r=s.get(t);if(r)return r;const o=F0(t);if(o===0)return t;const a=new Proxy(t,o===2?i:n);return s.set(t,a),a}function Rs(t){return Fs(t)?Rs(t.__v_raw):!!(t&&t.__v_isReactive)}function Fs(t){return!!(t&&t.__v_isReadonly)}function Da(t){return!!(t&&t.__v_isShallow)}function tv(t){return Rs(t)||Fs(t)}function Te(t){const e=t&&t.__v_raw;return e?Te(e):t}function nv(t){return La(t,"__v_skip",!0),t}const Gr=t=>Fe(t)?Bn(t):t,Oh=t=>Fe(t)?ev(t):t;function iv(t){mi&&tn&&(t=Te(t),Kg(t.dep||(t.dep=Ah())))}function sv(t,e){t=Te(t);const n=t.dep;n&&_u(n)}function ct(t){return!!(t&&t.__v_isRef===!0)}function ie(t){return rv(t,!1)}function U0(t){return rv(t,!0)}function rv(t,e){return ct(t)?t:new B0(t,e)}class B0{constructor(e,n){this.__v_isShallow=n,this.dep=void 0,this.__v_isRef=!0,this._rawValue=n?e:Te(e),this._value=n?e:Gr(e)}get value(){return iv(this),this._value}set value(e){const n=this.__v_isShallow||Da(e)||Fs(e);e=n?e:Te(e),rs(e,this._rawValue)&&(this._rawValue=e,this._value=n?e:Gr(e),sv(this))}}function Pt(t){return ct(t)?t.value:t}const H0={get:(t,e,n)=>Pt(Reflect.get(t,e,n)),set:(t,e,n,i)=>{const s=t[e];return ct(s)&&!ct(n)?(s.value=n,!0):Reflect.set(t,e,n,i)}};function ov(t){return Rs(t)?t:new Proxy(t,H0)}function z0(t){const e=re(t)?new Array(t.length):{};for(const n in t)e[n]=W0(t,n);return e}class j0{constructor(e,n,i){this._object=e,this._key=n,this._defaultValue=i,this.__v_isRef=!0}get value(){const e=this._object[this._key];return e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return E0(Te(this._object),this._key)}}function W0(t,e,n){const i=t[e];return ct(i)?i:new j0(t,e,n)}class K0{constructor(e,n,i,s){this._setter=n,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this._dirty=!0,this.effect=new xh(e,()=>{this._dirty||(this._dirty=!0,sv(this))}),this.effect.computed=this,this.effect.active=this._cacheable=!s,this.__v_isReadonly=i}get value(){const e=Te(this);return iv(e),(e._dirty||!e._cacheable)&&(e._dirty=!1,e._value=e.effect.run()),e._value}set value(e){this._setter(e)}}function G0(t,e,n=!1){let i,s;const r=de(t);return r?(i=t,s=dn):(i=t.get,s=t.set),new K0(i,s,r||!s,n)}function gi(t,e,n,i){let s;try{s=i?t(...i):t()}catch(r){Tl(r,e,n)}return s}function Gt(t,e,n,i){if(de(t)){const r=gi(t,e,n,i);return r&&$g(r)&&r.catch(o=>{Tl(o,e,n)}),r}const s=[];for(let r=0;r<t.length;r++)s.push(Gt(t[r],e,n,i));return s}function Tl(t,e,n,i=!0){const s=e?e.vnode:null;if(e){let r=e.parent;const o=e.proxy,a=n;for(;r;){const c=r.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](t,o,a)===!1)return}r=r.parent}const l=e.appContext.config.errorHandler;if(l){gi(l,null,10,[t,o,a]);return}}Q0(t,n,s,i)}function Q0(t,e,n,i=!0){console.error(t)}let Qr=!1,bu=!1;const bt=[];let un=0;const Ps=[];let Tn=null,Wi=0;const av=Promise.resolve();let Lh=null;function di(t){const e=Lh||av;return t?e.then(this?t.bind(this):t):e}function Y0(t){let e=un+1,n=bt.length;for(;e<n;){const i=e+n>>>1,s=bt[i],r=Yr(s);r<t||r===t&&s.pre?e=i+1:n=i}return e}function Nh(t){(!bt.length||!bt.includes(t,Qr&&t.allowRecurse?un+1:un))&&(t.id==null?bt.push(t):bt.splice(Y0(t.id),0,t),lv())}function lv(){!Qr&&!bu&&(bu=!0,Lh=av.then(uv))}function X0(t){const e=bt.indexOf(t);e>un&&bt.splice(e,1)}function J0(t){re(t)?Ps.push(...t):(!Tn||!Tn.includes(t,t.allowRecurse?Wi+1:Wi))&&Ps.push(t),lv()}function Af(t,e=Qr?un+1:0){for(;e<bt.length;e++){const n=bt[e];n&&n.pre&&(bt.splice(e,1),e--,n())}}function cv(t){if(Ps.length){const e=[...new Set(Ps)];if(Ps.length=0,Tn){Tn.push(...e);return}for(Tn=e,Tn.sort((n,i)=>Yr(n)-Yr(i)),Wi=0;Wi<Tn.length;Wi++)Tn[Wi]();Tn=null,Wi=0}}const Yr=t=>t.id==null?1/0:t.id,Z0=(t,e)=>{const n=Yr(t)-Yr(e);if(n===0){if(t.pre&&!e.pre)return-1;if(e.pre&&!t.pre)return 1}return n};function uv(t){bu=!1,Qr=!0,bt.sort(Z0);try{for(un=0;un<bt.length;un++){const e=bt[un];e&&e.active!==!1&&gi(e,null,14)}}finally{un=0,bt.length=0,cv(),Qr=!1,Lh=null,(bt.length||Ps.length)&&uv()}}function eE(t,e,...n){if(t.isUnmounted)return;const i=t.vnode.props||$e;let s=n;const r=e.startsWith("update:"),o=r&&e.slice(7);if(o&&o in i){const u=`${o==="modelValue"?"model":o}Modifiers`,{number:d,trim:h}=i[u]||$e;h&&(s=n.map(f=>Be(f)?f.trim():f)),d&&(s=n.map(mu))}let a,l=i[a=_a(e)]||i[a=_a(gn(e))];!l&&r&&(l=i[a=_a(ds(e))]),l&&Gt(l,t,6,s);const c=i[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Gt(c,t,6,s)}}function hv(t,e,n=!1){const i=e.emitsCache,s=i.get(t);if(s!==void 0)return s;const r=t.emits;let o={},a=!1;if(!de(t)){const l=c=>{const u=hv(c,e,!0);u&&(a=!0,Ge(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Fe(t)&&i.set(t,null),null):(re(r)?r.forEach(l=>o[l]=null):Ge(o,r),Fe(t)&&i.set(t,o),o)}function Il(t,e){return!t||!yl(e)?!1:(e=e.slice(2).replace(/Once$/,""),Ce(t,e[0].toLowerCase()+e.slice(1))||Ce(t,ds(e))||Ce(t,e))}let ut=null,Cl=null;function Ma(t){const e=ut;return ut=t,Cl=t&&t.type.__scopeId||null,e}function Si(t){Cl=t}function Ai(){Cl=null}const dv=t=>ze;function ze(t,e=ut,n){if(!e||t._n)return t;const i=(...s)=>{i._d&&Bf(-1);const r=Ma(e);let o;try{o=t(...s)}finally{Ma(r),i._d&&Bf(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Oc(t){const{type:e,vnode:n,proxy:i,withProxy:s,props:r,propsOptions:[o],slots:a,attrs:l,emit:c,render:u,renderCache:d,data:h,setupState:f,ctx:m,inheritAttrs:y}=t;let w,b;const v=Ma(t);try{if(n.shapeFlag&4){const _=s||i,x=_;w=cn(u.call(x,_,d,r,f,h,m)),b=l}else{const _=e;w=cn(_.length>1?_(r,{attrs:l,slots:a,emit:c}):_(r,null)),b=e.props?l:tE(l)}}catch(_){Lr.length=0,Tl(_,t,1),w=ye(Qt)}let E=w;if(b&&y!==!1){const _=Object.keys(b),{shapeFlag:x}=E;_.length&&x&7&&(o&&_.some(Ch)&&(b=nE(b,o)),E=On(E,b))}return n.dirs&&(E=On(E),E.dirs=E.dirs?E.dirs.concat(n.dirs):n.dirs),n.transition&&(E.transition=n.transition),w=E,Ma(v),w}const tE=t=>{let e;for(const n in t)(n==="class"||n==="style"||yl(n))&&((e||(e={}))[n]=t[n]);return e},nE=(t,e)=>{const n={};for(const i in t)(!Ch(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function iE(t,e,n){const{props:i,children:s,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?xf(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let d=0;d<u.length;d++){const h=u[d];if(o[h]!==i[h]&&!Il(c,h))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?xf(i,o,c):!0:!!o;return!1}function xf(t,e,n){const i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(e[r]!==t[r]&&!Il(n,r))return!0}return!1}function sE({vnode:t,parent:e},n){for(;e&&e.subTree===t;)(t=e.vnode).el=n,e=e.parent}const Dh="components",rE="directives";function Pn(t,e){return Mh(Dh,t,!0,e)||t}const fv=Symbol.for("v-ndc");function $a(t){return Be(t)?Mh(Dh,t,!1)||t:t||fv}function zD(t){return Mh(rE,t)}function Mh(t,e,n=!0,i=!1){const s=ut||it;if(s){const r=s.type;if(t===Dh){const a=Su(r,!1);if(a&&(a===e||a===gn(e)||a===bl(gn(e))))return r}const o=qf(s[t]||r[t],e)||qf(s.appContext[t],e);return!o&&i?r:o}}function qf(t,e){return t&&(t[e]||t[gn(e)]||t[bl(gn(e))])}const pv=t=>t.__isSuspense;function oE(t,e){e&&e.pendingBranch?re(t)?e.effects.push(...t):e.effects.push(t):J0(t)}function aE(t,e){return $h(t,null,{flush:"post"})}const na={};function _t(t,e,n){return $h(t,e,n)}function $h(t,e,{immediate:n,deep:i,flush:s,onTrack:r,onTrigger:o}=$e){var a;const l=Hg()===((a=it)==null?void 0:a.scope)?it:null;let c,u=!1,d=!1;if(ct(t)?(c=()=>t.value,u=Da(t)):Rs(t)?(c=()=>t,i=!0):re(t)?(d=!0,u=t.some(_=>Rs(_)||Da(_)),c=()=>t.map(_=>{if(ct(_))return _.value;if(Rs(_))return Gi(_);if(de(_))return gi(_,l,2)})):de(t)?e?c=()=>gi(t,l,2):c=()=>{if(!(l&&l.isUnmounted))return h&&h(),Gt(t,l,3,[f])}:c=dn,e&&i){const _=c;c=()=>Gi(_())}let h,f=_=>{h=v.onStop=()=>{gi(_,l,4),h=v.onStop=void 0}},m;if(eo)if(f=dn,e?n&&Gt(e,l,3,[c(),d?[]:void 0,f]):c(),s==="sync"){const _=XE();m=_.__watcherHandles||(_.__watcherHandles=[])}else return dn;let y=d?new Array(t.length).fill(na):na;const w=()=>{if(v.active)if(e){const _=v.run();(i||u||(d?_.some((x,q)=>rs(x,y[q])):rs(_,y)))&&(h&&h(),Gt(e,l,3,[_,y===na?void 0:d&&y[0]===na?[]:y,f]),y=_)}else v.run()};w.allowRecurse=!!e;let b;s==="sync"?b=w:s==="post"?b=()=>ot(w,l&&l.suspense):(w.pre=!0,l&&(w.id=l.uid),b=()=>Nh(w));const v=new xh(c,b);e?n?w():y=v.run():s==="post"?ot(v.run.bind(v),l&&l.suspense):v.run();const E=()=>{v.stop(),l&&l.scope&&kh(l.scope.effects,v)};return m&&m.push(E),E}function lE(t,e,n){const i=this.proxy,s=Be(t)?t.includes(".")?mv(i,t):()=>i[t]:t.bind(i,i);let r;de(e)?r=e:(r=e.handler,n=e);const o=it;zs(this);const a=$h(s,r.bind(i),n);return o?zs(o):es(),a}function mv(t,e){const n=e.split(".");return()=>{let i=t;for(let s=0;s<n.length&&i;s++)i=i[n[s]];return i}}function Gi(t,e){if(!Fe(t)||t.__v_skip||(e=e||new Set,e.has(t)))return t;if(e.add(t),ct(t))Gi(t.value,e);else if(re(t))for(let n=0;n<t.length;n++)Gi(t[n],e);else if(Mg(t)||xs(t))t.forEach(n=>{Gi(n,e)});else if(Fg(t))for(const n in t)Gi(t[n],e);return t}function Rf(t,e){const n=ut;if(n===null)return t;const i=Rl(n)||n.proxy,s=t.dirs||(t.dirs=[]);for(let r=0;r<e.length;r++){let[o,a,l,c=$e]=e[r];o&&(de(o)&&(o={mounted:o,updated:o}),o.deep&&Gi(a),s.push({dir:o,instance:i,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function Vi(t,e,n,i){const s=t.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(ar(),Gt(l,n,8,[t.el,a,t,e]),lr())}}const ri=Symbol("_leaveCb"),ia=Symbol("_enterCb");function gv(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return ln(()=>{t.isMounted=!0}),Al(()=>{t.isUnmounting=!0}),t}const zt=[Function,Array],vv={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:zt,onEnter:zt,onAfterEnter:zt,onEnterCancelled:zt,onBeforeLeave:zt,onLeave:zt,onAfterLeave:zt,onLeaveCancelled:zt,onBeforeAppear:zt,onAppear:zt,onAfterAppear:zt,onAppearCancelled:zt},cE={name:"BaseTransition",props:vv,setup(t,{slots:e}){const n=Eo(),i=gv();let s;return()=>{const r=e.default&&Vh(e.default(),!0);if(!r||!r.length)return;let o=r[0];if(r.length>1){for(const y of r)if(y.type!==Qt){o=y;break}}const a=Te(t),{mode:l}=a;if(i.isLeaving)return Lc(o);const c=Pf(o);if(!c)return Lc(o);const u=Xr(c,a,i,n);Us(c,u);const d=n.subTree,h=d&&Pf(d);let f=!1;const{getTransitionKey:m}=c.type;if(m){const y=m();s===void 0?s=y:y!==s&&(s=y,f=!0)}if(h&&h.type!==Qt&&(!li(c,h)||f)){const y=Xr(h,a,i,n);if(Us(h,y),l==="out-in")return i.isLeaving=!0,y.afterLeave=()=>{i.isLeaving=!1,n.update.active!==!1&&n.update()},Lc(o);l==="in-out"&&c.type!==Qt&&(y.delayLeave=(w,b,v)=>{const E=yv(i,h);E[String(h.key)]=h,w[ri]=()=>{b(),w[ri]=void 0,delete u.delayedLeave},u.delayedLeave=v})}return o}}},uE=cE;function yv(t,e){const{leavingVNodes:n}=t;let i=n.get(e.type);return i||(i=Object.create(null),n.set(e.type,i)),i}function Xr(t,e,n,i){const{appear:s,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:d,onLeave:h,onAfterLeave:f,onLeaveCancelled:m,onBeforeAppear:y,onAppear:w,onAfterAppear:b,onAppearCancelled:v}=e,E=String(t.key),_=yv(n,t),x=(T,M)=>{T&&Gt(T,i,9,M)},q=(T,M)=>{const z=M[1];x(T,M),re(T)?T.every(Z=>Z.length<=1)&&z():T.length<=1&&z()},D={mode:r,persisted:o,beforeEnter(T){let M=a;if(!n.isMounted)if(s)M=y||a;else return;T[ri]&&T[ri](!0);const z=_[E];z&&li(t,z)&&z.el[ri]&&z.el[ri](),x(M,[T])},enter(T){let M=l,z=c,Z=u;if(!n.isMounted)if(s)M=w||l,z=b||c,Z=v||u;else return;let j=!1;const oe=T[ia]=we=>{j||(j=!0,we?x(Z,[T]):x(z,[T]),D.delayedLeave&&D.delayedLeave(),T[ia]=void 0)};M?q(M,[T,oe]):oe()},leave(T,M){const z=String(t.key);if(T[ia]&&T[ia](!0),n.isUnmounting)return M();x(d,[T]);let Z=!1;const j=T[ri]=oe=>{Z||(Z=!0,M(),oe?x(m,[T]):x(f,[T]),T[ri]=void 0,_[z]===t&&delete _[z])};_[z]=t,h?q(h,[T,j]):j()},clone(T){return Xr(T,e,n,i)}};return D}function Lc(t){if(kl(t))return t=On(t),t.children=null,t}function Pf(t){return kl(t)?t.children?t.children[0]:void 0:t}function Us(t,e){t.shapeFlag&6&&t.component?Us(t.component.subTree,e):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Vh(t,e=!1,n){let i=[],s=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===He?(o.patchFlag&128&&s++,i=i.concat(Vh(o.children,e,a))):(e||o.type!==Qt)&&i.push(a!=null?On(o,{key:a}):o)}if(s>1)for(let r=0;r<i.length;r++)i[r].patchFlag=-2;return i}/*! #__NO_SIDE_EFFECTS__ */function Ye(t,e){return de(t)?Ge({name:t.name},e,{setup:t}):t}const Os=t=>!!t.type.__asyncLoader,kl=t=>t.type.__isKeepAlive,hE={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(t,{slots:e}){const n=Eo(),i=n.ctx;if(!i.renderer)return()=>{const v=e.default&&e.default();return v&&v.length===1?v[0]:v};const s=new Map,r=new Set;let o=null;const a=n.suspense,{renderer:{p:l,m:c,um:u,o:{createElement:d}}}=i,h=d("div");i.activate=(v,E,_,x,q)=>{const D=v.component;c(v,E,_,0,a),l(D.vnode,v,E,_,D,a,x,v.slotScopeIds,q),ot(()=>{D.isDeactivated=!1,D.a&&qs(D.a);const T=v.props&&v.props.onVnodeMounted;T&&jt(T,D.parent,v)},a)},i.deactivate=v=>{const E=v.component;c(v,h,null,1,a),ot(()=>{E.da&&qs(E.da);const _=v.props&&v.props.onVnodeUnmounted;_&&jt(_,E.parent,v),E.isDeactivated=!0},a)};function f(v){Nc(v),u(v,n,a,!0)}function m(v){s.forEach((E,_)=>{const x=Su(E.type);x&&(!v||!v(x))&&y(_)})}function y(v){const E=s.get(v);!o||!li(E,o)?f(E):o&&Nc(o),s.delete(v),r.delete(v)}_t(()=>[t.include,t.exclude],([v,E])=>{v&&m(_=>Cr(v,_)),E&&m(_=>!Cr(E,_))},{flush:"post",deep:!0});let w=null;const b=()=>{w!=null&&s.set(w,Dc(n.subTree))};return ln(b),Fh(b),Al(()=>{s.forEach(v=>{const{subTree:E,suspense:_}=n,x=Dc(E);if(v.type===x.type&&v.key===x.key){Nc(x);const q=x.component.da;q&&ot(q,_);return}f(v)})}),()=>{if(w=null,!e.default)return null;const v=e.default(),E=v[0];if(v.length>1)return o=null,v;if(!Zr(E)||!(E.shapeFlag&4)&&!(E.shapeFlag&128))return o=null,E;let _=Dc(E);const x=_.type,q=Su(Os(_)?_.type.__asyncResolved||{}:x),{include:D,exclude:T,max:M}=t;if(D&&(!q||!Cr(D,q))||T&&q&&Cr(T,q))return o=_,E;const z=_.key==null?x:_.key,Z=s.get(z);return _.el&&(_=On(_),E.shapeFlag&128&&(E.ssContent=_)),w=z,Z?(_.el=Z.el,_.component=Z.component,_.transition&&Us(_,_.transition),_.shapeFlag|=512,r.delete(z),r.add(z)):(r.add(z),M&&r.size>parseInt(M,10)&&y(r.values().next().value)),_.shapeFlag|=256,o=_,pv(E.type)?E:_}}},_v=hE;function Cr(t,e){return re(t)?t.some(n=>Cr(n,e)):Be(t)?t.split(",").includes(e):r0(t)?t.test(e):!1}function dE(t,e){wv(t,"a",e)}function fE(t,e){wv(t,"da",e)}function wv(t,e,n=it){const i=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(Sl(e,i,n),n){let s=n.parent;for(;s&&s.parent;)kl(s.parent.vnode)&&pE(i,e,n,s),s=s.parent}}function pE(t,e,n,i){const s=Sl(e,t,i,!0);cr(()=>{kh(i[e],s)},n)}function Nc(t){t.shapeFlag&=-257,t.shapeFlag&=-513}function Dc(t){return t.shapeFlag&128?t.ssContent:t}function Sl(t,e,n=it,i=!1){if(n){const s=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{if(n.isUnmounted)return;ar(),zs(n);const a=Gt(e,n,t,o);return es(),lr(),a});return i?s.unshift(r):s.push(r),r}}const Hn=t=>(e,n=it)=>(!eo||t==="sp")&&Sl(t,(...i)=>e(...i),n),mE=Hn("bm"),ln=Hn("m"),gE=Hn("bu"),Fh=Hn("u"),Al=Hn("bum"),cr=Hn("um"),vE=Hn("sp"),yE=Hn("rtg"),_E=Hn("rtc");function wE(t,e=it){Sl("ec",t,e)}function Bs(t,e,n,i){let s;const r=n&&n[i];if(re(t)||Be(t)){s=new Array(t.length);for(let o=0,a=t.length;o<a;o++)s[o]=e(t[o],o,void 0,r&&r[o])}else if(typeof t=="number"){s=new Array(t);for(let o=0;o<t;o++)s[o]=e(o+1,o,void 0,r&&r[o])}else if(Fe(t))if(t[Symbol.iterator])s=Array.from(t,(o,a)=>e(o,a,void 0,r&&r[a]));else{const o=Object.keys(t);s=new Array(o.length);for(let a=0,l=o.length;a<l;a++){const c=o[a];s[a]=e(t[c],c,a,r&&r[a])}}else s=[];return n&&(n[i]=s),s}function bE(t,e){for(let n=0;n<e.length;n++){const i=e[n];if(re(i))for(let s=0;s<i.length;s++)t[i[s].name]=i[s].fn;else i&&(t[i.name]=i.key?(...s)=>{const r=i.fn(...s);return r&&(r.key=i.key),r}:i.fn)}return t}function Ei(t,e,n={},i,s){if(ut.isCE||ut.parent&&Os(ut.parent)&&ut.parent.isCE)return e!=="default"&&(n.name=e),ye("slot",n,i&&i());let r=t[e];r&&r._c&&(r._d=!1),L();const o=r&&bv(r(n)),a=Pe(He,{key:n.key||o&&o.key||`_${e}`},o||(i?i():[]),o&&t._===1?64:-2);return!s&&a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),r&&r._c&&(r._d=!0),a}function bv(t){return t.some(e=>Zr(e)?!(e.type===Qt||e.type===He&&!bv(e.children)):!0)?t:null}function Of(t,e){const n={};for(const i in t)n[e&&/[A-Z]/.test(i)?`on:${i}`:_a(i)]=t[i];return n}const Eu=t=>t?Ov(t)?Rl(t)||t.proxy:Eu(t.parent):null,Pr=Ge(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Eu(t.parent),$root:t=>Eu(t.root),$emit:t=>t.emit,$options:t=>Uh(t),$forceUpdate:t=>t.f||(t.f=()=>Nh(t.update)),$nextTick:t=>t.n||(t.n=di.bind(t.proxy)),$watch:t=>lE.bind(t)}),Mc=(t,e)=>t!==$e&&!t.__isScriptSetup&&Ce(t,e),EE={get({_:t},e){const{ctx:n,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=t;let c;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return s[e];case 4:return n[e];case 3:return r[e]}else{if(Mc(i,e))return o[e]=1,i[e];if(s!==$e&&Ce(s,e))return o[e]=2,s[e];if((c=t.propsOptions[0])&&Ce(c,e))return o[e]=3,r[e];if(n!==$e&&Ce(n,e))return o[e]=4,n[e];Tu&&(o[e]=0)}}const u=Pr[e];let d,h;if(u)return e==="$attrs"&&Mt(t,"get",e),u(t);if((d=a.__cssModules)&&(d=d[e]))return d;if(n!==$e&&Ce(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,Ce(h,e))return h[e]},set({_:t},e,n){const{data:i,setupState:s,ctx:r}=t;return Mc(s,e)?(s[e]=n,!0):i!==$e&&Ce(i,e)?(i[e]=n,!0):Ce(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:s,propsOptions:r}},o){let a;return!!n[o]||t!==$e&&Ce(t,o)||Mc(e,o)||(a=r[0])&&Ce(a,o)||Ce(i,o)||Ce(Pr,o)||Ce(s.config.globalProperties,o)},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Ce(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Lf(t){return re(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Tu=!0;function TE(t){const e=Uh(t),n=t.proxy,i=t.ctx;Tu=!1,e.beforeCreate&&Nf(e.beforeCreate,t,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:d,mounted:h,beforeUpdate:f,updated:m,activated:y,deactivated:w,beforeDestroy:b,beforeUnmount:v,destroyed:E,unmounted:_,render:x,renderTracked:q,renderTriggered:D,errorCaptured:T,serverPrefetch:M,expose:z,inheritAttrs:Z,components:j,directives:oe,filters:we}=e;if(c&&IE(c,i,null),o)for(const me in o){const pe=o[me];de(pe)&&(i[me]=pe.bind(n))}if(s){const me=s.call(n,n);Fe(me)&&(t.data=Bn(me))}if(Tu=!0,r)for(const me in r){const pe=r[me],Ne=de(pe)?pe.bind(n,n):de(pe.get)?pe.get.bind(n,n):dn,$t=!de(pe)&&de(pe.set)?pe.set.bind(n):dn,tt=ve({get:Ne,set:$t});Object.defineProperty(i,me,{enumerable:!0,configurable:!0,get:()=>tt.value,set:je=>tt.value=je})}if(a)for(const me in a)Ev(a[me],i,n,me);if(l){const me=de(l)?l.call(n):l;Reflect.ownKeys(me).forEach(pe=>{wa(pe,me[pe])})}u&&Nf(u,t,"c");function qe(me,pe){re(pe)?pe.forEach(Ne=>me(Ne.bind(n))):pe&&me(pe.bind(n))}if(qe(mE,d),qe(ln,h),qe(gE,f),qe(Fh,m),qe(dE,y),qe(fE,w),qe(wE,T),qe(_E,q),qe(yE,D),qe(Al,v),qe(cr,_),qe(vE,M),re(z))if(z.length){const me=t.exposed||(t.exposed={});z.forEach(pe=>{Object.defineProperty(me,pe,{get:()=>n[pe],set:Ne=>n[pe]=Ne})})}else t.exposed||(t.exposed={});x&&t.render===dn&&(t.render=x),Z!=null&&(t.inheritAttrs=Z),j&&(t.components=j),oe&&(t.directives=oe)}function IE(t,e,n=dn){re(t)&&(t=Iu(t));for(const i in t){const s=t[i];let r;Fe(s)?"default"in s?r=on(s.from||i,s.default,!0):r=on(s.from||i):r=on(s),ct(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function Nf(t,e,n){Gt(re(t)?t.map(i=>i.bind(e.proxy)):t.bind(e.proxy),e,n)}function Ev(t,e,n,i){const s=i.includes(".")?mv(n,i):()=>n[i];if(Be(t)){const r=e[t];de(r)&&_t(s,r)}else if(de(t))_t(s,t.bind(n));else if(Fe(t))if(re(t))t.forEach(r=>Ev(r,e,n,i));else{const r=de(t.handler)?t.handler.bind(n):e[t.handler];de(r)&&_t(s,r,t)}}function Uh(t){const e=t.type,{mixins:n,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!n&&!i?l=e:(l={},s.length&&s.forEach(c=>Va(l,c,o,!0)),Va(l,e,o)),Fe(e)&&r.set(e,l),l}function Va(t,e,n,i=!1){const{mixins:s,extends:r}=e;r&&Va(t,r,n,!0),s&&s.forEach(o=>Va(t,o,n,!0));for(const o in e)if(!(i&&o==="expose")){const a=CE[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const CE={data:Df,props:Mf,emits:Mf,methods:kr,computed:kr,beforeCreate:xt,created:xt,beforeMount:xt,mounted:xt,beforeUpdate:xt,updated:xt,beforeDestroy:xt,beforeUnmount:xt,destroyed:xt,unmounted:xt,activated:xt,deactivated:xt,errorCaptured:xt,serverPrefetch:xt,components:kr,directives:kr,watch:SE,provide:Df,inject:kE};function Df(t,e){return e?t?function(){return Ge(de(t)?t.call(this,this):t,de(e)?e.call(this,this):e)}:e:t}function kE(t,e){return kr(Iu(t),Iu(e))}function Iu(t){if(re(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function xt(t,e){return t?[...new Set([].concat(t,e))]:e}function kr(t,e){return t?Ge(Object.create(null),t,e):e}function Mf(t,e){return t?re(t)&&re(e)?[...new Set([...t,...e])]:Ge(Object.create(null),Lf(t),Lf(e??{})):e}function SE(t,e){if(!t)return e;if(!e)return t;const n=Ge(Object.create(null),t);for(const i in e)n[i]=xt(t[i],e[i]);return n}function Tv(){return{app:null,config:{isNativeTag:n0,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let AE=0;function xE(t,e){return function(i,s=null){de(i)||(i=Ge({},i)),s!=null&&!Fe(s)&&(s=null);const r=Tv(),o=new WeakSet;let a=!1;const l=r.app={_uid:AE++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:JE,get config(){return r.config},set config(c){},use(c,...u){return o.has(c)||(c&&de(c.install)?(o.add(c),c.install(l,...u)):de(c)&&(o.add(c),c(l,...u))),l},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),l},component(c,u){return u?(r.components[c]=u,l):r.components[c]},directive(c,u){return u?(r.directives[c]=u,l):r.directives[c]},mount(c,u,d){if(!a){const h=ye(i,s);return h.appContext=r,u&&e?e(h,c):t(h,c,d),a=!0,l._container=c,c.__vue_app__=l,Rl(h.component)||h.component.proxy}},unmount(){a&&(t(null,l._container),delete l._container.__vue_app__)},provide(c,u){return r.provides[c]=u,l},runWithContext(c){Fa=l;try{return c()}finally{Fa=null}}};return l}}let Fa=null;function wa(t,e){if(it){let n=it.provides;const i=it.parent&&it.parent.provides;i===n&&(n=it.provides=Object.create(i)),n[t]=e}}function on(t,e,n=!1){const i=it||ut;if(i||Fa){const s=i?i.parent==null?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:Fa._context.provides;if(s&&t in s)return s[t];if(arguments.length>1)return n&&de(e)?e.call(i&&i.proxy):e}}function qE(t,e,n,i=!1){const s={},r={};La(r,ql,1),t.propsDefaults=Object.create(null),Iv(t,e,s,r);for(const o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=i?s:wu(s):t.type.props?t.props=s:t.props=r,t.attrs=r}function RE(t,e,n,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=t,a=Te(s),[l]=t.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let d=0;d<u.length;d++){let h=u[d];if(Il(t.emitsOptions,h))continue;const f=e[h];if(l)if(Ce(r,h))f!==r[h]&&(r[h]=f,c=!0);else{const m=gn(h);s[m]=Cu(l,a,m,f,t,!1)}else f!==r[h]&&(r[h]=f,c=!0)}}}else{Iv(t,e,s,r)&&(c=!0);let u;for(const d in a)(!e||!Ce(e,d)&&((u=ds(d))===d||!Ce(e,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(s[d]=Cu(l,a,d,void 0,t,!0)):delete s[d]);if(r!==a)for(const d in r)(!e||!Ce(e,d))&&(delete r[d],c=!0)}c&&An(t,"set","$attrs")}function Iv(t,e,n,i){const[s,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(ya(l))continue;const c=e[l];let u;s&&Ce(s,u=gn(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:Il(t.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=Te(n),c=a||$e;for(let u=0;u<r.length;u++){const d=r[u];n[d]=Cu(s,l,d,c[d],t,!Ce(c,d))}}return o}function Cu(t,e,n,i,s,r){const o=t[n];if(o!=null){const a=Ce(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&de(l)){const{propsDefaults:c}=s;n in c?i=c[n]:(zs(s),i=c[n]=l.call(null,e),es())}else i=l}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===ds(n))&&(i=!0))}return i}function Cv(t,e,n=!1){const i=e.propsCache,s=i.get(t);if(s)return s;const r=t.props,o={},a=[];let l=!1;if(!de(t)){const u=d=>{l=!0;const[h,f]=Cv(d,e,!0);Ge(o,h),f&&a.push(...f)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return Fe(t)&&i.set(t,As),As;if(re(r))for(let u=0;u<r.length;u++){const d=gn(r[u]);$f(d)&&(o[d]=$e)}else if(r)for(const u in r){const d=gn(u);if($f(d)){const h=r[u],f=o[d]=re(h)||de(h)?{type:h}:Ge({},h);if(f){const m=Uf(Boolean,f.type),y=Uf(String,f.type);f[0]=m>-1,f[1]=y<0||m<y,(m>-1||Ce(f,"default"))&&a.push(d)}}}const c=[o,a];return Fe(t)&&i.set(t,c),c}function $f(t){return t[0]!=="$"}function Vf(t){const e=t&&t.toString().match(/^\s*(function|class) (\w+)/);return e?e[2]:t===null?"null":""}function Ff(t,e){return Vf(t)===Vf(e)}function Uf(t,e){return re(e)?e.findIndex(n=>Ff(n,t)):de(e)&&Ff(e,t)?0:-1}const kv=t=>t[0]==="_"||t==="$stable",Bh=t=>re(t)?t.map(cn):[cn(t)],PE=(t,e,n)=>{if(e._n)return e;const i=ze((...s)=>Bh(e(...s)),n);return i._c=!1,i},Sv=(t,e,n)=>{const i=t._ctx;for(const s in t){if(kv(s))continue;const r=t[s];if(de(r))e[s]=PE(s,r,i);else if(r!=null){const o=Bh(r);e[s]=()=>o}}},Av=(t,e)=>{const n=Bh(e);t.slots.default=()=>n},OE=(t,e)=>{if(t.vnode.shapeFlag&32){const n=e._;n?(t.slots=Te(e),La(e,"_",n)):Sv(e,t.slots={})}else t.slots={},e&&Av(t,e);La(t.slots,ql,1)},LE=(t,e,n)=>{const{vnode:i,slots:s}=t;let r=!0,o=$e;if(i.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:(Ge(s,e),!n&&a===1&&delete s._):(r=!e.$stable,Sv(e,s)),o=e}else e&&(Av(t,e),o={default:1});if(r)for(const a in s)!kv(a)&&o[a]==null&&delete s[a]};function ku(t,e,n,i,s=!1){if(re(t)){t.forEach((h,f)=>ku(h,e&&(re(e)?e[f]:e),n,i,s));return}if(Os(i)&&!s)return;const r=i.shapeFlag&4?Rl(i.component)||i.component.proxy:i.el,o=s?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===$e?a.refs={}:a.refs,d=a.setupState;if(c!=null&&c!==l&&(Be(c)?(u[c]=null,Ce(d,c)&&(d[c]=null)):ct(c)&&(c.value=null)),de(l))gi(l,a,12,[o,u]);else{const h=Be(l),f=ct(l);if(h||f){const m=()=>{if(t.f){const y=h?Ce(d,l)?d[l]:u[l]:l.value;s?re(y)&&kh(y,r):re(y)?y.includes(r)||y.push(r):h?(u[l]=[r],Ce(d,l)&&(d[l]=u[l])):(l.value=[r],t.k&&(u[t.k]=l.value))}else h?(u[l]=o,Ce(d,l)&&(d[l]=o)):f&&(l.value=o,t.k&&(u[t.k]=o))};o?(m.id=-1,ot(m,n)):m()}}}const ot=oE;function NE(t){return DE(t)}function DE(t,e){const n=gu();n.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:h,setScopeId:f=dn,insertStaticContent:m}=t,y=(p,g,I,A=null,O=null,$=null,B=!1,F=null,H=!!g.dynamicChildren)=>{if(p===g)return;p&&!li(p,g)&&(A=S(p),je(p,O,$,!0),p=null),g.patchFlag===-2&&(H=!1,g.dynamicChildren=null);const{type:N,ref:J,shapeFlag:Q}=g;switch(N){case xl:w(p,g,I,A);break;case Qt:b(p,g,I,A);break;case Or:p==null&&v(g,I,A,B);break;case He:j(p,g,I,A,O,$,B,F,H);break;default:Q&1?x(p,g,I,A,O,$,B,F,H):Q&6?oe(p,g,I,A,O,$,B,F,H):(Q&64||Q&128)&&N.process(p,g,I,A,O,$,B,F,H,X)}J!=null&&O&&ku(J,p&&p.ref,$,g||p,!g)},w=(p,g,I,A)=>{if(p==null)i(g.el=a(g.children),I,A);else{const O=g.el=p.el;g.children!==p.children&&c(O,g.children)}},b=(p,g,I,A)=>{p==null?i(g.el=l(g.children||""),I,A):g.el=p.el},v=(p,g,I,A)=>{[p.el,p.anchor]=m(p.children,g,I,A,p.el,p.anchor)},E=({el:p,anchor:g},I,A)=>{let O;for(;p&&p!==g;)O=h(p),i(p,I,A),p=O;i(g,I,A)},_=({el:p,anchor:g})=>{let I;for(;p&&p!==g;)I=h(p),s(p),p=I;s(g)},x=(p,g,I,A,O,$,B,F,H)=>{B=B||g.type==="svg",p==null?q(g,I,A,O,$,B,F,H):M(p,g,O,$,B,F,H)},q=(p,g,I,A,O,$,B,F)=>{let H,N;const{type:J,props:Q,shapeFlag:ee,transition:ne,dirs:ae}=p;if(H=p.el=o(p.type,$,Q&&Q.is,Q),ee&8?u(H,p.children):ee&16&&T(p.children,H,null,A,O,$&&J!=="foreignObject",B,F),ae&&Vi(p,null,A,"created"),D(H,p,p.scopeId,B,A),Q){for(const Se in Q)Se!=="value"&&!ya(Se)&&r(H,Se,null,Q[Se],$,p.children,A,O,K);"value"in Q&&r(H,"value",null,Q.value),(N=Q.onVnodeBeforeMount)&&jt(N,A,p)}ae&&Vi(p,null,A,"beforeMount");const be=ME(O,ne);be&&ne.beforeEnter(H),i(H,g,I),((N=Q&&Q.onVnodeMounted)||be||ae)&&ot(()=>{N&&jt(N,A,p),be&&ne.enter(H),ae&&Vi(p,null,A,"mounted")},O)},D=(p,g,I,A,O)=>{if(I&&f(p,I),A)for(let $=0;$<A.length;$++)f(p,A[$]);if(O){let $=O.subTree;if(g===$){const B=O.vnode;D(p,B,B.scopeId,B.slotScopeIds,O.parent)}}},T=(p,g,I,A,O,$,B,F,H=0)=>{for(let N=H;N<p.length;N++){const J=p[N]=F?oi(p[N]):cn(p[N]);y(null,J,g,I,A,O,$,B,F)}},M=(p,g,I,A,O,$,B)=>{const F=g.el=p.el;let{patchFlag:H,dynamicChildren:N,dirs:J}=g;H|=p.patchFlag&16;const Q=p.props||$e,ee=g.props||$e;let ne;I&&Fi(I,!1),(ne=ee.onVnodeBeforeUpdate)&&jt(ne,I,g,p),J&&Vi(g,p,I,"beforeUpdate"),I&&Fi(I,!0);const ae=O&&g.type!=="foreignObject";if(N?z(p.dynamicChildren,N,F,I,A,ae,$):B||pe(p,g,F,null,I,A,ae,$,!1),H>0){if(H&16)Z(F,g,Q,ee,I,A,O);else if(H&2&&Q.class!==ee.class&&r(F,"class",null,ee.class,O),H&4&&r(F,"style",Q.style,ee.style,O),H&8){const be=g.dynamicProps;for(let Se=0;Se<be.length;Se++){const Ae=be[Se],Vt=Q[Ae],Qn=ee[Ae];(Qn!==Vt||Ae==="value")&&r(F,Ae,Vt,Qn,O,p.children,I,A,K)}}H&1&&p.children!==g.children&&u(F,g.children)}else!B&&N==null&&Z(F,g,Q,ee,I,A,O);((ne=ee.onVnodeUpdated)||J)&&ot(()=>{ne&&jt(ne,I,g,p),J&&Vi(g,p,I,"updated")},A)},z=(p,g,I,A,O,$,B)=>{for(let F=0;F<g.length;F++){const H=p[F],N=g[F],J=H.el&&(H.type===He||!li(H,N)||H.shapeFlag&70)?d(H.el):I;y(H,N,J,null,A,O,$,B,!0)}},Z=(p,g,I,A,O,$,B)=>{if(I!==A){if(I!==$e)for(const F in I)!ya(F)&&!(F in A)&&r(p,F,I[F],null,B,g.children,O,$,K);for(const F in A){if(ya(F))continue;const H=A[F],N=I[F];H!==N&&F!=="value"&&r(p,F,N,H,B,g.children,O,$,K)}"value"in A&&r(p,"value",I.value,A.value)}},j=(p,g,I,A,O,$,B,F,H)=>{const N=g.el=p?p.el:a(""),J=g.anchor=p?p.anchor:a("");let{patchFlag:Q,dynamicChildren:ee,slotScopeIds:ne}=g;ne&&(F=F?F.concat(ne):ne),p==null?(i(N,I,A),i(J,I,A),T(g.children,I,J,O,$,B,F,H)):Q>0&&Q&64&&ee&&p.dynamicChildren?(z(p.dynamicChildren,ee,I,O,$,B,F),(g.key!=null||O&&g===O.subTree)&&xv(p,g,!0)):pe(p,g,I,J,O,$,B,F,H)},oe=(p,g,I,A,O,$,B,F,H)=>{g.slotScopeIds=F,p==null?g.shapeFlag&512?O.ctx.activate(g,I,A,B,H):we(g,I,A,O,$,B,H):et(p,g,H)},we=(p,g,I,A,O,$,B)=>{const F=p.component=zE(p,A,O);if(kl(p)&&(F.ctx.renderer=X),jE(F),F.asyncDep){if(O&&O.registerDep(F,qe),!p.el){const H=F.subTree=ye(Qt);b(null,H,g,I)}return}qe(F,p,g,I,O,$,B)},et=(p,g,I)=>{const A=g.component=p.component;if(iE(p,g,I))if(A.asyncDep&&!A.asyncResolved){me(A,g,I);return}else A.next=g,X0(A.update),A.update();else g.el=p.el,A.vnode=g},qe=(p,g,I,A,O,$,B)=>{const F=()=>{if(p.isMounted){let{next:J,bu:Q,u:ee,parent:ne,vnode:ae}=p,be=J,Se;Fi(p,!1),J?(J.el=ae.el,me(p,J,B)):J=ae,Q&&qs(Q),(Se=J.props&&J.props.onVnodeBeforeUpdate)&&jt(Se,ne,J,ae),Fi(p,!0);const Ae=Oc(p),Vt=p.subTree;p.subTree=Ae,y(Vt,Ae,d(Vt.el),S(Vt),p,O,$),J.el=Ae.el,be===null&&sE(p,Ae.el),ee&&ot(ee,O),(Se=J.props&&J.props.onVnodeUpdated)&&ot(()=>jt(Se,ne,J,ae),O)}else{let J;const{el:Q,props:ee}=g,{bm:ne,m:ae,parent:be}=p,Se=Os(g);if(Fi(p,!1),ne&&qs(ne),!Se&&(J=ee&&ee.onVnodeBeforeMount)&&jt(J,be,g),Fi(p,!0),Q&&ue){const Ae=()=>{p.subTree=Oc(p),ue(Q,p.subTree,p,O,null)};Se?g.type.__asyncLoader().then(()=>!p.isUnmounted&&Ae()):Ae()}else{const Ae=p.subTree=Oc(p);y(null,Ae,I,A,p,O,$),g.el=Ae.el}if(ae&&ot(ae,O),!Se&&(J=ee&&ee.onVnodeMounted)){const Ae=g;ot(()=>jt(J,be,Ae),O)}(g.shapeFlag&256||be&&Os(be.vnode)&&be.vnode.shapeFlag&256)&&p.a&&ot(p.a,O),p.isMounted=!0,g=I=A=null}},H=p.effect=new xh(F,()=>Nh(N),p.scope),N=p.update=()=>H.run();N.id=p.uid,Fi(p,!0),N()},me=(p,g,I)=>{g.component=p;const A=p.vnode.props;p.vnode=g,p.next=null,RE(p,g.props,A,I),LE(p,g.children,I),ar(),Af(),lr()},pe=(p,g,I,A,O,$,B,F,H=!1)=>{const N=p&&p.children,J=p?p.shapeFlag:0,Q=g.children,{patchFlag:ee,shapeFlag:ne}=g;if(ee>0){if(ee&128){$t(N,Q,I,A,O,$,B,F,H);return}else if(ee&256){Ne(N,Q,I,A,O,$,B,F,H);return}}ne&8?(J&16&&K(N,O,$),Q!==N&&u(I,Q)):J&16?ne&16?$t(N,Q,I,A,O,$,B,F,H):K(N,O,$,!0):(J&8&&u(I,""),ne&16&&T(Q,I,A,O,$,B,F,H))},Ne=(p,g,I,A,O,$,B,F,H)=>{p=p||As,g=g||As;const N=p.length,J=g.length,Q=Math.min(N,J);let ee;for(ee=0;ee<Q;ee++){const ne=g[ee]=H?oi(g[ee]):cn(g[ee]);y(p[ee],ne,I,null,O,$,B,F,H)}N>J?K(p,O,$,!0,!1,Q):T(g,I,A,O,$,B,F,H,Q)},$t=(p,g,I,A,O,$,B,F,H)=>{let N=0;const J=g.length;let Q=p.length-1,ee=J-1;for(;N<=Q&&N<=ee;){const ne=p[N],ae=g[N]=H?oi(g[N]):cn(g[N]);if(li(ne,ae))y(ne,ae,I,null,O,$,B,F,H);else break;N++}for(;N<=Q&&N<=ee;){const ne=p[Q],ae=g[ee]=H?oi(g[ee]):cn(g[ee]);if(li(ne,ae))y(ne,ae,I,null,O,$,B,F,H);else break;Q--,ee--}if(N>Q){if(N<=ee){const ne=ee+1,ae=ne<J?g[ne].el:A;for(;N<=ee;)y(null,g[N]=H?oi(g[N]):cn(g[N]),I,ae,O,$,B,F,H),N++}}else if(N>ee)for(;N<=Q;)je(p[N],O,$,!0),N++;else{const ne=N,ae=N,be=new Map;for(N=ae;N<=ee;N++){const At=g[N]=H?oi(g[N]):cn(g[N]);At.key!=null&&be.set(At.key,N)}let Se,Ae=0;const Vt=ee-ae+1;let Qn=!1,Qo=0;const Mi=new Array(Vt);for(N=0;N<Vt;N++)Mi[N]=0;for(N=ne;N<=Q;N++){const At=p[N];if(Ae>=Vt){je(At,O,$,!0);continue}let Ht;if(At.key!=null)Ht=be.get(At.key);else for(Se=ae;Se<=ee;Se++)if(Mi[Se-ae]===0&&li(At,g[Se])){Ht=Se;break}Ht===void 0?je(At,O,$,!0):(Mi[Ht-ae]=N+1,Ht>=Qo?Qo=Ht:Qn=!0,y(At,g[Ht],I,null,O,$,B,F,H),Ae++)}const $i=Qn?$E(Mi):As;for(Se=$i.length-1,N=Vt-1;N>=0;N--){const At=ae+N,Ht=g[At],Yo=At+1<J?g[At+1].el:A;Mi[N]===0?y(null,Ht,I,Yo,O,$,B,F,H):Qn&&(Se<0||N!==$i[Se]?tt(Ht,I,Yo,2):Se--)}}},tt=(p,g,I,A,O=null)=>{const{el:$,type:B,transition:F,children:H,shapeFlag:N}=p;if(N&6){tt(p.component.subTree,g,I,A);return}if(N&128){p.suspense.move(g,I,A);return}if(N&64){B.move(p,g,I,X);return}if(B===He){i($,g,I);for(let Q=0;Q<H.length;Q++)tt(H[Q],g,I,A);i(p.anchor,g,I);return}if(B===Or){E(p,g,I);return}if(A!==2&&N&1&&F)if(A===0)F.beforeEnter($),i($,g,I),ot(()=>F.enter($),O);else{const{leave:Q,delayLeave:ee,afterLeave:ne}=F,ae=()=>i($,g,I),be=()=>{Q($,()=>{ae(),ne&&ne()})};ee?ee($,ae,be):be()}else i($,g,I)},je=(p,g,I,A=!1,O=!1)=>{const{type:$,props:B,ref:F,children:H,dynamicChildren:N,shapeFlag:J,patchFlag:Q,dirs:ee}=p;if(F!=null&&ku(F,null,I,p,!0),J&256){g.ctx.deactivate(p);return}const ne=J&1&&ee,ae=!Os(p);let be;if(ae&&(be=B&&B.onVnodeBeforeUnmount)&&jt(be,g,p),J&6)R(p.component,I,A);else{if(J&128){p.suspense.unmount(I,A);return}ne&&Vi(p,null,g,"beforeUnmount"),J&64?p.type.remove(p,g,I,O,X,A):N&&($!==He||Q>0&&Q&64)?K(N,g,I,!1,!0):($===He&&Q&384||!O&&J&16)&&K(H,g,I),A&&Zt(p)}(ae&&(be=B&&B.onVnodeUnmounted)||ne)&&ot(()=>{be&&jt(be,g,p),ne&&Vi(p,null,g,"unmounted")},I)},Zt=p=>{const{type:g,el:I,anchor:A,transition:O}=p;if(g===He){Di(I,A);return}if(g===Or){_(p);return}const $=()=>{s(I),O&&!O.persisted&&O.afterLeave&&O.afterLeave()};if(p.shapeFlag&1&&O&&!O.persisted){const{leave:B,delayLeave:F}=O,H=()=>B(I,$);F?F(p.el,$,H):H()}else $()},Di=(p,g)=>{let I;for(;p!==g;)I=h(p),s(p),p=I;s(g)},R=(p,g,I)=>{const{bum:A,scope:O,update:$,subTree:B,um:F}=p;A&&qs(A),O.stop(),$&&($.active=!1,je(B,p,g,I)),F&&ot(F,g),ot(()=>{p.isUnmounted=!0},g),g&&g.pendingBranch&&!g.isUnmounted&&p.asyncDep&&!p.asyncResolved&&p.suspenseId===g.pendingId&&(g.deps--,g.deps===0&&g.resolve())},K=(p,g,I,A=!1,O=!1,$=0)=>{for(let B=$;B<p.length;B++)je(p[B],g,I,A,O)},S=p=>p.shapeFlag&6?S(p.component.subTree):p.shapeFlag&128?p.suspense.next():h(p.anchor||p.el),U=(p,g,I)=>{p==null?g._vnode&&je(g._vnode,null,null,!0):y(g._vnode||null,p,g,null,null,null,I),Af(),cv(),g._vnode=p},X={p:y,um:je,m:tt,r:Zt,mt:we,mc:T,pc:pe,pbc:z,n:S,o:t};let ke,ue;return e&&([ke,ue]=e(X)),{render:U,hydrate:ke,createApp:xE(U,ke)}}function Fi({effect:t,update:e},n){t.allowRecurse=e.allowRecurse=n}function ME(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function xv(t,e,n=!1){const i=t.children,s=e.children;if(re(i)&&re(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=oi(s[r]),a.el=o.el),n||xv(o,a)),a.type===xl&&(a.el=o.el)}}function $E(t){const e=t.slice(),n=[0];let i,s,r,o,a;const l=t.length;for(i=0;i<l;i++){const c=t[i];if(c!==0){if(s=n[n.length-1],t[s]<c){e[i]=s,n.push(i);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[i]=n[r-1]),n[r]=i)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}const VE=t=>t.__isTeleport,He=Symbol.for("v-fgt"),xl=Symbol.for("v-txt"),Qt=Symbol.for("v-cmt"),Or=Symbol.for("v-stc"),Lr=[];let rn=null;function L(t=!1){Lr.push(rn=t?null:[])}function FE(){Lr.pop(),rn=Lr[Lr.length-1]||null}let Jr=1;function Bf(t){Jr+=t}function qv(t){return t.dynamicChildren=Jr>0?rn||As:null,FE(),Jr>0&&rn&&rn.push(t),t}function W(t,e,n,i,s,r){return qv(C(t,e,n,i,s,r,!0))}function Pe(t,e,n,i,s){return qv(ye(t,e,n,i,s,!0))}function Zr(t){return t?t.__v_isVNode===!0:!1}function li(t,e){return t.type===e.type&&t.key===e.key}const ql="__vInternal",Rv=({key:t})=>t??null,ba=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Be(t)||ct(t)||de(t)?{i:ut,r:t,k:e,f:!!n}:t:null);function C(t,e=null,n=null,i=0,s=null,r=t===He?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Rv(e),ref:e&&ba(e),scopeId:Cl,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:ut};return a?(Hh(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=Be(n)?8:16),Jr>0&&!o&&rn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&rn.push(l),l}const ye=UE;function UE(t,e=null,n=null,i=0,s=null,r=!1){if((!t||t===fv)&&(t=Qt),Zr(t)){const a=On(t,e,!0);return n&&Hh(a,n),Jr>0&&!r&&rn&&(a.shapeFlag&6?rn[rn.indexOf(t)]=a:rn.push(a)),a.patchFlag|=-2,a}if(QE(t)&&(t=t.__vccOpts),e){e=Pv(e);let{class:a,style:l}=e;a&&!Be(a)&&(e.class=Le(a)),Fe(l)&&(tv(l)&&!re(l)&&(l=Ge({},l)),e.style=fn(l))}const o=Be(t)?1:pv(t)?128:VE(t)?64:Fe(t)?4:de(t)?2:0;return C(t,e,n,i,s,o,r,!0)}function Pv(t){return t?tv(t)||ql in t?Ge({},t):t:null}function On(t,e,n=!1){const{props:i,ref:s,patchFlag:r,children:o}=t,a=e?Hs(i||{},e):i;return{__v_isVNode:!0,__v_skip:!0,type:t.type,props:a,key:a&&Rv(a),ref:e&&e.ref?n&&s?re(s)?s.concat(ba(e)):[s,ba(e)]:ba(e):s,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:o,target:t.target,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==He?r===-1?16:r|16:r,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:t.transition,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&On(t.ssContent),ssFallback:t.ssFallback&&On(t.ssFallback),el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce}}function ht(t=" ",e=0){return ye(xl,null,t,e)}function Jt(t,e){const n=ye(Or,null,t);return n.staticCount=e,n}function De(t="",e=!1){return e?(L(),Pe(Qt,null,t)):ye(Qt,null,t)}function cn(t){return t==null||typeof t=="boolean"?ye(Qt):re(t)?ye(He,null,t.slice()):typeof t=="object"?oi(t):ye(xl,null,String(t))}function oi(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:On(t)}function Hh(t,e){let n=0;const{shapeFlag:i}=t;if(e==null)e=null;else if(re(e))n=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Hh(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!(ql in e)?e._ctx=ut:s===3&&ut&&(ut.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else de(e)?(e={default:e,_ctx:ut},n=32):(e=String(e),i&64?(n=16,e=[ht(e)]):n=8);t.children=e,t.shapeFlag|=n}function Hs(...t){const e={};for(let n=0;n<t.length;n++){const i=t[n];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=Le([e.class,i.class]));else if(s==="style")e.style=fn([e.style,i.style]);else if(yl(s)){const r=e[s],o=i[s];o&&r!==o&&!(re(r)&&r.includes(o))&&(e[s]=r?[].concat(r,o):o)}else s!==""&&(e[s]=i[s])}return e}function jt(t,e,n,i=null){Gt(t,e,7,[n,i])}const BE=Tv();let HE=0;function zE(t,e,n){const i=t.type,s=(e?e.appContext:t.appContext)||BE,r={uid:HE++,vnode:t,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,scope:new v0(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Cv(i,s),emitsOptions:hv(i,s),emit:null,emitted:null,propsDefaults:$e,inheritAttrs:i.inheritAttrs,ctx:$e,data:$e,props:$e,attrs:$e,slots:$e,refs:$e,setupState:$e,setupContext:null,attrsProxy:null,slotsProxy:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=eE.bind(null,r),t.ce&&t.ce(r),r}let it=null;const Eo=()=>it||ut;let zh,ws,Hf="__VUE_INSTANCE_SETTERS__";(ws=gu()[Hf])||(ws=gu()[Hf]=[]),ws.push(t=>it=t),zh=t=>{ws.length>1?ws.forEach(e=>e(t)):ws[0](t)};const zs=t=>{zh(t),t.scope.on()},es=()=>{it&&it.scope.off(),zh(null)};function Ov(t){return t.vnode.shapeFlag&4}let eo=!1;function jE(t,e=!1){eo=e;const{props:n,children:i}=t.vnode,s=Ov(t);qE(t,n,s,e),OE(t,i);const r=s?WE(t,e):void 0;return eo=!1,r}function WE(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=nv(new Proxy(t.ctx,EE));const{setup:i}=n;if(i){const s=t.setupContext=i.length>1?GE(t):null;zs(t),ar();const r=gi(i,t,0,[t.props,s]);if(lr(),es(),$g(r)){if(r.then(es,es),e)return r.then(o=>{zf(t,o,e)}).catch(o=>{Tl(o,t,0)});t.asyncDep=r}else zf(t,r,e)}else Lv(t,e)}function zf(t,e,n){de(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Fe(e)&&(t.setupState=ov(e)),Lv(t,n)}let jf;function Lv(t,e,n){const i=t.type;if(!t.render){if(!e&&jf&&!i.render){const s=i.template||Uh(t).template;if(s){const{isCustomElement:r,compilerOptions:o}=t.appContext.config,{delimiters:a,compilerOptions:l}=i,c=Ge(Ge({isCustomElement:r,delimiters:a},o),l);i.render=jf(s,c)}}t.render=i.render||dn}{zs(t),ar();try{TE(t)}finally{lr(),es()}}}function KE(t){return t.attrsProxy||(t.attrsProxy=new Proxy(t.attrs,{get(e,n){return Mt(t,"get","$attrs"),e[n]}}))}function GE(t){const e=n=>{t.exposed=n||{}};return{get attrs(){return KE(t)},slots:t.slots,emit:t.emit,expose:e}}function Rl(t){if(t.exposed)return t.exposeProxy||(t.exposeProxy=new Proxy(ov(nv(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Pr)return Pr[n](t)},has(e,n){return n in e||n in Pr}}))}function Su(t,e=!0){return de(t)?t.displayName||t.name:t.name||e&&t.__name}function QE(t){return de(t)&&"__vccOpts"in t}const ve=(t,e)=>G0(t,e,eo);function Pl(t,e,n){const i=arguments.length;return i===2?Fe(e)&&!re(e)?Zr(e)?ye(t,null,[e]):ye(t,e):ye(t,null,e):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&Zr(n)&&(n=[n]),ye(t,e,n))}const YE=Symbol.for("v-scx"),XE=()=>on(YE),JE="3.3.9",ZE="http://www.w3.org/2000/svg",Ki=typeof document<"u"?document:null,Wf=Ki&&Ki.createElement("template"),eT={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{const s=e?Ki.createElementNS(ZE,t):Ki.createElement(t,n?{is:n}:void 0);return t==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:t=>Ki.createTextNode(t),createComment:t=>Ki.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Ki.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,s,r){const o=n?n.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===r||!(s=s.nextSibling)););else{Wf.innerHTML=i?`<svg>${t}</svg>`:t;const a=Wf.content;if(i){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Zn="transition",_r="animation",js=Symbol("_vtc"),Ti=(t,{slots:e})=>Pl(uE,Dv(t),e);Ti.displayName="Transition";const Nv={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},tT=Ti.props=Ge({},vv,Nv),Ui=(t,e=[])=>{re(t)?t.forEach(n=>n(...e)):t&&t(...e)},Kf=t=>t?re(t)?t.some(e=>e.length>1):t.length>1:!1;function Dv(t){const e={};for(const j in t)j in Nv||(e[j]=t[j]);if(t.css===!1)return e;const{name:n="v",type:i,duration:s,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:h=`${n}-leave-active`,leaveToClass:f=`${n}-leave-to`}=t,m=nT(s),y=m&&m[0],w=m&&m[1],{onBeforeEnter:b,onEnter:v,onEnterCancelled:E,onLeave:_,onLeaveCancelled:x,onBeforeAppear:q=b,onAppear:D=v,onAppearCancelled:T=E}=e,M=(j,oe,we)=>{ni(j,oe?u:a),ni(j,oe?c:o),we&&we()},z=(j,oe)=>{j._isLeaving=!1,ni(j,d),ni(j,f),ni(j,h),oe&&oe()},Z=j=>(oe,we)=>{const et=j?D:v,qe=()=>M(oe,j,we);Ui(et,[oe,qe]),Gf(()=>{ni(oe,j?l:r),En(oe,j?u:a),Kf(et)||Qf(oe,i,y,qe)})};return Ge(e,{onBeforeEnter(j){Ui(b,[j]),En(j,r),En(j,o)},onBeforeAppear(j){Ui(q,[j]),En(j,l),En(j,c)},onEnter:Z(!1),onAppear:Z(!0),onLeave(j,oe){j._isLeaving=!0;const we=()=>z(j,oe);En(j,d),$v(),En(j,h),Gf(()=>{j._isLeaving&&(ni(j,d),En(j,f),Kf(_)||Qf(j,i,w,we))}),Ui(_,[j,we])},onEnterCancelled(j){M(j,!1),Ui(E,[j])},onAppearCancelled(j){M(j,!0),Ui(T,[j])},onLeaveCancelled(j){z(j),Ui(x,[j])}})}function nT(t){if(t==null)return null;if(Fe(t))return[$c(t.enter),$c(t.leave)];{const e=$c(t);return[e,e]}}function $c(t){return c0(t)}function En(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[js]||(t[js]=new Set)).add(e)}function ni(t,e){e.split(/\s+/).forEach(i=>i&&t.classList.remove(i));const n=t[js];n&&(n.delete(e),n.size||(t[js]=void 0))}function Gf(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let iT=0;function Qf(t,e,n,i){const s=t._endId=++iT,r=()=>{s===t._endId&&i()};if(n)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=Mv(t,e);if(!o)return i();const c=o+"end";let u=0;const d=()=>{t.removeEventListener(c,h),r()},h=f=>{f.target===t&&++u>=l&&d()};setTimeout(()=>{u<l&&d()},a+1),t.addEventListener(c,h)}function Mv(t,e){const n=window.getComputedStyle(t),i=m=>(n[m]||"").split(", "),s=i(`${Zn}Delay`),r=i(`${Zn}Duration`),o=Yf(s,r),a=i(`${_r}Delay`),l=i(`${_r}Duration`),c=Yf(a,l);let u=null,d=0,h=0;e===Zn?o>0&&(u=Zn,d=o,h=r.length):e===_r?c>0&&(u=_r,d=c,h=l.length):(d=Math.max(o,c),u=d>0?o>c?Zn:_r:null,h=u?u===Zn?r.length:l.length:0);const f=u===Zn&&/\b(transform|all)(,|$)/.test(i(`${Zn}Property`).toString());return{type:u,timeout:d,propCount:h,hasTransform:f}}function Yf(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,i)=>Xf(n)+Xf(t[i])))}function Xf(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function $v(){return document.body.offsetHeight}function sT(t,e,n){const i=t[js];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const jh=Symbol("_vod"),Jf={beforeMount(t,{value:e},{transition:n}){t[jh]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):wr(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:i}){!e!=!n&&(i?e?(i.beforeEnter(t),wr(t,!0),i.enter(t)):i.leave(t,()=>{wr(t,!1)}):wr(t,e))},beforeUnmount(t,{value:e}){wr(t,e)}};function wr(t,e){t.style.display=e?t[jh]:"none"}function rT(t,e,n){const i=t.style,s=Be(n);if(n&&!s){if(e&&!Be(e))for(const r in e)n[r]==null&&Au(i,r,"");for(const r in n)Au(i,r,n[r])}else{const r=i.display;s?e!==n&&(i.cssText=n):e&&t.removeAttribute("style"),jh in t&&(i.display=r)}}const Zf=/\s*!important$/;function Au(t,e,n){if(re(n))n.forEach(i=>Au(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const i=oT(t,e);Zf.test(n)?t.setProperty(ds(i),n.replace(Zf,""),"important"):t[i]=n}}const ep=["Webkit","Moz","ms"],Vc={};function oT(t,e){const n=Vc[e];if(n)return n;let i=gn(e);if(i!=="filter"&&i in t)return Vc[e]=i;i=bl(i);for(let s=0;s<ep.length;s++){const r=ep[s]+i;if(r in t)return Vc[e]=r}return e}const tp="http://www.w3.org/1999/xlink";function aT(t,e,n,i,s){if(i&&e.startsWith("xlink:"))n==null?t.removeAttributeNS(tp,e.slice(6,e.length)):t.setAttributeNS(tp,e,n);else{const r=g0(e);n==null||r&&!Ug(n)?t.removeAttribute(e):t.setAttribute(e,r?"":n)}}function lT(t,e,n,i,s,r,o){if(e==="innerHTML"||e==="textContent"){i&&o(i,s,r),t[e]=n??"";return}const a=t.tagName;if(e==="value"&&a!=="PROGRESS"&&!a.includes("-")){t._value=n;const c=a==="OPTION"?t.getAttribute("value"):t.value,u=n??"";c!==u&&(t.value=u),n==null&&t.removeAttribute(e);return}let l=!1;if(n===""||n==null){const c=typeof t[e];c==="boolean"?n=Ug(n):n==null&&c==="string"?(n="",l=!0):c==="number"&&(n=0,l=!0)}try{t[e]=n}catch{}l&&t.removeAttribute(e)}function Ts(t,e,n,i){t.addEventListener(e,n,i)}function cT(t,e,n,i){t.removeEventListener(e,n,i)}const np=Symbol("_vei");function uT(t,e,n,i,s=null){const r=t[np]||(t[np]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=hT(e);if(i){const c=r[e]=pT(i,s);Ts(t,a,c,l)}else o&&(cT(t,a,o,l),r[e]=void 0)}}const ip=/(?:Once|Passive|Capture)$/;function hT(t){let e;if(ip.test(t)){e={};let i;for(;i=t.match(ip);)t=t.slice(0,t.length-i[0].length),e[i[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):ds(t.slice(2)),e]}let Fc=0;const dT=Promise.resolve(),fT=()=>Fc||(dT.then(()=>Fc=0),Fc=Date.now());function pT(t,e){const n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;Gt(mT(i,n.value),e,5,[i])};return n.value=t,n.attached=fT(),n}function mT(t,e){if(re(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}const sp=/^on[a-z]/,gT=(t,e,n,i,s=!1,r,o,a,l)=>{e==="class"?sT(t,i,s):e==="style"?rT(t,n,i):yl(e)?Ch(e)||uT(t,e,n,i,o):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):vT(t,e,i,s))?lT(t,e,i,r,o,a,l):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),aT(t,e,i,s))};function vT(t,e,n,i){return i?!!(e==="innerHTML"||e==="textContent"||e in t&&sp.test(e)&&de(n)):e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA"||sp.test(e)&&Be(n)?!1:e in t}function Ol(t){const e=Eo();if(!e)return;const n=e.ut=(s=t(e.proxy))=>{Array.from(document.querySelectorAll(`[data-v-owner="${e.uid}"]`)).forEach(r=>qu(r,s))},i=()=>{const s=t(e.proxy);xu(e.subTree,s),n(s)};aE(i),ln(()=>{const s=new MutationObserver(i);s.observe(e.subTree.el.parentNode,{childList:!0}),cr(()=>s.disconnect())})}function xu(t,e){if(t.shapeFlag&128){const n=t.suspense;t=n.activeBranch,n.pendingBranch&&!n.isHydrating&&n.effects.push(()=>{xu(n.activeBranch,e)})}for(;t.component;)t=t.component.subTree;if(t.shapeFlag&1&&t.el)qu(t.el,e);else if(t.type===He)t.children.forEach(n=>xu(n,e));else if(t.type===Or){let{el:n,anchor:i}=t;for(;n&&(qu(n,e),n!==i);)n=n.nextSibling}}function qu(t,e){if(t.nodeType===1){const n=t.style;for(const i in e)n.setProperty(`--${i}`,e[i])}}const Vv=new WeakMap,Fv=new WeakMap,Ua=Symbol("_moveCb"),rp=Symbol("_enterCb"),Uv={name:"TransitionGroup",props:Ge({},tT,{tag:String,moveClass:String}),setup(t,{slots:e}){const n=Eo(),i=gv();let s,r;return Fh(()=>{if(!s.length)return;const o=t.moveClass||`${t.name||"v"}-move`;if(!ET(s[0].el,n.vnode.el,o))return;s.forEach(_T),s.forEach(wT);const a=s.filter(bT);$v(),a.forEach(l=>{const c=l.el,u=c.style;En(c,o),u.transform=u.webkitTransform=u.transitionDuration="";const d=c[Ua]=h=>{h&&h.target!==c||(!h||/transform$/.test(h.propertyName))&&(c.removeEventListener("transitionend",d),c[Ua]=null,ni(c,o))};c.addEventListener("transitionend",d)})}),()=>{const o=Te(t),a=Dv(o);let l=o.tag||He;s=r,r=e.default?Vh(e.default()):[];for(let c=0;c<r.length;c++){const u=r[c];u.key!=null&&Us(u,Xr(u,a,i,n))}if(s)for(let c=0;c<s.length;c++){const u=s[c];Us(u,Xr(u,a,i,n)),Vv.set(u,u.el.getBoundingClientRect())}return ye(l,null,r)}}},yT=t=>delete t.mode;Uv.props;const jD=Uv;function _T(t){const e=t.el;e[Ua]&&e[Ua](),e[rp]&&e[rp]()}function wT(t){Fv.set(t,t.el.getBoundingClientRect())}function bT(t){const e=Vv.get(t),n=Fv.get(t),i=e.left-n.left,s=e.top-n.top;if(i||s){const r=t.el.style;return r.transform=r.webkitTransform=`translate(${i}px,${s}px)`,r.transitionDuration="0s",t}}function ET(t,e,n){const i=t.cloneNode(),s=t[js];s&&s.forEach(a=>{a.split(/\s+/).forEach(l=>l&&i.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&i.classList.add(a)),i.style.display="none";const r=e.nodeType===1?e:e.parentNode;r.appendChild(i);const{hasTransform:o}=Mv(i);return r.removeChild(i),o}const op=t=>{const e=t.props["onUpdate:modelValue"]||!1;return re(e)?n=>qs(e,n):e};function TT(t){t.target.composing=!0}function ap(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Uc=Symbol("_assign"),WD={created(t,{modifiers:{lazy:e,trim:n,number:i}},s){t[Uc]=op(s);const r=i||s.props&&s.props.type==="number";Ts(t,e?"change":"input",o=>{if(o.target.composing)return;let a=t.value;n&&(a=a.trim()),r&&(a=mu(a)),t[Uc](a)}),n&&Ts(t,"change",()=>{t.value=t.value.trim()}),e||(Ts(t,"compositionstart",TT),Ts(t,"compositionend",ap),Ts(t,"change",ap))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,modifiers:{lazy:n,trim:i,number:s}},r){if(t[Uc]=op(r),t.composing)return;const o=s||t.type==="number"?mu(t.value):t.value,a=e??"";o!==a&&(document.activeElement===t&&t.type!=="range"&&(n||i&&t.value.trim()===a)||(t.value=a))}},IT=["ctrl","shift","alt","meta"],CT={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>IT.some(n=>t[`${n}Key`]&&!e.includes(n))},Kt=(t,e)=>(n,...i)=>{for(let s=0;s<e.length;s++){const r=CT[e[s]];if(r&&r(n,e))return}return t(n,...i)},kT={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Bv=(t,e)=>n=>{if(!("key"in n))return;const i=ds(n.key);if(e.some(s=>s===i||kT[s]===i))return t(n)},ST=Ge({patchProp:gT},eT);let lp;function AT(){return lp||(lp=NE(ST))}const Hv=(...t)=>{const e=AT().createApp(...t),{mount:n}=e;return e.mount=i=>{const s=xT(i);if(!s)return;const r=e._component;!de(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.innerHTML="";const o=n(s,!1,s instanceof SVGElement);return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function xT(t){return Be(t)?document.querySelector(t):t}/*!
  * vue-router v4.1.5
  * (c) 2022 Eduardo San Martin Morote
  * @license MIT
  */const Is=typeof window<"u";function qT(t){return t.__esModule||t[Symbol.toStringTag]==="Module"}const Oe=Object.assign;function Bc(t,e){const n={};for(const i in e){const s=e[i];n[i]=an(s)?s.map(t):t(s)}return n}const Nr=()=>{},an=Array.isArray,RT=/\/$/,PT=t=>t.replace(RT,"");function Hc(t,e,n="/"){let i,s={},r="",o="";const a=e.indexOf("#");let l=e.indexOf("?");return a<l&&a>=0&&(l=-1),l>-1&&(i=e.slice(0,l),r=e.slice(l+1,a>-1?a:e.length),s=t(r)),a>-1&&(i=i||e.slice(0,a),o=e.slice(a,e.length)),i=DT(i??e,n),{fullPath:i+(r&&"?")+r+o,path:i,query:s,hash:o}}function OT(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function cp(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function LT(t,e,n){const i=e.matched.length-1,s=n.matched.length-1;return i>-1&&i===s&&Ws(e.matched[i],n.matched[s])&&zv(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function Ws(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function zv(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n in t)if(!NT(t[n],e[n]))return!1;return!0}function NT(t,e){return an(t)?up(t,e):an(e)?up(e,t):t===e}function up(t,e){return an(e)?t.length===e.length&&t.every((n,i)=>n===e[i]):t.length===1&&t[0]===e}function DT(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),i=t.split("/");let s=n.length-1,r,o;for(r=0;r<i.length;r++)if(o=i[r],o!==".")if(o==="..")s>1&&s--;else break;return n.slice(0,s).join("/")+"/"+i.slice(r-(r===i.length?1:0)).join("/")}var to;(function(t){t.pop="pop",t.push="push"})(to||(to={}));var Dr;(function(t){t.back="back",t.forward="forward",t.unknown=""})(Dr||(Dr={}));function MT(t){if(!t)if(Is){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),PT(t)}const $T=/^[^#]+#/;function VT(t,e){return t.replace($T,"#")+e}function FT(t,e){const n=document.documentElement.getBoundingClientRect(),i=t.getBoundingClientRect();return{behavior:e.behavior,left:i.left-n.left-(e.left||0),top:i.top-n.top-(e.top||0)}}const Ll=()=>({left:window.pageXOffset,top:window.pageYOffset});function UT(t){let e;if("el"in t){const n=t.el,i=typeof n=="string"&&n.startsWith("#"),s=typeof n=="string"?i?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!s)return;e=FT(s,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.pageXOffset,e.top!=null?e.top:window.pageYOffset)}function hp(t,e){return(history.state?history.state.position-e:-1)+t}const Ru=new Map;function BT(t,e){Ru.set(t,e)}function HT(t){const e=Ru.get(t);return Ru.delete(t),e}let zT=()=>location.protocol+"//"+location.host;function jv(t,e){const{pathname:n,search:i,hash:s}=e,r=t.indexOf("#");if(r>-1){let a=s.includes(t.slice(r))?t.slice(r).length:1,l=s.slice(a);return l[0]!=="/"&&(l="/"+l),cp(l,"")}return cp(n,t)+i+s}function jT(t,e,n,i){let s=[],r=[],o=null;const a=({state:h})=>{const f=jv(t,location),m=n.value,y=e.value;let w=0;if(h){if(n.value=f,e.value=h,o&&o===m){o=null;return}w=y?h.position-y.position:0}else i(f);s.forEach(b=>{b(n.value,m,{delta:w,type:to.pop,direction:w?w>0?Dr.forward:Dr.back:Dr.unknown})})};function l(){o=n.value}function c(h){s.push(h);const f=()=>{const m=s.indexOf(h);m>-1&&s.splice(m,1)};return r.push(f),f}function u(){const{history:h}=window;h.state&&h.replaceState(Oe({},h.state,{scroll:Ll()}),"")}function d(){for(const h of r)h();r=[],window.removeEventListener("popstate",a),window.removeEventListener("beforeunload",u)}return window.addEventListener("popstate",a),window.addEventListener("beforeunload",u),{pauseListeners:l,listen:c,destroy:d}}function dp(t,e,n,i=!1,s=!1){return{back:t,current:e,forward:n,replaced:i,position:window.history.length,scroll:s?Ll():null}}function WT(t){const{history:e,location:n}=window,i={value:jv(t,n)},s={value:e.state};s.value||r(i.value,{back:null,current:i.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function r(l,c,u){const d=t.indexOf("#"),h=d>-1?(n.host&&document.querySelector("base")?t:t.slice(d))+l:zT()+t+l;try{e[u?"replaceState":"pushState"](c,"",h),s.value=c}catch(f){console.error(f),n[u?"replace":"assign"](h)}}function o(l,c){const u=Oe({},e.state,dp(s.value.back,l,s.value.forward,!0),c,{position:s.value.position});r(l,u,!0),i.value=l}function a(l,c){const u=Oe({},s.value,e.state,{forward:l,scroll:Ll()});r(u.current,u,!0);const d=Oe({},dp(i.value,l,null),{position:u.position+1},c);r(l,d,!1),i.value=l}return{location:i,state:s,push:a,replace:o}}function KT(t){t=MT(t);const e=WT(t),n=jT(t,e.state,e.location,e.replace);function i(r,o=!0){o||n.pauseListeners(),history.go(r)}const s=Oe({location:"",base:t,go:i,createHref:VT.bind(null,t)},e,n);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>e.state.value}),s}function GT(t){return typeof t=="string"||t&&typeof t=="object"}function Wv(t){return typeof t=="string"||typeof t=="symbol"}const ei={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0},Kv=Symbol("");var fp;(function(t){t[t.aborted=4]="aborted",t[t.cancelled=8]="cancelled",t[t.duplicated=16]="duplicated"})(fp||(fp={}));function Ks(t,e){return Oe(new Error,{type:t,[Kv]:!0},e)}function _n(t,e){return t instanceof Error&&Kv in t&&(e==null||!!(t.type&e))}const pp="[^/]+?",QT={sensitive:!1,strict:!1,start:!0,end:!0},YT=/[.+*?^${}()[\]/\\]/g;function XT(t,e){const n=Oe({},QT,e),i=[];let s=n.start?"^":"";const r=[];for(const c of t){const u=c.length?[]:[90];n.strict&&!c.length&&(s+="/");for(let d=0;d<c.length;d++){const h=c[d];let f=40+(n.sensitive?.25:0);if(h.type===0)d||(s+="/"),s+=h.value.replace(YT,"\\$&"),f+=40;else if(h.type===1){const{value:m,repeatable:y,optional:w,regexp:b}=h;r.push({name:m,repeatable:y,optional:w});const v=b||pp;if(v!==pp){f+=10;try{new RegExp(`(${v})`)}catch(_){throw new Error(`Invalid custom RegExp for param "${m}" (${v}): `+_.message)}}let E=y?`((?:${v})(?:/(?:${v}))*)`:`(${v})`;d||(E=w&&c.length<2?`(?:/${E})`:"/"+E),w&&(E+="?"),s+=E,f+=20,w&&(f+=-8),y&&(f+=-20),v===".*"&&(f+=-50)}u.push(f)}i.push(u)}if(n.strict&&n.end){const c=i.length-1;i[c][i[c].length-1]+=.7000000000000001}n.strict||(s+="/?"),n.end?s+="$":n.strict&&(s+="(?:/|$)");const o=new RegExp(s,n.sensitive?"":"i");function a(c){const u=c.match(o),d={};if(!u)return null;for(let h=1;h<u.length;h++){const f=u[h]||"",m=r[h-1];d[m.name]=f&&m.repeatable?f.split("/"):f}return d}function l(c){let u="",d=!1;for(const h of t){(!d||!u.endsWith("/"))&&(u+="/"),d=!1;for(const f of h)if(f.type===0)u+=f.value;else if(f.type===1){const{value:m,repeatable:y,optional:w}=f,b=m in c?c[m]:"";if(an(b)&&!y)throw new Error(`Provided param "${m}" is an array but it is not repeatable (* or + modifiers)`);const v=an(b)?b.join("/"):b;if(!v)if(w)h.length<2&&(u.endsWith("/")?u=u.slice(0,-1):d=!0);else throw new Error(`Missing required param "${m}"`);u+=v}}return u||"/"}return{re:o,score:i,keys:r,parse:a,stringify:l}}function JT(t,e){let n=0;for(;n<t.length&&n<e.length;){const i=e[n]-t[n];if(i)return i;n++}return t.length<e.length?t.length===1&&t[0]===80?-1:1:t.length>e.length?e.length===1&&e[0]===80?1:-1:0}function ZT(t,e){let n=0;const i=t.score,s=e.score;for(;n<i.length&&n<s.length;){const r=JT(i[n],s[n]);if(r)return r;n++}if(Math.abs(s.length-i.length)===1){if(mp(i))return 1;if(mp(s))return-1}return s.length-i.length}function mp(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const eI={type:0,value:""},tI=/[a-zA-Z0-9_]/;function nI(t){if(!t)return[[]];if(t==="/")return[[eI]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(f){throw new Error(`ERR (${n})/"${c}": ${f}`)}let n=0,i=n;const s=[];let r;function o(){r&&s.push(r),r=[]}let a=0,l,c="",u="";function d(){c&&(n===0?r.push({type:0,value:c}):n===1||n===2||n===3?(r.length>1&&(l==="*"||l==="+")&&e(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),r.push({type:1,value:c,regexp:u,repeatable:l==="*"||l==="+",optional:l==="*"||l==="?"})):e("Invalid state to consume buffer"),c="")}function h(){c+=l}for(;a<t.length;){if(l=t[a++],l==="\\"&&n!==2){i=n,n=4;continue}switch(n){case 0:l==="/"?(c&&d(),o()):l===":"?(d(),n=1):h();break;case 4:h(),n=i;break;case 1:l==="("?n=2:tI.test(l)?h():(d(),n=0,l!=="*"&&l!=="?"&&l!=="+"&&a--);break;case 2:l===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+l:n=3:u+=l;break;case 3:d(),n=0,l!=="*"&&l!=="?"&&l!=="+"&&a--,u="";break;default:e("Unknown state");break}}return n===2&&e(`Unfinished custom RegExp for param "${c}"`),d(),o(),s}function iI(t,e,n){const i=XT(nI(t.path),n),s=Oe(i,{record:t,parent:e,children:[],alias:[]});return e&&!s.record.aliasOf==!e.record.aliasOf&&e.children.push(s),s}function sI(t,e){const n=[],i=new Map;e=yp({strict:!1,end:!0,sensitive:!1},e);function s(u){return i.get(u)}function r(u,d,h){const f=!h,m=rI(u);m.aliasOf=h&&h.record;const y=yp(e,u),w=[m];if("alias"in u){const E=typeof u.alias=="string"?[u.alias]:u.alias;for(const _ of E)w.push(Oe({},m,{components:h?h.record.components:m.components,path:_,aliasOf:h?h.record:m}))}let b,v;for(const E of w){const{path:_}=E;if(d&&_[0]!=="/"){const x=d.record.path,q=x[x.length-1]==="/"?"":"/";E.path=d.record.path+(_&&q+_)}if(b=iI(E,d,y),h?h.alias.push(b):(v=v||b,v!==b&&v.alias.push(b),f&&u.name&&!vp(b)&&o(u.name)),m.children){const x=m.children;for(let q=0;q<x.length;q++)r(x[q],b,h&&h.children[q])}h=h||b,l(b)}return v?()=>{o(v)}:Nr}function o(u){if(Wv(u)){const d=i.get(u);d&&(i.delete(u),n.splice(n.indexOf(d),1),d.children.forEach(o),d.alias.forEach(o))}else{const d=n.indexOf(u);d>-1&&(n.splice(d,1),u.record.name&&i.delete(u.record.name),u.children.forEach(o),u.alias.forEach(o))}}function a(){return n}function l(u){let d=0;for(;d<n.length&&ZT(u,n[d])>=0&&(u.record.path!==n[d].record.path||!Gv(u,n[d]));)d++;n.splice(d,0,u),u.record.name&&!vp(u)&&i.set(u.record.name,u)}function c(u,d){let h,f={},m,y;if("name"in u&&u.name){if(h=i.get(u.name),!h)throw Ks(1,{location:u});y=h.record.name,f=Oe(gp(d.params,h.keys.filter(v=>!v.optional).map(v=>v.name)),u.params&&gp(u.params,h.keys.map(v=>v.name))),m=h.stringify(f)}else if("path"in u)m=u.path,h=n.find(v=>v.re.test(m)),h&&(f=h.parse(m),y=h.record.name);else{if(h=d.name?i.get(d.name):n.find(v=>v.re.test(d.path)),!h)throw Ks(1,{location:u,currentLocation:d});y=h.record.name,f=Oe({},d.params,u.params),m=h.stringify(f)}const w=[];let b=h;for(;b;)w.unshift(b.record),b=b.parent;return{name:y,path:m,params:f,matched:w,meta:aI(w)}}return t.forEach(u=>r(u)),{addRoute:r,resolve:c,removeRoute:o,getRoutes:a,getRecordMatcher:s}}function gp(t,e){const n={};for(const i of e)i in t&&(n[i]=t[i]);return n}function rI(t){return{path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:void 0,beforeEnter:t.beforeEnter,props:oI(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}}}function oI(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const i in t.components)e[i]=typeof n=="boolean"?n:n[i];return e}function vp(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function aI(t){return t.reduce((e,n)=>Oe(e,n.meta),{})}function yp(t,e){const n={};for(const i in t)n[i]=i in e?e[i]:t[i];return n}function Gv(t,e){return e.children.some(n=>n===t||Gv(t,n))}const Qv=/#/g,lI=/&/g,cI=/\//g,uI=/=/g,hI=/\?/g,Yv=/\+/g,dI=/%5B/g,fI=/%5D/g,Xv=/%5E/g,pI=/%60/g,Jv=/%7B/g,mI=/%7C/g,Zv=/%7D/g,gI=/%20/g;function Wh(t){return encodeURI(""+t).replace(mI,"|").replace(dI,"[").replace(fI,"]")}function vI(t){return Wh(t).replace(Jv,"{").replace(Zv,"}").replace(Xv,"^")}function Pu(t){return Wh(t).replace(Yv,"%2B").replace(gI,"+").replace(Qv,"%23").replace(lI,"%26").replace(pI,"`").replace(Jv,"{").replace(Zv,"}").replace(Xv,"^")}function yI(t){return Pu(t).replace(uI,"%3D")}function _I(t){return Wh(t).replace(Qv,"%23").replace(hI,"%3F")}function wI(t){return t==null?"":_I(t).replace(cI,"%2F")}function Ba(t){try{return decodeURIComponent(""+t)}catch{}return""+t}function bI(t){const e={};if(t===""||t==="?")return e;const i=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<i.length;++s){const r=i[s].replace(Yv," "),o=r.indexOf("="),a=Ba(o<0?r:r.slice(0,o)),l=o<0?null:Ba(r.slice(o+1));if(a in e){let c=e[a];an(c)||(c=e[a]=[c]),c.push(l)}else e[a]=l}return e}function _p(t){let e="";for(let n in t){const i=t[n];if(n=yI(n),i==null){i!==void 0&&(e+=(e.length?"&":"")+n);continue}(an(i)?i.map(r=>r&&Pu(r)):[i&&Pu(i)]).forEach(r=>{r!==void 0&&(e+=(e.length?"&":"")+n,r!=null&&(e+="="+r))})}return e}function EI(t){const e={};for(const n in t){const i=t[n];i!==void 0&&(e[n]=an(i)?i.map(s=>s==null?null:""+s):i==null?i:""+i)}return e}const TI=Symbol(""),wp=Symbol(""),Nl=Symbol(""),Kh=Symbol(""),Ou=Symbol("");function br(){let t=[];function e(i){return t.push(i),()=>{const s=t.indexOf(i);s>-1&&t.splice(s,1)}}function n(){t=[]}return{add:e,list:()=>t,reset:n}}function ai(t,e,n,i,s){const r=i&&(i.enterCallbacks[s]=i.enterCallbacks[s]||[]);return()=>new Promise((o,a)=>{const l=d=>{d===!1?a(Ks(4,{from:n,to:e})):d instanceof Error?a(d):GT(d)?a(Ks(2,{from:e,to:d})):(r&&i.enterCallbacks[s]===r&&typeof d=="function"&&r.push(d),o())},c=t.call(i&&i.instances[s],e,n,l);let u=Promise.resolve(c);t.length<3&&(u=u.then(l)),u.catch(d=>a(d))})}function zc(t,e,n,i){const s=[];for(const r of t)for(const o in r.components){let a=r.components[o];if(!(e!=="beforeRouteEnter"&&!r.instances[o]))if(II(a)){const c=(a.__vccOpts||a)[e];c&&s.push(ai(c,n,i,r,o))}else{let l=a();s.push(()=>l.then(c=>{if(!c)return Promise.reject(new Error(`Couldn't resolve component "${o}" at "${r.path}"`));const u=qT(c)?c.default:c;r.components[o]=u;const h=(u.__vccOpts||u)[e];return h&&ai(h,n,i,r,o)()}))}}return s}function II(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function bp(t){const e=on(Nl),n=on(Kh),i=ve(()=>e.resolve(Pt(t.to))),s=ve(()=>{const{matched:l}=i.value,{length:c}=l,u=l[c-1],d=n.matched;if(!u||!d.length)return-1;const h=d.findIndex(Ws.bind(null,u));if(h>-1)return h;const f=Ep(l[c-2]);return c>1&&Ep(u)===f&&d[d.length-1].path!==f?d.findIndex(Ws.bind(null,l[c-2])):h}),r=ve(()=>s.value>-1&&AI(n.params,i.value.params)),o=ve(()=>s.value>-1&&s.value===n.matched.length-1&&zv(n.params,i.value.params));function a(l={}){return SI(l)?e[Pt(t.replace)?"replace":"push"](Pt(t.to)).catch(Nr):Promise.resolve()}return{route:i,href:ve(()=>i.value.href),isActive:r,isExactActive:o,navigate:a}}const CI=Ye({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"}},useLink:bp,setup(t,{slots:e}){const n=Bn(bp(t)),{options:i}=on(Nl),s=ve(()=>({[Tp(t.activeClass,i.linkActiveClass,"router-link-active")]:n.isActive,[Tp(t.exactActiveClass,i.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const r=e.default&&e.default(n);return t.custom?r:Pl("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:s.value},r)}}}),kI=CI;function SI(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function AI(t,e){for(const n in e){const i=e[n],s=t[n];if(typeof i=="string"){if(i!==s)return!1}else if(!an(s)||s.length!==i.length||i.some((r,o)=>r!==s[o]))return!1}return!0}function Ep(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const Tp=(t,e,n)=>t??e??n,xI=Ye({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const i=on(Ou),s=ve(()=>t.route||i.value),r=on(wp,0),o=ve(()=>{let c=Pt(r);const{matched:u}=s.value;let d;for(;(d=u[c])&&!d.components;)c++;return c}),a=ve(()=>s.value.matched[o.value]);wa(wp,ve(()=>o.value+1)),wa(TI,a),wa(Ou,s);const l=ie();return _t(()=>[l.value,a.value,t.name],([c,u,d],[h,f,m])=>{u&&(u.instances[d]=c,f&&f!==u&&c&&c===h&&(u.leaveGuards.size||(u.leaveGuards=f.leaveGuards),u.updateGuards.size||(u.updateGuards=f.updateGuards))),c&&u&&(!f||!Ws(u,f)||!h)&&(u.enterCallbacks[d]||[]).forEach(y=>y(c))},{flush:"post"}),()=>{const c=s.value,u=t.name,d=a.value,h=d&&d.components[u];if(!h)return Ip(n.default,{Component:h,route:c});const f=d.props[u],m=f?f===!0?c.params:typeof f=="function"?f(c):f:null,w=Pl(h,Oe({},m,e,{onVnodeUnmounted:b=>{b.component.isUnmounted&&(d.instances[u]=null)},ref:l}));return Ip(n.default,{Component:w,route:c})||w}}});function Ip(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const qI=xI;function RI(t){const e=sI(t.routes,t),n=t.parseQuery||bI,i=t.stringifyQuery||_p,s=t.history,r=br(),o=br(),a=br(),l=U0(ei);let c=ei;Is&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=Bc.bind(null,R=>""+R),d=Bc.bind(null,wI),h=Bc.bind(null,Ba);function f(R,K){let S,U;return Wv(R)?(S=e.getRecordMatcher(R),U=K):U=R,e.addRoute(U,S)}function m(R){const K=e.getRecordMatcher(R);K&&e.removeRoute(K)}function y(){return e.getRoutes().map(R=>R.record)}function w(R){return!!e.getRecordMatcher(R)}function b(R,K){if(K=Oe({},K||l.value),typeof R=="string"){const p=Hc(n,R,K.path),g=e.resolve({path:p.path},K),I=s.createHref(p.fullPath);return Oe(p,g,{params:h(g.params),hash:Ba(p.hash),redirectedFrom:void 0,href:I})}let S;if("path"in R)S=Oe({},R,{path:Hc(n,R.path,K.path).path});else{const p=Oe({},R.params);for(const g in p)p[g]==null&&delete p[g];S=Oe({},R,{params:d(R.params)}),K.params=d(K.params)}const U=e.resolve(S,K),X=R.hash||"";U.params=u(h(U.params));const ke=OT(i,Oe({},R,{hash:vI(X),path:U.path})),ue=s.createHref(ke);return Oe({fullPath:ke,hash:X,query:i===_p?EI(R.query):R.query||{}},U,{redirectedFrom:void 0,href:ue})}function v(R){return typeof R=="string"?Hc(n,R,l.value.path):Oe({},R)}function E(R,K){if(c!==R)return Ks(8,{from:K,to:R})}function _(R){return D(R)}function x(R){return _(Oe(v(R),{replace:!0}))}function q(R){const K=R.matched[R.matched.length-1];if(K&&K.redirect){const{redirect:S}=K;let U=typeof S=="function"?S(R):S;return typeof U=="string"&&(U=U.includes("?")||U.includes("#")?U=v(U):{path:U},U.params={}),Oe({query:R.query,hash:R.hash,params:"path"in U?{}:R.params},U)}}function D(R,K){const S=c=b(R),U=l.value,X=R.state,ke=R.force,ue=R.replace===!0,p=q(S);if(p)return D(Oe(v(p),{state:typeof p=="object"?Oe({},X,p.state):X,force:ke,replace:ue}),K||S);const g=S;g.redirectedFrom=K;let I;return!ke&&LT(i,U,S)&&(I=Ks(16,{to:g,from:U}),$t(U,U,!0,!1)),(I?Promise.resolve(I):M(g,U)).catch(A=>_n(A)?_n(A,2)?A:Ne(A):me(A,g,U)).then(A=>{if(A){if(_n(A,2))return D(Oe({replace:ue},v(A.to),{state:typeof A.to=="object"?Oe({},X,A.to.state):X,force:ke}),K||g)}else A=Z(g,U,!0,ue,X);return z(g,U,A),A})}function T(R,K){const S=E(R,K);return S?Promise.reject(S):Promise.resolve()}function M(R,K){let S;const[U,X,ke]=PI(R,K);S=zc(U.reverse(),"beforeRouteLeave",R,K);for(const p of U)p.leaveGuards.forEach(g=>{S.push(ai(g,R,K))});const ue=T.bind(null,R,K);return S.push(ue),bs(S).then(()=>{S=[];for(const p of r.list())S.push(ai(p,R,K));return S.push(ue),bs(S)}).then(()=>{S=zc(X,"beforeRouteUpdate",R,K);for(const p of X)p.updateGuards.forEach(g=>{S.push(ai(g,R,K))});return S.push(ue),bs(S)}).then(()=>{S=[];for(const p of R.matched)if(p.beforeEnter&&!K.matched.includes(p))if(an(p.beforeEnter))for(const g of p.beforeEnter)S.push(ai(g,R,K));else S.push(ai(p.beforeEnter,R,K));return S.push(ue),bs(S)}).then(()=>(R.matched.forEach(p=>p.enterCallbacks={}),S=zc(ke,"beforeRouteEnter",R,K),S.push(ue),bs(S))).then(()=>{S=[];for(const p of o.list())S.push(ai(p,R,K));return S.push(ue),bs(S)}).catch(p=>_n(p,8)?p:Promise.reject(p))}function z(R,K,S){for(const U of a.list())U(R,K,S)}function Z(R,K,S,U,X){const ke=E(R,K);if(ke)return ke;const ue=K===ei,p=Is?history.state:{};S&&(U||ue?s.replace(R.fullPath,Oe({scroll:ue&&p&&p.scroll},X)):s.push(R.fullPath,X)),l.value=R,$t(R,K,S,ue),Ne()}let j;function oe(){j||(j=s.listen((R,K,S)=>{if(!Di.listening)return;const U=b(R),X=q(U);if(X){D(Oe(X,{replace:!0}),U).catch(Nr);return}c=U;const ke=l.value;Is&&BT(hp(ke.fullPath,S.delta),Ll()),M(U,ke).catch(ue=>_n(ue,12)?ue:_n(ue,2)?(D(ue.to,U).then(p=>{_n(p,20)&&!S.delta&&S.type===to.pop&&s.go(-1,!1)}).catch(Nr),Promise.reject()):(S.delta&&s.go(-S.delta,!1),me(ue,U,ke))).then(ue=>{ue=ue||Z(U,ke,!1),ue&&(S.delta&&!_n(ue,8)?s.go(-S.delta,!1):S.type===to.pop&&_n(ue,20)&&s.go(-1,!1)),z(U,ke,ue)}).catch(Nr)}))}let we=br(),et=br(),qe;function me(R,K,S){Ne(R);const U=et.list();return U.length?U.forEach(X=>X(R,K,S)):console.error(R),Promise.reject(R)}function pe(){return qe&&l.value!==ei?Promise.resolve():new Promise((R,K)=>{we.add([R,K])})}function Ne(R){return qe||(qe=!R,oe(),we.list().forEach(([K,S])=>R?S(R):K()),we.reset()),R}function $t(R,K,S,U){const{scrollBehavior:X}=t;if(!Is||!X)return Promise.resolve();const ke=!S&&HT(hp(R.fullPath,0))||(U||!S)&&history.state&&history.state.scroll||null;return di().then(()=>X(R,K,ke)).then(ue=>ue&&UT(ue)).catch(ue=>me(ue,R,K))}const tt=R=>s.go(R);let je;const Zt=new Set,Di={currentRoute:l,listening:!0,addRoute:f,removeRoute:m,hasRoute:w,getRoutes:y,resolve:b,options:t,push:_,replace:x,go:tt,back:()=>tt(-1),forward:()=>tt(1),beforeEach:r.add,beforeResolve:o.add,afterEach:a.add,onError:et.add,isReady:pe,install(R){const K=this;R.component("RouterLink",kI),R.component("RouterView",qI),R.config.globalProperties.$router=K,Object.defineProperty(R.config.globalProperties,"$route",{enumerable:!0,get:()=>Pt(l)}),Is&&!je&&l.value===ei&&(je=!0,_(s.location).catch(X=>{}));const S={};for(const X in ei)S[X]=ve(()=>l.value[X]);R.provide(Nl,K),R.provide(Kh,Bn(S)),R.provide(Ou,l);const U=R.unmount;Zt.add(R),R.unmount=function(){Zt.delete(R),Zt.size<1&&(c=ei,j&&j(),j=null,l.value=ei,je=!1,qe=!1),U()}}};return Di}function bs(t){return t.reduce((e,n)=>e.then(()=>n()),Promise.resolve())}function PI(t,e){const n=[],i=[],s=[],r=Math.max(e.matched.length,t.matched.length);for(let o=0;o<r;o++){const a=e.matched[o];a&&(t.matched.find(c=>Ws(c,a))?i.push(a):n.push(a));const l=t.matched[o];l&&(e.matched.find(c=>Ws(c,l))||s.push(l))}return[n,i,s]}function Gh(){return on(Nl)}function ur(){return on(Kh)}var Cp;const ey=typeof window<"u",OI=t=>typeof t=="string",jc=()=>{};ey&&((Cp=window==null?void 0:window.navigator)!=null&&Cp.userAgent)&&/iP(ad|hone|od)/.test(window.navigator.userAgent);function LI(t){return typeof t=="function"?t():Pt(t)}function NI(t){return t}function DI(t){return Hg()?(_0(t),!0):!1}function MI(t,e=!0){Eo()?ln(t):e?t():di(t)}function Sr(t){var e;const n=LI(t);return(e=n==null?void 0:n.$el)!=null?e:n}const Qh=ey?window:void 0;function Cs(...t){let e,n,i,s;if(OI(t[0])?([n,i,s]=t,e=Qh):[e,n,i,s]=t,!e)return jc;let r=jc;const o=_t(()=>Sr(e),l=>{r(),l&&(l.addEventListener(n,i,s),r=()=>{l.removeEventListener(n,i,s),r=jc})},{immediate:!0,flush:"post"}),a=()=>{o(),r()};return DI(a),a}function Ha(t,e,n={}){const{window:i=Qh,ignore:s,capture:r=!0,detectIframe:o=!1}=n;if(!i)return;const a=ie(!0);let l;const c=h=>{i.clearTimeout(l);const f=Sr(t),m=h.composedPath();!f||f===h.target||m.includes(f)||!a.value||s&&s.length>0&&s.some(y=>{const w=Sr(y);return w&&(h.target===w||m.includes(w))})||e(h)},u=[Cs(i,"click",c,{passive:!0,capture:r}),Cs(i,"pointerdown",h=>{const f=Sr(t);a.value=!!f&&!h.composedPath().includes(f)},{passive:!0}),Cs(i,"pointerup",h=>{if(h.button===0){const f=h.composedPath();h.composedPath=()=>f,l=i.setTimeout(()=>c(h),50)}},{passive:!0}),o&&Cs(i,"blur",h=>{var f;const m=Sr(t);((f=document.activeElement)==null?void 0:f.tagName)==="IFRAME"&&!(m!=null&&m.contains(document.activeElement))&&e(h)})].filter(Boolean);return()=>u.forEach(h=>h())}const kp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Sp="__vueuse_ssr_handlers__";kp[Sp]=kp[Sp]||{};var Ap;(function(t){t.UP="UP",t.RIGHT="RIGHT",t.DOWN="DOWN",t.LEFT="LEFT",t.NONE="NONE"})(Ap||(Ap={}));var $I=Object.defineProperty,xp=Object.getOwnPropertySymbols,VI=Object.prototype.hasOwnProperty,FI=Object.prototype.propertyIsEnumerable,qp=(t,e,n)=>e in t?$I(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,UI=(t,e)=>{for(var n in e||(e={}))VI.call(e,n)&&qp(t,n,e[n]);if(xp)for(var n of xp(e))FI.call(e,n)&&qp(t,n,e[n]);return t};const BI={easeInSine:[.12,0,.39,0],easeOutSine:[.61,1,.88,1],easeInOutSine:[.37,0,.63,1],easeInQuad:[.11,0,.5,0],easeOutQuad:[.5,1,.89,1],easeInOutQuad:[.45,0,.55,1],easeInCubic:[.32,0,.67,0],easeOutCubic:[.33,1,.68,1],easeInOutCubic:[.65,0,.35,1],easeInQuart:[.5,0,.75,0],easeOutQuart:[.25,1,.5,1],easeInOutQuart:[.76,0,.24,1],easeInQuint:[.64,0,.78,0],easeOutQuint:[.22,1,.36,1],easeInOutQuint:[.83,0,.17,1],easeInExpo:[.7,0,.84,0],easeOutExpo:[.16,1,.3,1],easeInOutExpo:[.87,0,.13,1],easeInCirc:[.55,0,1,.45],easeOutCirc:[0,.55,.45,1],easeInOutCirc:[.85,0,.15,1],easeInBack:[.36,0,.66,-.56],easeOutBack:[.34,1.56,.64,1],easeInOutBack:[.68,-.6,.32,1.6]};UI({linear:NI},BI);function ty(t={}){const{window:e=Qh,initialWidth:n=1/0,initialHeight:i=1/0,listenOrientation:s=!0,includeScrollbar:r=!0}=t,o=ie(n),a=ie(i),l=()=>{e&&(r?(o.value=e.innerWidth,a.value=e.innerHeight):(o.value=e.document.documentElement.clientWidth,a.value=e.document.documentElement.clientHeight))};return l(),MI(l),Cs("resize",l,{passive:!0}),s&&Cs("orientationchange",l,{passive:!0}),{width:o,height:a}}const ny="/img/cris-pride-icon.webp",iy="/img/cris-pride-text.webp",sy="data:image/svg+xml,%3csvg%20width='17'%20height='17'%20viewBox='0%200%2017%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%201'%3e%3cg%20id='Ellipse%2012'%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='%23A347FF'%20fill-opacity='0.43'/%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='url(%23paint0_linear_1577_1616)'%20fill-opacity='0.4'/%3e%3c/g%3e%3cpath%20id='Vector'%20d='M10.8965%209.75195C10.6807%209.37695%2010.2754%209.125%209.8125%209.125H9.1875C8.72461%209.125%208.31934%209.37695%208.10352%209.75195C8.44727%2010.1348%208.94531%2010.375%209.5%2010.375C10.0547%2010.375%2010.5527%2010.1338%2010.8965%209.75195ZM7%208.5C7%207.83696%207.26339%207.20107%207.73223%206.73223C8.20107%206.26339%208.83696%206%209.5%206C10.163%206%2010.7989%206.26339%2011.2678%206.73223C11.7366%207.20107%2012%207.83696%2012%208.5C12%209.16304%2011.7366%209.79893%2011.2678%2010.2678C10.7989%2010.7366%2010.163%2011%209.5%2011C8.83696%2011%208.20107%2010.7366%207.73223%2010.2678C7.26339%209.79893%207%209.16304%207%208.5ZM9.5%208.65625C9.68648%208.65625%209.86532%208.58217%209.99718%208.45031C10.129%208.31845%2010.2031%208.13961%2010.2031%207.95312C10.2031%207.76664%2010.129%207.5878%209.99718%207.45594C9.86532%207.32408%209.68648%207.25%209.5%207.25C9.31352%207.25%209.13468%207.32408%209.00282%207.45594C8.87095%207.5878%208.79688%207.76664%208.79688%207.95312C8.79688%208.13961%208.87095%208.31845%209.00282%208.45031C9.13468%208.58217%209.31352%208.65625%209.5%208.65625Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_1577_1616'%20x1='12.5'%20y1='4'%20x2='4.5'%20y2='11.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-opacity='0.72'/%3e%3cstop%20offset='1'%20stop-color='%235B28EB'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e",ry="data:image/svg+xml,%3csvg%20width='17'%20height='17'%20viewBox='0%200%2017%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%201'%3e%3cg%20id='Ellipse%2011'%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='%23A347FF'%20fill-opacity='0.43'/%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='url(%23paint0_linear_1577_1622)'%20fill-opacity='0.4'/%3e%3c/g%3e%3cpath%20id='Vector'%20d='M9.4998%206C9.34177%206%209.21409%206.13965%209.21409%206.3125V6.5C8.56232%206.64453%208.07125%207.27539%208.07125%208.03125V8.21484C8.07125%208.67383%207.91679%209.11719%207.63822%209.46094L7.57215%209.54199C7.49715%209.63379%207.47929%209.76562%207.52483%209.87793C7.57036%209.99023%207.67304%2010.0625%207.78554%2010.0625H11.2141C11.3266%2010.0625%2011.4283%209.99023%2011.4748%209.87793C11.5212%209.76562%2011.5025%209.63379%2011.4275%209.54199L11.3614%209.46094C11.0828%209.11719%2010.9284%208.6748%2010.9284%208.21484V8.03125C10.9284%207.27539%2010.4373%206.64453%209.78551%206.5V6.3125C9.78551%206.13965%209.65784%206%209.4998%206ZM9.90426%2010.8174C10.0114%2010.7002%2010.0712%2010.541%2010.0712%2010.375H9.4998H8.92838C8.92838%2010.541%208.9882%2010.7002%209.09534%2010.8174C9.20249%2010.9346%209.34802%2011%209.4998%2011C9.65159%2011%209.79712%2010.9346%209.90426%2010.8174Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_1577_1622'%20x1='12.5'%20y1='4'%20x2='4.5'%20y2='11.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-opacity='0.72'/%3e%3cstop%20offset='1'%20stop-color='%235B28EB'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e",oy="data:image/svg+xml,%3csvg%20width='17'%20height='17'%20viewBox='0%200%2017%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon%201'%3e%3cg%20id='Ellipse%2010'%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='%23A347FF'%20fill-opacity='0.43'/%3e%3ccircle%20cx='9.5'%20cy='8.5'%20r='5.5'%20fill='url(%23paint0_linear_1577_1636)'%20fill-opacity='0.4'/%3e%3c/g%3e%3cpath%20id='Vector'%20d='M11.9084%208.75223C12.0305%208.61272%2012.0305%208.38616%2011.9084%208.24665L10.6584%206.81808C10.5363%206.67857%2010.3381%206.67857%2010.216%206.81808C10.0939%206.95759%2010.0939%207.18415%2010.216%207.32366L10.9328%208.14286H8.87509C8.70223%208.14286%208.56258%208.30246%208.56258%208.5C8.56258%208.69754%208.70223%208.85714%208.87509%208.85714H10.9328L10.216%209.67634C10.0939%209.81585%2010.0939%2010.0424%2010.216%2010.1819C10.3381%2010.3214%2010.5363%2010.3214%2010.6584%2010.1819L11.9084%208.75335V8.75223ZM8.56258%206.71429C8.73544%206.71429%208.87509%206.55469%208.87509%206.35714C8.87509%206.1596%208.73544%206%208.56258%206H7.93755C7.41994%206%207%206.47991%207%207.07143V9.92857C7%2010.5201%207.41994%2011%207.93755%2011H8.56258C8.73544%2011%208.87509%2010.8404%208.87509%2010.6429C8.87509%2010.4453%208.73544%2010.2857%208.56258%2010.2857H7.93755C7.76469%2010.2857%207.62503%2010.1261%207.62503%209.92857V7.07143C7.62503%206.87388%207.76469%206.71429%207.93755%206.71429H8.56258Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_1577_1636'%20x1='12.5'%20y1='4'%20x2='4.5'%20y2='11.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-opacity='0.72'/%3e%3cstop%20offset='1'%20stop-color='%235B28EB'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e";var Rp={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ay=function(t){const e=[];let n=0;for(let i=0;i<t.length;i++){let s=t.charCodeAt(i);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&i+1<t.length&&(t.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++i)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},HI=function(t){const e=[];let n=0,i=0;for(;n<t.length;){const s=t[n++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){const r=t[n++];e[i++]=String.fromCharCode((s&31)<<6|r&63)}else if(s>239&&s<365){const r=t[n++],o=t[n++],a=t[n++],l=((s&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(l>>10)),e[i++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[i++]=String.fromCharCode((s&15)<<12|(r&63)<<6|o&63)}}return e.join("")},ly={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<t.length;s+=3){const r=t[s],o=s+1<t.length,a=o?t[s+1]:0,l=s+2<t.length,c=l?t[s+2]:0,u=r>>2,d=(r&3)<<4|a>>4;let h=(a&15)<<2|c>>6,f=c&63;l||(f=64,o||(h=64)),i.push(n[u],n[d],n[h],n[f])}return i.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(ay(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):HI(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<t.length;){const r=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const c=s<t.length?n[t.charAt(s)]:64;++s;const d=s<t.length?n[t.charAt(s)]:64;if(++s,r==null||a==null||c==null||d==null)throw Error();const h=r<<2|a>>4;if(i.push(h),c!==64){const f=a<<4&240|c>>2;if(i.push(f),d!==64){const m=c<<6&192|d;i.push(m)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},zI=function(t){const e=ay(t);return ly.encodeByteArray(e,!0)},za=function(t){return zI(t).replace(/\./g,"")},cy=function(t){try{return ly.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function St(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function jI(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(St())}function WI(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function KI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function GI(){const t=St();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function QI(){return typeof indexedDB=="object"}function YI(){return new Promise((t,e)=>{try{let n=!0;const i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(i),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var r;e(((r=s.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}function XI(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JI=()=>XI().__FIREBASE_DEFAULTS__,ZI=()=>{if(typeof process>"u")return;const t=Rp.__FIREBASE_DEFAULTS__,e=Rp.__FIREBASE_DEFAULTS_PATH__;if(t)return e&&console.warn("Values were provided for both __FIREBASE_DEFAULTS__ and __FIREBASE_DEFAULTS_PATH__. __FIREBASE_DEFAULTS_PATH__ will be ignored."),JSON.parse(t);if(e&&typeof require<"u")try{return require(e)}catch{console.warn(`Unable to read defaults from file provided to __FIREBASE_DEFAULTS_PATH__: ${e}`)}},e1=()=>{if(typeof document>"u")return;const t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/),e=t&&cy(t[1]);return e&&JSON.parse(e)},Yh=()=>JI()||ZI()||e1(),uy=t=>{var e,n;return(n=(e=Yh())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},t1=()=>{var t;return(t=Yh())===null||t===void 0?void 0:t.config},hy=t=>{var e;return(e=Yh())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n1{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,i)=>{n?this.reject(n):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,i))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function i1(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},i=e||"demo-project",s=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t),a="";return[za(JSON.stringify(n)),za(JSON.stringify(o)),a].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s1="FirebaseError";class zn extends Error{constructor(e,n,i){super(n),this.code=e,this.customData=i,this.name=s1,Object.setPrototypeOf(this,zn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,To.prototype.create)}}class To{constructor(e,n,i){this.service=e,this.serviceName=n,this.errors=i}create(e,...n){const i=n[0]||{},s=`${this.service}/${e}`,r=this.errors[e],o=r?r1(r,i):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new zn(s,a,i)}}function r1(t,e){return t.replace(o1,(n,i)=>{const s=e[i];return s!=null?String(s):`<${i}?>`})}const o1=/\{\$([^}]+)}/g;function a1(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ja(t,e){if(t===e)return!0;const n=Object.keys(t),i=Object.keys(e);for(const s of n){if(!i.includes(s))return!1;const r=t[s],o=e[s];if(Pp(r)&&Pp(o)){if(!ja(r,o))return!1}else if(r!==o)return!1}for(const s of i)if(!n.includes(s))return!1;return!0}function Pp(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Io(t){const e=[];for(const[n,i]of Object.entries(t))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function l1(t,e){const n=new c1(t,e);return n.subscribe.bind(n)}class c1{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,i){let s;if(e===void 0&&n===void 0&&i===void 0)throw new Error("Missing Observer.");u1(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:i},s.next===void 0&&(s.next=Wc),s.error===void 0&&(s.error=Wc),s.complete===void 0&&(s.complete=Wc);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function u1(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Wc(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function st(t){return t&&t._delegate?t._delegate:t}class os{constructor(e,n,i){this.name=e,this.instanceFactory=n,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h1{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const i=new n1;if(this.instancesDeferred.set(n,i),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&i.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const i=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(r){if(s)return null;throw r}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(f1(e))try{this.getOrInitializeService({instanceIdentifier:zi})}catch{}for(const[n,i]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:s});i.resolve(r)}catch{}}}}clearInstance(e=zi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=zi){return this.instances.has(e)}getOptions(e=zi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:i,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);i===a&&o.resolve(s)}return s}onInit(e,n){var i;const s=this.normalizeInstanceIdentifier(n),r=(i=this.onInitCallbacks.get(s))!==null&&i!==void 0?i:new Set;r.add(e),this.onInitCallbacks.set(s,r);const o=this.instances.get(s);return o&&e(o,s),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const i=this.onInitCallbacks.get(n);if(i)for(const s of i)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:d1(e),options:n}),this.instances.set(e,i),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=zi){return this.component?this.component.multipleInstances?e:zi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function d1(t){return t===zi?void 0:t}function f1(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p1{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new h1(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(xe||(xe={}));const m1={debug:xe.DEBUG,verbose:xe.VERBOSE,info:xe.INFO,warn:xe.WARN,error:xe.ERROR,silent:xe.SILENT},g1=xe.INFO,v1={[xe.DEBUG]:"log",[xe.VERBOSE]:"log",[xe.INFO]:"info",[xe.WARN]:"warn",[xe.ERROR]:"error"},y1=(t,e,...n)=>{if(e<t.logLevel)return;const i=new Date().toISOString(),s=v1[e];if(s)console[s](`[${i}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Xh{constructor(e){this.name=e,this._logLevel=g1,this._logHandler=y1,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in xe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?m1[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,xe.DEBUG,...e),this._logHandler(this,xe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,xe.VERBOSE,...e),this._logHandler(this,xe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,xe.INFO,...e),this._logHandler(this,xe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,xe.WARN,...e),this._logHandler(this,xe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,xe.ERROR,...e),this._logHandler(this,xe.ERROR,...e)}}const _1=(t,e)=>e.some(n=>t instanceof n);let Op,Lp;function w1(){return Op||(Op=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function b1(){return Lp||(Lp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const dy=new WeakMap,Lu=new WeakMap,fy=new WeakMap,Kc=new WeakMap,Jh=new WeakMap;function E1(t){const e=new Promise((n,i)=>{const s=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(vi(t.result)),s()},o=()=>{i(t.error),s()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&dy.set(n,t)}).catch(()=>{}),Jh.set(e,t),e}function T1(t){if(Lu.has(t))return;const e=new Promise((n,i)=>{const s=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),s()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});Lu.set(t,e)}let Nu={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Lu.get(t);if(e==="objectStoreNames")return t.objectStoreNames||fy.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return vi(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function I1(t){Nu=t(Nu)}function C1(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const i=t.call(Gc(this),e,...n);return fy.set(i,e.sort?e.sort():[e]),vi(i)}:b1().includes(t)?function(...e){return t.apply(Gc(this),e),vi(dy.get(this))}:function(...e){return vi(t.apply(Gc(this),e))}}function k1(t){return typeof t=="function"?C1(t):(t instanceof IDBTransaction&&T1(t),_1(t,w1())?new Proxy(t,Nu):t)}function vi(t){if(t instanceof IDBRequest)return E1(t);if(Kc.has(t))return Kc.get(t);const e=k1(t);return e!==t&&(Kc.set(t,e),Jh.set(e,t)),e}const Gc=t=>Jh.get(t);function S1(t,e,{blocked:n,upgrade:i,blocking:s,terminated:r}={}){const o=indexedDB.open(t,e),a=vi(o);return i&&o.addEventListener("upgradeneeded",l=>{i(vi(o.result),l.oldVersion,l.newVersion,vi(o.transaction))}),n&&o.addEventListener("blocked",()=>n()),a.then(l=>{r&&l.addEventListener("close",()=>r()),s&&l.addEventListener("versionchange",()=>s())}).catch(()=>{}),a}const A1=["get","getKey","getAll","getAllKeys","count"],x1=["put","add","delete","clear"],Qc=new Map;function Np(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Qc.get(e))return Qc.get(e);const n=e.replace(/FromIndex$/,""),i=e!==n,s=x1.includes(n);if(!(n in(i?IDBIndex:IDBObjectStore).prototype)||!(s||A1.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let c=l.store;return i&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),s&&l.done]))[0]};return Qc.set(e,r),r}I1(t=>({...t,get:(e,n,i)=>Np(e,n)||t.get(e,n,i),has:(e,n)=>!!Np(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q1{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(R1(n)){const i=n.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(n=>n).join(" ")}}function R1(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Du="@firebase/app",Dp="0.8.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const as=new Xh("@firebase/app"),P1="@firebase/app-compat",O1="@firebase/analytics-compat",L1="@firebase/analytics",N1="@firebase/app-check-compat",D1="@firebase/app-check",M1="@firebase/auth",$1="@firebase/auth-compat",V1="@firebase/database",F1="@firebase/database-compat",U1="@firebase/functions",B1="@firebase/functions-compat",H1="@firebase/installations",z1="@firebase/installations-compat",j1="@firebase/messaging",W1="@firebase/messaging-compat",K1="@firebase/performance",G1="@firebase/performance-compat",Q1="@firebase/remote-config",Y1="@firebase/remote-config-compat",X1="@firebase/storage",J1="@firebase/storage-compat",Z1="@firebase/firestore",eC="@firebase/firestore-compat",tC="firebase",nC="9.11.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mu="[DEFAULT]",iC={[Du]:"fire-core",[P1]:"fire-core-compat",[L1]:"fire-analytics",[O1]:"fire-analytics-compat",[D1]:"fire-app-check",[N1]:"fire-app-check-compat",[M1]:"fire-auth",[$1]:"fire-auth-compat",[V1]:"fire-rtdb",[F1]:"fire-rtdb-compat",[U1]:"fire-fn",[B1]:"fire-fn-compat",[H1]:"fire-iid",[z1]:"fire-iid-compat",[j1]:"fire-fcm",[W1]:"fire-fcm-compat",[K1]:"fire-perf",[G1]:"fire-perf-compat",[Q1]:"fire-rc",[Y1]:"fire-rc-compat",[X1]:"fire-gcs",[J1]:"fire-gcs-compat",[Z1]:"fire-fst",[eC]:"fire-fst-compat","fire-js":"fire-js",[tC]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wa=new Map,$u=new Map;function sC(t,e){try{t.container.addComponent(e)}catch(n){as.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Gs(t){const e=t.name;if($u.has(e))return as.debug(`There were multiple attempts to register component ${e}.`),!1;$u.set(e,t);for(const n of Wa.values())sC(n,t);return!0}function Zh(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rC={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","bad-app-name":"Illegal App name: '{$appName}","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."},yi=new To("app","Firebase",rC);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC{constructor(e,n,i){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new os("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw yi.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Co=nC;function py(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const i=Object.assign({name:Mu,automaticDataCollectionEnabled:!1},e),s=i.name;if(typeof s!="string"||!s)throw yi.create("bad-app-name",{appName:String(s)});if(n||(n=t1()),!n)throw yi.create("no-options");const r=Wa.get(s);if(r){if(ja(n,r.options)&&ja(i,r.config))return r;throw yi.create("duplicate-app",{appName:s})}const o=new p1(s);for(const l of $u.values())o.addComponent(l);const a=new oC(n,i,o);return Wa.set(s,a),a}function my(t=Mu){const e=Wa.get(t);if(!e&&t===Mu)return py();if(!e)throw yi.create("no-app",{appName:t});return e}function _i(t,e,n){var i;let s=(i=iC[t])!==null&&i!==void 0?i:t;n&&(s+=`-${n}`);const r=s.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const a=[`Unable to register library "${s}" with version "${e}":`];r&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),as.warn(a.join(" "));return}Gs(new os(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aC="firebase-heartbeat-database",lC=1,no="firebase-heartbeat-store";let Yc=null;function gy(){return Yc||(Yc=S1(aC,lC,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(no)}}}).catch(t=>{throw yi.create("idb-open",{originalErrorMessage:t.message})})),Yc}async function cC(t){var e;try{return(await gy()).transaction(no).objectStore(no).get(vy(t))}catch(n){if(n instanceof zn)as.warn(n.message);else{const i=yi.create("idb-get",{originalErrorMessage:(e=n)===null||e===void 0?void 0:e.message});as.warn(i.message)}}}async function Mp(t,e){var n;try{const s=(await gy()).transaction(no,"readwrite");return await s.objectStore(no).put(e,vy(t)),s.done}catch(i){if(i instanceof zn)as.warn(i.message);else{const s=yi.create("idb-set",{originalErrorMessage:(n=i)===null||n===void 0?void 0:n.message});as.warn(s.message)}}}function vy(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uC=1024,hC=30*24*60*60*1e3;class dC{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new pC(n),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=$p();if(this._heartbeatsCache===null&&(this._heartbeatsCache=await this._heartbeatsCachePromise),!(this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(s=>s.date===i)))return this._heartbeatsCache.heartbeats.push({date:i,agent:n}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(s=>{const r=new Date(s.date).valueOf();return Date.now()-r<=hC}),this._storage.overwrite(this._heartbeatsCache)}async getHeartbeatsHeader(){if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache===null||this._heartbeatsCache.heartbeats.length===0)return"";const e=$p(),{heartbeatsToSend:n,unsentEntries:i}=fC(this._heartbeatsCache.heartbeats),s=za(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}}function $p(){return new Date().toISOString().substring(0,10)}function fC(t,e=uC){const n=[];let i=t.slice();for(const s of t){const r=n.find(o=>o.agent===s.agent);if(r){if(r.dates.push(s.date),Vp(n)>e){r.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Vp(n)>e){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}class pC{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return QI()?YI().then(()=>!0).catch(()=>!1):!1}async read(){return await this._canUseIndexedDBPromise?await cC(this.app)||{heartbeats:[]}:{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return Mp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return Mp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Vp(t){return za(JSON.stringify({version:2,heartbeats:t})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mC(t){Gs(new os("platform-logger",e=>new q1(e),"PRIVATE")),Gs(new os("heartbeat",e=>new dC(e),"PRIVATE")),_i(Du,Dp,t),_i(Du,Dp,"esm2017"),_i("fire-js","")}mC("");function ed(t,e){var n={};for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&e.indexOf(i)<0&&(n[i]=t[i]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,i=Object.getOwnPropertySymbols(t);s<i.length;s++)e.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(t,i[s])&&(n[i[s]]=t[i[s]]);return n}function yy(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const gC=yy,_y=new To("auth","Firebase",yy());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fp=new Xh("@firebase/auth");function Ea(t,...e){Fp.logLevel<=xe.ERROR&&Fp.error(`Auth (${Co}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vn(t,...e){throw td(t,...e)}function pn(t,...e){return td(t,...e)}function wy(t,e,n){const i=Object.assign(Object.assign({},gC()),{[e]:n});return new To("auth","Firebase",i).create(e,{appName:t.name})}function vC(t,e,n){const i=n;if(!(e instanceof i))throw i.name!==e.constructor.name&&vn(t,"argument-error"),wy(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function td(t,...e){if(typeof t!="string"){const n=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=t.name),t._errorFactory.create(n,...i)}return _y.create(t,...e)}function le(t,e,...n){if(!t)throw td(e,...n)}function Cn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ea(e),new Error(e)}function Ln(t,e){t||Cn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Up=new Map;function kn(t){Ln(t instanceof Function,"Expected a class definition");let e=Up.get(t);return e?(Ln(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Up.set(t,e),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yC(t,e){const n=Zh(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),r=n.getOptions();if(ja(r,e??{}))return s;vn(s,"already-initialized")}return n.initialize({options:e})}function _C(t,e){const n=(e==null?void 0:e.persistence)||[],i=(Array.isArray(n)?n:[n]).map(kn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(i,e==null?void 0:e.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vu(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function wC(){return Bp()==="http:"||Bp()==="https:"}function Bp(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(wC()||WI()||"connection"in navigator)?navigator.onLine:!0}function EC(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ko{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ln(n>e,"Short delay should be less than long delay!"),this.isMobile=jI()||KI()}get(){return bC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nd(t,e){Ln(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class by{static initialize(e,n,i){this.fetchImpl=e,n&&(this.headersImpl=n),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;Cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;Cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;Cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"internal-error",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IC=new ko(3e4,6e4);function CC(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function Dl(t,e,n,i,s={}){return Ey(t,s,async()=>{let r={},o={};i&&(e==="GET"?o=i:r={body:JSON.stringify(i)});const a=Io(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();return l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode),by.fetch()(Ty(t,t.config.apiHost,n,a),Object.assign({method:e,headers:l,referrerPolicy:"no-referrer"},r))})}async function Ey(t,e,n){t._canInitEmulator=!1;const i=Object.assign(Object.assign({},TC),e);try{const s=new SC(t),r=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw sa(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw sa(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw sa(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw sa(t,"user-disabled",o);const u=i[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw wy(t,u,c);vn(t,u)}}catch(s){if(s instanceof zn)throw s;vn(t,"network-request-failed")}}async function kC(t,e,n,i,s={}){const r=await Dl(t,e,n,i,s);return"mfaPendingCredential"in r&&vn(t,"multi-factor-auth-required",{_serverResponse:r}),r}function Ty(t,e,n,i){const s=`${e}${n}?${i}`;return t.config.emulator?nd(t.config,s):`${t.config.apiScheme}://${s}`}class SC{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,i)=>{this.timer=setTimeout(()=>i(pn(this.auth,"network-request-failed")),IC.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function sa(t,e,n){const i={appName:t.name};n.email&&(i.email=n.email),n.phoneNumber&&(i.phoneNumber=n.phoneNumber);const s=pn(t,e,i);return s.customData._tokenResponse=n,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function AC(t,e){return Dl(t,"POST","/v1/accounts:delete",e)}async function xC(t,e){return Dl(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mr(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function qC(t,e=!1){const n=st(t),i=await n.getIdToken(e),s=id(i);le(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const r=typeof s.firebase=="object"?s.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:s,token:i,authTime:Mr(Xc(s.auth_time)),issuedAtTime:Mr(Xc(s.iat)),expirationTime:Mr(Xc(s.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Xc(t){return Number(t)*1e3}function id(t){var e;const[n,i,s]=t.split(".");if(n===void 0||i===void 0||s===void 0)return Ea("JWT malformed, contained fewer than 3 sections"),null;try{const r=cy(i);return r?JSON.parse(r):(Ea("Failed to decode base64 JWT payload"),null)}catch(r){return Ea("Caught error parsing JWT payload as JSON",(e=r)===null||e===void 0?void 0:e.toString()),null}}function RC(t){const e=id(t);return le(e,"internal-error"),le(typeof e.exp<"u","internal-error"),le(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function io(t,e,n=!1){if(n)return e;try{return await e}catch(i){throw i instanceof zn&&PC(i)&&t.auth.currentUser===t&&await t.auth.signOut(),i}}function PC({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;const s=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){var e;try{await this.user.getIdToken(!0)}catch(n){((e=n)===null||e===void 0?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iy{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Mr(this.lastLoginAt),this.creationTime=Mr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ka(t){var e;const n=t.auth,i=await t.getIdToken(),s=await io(t,xC(n,{idToken:i}));le(s==null?void 0:s.users.length,n,"internal-error");const r=s.users[0];t._notifyReloadListener(r);const o=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?DC(r.providerUserInfo):[],a=NC(t.providerData,o),l=t.isAnonymous,c=!(t.email&&r.passwordHash)&&!(a!=null&&a.length),u=l?c:!1,d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new Iy(r.createdAt,r.lastLoginAt),isAnonymous:u};Object.assign(t,d)}async function LC(t){const e=st(t);await Ka(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function NC(t,e){return[...t.filter(i=>!e.some(s=>s.providerId===i.providerId)),...e]}function DC(t){return t.map(e=>{var{providerId:n}=e,i=ed(e,["providerId"]);return{providerId:n,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function MC(t,e){const n=await Ey(t,{},async()=>{const i=Io({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:r}=t.config,o=Ty(t,s,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",by.fetch()(o,{method:"POST",headers:a,body:i})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class so{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){le(e.idToken,"internal-error"),le(typeof e.idToken<"u","internal-error"),le(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):RC(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}async getToken(e,n=!1){return le(!this.accessToken||this.refreshToken,e,"user-token-expired"),!n&&this.accessToken&&!this.isExpired?this.accessToken:this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:i,refreshToken:s,expiresIn:r}=await MC(e,n);this.updateTokensAndExpiration(i,s,Number(r))}updateTokensAndExpiration(e,n,i){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,n){const{refreshToken:i,accessToken:s,expirationTime:r}=n,o=new so;return i&&(le(typeof i=="string","internal-error",{appName:e}),o.refreshToken=i),s&&(le(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),r&&(le(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new so,this.toJSON())}_performRefresh(){return Cn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ti(t,e){le(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class ts{constructor(e){var{uid:n,auth:i,stsTokenManager:s}=e,r=ed(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new OC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=i,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Iy(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const n=await io(this,this.stsTokenManager.getToken(this.auth,e));return le(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return qC(this,e)}reload(){return LC(this)}_assign(e){this!==e&&(le(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){return new ts(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}))}_onReload(e){le(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),n&&await Ka(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){const e=await this.getIdToken();return await io(this,AC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var i,s,r,o,a,l,c,u;const d=(i=n.displayName)!==null&&i!==void 0?i:void 0,h=(s=n.email)!==null&&s!==void 0?s:void 0,f=(r=n.phoneNumber)!==null&&r!==void 0?r:void 0,m=(o=n.photoURL)!==null&&o!==void 0?o:void 0,y=(a=n.tenantId)!==null&&a!==void 0?a:void 0,w=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,b=(c=n.createdAt)!==null&&c!==void 0?c:void 0,v=(u=n.lastLoginAt)!==null&&u!==void 0?u:void 0,{uid:E,emailVerified:_,isAnonymous:x,providerData:q,stsTokenManager:D}=n;le(E&&D,e,"internal-error");const T=so.fromJSON(this.name,D);le(typeof E=="string",e,"internal-error"),ti(d,e.name),ti(h,e.name),le(typeof _=="boolean",e,"internal-error"),le(typeof x=="boolean",e,"internal-error"),ti(f,e.name),ti(m,e.name),ti(y,e.name),ti(w,e.name),ti(b,e.name),ti(v,e.name);const M=new ts({uid:E,auth:e,email:h,emailVerified:_,displayName:d,isAnonymous:x,photoURL:m,phoneNumber:f,tenantId:y,stsTokenManager:T,createdAt:b,lastLoginAt:v});return q&&Array.isArray(q)&&(M.providerData=q.map(z=>Object.assign({},z))),w&&(M._redirectEventId=w),M}static async _fromIdTokenResponse(e,n,i=!1){const s=new so;s.updateFromServerResponse(n);const r=new ts({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:i});return await Ka(r),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Cy.type="NONE";const Hp=Cy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ta(t,e,n){return`firebase:${t}:${e}:${n}`}class Ls{constructor(e,n,i){this.persistence=e,this.auth=n,this.userKey=i;const{config:s,name:r}=this.auth;this.fullUserKey=Ta(this.userKey,s.apiKey,r),this.fullPersistenceKey=Ta("persistence",s.apiKey,r),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?ts._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,i="authUser"){if(!n.length)return new Ls(kn(Hp),e,i);const s=(await Promise.all(n.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let r=s[0]||kn(Hp);const o=Ta(i,e.config.apiKey,e.name);let a=null;for(const c of n)try{const u=await c._get(o);if(u){const d=ts._fromJSON(e,u);c!==r&&(a=d),r=c;break}}catch{}const l=s.filter(c=>c._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new Ls(r,e,i):(r=l[0],a&&await r._set(o,a.toJSON()),await Promise.all(n.map(async c=>{if(c!==r)try{await c._remove(o)}catch{}})),new Ls(r,e,i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zp(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ay(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ky(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(qy(e))return"Blackberry";if(Ry(e))return"Webos";if(sd(e))return"Safari";if((e.includes("chrome/")||Sy(e))&&!e.includes("edge/"))return"Chrome";if(xy(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=t.match(n);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function ky(t=St()){return/firefox\//i.test(t)}function sd(t=St()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Sy(t=St()){return/crios\//i.test(t)}function Ay(t=St()){return/iemobile/i.test(t)}function xy(t=St()){return/android/i.test(t)}function qy(t=St()){return/blackberry/i.test(t)}function Ry(t=St()){return/webos/i.test(t)}function Ml(t=St()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function $C(t=St()){var e;return Ml(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function VC(){return GI()&&document.documentMode===10}function Py(t=St()){return Ml(t)||xy(t)||Ry(t)||qy(t)||/windows phone/i.test(t)||Ay(t)}function FC(){try{return!!(window&&window!==window.top)}catch{return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oy(t,e=[]){let n;switch(t){case"Browser":n=zp(St());break;case"Worker":n=`${zp(St())}-${t}`;break;default:n=t}const i=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Co}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const i=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});i.onAbort=n,this.queue.push(i);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){var n;if(this.auth.currentUser===e)return;const i=[];try{for(const s of this.queue)await s(e),s.onAbort&&i.push(s.onAbort)}catch(s){i.reverse();for(const r of i)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:(n=s)===null||n===void 0?void 0:n.message})}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BC{constructor(e,n,i){this.app=e,this.heartbeatServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new jp(this),this.idTokenSubscription=new jp(this),this.beforeStateQueue=new UC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=_y,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=kn(n)),this._initializationPromise=this.queue(async()=>{var i,s;if(!this._deleted&&(this.persistenceManager=await Ls.create(this,e),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUser(e){var n;const i=await this.assertedPersistence.getCurrentUser();let s=i,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(s=l.user,r=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=i,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return le(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){var n;try{await Ka(e)}catch(i){if(((n=i)===null||n===void 0?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=EC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){const n=e?st(e):null;return n&&le(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&le(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0)}setPersistence(e){return this.queue(async()=>{await this.assertedPersistence.setPersistence(kn(e))})}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new To("auth","Firebase",e())}onAuthStateChanged(e,n,i){return this.registerStateListener(this.authStateSubscription,e,n,i)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,i){return this.registerStateListener(this.idTokenSubscription,e,n,i)}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const i=await this.getOrInitRedirectPersistenceManager(n);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&kn(e)||this._popupRedirectResolver;le(n,this,"argument-error"),this.redirectPersistenceManager=await Ls.create(this,[kn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,i;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((i=this.redirectUser)===null||i===void 0?void 0:i._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const i=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==i&&(this.lastNotifiedUid=i,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,i,s){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n),o=this._isInitialized?Promise.resolve():this._initializationPromise;return le(o,this,"internal-error"),o.then(()=>r(this.currentUser)),typeof n=="function"?e.addObserver(n,i,s):e.addObserver(n)}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return le(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Oy(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const i=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());return i&&(n["X-Firebase-Client"]=i),n}}function $l(t){return st(t)}class jp{constructor(e){this.auth=e,this.observer=null,this.addObserver=l1(n=>this.observer=n)}get next(){return le(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}function HC(t,e,n){const i=$l(t);le(i._canInitEmulator,i,"emulator-config-failed"),le(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");const s=!!(n!=null&&n.disableWarnings),r=Ly(e),{host:o,port:a}=zC(e),l=a===null?"":`:${a}`;i.config.emulator={url:`${r}//${o}${l}/`},i.settings.appVerificationDisabledForTesting=!0,i.emulatorConfig=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:s})}),s||jC()}function Ly(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function zC(t){const e=Ly(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const i=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(i);if(s){const r=s[1];return{host:r,port:Wp(i.substr(r.length+1))}}else{const[r,o]=i.split(":");return{host:r,port:Wp(o)}}}function Wp(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function jC(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ny{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Cn("not implemented")}_getIdTokenResponse(e){return Cn("not implemented")}_linkToIdToken(e,n){return Cn("not implemented")}_getReauthenticationResolver(e){return Cn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ns(t,e){return kC(t,"POST","/v1/accounts:signInWithIdp",CC(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WC="http://localhost";class ls extends Ny{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new ls(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):vn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:s}=n,r=ed(n,["providerId","signInMethod"]);if(!i||!s)return null;const o=new ls(i,s);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Ns(e,n)}_linkToIdToken(e,n){const i=this.buildRequest();return i.idToken=n,Ns(e,i)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Ns(e,n)}buildRequest(){const e={requestUri:WC,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Io(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rd{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class So extends rd{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ci extends So{constructor(){super("facebook.com")}static credential(e){return ls._fromParams({providerId:ci.PROVIDER_ID,signInMethod:ci.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ci.credentialFromTaggedObject(e)}static credentialFromError(e){return ci.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ci.credential(e.oauthAccessToken)}catch{return null}}}ci.FACEBOOK_SIGN_IN_METHOD="facebook.com";ci.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut extends So{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ls._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Ut.credentialFromTaggedObject(e)}static credentialFromError(e){return Ut.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:i}=e;if(!n&&!i)return null;try{return Ut.credential(n,i)}catch{return null}}}Ut.GOOGLE_SIGN_IN_METHOD="google.com";Ut.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ui extends So{constructor(){super("github.com")}static credential(e){return ls._fromParams({providerId:ui.PROVIDER_ID,signInMethod:ui.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ui.credentialFromTaggedObject(e)}static credentialFromError(e){return ui.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ui.credential(e.oauthAccessToken)}catch{return null}}}ui.GITHUB_SIGN_IN_METHOD="github.com";ui.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi extends So{constructor(){super("twitter.com")}static credential(e,n){return ls._fromParams({providerId:hi.PROVIDER_ID,signInMethod:hi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return hi.credentialFromTaggedObject(e)}static credentialFromError(e){return hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:i}=e;if(!n||!i)return null;try{return hi.credential(n,i)}catch{return null}}}hi.TWITTER_SIGN_IN_METHOD="twitter.com";hi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,i,s=!1){const r=await ts._fromIdTokenResponse(e,i,s),o=Kp(i);return new Qs({user:r,providerId:o,_tokenResponse:i,operationType:n})}static async _forOperation(e,n,i){await e._updateTokensIfNecessary(i,!0);const s=Kp(i);return new Qs({user:e,providerId:s,_tokenResponse:i,operationType:n})}}function Kp(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ga extends zn{constructor(e,n,i,s){var r;super(n.code,n.message),this.operationType=i,this.user=s,Object.setPrototypeOf(this,Ga.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:n.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,n,i,s){return new Ga(e,n,i,s)}}function Dy(t,e,n,i){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?Ga._fromErrorAndOperation(t,r,e,i):r})}async function KC(t,e,n=!1){const i=await io(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Qs._forOperation(t,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GC(t,e,n=!1){var i;const{auth:s}=t,r="reauthenticate";try{const o=await io(t,Dy(s,r,e,t),n);le(o.idToken,s,"internal-error");const a=id(o.idToken);le(a,s,"internal-error");const{sub:l}=a;return le(t.uid===l,s,"user-mismatch"),Qs._forOperation(t,r,o)}catch(o){throw((i=o)===null||i===void 0?void 0:i.code)==="auth/user-not-found"&&vn(s,"user-mismatch"),o}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QC(t,e,n=!1){const i="signIn",s=await Dy(t,i,e),r=await Qs._fromIdTokenResponse(t,i,s);return n||await t._updateCurrentUser(r.user),r}function YC(t,e,n,i){return st(t).onIdTokenChanged(e,n,i)}function XC(t,e,n){return st(t).beforeAuthStateChanged(e,n)}function hr(t,e,n,i){return st(t).onAuthStateChanged(e,n,i)}function My(t){return st(t).signOut()}const Qa="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $y{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Qa,"1"),this.storage.removeItem(Qa),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JC(){const t=St();return sd(t)||Ml(t)}const ZC=1e3,ek=10;class Vy extends $y{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.safariLocalStorageNotSynced=JC()&&FC(),this.fallbackToPolling=Py(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const i=this.storage.getItem(n),s=this.localCache[n];i!==s&&e(n,s,i)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const i=e.key;if(n?this.detachListener():this.stopPolling(),this.safariLocalStorageNotSynced){const o=this.storage.getItem(i);if(e.newValue!==o)e.newValue!==null?this.storage.setItem(i,e.newValue):this.storage.removeItem(i);else if(this.localCache[i]===e.newValue&&!n)return}const s=()=>{const o=this.storage.getItem(i);!n&&this.localCache[i]===o||this.notifyListeners(i,o)},r=this.storage.getItem(i);VC()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,ek):s()}notifyListeners(e,n){this.localCache[e]=n;const i=this.listeners[e];if(i)for(const s of Array.from(i))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:i}),!0)})},ZC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Vy.type="LOCAL";const tk=Vy;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fy extends $y{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Fy.type="SESSION";const Uy=Fy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nk(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const i=new Vl(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:i,eventType:s,data:r}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:i,eventType:s});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await nk(a);n.ports[0].postMessage({status:"done",eventId:i,eventType:s,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Vl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function od(t="",e=10){let n="";for(let i=0;i<e;i++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ik{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,i=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=od("",20);s.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},i);o={messageChannel:s,onMessage(d){const h=d;if(h.data.eventId===c)switch(h.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(h.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mn(){return window}function sk(t){mn().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function By(){return typeof mn().WorkerGlobalScope<"u"&&typeof mn().importScripts=="function"}async function rk(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function ok(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function ak(){return By()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hy="firebaseLocalStorageDb",lk=1,Ya="firebaseLocalStorage",zy="fbase_key";class Ao{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Fl(t,e){return t.transaction([Ya],e?"readwrite":"readonly").objectStore(Ya)}function ck(){const t=indexedDB.deleteDatabase(Hy);return new Ao(t).toPromise()}function Fu(){const t=indexedDB.open(Hy,lk);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const i=t.result;try{i.createObjectStore(Ya,{keyPath:zy})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const i=t.result;i.objectStoreNames.contains(Ya)?e(i):(i.close(),await ck(),e(await Fu()))})})}async function Gp(t,e,n){const i=Fl(t,!0).put({[zy]:e,value:n});return new Ao(i).toPromise()}async function uk(t,e){const n=Fl(t,!1).get(e),i=await new Ao(n).toPromise();return i===void 0?null:i.value}function Qp(t,e){const n=Fl(t,!0).delete(e);return new Ao(n).toPromise()}const hk=800,dk=3;class jy{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Fu(),this.db)}async _withRetries(e){let n=0;for(;;)try{const i=await this._openDb();return await e(i)}catch(i){if(n++>dk)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return By()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Vl._getInstance(ak()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await rk(),!this.activeServiceWorker)return;this.sender=new ik(this.activeServiceWorker);const i=await this.sender._send("ping",{},800);i&&!((e=i[0])===null||e===void 0)&&e.fulfilled&&!((n=i[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||ok()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Fu();return await Gp(e,Qa,"1"),await Qp(e,Qa),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(i=>Gp(i,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(i=>uk(i,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Qp(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const r=Fl(s,!1).getAll();return new Ao(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],i=new Set;for(const{fbase_key:s,value:r}of e)i.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(r)&&(this.notifyListeners(s,r),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!i.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const i=this.listeners[e];if(i)for(const s of Array.from(i))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),hk)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}jy.type="LOCAL";const fk=jy;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pk(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}function mk(t){return new Promise((e,n)=>{const i=document.createElement("script");i.setAttribute("src",t),i.onload=e,i.onerror=s=>{const r=pn("internal-error");r.customData=s,n(r)},i.type="text/javascript",i.charset="UTF-8",pk().appendChild(i)})}function gk(t){return`__${t}${Math.floor(Math.random()*1e6)}`}new ko(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wy(t,e){return e?kn(e):(le(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ad extends Ny{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ns(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Ns(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Ns(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function vk(t){return QC(t.auth,new ad(t),t.bypassAuthState)}function yk(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),GC(n,new ad(t),t.bypassAuthState)}async function _k(t){const{auth:e,user:n}=t;return le(n,e,"internal-error"),KC(n,new ad(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ky{constructor(e,n,i,s,r=!1){this.auth=e,this.resolver=i,this.user=s,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:i,postBody:s,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:i,tenantId:r||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return vk;case"linkViaPopup":case"linkViaRedirect":return _k;case"reauthViaPopup":case"reauthViaRedirect":return yk;default:vn(this.auth,"internal-error")}}resolve(e){Ln(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ln(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wk=new ko(2e3,1e4);async function ro(t,e,n){const i=$l(t);vC(t,e,rd);const s=Wy(i,n);return new Qi(i,"signInViaPopup",e,s).executeNotNull()}class Qi extends Ky{constructor(e,n,i,s,r){super(e,n,s,r),this.provider=i,this.authWindow=null,this.pollId=null,Qi.currentPopupAction&&Qi.currentPopupAction.cancel(),Qi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return le(e,this.auth,"internal-error"),e}async onExecution(){Ln(this.filter.length===1,"Popup operations only handle one event");const e=od();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(pn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(pn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Qi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,i;if(!((i=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||i===void 0)&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,wk.get())};e()}}Qi.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bk="pendingRedirect",Ia=new Map;class Ek extends Ky{constructor(e,n,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,i),this.eventId=null}async execute(){let e=Ia.get(this.auth._key());if(!e){try{const i=await Tk(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(n){e=()=>Promise.reject(n)}Ia.set(this.auth._key(),e)}return this.bypassAuthState||Ia.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Tk(t,e){const n=kk(e),i=Ck(t);if(!await i._isAvailable())return!1;const s=await i._get(n)==="true";return await i._remove(n),s}function Ik(t,e){Ia.set(t._key(),e)}function Ck(t){return kn(t._redirectPersistence)}function kk(t){return Ta(bk,t.config.apiKey,t.name)}async function Sk(t,e,n=!1){const i=$l(t),s=Wy(i,e),o=await new Ek(i,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await i._persistUserIfCurrent(o.user),await i._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ak=10*60*1e3;class xk{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(n=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!qk(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var i;if(e.error&&!Gy(e)){const s=((i=e.error.code)===null||i===void 0?void 0:i.split("auth/")[1])||"internal-error";n.onError(pn(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const i=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Ak&&this.cachedEventUids.clear(),this.cachedEventUids.has(Yp(e))}saveEventToCache(e){this.cachedEventUids.add(Yp(e)),this.lastProcessedEventTime=Date.now()}}function Yp(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Gy({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function qk(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Gy(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Rk(t,e={}){return Dl(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pk=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ok=/^https?/;async function Lk(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Rk(t);for(const n of e)try{if(Nk(n))return}catch{}vn(t,"unauthorized-domain")}function Nk(t){const e=Vu(),{protocol:n,hostname:i}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&i===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===i}if(!Ok.test(n))return!1;if(Pk.test(t))return i===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dk=new ko(3e4,6e4);function Xp(){const t=mn().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Mk(t){return new Promise((e,n)=>{var i,s,r;function o(){Xp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Xp(),n(pn(t,"network-request-failed"))},timeout:Dk.get()})}if(!((s=(i=mn().gapi)===null||i===void 0?void 0:i.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((r=mn().gapi)===null||r===void 0)&&r.load)o();else{const a=gk("iframefcb");return mn()[a]=()=>{gapi.load?o():n(pn(t,"network-request-failed"))},mk(`https://apis.google.com/js/api.js?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Ca=null,e})}let Ca=null;function $k(t){return Ca=Ca||Mk(t),Ca}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vk=new ko(5e3,15e3),Fk="__/auth/iframe",Uk="emulator/auth/iframe",Bk={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Hk=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function zk(t){const e=t.config;le(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?nd(e,Uk):`https://${t.config.authDomain}/${Fk}`,i={apiKey:e.apiKey,appName:t.name,v:Co},s=Hk.get(t.config.apiHost);s&&(i.eid=s);const r=t._getFrameworks();return r.length&&(i.fw=r.join(",")),`${n}?${Io(i).slice(1)}`}async function jk(t){const e=await $k(t),n=mn().gapi;return le(n,t,"internal-error"),e.open({where:document.body,url:zk(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Bk,dontclear:!0},i=>new Promise(async(s,r)=>{await i.restyle({setHideOnLeave:!1});const o=pn(t,"network-request-failed"),a=mn().setTimeout(()=>{r(o)},Vk.get());function l(){mn().clearTimeout(a),s(i)}i.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wk={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Kk=500,Gk=600,Qk="_blank",Yk="http://localhost";class Jp{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Xk(t,e,n,i=Kk,s=Gk){const r=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-i)/2,0).toString();let a="";const l=Object.assign(Object.assign({},Wk),{width:i.toString(),height:s.toString(),top:r,left:o}),c=St().toLowerCase();n&&(a=Sy(c)?Qk:n),ky(c)&&(e=e||Yk,l.scrollbars="yes");const u=Object.entries(l).reduce((h,[f,m])=>`${h}${f}=${m},`,"");if($C(c)&&a!=="_self")return Jk(e||"",a),new Jp(null);const d=window.open(e||"",a,u);le(d,t,"popup-blocked");try{d.focus()}catch{}return new Jp(d)}function Jk(t,e){const n=document.createElement("a");n.href=t,n.target=e;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zk="__/auth/handler",eS="emulator/auth/handler";function Zp(t,e,n,i,s,r){le(t.config.authDomain,t,"auth-domain-config-required"),le(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:i,v:Co,eventId:s};if(e instanceof rd){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",a1(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[l,c]of Object.entries(r||{}))o[l]=c}if(e instanceof So){const l=e.getScopes().filter(c=>c!=="");l.length>0&&(o.scopes=l.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const l of Object.keys(a))a[l]===void 0&&delete a[l];return`${tS(t)}?${Io(a).slice(1)}`}function tS({config:t}){return t.emulator?nd(t,eS):`https://${t.authDomain}/${Zk}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jc="webStorageSupport";class nS{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Uy,this._completeRedirectFn=Sk,this._overrideRedirectResult=Ik}async _openPopup(e,n,i,s){var r;Ln((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const o=Zp(e,n,i,Vu(),s);return Xk(e,o,od())}async _openRedirect(e,n,i,s){return await this._originValidation(e),sk(Zp(e,n,i,Vu(),s)),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:r}=this.eventManagers[n];return s?Promise.resolve(s):(Ln(r,"If manager is not set, promise should be"),r)}const i=this.initAndGetManager(e);return this.eventManagers[n]={promise:i},i.catch(()=>{delete this.eventManagers[n]}),i}async initAndGetManager(e){const n=await jk(e),i=new xk(e);return n.register("authEvent",s=>(le(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:i.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=n,i}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Jc,{type:Jc},s=>{var r;const o=(r=s==null?void 0:s[0])===null||r===void 0?void 0:r[Jc];o!==void 0&&n(!!o),vn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Lk(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Py()||sd()||Ml()}}const iS=nS;var em="@firebase/auth",tm="0.20.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sS{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(i=>{var s;e(((s=i)===null||s===void 0?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){le(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rS(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}function oS(t){Gs(new os("auth",(e,{options:n})=>{const i=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),{apiKey:r,authDomain:o}=i.options;return((a,l)=>{le(r&&!r.includes(":"),"invalid-api-key",{appName:a.name}),le(!(o!=null&&o.includes(":")),"argument-error",{appName:a.name});const c={apiKey:r,authDomain:o,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Oy(t)},u=new BC(a,l,c);return _C(u,n),u})(i,s)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,i)=>{e.getProvider("auth-internal").initialize()})),Gs(new os("auth-internal",e=>{const n=$l(e.getProvider("auth").getImmediate());return(i=>new sS(i))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),_i(em,tm,rS(t)),_i(em,tm,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aS=5*60,lS=hy("authIdTokenMaxAge")||aS;let nm=null;const cS=t=>async e=>{const n=e&&await e.getIdTokenResult(),i=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(i&&i>lS)return;const s=n==null?void 0:n.token;nm!==s&&(nm=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function jn(t=my()){const e=Zh(t,"auth");if(e.isInitialized())return e.getImmediate();const n=yC(t,{popupRedirectResolver:iS,persistence:[fk,tk,Uy]}),i=hy("authTokenSyncURL");if(i){const r=cS(i);XC(n,r,()=>r(n.currentUser)),YC(n,o=>r(o))}const s=uy("auth");return s&&HC(n,`http://${s}`),n}oS("Browser");var uS=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Y,ld=ld||{},ce=uS||self;function Xa(){}function Ul(t){var e=typeof t;return e=e!="object"?e:t?Array.isArray(t)?"array":e:"null",e=="array"||e=="object"&&typeof t.length=="number"}function xo(t){var e=typeof t;return e=="object"&&t!=null||e=="function"}function hS(t){return Object.prototype.hasOwnProperty.call(t,Zc)&&t[Zc]||(t[Zc]=++dS)}var Zc="closure_uid_"+(1e9*Math.random()>>>0),dS=0;function fS(t,e,n){return t.call.apply(t.bind,arguments)}function pS(t,e,n){if(!t)throw Error();if(2<arguments.length){var i=Array.prototype.slice.call(arguments,2);return function(){var s=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(s,i),t.apply(e,s)}}return function(){return t.apply(e,arguments)}}function It(t,e,n){return Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?It=fS:It=pS,It.apply(null,arguments)}function ra(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var i=n.slice();return i.push.apply(i,arguments),t.apply(this,i)}}function pt(t,e){function n(){}n.prototype=e.prototype,t.X=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.Vb=function(i,s,r){for(var o=Array(arguments.length-2),a=2;a<arguments.length;a++)o[a-2]=arguments[a];return e.prototype[s].apply(i,o)}}function xi(){this.s=this.s,this.o=this.o}var mS=0;xi.prototype.s=!1;xi.prototype.na=function(){!this.s&&(this.s=!0,this.M(),mS!=0)&&hS(this)};xi.prototype.M=function(){if(this.o)for(;this.o.length;)this.o.shift()()};const Qy=Array.prototype.indexOf?function(t,e){return Array.prototype.indexOf.call(t,e,void 0)}:function(t,e){if(typeof t=="string")return typeof e!="string"||e.length!=1?-1:t.indexOf(e,0);for(let n=0;n<t.length;n++)if(n in t&&t[n]===e)return n;return-1};function cd(t){const e=t.length;if(0<e){const n=Array(e);for(let i=0;i<e;i++)n[i]=t[i];return n}return[]}function im(t,e){for(let n=1;n<arguments.length;n++){const i=arguments[n];if(Ul(i)){const s=t.length||0,r=i.length||0;t.length=s+r;for(let o=0;o<r;o++)t[s+o]=i[o]}else t.push(i)}}function Ct(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}Ct.prototype.h=function(){this.defaultPrevented=!0};var gS=function(){if(!ce.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{ce.addEventListener("test",Xa,e),ce.removeEventListener("test",Xa,e)}catch{}return t}();function Ja(t){return/^[\s\xa0]*$/.test(t)}var sm=String.prototype.trim?function(t){return t.trim()}:function(t){return/^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(t)[1]};function eu(t,e){return t<e?-1:t>e?1:0}function Bl(){var t=ce.navigator;return t&&(t=t.userAgent)?t:""}function hn(t){return Bl().indexOf(t)!=-1}function ud(t){return ud[" "](t),t}ud[" "]=Xa;function vS(t){var e=wS;return Object.prototype.hasOwnProperty.call(e,9)?e[9]:e[9]=t(9)}var yS=hn("Opera"),Ys=hn("Trident")||hn("MSIE"),Yy=hn("Edge"),Uu=Yy||Ys,Xy=hn("Gecko")&&!(Bl().toLowerCase().indexOf("webkit")!=-1&&!hn("Edge"))&&!(hn("Trident")||hn("MSIE"))&&!hn("Edge"),_S=Bl().toLowerCase().indexOf("webkit")!=-1&&!hn("Edge");function Jy(){var t=ce.document;return t?t.documentMode:void 0}var Za;e:{var tu="",nu=function(){var t=Bl();if(Xy)return/rv:([^\);]+)(\)|;)/.exec(t);if(Yy)return/Edge\/([\d\.]+)/.exec(t);if(Ys)return/\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(t);if(_S)return/WebKit\/(\S+)/.exec(t);if(yS)return/(?:Version)[ \/]?(\S+)/.exec(t)}();if(nu&&(tu=nu?nu[1]:""),Ys){var iu=Jy();if(iu!=null&&iu>parseFloat(tu)){Za=String(iu);break e}}Za=tu}var wS={};function bS(){return vS(function(){let t=0;const e=sm(String(Za)).split("."),n=sm("9").split("."),i=Math.max(e.length,n.length);for(let o=0;t==0&&o<i;o++){var s=e[o]||"",r=n[o]||"";do{if(s=/(\d*)(\D*)(.*)/.exec(s)||["","","",""],r=/(\d*)(\D*)(.*)/.exec(r)||["","","",""],s[0].length==0&&r[0].length==0)break;t=eu(s[1].length==0?0:parseInt(s[1],10),r[1].length==0?0:parseInt(r[1],10))||eu(s[2].length==0,r[2].length==0)||eu(s[2],r[2]),s=s[3],r=r[3]}while(t==0)}return 0<=t})}var Bu;if(ce.document&&Ys){var rm=Jy();Bu=rm||parseInt(Za,10)||void 0}else Bu=void 0;var ES=Bu;function oo(t,e){if(Ct.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t){var n=this.type=t.type,i=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;if(this.target=t.target||t.srcElement,this.g=e,e=t.relatedTarget){if(Xy){e:{try{ud(e.nodeName);var s=!0;break e}catch{}s=!1}s||(e=null)}}else n=="mouseover"?e=t.fromElement:n=="mouseout"&&(e=t.toElement);this.relatedTarget=e,i?(this.clientX=i.clientX!==void 0?i.clientX:i.pageX,this.clientY=i.clientY!==void 0?i.clientY:i.pageY,this.screenX=i.screenX||0,this.screenY=i.screenY||0):(this.clientX=t.clientX!==void 0?t.clientX:t.pageX,this.clientY=t.clientY!==void 0?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=typeof t.pointerType=="string"?t.pointerType:TS[t.pointerType]||"",this.state=t.state,this.i=t,t.defaultPrevented&&oo.X.h.call(this)}}pt(oo,Ct);var TS={2:"touch",3:"pen",4:"mouse"};oo.prototype.h=function(){oo.X.h.call(this);var t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var qo="closure_listenable_"+(1e6*Math.random()|0),IS=0;function CS(t,e,n,i,s){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!i,this.ha=s,this.key=++IS,this.ba=this.ea=!1}function Hl(t){t.ba=!0,t.listener=null,t.proxy=null,t.src=null,t.ha=null}function hd(t,e,n){for(const i in t)e.call(n,t[i],i,t)}function Zy(t){const e={};for(const n in t)e[n]=t[n];return e}const om="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function e_(t,e){let n,i;for(let s=1;s<arguments.length;s++){i=arguments[s];for(n in i)t[n]=i[n];for(let r=0;r<om.length;r++)n=om[r],Object.prototype.hasOwnProperty.call(i,n)&&(t[n]=i[n])}}function zl(t){this.src=t,this.g={},this.h=0}zl.prototype.add=function(t,e,n,i,s){var r=t.toString();t=this.g[r],t||(t=this.g[r]=[],this.h++);var o=zu(t,e,i,s);return-1<o?(e=t[o],n||(e.ea=!1)):(e=new CS(e,this.src,r,!!i,s),e.ea=n,t.push(e)),e};function Hu(t,e){var n=e.type;if(n in t.g){var i=t.g[n],s=Qy(i,e),r;(r=0<=s)&&Array.prototype.splice.call(i,s,1),r&&(Hl(e),t.g[n].length==0&&(delete t.g[n],t.h--))}}function zu(t,e,n,i){for(var s=0;s<t.length;++s){var r=t[s];if(!r.ba&&r.listener==e&&r.capture==!!n&&r.ha==i)return s}return-1}var dd="closure_lm_"+(1e6*Math.random()|0),su={};function t_(t,e,n,i,s){if(i&&i.once)return i_(t,e,n,i,s);if(Array.isArray(e)){for(var r=0;r<e.length;r++)t_(t,e[r],n,i,s);return null}return n=md(n),t&&t[qo]?t.N(e,n,xo(i)?!!i.capture:!!i,s):n_(t,e,n,!1,i,s)}function n_(t,e,n,i,s,r){if(!e)throw Error("Invalid event type");var o=xo(s)?!!s.capture:!!s,a=pd(t);if(a||(t[dd]=a=new zl(t)),n=a.add(e,n,i,o,r),n.proxy)return n;if(i=kS(),n.proxy=i,i.src=t,i.listener=n,t.addEventListener)gS||(s=o),s===void 0&&(s=!1),t.addEventListener(e.toString(),i,s);else if(t.attachEvent)t.attachEvent(r_(e.toString()),i);else if(t.addListener&&t.removeListener)t.addListener(i);else throw Error("addEventListener and attachEvent are unavailable.");return n}function kS(){function t(n){return e.call(t.src,t.listener,n)}const e=SS;return t}function i_(t,e,n,i,s){if(Array.isArray(e)){for(var r=0;r<e.length;r++)i_(t,e[r],n,i,s);return null}return n=md(n),t&&t[qo]?t.O(e,n,xo(i)?!!i.capture:!!i,s):n_(t,e,n,!0,i,s)}function s_(t,e,n,i,s){if(Array.isArray(e))for(var r=0;r<e.length;r++)s_(t,e[r],n,i,s);else i=xo(i)?!!i.capture:!!i,n=md(n),t&&t[qo]?(t=t.i,e=String(e).toString(),e in t.g&&(r=t.g[e],n=zu(r,n,i,s),-1<n&&(Hl(r[n]),Array.prototype.splice.call(r,n,1),r.length==0&&(delete t.g[e],t.h--)))):t&&(t=pd(t))&&(e=t.g[e.toString()],t=-1,e&&(t=zu(e,n,i,s)),(n=-1<t?e[t]:null)&&fd(n))}function fd(t){if(typeof t!="number"&&t&&!t.ba){var e=t.src;if(e&&e[qo])Hu(e.i,t);else{var n=t.type,i=t.proxy;e.removeEventListener?e.removeEventListener(n,i,t.capture):e.detachEvent?e.detachEvent(r_(n),i):e.addListener&&e.removeListener&&e.removeListener(i),(n=pd(e))?(Hu(n,t),n.h==0&&(n.src=null,e[dd]=null)):Hl(t)}}}function r_(t){return t in su?su[t]:su[t]="on"+t}function SS(t,e){if(t.ba)t=!0;else{e=new oo(e,this);var n=t.listener,i=t.ha||t.src;t.ea&&fd(t),t=n.call(i,e)}return t}function pd(t){return t=t[dd],t instanceof zl?t:null}var ru="__closure_events_fn_"+(1e9*Math.random()>>>0);function md(t){return typeof t=="function"?t:(t[ru]||(t[ru]=function(e){return t.handleEvent(e)}),t[ru])}function rt(){xi.call(this),this.i=new zl(this),this.P=this,this.I=null}pt(rt,xi);rt.prototype[qo]=!0;rt.prototype.removeEventListener=function(t,e,n,i){s_(this,t,e,n,i)};function dt(t,e){var n,i=t.I;if(i)for(n=[];i;i=i.I)n.push(i);if(t=t.P,i=e.type||e,typeof e=="string")e=new Ct(e,t);else if(e instanceof Ct)e.target=e.target||t;else{var s=e;e=new Ct(i,t),e_(e,s)}if(s=!0,n)for(var r=n.length-1;0<=r;r--){var o=e.g=n[r];s=oa(o,i,!0,e)&&s}if(o=e.g=t,s=oa(o,i,!0,e)&&s,s=oa(o,i,!1,e)&&s,n)for(r=0;r<n.length;r++)o=e.g=n[r],s=oa(o,i,!1,e)&&s}rt.prototype.M=function(){if(rt.X.M.call(this),this.i){var t=this.i,e;for(e in t.g){for(var n=t.g[e],i=0;i<n.length;i++)Hl(n[i]);delete t.g[e],t.h--}}this.I=null};rt.prototype.N=function(t,e,n,i){return this.i.add(String(t),e,!1,n,i)};rt.prototype.O=function(t,e,n,i){return this.i.add(String(t),e,!0,n,i)};function oa(t,e,n,i){if(e=t.i.g[String(e)],!e)return!0;e=e.concat();for(var s=!0,r=0;r<e.length;++r){var o=e[r];if(o&&!o.ba&&o.capture==n){var a=o.listener,l=o.ha||o.src;o.ea&&Hu(t.i,o),s=a.call(l,i)!==!1&&s}}return s&&!i.defaultPrevented}var gd=ce.JSON.stringify;function AS(){var t=l_;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}class xS{constructor(){this.h=this.g=null}add(e,n){const i=o_.get();i.set(e,n),this.h?this.h.next=i:this.g=i,this.h=i}}var o_=new class{constructor(t,e){this.i=t,this.j=e,this.h=0,this.g=null}get(){let t;return 0<this.h?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}(()=>new qS,t=>t.reset());class qS{constructor(){this.next=this.g=this.h=null}set(e,n){this.h=e,this.g=n,this.next=null}reset(){this.next=this.g=this.h=null}}function RS(t){ce.setTimeout(()=>{throw t},0)}function a_(t,e){ju||PS(),Wu||(ju(),Wu=!0),l_.add(t,e)}var ju;function PS(){var t=ce.Promise.resolve(void 0);ju=function(){t.then(OS)}}var Wu=!1,l_=new xS;function OS(){for(var t;t=AS();){try{t.h.call(t.g)}catch(n){RS(n)}var e=o_;e.j(t),100>e.h&&(e.h++,t.next=e.g,e.g=t)}Wu=!1}function jl(t,e){rt.call(this),this.h=t||1,this.g=e||ce,this.j=It(this.kb,this),this.l=Date.now()}pt(jl,rt);Y=jl.prototype;Y.ca=!1;Y.R=null;Y.kb=function(){if(this.ca){var t=Date.now()-this.l;0<t&&t<.8*this.h?this.R=this.g.setTimeout(this.j,this.h-t):(this.R&&(this.g.clearTimeout(this.R),this.R=null),dt(this,"tick"),this.ca&&(vd(this),this.start()))}};Y.start=function(){this.ca=!0,this.R||(this.R=this.g.setTimeout(this.j,this.h),this.l=Date.now())};function vd(t){t.ca=!1,t.R&&(t.g.clearTimeout(t.R),t.R=null)}Y.M=function(){jl.X.M.call(this),vd(this),delete this.g};function yd(t,e,n){if(typeof t=="function")n&&(t=It(t,n));else if(t&&typeof t.handleEvent=="function")t=It(t.handleEvent,t);else throw Error("Invalid listener argument");return 2147483647<Number(e)?-1:ce.setTimeout(t,e||0)}function c_(t){t.g=yd(()=>{t.g=null,t.i&&(t.i=!1,c_(t))},t.j);const e=t.h;t.h=null,t.m.apply(null,e)}class LS extends xi{constructor(e,n){super(),this.m=e,this.j=n,this.h=null,this.i=!1,this.g=null}l(e){this.h=arguments,this.g?this.i=!0:c_(this)}M(){super.M(),this.g&&(ce.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ao(t){xi.call(this),this.h=t,this.g={}}pt(ao,xi);var am=[];function u_(t,e,n,i){Array.isArray(n)||(n&&(am[0]=n.toString()),n=am);for(var s=0;s<n.length;s++){var r=t_(e,n[s],i||t.handleEvent,!1,t.h||t);if(!r)break;t.g[r.key]=r}}function h_(t){hd(t.g,function(e,n){this.g.hasOwnProperty(n)&&fd(e)},t),t.g={}}ao.prototype.M=function(){ao.X.M.call(this),h_(this)};ao.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};function Wl(){this.g=!0}Wl.prototype.Aa=function(){this.g=!1};function NS(t,e,n,i,s,r){t.info(function(){if(t.g)if(r)for(var o="",a=r.split("&"),l=0;l<a.length;l++){var c=a[l].split("=");if(1<c.length){var u=c[0];c=c[1];var d=u.split("_");o=2<=d.length&&d[1]=="type"?o+(u+"="+c+"&"):o+(u+"=redacted&")}}else o=null;else o=r;return"XMLHTTP REQ ("+i+") [attempt "+s+"]: "+e+`
`+n+`
`+o})}function DS(t,e,n,i,s,r,o){t.info(function(){return"XMLHTTP RESP ("+i+") [ attempt "+s+"]: "+e+`
`+n+`
`+r+" "+o})}function ks(t,e,n,i){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+$S(t,n)+(i?" "+i:"")})}function MS(t,e){t.info(function(){return"TIMEOUT: "+e})}Wl.prototype.info=function(){};function $S(t,e){if(!t.g)return e;if(!e)return null;try{var n=JSON.parse(e);if(n){for(t=0;t<n.length;t++)if(Array.isArray(n[t])){var i=n[t];if(!(2>i.length)){var s=i[1];if(Array.isArray(s)&&!(1>s.length)){var r=s[0];if(r!="noop"&&r!="stop"&&r!="close")for(var o=1;o<s.length;o++)s[o]=""}}}}return gd(n)}catch{return e}}var fs={},lm=null;function Kl(){return lm=lm||new rt}fs.Oa="serverreachability";function d_(t){Ct.call(this,fs.Oa,t)}pt(d_,Ct);function lo(t){const e=Kl();dt(e,new d_(e))}fs.STAT_EVENT="statevent";function f_(t,e){Ct.call(this,fs.STAT_EVENT,t),this.stat=e}pt(f_,Ct);function qt(t){const e=Kl();dt(e,new f_(e,t))}fs.Pa="timingevent";function p_(t,e){Ct.call(this,fs.Pa,t),this.size=e}pt(p_,Ct);function Ro(t,e){if(typeof t!="function")throw Error("Fn must not be null and must be a function");return ce.setTimeout(function(){t()},e)}var Gl={NO_ERROR:0,lb:1,yb:2,xb:3,sb:4,wb:5,zb:6,La:7,TIMEOUT:8,Cb:9},m_={qb:"complete",Mb:"success",Ma:"error",La:"abort",Eb:"ready",Fb:"readystatechange",TIMEOUT:"timeout",Ab:"incrementaldata",Db:"progress",tb:"downloadprogress",Ub:"uploadprogress"};function _d(){}_d.prototype.h=null;function cm(t){return t.h||(t.h=t.i())}function g_(){}var Po={OPEN:"a",pb:"b",Ma:"c",Bb:"d"};function wd(){Ct.call(this,"d")}pt(wd,Ct);function bd(){Ct.call(this,"c")}pt(bd,Ct);var Ku;function Ql(){}pt(Ql,_d);Ql.prototype.g=function(){return new XMLHttpRequest};Ql.prototype.i=function(){return{}};Ku=new Ql;function Oo(t,e,n,i){this.l=t,this.j=e,this.m=n,this.U=i||1,this.S=new ao(this),this.O=VS,t=Uu?125:void 0,this.T=new jl(t),this.H=null,this.i=!1,this.s=this.A=this.v=this.K=this.F=this.V=this.B=null,this.D=[],this.g=null,this.C=0,this.o=this.u=null,this.Y=-1,this.I=!1,this.N=0,this.L=null,this.$=this.J=this.Z=this.P=!1,this.h=new v_}function v_(){this.i=null,this.g="",this.h=!1}var VS=45e3,Gu={},el={};Y=Oo.prototype;Y.setTimeout=function(t){this.O=t};function Qu(t,e,n){t.K=1,t.v=Xl(Nn(e)),t.s=n,t.P=!0,y_(t,null)}function y_(t,e){t.F=Date.now(),Lo(t),t.A=Nn(t.v);var n=t.A,i=t.U;Array.isArray(i)||(i=[String(i)]),k_(n.i,"t",i),t.C=0,n=t.l.H,t.h=new v_,t.g=K_(t.l,n?e:null,!t.s),0<t.N&&(t.L=new LS(It(t.Ka,t,t.g),t.N)),u_(t.S,t.g,"readystatechange",t.hb),e=t.H?Zy(t.H):{},t.s?(t.u||(t.u="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.da(t.A,t.u,t.s,e)):(t.u="GET",t.g.da(t.A,t.u,null,e)),lo(),NS(t.j,t.u,t.A,t.m,t.U,t.s)}Y.hb=function(t){t=t.target;const e=this.L;e&&Sn(t)==3?e.l():this.Ka(t)};Y.Ka=function(t){try{if(t==this.g)e:{const u=Sn(this.g);var e=this.g.Ea();const d=this.g.aa();if(!(3>u)&&(u!=3||Uu||this.g&&(this.h.h||this.g.fa()||fm(this.g)))){this.I||u!=4||e==7||(e==8||0>=d?lo(3):lo(2)),Yl(this);var n=this.g.aa();this.Y=n;t:if(__(this)){var i=fm(this.g);t="";var s=i.length,r=Sn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Yi(this),$r(this);var o="";break t}this.h.i=new ce.TextDecoder}for(e=0;e<s;e++)this.h.h=!0,t+=this.h.i.decode(i[e],{stream:r&&e==s-1});i.splice(0,s),this.h.g+=t,this.C=0,o=this.h.g}else o=this.g.fa();if(this.i=n==200,DS(this.j,this.u,this.A,this.m,this.U,u,n),this.i){if(this.Z&&!this.J){t:{if(this.g){var a,l=this.g;if((a=l.g?l.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Ja(a)){var c=a;break t}}c=null}if(n=c)ks(this.j,this.m,n,"Initial handshake response via X-HTTP-Initial-Response"),this.J=!0,Yu(this,n);else{this.i=!1,this.o=3,qt(12),Yi(this),$r(this);break e}}this.P?(w_(this,u,o),Uu&&this.i&&u==3&&(u_(this.S,this.T,"tick",this.gb),this.T.start())):(ks(this.j,this.m,o,null),Yu(this,o)),u==4&&Yi(this),this.i&&!this.I&&(u==4?H_(this.l,this):(this.i=!1,Lo(this)))}else n==400&&0<o.indexOf("Unknown SID")?(this.o=3,qt(12)):(this.o=0,qt(13)),Yi(this),$r(this)}}}catch{}finally{}};function __(t){return t.g?t.u=="GET"&&t.K!=2&&t.l.Da:!1}function w_(t,e,n){let i=!0,s;for(;!t.I&&t.C<n.length;)if(s=FS(t,n),s==el){e==4&&(t.o=4,qt(14),i=!1),ks(t.j,t.m,null,"[Incomplete Response]");break}else if(s==Gu){t.o=4,qt(15),ks(t.j,t.m,n,"[Invalid Chunk]"),i=!1;break}else ks(t.j,t.m,s,null),Yu(t,s);__(t)&&s!=el&&s!=Gu&&(t.h.g="",t.C=0),e!=4||n.length!=0||t.h.h||(t.o=1,qt(16),i=!1),t.i=t.i&&i,i?0<n.length&&!t.$&&(t.$=!0,e=t.l,e.g==t&&e.$&&!e.K&&(e.j.info("Great, no buffering proxy detected. Bytes received: "+n.length),Ad(e),e.K=!0,qt(11))):(ks(t.j,t.m,n,"[Invalid Chunked Response]"),Yi(t),$r(t))}Y.gb=function(){if(this.g){var t=Sn(this.g),e=this.g.fa();this.C<e.length&&(Yl(this),w_(this,t,e),this.i&&t!=4&&Lo(this))}};function FS(t,e){var n=t.C,i=e.indexOf(`
`,n);return i==-1?el:(n=Number(e.substring(n,i)),isNaN(n)?Gu:(i+=1,i+n>e.length?el:(e=e.substr(i,n),t.C=i+n,e)))}Y.cancel=function(){this.I=!0,Yi(this)};function Lo(t){t.V=Date.now()+t.O,b_(t,t.O)}function b_(t,e){if(t.B!=null)throw Error("WatchDog timer not null");t.B=Ro(It(t.fb,t),e)}function Yl(t){t.B&&(ce.clearTimeout(t.B),t.B=null)}Y.fb=function(){this.B=null;const t=Date.now();0<=t-this.V?(MS(this.j,this.A),this.K!=2&&(lo(),qt(17)),Yi(this),this.o=2,$r(this)):b_(this,this.V-t)};function $r(t){t.l.G==0||t.I||H_(t.l,t)}function Yi(t){Yl(t);var e=t.L;e&&typeof e.na=="function"&&e.na(),t.L=null,vd(t.T),h_(t.S),t.g&&(e=t.g,t.g=null,e.abort(),e.na())}function Yu(t,e){try{var n=t.l;if(n.G!=0&&(n.g==t||Xu(n.h,t))){if(!t.J&&Xu(n.h,t)&&n.G==3){try{var i=n.Fa.g.parse(e)}catch{i=null}if(Array.isArray(i)&&i.length==3){var s=i;if(s[0]==0){e:if(!n.u){if(n.g)if(n.g.F+3e3<t.F)il(n),ec(n);else break e;Sd(n),qt(18)}}else n.Ba=s[1],0<n.Ba-n.T&&37500>s[2]&&n.L&&n.A==0&&!n.v&&(n.v=Ro(It(n.bb,n),6e3));if(1>=x_(n.h)&&n.ja){try{n.ja()}catch{}n.ja=void 0}}else Xi(n,11)}else if((t.J||n.g==t)&&il(n),!Ja(e))for(s=n.Fa.g.parse(e),e=0;e<s.length;e++){let c=s[e];if(n.T=c[0],c=c[1],n.G==2)if(c[0]=="c"){n.I=c[1],n.ka=c[2];const u=c[3];u!=null&&(n.ma=u,n.j.info("VER="+n.ma));const d=c[4];d!=null&&(n.Ca=d,n.j.info("SVER="+n.Ca));const h=c[5];h!=null&&typeof h=="number"&&0<h&&(i=1.5*h,n.J=i,n.j.info("backChannelRequestTimeoutMs_="+i)),i=n;const f=t.g;if(f){const m=f.g?f.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(m){var r=i.h;r.g||m.indexOf("spdy")==-1&&m.indexOf("quic")==-1&&m.indexOf("h2")==-1||(r.j=r.l,r.g=new Set,r.h&&(Ed(r,r.h),r.h=null))}if(i.D){const y=f.g?f.g.getResponseHeader("X-HTTP-Session-Id"):null;y&&(i.za=y,Ue(i.F,i.D,y))}}n.G=3,n.l&&n.l.xa(),n.$&&(n.P=Date.now()-t.F,n.j.info("Handshake RTT: "+n.P+"ms")),i=n;var o=t;if(i.sa=W_(i,i.H?i.ka:null,i.V),o.J){q_(i.h,o);var a=o,l=i.J;l&&a.setTimeout(l),a.B&&(Yl(a),Lo(a)),i.g=o}else U_(i);0<n.i.length&&tc(n)}else c[0]!="stop"&&c[0]!="close"||Xi(n,7);else n.G==3&&(c[0]=="stop"||c[0]=="close"?c[0]=="stop"?Xi(n,7):kd(n):c[0]!="noop"&&n.l&&n.l.wa(c),n.A=0)}}lo(4)}catch{}}function US(t){if(t.W&&typeof t.W=="function")return t.W();if(typeof Map<"u"&&t instanceof Map||typeof Set<"u"&&t instanceof Set)return Array.from(t.values());if(typeof t=="string")return t.split("");if(Ul(t)){for(var e=[],n=t.length,i=0;i<n;i++)e.push(t[i]);return e}e=[],n=0;for(i in t)e[n++]=t[i];return e}function BS(t){if(t.oa&&typeof t.oa=="function")return t.oa();if(!t.W||typeof t.W!="function"){if(typeof Map<"u"&&t instanceof Map)return Array.from(t.keys());if(!(typeof Set<"u"&&t instanceof Set)){if(Ul(t)||typeof t=="string"){var e=[];t=t.length;for(var n=0;n<t;n++)e.push(n);return e}e=[],n=0;for(const i in t)e[n++]=i;return e}}}function E_(t,e){if(t.forEach&&typeof t.forEach=="function")t.forEach(e,void 0);else if(Ul(t)||typeof t=="string")Array.prototype.forEach.call(t,e,void 0);else for(var n=BS(t),i=US(t),s=i.length,r=0;r<s;r++)e.call(void 0,i[r],n&&n[r],t)}var T_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function HS(t,e){if(t){t=t.split("&");for(var n=0;n<t.length;n++){var i=t[n].indexOf("="),s=null;if(0<=i){var r=t[n].substring(0,i);s=t[n].substring(i+1)}else r=t[n];e(r,s?decodeURIComponent(s.replace(/\+/g," ")):"")}}}function ns(t,e){if(this.g=this.s=this.j="",this.m=null,this.o=this.l="",this.h=!1,t instanceof ns){this.h=e!==void 0?e:t.h,tl(this,t.j),this.s=t.s,this.g=t.g,nl(this,t.m),this.l=t.l,e=t.i;var n=new co;n.i=e.i,e.g&&(n.g=new Map(e.g),n.h=e.h),um(this,n),this.o=t.o}else t&&(n=String(t).match(T_))?(this.h=!!e,tl(this,n[1]||"",!0),this.s=Ar(n[2]||""),this.g=Ar(n[3]||"",!0),nl(this,n[4]),this.l=Ar(n[5]||"",!0),um(this,n[6]||"",!0),this.o=Ar(n[7]||"")):(this.h=!!e,this.i=new co(null,this.h))}ns.prototype.toString=function(){var t=[],e=this.j;e&&t.push(xr(e,hm,!0),":");var n=this.g;return(n||e=="file")&&(t.push("//"),(e=this.s)&&t.push(xr(e,hm,!0),"@"),t.push(encodeURIComponent(String(n)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),n=this.m,n!=null&&t.push(":",String(n))),(n=this.l)&&(this.g&&n.charAt(0)!="/"&&t.push("/"),t.push(xr(n,n.charAt(0)=="/"?WS:jS,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.o)&&t.push("#",xr(n,GS)),t.join("")};function Nn(t){return new ns(t)}function tl(t,e,n){t.j=n?Ar(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function nl(t,e){if(e){if(e=Number(e),isNaN(e)||0>e)throw Error("Bad port number "+e);t.m=e}else t.m=null}function um(t,e,n){e instanceof co?(t.i=e,QS(t.i,t.h)):(n||(e=xr(e,KS)),t.i=new co(e,t.h))}function Ue(t,e,n){t.i.set(e,n)}function Xl(t){return Ue(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function Ar(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function xr(t,e,n){return typeof t=="string"?(t=encodeURI(t).replace(e,zS),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function zS(t){return t=t.charCodeAt(0),"%"+(t>>4&15).toString(16)+(t&15).toString(16)}var hm=/[#\/\?@]/g,jS=/[#\?:]/g,WS=/[#\?]/g,KS=/[#\?@]/g,GS=/#/g;function co(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function qi(t){t.g||(t.g=new Map,t.h=0,t.i&&HS(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}Y=co.prototype;Y.add=function(t,e){qi(this),this.i=null,t=dr(this,t);var n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this};function I_(t,e){qi(t),e=dr(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function C_(t,e){return qi(t),e=dr(t,e),t.g.has(e)}Y.forEach=function(t,e){qi(this),this.g.forEach(function(n,i){n.forEach(function(s){t.call(e,s,i,this)},this)},this)};Y.oa=function(){qi(this);const t=Array.from(this.g.values()),e=Array.from(this.g.keys()),n=[];for(let i=0;i<e.length;i++){const s=t[i];for(let r=0;r<s.length;r++)n.push(e[i])}return n};Y.W=function(t){qi(this);let e=[];if(typeof t=="string")C_(this,t)&&(e=e.concat(this.g.get(dr(this,t))));else{t=Array.from(this.g.values());for(let n=0;n<t.length;n++)e=e.concat(t[n])}return e};Y.set=function(t,e){return qi(this),this.i=null,t=dr(this,t),C_(this,t)&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this};Y.get=function(t,e){return t?(t=this.W(t),0<t.length?String(t[0]):e):e};function k_(t,e,n){I_(t,e),0<n.length&&(t.i=null,t.g.set(dr(t,e),cd(n)),t.h+=n.length)}Y.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(var n=0;n<e.length;n++){var i=e[n];const r=encodeURIComponent(String(i)),o=this.W(i);for(i=0;i<o.length;i++){var s=r;o[i]!==""&&(s+="="+encodeURIComponent(String(o[i]))),t.push(s)}}return this.i=t.join("&")};function dr(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function QS(t,e){e&&!t.j&&(qi(t),t.i=null,t.g.forEach(function(n,i){var s=i.toLowerCase();i!=s&&(I_(this,i),k_(this,s,n))},t)),t.j=e}var YS=class{constructor(t,e){this.h=t,this.g=e}};function S_(t){this.l=t||XS,ce.PerformanceNavigationTiming?(t=ce.performance.getEntriesByType("navigation"),t=0<t.length&&(t[0].nextHopProtocol=="hq"||t[0].nextHopProtocol=="h2")):t=!!(ce.g&&ce.g.Ga&&ce.g.Ga()&&ce.g.Ga().Zb),this.j=t?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}var XS=10;function A_(t){return t.h?!0:t.g?t.g.size>=t.j:!1}function x_(t){return t.h?1:t.g?t.g.size:0}function Xu(t,e){return t.h?t.h==e:t.g?t.g.has(e):!1}function Ed(t,e){t.g?t.g.add(e):t.h=e}function q_(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}S_.prototype.cancel=function(){if(this.i=R_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const t of this.g.values())t.cancel();this.g.clear()}};function R_(t){if(t.h!=null)return t.i.concat(t.h.D);if(t.g!=null&&t.g.size!==0){let e=t.i;for(const n of t.g.values())e=e.concat(n.D);return e}return cd(t.i)}function Td(){}Td.prototype.stringify=function(t){return ce.JSON.stringify(t,void 0)};Td.prototype.parse=function(t){return ce.JSON.parse(t,void 0)};function JS(){this.g=new Td}function ZS(t,e,n){const i=n||"";try{E_(t,function(s,r){let o=s;xo(s)&&(o=gd(s)),e.push(i+r+"="+encodeURIComponent(o))})}catch(s){throw e.push(i+"type="+encodeURIComponent("_badmap")),s}}function eA(t,e){const n=new Wl;if(ce.Image){const i=new Image;i.onload=ra(aa,n,i,"TestLoadImage: loaded",!0,e),i.onerror=ra(aa,n,i,"TestLoadImage: error",!1,e),i.onabort=ra(aa,n,i,"TestLoadImage: abort",!1,e),i.ontimeout=ra(aa,n,i,"TestLoadImage: timeout",!1,e),ce.setTimeout(function(){i.ontimeout&&i.ontimeout()},1e4),i.src=t}else e(!1)}function aa(t,e,n,i,s){try{e.onload=null,e.onerror=null,e.onabort=null,e.ontimeout=null,s(i)}catch{}}function No(t){this.l=t.$b||null,this.j=t.ib||!1}pt(No,_d);No.prototype.g=function(){return new Jl(this.l,this.j)};No.prototype.i=function(t){return function(){return t}}({});function Jl(t,e){rt.call(this),this.D=t,this.u=e,this.m=void 0,this.readyState=Id,this.status=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.v=new Headers,this.h=null,this.C="GET",this.B="",this.g=!1,this.A=this.j=this.l=null}pt(Jl,rt);var Id=0;Y=Jl.prototype;Y.open=function(t,e){if(this.readyState!=Id)throw this.abort(),Error("Error reopening a connection");this.C=t,this.B=e,this.readyState=1,uo(this)};Y.send=function(t){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const e={headers:this.v,method:this.C,credentials:this.m,cache:void 0};t&&(e.body=t),(this.D||ce).fetch(new Request(this.B,e)).then(this.Va.bind(this),this.ga.bind(this))};Y.abort=function(){this.response=this.responseText="",this.v=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Do(this)),this.readyState=Id};Y.Va=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,uo(this)),this.g&&(this.readyState=3,uo(this),this.g)))if(this.responseType==="arraybuffer")t.arrayBuffer().then(this.Ta.bind(this),this.ga.bind(this));else if(typeof ce.ReadableStream<"u"&&"body"in t){if(this.j=t.body.getReader(),this.u){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.A=new TextDecoder;P_(this)}else t.text().then(this.Ua.bind(this),this.ga.bind(this))};function P_(t){t.j.read().then(t.Sa.bind(t)).catch(t.ga.bind(t))}Y.Sa=function(t){if(this.g){if(this.u&&t.value)this.response.push(t.value);else if(!this.u){var e=t.value?t.value:new Uint8Array(0);(e=this.A.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?Do(this):uo(this),this.readyState==3&&P_(this)}};Y.Ua=function(t){this.g&&(this.response=this.responseText=t,Do(this))};Y.Ta=function(t){this.g&&(this.response=t,Do(this))};Y.ga=function(){this.g&&Do(this)};function Do(t){t.readyState=4,t.l=null,t.j=null,t.A=null,uo(t)}Y.setRequestHeader=function(t,e){this.v.append(t,e)};Y.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""};Y.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join(`\r
`)};function uo(t){t.onreadystatechange&&t.onreadystatechange.call(t)}Object.defineProperty(Jl.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(t){this.m=t?"include":"same-origin"}});var tA=ce.JSON.parse;function Qe(t){rt.call(this),this.headers=new Map,this.u=t||null,this.h=!1,this.C=this.g=null,this.H="",this.m=0,this.j="",this.l=this.F=this.v=this.D=!1,this.B=0,this.A=null,this.J=O_,this.K=this.L=!1}pt(Qe,rt);var O_="",nA=/^https?$/i,iA=["POST","PUT"];Y=Qe.prototype;Y.da=function(t,e,n,i){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.H+"; newUri="+t);e=e?e.toUpperCase():"GET",this.H=t,this.j="",this.m=0,this.D=!1,this.h=!0,this.g=this.u?this.u.g():Ku.g(),this.C=this.u?cm(this.u):cm(Ku),this.g.onreadystatechange=It(this.Ha,this);try{this.F=!0,this.g.open(e,String(t),!0),this.F=!1}catch(r){dm(this,r);return}if(t=n||"",n=new Map(this.headers),i)if(Object.getPrototypeOf(i)===Object.prototype)for(var s in i)n.set(s,i[s]);else if(typeof i.keys=="function"&&typeof i.get=="function")for(const r of i.keys())n.set(r,i.get(r));else throw Error("Unknown input type for opt_headers: "+String(i));i=Array.from(n.keys()).find(r=>r.toLowerCase()=="content-type"),s=ce.FormData&&t instanceof ce.FormData,!(0<=Qy(iA,e))||i||s||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[r,o]of n)this.g.setRequestHeader(r,o);this.J&&(this.g.responseType=this.J),"withCredentials"in this.g&&this.g.withCredentials!==this.L&&(this.g.withCredentials=this.L);try{D_(this),0<this.B&&((this.K=sA(this.g))?(this.g.timeout=this.B,this.g.ontimeout=It(this.qa,this)):this.A=yd(this.qa,this.B,this)),this.v=!0,this.g.send(t),this.v=!1}catch(r){dm(this,r)}};function sA(t){return Ys&&bS()&&typeof t.timeout=="number"&&t.ontimeout!==void 0}Y.qa=function(){typeof ld<"u"&&this.g&&(this.j="Timed out after "+this.B+"ms, aborting",this.m=8,dt(this,"timeout"),this.abort(8))};function dm(t,e){t.h=!1,t.g&&(t.l=!0,t.g.abort(),t.l=!1),t.j=e,t.m=5,L_(t),Zl(t)}function L_(t){t.D||(t.D=!0,dt(t,"complete"),dt(t,"error"))}Y.abort=function(t){this.g&&this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1,this.m=t||7,dt(this,"complete"),dt(this,"abort"),Zl(this))};Y.M=function(){this.g&&(this.h&&(this.h=!1,this.l=!0,this.g.abort(),this.l=!1),Zl(this,!0)),Qe.X.M.call(this)};Y.Ha=function(){this.s||(this.F||this.v||this.l?N_(this):this.eb())};Y.eb=function(){N_(this)};function N_(t){if(t.h&&typeof ld<"u"&&(!t.C[1]||Sn(t)!=4||t.aa()!=2)){if(t.v&&Sn(t)==4)yd(t.Ha,0,t);else if(dt(t,"readystatechange"),Sn(t)==4){t.h=!1;try{const a=t.aa();e:switch(a){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break e;default:e=!1}var n;if(!(n=e)){var i;if(i=a===0){var s=String(t.H).match(T_)[1]||null;if(!s&&ce.self&&ce.self.location){var r=ce.self.location.protocol;s=r.substr(0,r.length-1)}i=!nA.test(s?s.toLowerCase():"")}n=i}if(n)dt(t,"complete"),dt(t,"success");else{t.m=6;try{var o=2<Sn(t)?t.g.statusText:""}catch{o=""}t.j=o+" ["+t.aa()+"]",L_(t)}}finally{Zl(t)}}}}function Zl(t,e){if(t.g){D_(t);const n=t.g,i=t.C[0]?Xa:null;t.g=null,t.C=null,e||dt(t,"ready");try{n.onreadystatechange=i}catch{}}}function D_(t){t.g&&t.K&&(t.g.ontimeout=null),t.A&&(ce.clearTimeout(t.A),t.A=null)}function Sn(t){return t.g?t.g.readyState:0}Y.aa=function(){try{return 2<Sn(this)?this.g.status:-1}catch{return-1}};Y.fa=function(){try{return this.g?this.g.responseText:""}catch{return""}};Y.Ra=function(t){if(this.g){var e=this.g.responseText;return t&&e.indexOf(t)==0&&(e=e.substring(t.length)),tA(e)}};function fm(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.J){case O_:case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch{return null}}Y.Ea=function(){return this.m};Y.Na=function(){return typeof this.j=="string"?this.j:String(this.j)};function M_(t){let e="";return hd(t,function(n,i){e+=i,e+=":",e+=n,e+=`\r
`}),e}function Cd(t,e,n){e:{for(i in n){var i=!1;break e}i=!0}i||(n=M_(n),typeof t=="string"?n!=null&&encodeURIComponent(String(n)):Ue(t,e,n))}function Er(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function $_(t){this.Ca=0,this.i=[],this.j=new Wl,this.ka=this.sa=this.F=this.V=this.g=this.za=this.D=this.ia=this.o=this.S=this.s=null,this.$a=this.U=0,this.Ya=Er("failFast",!1,t),this.L=this.v=this.u=this.m=this.l=null,this.Y=!0,this.pa=this.Ba=this.T=-1,this.Z=this.A=this.C=0,this.Wa=Er("baseRetryDelayMs",5e3,t),this.ab=Er("retryDelaySeedMs",1e4,t),this.Za=Er("forwardChannelMaxRetries",2,t),this.ta=Er("forwardChannelRequestTimeoutMs",2e4,t),this.ra=t&&t.xmlHttpFactory||void 0,this.Da=t&&t.Yb||!1,this.J=void 0,this.H=t&&t.supportsCrossDomainXhr||!1,this.I="",this.h=new S_(t&&t.concurrentRequestLimit),this.Fa=new JS,this.O=t&&t.fastHandshake||!1,this.N=t&&t.encodeInitMessageHeaders||!1,this.O&&this.N&&(this.N=!1),this.Xa=t&&t.Wb||!1,t&&t.Aa&&this.j.Aa(),t&&t.forceLongPolling&&(this.Y=!1),this.$=!this.O&&this.Y&&t&&t.detectBufferingProxy||!1,this.ja=void 0,this.P=0,this.K=!1,this.la=this.B=null}Y=$_.prototype;Y.ma=8;Y.G=1;function kd(t){if(V_(t),t.G==3){var e=t.U++,n=Nn(t.F);Ue(n,"SID",t.I),Ue(n,"RID",e),Ue(n,"TYPE","terminate"),Mo(t,n),e=new Oo(t,t.j,e,void 0),e.K=2,e.v=Xl(Nn(n)),n=!1,ce.navigator&&ce.navigator.sendBeacon&&(n=ce.navigator.sendBeacon(e.v.toString(),"")),!n&&ce.Image&&(new Image().src=e.v,n=!0),n||(e.g=K_(e.l,null),e.g.da(e.v)),e.F=Date.now(),Lo(e)}j_(t)}function ec(t){t.g&&(Ad(t),t.g.cancel(),t.g=null)}function V_(t){ec(t),t.u&&(ce.clearTimeout(t.u),t.u=null),il(t),t.h.cancel(),t.m&&(typeof t.m=="number"&&ce.clearTimeout(t.m),t.m=null)}function tc(t){A_(t.h)||t.m||(t.m=!0,a_(t.Ja,t),t.C=0)}function rA(t,e){return x_(t.h)>=t.h.j-(t.m?1:0)?!1:t.m?(t.i=e.D.concat(t.i),!0):t.G==1||t.G==2||t.C>=(t.Ya?0:t.Za)?!1:(t.m=Ro(It(t.Ja,t,e),z_(t,t.C)),t.C++,!0)}Y.Ja=function(t){if(this.m)if(this.m=null,this.G==1){if(!t){this.U=Math.floor(1e5*Math.random()),t=this.U++;const s=new Oo(this,this.j,t,void 0);let r=this.s;if(this.S&&(r?(r=Zy(r),e_(r,this.S)):r=this.S),this.o!==null||this.N||(s.H=r,r=null),this.O)e:{for(var e=0,n=0;n<this.i.length;n++){t:{var i=this.i[n];if("__data__"in i.g&&(i=i.g.__data__,typeof i=="string")){i=i.length;break t}i=void 0}if(i===void 0)break;if(e+=i,4096<e){e=n;break e}if(e===4096||n===this.i.length-1){e=n+1;break e}}e=1e3}else e=1e3;e=F_(this,s,e),n=Nn(this.F),Ue(n,"RID",t),Ue(n,"CVER",22),this.D&&Ue(n,"X-HTTP-Session-Id",this.D),Mo(this,n),r&&(this.N?e="headers="+encodeURIComponent(String(M_(r)))+"&"+e:this.o&&Cd(n,this.o,r)),Ed(this.h,s),this.Xa&&Ue(n,"TYPE","init"),this.O?(Ue(n,"$req",e),Ue(n,"SID","null"),s.Z=!0,Qu(s,n,null)):Qu(s,n,e),this.G=2}}else this.G==3&&(t?pm(this,t):this.i.length==0||A_(this.h)||pm(this))};function pm(t,e){var n;e?n=e.m:n=t.U++;const i=Nn(t.F);Ue(i,"SID",t.I),Ue(i,"RID",n),Ue(i,"AID",t.T),Mo(t,i),t.o&&t.s&&Cd(i,t.o,t.s),n=new Oo(t,t.j,n,t.C+1),t.o===null&&(n.H=t.s),e&&(t.i=e.D.concat(t.i)),e=F_(t,n,1e3),n.setTimeout(Math.round(.5*t.ta)+Math.round(.5*t.ta*Math.random())),Ed(t.h,n),Qu(n,i,e)}function Mo(t,e){t.ia&&hd(t.ia,function(n,i){Ue(e,i,n)}),t.l&&E_({},function(n,i){Ue(e,i,n)})}function F_(t,e,n){n=Math.min(t.i.length,n);var i=t.l?It(t.l.Qa,t.l,t):null;e:{var s=t.i;let r=-1;for(;;){const o=["count="+n];r==-1?0<n?(r=s[0].h,o.push("ofs="+r)):r=0:o.push("ofs="+r);let a=!0;for(let l=0;l<n;l++){let c=s[l].h;const u=s[l].g;if(c-=r,0>c)r=Math.max(0,s[l].h-100),a=!1;else try{ZS(u,o,"req"+c+"_")}catch{i&&i(u)}}if(a){i=o.join("&");break e}}}return t=t.i.splice(0,n),e.D=t,i}function U_(t){t.g||t.u||(t.Z=1,a_(t.Ia,t),t.A=0)}function Sd(t){return t.g||t.u||3<=t.A?!1:(t.Z++,t.u=Ro(It(t.Ia,t),z_(t,t.A)),t.A++,!0)}Y.Ia=function(){if(this.u=null,B_(this),this.$&&!(this.K||this.g==null||0>=this.P)){var t=2*this.P;this.j.info("BP detection timer enabled: "+t),this.B=Ro(It(this.cb,this),t)}};Y.cb=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.L=!1,this.K=!0,qt(10),ec(this),B_(this))};function Ad(t){t.B!=null&&(ce.clearTimeout(t.B),t.B=null)}function B_(t){t.g=new Oo(t,t.j,"rpc",t.Z),t.o===null&&(t.g.H=t.s),t.g.N=0;var e=Nn(t.sa);Ue(e,"RID","rpc"),Ue(e,"SID",t.I),Ue(e,"CI",t.L?"0":"1"),Ue(e,"AID",t.T),Ue(e,"TYPE","xmlhttp"),Mo(t,e),t.o&&t.s&&Cd(e,t.o,t.s),t.J&&t.g.setTimeout(t.J);var n=t.g;t=t.ka,n.K=1,n.v=Xl(Nn(e)),n.s=null,n.P=!0,y_(n,t)}Y.bb=function(){this.v!=null&&(this.v=null,ec(this),Sd(this),qt(19))};function il(t){t.v!=null&&(ce.clearTimeout(t.v),t.v=null)}function H_(t,e){var n=null;if(t.g==e){il(t),Ad(t),t.g=null;var i=2}else if(Xu(t.h,e))n=e.D,q_(t.h,e),i=1;else return;if(t.G!=0){if(t.pa=e.Y,e.i)if(i==1){n=e.s?e.s.length:0,e=Date.now()-e.F;var s=t.C;i=Kl(),dt(i,new p_(i,n)),tc(t)}else U_(t);else if(s=e.o,s==3||s==0&&0<t.pa||!(i==1&&rA(t,e)||i==2&&Sd(t)))switch(n&&0<n.length&&(e=t.h,e.i=e.i.concat(n)),s){case 1:Xi(t,5);break;case 4:Xi(t,10);break;case 3:Xi(t,6);break;default:Xi(t,2)}}}function z_(t,e){let n=t.Wa+Math.floor(Math.random()*t.ab);return t.l||(n*=2),n*e}function Xi(t,e){if(t.j.info("Error code "+e),e==2){var n=null;t.l&&(n=null);var i=It(t.jb,t);n||(n=new ns("//www.google.com/images/cleardot.gif"),ce.location&&ce.location.protocol=="http"||tl(n,"https"),Xl(n)),eA(n.toString(),i)}else qt(2);t.G=0,t.l&&t.l.va(e),j_(t),V_(t)}Y.jb=function(t){t?(this.j.info("Successfully pinged google.com"),qt(2)):(this.j.info("Failed to ping google.com"),qt(1))};function j_(t){if(t.G=0,t.la=[],t.l){const e=R_(t.h);(e.length!=0||t.i.length!=0)&&(im(t.la,e),im(t.la,t.i),t.h.i.length=0,cd(t.i),t.i.length=0),t.l.ua()}}function W_(t,e,n){var i=n instanceof ns?Nn(n):new ns(n,void 0);if(i.g!="")e&&(i.g=e+"."+i.g),nl(i,i.m);else{var s=ce.location;i=s.protocol,e=e?e+"."+s.hostname:s.hostname,s=+s.port;var r=new ns(null,void 0);i&&tl(r,i),e&&(r.g=e),s&&nl(r,s),n&&(r.l=n),i=r}return n=t.D,e=t.za,n&&e&&Ue(i,n,e),Ue(i,"VER",t.ma),Mo(t,i),i}function K_(t,e,n){if(e&&!t.H)throw Error("Can't create secondary domain capable XhrIo object.");return e=n&&t.Da&&!t.ra?new Qe(new No({ib:!0})):new Qe(t.ra),e.L=t.H,e}function G_(){}Y=G_.prototype;Y.xa=function(){};Y.wa=function(){};Y.va=function(){};Y.ua=function(){};Y.Qa=function(){};function sl(){if(Ys&&!(10<=Number(ES)))throw Error("Environmental error: no available transport.")}sl.prototype.g=function(t,e){return new Bt(t,e)};function Bt(t,e){rt.call(this),this.g=new $_(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.s=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.ya&&(t?t["X-WebChannel-Client-Profile"]=e.ya:t={"X-WebChannel-Client-Profile":e.ya}),this.g.S=t,(t=e&&e.Xb)&&!Ja(t)&&(this.g.o=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!Ja(e)&&(this.g.D=e,t=this.h,t!==null&&e in t&&(t=this.h,e in t&&delete t[e])),this.j=new fr(this)}pt(Bt,rt);Bt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.H=!0);var t=this.g,e=this.l,n=this.h||void 0;qt(0),t.V=e,t.ia=n||{},t.L=t.Y,t.F=W_(t,null,t.V),tc(t)};Bt.prototype.close=function(){kd(this.g)};Bt.prototype.u=function(t){var e=this.g;if(typeof t=="string"){var n={};n.__data__=t,t=n}else this.v&&(n={},n.__data__=gd(t),t=n);e.i.push(new YS(e.$a++,t)),e.G==3&&tc(e)};Bt.prototype.M=function(){this.g.l=null,delete this.j,kd(this.g),delete this.g,Bt.X.M.call(this)};function Q_(t){wd.call(this);var e=t.__sm__;if(e){e:{for(const n in e){t=n;break e}t=void 0}(this.i=t)&&(t=this.i,e=e!==null&&t in e?e[t]:void 0),this.data=e}else this.data=t}pt(Q_,wd);function Y_(){bd.call(this),this.status=1}pt(Y_,bd);function fr(t){this.g=t}pt(fr,G_);fr.prototype.xa=function(){dt(this.g,"a")};fr.prototype.wa=function(t){dt(this.g,new Q_(t))};fr.prototype.va=function(t){dt(this.g,new Y_)};fr.prototype.ua=function(){dt(this.g,"b")};sl.prototype.createWebChannel=sl.prototype.g;Bt.prototype.send=Bt.prototype.u;Bt.prototype.open=Bt.prototype.m;Bt.prototype.close=Bt.prototype.close;Gl.NO_ERROR=0;Gl.TIMEOUT=8;Gl.HTTP_ERROR=6;m_.COMPLETE="complete";g_.EventType=Po;Po.OPEN="a";Po.CLOSE="b";Po.ERROR="c";Po.MESSAGE="d";rt.prototype.listen=rt.prototype.N;Qe.prototype.listenOnce=Qe.prototype.O;Qe.prototype.getLastError=Qe.prototype.Na;Qe.prototype.getLastErrorCode=Qe.prototype.Ea;Qe.prototype.getStatus=Qe.prototype.aa;Qe.prototype.getResponseJson=Qe.prototype.Ra;Qe.prototype.getResponseText=Qe.prototype.fa;Qe.prototype.send=Qe.prototype.da;var oA=function(){return new sl},aA=function(){return Kl()},ou=Gl,lA=m_,cA=fs,mm={rb:0,ub:1,vb:2,Ob:3,Tb:4,Qb:5,Rb:6,Pb:7,Nb:8,Sb:9,PROXY:10,NOPROXY:11,Lb:12,Hb:13,Ib:14,Gb:15,Jb:16,Kb:17,nb:18,mb:19,ob:20},uA=No,la=g_,hA=Qe;const gm="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};wt.UNAUTHENTICATED=new wt(null),wt.GOOGLE_CREDENTIALS=new wt("google-credentials-uid"),wt.FIRST_PARTY=new wt("first-party-uid"),wt.MOCK_USER=new wt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pr="9.11.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cs=new Xh("@firebase/firestore");function vm(){return cs.logLevel}function te(t,...e){if(cs.logLevel<=xe.DEBUG){const n=e.map(xd);cs.debug(`Firestore (${pr}): ${t}`,...n)}}function Dn(t,...e){if(cs.logLevel<=xe.ERROR){const n=e.map(xd);cs.error(`Firestore (${pr}): ${t}`,...n)}}function Ju(t,...e){if(cs.logLevel<=xe.WARN){const n=e.map(xd);cs.warn(`Firestore (${pr}): ${t}`,...n)}}function xd(t){if(typeof t=="string")return t;try{return e=t,JSON.stringify(e)}catch{return t}/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/var e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function he(t="Unexpected state"){const e=`FIRESTORE (${pr}) INTERNAL ASSERTION FAILED: `+t;throw Dn(e),new Error(e)}function Me(t,e){t||he()}function fe(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};let G=class extends zn{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xn=class{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let X_=class{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},dA=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(wt.UNAUTHENTICATED))}shutdown(){}},fA=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}},pA=class{constructor(e){this.t=e,this.currentUser=wt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){let i=this.i;const s=l=>this.i!==i?(i=this.i,n(l)):Promise.resolve();let r=new xn;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new xn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=r;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},a=l=>{te("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.auth.addAuthTokenListener(this.o),o()};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(te("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new xn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(i=>this.i!==e?(te("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):i?(Me(typeof i.accessToken=="string"),new X_(i.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.auth.removeAuthTokenListener(this.o)}u(){const e=this.auth&&this.auth.getUid();return Me(e===null||typeof e=="string"),new wt(e)}},mA=class{constructor(e,n,i,s){this.h=e,this.l=n,this.m=i,this.g=s,this.type="FirstParty",this.user=wt.FIRST_PARTY,this.p=new Map}I(){return this.g?this.g():(Me(!(typeof this.h!="object"||this.h===null||!this.h.auth||!this.h.auth.getAuthHeaderValueForFirstParty)),this.h.auth.getAuthHeaderValueForFirstParty([]))}get headers(){this.p.set("X-Goog-AuthUser",this.l);const e=this.I();return e&&this.p.set("Authorization",e),this.m&&this.p.set("X-Goog-Iam-Authorization-Token",this.m),this.p}},gA=class{constructor(e,n,i,s){this.h=e,this.l=n,this.m=i,this.g=s}getToken(){return Promise.resolve(new mA(this.h,this.l,this.m,this.g))}start(e,n){e.enqueueRetryable(()=>n(wt.FIRST_PARTY))}shutdown(){}invalidateToken(){}};class vA{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}let yA=class{constructor(e){this.T=e,this.forceRefresh=!1,this.appCheck=null,this.A=null}start(e,n){const i=r=>{r.error!=null&&te("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const o=r.token!==this.A;return this.A=r.token,te("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable(()=>i(r))};const s=r=>{te("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.appCheck.addTokenListener(this.o)};this.T.onInit(r=>s(r)),setTimeout(()=>{if(!this.appCheck){const r=this.T.getImmediate({optional:!0});r?s(r):te("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(Me(typeof n.token=="string"),this.A=n.token,new vA(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.appCheck.removeTokenListener(this.o)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _A(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let i=0;i<t;i++)n[i]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let J_=class{static R(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let i="";for(;i.length<20;){const s=_A(40);for(let r=0;r<s.length;++r)i.length<20&&s[r]<n&&(i+=e.charAt(s[r]%e.length))}return i}};function Re(t,e){return t<e?-1:t>e?1:0}function Xs(t,e,n){return t.length===e.length&&t.every((i,s)=>n(i,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xe{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new G(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new G(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new G(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Xe.fromMillis(Date.now())}static fromDate(e){return Xe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),i=Math.floor(1e6*(e-1e3*n));return new Xe(n,i)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?Re(this.nanoseconds,e.nanoseconds):Re(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(e){this.timestamp=e}static fromTimestamp(e){return new ge(e)}static min(){return new ge(new Xe(0,0))}static max(){return new ge(new Xe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho{constructor(e,n,i){n===void 0?n=0:n>e.length&&he(),i===void 0?i=e.length-n:i>e.length-n&&he(),this.segments=e,this.offset=n,this.len=i}get length(){return this.len}isEqual(e){return ho.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof ho?e.forEach(i=>{n.push(i)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,i=this.limit();n<i;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const i=Math.min(e.length,n.length);for(let s=0;s<i;s++){const r=e.get(s),o=n.get(s);if(r<o)return-1;if(r>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class Ve extends ho{construct(e,n,i){return new Ve(e,n,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}static fromString(...e){const n=[];for(const i of e){if(i.indexOf("//")>=0)throw new G(P.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);n.push(...i.split("/").filter(s=>s.length>0))}return new Ve(n)}static emptyPath(){return new Ve([])}}const wA=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Et extends ho{construct(e,n,i){return new Et(e,n,i)}static isValidIdentifier(e){return wA.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Et.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Et(["__name__"])}static fromServerFormat(e){const n=[];let i="",s=0;const r=()=>{if(i.length===0)throw new G(P.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(i),i=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new G(P.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new G(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=l,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(i+=a,s++):(r(),s++)}if(r(),o)throw new G(P.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Et(n)}static emptyPath(){return new Et([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class se{constructor(e){this.path=e}static fromPath(e){return new se(Ve.fromString(e))}static fromName(e){return new se(Ve.fromString(e).popFirst(5))}static empty(){return new se(Ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Ve.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new se(new Ve(e.slice()))}}function bA(t,e){const n=t.toTimestamp().seconds,i=t.toTimestamp().nanoseconds+1,s=ge.fromTimestamp(i===1e9?new Xe(n+1,0):new Xe(n,i));return new Ii(s,se.empty(),e)}function EA(t){return new Ii(t.readTime,t.key,-1)}class Ii{constructor(e,n,i){this.readTime=e,this.documentKey=n,this.largestBatchId=i}static min(){return new Ii(ge.min(),se.empty(),-1)}static max(){return new Ii(ge.max(),se.empty(),-1)}}function TA(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=se.comparator(t.documentKey,e.documentKey),n!==0?n:Re(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class CA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $o(t){if(t.code!==P.FAILED_PRECONDITION||t.message!==IA)throw t;te("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&he(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new V((i,s)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(i,s)},this.catchCallback=r=>{this.wrapFailure(n,r).next(i,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof V?n:V.resolve(n)}catch(n){return V.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):V.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):V.reject(n)}static resolve(e){return new V((n,i)=>{n(e)})}static reject(e){return new V((n,i)=>{i(e)})}static waitFor(e){return new V((n,i)=>{let s=0,r=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++r,o&&r===s&&n()},l=>i(l))}),o=!0,r===s&&n()})}static or(e){let n=V.resolve(!1);for(const i of e)n=n.next(s=>s?V.resolve(s):i());return n}static forEach(e,n){const i=[];return e.forEach((s,r)=>{i.push(n.call(this,s,r))}),this.waitFor(i)}static mapArray(e,n){return new V((i,s)=>{const r=e.length,o=new Array(r);let a=0;for(let l=0;l<r;l++){const c=l;n(e[c]).next(u=>{o[c]=u,++a,a===r&&i(o)},u=>s(u))}})}static doWhile(e,n){return new V((i,s)=>{const r=()=>{e()===!0?n().next(()=>{r()},s):i()};r()})}}function Vo(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qd{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=i=>this.ut(i),this.ct=i=>n.writeSequenceNumber(i))}ut(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ct&&this.ct(e),e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ym(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ps(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Z_(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qd.at=-1;class Ze{constructor(e,n){this.comparator=e,this.root=n||at.EMPTY}insert(e,n){return new Ze(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,at.BLACK,null,null))}remove(e){return new Ze(this.comparator,this.root.remove(e,this.comparator).copy(null,null,at.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const i=this.comparator(e,n.key);if(i===0)return n.value;i<0?n=n.left:i>0&&(n=n.right)}return null}indexOf(e){let n=0,i=this.root;for(;!i.isEmpty();){const s=this.comparator(e,i.key);if(s===0)return n+i.left.size;s<0?i=i.left:(n+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,i)=>(e(n,i),!1))}toString(){const e=[];return this.inorderTraversal((n,i)=>(e.push(`${n}:${i}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ca(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ca(this.root,e,this.comparator,!1)}getReverseIterator(){return new ca(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ca(this.root,e,this.comparator,!0)}}class ca{constructor(e,n,i,s){this.isReverse=s,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=n?i(e.key,n):1,n&&s&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class at{constructor(e,n,i,s,r){this.key=e,this.value=n,this.color=i??at.RED,this.left=s??at.EMPTY,this.right=r??at.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,i,s,r){return new at(e??this.key,n??this.value,i??this.color,s??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,i){let s=this;const r=i(e,s.key);return s=r<0?s.copy(null,null,null,s.left.insert(e,n,i),null):r===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,i)),s.fixUp()}removeMin(){if(this.left.isEmpty())return at.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let i,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return at.EMPTY;i=s.right.min(),s=s.copy(i.key,i.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,at.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,at.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw he();const e=this.left.check();if(e!==this.right.check())throw he();return e+(this.isRed()?0:1)}}at.EMPTY=null,at.RED=!0,at.BLACK=!1;at.EMPTY=new class{constructor(){this.size=0}get key(){throw he()}get value(){throw he()}get color(){throw he()}get left(){throw he()}get right(){throw he()}copy(t,e,n,i,s){return this}insert(t,e,n){return new at(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(e){this.comparator=e,this.data=new Ze(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,i)=>(e(n),!1))}forEachInRange(e,n){const i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){const s=i.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let i;for(i=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new _m(this.data.getIterator())}getIteratorFrom(e){return new _m(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(i=>{n=n.add(i)}),n}isEqual(e){if(!(e instanceof Je)||this.size!==e.size)return!1;const n=this.data.getIterator(),i=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,r=i.getNext().key;if(this.comparator(s,r)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Je(this.comparator);return n.data=e,n}}class _m{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e){this.fields=e,e.sort(Et.comparator)}static empty(){return new Yt([])}unionWith(e){let n=new Je(Et.comparator);for(const i of this.fields)n=n.add(i);for(const i of e)n=n.add(i);return new Yt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Xs(this.fields,e.fields,(n,i)=>n.isEqual(i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this.binaryString=e}static fromBase64String(e){const n=atob(e);return new ft(n)}static fromUint8Array(e){const n=function(i){let s="";for(let r=0;r<i.length;++r)s+=String.fromCharCode(i[r]);return s}(e);return new ft(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return function(e){const n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Re(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}ft.EMPTY_BYTE_STRING=new ft("");const kA=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ci(t){if(Me(!!t),typeof t=="string"){let e=0;const n=kA.exec(t);if(Me(!!n),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const i=new Date(t);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:Ke(t.seconds),nanos:Ke(t.nanos)}}function Ke(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Js(t){return typeof t=="string"?ft.fromBase64String(t):ft.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ew(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function tw(t){const e=t.mapValue.fields.__previous_value__;return ew(e)?tw(e):e}function fo(t){const e=Ci(t.mapValue.fields.__local_write_time__.timestampValue);return new Xe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let SA=class{constructor(e,n,i,s,r,o,a,l){this.databaseId=e,this.appId=n,this.persistenceKey=i,this.host=s,this.ssl=r,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.useFetchStreams=l}},nw=class Zu{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new Zu("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Zu&&e.projectId===this.projectId&&e.database===this.database}};function nc(t){return t==null}function rl(t){return t===0&&1/t==-1/0}function AA(t){return typeof t=="number"&&Number.isInteger(t)&&!rl(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ua={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function us(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?ew(t)?4:xA(t)?9007199254740991:10:he()}function yn(t,e){if(t===e)return!0;const n=us(t);if(n!==us(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return fo(t).isEqual(fo(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const r=Ci(i.timestampValue),o=Ci(s.timestampValue);return r.seconds===o.seconds&&r.nanos===o.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(i,s){return Js(i.bytesValue).isEqual(Js(s.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(i,s){return Ke(i.geoPointValue.latitude)===Ke(s.geoPointValue.latitude)&&Ke(i.geoPointValue.longitude)===Ke(s.geoPointValue.longitude)}(t,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return Ke(i.integerValue)===Ke(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const r=Ke(i.doubleValue),o=Ke(s.doubleValue);return r===o?rl(r)===rl(o):isNaN(r)&&isNaN(o)}return!1}(t,e);case 9:return Xs(t.arrayValue.values||[],e.arrayValue.values||[],yn);case 10:return function(i,s){const r=i.mapValue.fields||{},o=s.mapValue.fields||{};if(ym(r)!==ym(o))return!1;for(const a in r)if(r.hasOwnProperty(a)&&(o[a]===void 0||!yn(r[a],o[a])))return!1;return!0}(t,e);default:return he()}}function po(t,e){return(t.values||[]).find(n=>yn(n,e))!==void 0}function Zs(t,e){if(t===e)return 0;const n=us(t),i=us(e);if(n!==i)return Re(n,i);switch(n){case 0:case 9007199254740991:return 0;case 1:return Re(t.booleanValue,e.booleanValue);case 2:return function(s,r){const o=Ke(s.integerValue||s.doubleValue),a=Ke(r.integerValue||r.doubleValue);return o<a?-1:o>a?1:o===a?0:isNaN(o)?isNaN(a)?0:-1:1}(t,e);case 3:return wm(t.timestampValue,e.timestampValue);case 4:return wm(fo(t),fo(e));case 5:return Re(t.stringValue,e.stringValue);case 6:return function(s,r){const o=Js(s),a=Js(r);return o.compareTo(a)}(t.bytesValue,e.bytesValue);case 7:return function(s,r){const o=s.split("/"),a=r.split("/");for(let l=0;l<o.length&&l<a.length;l++){const c=Re(o[l],a[l]);if(c!==0)return c}return Re(o.length,a.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,r){const o=Re(Ke(s.latitude),Ke(r.latitude));return o!==0?o:Re(Ke(s.longitude),Ke(r.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return function(s,r){const o=s.values||[],a=r.values||[];for(let l=0;l<o.length&&l<a.length;++l){const c=Zs(o[l],a[l]);if(c)return c}return Re(o.length,a.length)}(t.arrayValue,e.arrayValue);case 10:return function(s,r){if(s===ua.mapValue&&r===ua.mapValue)return 0;if(s===ua.mapValue)return 1;if(r===ua.mapValue)return-1;const o=s.fields||{},a=Object.keys(o),l=r.fields||{},c=Object.keys(l);a.sort(),c.sort();for(let u=0;u<a.length&&u<c.length;++u){const d=Re(a[u],c[u]);if(d!==0)return d;const h=Zs(o[a[u]],l[c[u]]);if(h!==0)return h}return Re(a.length,c.length)}(t.mapValue,e.mapValue);default:throw he()}}function wm(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return Re(t,e);const n=Ci(t),i=Ci(e),s=Re(n.seconds,i.seconds);return s!==0?s:Re(n.nanos,i.nanos)}function Ds(t){return eh(t)}function eh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(i){const s=Ci(i);return`time(${s.seconds},${s.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?Js(t.bytesValue).toBase64():"referenceValue"in t?(n=t.referenceValue,se.fromName(n).toString()):"geoPointValue"in t?`geo(${(e=t.geoPointValue).latitude},${e.longitude})`:"arrayValue"in t?function(i){let s="[",r=!0;for(const o of i.values||[])r?r=!1:s+=",",s+=eh(o);return s+"]"}(t.arrayValue):"mapValue"in t?function(i){const s=Object.keys(i.fields||{}).sort();let r="{",o=!0;for(const a of s)o?o=!1:r+=",",r+=`${a}:${eh(i.fields[a])}`;return r+"}"}(t.mapValue):he();var e,n}function bm(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function th(t){return!!t&&"integerValue"in t}function Rd(t){return!!t&&"arrayValue"in t}function Em(t){return!!t&&"nullValue"in t}function Tm(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function ka(t){return!!t&&"mapValue"in t}function Vr(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return ps(t.mapValue.fields,(n,i)=>e.mapValue.fields[n]=Vr(i)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Vr(t.arrayValue.values[n]);return e}return Object.assign({},t)}function xA(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nn=class nh{constructor(e){this.value=e}static empty(){return new nh({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let i=0;i<e.length-1;++i)if(n=(n.mapValue.fields||{})[e.get(i)],!ka(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Vr(n)}setAll(e){let n=Et.emptyPath(),i={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,i,s),i={},s=[],n=a.popLast()}o?i[a.lastSegment()]=Vr(o):s.push(a.lastSegment())});const r=this.getFieldsMap(n);this.applyChanges(r,i,s)}delete(e){const n=this.field(e.popLast());ka(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return yn(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let i=0;i<e.length;++i){let s=n.mapValue.fields[e.get(i)];ka(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(i)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,i){ps(n,(s,r)=>e[s]=r);for(const s of i)delete e[s]}clone(){return new nh(Vr(this.value))}};function iw(t){const e=[];return ps(t.fields,(n,i)=>{const s=new Et([n]);if(ka(i)){const r=iw(i.mapValue).fields;if(r.length===0)e.push(s);else for(const o of r)e.push(s.child(o))}else e.push(s)}),new Yt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lt{constructor(e,n,i,s,r,o){this.key=e,this.documentType=n,this.version=i,this.readTime=s,this.data=r,this.documentState=o}static newInvalidDocument(e){return new lt(e,0,ge.min(),ge.min(),nn.empty(),0)}static newFoundDocument(e,n,i){return new lt(e,1,n,ge.min(),i,0)}static newNoDocument(e,n){return new lt(e,2,n,ge.min(),nn.empty(),0)}static newUnknownDocument(e,n){return new lt(e,3,n,ge.min(),nn.empty(),2)}convertToFoundDocument(e,n){return this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=nn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=nn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ge.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof lt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new lt(this.key,this.documentType,this.version,this.readTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qA{constructor(e,n=null,i=[],s=[],r=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=i,this.filters=s,this.limit=r,this.startAt=o,this.endAt=a,this.ht=null}}function Im(t,e=null,n=[],i=[],s=null,r=null,o=null){return new qA(t,e,n,i,s,r,o)}function Pd(t){const e=fe(t);if(e.ht===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(i=>{return(s=i).field.canonicalString()+s.op.toString()+Ds(s.value);var s}).join(","),n+="|ob:",n+=e.orderBy.map(i=>function(s){return s.field.canonicalString()+s.dir}(i)).join(","),nc(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(i=>Ds(i)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(i=>Ds(i)).join(",")),e.ht=n}return e.ht}function RA(t){let e=t.path.canonicalString();return t.collectionGroup!==null&&(e+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(e+=`, filters: [${t.filters.map(n=>{return`${(i=n).field.canonicalString()} ${i.op} ${Ds(i.value)}`;var i}).join(", ")}]`),nc(t.limit)||(e+=", limit: "+t.limit),t.orderBy.length>0&&(e+=`, orderBy: [${t.orderBy.map(n=>function(i){return`${i.field.canonicalString()} (${i.dir})`}(n)).join(", ")}]`),t.startAt&&(e+=", startAt: ",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(n=>Ds(n)).join(",")),t.endAt&&(e+=", endAt: ",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(n=>Ds(n)).join(",")),`Target(${e})`}function Od(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let s=0;s<t.orderBy.length;s++)if(!VA(t.orderBy[s],e.orderBy[s]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let s=0;s<t.filters.length;s++)if(n=t.filters[s],i=e.filters[s],n.op!==i.op||!n.field.isEqual(i.field)||!yn(n.value,i.value))return!1;var n,i;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!km(t.startAt,e.startAt)&&km(t.endAt,e.endAt)}function ih(t){return se.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}class Rt extends class{}{constructor(e,n,i){super(),this.field=e,this.op=n,this.value=i}static create(e,n,i){return e.isKeyField()?n==="in"||n==="not-in"?this.lt(e,n,i):new PA(e,n,i):n==="array-contains"?new NA(e,i):n==="in"?new DA(e,i):n==="not-in"?new MA(e,i):n==="array-contains-any"?new $A(e,i):new Rt(e,n,i)}static lt(e,n,i){return n==="in"?new OA(e,i):new LA(e,i)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.ft(Zs(n,this.value)):n!==null&&us(this.value)===us(n)&&this.ft(Zs(n,this.value))}ft(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return he()}}dt(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}}class PA extends Rt{constructor(e,n,i){super(e,n,i),this.key=se.fromName(i.referenceValue)}matches(e){const n=se.comparator(e.key,this.key);return this.ft(n)}}class OA extends Rt{constructor(e,n){super(e,"in",n),this.keys=sw("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class LA extends Rt{constructor(e,n){super(e,"not-in",n),this.keys=sw("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function sw(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(i=>se.fromName(i.referenceValue))}class NA extends Rt{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Rd(n)&&po(n.arrayValue,this.value)}}class DA extends Rt{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&po(this.value.arrayValue,n)}}class MA extends Rt{constructor(e,n){super(e,"not-in",n)}matches(e){if(po(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!po(this.value.arrayValue,n)}}class $A extends Rt{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Rd(n)||!n.arrayValue.values)&&n.arrayValue.values.some(i=>po(this.value.arrayValue,i))}}let ol=class{constructor(e,n){this.position=e,this.inclusive=n}};class Fr{constructor(e,n="asc"){this.field=e,this.dir=n}}function VA(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}function Cm(t,e,n){let i=0;for(let s=0;s<t.position.length;s++){const r=e[s],o=t.position[s];if(r.field.isKeyField()?i=se.comparator(se.fromName(o.referenceValue),n.key):i=Zs(o,n.data.field(r.field)),r.dir==="desc"&&(i*=-1),i!==0)break}return i}function km(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!yn(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fo{constructor(e,n=null,i=[],s=[],r=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=i,this.filters=s,this.limit=r,this.limitType=o,this.startAt=a,this.endAt=l,this._t=null,this.wt=null,this.startAt,this.endAt}}function FA(t,e,n,i,s,r,o,a){return new Fo(t,e,n,i,s,r,o,a)}function ic(t){return new Fo(t)}function Sm(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function rw(t){return t.explicitOrderBy.length>0?t.explicitOrderBy[0].field:null}function ow(t){for(const e of t.filters)if(e.dt())return e.field;return null}function aw(t){return t.collectionGroup!==null}function mo(t){const e=fe(t);if(e._t===null){e._t=[];const n=ow(e),i=rw(e);if(n!==null&&i===null)n.isKeyField()||e._t.push(new Fr(n)),e._t.push(new Fr(Et.keyField(),"asc"));else{let s=!1;for(const r of e.explicitOrderBy)e._t.push(r),r.field.isKeyField()&&(s=!0);if(!s){const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";e._t.push(new Fr(Et.keyField(),r))}}}return e._t}function Mn(t){const e=fe(t);if(!e.wt)if(e.limitType==="F")e.wt=Im(e.path,e.collectionGroup,mo(e),e.filters,e.limit,e.startAt,e.endAt);else{const n=[];for(const r of mo(e)){const o=r.dir==="desc"?"asc":"desc";n.push(new Fr(r.field,o))}const i=e.endAt?new ol(e.endAt.position,e.endAt.inclusive):null,s=e.startAt?new ol(e.startAt.position,e.startAt.inclusive):null;e.wt=Im(e.path,e.collectionGroup,n,e.filters,e.limit,i,s)}return e.wt}function sh(t,e,n){return new Fo(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function sc(t,e){return Od(Mn(t),Mn(e))&&t.limitType===e.limitType}function lw(t){return`${Pd(Mn(t))}|lt:${t.limitType}`}function rh(t){return`Query(target=${RA(Mn(t))}; limitType=${t.limitType})`}function Ld(t,e){return e.isFoundDocument()&&function(n,i){const s=i.key.path;return n.collectionGroup!==null?i.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(s):se.isDocumentKey(n.path)?n.path.isEqual(s):n.path.isImmediateParentOf(s)}(t,e)&&function(n,i){for(const s of n.explicitOrderBy)if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(n,i){for(const s of n.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(n,i){return!(n.startAt&&!function(s,r,o){const a=Cm(s,r,o);return s.inclusive?a<=0:a<0}(n.startAt,mo(n),i)||n.endAt&&!function(s,r,o){const a=Cm(s,r,o);return s.inclusive?a>=0:a>0}(n.endAt,mo(n),i))}(t,e)}function UA(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function cw(t){return(e,n)=>{let i=!1;for(const s of mo(t)){const r=BA(s,e,n);if(r!==0)return r;i=i||s.field.isKeyField()}return 0}}function BA(t,e,n){const i=t.field.isKeyField()?se.comparator(e.key,n.key):function(s,r,o){const a=r.data.field(s),l=o.data.field(s);return a!==null&&l!==null?Zs(a,l):he()}(t.field,e,n);switch(t.dir){case"asc":return i;case"desc":return-1*i;default:return he()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uw(t,e){if(t.gt){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:rl(e)?"-0":e}}function hw(t){return{integerValue:""+t}}function dw(t,e){return AA(e)?hw(e):uw(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rc{constructor(){this._=void 0}}function HA(t,e,n){return t instanceof go?function(i,s){const r={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&(r.fields.__previous_value__=s),{mapValue:r}}(n,e):t instanceof er?pw(t,e):t instanceof tr?mw(t,e):function(i,s){const r=fw(i,s),o=Am(r)+Am(i.yt);return th(r)&&th(i.yt)?hw(o):uw(i.It,o)}(t,e)}function zA(t,e,n){return t instanceof er?pw(t,e):t instanceof tr?mw(t,e):n}function fw(t,e){return t instanceof vo?th(n=e)||function(i){return!!i&&"doubleValue"in i}(n)?e:{integerValue:0}:null;var n}class go extends rc{}class er extends rc{constructor(e){super(),this.elements=e}}function pw(t,e){const n=gw(e);for(const i of t.elements)n.some(s=>yn(s,i))||n.push(i);return{arrayValue:{values:n}}}class tr extends rc{constructor(e){super(),this.elements=e}}function mw(t,e){let n=gw(e);for(const i of t.elements)n=n.filter(s=>!yn(s,i));return{arrayValue:{values:n}}}class vo extends rc{constructor(e,n){super(),this.It=e,this.yt=n}}function Am(t){return Ke(t.integerValue||t.doubleValue)}function gw(t){return Rd(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oc{constructor(e,n){this.field=e,this.transform=n}}function jA(t,e){return t.field.isEqual(e.field)&&function(n,i){return n instanceof er&&i instanceof er||n instanceof tr&&i instanceof tr?Xs(n.elements,i.elements,yn):n instanceof vo&&i instanceof vo?yn(n.yt,i.yt):n instanceof go&&i instanceof go}(t.transform,e.transform)}class WA{constructor(e,n){this.version=e,this.transformResults=n}}class Xt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new Xt}static exists(e){return new Xt(void 0,e)}static updateTime(e){return new Xt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Sa(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class ac{}function vw(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Nd(t.key,Xt.none()):new Uo(t.key,t.data,Xt.none());{const n=t.data,i=nn.empty();let s=new Je(Et.comparator);for(let r of e.fields)if(!s.has(r)){let o=n.field(r);o===null&&r.length>1&&(r=r.popLast(),o=n.field(r)),o===null?i.delete(r):i.set(r,o),s=s.add(r)}return new Ri(t.key,i,new Yt(s.toArray()),Xt.none())}}function KA(t,e,n){t instanceof Uo?function(i,s,r){const o=i.value.clone(),a=qm(i.fieldTransforms,s,r.transformResults);o.setAll(a),s.convertToFoundDocument(r.version,o).setHasCommittedMutations()}(t,e,n):t instanceof Ri?function(i,s,r){if(!Sa(i.precondition,s))return void s.convertToUnknownDocument(r.version);const o=qm(i.fieldTransforms,s,r.transformResults),a=s.data;a.setAll(yw(i)),a.setAll(o),s.convertToFoundDocument(r.version,a).setHasCommittedMutations()}(t,e,n):function(i,s,r){s.convertToNoDocument(r.version).setHasCommittedMutations()}(0,e,n)}function Ur(t,e,n,i){return t instanceof Uo?function(s,r,o,a){if(!Sa(s.precondition,r))return o;const l=s.value.clone(),c=Rm(s.fieldTransforms,a,r);return l.setAll(c),r.convertToFoundDocument(r.version,l).setHasLocalMutations(),null}(t,e,n,i):t instanceof Ri?function(s,r,o,a){if(!Sa(s.precondition,r))return o;const l=Rm(s.fieldTransforms,a,r),c=r.data;return c.setAll(yw(s)),c.setAll(l),r.convertToFoundDocument(r.version,c).setHasLocalMutations(),o===null?null:o.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(u=>u.field))}(t,e,n,i):function(s,r,o){return Sa(s.precondition,r)?(r.convertToNoDocument(r.version).setHasLocalMutations(),null):o}(t,e,n)}function GA(t,e){let n=null;for(const i of t.fieldTransforms){const s=e.data.field(i.field),r=fw(i.transform,s||null);r!=null&&(n===null&&(n=nn.empty()),n.set(i.field,r))}return n||null}function xm(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(n,i){return n===void 0&&i===void 0||!(!n||!i)&&Xs(n,i,(s,r)=>jA(s,r))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Uo extends ac{constructor(e,n,i,s=[]){super(),this.key=e,this.value=n,this.precondition=i,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Ri extends ac{constructor(e,n,i,s,r=[]){super(),this.key=e,this.data=n,this.fieldMask=i,this.precondition=s,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}}function yw(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const i=t.data.field(n);e.set(n,i)}}),e}function qm(t,e,n){const i=new Map;Me(t.length===n.length);for(let s=0;s<n.length;s++){const r=t[s],o=r.transform,a=e.data.field(r.field);i.set(r.field,zA(o,a,n[s]))}return i}function Rm(t,e,n){const i=new Map;for(const s of t){const r=s.transform,o=n.data.field(s.field);i.set(s.field,HA(r,o,e))}return i}class Nd extends ac{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class QA extends ac{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YA{constructor(e){this.count=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var We,Ee;function XA(t){switch(t){default:return he();case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0}}function _w(t){if(t===void 0)return Dn("GRPC error has no .code"),P.UNKNOWN;switch(t){case We.OK:return P.OK;case We.CANCELLED:return P.CANCELLED;case We.UNKNOWN:return P.UNKNOWN;case We.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case We.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case We.INTERNAL:return P.INTERNAL;case We.UNAVAILABLE:return P.UNAVAILABLE;case We.UNAUTHENTICATED:return P.UNAUTHENTICATED;case We.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case We.NOT_FOUND:return P.NOT_FOUND;case We.ALREADY_EXISTS:return P.ALREADY_EXISTS;case We.PERMISSION_DENIED:return P.PERMISSION_DENIED;case We.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case We.ABORTED:return P.ABORTED;case We.OUT_OF_RANGE:return P.OUT_OF_RANGE;case We.UNIMPLEMENTED:return P.UNIMPLEMENTED;case We.DATA_LOSS:return P.DATA_LOSS;default:return he()}}(Ee=We||(We={}))[Ee.OK=0]="OK",Ee[Ee.CANCELLED=1]="CANCELLED",Ee[Ee.UNKNOWN=2]="UNKNOWN",Ee[Ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ee[Ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ee[Ee.NOT_FOUND=5]="NOT_FOUND",Ee[Ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ee[Ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ee[Ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ee[Ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ee[Ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ee[Ee.ABORTED=10]="ABORTED",Ee[Ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ee[Ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ee[Ee.INTERNAL=13]="INTERNAL",Ee[Ee.UNAVAILABLE=14]="UNAVAILABLE",Ee[Ee.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),i=this.inner[n];if(i!==void 0){for(const[s,r]of i)if(this.equalsFn(s,e))return r}}has(e){return this.get(e)!==void 0}set(e,n){const i=this.mapKeyFn(e),s=this.inner[i];if(s===void 0)return this.inner[i]=[[e,n]],void this.innerSize++;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return void(s[r]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),i=this.inner[n];if(i===void 0)return!1;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return i.length===1?delete this.inner[n]:i.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ps(this.inner,(n,i)=>{for(const[s,r]of i)e(s,r)})}isEmpty(){return Z_(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JA=new Ze(se.comparator);function $n(){return JA}const ww=new Ze(se.comparator);function qr(...t){let e=ww;for(const n of t)e=e.insert(n.key,n);return e}function bw(t){let e=ww;return t.forEach((n,i)=>e=e.insert(n,i.overlayedDocument)),e}function Ji(){return Br()}function Ew(){return Br()}function Br(){return new mr(t=>t.toString(),(t,e)=>t.isEqual(e))}const ZA=new Ze(se.comparator),ex=new Je(se.comparator);function _e(...t){let e=ex;for(const n of t)e=e.add(n);return e}const tx=new Je(Re);function Tw(){return tx}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lc{constructor(e,n,i,s,r){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=i,this.documentUpdates=s,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,n){const i=new Map;return i.set(e,Bo.createSynthesizedTargetChangeForCurrentChange(e,n)),new lc(ge.min(),i,Tw(),$n(),_e())}}class Bo{constructor(e,n,i,s,r){this.resumeToken=e,this.current=n,this.addedDocuments=i,this.modifiedDocuments=s,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,n){return new Bo(ft.EMPTY_BYTE_STRING,n,_e(),_e(),_e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Aa{constructor(e,n,i,s){this.Tt=e,this.removedTargetIds=n,this.key=i,this.Et=s}}class Iw{constructor(e,n){this.targetId=e,this.At=n}}class Cw{constructor(e,n,i=ft.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=i,this.cause=s}}class Pm{constructor(){this.Rt=0,this.bt=Lm(),this.Pt=ft.EMPTY_BYTE_STRING,this.vt=!1,this.Vt=!0}get current(){return this.vt}get resumeToken(){return this.Pt}get St(){return this.Rt!==0}get Dt(){return this.Vt}Ct(e){e.approximateByteSize()>0&&(this.Vt=!0,this.Pt=e)}xt(){let e=_e(),n=_e(),i=_e();return this.bt.forEach((s,r)=>{switch(r){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:i=i.add(s);break;default:he()}}),new Bo(this.Pt,this.vt,e,n,i)}Nt(){this.Vt=!1,this.bt=Lm()}kt(e,n){this.Vt=!0,this.bt=this.bt.insert(e,n)}Ot(e){this.Vt=!0,this.bt=this.bt.remove(e)}Mt(){this.Rt+=1}Ft(){this.Rt-=1}$t(){this.Vt=!0,this.vt=!0}}class nx{constructor(e){this.Bt=e,this.Lt=new Map,this.Ut=$n(),this.qt=Om(),this.Kt=new Je(Re)}Gt(e){for(const n of e.Tt)e.Et&&e.Et.isFoundDocument()?this.Qt(n,e.Et):this.jt(n,e.key,e.Et);for(const n of e.removedTargetIds)this.jt(n,e.key,e.Et)}Wt(e){this.forEachTarget(e,n=>{const i=this.zt(n);switch(e.state){case 0:this.Ht(n)&&i.Ct(e.resumeToken);break;case 1:i.Ft(),i.St||i.Nt(),i.Ct(e.resumeToken);break;case 2:i.Ft(),i.St||this.removeTarget(n);break;case 3:this.Ht(n)&&(i.$t(),i.Ct(e.resumeToken));break;case 4:this.Ht(n)&&(this.Jt(n),i.Ct(e.resumeToken));break;default:he()}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Lt.forEach((i,s)=>{this.Ht(s)&&n(s)})}Yt(e){const n=e.targetId,i=e.At.count,s=this.Xt(n);if(s){const r=s.target;if(ih(r))if(i===0){const o=new se(r.path);this.jt(n,o,lt.newNoDocument(o,ge.min()))}else Me(i===1);else this.Zt(n)!==i&&(this.Jt(n),this.Kt=this.Kt.add(n))}}te(e){const n=new Map;this.Lt.forEach((r,o)=>{const a=this.Xt(o);if(a){if(r.current&&ih(a.target)){const l=new se(a.target.path);this.Ut.get(l)!==null||this.ee(o,l)||this.jt(o,l,lt.newNoDocument(l,e))}r.Dt&&(n.set(o,r.xt()),r.Nt())}});let i=_e();this.qt.forEach((r,o)=>{let a=!0;o.forEachWhile(l=>{const c=this.Xt(l);return!c||c.purpose===2||(a=!1,!1)}),a&&(i=i.add(r))}),this.Ut.forEach((r,o)=>o.setReadTime(e));const s=new lc(e,n,this.Kt,this.Ut,i);return this.Ut=$n(),this.qt=Om(),this.Kt=new Je(Re),s}Qt(e,n){if(!this.Ht(e))return;const i=this.ee(e,n.key)?2:0;this.zt(e).kt(n.key,i),this.Ut=this.Ut.insert(n.key,n),this.qt=this.qt.insert(n.key,this.ne(n.key).add(e))}jt(e,n,i){if(!this.Ht(e))return;const s=this.zt(e);this.ee(e,n)?s.kt(n,1):s.Ot(n),this.qt=this.qt.insert(n,this.ne(n).delete(e)),i&&(this.Ut=this.Ut.insert(n,i))}removeTarget(e){this.Lt.delete(e)}Zt(e){const n=this.zt(e).xt();return this.Bt.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Mt(e){this.zt(e).Mt()}zt(e){let n=this.Lt.get(e);return n||(n=new Pm,this.Lt.set(e,n)),n}ne(e){let n=this.qt.get(e);return n||(n=new Je(Re),this.qt=this.qt.insert(e,n)),n}Ht(e){const n=this.Xt(e)!==null;return n||te("WatchChangeAggregator","Detected inactive target",e),n}Xt(e){const n=this.Lt.get(e);return n&&n.St?null:this.Bt.se(e)}Jt(e){this.Lt.set(e,new Pm),this.Bt.getRemoteKeysForTarget(e).forEach(n=>{this.jt(e,n,null)})}ee(e,n){return this.Bt.getRemoteKeysForTarget(e).has(n)}}function Om(){return new Ze(se.comparator)}function Lm(){return new Ze(se.comparator)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ix={asc:"ASCENDING",desc:"DESCENDING"},sx={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"};class rx{constructor(e,n){this.databaseId=e,this.gt=n}}function al(t,e){return t.gt?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function kw(t,e){return t.gt?e.toBase64():e.toUint8Array()}function ox(t,e){return al(t,e.toTimestamp())}function qn(t){return Me(!!t),ge.fromTimestamp(function(e){const n=Ci(e);return new Xe(n.seconds,n.nanos)}(t))}function Dd(t,e){return function(n){return new Ve(["projects",n.projectId,"databases",n.database])}(t).child("documents").child(e).canonicalString()}function Sw(t){const e=Ve.fromString(t);return Me(qw(e)),e}function oh(t,e){return Dd(t.databaseId,e.path)}function au(t,e){const n=Sw(e);if(n.get(1)!==t.databaseId.projectId)throw new G(P.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new G(P.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new se(Aw(n))}function ah(t,e){return Dd(t.databaseId,e)}function ax(t){const e=Sw(t);return e.length===4?Ve.emptyPath():Aw(e)}function lh(t){return new Ve(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Aw(t){return Me(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function Nm(t,e,n){return{name:oh(t,e),fields:n.value.mapValue.fields}}function lx(t,e){let n;if("targetChange"in e){e.targetChange;const i=function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:he()}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],r=function(l,c){return l.gt?(Me(c===void 0||typeof c=="string"),ft.fromBase64String(c||"")):(Me(c===void 0||c instanceof Uint8Array),ft.fromUint8Array(c||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(l){const c=l.code===void 0?P.UNKNOWN:_w(l.code);return new G(c,l.message||"")}(o);n=new Cw(i,s,r,a||null)}else if("documentChange"in e){e.documentChange;const i=e.documentChange;i.document,i.document.name,i.document.updateTime;const s=au(t,i.document.name),r=qn(i.document.updateTime),o=new nn({mapValue:{fields:i.document.fields}}),a=lt.newFoundDocument(s,r,o),l=i.targetIds||[],c=i.removedTargetIds||[];n=new Aa(l,c,a.key,a)}else if("documentDelete"in e){e.documentDelete;const i=e.documentDelete;i.document;const s=au(t,i.document),r=i.readTime?qn(i.readTime):ge.min(),o=lt.newNoDocument(s,r),a=i.removedTargetIds||[];n=new Aa([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const i=e.documentRemove;i.document;const s=au(t,i.document),r=i.removedTargetIds||[];n=new Aa([],r,s,null)}else{if(!("filter"in e))return he();{e.filter;const i=e.filter;i.targetId;const s=i.count||0,r=new YA(s),o=i.targetId;n=new Iw(o,r)}}return n}function cx(t,e){let n;if(e instanceof Uo)n={update:Nm(t,e.key,e.value)};else if(e instanceof Nd)n={delete:oh(t,e.key)};else if(e instanceof Ri)n={update:Nm(t,e.key,e.data),updateMask:_x(e.fieldMask)};else{if(!(e instanceof QA))return he();n={verify:oh(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(i=>function(s,r){const o=r.transform;if(o instanceof go)return{fieldPath:r.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof er)return{fieldPath:r.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof tr)return{fieldPath:r.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof vo)return{fieldPath:r.field.canonicalString(),increment:o.yt};throw he()}(0,i))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:ox(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:he()}(t,e.precondition)),n}function ux(t,e){return t&&t.length>0?(Me(e!==void 0),t.map(n=>function(i,s){let r=i.updateTime?qn(i.updateTime):qn(s);return r.isEqual(ge.min())&&(r=qn(s)),new WA(r,i.transformResults||[])}(n,e))):[]}function hx(t,e){return{documents:[ah(t,e.path)]}}function dx(t,e){const n={structuredQuery:{}},i=e.path;e.collectionGroup!==null?(n.parent=ah(t,i),n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(n.parent=ah(t,i.popLast()),n.structuredQuery.from=[{collectionId:i.lastSegment()}]);const s=function(l){if(l.length===0)return;const c=l.map(u=>function(d){if(d.op==="=="){if(Tm(d.value))return{unaryFilter:{field:Es(d.field),op:"IS_NAN"}};if(Em(d.value))return{unaryFilter:{field:Es(d.field),op:"IS_NULL"}}}else if(d.op==="!="){if(Tm(d.value))return{unaryFilter:{field:Es(d.field),op:"IS_NOT_NAN"}};if(Em(d.value))return{unaryFilter:{field:Es(d.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Es(d.field),op:gx(d.op),value:d.value}}}(u));return c.length===1?c[0]:{compositeFilter:{op:"AND",filters:c}}}(e.filters);s&&(n.structuredQuery.where=s);const r=function(l){if(l.length!==0)return l.map(c=>function(u){return{field:Es(u.field),direction:mx(u.dir)}}(c))}(e.orderBy);r&&(n.structuredQuery.orderBy=r);const o=function(l,c){return l.gt||nc(c)?c:{value:c}}(t,e.limit);var a;return o!==null&&(n.structuredQuery.limit=o),e.startAt&&(n.structuredQuery.startAt={before:(a=e.startAt).inclusive,values:a.position}),e.endAt&&(n.structuredQuery.endAt=function(l){return{before:!l.inclusive,values:l.position}}(e.endAt)),n}function fx(t){let e=ax(t.parent);const n=t.structuredQuery,i=n.from?n.from.length:0;let s=null;if(i>0){Me(i===1);const u=n.from[0];u.allDescendants?s=u.collectionId:e=e.child(u.collectionId)}let r=[];n.where&&(r=xw(n.where));let o=[];n.orderBy&&(o=n.orderBy.map(u=>function(d){return new Fr(Ss(d.field),function(h){switch(h){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(d.direction))}(u)));let a=null;n.limit&&(a=function(u){let d;return d=typeof u=="object"?u.value:u,nc(d)?null:d}(n.limit));let l=null;n.startAt&&(l=function(u){const d=!!u.before,h=u.values||[];return new ol(h,d)}(n.startAt));let c=null;return n.endAt&&(c=function(u){const d=!u.before,h=u.values||[];return new ol(h,d)}(n.endAt)),FA(e,s,o,r,a,"F",l,c)}function px(t,e){const n=function(i,s){switch(s){case 0:return null;case 1:return"existence-filter-mismatch";case 2:return"limbo-document";default:return he()}}(0,e.purpose);return n==null?null:{"goog-listen-tags":n}}function xw(t){return t?t.unaryFilter!==void 0?[yx(t)]:t.fieldFilter!==void 0?[vx(t)]:t.compositeFilter!==void 0?t.compositeFilter.filters.map(e=>xw(e)).reduce((e,n)=>e.concat(n)):he():[]}function mx(t){return ix[t]}function gx(t){return sx[t]}function Es(t){return{fieldPath:t.canonicalString()}}function Ss(t){return Et.fromServerFormat(t.fieldPath)}function vx(t){return Rt.create(Ss(t.fieldFilter.field),function(e){switch(e){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return he()}}(t.fieldFilter.op),t.fieldFilter.value)}function yx(t){switch(t.unaryFilter.op){case"IS_NAN":const e=Ss(t.unaryFilter.field);return Rt.create(e,"==",{doubleValue:NaN});case"IS_NULL":const n=Ss(t.unaryFilter.field);return Rt.create(n,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Ss(t.unaryFilter.field);return Rt.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const s=Ss(t.unaryFilter.field);return Rt.create(s,"!=",{nullValue:"NULL_VALUE"});default:return he()}}function _x(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function qw(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wx{constructor(e,n,i,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=i,this.mutations=s}applyToRemoteDocument(e,n){const i=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const r=this.mutations[s];r.key.isEqual(e.key)&&KA(r,e,i[s])}}applyToLocalView(e,n){for(const i of this.baseMutations)i.key.isEqual(e.key)&&(n=Ur(i,e,n,this.localWriteTime));for(const i of this.mutations)i.key.isEqual(e.key)&&(n=Ur(i,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const i=Ew();return this.mutations.forEach(s=>{const r=e.get(s.key),o=r.overlayedDocument;let a=this.applyToLocalView(o,r.mutatedFields);a=n.has(s.key)?null:a;const l=vw(o,a);l!==null&&i.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ge.min())}),i}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),_e())}isEqual(e){return this.batchId===e.batchId&&Xs(this.mutations,e.mutations,(n,i)=>xm(n,i))&&Xs(this.baseMutations,e.baseMutations,(n,i)=>xm(n,i))}}class Md{constructor(e,n,i,s){this.batch=e,this.commitVersion=n,this.mutationResults=i,this.docVersions=s}static from(e,n,i){Me(e.mutations.length===i.length);let s=ZA;const r=e.mutations;for(let o=0;o<r.length;o++)s=s.insert(r[o].key,i[o].version);return new Md(e,n,i,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bx{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(e,n,i,s,r=ge.min(),o=ge.min(),a=ft.EMPTY_BYTE_STRING){this.target=e,this.targetId=n,this.purpose=i,this.sequenceNumber=s,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a}withSequenceNumber(e){return new is(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken)}withResumeToken(e,n){return new is(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e)}withLastLimboFreeSnapshotVersion(e){return new is(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ex{constructor(e){this.re=e}}function Tx(t){const e=fx({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?sh(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ix{constructor(){this.Ye=new Cx}addToCollectionParentIndex(e,n){return this.Ye.add(n),V.resolve()}getCollectionParents(e,n){return V.resolve(this.Ye.getEntries(n))}addFieldIndex(e,n){return V.resolve()}deleteFieldIndex(e,n){return V.resolve()}getDocumentsMatchingTarget(e,n){return V.resolve(null)}getIndexType(e,n){return V.resolve(0)}getFieldIndexes(e,n){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,n){return V.resolve(Ii.min())}getMinOffsetFromCollectionGroup(e,n){return V.resolve(Ii.min())}updateCollectionGroup(e,n,i){return V.resolve()}updateIndexEntries(e,n){return V.resolve()}}class Cx{constructor(){this.index={}}add(e){const n=e.lastSegment(),i=e.popLast(),s=this.index[n]||new Je(Ve.comparator),r=!s.has(i);return this.index[n]=s.add(i),r}has(e){const n=e.lastSegment(),i=e.popLast(),s=this.index[n];return s&&s.has(i)}getEntries(e){return(this.index[e]||new Je(Ve.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr{constructor(e){this.bn=e}next(){return this.bn+=2,this.bn}static Pn(){return new nr(0)}static vn(){return new nr(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kx{constructor(){this.changes=new mr(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,lt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const i=this.changes.get(n);return i!==void 0?V.resolve(i):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sx{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ax{constructor(e,n,i,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=i,this.indexManager=s}getDocument(e,n){let i=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(i=s,this.getBaseDocument(e,n,i))).next(s=>(i!==null&&Ur(i.mutation,s,Yt.empty(),Xe.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(i=>this.getLocalViewOfDocuments(e,i,_e()).next(()=>i))}getLocalViewOfDocuments(e,n,i=_e()){const s=Ji();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,i).next(r=>{let o=qr();return r.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const i=Ji();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,_e()))}populateOverlays(e,n,i){const s=[];return i.forEach(r=>{n.has(r)||s.push(r)}),this.documentOverlayCache.getOverlays(e,s).next(r=>{r.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,i,s){let r=$n();const o=Br(),a=Br();return n.forEach((l,c)=>{const u=i.get(c.key);s.has(c.key)&&(u===void 0||u.mutation instanceof Ri)?r=r.insert(c.key,c):u!==void 0&&(o.set(c.key,u.mutation.getFieldMask()),Ur(u.mutation,c,u.mutation.getFieldMask(),Xe.now()))}),this.recalculateAndSaveOverlays(e,r).next(l=>(l.forEach((c,u)=>o.set(c,u)),n.forEach((c,u)=>{var d;return a.set(c,new Sx(u,(d=o.get(c))!==null&&d!==void 0?d:null))}),a))}recalculateAndSaveOverlays(e,n){const i=Br();let s=new Ze((o,a)=>o-a),r=_e();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const c=n.get(l);if(c===null)return;let u=i.get(l)||Yt.empty();u=a.applyToLocalView(c,u),i.set(l,u);const d=(s.get(a.batchId)||_e()).add(l);s=s.insert(a.batchId,d)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),c=l.key,u=l.value,d=Ew();u.forEach(h=>{if(!r.has(h)){const f=vw(n.get(h),i.get(h));f!==null&&d.set(h,f),r=r.add(h)}}),o.push(this.documentOverlayCache.saveOverlays(e,c,d))}return V.waitFor(o)}).next(()=>i)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(i=>this.recalculateAndSaveOverlays(e,i))}getDocumentsMatchingQuery(e,n,i){return function(s){return se.isDocumentKey(s.path)&&s.collectionGroup===null&&s.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):aw(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,i):this.getDocumentsMatchingCollectionQuery(e,n,i)}getNextDocuments(e,n,i,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,i,s).next(r=>{const o=s-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,i.largestBatchId,s-r.size):V.resolve(Ji());let a=-1,l=r;return o.next(c=>V.forEach(c,(u,d)=>(a<d.largestBatchId&&(a=d.largestBatchId),r.get(u)?V.resolve():this.getBaseDocument(e,u,d).next(h=>{l=l.insert(u,h)}))).next(()=>this.populateOverlays(e,c,r)).next(()=>this.computeViews(e,l,c,_e())).next(u=>({batchId:a,changes:bw(u)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new se(n)).next(i=>{let s=qr();return i.isFoundDocument()&&(s=s.insert(i.key,i)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,i){const s=n.collectionGroup;let r=qr();return this.indexManager.getCollectionParents(e,s).next(o=>V.forEach(o,a=>{const l=function(c,u){return new Fo(u,null,c.explicitOrderBy.slice(),c.filters.slice(),c.limit,c.limitType,c.startAt,c.endAt)}(n,a.child(s));return this.getDocumentsMatchingCollectionQuery(e,l,i).next(c=>{c.forEach((u,d)=>{r=r.insert(u,d)})})}).next(()=>r))}getDocumentsMatchingCollectionQuery(e,n,i){let s;return this.remoteDocumentCache.getAllFromCollection(e,n.path,i).next(r=>(s=r,this.documentOverlayCache.getOverlaysForCollection(e,n.path,i.largestBatchId))).next(r=>{r.forEach((a,l)=>{const c=l.getKey();s.get(c)===null&&(s=s.insert(c,lt.newInvalidDocument(c)))});let o=qr();return s.forEach((a,l)=>{const c=r.get(a);c!==void 0&&Ur(c.mutation,l,Yt.empty(),Xe.now()),Ld(n,l)&&(o=o.insert(a,l))}),o})}getBaseDocument(e,n,i){return i===null||i.mutation.type===1?this.remoteDocumentCache.getEntry(e,n):V.resolve(lt.newInvalidDocument(n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xx{constructor(e){this.It=e,this.Zn=new Map,this.ts=new Map}getBundleMetadata(e,n){return V.resolve(this.Zn.get(n))}saveBundleMetadata(e,n){var i;return this.Zn.set(n.id,{id:(i=n).id,version:i.version,createTime:qn(i.createTime)}),V.resolve()}getNamedQuery(e,n){return V.resolve(this.ts.get(n))}saveNamedQuery(e,n){return this.ts.set(n.name,function(i){return{name:i.name,query:Tx(i.bundledQuery),readTime:qn(i.readTime)}}(n)),V.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qx{constructor(){this.overlays=new Ze(se.comparator),this.es=new Map}getOverlay(e,n){return V.resolve(this.overlays.get(n))}getOverlays(e,n){const i=Ji();return V.forEach(n,s=>this.getOverlay(e,s).next(r=>{r!==null&&i.set(s,r)})).next(()=>i)}saveOverlays(e,n,i){return i.forEach((s,r)=>{this.ue(e,n,r)}),V.resolve()}removeOverlaysForBatchId(e,n,i){const s=this.es.get(i);return s!==void 0&&(s.forEach(r=>this.overlays=this.overlays.remove(r)),this.es.delete(i)),V.resolve()}getOverlaysForCollection(e,n,i){const s=Ji(),r=n.length+1,o=new se(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,c=l.getKey();if(!n.isPrefixOf(c.path))break;c.path.length===r&&l.largestBatchId>i&&s.set(l.getKey(),l)}return V.resolve(s)}getOverlaysForCollectionGroup(e,n,i,s){let r=new Ze((c,u)=>c-u);const o=this.overlays.getIterator();for(;o.hasNext();){const c=o.getNext().value;if(c.getKey().getCollectionGroup()===n&&c.largestBatchId>i){let u=r.get(c.largestBatchId);u===null&&(u=Ji(),r=r.insert(c.largestBatchId,u)),u.set(c.getKey(),c)}}const a=Ji(),l=r.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((c,u)=>a.set(c,u)),!(a.size()>=s)););return V.resolve(a)}ue(e,n,i){const s=this.overlays.get(i.key);if(s!==null){const o=this.es.get(s.largestBatchId).delete(i.key);this.es.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(i.key,new bx(n,i));let r=this.es.get(n);r===void 0&&(r=_e(),this.es.set(n,r)),this.es.set(n,r.add(i.key))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $d{constructor(){this.ns=new Je(nt.ss),this.rs=new Je(nt.os)}isEmpty(){return this.ns.isEmpty()}addReference(e,n){const i=new nt(e,n);this.ns=this.ns.add(i),this.rs=this.rs.add(i)}us(e,n){e.forEach(i=>this.addReference(i,n))}removeReference(e,n){this.cs(new nt(e,n))}hs(e,n){e.forEach(i=>this.removeReference(i,n))}ls(e){const n=new se(new Ve([])),i=new nt(n,e),s=new nt(n,e+1),r=[];return this.rs.forEachInRange([i,s],o=>{this.cs(o),r.push(o.key)}),r}fs(){this.ns.forEach(e=>this.cs(e))}cs(e){this.ns=this.ns.delete(e),this.rs=this.rs.delete(e)}ds(e){const n=new se(new Ve([])),i=new nt(n,e),s=new nt(n,e+1);let r=_e();return this.rs.forEachInRange([i,s],o=>{r=r.add(o.key)}),r}containsKey(e){const n=new nt(e,0),i=this.ns.firstAfterOrEqual(n);return i!==null&&e.isEqual(i.key)}}class nt{constructor(e,n){this.key=e,this._s=n}static ss(e,n){return se.comparator(e.key,n.key)||Re(e._s,n._s)}static os(e,n){return Re(e._s,n._s)||se.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rx{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.ws=1,this.gs=new Je(nt.ss)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,i,s){const r=this.ws;this.ws++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new wx(r,n,i,s);this.mutationQueue.push(o);for(const a of s)this.gs=this.gs.add(new nt(a.key,r)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return V.resolve(o)}lookupMutationBatch(e,n){return V.resolve(this.ys(n))}getNextMutationBatchAfterBatchId(e,n){const i=n+1,s=this.ps(i),r=s<0?0:s;return V.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?-1:this.ws-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const i=new nt(n,0),s=new nt(n,Number.POSITIVE_INFINITY),r=[];return this.gs.forEachInRange([i,s],o=>{const a=this.ys(o._s);r.push(a)}),V.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,n){let i=new Je(Re);return n.forEach(s=>{const r=new nt(s,0),o=new nt(s,Number.POSITIVE_INFINITY);this.gs.forEachInRange([r,o],a=>{i=i.add(a._s)})}),V.resolve(this.Is(i))}getAllMutationBatchesAffectingQuery(e,n){const i=n.path,s=i.length+1;let r=i;se.isDocumentKey(r)||(r=r.child(""));const o=new nt(new se(r),0);let a=new Je(Re);return this.gs.forEachWhile(l=>{const c=l.key.path;return!!i.isPrefixOf(c)&&(c.length===s&&(a=a.add(l._s)),!0)},o),V.resolve(this.Is(a))}Is(e){const n=[];return e.forEach(i=>{const s=this.ys(i);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){Me(this.Ts(n.batchId,"removed")===0),this.mutationQueue.shift();let i=this.gs;return V.forEach(n.mutations,s=>{const r=new nt(s.key,n.batchId);return i=i.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.gs=i})}An(e){}containsKey(e,n){const i=new nt(n,0),s=this.gs.firstAfterOrEqual(i);return V.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}Ts(e,n){return this.ps(e)}ps(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}ys(e){const n=this.ps(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Px{constructor(e){this.Es=e,this.docs=new Ze(se.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const i=n.key,s=this.docs.get(i),r=s?s.size:0,o=this.Es(n);return this.docs=this.docs.insert(i,{document:n.mutableCopy(),size:o}),this.size+=o-r,this.indexManager.addToCollectionParentIndex(e,i.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const i=this.docs.get(n);return V.resolve(i?i.document.mutableCopy():lt.newInvalidDocument(n))}getEntries(e,n){let i=$n();return n.forEach(s=>{const r=this.docs.get(s);i=i.insert(s,r?r.document.mutableCopy():lt.newInvalidDocument(s))}),V.resolve(i)}getAllFromCollection(e,n,i){let s=$n();const r=new se(n.child("")),o=this.docs.getIteratorFrom(r);for(;o.hasNext();){const{key:a,value:{document:l}}=o.getNext();if(!n.isPrefixOf(a.path))break;a.path.length>n.length+1||TA(EA(l),i)<=0||(s=s.insert(l.key,l.mutableCopy()))}return V.resolve(s)}getAllFromCollectionGroup(e,n,i,s){he()}As(e,n){return V.forEach(this.docs,i=>n(i))}newChangeBuffer(e){return new Ox(this)}getSize(e){return V.resolve(this.size)}}class Ox extends kx{constructor(e){super(),this.Yn=e}applyChanges(e){const n=[];return this.changes.forEach((i,s)=>{s.isValidDocument()?n.push(this.Yn.addEntry(e,s)):this.Yn.removeEntry(i)}),V.waitFor(n)}getFromCache(e,n){return this.Yn.getEntry(e,n)}getAllFromCache(e,n){return this.Yn.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lx{constructor(e){this.persistence=e,this.Rs=new mr(n=>Pd(n),Od),this.lastRemoteSnapshotVersion=ge.min(),this.highestTargetId=0,this.bs=0,this.Ps=new $d,this.targetCount=0,this.vs=nr.Pn()}forEachTarget(e,n){return this.Rs.forEach((i,s)=>n(s)),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.bs)}allocateTargetId(e){return this.highestTargetId=this.vs.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,n,i){return i&&(this.lastRemoteSnapshotVersion=i),n>this.bs&&(this.bs=n),V.resolve()}Dn(e){this.Rs.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.vs=new nr(n),this.highestTargetId=n),e.sequenceNumber>this.bs&&(this.bs=e.sequenceNumber)}addTargetData(e,n){return this.Dn(n),this.targetCount+=1,V.resolve()}updateTargetData(e,n){return this.Dn(n),V.resolve()}removeTargetData(e,n){return this.Rs.delete(n.target),this.Ps.ls(n.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,n,i){let s=0;const r=[];return this.Rs.forEach((o,a)=>{a.sequenceNumber<=n&&i.get(a.targetId)===null&&(this.Rs.delete(o),r.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),V.waitFor(r).next(()=>s)}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,n){const i=this.Rs.get(n)||null;return V.resolve(i)}addMatchingKeys(e,n,i){return this.Ps.us(n,i),V.resolve()}removeMatchingKeys(e,n,i){this.Ps.hs(n,i);const s=this.persistence.referenceDelegate,r=[];return s&&n.forEach(o=>{r.push(s.markPotentiallyOrphaned(e,o))}),V.waitFor(r)}removeMatchingKeysForTargetId(e,n){return this.Ps.ls(n),V.resolve()}getMatchingKeysForTargetId(e,n){const i=this.Ps.ds(n);return V.resolve(i)}containsKey(e,n){return V.resolve(this.Ps.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nx{constructor(e,n){this.Vs={},this.overlays={},this.Ss=new qd(0),this.Ds=!1,this.Ds=!0,this.referenceDelegate=e(this),this.Cs=new Lx(this),this.indexManager=new Ix,this.remoteDocumentCache=function(i){return new Px(i)}(i=>this.referenceDelegate.xs(i)),this.It=new Ex(n),this.Ns=new xx(this.It)}start(){return Promise.resolve()}shutdown(){return this.Ds=!1,Promise.resolve()}get started(){return this.Ds}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new qx,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let i=this.Vs[e.toKey()];return i||(i=new Rx(n,this.referenceDelegate),this.Vs[e.toKey()]=i),i}getTargetCache(){return this.Cs}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ns}runTransaction(e,n,i){te("MemoryPersistence","Starting transaction:",e);const s=new Dx(this.Ss.next());return this.referenceDelegate.ks(),i(s).next(r=>this.referenceDelegate.Os(s).next(()=>r)).toPromise().then(r=>(s.raiseOnCommittedEvent(),r))}Ms(e,n){return V.or(Object.values(this.Vs).map(i=>()=>i.containsKey(e,n)))}}class Dx extends CA{constructor(e){super(),this.currentSequenceNumber=e}}class Vd{constructor(e){this.persistence=e,this.Fs=new $d,this.$s=null}static Bs(e){return new Vd(e)}get Ls(){if(this.$s)return this.$s;throw he()}addReference(e,n,i){return this.Fs.addReference(i,n),this.Ls.delete(i.toString()),V.resolve()}removeReference(e,n,i){return this.Fs.removeReference(i,n),this.Ls.add(i.toString()),V.resolve()}markPotentiallyOrphaned(e,n){return this.Ls.add(n.toString()),V.resolve()}removeTarget(e,n){this.Fs.ls(n.targetId).forEach(s=>this.Ls.add(s.toString()));const i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(r=>this.Ls.add(r.toString()))}).next(()=>i.removeTargetData(e,n))}ks(){this.$s=new Set}Os(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.Ls,i=>{const s=se.fromPath(i);return this.Us(e,s).next(r=>{r||n.removeEntry(s,ge.min())})}).next(()=>(this.$s=null,n.apply(e)))}updateLimboDocument(e,n){return this.Us(e,n).next(i=>{i?this.Ls.delete(n.toString()):this.Ls.add(n.toString())})}xs(e){return 0}Us(e,n){return V.or([()=>V.resolve(this.Fs.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ms(e,n)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fd{constructor(e,n,i,s){this.targetId=e,this.fromCache=n,this.Si=i,this.Di=s}static Ci(e,n){let i=_e(),s=_e();for(const r of n.docChanges)switch(r.type){case 0:i=i.add(r.doc.key);break;case 1:s=s.add(r.doc.key)}return new Fd(e,n.fromCache,i,s)}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mx{constructor(){this.xi=!1}initialize(e,n){this.Ni=e,this.indexManager=n,this.xi=!0}getDocumentsMatchingQuery(e,n,i,s){return this.ki(e,n).next(r=>r||this.Oi(e,n,s,i)).next(r=>r||this.Mi(e,n))}ki(e,n){if(Sm(n))return V.resolve(null);let i=Mn(n);return this.indexManager.getIndexType(e,i).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=sh(n,null,"F"),i=Mn(n)),this.indexManager.getDocumentsMatchingTarget(e,i).next(r=>{const o=_e(...r);return this.Ni.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,i).next(l=>{const c=this.Fi(n,a);return this.$i(n,c,o,l.readTime)?this.ki(e,sh(n,null,"F")):this.Bi(e,c,n,l)}))})))}Oi(e,n,i,s){return Sm(n)||s.isEqual(ge.min())?this.Mi(e,n):this.Ni.getDocuments(e,i).next(r=>{const o=this.Fi(n,r);return this.$i(n,o,i,s)?this.Mi(e,n):(vm()<=xe.DEBUG&&te("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),rh(n)),this.Bi(e,o,n,bA(s,-1)))})}Fi(e,n){let i=new Je(cw(e));return n.forEach((s,r)=>{Ld(e,r)&&(i=i.add(r))}),i}$i(e,n,i,s){if(e.limit===null)return!1;if(i.size!==n.size)return!0;const r=e.limitType==="F"?n.last():n.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(s)>0)}Mi(e,n){return vm()<=xe.DEBUG&&te("QueryEngine","Using full collection scan to execute query:",rh(n)),this.Ni.getDocumentsMatchingQuery(e,n,Ii.min())}Bi(e,n,i,s){return this.Ni.getDocumentsMatchingQuery(e,i,s).next(r=>(n.forEach(o=>{r=r.insert(o.key,o)}),r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $x{constructor(e,n,i,s){this.persistence=e,this.Li=n,this.It=s,this.Ui=new Ze(Re),this.qi=new mr(r=>Pd(r),Od),this.Ki=new Map,this.Gi=e.getRemoteDocumentCache(),this.Cs=e.getTargetCache(),this.Ns=e.getBundleCache(),this.Qi(i)}Qi(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ax(this.Gi,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Gi.setIndexManager(this.indexManager),this.Li.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ui))}}function Vx(t,e,n,i){return new $x(t,e,n,i)}async function Rw(t,e){const n=fe(t);return await n.persistence.runTransaction("Handle user change","readonly",i=>{let s;return n.mutationQueue.getAllMutationBatches(i).next(r=>(s=r,n.Qi(e),n.mutationQueue.getAllMutationBatches(i))).next(r=>{const o=[],a=[];let l=_e();for(const c of s){o.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}for(const c of r){a.push(c.batchId);for(const u of c.mutations)l=l.add(u.key)}return n.localDocuments.getDocuments(i,l).next(c=>({ji:c,removedBatchIds:o,addedBatchIds:a}))})})}function Fx(t,e){const n=fe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",i=>{const s=e.batch.keys(),r=n.Gi.newChangeBuffer({trackRemovals:!0});return function(o,a,l,c){const u=l.batch,d=u.keys();let h=V.resolve();return d.forEach(f=>{h=h.next(()=>c.getEntry(a,f)).next(m=>{const y=l.docVersions.get(f);Me(y!==null),m.version.compareTo(y)<0&&(u.applyToRemoteDocument(m,l),m.isValidDocument()&&(m.setReadTime(l.commitVersion),c.addEntry(m)))})}),h.next(()=>o.mutationQueue.removeMutationBatch(a,u))}(n,i,e,r).next(()=>r.apply(i)).next(()=>n.mutationQueue.performConsistencyCheck(i)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(i,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,function(o){let a=_e();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(a=a.add(o.batch.mutations[l].key));return a}(e))).next(()=>n.localDocuments.getDocuments(i,s))})}function Pw(t){const e=fe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Cs.getLastRemoteSnapshotVersion(n))}function Ux(t,e){const n=fe(t),i=e.snapshotVersion;let s=n.Ui;return n.persistence.runTransaction("Apply remote event","readwrite-primary",r=>{const o=n.Gi.newChangeBuffer({trackRemovals:!0});s=n.Ui;const a=[];e.targetChanges.forEach((u,d)=>{const h=s.get(d);if(!h)return;a.push(n.Cs.removeMatchingKeys(r,u.removedDocuments,d).next(()=>n.Cs.addMatchingKeys(r,u.addedDocuments,d)));let f=h.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.has(d)?f=f.withResumeToken(ft.EMPTY_BYTE_STRING,ge.min()).withLastLimboFreeSnapshotVersion(ge.min()):u.resumeToken.approximateByteSize()>0&&(f=f.withResumeToken(u.resumeToken,i)),s=s.insert(d,f),function(m,y,w){return m.resumeToken.approximateByteSize()===0||y.snapshotVersion.toMicroseconds()-m.snapshotVersion.toMicroseconds()>=3e8?!0:w.addedDocuments.size+w.modifiedDocuments.size+w.removedDocuments.size>0}(h,f,u)&&a.push(n.Cs.updateTargetData(r,f))});let l=$n(),c=_e();if(e.documentUpdates.forEach(u=>{e.resolvedLimboDocuments.has(u)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(r,u))}),a.push(Bx(r,o,e.documentUpdates).next(u=>{l=u.Wi,c=u.zi})),!i.isEqual(ge.min())){const u=n.Cs.getLastRemoteSnapshotVersion(r).next(d=>n.Cs.setTargetsMetadata(r,r.currentSequenceNumber,i));a.push(u)}return V.waitFor(a).next(()=>o.apply(r)).next(()=>n.localDocuments.getLocalViewOfDocuments(r,l,c)).next(()=>l)}).then(r=>(n.Ui=s,r))}function Bx(t,e,n){let i=_e(),s=_e();return n.forEach(r=>i=i.add(r)),e.getEntries(t,i).next(r=>{let o=$n();return n.forEach((a,l)=>{const c=r.get(a);l.isFoundDocument()!==c.isFoundDocument()&&(s=s.add(a)),l.isNoDocument()&&l.version.isEqual(ge.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!c.isValidDocument()||l.version.compareTo(c.version)>0||l.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):te("LocalStore","Ignoring outdated watch update for ",a,". Current version:",c.version," Watch version:",l.version)}),{Wi:o,zi:s}})}function Hx(t,e){const n=fe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",i=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(i,e)))}function zx(t,e){const n=fe(t);return n.persistence.runTransaction("Allocate target","readwrite",i=>{let s;return n.Cs.getTargetData(i,e).next(r=>r?(s=r,V.resolve(s)):n.Cs.allocateTargetId(i).next(o=>(s=new is(e,o,0,i.currentSequenceNumber),n.Cs.addTargetData(i,s).next(()=>s))))}).then(i=>{const s=n.Ui.get(i.targetId);return(s===null||i.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ui=n.Ui.insert(i.targetId,i),n.qi.set(e,i.targetId)),i})}async function ch(t,e,n){const i=fe(t),s=i.Ui.get(e),r=n?"readwrite":"readwrite-primary";try{n||await i.persistence.runTransaction("Release target",r,o=>i.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Vo(o))throw o;te("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}i.Ui=i.Ui.remove(e),i.qi.delete(s.target)}function Dm(t,e,n){const i=fe(t);let s=ge.min(),r=_e();return i.persistence.runTransaction("Execute query","readonly",o=>function(a,l,c){const u=fe(a),d=u.qi.get(c);return d!==void 0?V.resolve(u.Ui.get(d)):u.Cs.getTargetData(l,c)}(i,o,Mn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,i.Cs.getMatchingKeysForTargetId(o,a.targetId).next(l=>{r=l})}).next(()=>i.Li.getDocumentsMatchingQuery(o,e,n?s:ge.min(),n?r:_e())).next(a=>(jx(i,UA(e),a),{documents:a,Hi:r})))}function jx(t,e,n){let i=t.Ki.get(e)||ge.min();n.forEach((s,r)=>{r.readTime.compareTo(i)>0&&(i=r.readTime)}),t.Ki.set(e,i)}class Mm{constructor(){this.activeTargetIds=Tw()}er(e){this.activeTargetIds=this.activeTargetIds.add(e)}nr(e){this.activeTargetIds=this.activeTargetIds.delete(e)}tr(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Wx{constructor(){this.Lr=new Mm,this.Ur={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,i){}addLocalQueryTarget(e){return this.Lr.er(e),this.Ur[e]||"not-current"}updateQueryState(e,n,i){this.Ur[e]=n}removeLocalQueryTarget(e){this.Lr.nr(e)}isLocalQueryTarget(e){return this.Lr.activeTargetIds.has(e)}clearQueryState(e){delete this.Ur[e]}getAllActiveQueryTargets(){return this.Lr.activeTargetIds}isActiveQueryTarget(e){return this.Lr.activeTargetIds.has(e)}start(){return this.Lr=new Mm,Promise.resolve()}handleUserChange(e,n,i){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kx{qr(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $m{constructor(){this.Kr=()=>this.Gr(),this.Qr=()=>this.jr(),this.Wr=[],this.zr()}qr(e){this.Wr.push(e)}shutdown(){window.removeEventListener("online",this.Kr),window.removeEventListener("offline",this.Qr)}zr(){window.addEventListener("online",this.Kr),window.addEventListener("offline",this.Qr)}Gr(){te("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.Wr)e(0)}jr(){te("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.Wr)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gx={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qx{constructor(e){this.Hr=e.Hr,this.Jr=e.Jr}Yr(e){this.Xr=e}Zr(e){this.eo=e}onMessage(e){this.no=e}close(){this.Jr()}send(e){this.Hr(e)}so(){this.Xr()}io(e){this.eo(e)}ro(e){this.no(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yx extends class{constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http";this.oo=n+"://"+e.host,this.uo="projects/"+this.databaseId.projectId+"/databases/"+this.databaseId.database+"/documents"}get co(){return!1}ao(e,n,i,s,r){const o=this.ho(e,n);te("RestConnection","Sending: ",o,i);const a={};return this.lo(a,s,r),this.fo(e,o,a,i).then(l=>(te("RestConnection","Received: ",l),l),l=>{throw Ju("RestConnection",`${e} failed with error: `,l,"url: ",o,"request:",i),l})}_o(e,n,i,s,r,o){return this.ao(e,n,i,s,r)}lo(e,n,i){e["X-Goog-Api-Client"]="gl-js/ fire/"+pr,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,r)=>e[r]=s),i&&i.headers.forEach((s,r)=>e[r]=s)}ho(e,n){const i=Gx[e];return`${this.oo}/v1/${n}:${i}`}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams}fo(e,n,i,s){return new Promise((r,o)=>{const a=new hA;a.listenOnce(lA.COMPLETE,()=>{try{switch(a.getLastErrorCode()){case ou.NO_ERROR:const c=a.getResponseJson();te("Connection","XHR received:",JSON.stringify(c)),r(c);break;case ou.TIMEOUT:te("Connection",'RPC "'+e+'" timed out'),o(new G(P.DEADLINE_EXCEEDED,"Request time out"));break;case ou.HTTP_ERROR:const u=a.getStatus();if(te("Connection",'RPC "'+e+'" failed with status:',u,"response text:",a.getResponseText()),u>0){const d=a.getResponseJson().error;if(d&&d.status&&d.message){const h=function(f){const m=f.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(m)>=0?m:P.UNKNOWN}(d.status);o(new G(h,d.message))}else o(new G(P.UNKNOWN,"Server responded with status "+a.getStatus()))}else o(new G(P.UNAVAILABLE,"Connection failed."));break;default:he()}}finally{te("Connection",'RPC "'+e+'" completed.')}});const l=JSON.stringify(s);a.send(n,"POST",l,i,15)})}wo(e,n,i){const s=[this.oo,"/","google.firestore.v1.Firestore","/",e,"/channel"],r=oA(),o=aA(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling};this.useFetchStreams&&(a.xmlHttpFactory=new uA({})),this.lo(a.initMessageHeaders,n,i),a.encodeInitMessageHeaders=!0;const l=s.join("");te("Connection","Creating WebChannel: "+l,a);const c=r.createWebChannel(l,a);let u=!1,d=!1;const h=new Qx({Hr:m=>{d?te("Connection","Not sending because WebChannel is closed:",m):(u||(te("Connection","Opening WebChannel transport."),c.open(),u=!0),te("Connection","WebChannel sending:",m),c.send(m))},Jr:()=>c.close()}),f=(m,y,w)=>{m.listen(y,b=>{try{w(b)}catch(v){setTimeout(()=>{throw v},0)}})};return f(c,la.EventType.OPEN,()=>{d||te("Connection","WebChannel transport opened.")}),f(c,la.EventType.CLOSE,()=>{d||(d=!0,te("Connection","WebChannel transport closed"),h.io())}),f(c,la.EventType.ERROR,m=>{d||(d=!0,Ju("Connection","WebChannel transport errored:",m),h.io(new G(P.UNAVAILABLE,"The operation could not be completed")))}),f(c,la.EventType.MESSAGE,m=>{var y;if(!d){const w=m.data[0];Me(!!w);const b=w,v=b.error||((y=b[0])===null||y===void 0?void 0:y.error);if(v){te("Connection","WebChannel received error:",v);const E=v.status;let _=function(q){const D=We[q];if(D!==void 0)return _w(D)}(E),x=v.message;_===void 0&&(_=P.INTERNAL,x="Unknown error status: "+E+" with message "+v.message),d=!0,h.io(new G(_,x)),c.close()}else te("Connection","WebChannel received:",w),h.ro(w)}}),f(o,cA.STAT_EVENT,m=>{m.stat===mm.PROXY?te("Connection","Detected buffering proxy"):m.stat===mm.NOPROXY&&te("Connection","Detected no buffering proxy")}),setTimeout(()=>{h.so()},0),h}}function lu(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cc(t){return new rx(t,!0)}class Ow{constructor(e,n,i=1e3,s=1.5,r=6e4){this.Hs=e,this.timerId=n,this.mo=i,this.yo=s,this.po=r,this.Io=0,this.To=null,this.Eo=Date.now(),this.reset()}reset(){this.Io=0}Ao(){this.Io=this.po}Ro(e){this.cancel();const n=Math.floor(this.Io+this.bo()),i=Math.max(0,Date.now()-this.Eo),s=Math.max(0,n-i);s>0&&te("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Io} ms, delay with jitter: ${n} ms, last attempt: ${i} ms ago)`),this.To=this.Hs.enqueueAfterDelay(this.timerId,s,()=>(this.Eo=Date.now(),e())),this.Io*=this.yo,this.Io<this.mo&&(this.Io=this.mo),this.Io>this.po&&(this.Io=this.po)}Po(){this.To!==null&&(this.To.skipDelay(),this.To=null)}cancel(){this.To!==null&&(this.To.cancel(),this.To=null)}bo(){return(Math.random()-.5)*this.Io}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lw{constructor(e,n,i,s,r,o,a,l){this.Hs=e,this.vo=i,this.Vo=s,this.So=r,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.Do=0,this.Co=null,this.xo=null,this.stream=null,this.No=new Ow(e,n)}ko(){return this.state===1||this.state===5||this.Oo()}Oo(){return this.state===2||this.state===3}start(){this.state!==4?this.auth():this.Mo()}async stop(){this.ko()&&await this.close(0)}Fo(){this.state=0,this.No.reset()}$o(){this.Oo()&&this.Co===null&&(this.Co=this.Hs.enqueueAfterDelay(this.vo,6e4,()=>this.Bo()))}Lo(e){this.Uo(),this.stream.send(e)}async Bo(){if(this.Oo())return this.close(0)}Uo(){this.Co&&(this.Co.cancel(),this.Co=null)}qo(){this.xo&&(this.xo.cancel(),this.xo=null)}async close(e,n){this.Uo(),this.qo(),this.No.cancel(),this.Do++,e!==4?this.No.reset():n&&n.code===P.RESOURCE_EXHAUSTED?(Dn(n.toString()),Dn("Using maximum backoff delay to prevent overloading the backend."),this.No.Ao()):n&&n.code===P.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ko(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Zr(n)}Ko(){}auth(){this.state=1;const e=this.Go(this.Do),n=this.Do;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([i,s])=>{this.Do===n&&this.Qo(i,s)},i=>{e(()=>{const s=new G(P.UNKNOWN,"Fetching auth token failed: "+i.message);return this.jo(s)})})}Qo(e,n){const i=this.Go(this.Do);this.stream=this.Wo(e,n),this.stream.Yr(()=>{i(()=>(this.state=2,this.xo=this.Hs.enqueueAfterDelay(this.Vo,1e4,()=>(this.Oo()&&(this.state=3),Promise.resolve())),this.listener.Yr()))}),this.stream.Zr(s=>{i(()=>this.jo(s))}),this.stream.onMessage(s=>{i(()=>this.onMessage(s))})}Mo(){this.state=5,this.No.Ro(async()=>{this.state=0,this.start()})}jo(e){return te("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}Go(e){return n=>{this.Hs.enqueueAndForget(()=>this.Do===e?n():(te("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Xx extends Lw{constructor(e,n,i,s,r,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,i,s,o),this.It=r}Wo(e,n){return this.So.wo("Listen",e,n)}onMessage(e){this.No.reset();const n=lx(this.It,e),i=function(s){if(!("targetChange"in s))return ge.min();const r=s.targetChange;return r.targetIds&&r.targetIds.length?ge.min():r.readTime?qn(r.readTime):ge.min()}(e);return this.listener.zo(n,i)}Ho(e){const n={};n.database=lh(this.It),n.addTarget=function(s,r){let o;const a=r.target;return o=ih(a)?{documents:hx(s,a)}:{query:dx(s,a)},o.targetId=r.targetId,r.resumeToken.approximateByteSize()>0?o.resumeToken=kw(s,r.resumeToken):r.snapshotVersion.compareTo(ge.min())>0&&(o.readTime=al(s,r.snapshotVersion.toTimestamp())),o}(this.It,e);const i=px(this.It,e);i&&(n.labels=i),this.Lo(n)}Jo(e){const n={};n.database=lh(this.It),n.removeTarget=e,this.Lo(n)}}class Jx extends Lw{constructor(e,n,i,s,r,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,i,s,o),this.It=r,this.Yo=!1}get Xo(){return this.Yo}start(){this.Yo=!1,this.lastStreamToken=void 0,super.start()}Ko(){this.Yo&&this.Zo([])}Wo(e,n){return this.So.wo("Write",e,n)}onMessage(e){if(Me(!!e.streamToken),this.lastStreamToken=e.streamToken,this.Yo){this.No.reset();const n=ux(e.writeResults,e.commitTime),i=qn(e.commitTime);return this.listener.tu(i,n)}return Me(!e.writeResults||e.writeResults.length===0),this.Yo=!0,this.listener.eu()}nu(){const e={};e.database=lh(this.It),this.Lo(e)}Zo(e){const n={streamToken:this.lastStreamToken,writes:e.map(i=>cx(this.It,i))};this.Lo(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zx extends class{}{constructor(e,n,i,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.So=i,this.It=s,this.su=!1}iu(){if(this.su)throw new G(P.FAILED_PRECONDITION,"The client has already been terminated.")}ao(e,n,i){return this.iu(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,r])=>this.So.ao(e,n,i,s,r)).catch(s=>{throw s.name==="FirebaseError"?(s.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new G(P.UNKNOWN,s.toString())})}_o(e,n,i,s){return this.iu(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([r,o])=>this.So._o(e,n,i,r,o,s)).catch(r=>{throw r.name==="FirebaseError"?(r.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new G(P.UNKNOWN,r.toString())})}terminate(){this.su=!0}}class eq{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.ru=0,this.ou=null,this.uu=!0}cu(){this.ru===0&&(this.au("Unknown"),this.ou=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.ou=null,this.hu("Backend didn't respond within 10 seconds."),this.au("Offline"),Promise.resolve())))}lu(e){this.state==="Online"?this.au("Unknown"):(this.ru++,this.ru>=1&&(this.fu(),this.hu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.au("Offline")))}set(e){this.fu(),this.ru=0,e==="Online"&&(this.uu=!1),this.au(e)}au(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}hu(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.uu?(Dn(n),this.uu=!1):te("OnlineStateTracker",n)}fu(){this.ou!==null&&(this.ou.cancel(),this.ou=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tq{constructor(e,n,i,s,r){this.localStore=e,this.datastore=n,this.asyncQueue=i,this.remoteSyncer={},this.du=[],this._u=new Map,this.wu=new Set,this.mu=[],this.gu=r,this.gu.qr(o=>{i.enqueueAndForget(async()=>{ms(this)&&(te("RemoteStore","Restarting streams for network reachability change."),await async function(a){const l=fe(a);l.wu.add(4),await Ho(l),l.yu.set("Unknown"),l.wu.delete(4),await uc(l)}(this))})}),this.yu=new eq(i,s)}}async function uc(t){if(ms(t))for(const e of t.mu)await e(!0)}async function Ho(t){for(const e of t.mu)await e(!1)}function Nw(t,e){const n=fe(t);n._u.has(e.targetId)||(n._u.set(e.targetId,e),Hd(n)?Bd(n):gr(n).Oo()&&Ud(n,e))}function Dw(t,e){const n=fe(t),i=gr(n);n._u.delete(e),i.Oo()&&Mw(n,e),n._u.size===0&&(i.Oo()?i.$o():ms(n)&&n.yu.set("Unknown"))}function Ud(t,e){t.pu.Mt(e.targetId),gr(t).Ho(e)}function Mw(t,e){t.pu.Mt(e),gr(t).Jo(e)}function Bd(t){t.pu=new nx({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),se:e=>t._u.get(e)||null}),gr(t).start(),t.yu.cu()}function Hd(t){return ms(t)&&!gr(t).ko()&&t._u.size>0}function ms(t){return fe(t).wu.size===0}function $w(t){t.pu=void 0}async function nq(t){t._u.forEach((e,n)=>{Ud(t,e)})}async function iq(t,e){$w(t),Hd(t)?(t.yu.lu(e),Bd(t)):t.yu.set("Unknown")}async function sq(t,e,n){if(t.yu.set("Online"),e instanceof Cw&&e.state===2&&e.cause)try{await async function(i,s){const r=s.cause;for(const o of s.targetIds)i._u.has(o)&&(await i.remoteSyncer.rejectListen(o,r),i._u.delete(o),i.pu.removeTarget(o))}(t,e)}catch(i){te("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),i),await ll(t,i)}else if(e instanceof Aa?t.pu.Gt(e):e instanceof Iw?t.pu.Yt(e):t.pu.Wt(e),!n.isEqual(ge.min()))try{const i=await Pw(t.localStore);n.compareTo(i)>=0&&await function(s,r){const o=s.pu.te(r);return o.targetChanges.forEach((a,l)=>{if(a.resumeToken.approximateByteSize()>0){const c=s._u.get(l);c&&s._u.set(l,c.withResumeToken(a.resumeToken,r))}}),o.targetMismatches.forEach(a=>{const l=s._u.get(a);if(!l)return;s._u.set(a,l.withResumeToken(ft.EMPTY_BYTE_STRING,l.snapshotVersion)),Mw(s,a);const c=new is(l.target,a,1,l.sequenceNumber);Ud(s,c)}),s.remoteSyncer.applyRemoteEvent(o)}(t,n)}catch(i){te("RemoteStore","Failed to raise snapshot:",i),await ll(t,i)}}async function ll(t,e,n){if(!Vo(e))throw e;t.wu.add(1),await Ho(t),t.yu.set("Offline"),n||(n=()=>Pw(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{te("RemoteStore","Retrying IndexedDB access"),await n(),t.wu.delete(1),await uc(t)})}function Vw(t,e){return e().catch(n=>ll(t,n,e))}async function hc(t){const e=fe(t),n=ki(e);let i=e.du.length>0?e.du[e.du.length-1].batchId:-1;for(;rq(e);)try{const s=await Hx(e.localStore,i);if(s===null){e.du.length===0&&n.$o();break}i=s.batchId,oq(e,s)}catch(s){await ll(e,s)}Fw(e)&&Uw(e)}function rq(t){return ms(t)&&t.du.length<10}function oq(t,e){t.du.push(e);const n=ki(t);n.Oo()&&n.Xo&&n.Zo(e.mutations)}function Fw(t){return ms(t)&&!ki(t).ko()&&t.du.length>0}function Uw(t){ki(t).start()}async function aq(t){ki(t).nu()}async function lq(t){const e=ki(t);for(const n of t.du)e.Zo(n.mutations)}async function cq(t,e,n){const i=t.du.shift(),s=Md.from(i,e,n);await Vw(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await hc(t)}async function uq(t,e){e&&ki(t).Xo&&await async function(n,i){if(s=i.code,XA(s)&&s!==P.ABORTED){const r=n.du.shift();ki(n).Fo(),await Vw(n,()=>n.remoteSyncer.rejectFailedWrite(r.batchId,i)),await hc(n)}var s}(t,e),Fw(t)&&Uw(t)}async function Vm(t,e){const n=fe(t);n.asyncQueue.verifyOperationInProgress(),te("RemoteStore","RemoteStore received new credentials");const i=ms(n);n.wu.add(3),await Ho(n),i&&n.yu.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.wu.delete(3),await uc(n)}async function hq(t,e){const n=fe(t);e?(n.wu.delete(2),await uc(n)):e||(n.wu.add(2),await Ho(n),n.yu.set("Unknown"))}function gr(t){return t.Iu||(t.Iu=function(e,n,i){const s=fe(e);return s.iu(),new Xx(n,s.So,s.authCredentials,s.appCheckCredentials,s.It,i)}(t.datastore,t.asyncQueue,{Yr:nq.bind(null,t),Zr:iq.bind(null,t),zo:sq.bind(null,t)}),t.mu.push(async e=>{e?(t.Iu.Fo(),Hd(t)?Bd(t):t.yu.set("Unknown")):(await t.Iu.stop(),$w(t))})),t.Iu}function ki(t){return t.Tu||(t.Tu=function(e,n,i){const s=fe(e);return s.iu(),new Jx(n,s.So,s.authCredentials,s.appCheckCredentials,s.It,i)}(t.datastore,t.asyncQueue,{Yr:aq.bind(null,t),Zr:uq.bind(null,t),eu:lq.bind(null,t),tu:cq.bind(null,t)}),t.mu.push(async e=>{e?(t.Tu.Fo(),await hc(t)):(await t.Tu.stop(),t.du.length>0&&(te("RemoteStore",`Stopping write stream with ${t.du.length} pending writes`),t.du=[]))})),t.Tu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zd{constructor(e,n,i,s,r){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=i,this.op=s,this.removalCallback=r,this.deferred=new xn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}static createAndSchedule(e,n,i,s,r){const o=Date.now()+i,a=new zd(e,n,o,s,r);return a.start(i),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(P.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function jd(t,e){if(Dn("AsyncQueue",`${e}: ${t}`),Vo(t))return new G(P.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms{constructor(e){this.comparator=e?(n,i)=>e(n,i)||se.comparator(n.key,i.key):(n,i)=>se.comparator(n.key,i.key),this.keyedMap=qr(),this.sortedSet=new Ze(this.comparator)}static emptySet(e){return new Ms(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,i)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Ms)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),i=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,r=i.getNext().key;if(!s.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const i=new Ms;return i.comparator=this.comparator,i.keyedMap=e,i.sortedSet=n,i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fm{constructor(){this.Eu=new Ze(se.comparator)}track(e){const n=e.doc.key,i=this.Eu.get(n);i?e.type!==0&&i.type===3?this.Eu=this.Eu.insert(n,e):e.type===3&&i.type!==1?this.Eu=this.Eu.insert(n,{type:i.type,doc:e.doc}):e.type===2&&i.type===2?this.Eu=this.Eu.insert(n,{type:2,doc:e.doc}):e.type===2&&i.type===0?this.Eu=this.Eu.insert(n,{type:0,doc:e.doc}):e.type===1&&i.type===0?this.Eu=this.Eu.remove(n):e.type===1&&i.type===2?this.Eu=this.Eu.insert(n,{type:1,doc:i.doc}):e.type===0&&i.type===1?this.Eu=this.Eu.insert(n,{type:2,doc:e.doc}):he():this.Eu=this.Eu.insert(n,e)}Au(){const e=[];return this.Eu.inorderTraversal((n,i)=>{e.push(i)}),e}}class ir{constructor(e,n,i,s,r,o,a,l){this.query=e,this.docs=n,this.oldDocs=i,this.docChanges=s,this.mutatedKeys=r,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l}static fromInitialDocuments(e,n,i,s){const r=[];return n.forEach(o=>{r.push({type:0,doc:o})}),new ir(e,n,Ms.emptySet(n),r,i,s,!0,!1)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&sc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,i=e.docChanges;if(n.length!==i.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==i[s].type||!n[s].doc.isEqual(i[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dq{constructor(){this.Ru=void 0,this.listeners=[]}}class fq{constructor(){this.queries=new mr(e=>lw(e),sc),this.onlineState="Unknown",this.bu=new Set}}async function Wd(t,e){const n=fe(t),i=e.query;let s=!1,r=n.queries.get(i);if(r||(s=!0,r=new dq),s)try{r.Ru=await n.onListen(i)}catch(o){const a=jd(o,`Initialization of query '${rh(e.query)}' failed`);return void e.onError(a)}n.queries.set(i,r),r.listeners.push(e),e.Pu(n.onlineState),r.Ru&&e.vu(r.Ru)&&Gd(n)}async function Kd(t,e){const n=fe(t),i=e.query;let s=!1;const r=n.queries.get(i);if(r){const o=r.listeners.indexOf(e);o>=0&&(r.listeners.splice(o,1),s=r.listeners.length===0)}if(s)return n.queries.delete(i),n.onUnlisten(i)}function pq(t,e){const n=fe(t);let i=!1;for(const s of e){const r=s.query,o=n.queries.get(r);if(o){for(const a of o.listeners)a.vu(s)&&(i=!0);o.Ru=s}}i&&Gd(n)}function mq(t,e,n){const i=fe(t),s=i.queries.get(e);if(s)for(const r of s.listeners)r.onError(n);i.queries.delete(e)}function Gd(t){t.bu.forEach(e=>{e.next()})}class Qd{constructor(e,n,i){this.query=e,this.Vu=n,this.Su=!1,this.Du=null,this.onlineState="Unknown",this.options=i||{}}vu(e){if(!this.options.includeMetadataChanges){const i=[];for(const s of e.docChanges)s.type!==3&&i.push(s);e=new ir(e.query,e.docs,e.oldDocs,i,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0)}let n=!1;return this.Su?this.Cu(e)&&(this.Vu.next(e),n=!0):this.xu(e,this.onlineState)&&(this.Nu(e),n=!0),this.Du=e,n}onError(e){this.Vu.error(e)}Pu(e){this.onlineState=e;let n=!1;return this.Du&&!this.Su&&this.xu(this.Du,e)&&(this.Nu(this.Du),n=!0),n}xu(e,n){if(!e.fromCache)return!0;const i=n!=="Offline";return(!this.options.ku||!i)&&(!e.docs.isEmpty()||n==="Offline")}Cu(e){if(e.docChanges.length>0)return!0;const n=this.Du&&this.Du.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}Nu(e){e=ir.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache),this.Su=!0,this.Vu.next(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bw{constructor(e){this.key=e}}class Hw{constructor(e){this.key=e}}class gq{constructor(e,n){this.query=e,this.Uu=n,this.qu=null,this.current=!1,this.Ku=_e(),this.mutatedKeys=_e(),this.Gu=cw(e),this.Qu=new Ms(this.Gu)}get ju(){return this.Uu}Wu(e,n){const i=n?n.zu:new Fm,s=n?n.Qu:this.Qu;let r=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,c=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((u,d)=>{const h=s.get(u),f=Ld(this.query,d)?d:null,m=!!h&&this.mutatedKeys.has(h.key),y=!!f&&(f.hasLocalMutations||this.mutatedKeys.has(f.key)&&f.hasCommittedMutations);let w=!1;h&&f?h.data.isEqual(f.data)?m!==y&&(i.track({type:3,doc:f}),w=!0):this.Hu(h,f)||(i.track({type:2,doc:f}),w=!0,(l&&this.Gu(f,l)>0||c&&this.Gu(f,c)<0)&&(a=!0)):!h&&f?(i.track({type:0,doc:f}),w=!0):h&&!f&&(i.track({type:1,doc:h}),w=!0,(l||c)&&(a=!0)),w&&(f?(o=o.add(f),r=y?r.add(u):r.delete(u)):(o=o.delete(u),r=r.delete(u)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const u=this.query.limitType==="F"?o.last():o.first();o=o.delete(u.key),r=r.delete(u.key),i.track({type:1,doc:u})}return{Qu:o,zu:i,$i:a,mutatedKeys:r}}Hu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,i){const s=this.Qu;this.Qu=e.Qu,this.mutatedKeys=e.mutatedKeys;const r=e.zu.Au();r.sort((c,u)=>function(d,h){const f=m=>{switch(m){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return he()}};return f(d)-f(h)}(c.type,u.type)||this.Gu(c.doc,u.doc)),this.Ju(i);const o=n?this.Yu():[],a=this.Ku.size===0&&this.current?1:0,l=a!==this.qu;return this.qu=a,r.length!==0||l?{snapshot:new ir(this.query,e.Qu,s,r,e.mutatedKeys,a===0,l,!1),Xu:o}:{Xu:o}}Pu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Qu:this.Qu,zu:new Fm,mutatedKeys:this.mutatedKeys,$i:!1},!1)):{Xu:[]}}Zu(e){return!this.Uu.has(e)&&!!this.Qu.has(e)&&!this.Qu.get(e).hasLocalMutations}Ju(e){e&&(e.addedDocuments.forEach(n=>this.Uu=this.Uu.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Uu=this.Uu.delete(n)),this.current=e.current)}Yu(){if(!this.current)return[];const e=this.Ku;this.Ku=_e(),this.Qu.forEach(i=>{this.Zu(i.key)&&(this.Ku=this.Ku.add(i.key))});const n=[];return e.forEach(i=>{this.Ku.has(i)||n.push(new Hw(i))}),this.Ku.forEach(i=>{e.has(i)||n.push(new Bw(i))}),n}tc(e){this.Uu=e.Hi,this.Ku=_e();const n=this.Wu(e.documents);return this.applyChanges(n,!0)}ec(){return ir.fromInitialDocuments(this.query,this.Qu,this.mutatedKeys,this.qu===0)}}class vq{constructor(e,n,i){this.query=e,this.targetId=n,this.view=i}}class yq{constructor(e){this.key=e,this.nc=!1}}class _q{constructor(e,n,i,s,r,o){this.localStore=e,this.remoteStore=n,this.eventManager=i,this.sharedClientState=s,this.currentUser=r,this.maxConcurrentLimboResolutions=o,this.sc={},this.ic=new mr(a=>lw(a),sc),this.rc=new Map,this.oc=new Set,this.uc=new Ze(se.comparator),this.cc=new Map,this.ac=new $d,this.hc={},this.lc=new Map,this.fc=nr.vn(),this.onlineState="Unknown",this.dc=void 0}get isPrimaryClient(){return this.dc===!0}}async function wq(t,e){const n=qq(t);let i,s;const r=n.ic.get(e);if(r)i=r.targetId,n.sharedClientState.addLocalQueryTarget(i),s=r.view.ec();else{const o=await zx(n.localStore,Mn(e));n.isPrimaryClient&&Nw(n.remoteStore,o);const a=n.sharedClientState.addLocalQueryTarget(o.targetId);i=o.targetId,s=await bq(n,e,i,a==="current")}return s}async function bq(t,e,n,i){t._c=(u,d,h)=>async function(f,m,y,w){let b=m.view.Wu(y);b.$i&&(b=await Dm(f.localStore,m.query,!1).then(({documents:_})=>m.view.Wu(_,b)));const v=w&&w.targetChanges.get(m.targetId),E=m.view.applyChanges(b,f.isPrimaryClient,v);return Bm(f,m.targetId,E.Xu),E.snapshot}(t,u,d,h);const s=await Dm(t.localStore,e,!0),r=new gq(e,s.Hi),o=r.Wu(s.documents),a=Bo.createSynthesizedTargetChangeForCurrentChange(n,i&&t.onlineState!=="Offline"),l=r.applyChanges(o,t.isPrimaryClient,a);Bm(t,n,l.Xu);const c=new vq(e,n,r);return t.ic.set(e,c),t.rc.has(n)?t.rc.get(n).push(e):t.rc.set(n,[e]),l.snapshot}async function Eq(t,e){const n=fe(t),i=n.ic.get(e),s=n.rc.get(i.targetId);if(s.length>1)return n.rc.set(i.targetId,s.filter(r=>!sc(r,e))),void n.ic.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(i.targetId),n.sharedClientState.isActiveQueryTarget(i.targetId)||await ch(n.localStore,i.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(i.targetId),Dw(n.remoteStore,i.targetId),uh(n,i.targetId)}).catch($o)):(uh(n,i.targetId),await ch(n.localStore,i.targetId,!0))}async function Tq(t,e,n){const i=Rq(t);try{const s=await function(r,o){const a=fe(r),l=Xe.now(),c=o.reduce((h,f)=>h.add(f.key),_e());let u,d;return a.persistence.runTransaction("Locally write mutations","readwrite",h=>{let f=$n(),m=_e();return a.Gi.getEntries(h,c).next(y=>{f=y,f.forEach((w,b)=>{b.isValidDocument()||(m=m.add(w))})}).next(()=>a.localDocuments.getOverlayedDocuments(h,f)).next(y=>{u=y;const w=[];for(const b of o){const v=GA(b,u.get(b.key).overlayedDocument);v!=null&&w.push(new Ri(b.key,v,iw(v.value.mapValue),Xt.exists(!0)))}return a.mutationQueue.addMutationBatch(h,l,w,o)}).next(y=>{d=y;const w=y.applyToLocalDocumentSet(u,m);return a.documentOverlayCache.saveOverlays(h,y.batchId,w)})}).then(()=>({batchId:d.batchId,changes:bw(u)}))}(i.localStore,e);i.sharedClientState.addPendingMutation(s.batchId),function(r,o,a){let l=r.hc[r.currentUser.toKey()];l||(l=new Ze(Re)),l=l.insert(o,a),r.hc[r.currentUser.toKey()]=l}(i,s.batchId,n),await zo(i,s.changes),await hc(i.remoteStore)}catch(s){const r=jd(s,"Failed to persist write");n.reject(r)}}async function zw(t,e){const n=fe(t);try{const i=await Ux(n.localStore,e);e.targetChanges.forEach((s,r)=>{const o=n.cc.get(r);o&&(Me(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.nc=!0:s.modifiedDocuments.size>0?Me(o.nc):s.removedDocuments.size>0&&(Me(o.nc),o.nc=!1))}),await zo(n,i,e)}catch(i){await $o(i)}}function Um(t,e,n){const i=fe(t);if(i.isPrimaryClient&&n===0||!i.isPrimaryClient&&n===1){const s=[];i.ic.forEach((r,o)=>{const a=o.view.Pu(e);a.snapshot&&s.push(a.snapshot)}),function(r,o){const a=fe(r);a.onlineState=o;let l=!1;a.queries.forEach((c,u)=>{for(const d of u.listeners)d.Pu(o)&&(l=!0)}),l&&Gd(a)}(i.eventManager,e),s.length&&i.sc.zo(s),i.onlineState=e,i.isPrimaryClient&&i.sharedClientState.setOnlineState(e)}}async function Iq(t,e,n){const i=fe(t);i.sharedClientState.updateQueryState(e,"rejected",n);const s=i.cc.get(e),r=s&&s.key;if(r){let o=new Ze(se.comparator);o=o.insert(r,lt.newNoDocument(r,ge.min()));const a=_e().add(r),l=new lc(ge.min(),new Map,new Je(Re),o,a);await zw(i,l),i.uc=i.uc.remove(r),i.cc.delete(e),Yd(i)}else await ch(i.localStore,e,!1).then(()=>uh(i,e,n)).catch($o)}async function Cq(t,e){const n=fe(t),i=e.batch.batchId;try{const s=await Fx(n.localStore,e);Ww(n,i,null),jw(n,i),n.sharedClientState.updateMutationState(i,"acknowledged"),await zo(n,s)}catch(s){await $o(s)}}async function kq(t,e,n){const i=fe(t);try{const s=await function(r,o){const a=fe(r);return a.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let c;return a.mutationQueue.lookupMutationBatch(l,o).next(u=>(Me(u!==null),c=u.keys(),a.mutationQueue.removeMutationBatch(l,u))).next(()=>a.mutationQueue.performConsistencyCheck(l)).next(()=>a.documentOverlayCache.removeOverlaysForBatchId(l,c,o)).next(()=>a.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,c)).next(()=>a.localDocuments.getDocuments(l,c))})}(i.localStore,e);Ww(i,e,n),jw(i,e),i.sharedClientState.updateMutationState(e,"rejected",n),await zo(i,s)}catch(s){await $o(s)}}function jw(t,e){(t.lc.get(e)||[]).forEach(n=>{n.resolve()}),t.lc.delete(e)}function Ww(t,e,n){const i=fe(t);let s=i.hc[i.currentUser.toKey()];if(s){const r=s.get(e);r&&(n?r.reject(n):r.resolve(),s=s.remove(e)),i.hc[i.currentUser.toKey()]=s}}function uh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const i of t.rc.get(e))t.ic.delete(i),n&&t.sc.wc(i,n);t.rc.delete(e),t.isPrimaryClient&&t.ac.ls(e).forEach(i=>{t.ac.containsKey(i)||Kw(t,i)})}function Kw(t,e){t.oc.delete(e.path.canonicalString());const n=t.uc.get(e);n!==null&&(Dw(t.remoteStore,n),t.uc=t.uc.remove(e),t.cc.delete(n),Yd(t))}function Bm(t,e,n){for(const i of n)i instanceof Bw?(t.ac.addReference(i.key,e),Sq(t,i)):i instanceof Hw?(te("SyncEngine","Document no longer in limbo: "+i.key),t.ac.removeReference(i.key,e),t.ac.containsKey(i.key)||Kw(t,i.key)):he()}function Sq(t,e){const n=e.key,i=n.path.canonicalString();t.uc.get(n)||t.oc.has(i)||(te("SyncEngine","New document in limbo: "+n),t.oc.add(i),Yd(t))}function Yd(t){for(;t.oc.size>0&&t.uc.size<t.maxConcurrentLimboResolutions;){const e=t.oc.values().next().value;t.oc.delete(e);const n=new se(Ve.fromString(e)),i=t.fc.next();t.cc.set(i,new yq(n)),t.uc=t.uc.insert(n,i),Nw(t.remoteStore,new is(Mn(ic(n.path)),i,2,qd.at))}}async function zo(t,e,n){const i=fe(t),s=[],r=[],o=[];i.ic.isEmpty()||(i.ic.forEach((a,l)=>{o.push(i._c(l,e,n).then(c=>{if((c||n)&&i.isPrimaryClient&&i.sharedClientState.updateQueryState(l.targetId,c!=null&&c.fromCache?"not-current":"current"),c){s.push(c);const u=Fd.Ci(l.targetId,c);r.push(u)}}))}),await Promise.all(o),i.sc.zo(s),await async function(a,l){const c=fe(a);try{await c.persistence.runTransaction("notifyLocalViewChanges","readwrite",u=>V.forEach(l,d=>V.forEach(d.Si,h=>c.persistence.referenceDelegate.addReference(u,d.targetId,h)).next(()=>V.forEach(d.Di,h=>c.persistence.referenceDelegate.removeReference(u,d.targetId,h)))))}catch(u){if(!Vo(u))throw u;te("LocalStore","Failed to update sequence numbers: "+u)}for(const u of l){const d=u.targetId;if(!u.fromCache){const h=c.Ui.get(d),f=h.snapshotVersion,m=h.withLastLimboFreeSnapshotVersion(f);c.Ui=c.Ui.insert(d,m)}}}(i.localStore,r))}async function Aq(t,e){const n=fe(t);if(!n.currentUser.isEqual(e)){te("SyncEngine","User change. New user:",e.toKey());const i=await Rw(n.localStore,e);n.currentUser=e,function(s,r){s.lc.forEach(o=>{o.forEach(a=>{a.reject(new G(P.CANCELLED,r))})}),s.lc.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,i.removedBatchIds,i.addedBatchIds),await zo(n,i.ji)}}function xq(t,e){const n=fe(t),i=n.cc.get(e);if(i&&i.nc)return _e().add(i.key);{let s=_e();const r=n.rc.get(e);if(!r)return s;for(const o of r){const a=n.ic.get(o);s=s.unionWith(a.view.ju)}return s}}function qq(t){const e=fe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=zw.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=xq.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Iq.bind(null,e),e.sc.zo=pq.bind(null,e.eventManager),e.sc.wc=mq.bind(null,e.eventManager),e}function Rq(t){const e=fe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Cq.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=kq.bind(null,e),e}class Pq{constructor(){this.synchronizeTabs=!1}async initialize(e){this.It=cc(e.databaseInfo.databaseId),this.sharedClientState=this.gc(e),this.persistence=this.yc(e),await this.persistence.start(),this.localStore=this.Ic(e),this.gcScheduler=this.Tc(e,this.localStore),this.indexBackfillerScheduler=this.Ec(e,this.localStore)}Tc(e,n){return null}Ec(e,n){return null}Ic(e){return Vx(this.persistence,new Mx,e.initialUser,this.It)}yc(e){return new Nx(Vd.Bs,this.It)}gc(e){return new Wx}async terminate(){this.gcScheduler&&this.gcScheduler.stop(),await this.sharedClientState.shutdown(),await this.persistence.shutdown()}}class Oq{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=i=>Um(this.syncEngine,i,1),this.remoteStore.remoteSyncer.handleCredentialChange=Aq.bind(null,this.syncEngine),await hq(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new fq}createDatastore(e){const n=cc(e.databaseInfo.databaseId),i=(s=e.databaseInfo,new Yx(s));var s;return function(r,o,a,l){return new Zx(r,o,a,l)}(e.authCredentials,e.appCheckCredentials,i,n)}createRemoteStore(e){return n=this.localStore,i=this.datastore,s=e.asyncQueue,r=a=>Um(this.syncEngine,a,0),o=$m.C()?new $m:new Kx,new tq(n,i,s,r,o);var n,i,s,r,o}createSyncEngine(e,n){return function(i,s,r,o,a,l,c){const u=new _q(i,s,r,o,a,l);return c&&(u.dc=!0),u}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}terminate(){return async function(e){const n=fe(e);te("RemoteStore","RemoteStore shutting down."),n.wu.add(5),await Ho(n),n.gu.shutdown(),n.yu.set("Unknown")}(this.remoteStore)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gw(t,e,n){if(!n)throw new G(P.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function Lq(t,e,n,i){if(e===!0&&i===!0)throw new G(P.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Hm(t){if(!se.isDocumentKey(t))throw new G(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function zm(t){if(se.isDocumentKey(t))throw new G(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function dc(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(n){return n.constructor?n.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":he()}function Dt(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new G(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=dc(t);throw new G(P.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jm=new Map;class Wm{constructor(e){var n;if(e.host===void 0){if(e.ssl!==void 0)throw new G(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new G(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.useFetchStreams=!!e.useFetchStreams,Lq("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling)}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fc{constructor(e,n,i,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=i,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Wm({}),this._settingsFrozen=!1}get app(){if(!this._app)throw new G(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!==void 0}_setSettings(e){if(this._settingsFrozen)throw new G(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Wm(e),e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new dA;switch(n.type){case"gapi":const i=n.client;return new gA(i,n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new G(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask||(this._terminateTask=this._terminate()),this._terminateTask}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){const n=jm.get(e);n&&(te("ComponentProvider","Removing Datastore"),jm.delete(e),n.terminate())}(this),Promise.resolve()}}function Nq(t,e,n,i={}){var s;const r=(t=Dt(t,fc))._getSettings();if(r.host!=="firestore.googleapis.com"&&r.host!==e&&Ju("Host has been set in both settings() and useEmulator(), emulator host will be used"),t._setSettings(Object.assign(Object.assign({},r),{host:`${e}:${n}`,ssl:!1})),i.mockUserToken){let o,a;if(typeof i.mockUserToken=="string")o=i.mockUserToken,a=wt.MOCK_USER;else{o=i1(i.mockUserToken,(s=t._app)===null||s===void 0?void 0:s.options.projectId);const l=i.mockUserToken.sub||i.mockUserToken.user_id;if(!l)throw new G(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");a=new wt(l)}t._authCredentials=new fA(new X_(o,a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt{constructor(e,n,i){this.converter=n,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new wi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new kt(this.firestore,e,this._key)}}class vr{constructor(e,n,i){this.converter=n,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new vr(this.firestore,e,this._query)}}class wi extends vr{constructor(e,n,i){super(e,n,ic(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new kt(this.firestore,null,new se(e))}withConverter(e){return new wi(this.firestore,e,this._path)}}function Dq(t,e,...n){if(t=st(t),Gw("collection","path",e),t instanceof fc){const i=Ve.fromString(e,...n);return zm(i),new wi(t,null,i)}{if(!(t instanceof kt||t instanceof wi))throw new G(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=t._path.child(Ve.fromString(e,...n));return zm(i),new wi(t.firestore,null,i)}}function Tt(t,e,...n){if(t=st(t),arguments.length===1&&(e=J_.R()),Gw("doc","path",e),t instanceof fc){const i=Ve.fromString(e,...n);return Hm(i),new kt(t,null,new se(i))}{if(!(t instanceof kt||t instanceof wi))throw new G(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=t._path.child(Ve.fromString(e,...n));return Hm(i),new kt(t.firestore,t instanceof wi?t.converter:null,new se(i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xd{constructor(e){this.observer=e,this.muted=!1}next(e){this.observer.next&&this.Rc(this.observer.next,e)}error(e){this.observer.error?this.Rc(this.observer.error,e):Dn("Uncaught Error in snapshot listener:",e)}bc(){this.muted=!0}Rc(e,n){this.muted||setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mq{constructor(e,n,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=i,this.databaseInfo=s,this.user=wt.UNAUTHENTICATED,this.clientId=J_.R(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this.authCredentials.start(i,async r=>{te("FirestoreClient","Received user=",r.uid),await this.authCredentialListener(r),this.user=r}),this.appCheckCredentials.start(i,r=>(te("FirestoreClient","Received new app check token=",r),this.appCheckCredentialListener(r,this.user)))}async getConfiguration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}verifyNotTerminated(){if(this.asyncQueue.isShuttingDown)throw new G(P.FAILED_PRECONDITION,"The client has already been terminated.")}terminate(){this.asyncQueue.enterRestrictedMode();const e=new xn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this.onlineComponents&&await this.onlineComponents.terminate(),this.offlineComponents&&await this.offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const i=jd(n,"Failed to shutdown persistence");e.reject(i)}}),e.promise}}async function $q(t,e){t.asyncQueue.verifyOperationInProgress(),te("FirestoreClient","Initializing OfflineComponentProvider");const n=await t.getConfiguration();await e.initialize(n);let i=n.initialUser;t.setCredentialChangeListener(async s=>{i.isEqual(s)||(await Rw(e.localStore,s),i=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t.offlineComponents=e}async function Vq(t,e){t.asyncQueue.verifyOperationInProgress();const n=await Fq(t);te("FirestoreClient","Initializing OnlineComponentProvider");const i=await t.getConfiguration();await e.initialize(n,i),t.setCredentialChangeListener(s=>Vm(e.remoteStore,s)),t.setAppCheckTokenChangeListener((s,r)=>Vm(e.remoteStore,r)),t.onlineComponents=e}async function Fq(t){return t.offlineComponents||(te("FirestoreClient","Using default OfflineComponentProvider"),await $q(t,new Pq)),t.offlineComponents}async function Qw(t){return t.onlineComponents||(te("FirestoreClient","Using default OnlineComponentProvider"),await Vq(t,new Oq)),t.onlineComponents}function Uq(t){return Qw(t).then(e=>e.syncEngine)}async function cl(t){const e=await Qw(t),n=e.eventManager;return n.onListen=wq.bind(null,e.syncEngine),n.onUnlisten=Eq.bind(null,e.syncEngine),n}function Bq(t,e,n={}){const i=new xn;return t.asyncQueue.enqueueAndForget(async()=>function(s,r,o,a,l){const c=new Xd({next:d=>{r.enqueueAndForget(()=>Kd(s,u));const h=d.docs.has(o);!h&&d.fromCache?l.reject(new G(P.UNAVAILABLE,"Failed to get document because the client is offline.")):h&&d.fromCache&&a&&a.source==="server"?l.reject(new G(P.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(d)},error:d=>l.reject(d)}),u=new Qd(ic(o.path),c,{includeMetadataChanges:!0,ku:!0});return Wd(s,u)}(await cl(t),t.asyncQueue,e,n,i)),i.promise}function Hq(t,e,n={}){const i=new xn;return t.asyncQueue.enqueueAndForget(async()=>function(s,r,o,a,l){const c=new Xd({next:d=>{r.enqueueAndForget(()=>Kd(s,u)),d.fromCache&&a.source==="server"?l.reject(new G(P.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(d)},error:d=>l.reject(d)}),u=new Qd(o,c,{includeMetadataChanges:!0,ku:!0});return Wd(s,u)}(await cl(t),t.asyncQueue,e,n,i)),i.promise}class zq{constructor(){this.Bc=Promise.resolve(),this.Lc=[],this.Uc=!1,this.qc=[],this.Kc=null,this.Gc=!1,this.Qc=!1,this.jc=[],this.No=new Ow(this,"async_queue_retry"),this.Wc=()=>{const n=lu();n&&te("AsyncQueue","Visibility state changed to "+n.visibilityState),this.No.Po()};const e=lu();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.Wc)}get isShuttingDown(){return this.Uc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.zc(),this.Hc(e)}enterRestrictedMode(e){if(!this.Uc){this.Uc=!0,this.Qc=e||!1;const n=lu();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Wc)}}enqueue(e){if(this.zc(),this.Uc)return new Promise(()=>{});const n=new xn;return this.Hc(()=>this.Uc&&this.Qc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Lc.push(e),this.Jc()))}async Jc(){if(this.Lc.length!==0){try{await this.Lc[0](),this.Lc.shift(),this.No.reset()}catch(e){if(!Vo(e))throw e;te("AsyncQueue","Operation failed with retryable error: "+e)}this.Lc.length>0&&this.No.Ro(()=>this.Jc())}}Hc(e){const n=this.Bc.then(()=>(this.Gc=!0,e().catch(i=>{this.Kc=i,this.Gc=!1;const s=function(r){let o=r.message||"";return r.stack&&(o=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),o}(i);throw Dn("INTERNAL UNHANDLED ERROR: ",s),i}).then(i=>(this.Gc=!1,i))));return this.Bc=n,n}enqueueAfterDelay(e,n,i){this.zc(),this.jc.indexOf(e)>-1&&(n=0);const s=zd.createAndSchedule(this,e,n,i,r=>this.Yc(r));return this.qc.push(s),s}zc(){this.Kc&&he()}verifyOperationInProgress(){}async Xc(){let e;do e=this.Bc,await e;while(e!==this.Bc)}Zc(e){for(const n of this.qc)if(n.timerId===e)return!0;return!1}ta(e){return this.Xc().then(()=>{this.qc.sort((n,i)=>n.targetTimeMs-i.targetTimeMs);for(const n of this.qc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Xc()})}ea(e){this.jc.push(e)}Yc(e){const n=this.qc.indexOf(e);this.qc.splice(n,1)}}function Km(t){return function(e,n){if(typeof e!="object"||e===null)return!1;const i=e;for(const s of n)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}class Vn extends fc{constructor(e,n,i,s){super(e,n,i,s),this.type="firestore",this._queue=new zq,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}_terminate(){return this._firestoreClient||Yw(this),this._firestoreClient.terminate()}}function Wn(t,e){const n=typeof t=="object"?t:my(),i=typeof t=="string"?t:e||"(default)",s=Zh(n,"firestore").getImmediate({identifier:i});if(!s._initialized){const r=uy("firestore");if(r){const[o,a]=r.split(":");Nq(s,o,parseInt(a,10))}}return s}function pc(t){return t._firestoreClient||Yw(t),t._firestoreClient.verifyNotTerminated(),t._firestoreClient}function Yw(t){var e;const n=t._freezeSettings(),i=function(s,r,o,a){return new SA(s,r,o,a.host,a.ssl,a.experimentalForceLongPolling,a.experimentalAutoDetectLongPolling,a.useFetchStreams)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,n);t._firestoreClient=new Mq(t._authCredentials,t._appCheckCredentials,t._queue,i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new sr(ft.fromBase64String(e))}catch(n){throw new G(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new sr(ft.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new G(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Et(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function oM(){return new jo("__name__")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jd{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new G(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new G(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return Re(this._lat,e._lat)||Re(this._long,e._long)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jq=/^__.*__$/;class Wq{constructor(e,n,i){this.data=e,this.fieldMask=n,this.fieldTransforms=i}toMutation(e,n){return this.fieldMask!==null?new Ri(e,this.data,this.fieldMask,n,this.fieldTransforms):new Uo(e,this.data,n,this.fieldTransforms)}}class Xw{constructor(e,n,i){this.data=e,this.fieldMask=n,this.fieldTransforms=i}toMutation(e,n){return new Ri(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function Jw(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw he()}}class mc{constructor(e,n,i,s,r,o){this.settings=e,this.databaseId=n,this.It=i,this.ignoreUndefinedProperties=s,r===void 0&&this.na(),this.fieldTransforms=r||[],this.fieldMask=o||[]}get path(){return this.settings.path}get sa(){return this.settings.sa}ia(e){return new mc(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.It,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ra(e){var n;const i=(n=this.path)===null||n===void 0?void 0:n.child(e),s=this.ia({path:i,oa:!1});return s.ua(e),s}ca(e){var n;const i=(n=this.path)===null||n===void 0?void 0:n.child(e),s=this.ia({path:i,oa:!1});return s.na(),s}aa(e){return this.ia({path:void 0,oa:!0})}ha(e){return ul(e,this.settings.methodName,this.settings.la||!1,this.path,this.settings.fa)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}na(){if(this.path)for(let e=0;e<this.path.length;e++)this.ua(this.path.get(e))}ua(e){if(e.length===0)throw this.ha("Document fields must not be empty");if(Jw(this.sa)&&jq.test(e))throw this.ha('Document fields cannot begin and end with "__"')}}class Kq{constructor(e,n,i){this.databaseId=e,this.ignoreUndefinedProperties=n,this.It=i||cc(e)}da(e,n,i,s=!1){return new mc({sa:e,methodName:n,fa:i,path:Et.emptyPath(),oa:!1,la:s},this.databaseId,this.It,this.ignoreUndefinedProperties)}}function gc(t){const e=t._freezeSettings(),n=cc(t._databaseId);return new Kq(t._databaseId,!!e.ignoreUndefinedProperties,n)}function Zw(t,e,n,i,s,r={}){const o=t.da(r.merge||r.mergeFields?2:0,e,n,s);ef("Data must be an object, but it was:",o,i);const a=tb(i,o);let l,c;if(r.merge)l=new Yt(o.fieldMask),c=o.fieldTransforms;else if(r.mergeFields){const u=[];for(const d of r.mergeFields){const h=hh(e,d,n);if(!o.contains(h))throw new G(P.INVALID_ARGUMENT,`Field '${h}' is specified in your field mask but missing from your input data.`);ib(u,h)||u.push(h)}l=new Yt(u),c=o.fieldTransforms.filter(d=>l.covers(d.field))}else l=null,c=o.fieldTransforms;return new Wq(new nn(a),l,c)}class vc extends gs{_toFieldTransform(e){if(e.sa!==2)throw e.sa===1?e.ha(`${this._methodName}() can only appear at the top level of your update data`):e.ha(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof vc}}function eb(t,e,n){return new mc({sa:3,fa:e.settings.fa,methodName:t._methodName,oa:n},e.databaseId,e.It,e.ignoreUndefinedProperties)}class Zd extends gs{_toFieldTransform(e){return new oc(e.path,new go)}isEqual(e){return e instanceof Zd}}class Gq extends gs{constructor(e,n){super(e),this._a=n}_toFieldTransform(e){const n=eb(this,e,!0),i=this._a.map(r=>vs(r,n)),s=new er(i);return new oc(e.path,s)}isEqual(e){return this===e}}class Qq extends gs{constructor(e,n){super(e),this._a=n}_toFieldTransform(e){const n=eb(this,e,!0),i=this._a.map(r=>vs(r,n)),s=new tr(i);return new oc(e.path,s)}isEqual(e){return this===e}}class Yq extends gs{constructor(e,n){super(e),this.wa=n}_toFieldTransform(e){const n=new vo(e.It,dw(e.It,this.wa));return new oc(e.path,n)}isEqual(e){return this===e}}function Xq(t,e,n,i){const s=t.da(1,e,n);ef("Data must be an object, but it was:",s,i);const r=[],o=nn.empty();ps(i,(l,c)=>{const u=tf(e,l,n);c=st(c);const d=s.ca(u);if(c instanceof vc)r.push(u);else{const h=vs(c,d);h!=null&&(r.push(u),o.set(u,h))}});const a=new Yt(r);return new Xw(o,a,s.fieldTransforms)}function Jq(t,e,n,i,s,r){const o=t.da(1,e,n),a=[hh(e,i,n)],l=[s];if(r.length%2!=0)throw new G(P.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let h=0;h<r.length;h+=2)a.push(hh(e,r[h])),l.push(r[h+1]);const c=[],u=nn.empty();for(let h=a.length-1;h>=0;--h)if(!ib(c,a[h])){const f=a[h];let m=l[h];m=st(m);const y=o.ca(f);if(m instanceof vc)c.push(f);else{const w=vs(m,y);w!=null&&(c.push(f),u.set(f,w))}}const d=new Yt(c);return new Xw(u,d,o.fieldTransforms)}function Zq(t,e,n,i=!1){return vs(n,t.da(i?4:3,e))}function vs(t,e){if(nb(t=st(t)))return ef("Unsupported field value:",e,t),tb(t,e);if(t instanceof gs)return function(n,i){if(!Jw(i.sa))throw i.ha(`${n._methodName}() can only be used with update() and set()`);if(!i.path)throw i.ha(`${n._methodName}() is not currently supported inside arrays`);const s=n._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.oa&&e.sa!==4)throw e.ha("Nested arrays are not supported");return function(n,i){const s=[];let r=0;for(const o of n){let a=vs(o,i.aa(r));a==null&&(a={nullValue:"NULL_VALUE"}),s.push(a),r++}return{arrayValue:{values:s}}}(t,e)}return function(n,i){if((n=st(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return dw(i.It,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const s=Xe.fromDate(n);return{timestampValue:al(i.It,s)}}if(n instanceof Xe){const s=new Xe(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:al(i.It,s)}}if(n instanceof Jd)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof sr)return{bytesValue:kw(i.It,n._byteString)};if(n instanceof kt){const s=i.databaseId,r=n.firestore._databaseId;if(!r.isEqual(s))throw i.ha(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Dd(n.firestore._databaseId||i.databaseId,n._key.path)}}throw i.ha(`Unsupported field value: ${dc(n)}`)}(t,e)}function tb(t,e){const n={};return Z_(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ps(t,(i,s)=>{const r=vs(s,e.ra(i));r!=null&&(n[i]=r)}),{mapValue:{fields:n}}}function nb(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Xe||t instanceof Jd||t instanceof sr||t instanceof kt||t instanceof gs)}function ef(t,e,n){if(!nb(n)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(n)){const i=dc(n);throw i==="an object"?e.ha(t+" a custom object"):e.ha(t+" "+i)}}function hh(t,e,n){if((e=st(e))instanceof jo)return e._internalPath;if(typeof e=="string")return tf(t,e);throw ul("Field path arguments must be of type string or ",t,!1,void 0,n)}const eR=new RegExp("[~\\*/\\[\\]]");function tf(t,e,n){if(e.search(eR)>=0)throw ul(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new jo(...e.split("."))._internalPath}catch{throw ul(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function ul(t,e,n,i,s){const r=i&&!i.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(r||o)&&(l+=" (found",r&&(l+=` in field ${i}`),o&&(l+=` in document ${s}`),l+=")"),new G(P.INVALID_ARGUMENT,a+t+l)}function ib(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sb{constructor(e,n,i,s,r){this._firestore=e,this._userDataWriter=n,this._key=i,this._document=s,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new kt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new tR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(nf("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class tR extends sb{data(){return super.data()}}function nf(t,e){return typeof e=="string"?tf(t,e):e instanceof jo?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rb(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new G(P.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class nR{}function iR(t,...e){for(const n of e)t=n._apply(t);return t}class sR extends nR{constructor(e,n,i){super(),this.ma=e,this.ga=n,this.ya=i,this.type="where"}_apply(e){const n=gc(e.firestore),i=function(s,r,o,a,l,c,u){let d;if(l.isKeyField()){if(c==="array-contains"||c==="array-contains-any")throw new G(P.INVALID_ARGUMENT,`Invalid Query. You can't perform '${c}' queries on documentId().`);if(c==="in"||c==="not-in"){Qm(u,c);const f=[];for(const m of u)f.push(Gm(a,s,m));d={arrayValue:{values:f}}}else d=Gm(a,s,u)}else c!=="in"&&c!=="not-in"&&c!=="array-contains-any"||Qm(u,c),d=Zq(o,r,u,c==="in"||c==="not-in");const h=Rt.create(l,c,d);return function(f,m){if(m.dt()){const w=ow(f);if(w!==null&&!w.isEqual(m.field))throw new G(P.INVALID_ARGUMENT,`Invalid query. All where filters with an inequality (<, <=, !=, not-in, >, or >=) must be on the same field. But you have inequality filters on '${w.toString()}' and '${m.field.toString()}'`);const b=rw(f);b!==null&&oR(f,m.field,b)}const y=function(w,b){for(const v of w.filters)if(b.indexOf(v.op)>=0)return v.op;return null}(f,function(w){switch(w){case"!=":return["!=","not-in"];case"array-contains":return["array-contains","array-contains-any","not-in"];case"in":return["array-contains-any","in","not-in"];case"array-contains-any":return["array-contains","array-contains-any","in","not-in"];case"not-in":return["array-contains","array-contains-any","in","not-in","!="];default:return[]}}(m.op));if(y!==null)throw y===m.op?new G(P.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${m.op.toString()}' filter.`):new G(P.INVALID_ARGUMENT,`Invalid query. You cannot use '${m.op.toString()}' filters with '${y.toString()}' filters.`)}(s,h),h}(e._query,"where",n,e.firestore._databaseId,this.ma,this.ga,this.ya);return new vr(e.firestore,e.converter,function(s,r){const o=s.filters.concat([r]);return new Fo(s.path,s.collectionGroup,s.explicitOrderBy.slice(),o,s.limit,s.limitType,s.startAt,s.endAt)}(e._query,i))}}function rR(t,e,n){const i=e,s=nf("where",t);return new sR(s,i,n)}function Gm(t,e,n){if(typeof(n=st(n))=="string"){if(n==="")throw new G(P.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!aw(e)&&n.indexOf("/")!==-1)throw new G(P.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const i=e.path.child(Ve.fromString(n));if(!se.isDocumentKey(i))throw new G(P.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return bm(t,new se(i))}if(n instanceof kt)return bm(t,n._key);throw new G(P.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${dc(n)}.`)}function Qm(t,e){if(!Array.isArray(t)||t.length===0)throw new G(P.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`);if(t.length>10)throw new G(P.INVALID_ARGUMENT,`Invalid Query. '${e.toString()}' filters support a maximum of 10 elements in the value array.`)}function oR(t,e,n){if(!n.isEqual(e))throw new G(P.INVALID_ARGUMENT,`Invalid query. You have a where filter with an inequality (<, <=, !=, not-in, >, or >=) on field '${e.toString()}' and so you must also use '${e.toString()}' as your first argument to orderBy(), but your first orderBy() is on field '${n.toString()}' instead.`)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aR{convertValue(e,n="none"){switch(us(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Js(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 10:return this.convertObject(e.mapValue,n);default:throw he()}}convertObject(e,n){const i={};return ps(e.fields,(s,r)=>{i[s]=this.convertValue(r,n)}),i}convertGeoPoint(e){return new Jd(Ke(e.latitude),Ke(e.longitude))}convertArray(e,n){return(e.values||[]).map(i=>this.convertValue(i,n))}convertServerTimestamp(e,n){switch(n){case"previous":const i=tw(e);return i==null?null:this.convertValue(i,n);case"estimate":return this.convertTimestamp(fo(e));default:return null}}convertTimestamp(e){const n=Ci(e);return new Xe(n.seconds,n.nanos)}convertDocumentKey(e,n){const i=Ve.fromString(e);Me(qw(i));const s=new nw(i.get(1),i.get(3)),r=new se(i.popFirst(5));return s.isEqual(n)||Dn(`Document ${r} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ob(t,e,n){let i;return i=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rr{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class ab extends sb{constructor(e,n,i,s,r,o){super(e,n,i,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new xa(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const i=this._document.data.field(nf("DocumentSnapshot.get",e));if(i!==null)return this._userDataWriter.convertValue(i,n.serverTimestamps)}}}class xa extends ab{data(e={}){return super.data(e)}}class lb{constructor(e,n,i,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new Rr(s.hasPendingWrites,s.fromCache),this.query=i}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(i=>{e.call(n,new xa(this._firestore,this._userDataWriter,i.key,i,new Rr(this._snapshot.mutatedKeys.has(i.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new G(P.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let r=0;return i._snapshot.docChanges.map(o=>({type:"added",doc:new xa(i._firestore,i._userDataWriter,o.doc.key,o.doc,new Rr(i._snapshot.mutatedKeys.has(o.doc.key),i._snapshot.fromCache),i.query.converter),oldIndex:-1,newIndex:r++}))}{let r=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(o=>s||o.type!==3).map(o=>{const a=new xa(i._firestore,i._userDataWriter,o.doc.key,o.doc,new Rr(i._snapshot.mutatedKeys.has(o.doc.key),i._snapshot.fromCache),i.query.converter);let l=-1,c=-1;return o.type!==0&&(l=r.indexOf(o.doc.key),r=r.delete(o.doc.key)),o.type!==1&&(r=r.add(o.doc),c=r.indexOf(o.doc.key)),{type:lR(o.type),doc:a,oldIndex:l,newIndex:c}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function lR(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return he()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cb(t){t=Dt(t,kt);const e=Dt(t.firestore,Vn);return Bq(pc(e),t._key).then(n=>ub(e,t,n))}class sf extends aR{constructor(e){super(),this.firestore=e}convertBytes(e){return new sr(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new kt(this.firestore,null,n)}}function cR(t){t=Dt(t,vr);const e=Dt(t.firestore,Vn),n=pc(e),i=new sf(e);return rb(t._query),Hq(n,t._query).then(s=>new lb(e,i,t,s))}function yo(t,e,n){t=Dt(t,kt);const i=Dt(t.firestore,Vn),s=ob(t.converter,e,n);return yc(i,[Zw(gc(i),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,Xt.none())])}function rf(t,e,n,...i){t=Dt(t,kt);const s=Dt(t.firestore,Vn),r=gc(s);let o;return o=typeof(e=st(e))=="string"||e instanceof jo?Jq(r,"updateDoc",t._key,e,n,i):Xq(r,"updateDoc",t._key,e),yc(s,[o.toMutation(t._key,Xt.exists(!0))])}function aM(t){return yc(Dt(t.firestore,Vn),[new Nd(t._key,Xt.none())])}function lM(t,e){const n=Dt(t.firestore,Vn),i=Tt(t),s=ob(t.converter,e);return yc(n,[Zw(gc(t.firestore),"addDoc",i._key,s,t.converter!==null,{}).toMutation(i._key,Xt.exists(!1))]).then(()=>i)}function of(t,...e){var n,i,s;t=st(t);let r={includeMetadataChanges:!1},o=0;typeof e[o]!="object"||Km(e[o])||(r=e[o],o++);const a={includeMetadataChanges:r.includeMetadataChanges};if(Km(e[o])){const d=e[o];e[o]=(n=d.next)===null||n===void 0?void 0:n.bind(d),e[o+1]=(i=d.error)===null||i===void 0?void 0:i.bind(d),e[o+2]=(s=d.complete)===null||s===void 0?void 0:s.bind(d)}let l,c,u;if(t instanceof kt)c=Dt(t.firestore,Vn),u=ic(t._key.path),l={next:d=>{e[o]&&e[o](ub(c,t,d))},error:e[o+1],complete:e[o+2]};else{const d=Dt(t,vr);c=Dt(d.firestore,Vn),u=d._query;const h=new sf(c);l={next:f=>{e[o]&&e[o](new lb(c,h,d,f))},error:e[o+1],complete:e[o+2]},rb(t._query)}return function(d,h,f,m){const y=new Xd(m),w=new Qd(h,y,f);return d.asyncQueue.enqueueAndForget(async()=>Wd(await cl(d),w)),()=>{y.bc(),d.asyncQueue.enqueueAndForget(async()=>Kd(await cl(d),w))}}(pc(c),u,a,l)}function yc(t,e){return function(n,i){const s=new xn;return n.asyncQueue.enqueueAndForget(async()=>Tq(await Uq(n),i,s)),s.promise}(pc(t),e)}function ub(t,e,n){const i=n.docs.get(e._key),s=new sf(t);return new ab(t,s,e._key,i,new Rr(n.hasPendingWrites,n.fromCache),e.converter)}function cM(){return new Zd("serverTimestamp")}function hb(...t){return new Gq("arrayUnion",t)}function uM(...t){return new Qq("arrayRemove",t)}function hl(t){return new Yq("increment",t)}(function(t,e=!0){(function(n){pr=n})(Co),Gs(new os("firestore",(n,{instanceIdentifier:i,options:s})=>{const r=n.getProvider("app").getImmediate(),o=new Vn(new pA(n.getProvider("auth-internal")),new yA(n.getProvider("app-check-internal")),function(a,l){if(!Object.prototype.hasOwnProperty.apply(a.options,["projectId"]))throw new G(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new nw(a.options.projectId,l)}(r,i),r);return s=Object.assign({useFetchStreams:e},s),o._setSettings(s),o},"PUBLIC").setMultipleInstances(!0)),_i(gm,"3.6.0",t),_i(gm,"3.6.0","esm2017")})();const db={0:"",1:"mundano-no-text-banner-icon.png",2:"recruta-no-text-banner-icon.png",3:"operador-no-text-banner-icon.png",4:"agente-especial-no-text-banner-icon.png",5:"agente-de-elite-no-text-banner-icon.png",6:"parceiro-no-text-banner.webp",7:"equipe-no-text-banner.webp"},hM={0:"Nenhuma",1:"Mundano",2:"Recruta",3:"Operador",4:"Agente Especial",5:"Agente de Elite",6:"Parceiro",7:"Equipe"},Nt={mundano:"#FFFFFF",recruta:"#006BB8",operador:"#2EA802",agenteEspecial:"#BFB200",agenteElite:"#CF0078",parceiro:"#00cba8",equipe:"#7a1fa9"},_c=["Guilda CRIS no Portal RPG!","Marcas Fragmentadas está no CRIS!","@ArquivosConfidenciais vazados no cris!","O @CultodaCriacao chegou no CRIS!","Novas armas chegaram no CRIS!","A @TocaDosMonstros esta no CRIS!","Criaturas invadem o CRIS!"],ys=t=>(Si("data-v-bd6683af"),t=t(),Ai(),t),uR={class:"header"},hR={class:"header-content"},dR=["onMouseup"],fR=ys(()=>C("img",{class:"cris-icon",src:ny,alt:"cris icon"},null,-1)),pR=ys(()=>C("img",{class:"cris-text",src:iy,alt:"cris logo"},null,-1)),mR=[fR,pR],gR={key:0,class:"nav-container"},vR=ys(()=>C("a",{class:"nav-link",href:"/__cris/patente",target:"_blank"}," Patente ",-1)),yR={key:1},_R={key:0,class:"nav-end-container"},wR={key:1,class:"nav-end-container"},bR=["src"],ER={id:"user-button",class:"profile-picture-container"},TR=["src"],IR=ys(()=>C("div",{class:"header-line"},null,-1)),CR={key:0,class:"notification-number"},kR={class:"dropdown-buttons-container"},SR=ys(()=>C("img",{class:"icon",src:sy,alt:"ver perfil"},null,-1)),AR=ys(()=>C("img",{class:"icon",src:ry,alt:"notificações"},null,-1)),xR={key:0,class:"notification-number-button"},qR=ys(()=>C("img",{class:"icon",src:oy,alt:"logout"},null,-1)),RR=Ye({__name:"HeaderDesktopView",emits:["handleOpenNotificationsModal"],setup(t,{emit:e}){Ol(q=>({"1ee55b06":_.value}));const n=jn(),i=Wn(),s=Gh(),r=ur(),o=ie(!1),a=ie(!0),l=ie(),c=ie(),u=ie(!1),d=ie(null);Ha(d,q=>{q.target&&q.target.id==="user-button"||(u.value=!1)});const h=e,f=()=>{const q=new Ut;q.setCustomParameters({prompt:"select_account"}),ro(n,q)},m=()=>{l.value&&(u.value=!1,s.push({name:"user-profile",params:{id:l.value.uid}}))},y=()=>{My(n),u.value=!1,s.push({name:"home"})},w=()=>{u.value=!1,h("handleOpenNotificationsModal")},b=q=>{if(a.value)return;const D=new Ut;D.setCustomParameters({prompt:"select_account"}),ro(n,D).then(()=>{s.push({name:q})})},v=()=>{const q=s.resolve({name:"home"});window.open(q.href,"_blank")};ln(()=>{hr(n,async q=>{q?(o.value=!0,c.value=of(Tt(i,"users",q.uid),D=>{D.data()&&(l.value=D.data())})):o.value=!1,a.value=!1})}),cr(()=>{c.value&&c.value()});const E=q=>!!r.path.includes(q),_=ve(()=>{if(l.value)return l.value.tier===1?Nt.mundano:l.value.tier===2?Nt.recruta:l.value.tier===3?Nt.operador:l.value.tier===4?Nt.agenteEspecial:l.value.tier===5?Nt.agenteElite:l.value.tier===6?Nt.parceiro:l.value.tier===7?Nt.equipe:"transparent"}),x=ve(()=>{if(!l.value)return 0;let q=l.value.notifications;return q||(q=[]),_c.length-q.length});return(q,D)=>{var M,z;const T=Pn("router-link");return L(),W(He,null,[C("div",uR,[C("div",hR,[C("div",{class:"logo",onClick:D[0]||(D[0]=Z=>q.$router.push({name:"home"})),onMouseup:Kt(v,["middle"]),onMousedown:D[1]||(D[1]=Kt(()=>{},["middle","prevent","stop"]))},mR,40,dR),a.value?De("",!0):(L(),W("div",gR,[o.value?(L(),Pe(T,{key:0,class:Le(["nav-link",{"link-border":E("agente")}]),to:{name:"character-list"}},{default:ze(()=>[ht(" Agentes ")]),_:1},8,["class"])):(L(),W("div",{key:1,class:Le(["nav-link",{"link-border":E("agente")}]),onClick:D[2]||(D[2]=Z=>b("character-list"))}," Agentes ",2)),o.value?(L(),Pe(T,{key:2,class:Le(["nav-link",{"link-border":E("campanha")||E("escudo")}]),to:{name:"campaigns-list"}},{default:ze(()=>[ht(" Campanhas ")]),_:1},8,["class"])):(L(),W("div",{key:3,class:Le(["nav-link",{"link-border":E("campanha")||E("escudo")}]),onClick:D[3]||(D[3]=Z=>b("campaigns-list"))}," Campanhas ",2)),o.value?(L(),Pe(T,{key:4,class:Le(["nav-link",{"link-border":E("ameaca")}]),to:{name:"creatures-list"}},{default:ze(()=>[ht(" Ameaças ")]),_:1},8,["class"])):(L(),W("div",{key:5,class:Le(["nav-link",{"link-border":E("campanha")||E("escudo")}]),onClick:D[4]||(D[4]=Z=>b("creatures-list"))}," Ameaças ",2)),o.value?(L(),Pe(T,{key:6,class:Le(["nav-link",{"link-border":E("homebrew")}]),to:{name:"homebrews-list"}},{default:ze(()=>[ht(" Homebrew ")]),_:1},8,["class"])):(L(),W("div",{key:7,class:Le(["nav-link",{"link-border":E("homebrew")}]),onClick:D[5]||(D[5]=Z=>b("/homebrews"))}," Homebrew ",2)),vR])),a.value?De("",!0):(L(),W("div",yR,[o.value?(L(),W("div",wR,[l.value?(L(),W("button",{key:0,id:"user-button",class:"user-button",onClick:D[6]||(D[6]=Z=>u.value=!u.value)},[l.value.tier>0?(L(),W("img",{key:0,id:"user-button",class:"tier-picture",src:`/img/${Pt(db)[l.value.tier]}`,alt:"banner"},null,8,bR)):De("",!0),C("div",ER,[C("img",{id:"user-button",class:"profile-picture",src:((M=l.value)==null?void 0:M.pictureURL)||((z=Pt(n).currentUser)==null?void 0:z.photoURL)||"../assets/blank-profile-picture.png",alt:"foto agente"},null,8,TR)])])):De("",!0)])):(L(),W("div",_R,[C("button",{class:"button-primary login-button",onClick:f}," LOGIN ")]))]))])]),IR,x.value>0?(L(),W("div",CR,pi(x.value),1)):De("",!0),ye(Ti,{name:"settings"},{default:ze(()=>[u.value?(L(),W("div",{key:0,ref_key:"dropdown",ref:d,class:"dropdown-container"},[C("div",kR,[C("div",{class:"button-container",onClick:m},[SR,C("button",{class:"button-naked dropdown-action-button",onClick:m}," Ver Perfil ")]),C("div",{class:"button-container",onClick:w},[AR,C("button",{class:"button-naked dropdown-action-button",onClick:w}," Notificações "),x.value>0?(L(),W("div",xR,pi(x.value),1)):De("",!0)]),C("div",{class:"button-container",onClick:y},[qR,C("button",{class:"button-naked dropdown-action-button",onClick:y}," Desconectar ")])])],512)):De("",!0)]),_:1})],64)}}}),mt=(t,e)=>{const n=t.__vccOpts||t;for(const[i,s]of e)n[i]=s;return n},PR=mt(RR,[["__scopeId","data-v-bd6683af"]]),OR="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwAQAAAAB/ecQqAAAAAnRSTlMAAHaTzTgAAAAWSURBVHgBY6AFYP4PBAewUoPbFMoBAE11OPW6yVcZAAAAAElFTkSuQmCC",wc="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20height='24px'%20viewBox='0%200%2024%2024'%20width='24px'%20fill='%23FFFFFF'%3e%3cpath%20d='M0%200h24v24H0V0z'%20fill='none'/%3e%3cpath%20d='M19%206.41L17.59%205%2012%2010.59%206.41%205%205%206.41%2010.59%2012%205%2017.59%206.41%2019%2012%2013.41%2017.59%2019%2019%2017.59%2013.41%2012%2019%206.41z'/%3e%3c/svg%3e",fb="/assets/discord-icon-8DNfz9TA.png",pb="/assets/twitter-icon-aO3qts0R.png",mb="/assets/twitch-icon-BrV9MfMk.png",Pi=t=>(Si("data-v-7050d48c"),t=t(),Ai(),t),LR={key:0,class:"header-closed"},NR=Pi(()=>C("img",{class:"open-header-img",src:OR,alt:"fechar"},null,-1)),DR=[NR],MR={key:0,class:"notification-number"},$R={class:"header"},VR={class:"header-row"},FR=Pi(()=>C("img",{src:wc,alt:"fechar"},null,-1)),UR=[FR],BR={key:0},HR={key:1},zR=["src"],jR={id:"user-button",class:"profile-picture-container"},WR=["src"],KR={key:1,class:"notification-number-button"},GR={class:"dropdown-buttons-container"},QR=Pi(()=>C("img",{class:"icon",src:sy,alt:"ver perfil"},null,-1)),YR=Pi(()=>C("img",{class:"icon",src:ry,alt:"notificações"},null,-1)),XR={key:0,class:"notification-number-button-2"},JR=Pi(()=>C("img",{class:"icon",src:oy,alt:"logout"},null,-1)),ZR=Pi(()=>C("img",{class:"cris-icon",src:ny,alt:"cris icon"},null,-1)),eP=Pi(()=>C("img",{class:"cris-text",src:iy,alt:"cris logo"},null,-1)),tP=[ZR,eP],nP={key:0,class:"nav-container"},iP=Jt('<div class="icon-links-container" data-v-7050d48c><a class="link" href="https://discord.gg/c-r-i-s-ordem-paranormal-1024034430169395292" target="_blank" data-v-7050d48c><img class="icon" src="'+fb+'" alt="discord" data-v-7050d48c></a><a class="link" href="https://twitter.com/CrisOrdemPrnml" target="_blank" data-v-7050d48c><img class="icon" src="'+pb+'" alt="twitter" data-v-7050d48c></a><a class="link" href="https://www.twitch.tv/powered_by_soul" target="_blank" data-v-7050d48c><img class="icon" src="'+mb+'" alt="twitch" data-v-7050d48c></a></div>',1),sP=Pi(()=>C("div",{class:"header-line"},null,-1)),rP=Ye({__name:"HeaderMobileView",emits:["handleOpenNotificationsModal"],setup(t,{emit:e}){Ol(T=>({"33d7aeda":q.value}));const n=jn(),i=Wn(),s=Gh(),r=ur(),o=ie(!1),a=ie(!0),l=ie(!1),c=ie(null),u=ie(),d=ie(),h=ie(!1),f=ie(null);Ha(f,T=>{T.target&&T.target.id==="user-button"||(h.value=!1)});const m=e,y=()=>{const T=new Ut;T.setCustomParameters({prompt:"select_account"}),ro(n,T)},w=()=>{var T;u.value&&(h.value=!1,l.value=!1,s.push({name:"user-profile",params:{id:(T=u.value)==null?void 0:T.uid}}))},b=()=>{My(n),h.value=!1,l.value=!1,s.push({name:"home"})},v=()=>{h.value=!1,l.value=!1,m("handleOpenNotificationsModal")},E=()=>{l.value=!1,s.push({name:"home"})},_=T=>{if(a.value)return;const M=new Ut;M.setCustomParameters({prompt:"select_account"}),ro(n,M).then(()=>{l.value=!l.value,s.push({name:T})})};ln(()=>{hr(n,async T=>{T?(o.value=!0,d.value=of(Tt(i,"users",T.uid),M=>{M.data()&&(u.value=M.data())})):o.value=!1,a.value=!1})}),cr(()=>{d.value&&d.value()}),Ha(c,()=>l.value=!l.value);const x=T=>!!r.path.includes(T),q=ve(()=>{if(u.value)return u.value.tier===1?Nt.mundano:u.value.tier===2?Nt.recruta:u.value.tier===3?Nt.operador:u.value.tier===4?Nt.agenteEspecial:u.value.tier===5?Nt.agenteElite:u.value.tier===6?Nt.parceiro:u.value.tier===7?Nt.equipe:"transparent"}),D=ve(()=>{if(!u.value)return 0;let T=u.value.notifications;return T||(T=[]),_c.length-T.length});return(T,M)=>{var Z,j;const z=Pn("router-link");return l.value?(L(),W("div",{key:1,ref_key:"menuRef",ref:c},[C("div",$R,[C("div",VR,[C("button",{class:"close-header-button button-naked",onClick:M[1]||(M[1]=oe=>l.value=!l.value)},UR),C("div",null,[o.value?(L(),W("div",HR,[u.value?(L(),W("button",{key:0,id:"user-button",class:"user-button",onClick:M[2]||(M[2]=oe=>h.value=!h.value)},[u.value.tier>0?(L(),W("img",{key:0,id:"user-button",class:"tier-picture",src:`/img/${Pt(db)[u.value.tier]}`,alt:"banner"},null,8,zR)):De("",!0),C("div",jR,[C("img",{id:"user-button",class:"profile-picture",src:((Z=u.value)==null?void 0:Z.pictureURL)||((j=Pt(n).currentUser)==null?void 0:j.photoURL)||"../assets/blank-profile-picture.png",alt:"foto agente"},null,8,WR)])])):De("",!0),l.value&&D.value>0?(L(),W("div",KR,pi(D.value),1)):De("",!0),ye(Ti,{name:"settings"},{default:ze(()=>[h.value?(L(),W("div",{key:0,ref_key:"dropdown",ref:f,class:"dropdown-container"},[C("div",GR,[C("div",{class:"button-container",onClick:w},[QR,C("button",{class:"button-naked dropdown-action-button",onClick:w}," Ver Perfil ")]),C("div",{class:"button-container",onClick:v},[YR,C("button",{class:"button-naked dropdown-action-button",onClick:v}," Notificações "),D.value>0?(L(),W("div",XR,pi(D.value),1)):De("",!0)]),C("div",{class:"button-container",onClick:b},[JR,C("button",{class:"button-naked dropdown-action-button",onClick:b}," Desconectar ")])])],512)):De("",!0)]),_:1})])):(L(),W("div",BR,[C("button",{class:"button-primary login-button",onClick:y}," LOGIN ")]))])]),C("div",{class:"logo",onClick:E},tP),a.value?De("",!0):(L(),W("div",nP,[o.value?(L(),Pe(z,{key:0,class:Le(["nav-link",{"link-border":x("agente")}]),to:{name:"character-list"},onClick:M[3]||(M[3]=oe=>l.value=!l.value)},{default:ze(()=>[ht(" Agentes ")]),_:1},8,["class"])):(L(),W("div",{key:1,class:Le(["nav-link",{"link-border":x("agente")}]),onClick:M[4]||(M[4]=oe=>_("character-list"))}," Agentes ",2)),o.value?(L(),Pe(z,{key:2,class:Le(["nav-link",{"link-border":x("campanha")||x("escudo")}]),to:{name:"campaigns-list"},onClick:M[5]||(M[5]=oe=>l.value=!l.value)},{default:ze(()=>[ht(" Campanhas ")]),_:1},8,["class"])):(L(),W("div",{key:3,class:Le(["nav-link",{"link-border":x("campanha")||x("escudo")}]),onClick:M[6]||(M[6]=oe=>_("campaigns-list"))}," Campanhas ",2)),o.value?(L(),Pe(z,{key:4,class:Le(["nav-link",{"link-border":x("ameaca")}]),to:{name:"creatures-list"},onClick:M[7]||(M[7]=oe=>l.value=!l.value)},{default:ze(()=>[ht(" Ameaças ")]),_:1},8,["class"])):(L(),W("div",{key:5,class:Le(["nav-link",{"link-border":x("campanha")||x("escudo")}]),onClick:M[8]||(M[8]=oe=>_("creatures-list"))}," Ameaças ",2)),o.value?(L(),Pe(z,{key:6,class:Le(["nav-link",{"link-border":x("homebrew")}]),to:{name:"homebrews-list"},onClick:M[9]||(M[9]=oe=>l.value=!l.value)},{default:ze(()=>[ht(" Homebrew ")]),_:1},8,["class"])):(L(),W("div",{key:7,class:Le(["nav-link",{"link-border":x("homebrew")}]),onClick:M[10]||(M[10]=oe=>_("homebrew-list"))}," Homebrew ",2)),C("a",{class:"nav-link",href:"/__cris/patente",target:"_blank",onClick:M[11]||(M[11]=oe=>l.value=!l.value)}," Patente ")])),iP]),sP],512)):(L(),W("div",LR,[C("button",{class:"open-header-button button-naked",onClick:M[0]||(M[0]=oe=>l.value=!l.value)},DR),D.value>0?(L(),W("div",MR,pi(D.value),1)):De("",!0)]))}}}),oP=mt(rP,[["__scopeId","data-v-7050d48c"]]),aP="/assets/culto-da-criaca-update-T7_fJaPU.webp",lP={},cP={class:"notification-container"},uP=Jt('<div class="title" data-v-b289fa2f> O @CultodaCriacao chegou no CRIS! </div><div class="img-container" data-v-b289fa2f><a href="https://x.com/CrisOrdemPrnml/status/1828191374245798113" target="_blank" data-v-b289fa2f><img class="img" src="'+aP+'" alt="O Culto da Criação chegou no CRIS!" data-v-b289fa2f></a></div><div class="content" data-v-b289fa2f> Um novo culto está no CRIS! E com eles vem uma nova onda de criaturas para vocês enfrentarem! </div><div class="link" data-v-b289fa2f><a class="link" href="https://x.com/CrisOrdemPrnml/status/1828191374245798113" target="_blank" data-v-b289fa2f> Confira mais aqui! </a></div>',4),hP=[uP];function dP(t,e){return L(),W("div",cP,hP)}const gb=mt(lP,[["render",dP],["__scopeId","data-v-b289fa2f"]]),fP="/assets/novas-armas-update-hJoHQ5qQ.webp",pP={},mP={class:"notification-container"},gP=Jt('<div class="title" data-v-548e8bcf> Novas armas chegaram no CRIS! </div><div class="img-container" data-v-548e8bcf><a href="https://x.com/CrisOrdemPrnml/status/1827105984751317480" target="_blank" data-v-548e8bcf><img class="img" src="'+fP+'" alt="Novas armas chegaram no CRIS" data-v-548e8bcf></a></div><div class="content" data-v-548e8bcf> Chegou um carregamento inteiro de novas armas no CRIS para vocês estarem ainda mais preparados contra o Outro Lado! Entregues especialmente por @Duhgetsu e @VittoriHanzo Agora é as criaturas que irão sentir medo! </div><div class="link" data-v-548e8bcf><a class="link" href="https://x.com/CrisOrdemPrnml/status/1827105984751317480" target="_blank" data-v-548e8bcf> Veja mais aqui! </a></div>',4),vP=[gP];function yP(t,e){return L(),W("div",mP,vP)}const vb=mt(pP,[["render",yP],["__scopeId","data-v-548e8bcf"]]),_P="/assets/toca-dos-monstros-no-cris-_HMaLMXq.webp",wP={},bP={class:"notification-container"},EP=Jt('<div class="title" data-v-2c46e017> A @TocaDosMonstros esta no CRIS! </div><div class="img-container" data-v-2c46e017><a href="https://x.com/CrisOrdemPrnml/status/1826042027274023302" target="_blank" data-v-2c46e017><img class="img" src="'+_P+'" alt="Toca dos Monstros no CRIS" data-v-2c46e017></a></div><div class="content" data-v-2c46e017> Novos conteúdos gratuitos foram adicionados no CRIS pela Toca dos Monstros! </div><div class="link" data-v-2c46e017><a class="link" href="https://x.com/CrisOrdemPrnml/status/1826042027274023302" target="_blank" data-v-2c46e017> Confira as novidades aqui! </a></div>',4),TP=[EP];function IP(t,e){return L(),W("div",bP,TP)}const yb=mt(wP,[["render",IP],["__scopeId","data-v-2c46e017"]]),CP="/assets/criaturas-invadem-o-cris-BdE3EVQC.webp",kP={},SP={class:"notification-container"},AP=Jt('<div class="title" data-v-906deac0> Novas funcionalidades! </div><div class="img-container" data-v-906deac0><a href="https://x.com/CrisOrdemPrnml/status/1822074146169213164" target="_blank" data-v-906deac0><img class="img" src="'+CP+'" alt="Criaturas invadem o CRIS!" data-v-906deac0></a></div><div class="content" data-v-906deac0> Criaturas invadem o CRIS! Chamando TODOS os agentes da Ordem! Uma nova onda de atualizações chegou! Além de funcionalidades para fichas de ameaça e combate em campanha, chegaram muitas metas do Catarse também! </div><div class="link" data-v-906deac0><a class="link" href="https://x.com/CrisOrdemPrnml/status/1822074146169213164" target="_blank" data-v-906deac0> Veja a lista completa aqui! </a></div>',4),xP=[AP];function qP(t,e){return L(),W("div",SP,xP)}const _b=mt(kP,[["render",qP],["__scopeId","data-v-906deac0"]]),RP="/assets/arquivos-confidenciais-update-hWnppyUw.webp",PP={},OP={class:"notification-container"},LP=Jt('<div class="title" data-v-455461bb> @ArquivosConfidenciais vazados no cris! </div><div class="img-container" data-v-455461bb><a href="https://x.com/CrisOrdemPrnml/status/1828578173543420176" target="_blank" data-v-455461bb><img class="img" src="'+RP+'" alt="@ArquivosConfidenciais vazados no cris!" data-v-455461bb></a></div><div class="content" data-v-455461bb> Recentemente encontramos arquivos ultra secretos dentro do CRIS! O conteúdo deles ainda é um mistério. Por isso estamos convocando nosso melhores agentes para investigar! </div><div class="link" data-v-455461bb><a class="link" href="https://x.com/CrisOrdemPrnml/status/1828578173543420176" target="_blank" data-v-455461bb> Veja mais aqui! </a></div>',4),NP=[LP];function DP(t,e){return L(),W("div",OP,NP)}const wb=mt(PP,[["render",DP],["__scopeId","data-v-455461bb"]]),MP="/assets/marcas-fragmentadas-anuncio-4Vy1j3wT.webp",$P={},VP={class:"notification-container"},FP=Jt('<div class="title" data-v-a2bff56e> Marcas Fragmentadas está no CRIS! </div><div class="img-container" data-v-a2bff56e><a href="https://x.com/CrisOrdemPrnml/status/1828935446199505368" target="_blank" data-v-a2bff56e><img class="img" src="'+MP+'" alt="Marcas Fragmentadas está no CRIS!" data-v-a2bff56e></a></div><div class="content" data-v-a2bff56e> O suplemento feito de fã para fã chegou no CRIS! Idealizado por GGTonho, Bif e Sir Crazy trazendo muitos conteúdos novos para vocês utilizarem no site! </div><div class="link" data-v-a2bff56e><a class="link" href="https://x.com/CrisOrdemPrnml/status/1828935446199505368" target="_blank" data-v-a2bff56e> Veja mais aqui! </a></div>',4),UP=[FP];function BP(t,e){return L(),W("div",VP,UP)}const bb=mt($P,[["render",BP],["__scopeId","data-v-a2bff56e"]]),HP="/img/banner-cris-no-portal-landing-page-mobile.webp",zP={},jP={class:"notification-container"},WP=Jt('<div class="title" data-v-12293095> Guilda C.R.I.S. no Portal RPG! </div><div class="img-container" data-v-12293095><a href="https://x.com/CrisOrdemPrnml/status/1851745019503280426" target="_blank" data-v-12293095><img class="img" src="'+HP+'" alt="Criaturas invadem o CRIS!" data-v-12293095></a></div><div class="content" data-v-12293095> Criamos nossa Guilda no Portal RPG! Entre agora para receber skins exclusivas! </div><div class="link" data-v-12293095><a class="link" href="https://x.com/CrisOrdemPrnml/status/1851745019503280426" target="_blank" data-v-12293095> Veja mais aqui! </a></div>',4),KP=[WP];function GP(t,e){return L(),W("div",jP,KP)}const QP=mt(zP,[["render",GP],["__scopeId","data-v-12293095"]]),Eb=t=>(Si("data-v-0a689403"),t=t(),Ai(),t),YP={class:"notification-modal-content"},XP={class:"notification-modal-header"},JP=Eb(()=>C("img",{class:"close-icon",src:wc,alt:"fechar"},null,-1)),ZP=[JP],eO={class:"notification-modal-body"},tO={class:"notifications-container"},nO=Eb(()=>C("div",{class:"title"}," Novidades ",-1)),iO={class:"notification-list"},sO=["onClick"],rO={key:0,class:"notification-number"},oO={class:"current-notification"},aO=Ye({__name:"DesktopNotifications",props:{user:{}},emits:["handleCloseModal"],setup(t){const e=t,n=ie(0),i=jn(),s=Wn(),r=[QP,bb,wb,gb,vb,yb,_b],o=(l,c)=>{i.currentUser&&(n.value=c,rf(Tt(s,"users",i.currentUser.uid),{notifications:hb(l)}))},a=l=>e.user.notifications?!e.user.notifications.includes(l):!0;return(l,c)=>(L(),W("div",YP,[C("div",XP,[C("button",{class:"button-naked",onClick:c[0]||(c[0]=u=>l.$emit("handleCloseModal"))},ZP)]),C("div",eO,[C("div",tO,[nO,C("div",iO,[(L(!0),W(He,null,Bs(Pt(_c),(u,d)=>(L(),W("div",{key:d},[C("button",{class:"notification-button",onClick:h=>o(u,d)},[ht(pi(u)+" ",1),a(u)?(L(),W("div",rO)):De("",!0)],8,sO)]))),128))])]),C("div",oO,[(L(),Pe(_v,null,[(L(),Pe($a(r[n.value])))],1024))])])]))}}),lO=mt(aO,[["__scopeId","data-v-0a689403"]]),Tb=t=>(Si("data-v-8966090a"),t=t(),Ai(),t),cO={class:"notification-modal-content"},uO={class:"notification-modal-header"},hO=Tb(()=>C("img",{class:"close-icon",src:wc,alt:"fechar"},null,-1)),dO=[hO],fO={class:"notification-modal-body"},pO=Tb(()=>C("div",{class:"title"}," Novidades ",-1)),mO={key:0,class:"notifications-container"},gO={class:"notification-list"},vO={class:"notification-list"},yO=["onClick"],_O={key:0,class:"notification-number"},wO={key:1,class:"current-notification"},bO=Ye({__name:"MobileNotifications",props:{user:{}},emits:["handleCloseModal"],setup(t){const e=t,n=ie(!1),i=ie(0),s=jn(),r=Wn(),o=[bb,wb,gb,vb,yb,_b],a=(u,d)=>{s.currentUser&&(i.value=d,rf(Tt(r,"users",s.currentUser.uid),{notifications:hb(u)}))},l=(u,d)=>{n.value=!0,a(u,d)},c=u=>e.user.notifications?!e.user.notifications.includes(u):!0;return(u,d)=>(L(),W("div",cO,[C("div",uO,[C("button",{class:"button-naked",onClick:d[0]||(d[0]=h=>u.$emit("handleCloseModal"))},dO)]),C("div",fO,[pO,n.value?(L(),W("div",wO,[C("button",{class:"button-secondary back-button",onClick:d[1]||(d[1]=h=>n.value=!1)}," Voltar "),(L(),Pe(_v,null,[(L(),Pe($a(o[i.value])))],1024))])):(L(),W("div",mO,[C("div",gO,[C("div",vO,[(L(!0),W(He,null,Bs(Pt(_c),(h,f)=>(L(),W("div",{key:f},[C("button",{class:"notification-button",onClick:m=>l(h,f)},[ht(pi(h)+" ",1),c(h)?(L(),W("div",_O)):De("",!0)],8,yO)]))),128))])])]))])]))}}),EO=mt(bO,[["__scopeId","data-v-8966090a"]]),TO={key:0},IO={key:1},CO={key:0,class:"modal-container"},kO={key:2},SO={key:0,class:"modal-container"},AO=Ye({__name:"HeaderView",setup(t){const e=jn(),n=Wn(),i=ur(),{width:s}=ty(),r=ve(()=>i.path),o=ie(null),a=ie(!1),l=ie(),c=ie(),u=ve(()=>!(r.value.toLocaleLowerCase().includes("stream")||r.value.toLocaleLowerCase().includes("invazores")||r.value.toLocaleLowerCase().includes("brutal")||r.value.toLocaleLowerCase().includes("oblivio")||r.value.toLocaleLowerCase().includes("mesa-virtual")));Ha(o,()=>h());const d=()=>{a.value=!0,document.body.classList.add("modal-open")},h=()=>{a.value=!1,document.body.classList.remove("modal-open")},f=ve(()=>s.value>1023);return ln(()=>{hr(e,async m=>{m&&(c.value=of(Tt(n,"users",m.uid),y=>{y.data()&&(l.value=y.data())}))})}),cr(()=>{c.value&&c.value()}),(m,y)=>(L(),W(He,null,[u.value?(L(),W("div",TO,[Pt(s)>=1023?(L(),Pe(PR,{key:0,onHandleOpenNotificationsModal:d})):(L(),Pe(oP,{key:1,onHandleOpenNotificationsModal:d}))])):De("",!0),f.value?(L(),W("div",IO,[ye(Ti,{name:"modal-notification"},{default:ze(()=>[a.value&&l.value?(L(),W("div",CO,[ye(lO,{ref_key:"modal",ref:o,user:l.value,onHandleCloseModal:h},null,8,["user"])])):De("",!0)]),_:1})])):(L(),W("div",kO,[ye(Ti,{name:"modal-notification"},{default:ze(()=>[a.value&&l.value?(L(),W("div",SO,[ye(EO,{ref_key:"modal",ref:o,user:l.value,onHandleCloseModal:h},null,8,["user"])])):De("",!0)]),_:1})]))],64))}}),xO=mt(AO,[["__scopeId","data-v-ef69e4d8"]]),qO=Ye({__name:"DividerView",props:{noMargin:Boolean,whiteColor:Boolean,offWhite:Boolean},setup(t){Ol(i=>({"63538b66":n.value}));const e=t,n=ve(()=>e.whiteColor?"1px solid var(--color-white)":e.offWhite?"1px solid var(--color-off-white)":"1px solid var(--color-primary)");return(i,s)=>(L(),W("div",{class:Le({noMargin:t.noMargin,divider:!t.noMargin})},null,2))}}),RO=mt(qO,[["__scopeId","data-v-04d06b17"]]),af=t=>(Si("data-v-e53567f0"),t=t(),Ai(),t),PO={key:0,class:"footer-container"},OO={class:"footer-wrapper"},LO={class:"footer-links-container"},NO={class:"footer-links-row"},DO=af(()=>C("a",{class:"links",href:"https://jamboeditora.com.br",target:"_blank"}," Compre Ordem Paranormal ",-1)),MO={class:"footer-links-row"},$O=af(()=>C("div",{class:"footer-links-row"},[C("a",{class:"links",href:"https://www.twitch.tv/powered_by_soul",target:"_blank"}," Powered by Soul ")],-1)),VO=Jt('<div class="icon-links-container" data-v-e53567f0><a class="link" href="https://discord.gg/c-r-i-s-ordem-paranormal-1024034430169395292" target="_blank" data-v-e53567f0><img class="icon" src="'+fb+'" alt="discord" data-v-e53567f0></a><a class="link" href="https://twitter.com/CrisOrdemPrnml" target="_blank" data-v-e53567f0><img class="icon" src="'+pb+'" alt="twitter" data-v-e53567f0></a><a class="link" href="https://www.twitch.tv/powered_by_soul" target="_blank" data-v-e53567f0><img class="icon" src="'+mb+'" alt="twitch" data-v-e53567f0></a></div>',1),FO=af(()=>C("div",{class:"footer-text-container"},[C("div",{class:"footer-text"}," Ordem Paranormal é um produto da Jambô Editora e seus respectivos criadores, todos os direitos reservados. "),C("div",{class:"footer-text"}," C.R.I.S. - Ordem Paranormal is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC. ")],-1)),UO=Ye({__name:"FooterView",setup(t){Ol(r=>({"68549f54":s.value}));const e=ur(),n=ve(()=>e.path),i=ve(()=>!(n.value.toLocaleLowerCase().includes("stream")||n.value.toLocaleLowerCase().includes("agente")||n.value.toLocaleLowerCase().includes("escudo-do-mestre")||n.value.toLocaleLowerCase().includes("invazores")||n.value.toLocaleLowerCase().includes("brutal")||n.value.toLocaleLowerCase().includes("oblivio")||n.value.toLocaleLowerCase().includes("mesa-virtual"))),s=ve(()=>e.path==="/"?"0":"2rem");return(r,o)=>{const a=Pn("router-link");return i.value?(L(),W("div",PO,[C("div",OO,[C("div",LO,[C("div",NO,[ye(a,{class:"links",to:"/sobre-o-cris"},{default:ze(()=>[ht(" Sobre o C.R.I.S. ")]),_:1}),DO]),C("div",MO,[ye(a,{class:"links",to:"/creditos-e-contato"},{default:ze(()=>[ht(" Entre em contato ")]),_:1}),ye(a,{class:"links",to:"/politica-de-privacidade"},{default:ze(()=>[ht(" Política de Privacidade ")]),_:1})]),$O]),VO,ye(RO,{"white-color":"","no-margin":"","off-white":""}),FO])])):De("",!0)}}}),BO=mt(UO,[["__scopeId","data-v-e53567f0"]]),HO=[{imgPath:"/img/cris/cris-end-pop-up.webp",imgAlt:"CRIS",adLink:"https://x.com/CrisOrdemPrnml/status/2132948714469605376",adId:"cris"}],zO={key:0,class:"ads-container"},jO=["src","alt"],WO=["src"],KO=5e3,GO=27e5,QO=Ye({__name:"AdsComponent",setup(t){const e=Wn(),n=ie(),i=ur(),s=ve(()=>i.path),r=ie([]),o=HO,a=ie(0),l=ie(!1),c=ie(),u=async(b,v)=>{var T;const E=Tt(e,"ads",v),_=Tt(e,"ads",v);await yo(_,{clicks:hl(1)},{merge:!0});const q=new Date().toISOString().split("T")[0],D=Tt(E,"daily",q);await yo(D,{clicks:hl(1)},{merge:!0}),(T=window.open(b,"_blank"))==null||T.focus()},d=()=>l.value=!0,h=()=>{l.value=!1,clearTimeout(c.value)},f=()=>{s.value.toLocaleLowerCase().includes("stream")||s.value.toLocaleLowerCase().includes("invazores")||s.value.toLocaleLowerCase().includes("brutal")||s.value.toLocaleLowerCase().includes("oblivio")||setTimeout(d,KO)},m=()=>{s.value.toLocaleLowerCase().includes("stream")||s.value.toLocaleLowerCase().includes("invazores")||s.value.toLocaleLowerCase().includes("brutal")||s.value.toLocaleLowerCase().includes("oblivio")||setTimeout(()=>{a.value<r.value.length-1?a.value++:a.value=0,d(),m()},GO)},y=ve(()=>!!i.fullPath.toLocaleLowerCase().includes("stream")),w=ve(()=>!n.value||n.value.tier<3||n.value.turnAdsOff===void 0?!1:!!n.value.turnAdsOff);return _t(l,()=>{s.value.toLocaleLowerCase().includes("stream")&&(l.value=!1),s.value.toLocaleLowerCase().includes("invazores")&&(l.value=!1),s.value.toLocaleLowerCase().includes("brutal")&&(l.value=!1),s.value.toLocaleLowerCase().includes("oblivio")&&(l.value=!1),l.value&&(c.value=window.setTimeout(()=>l.value=!1,6e4))}),ln(async()=>{const b=hr(jn(),async v=>{if(!v)return;const E=await cb(Tt(e,"users",v.uid));n.value=E.data(),b()});r.value=o,f(),m()}),(b,v)=>l.value&&!y.value&&!w.value?(L(),W("div",zO,[C("div",{class:Le(["ad-img-container scale-in-center",{"square-add":r.value[a.value].adId==="justiceLeague"}])},[r.value[a.value].imgPath.includes("webp")||r.value[a.value].imgPath.includes("png")?(L(),W("img",{key:0,src:r.value[a.value].imgPath,alt:r.value[a.value].imgAlt,class:"ad-img",onClick:v[0]||(v[0]=E=>u(r.value[a.value].adLink,r.value[a.value].adId)),onMouseup:v[1]||(v[1]=Kt(E=>u(r.value[a.value].adLink,r.value[a.value].adId),["middle"])),onMousedown:v[2]||(v[2]=Kt(()=>{},["middle","prevent","stop"]))},null,40,jO)):(L(),W("video",{key:1,class:"ad-img",autoplay:"",muted:"",loop:"",onClick:v[3]||(v[3]=E=>u(r.value[a.value].adLink,r.value[a.value].adId)),onMouseup:v[4]||(v[4]=Kt(E=>u(r.value[a.value].adLink,r.value[a.value].adId),["middle"])),onMousedown:v[5]||(v[5]=Kt(()=>{},["middle","prevent","stop"]))},[C("source",{src:r.value[a.value].imgPath,type:"video/mp4"},null,8,WO)],32)),C("img",{class:"close-icon",src:wc,alt:"fechar",onClick:h})],2)])):De("",!0)}}),YO=mt(QO,[["__scopeId","data-v-e8fb4a63"]]),XO=Ye({__name:"App",setup(t){const e=ur(),n=ve(()=>!(e.path==="/"||e.path.toLowerCase().includes("agua-rica-stream")||e.path.toLowerCase().includes("invazores")||e.path.toLowerCase().includes("brutal")||e.path.toLowerCase().includes("mesa-virtual")));return(i,s)=>{const r=Pn("router-view");return L(),W("div",null,[ye(xO),C("div",{class:Le({"main-content":n.value})},[ye(r)],2),ye(BO),ye(YO)])}}}),JO="modulepreload",ZO=function(t){return"/"+t},Ym={},k=function(e,n,i){if(!n||n.length===0)return e();const s=document.getElementsByTagName("link");return Promise.all(n.map(r=>{if(r=ZO(r),r in Ym)return;Ym[r]=!0;const o=r.endsWith(".css"),a=o?'[rel="stylesheet"]':"";if(!!i)for(let u=s.length-1;u>=0;u--){const d=s[u];if(d.href===r&&(!o||d.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${r}"]${a}`))return;const c=document.createElement("link");if(c.rel=o?"stylesheet":JO,o||(c.as="script",c.crossOrigin=""),c.href=r,document.head.appendChild(c),o)return new Promise((u,d)=>{c.addEventListener("load",u),c.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${r}`)))})})).then(()=>e()).catch(r=>{const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r})},eL="/assets/ficha-home-page-Vs9KQLhb.webp",tL="/assets/agentes-home-page-t-tFgQyF.webp",nL="/assets/escudo-do-mestre-home-page-8qU752rB.webp",iL="/assets/homebrew-landing-page-cloVYFFS.webp",sL="/assets/catarse-landing-page-goKyMiZk.webp",rL={class:"carousel-container"},oL=["onMouseup"],aL=["src"],lL=["src"],cL=Ye({__name:"CarouselView",setup(t){const e=[{adImageDesktop:"/img/cris/cris-end-banner.webp",adImageMobile:"/img/cris/cris-end-banner-mobile.webp",adLink:"https://x.com/CrisOrdemPrnml/status/2132948714469605376",adId:"cris"}],{width:n}=ty(),i=Wn(),s=ie(0),r=ie(e),o=async a=>{a.preventDefault();const l=r.value[s.value];if(!l.adId)return;const c=Tt(i,"ads",l.adId),u=Tt(i,"ads",l.adId);await yo(u,{clicks:hl(1)},{merge:!0});const h=new Date().toISOString().split("T")[0],f=Tt(c,"daily",h);await yo(f,{clicks:hl(1)},{merge:!0}),window.open(l.adLink,"_blank")};return(a,l)=>(L(),W("div",rL,[C("div",{class:"carousel-button",onClick:o,onMouseup:Kt(o,["middle"]),onMousedown:l[0]||(l[0]=Kt(()=>{},["middle","prevent","stop"]))},[Pt(n)>=1023?(L(),W("img",{key:0,class:"carousel-img",src:r.value[s.value].adImageDesktop,alt:"atualização"},null,8,aL)):(L(),W("img",{key:1,class:"carousel-img",src:r.value[s.value].adImageMobile,alt:"atualização"},null,8,lL))],40,oL)]))}}),uL=mt(cL,[["__scopeId","data-v-2e031633"]]),bc=t=>(Si("data-v-b56dff59"),t=t(),Ai(),t),hL={class:"home-container"},dL={class:"carousel-container"},fL=bc(()=>C("div",{class:"title"},[ht(" Fichas "),C("span",{class:"underline"},"Digitais")],-1)),pL=bc(()=>C("div",{class:"text"},[ht(" Acesso rápido e simplificado a todas as informações de sua ficha. Faça a rolagem de perícias, atributos e ataques com um "),C("span",{class:"bold"},"único clique"),ht(". Concentre-se menos na matemática e foque no que realmente importa que é se divertir ao lado de seus amigos! ")],-1)),mL=bc(()=>C("div",{class:"img-container"},[C("img",{class:"img",src:eL,alt:"ficha-de-persoangem"})],-1)),gL=Jt('<div class="content-column-container" data-v-b56dff59><div class="text-container" data-v-b56dff59><div class="title" data-v-b56dff59> Seus <span class="underline" data-v-b56dff59>agentes</span> em um só lugar! </div><div class="text" data-v-b56dff59> Liberte-se da preocupação de perder suas fichas! Tenha seus agentes <span class="bold" data-v-b56dff59>sempre prontos</span> para a próxima missão. Crie campanhas em frações de <span class="bold" data-v-b56dff59>segundos</span>. Adicione seus agentes para acessar suas fichas, resultados de dados e ferramentas exclusivas para te auxiliar. Chegou a hora de elevar o nível de sua campanha! </div></div><div class="img-container" data-v-b56dff59><img class="img" src="'+tL+'" alt="agentes" data-v-b56dff59></div></div><div class="content-column-container" data-v-b56dff59><div class="text-container" data-v-b56dff59><div class="title" data-v-b56dff59><span class="underline" data-v-b56dff59>Ferramentas</span> para o Mestre! </div><div class="text" data-v-b56dff59> Liberte-se da preocupação de perder suas fichas! Tenha seus agentes <span class="bold" data-v-b56dff59>sempre prontos</span> para a próxima missão. Crie campanhas em frações de <span class="bold" data-v-b56dff59>segundos</span>. Adicione seus agentes para acessar suas fichas, resultados de dados e ferramentas exclusivas para te auxiliar. Chegou a hora de elevar o nível de sua campanha! </div></div><div class="img-container" data-v-b56dff59><img class="img" src="'+nL+'" alt="escudo do mestre" data-v-b56dff59></div></div><div class="content-side-container" data-v-b56dff59><div class="text-container text-sided" data-v-b56dff59><div class="title" data-v-b56dff59><span class="underline" data-v-b56dff59>Homebrew</span></div><div class="text" data-v-b56dff59><span class="bold" data-v-b56dff59>Não precisa mais se preocupar</span> em ficar correndo atrás de cada ficha dos seus jogadores, no Escudo do Mestre tem <span class="bold" data-v-b56dff59>tudo o que você precisa.</span></div></div><div class="img-container" data-v-b56dff59><img class="img" src="'+iL+'" alt="homebrew" data-v-b56dff59></div></div>',3),vL=Jt('<div class="title align-text-center" data-v-b56dff59><span class="underline" data-v-b56dff59>Torne-se um agente da Ordem</span></div><div class="text align-text-center" data-v-b56dff59> Já imaginou ter acesso <span class="bold" data-v-b56dff59>exclusivo</span> e <span class="bold" data-v-b56dff59>totalmente antecipado</span> a todas as novidades de nossa plataforma? Nesta cópia, todos os benefícios das patentes estão liberados. </div>',2),yL=bc(()=>C("div",{class:"img-container"},[C("img",{class:"img",src:sL,alt:"catarse"})],-1)),_L=Ye({__name:"HomeView",setup(t){const e=jn(),n=Gh(),i=ie(!1),s=Wn(),r=ie(!0),o=()=>{const c=new Ut;c.setCustomParameters({prompt:"select_account"}),ro(e,c).then(async()=>{var m;const u=[],d=Dq(s,"characters"),h=iR(d,rR("uid","==",(m=e.currentUser)==null?void 0:m.uid)),f=await cR(h);for(const y of f.docs){const w=y.data();w.id=y.id,u.push(w)}u.length>0?n.push({name:"character-list"}):n.push({name:"character-creation"})})},a=()=>{r.value||(i.value?n.push({name:"character-list"}):o())},l=()=>{r.value||window.open("/__cris/patente","_blank")};return ln(()=>{hr(e,c=>{c?i.value=!0:i.value=!1,r.value=!1})}),(c,u)=>(L(),W("div",hL,[C("div",dL,[ye(uL)]),C("div",{class:"home-margin"},[C("div",{class:"content-side-container"},[C("div",{class:"text-container text-sided"},[fL,pL,C("div",{class:"button-container"},[C("button",{class:"home-button",onClick:a}," Criar ficha ")])]),mL]),gL,C("div",{class:"content-column-container"},[C("div",{class:"text-container no-margin-bottom"},[vL,C("div",{class:"button-container catarse-button-container"},[C("button",{class:"home-button catarse-button",onClick:l}," Ver patentes ")])]),yL])])]))}}),wL=mt(_L,[["__scopeId","data-v-b56dff59"]]),lf=RI({history:KT("/"),scrollBehavior(){return{top:0}},routes:[{path:"/",name:"home",component:wL},{path:"/login",name:"login-page",component:()=>k(()=>import("./LoginPage-rvEzQxn1.js?v=474567b4"),__vite__mapDeps([0,1]))},{path:"/agentes",name:"character-list",component:()=>k(()=>import("./CharacterList-b2CIV06P.js?v=474567b4"),__vite__mapDeps([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17])),meta:{requiresAuth:!0}},{path:"/campanhas",name:"campaigns-list",component:()=>k(()=>import("./CampaignsList-T8eJlZiI.js?v=474567b4"),__vite__mapDeps([18,5,6,11,14,19])),meta:{requiresAuth:!0}},{path:"/homebrews",name:"homebrews-list",component:()=>k(()=>import("./HomebrewList-FrU_Xj3M.js?v=474567b5"),__vite__mapDeps([20,21,22,23,24,25,26,27,3,4,5,6,14,28,29,30,31,15,16,32,33,34,35,36,37,7,8,38,39,40,41,42,43,44,45,46,47,48,10,11,49,50,51,52,53,54])),meta:{requiresAuth:!0}},{path:"/homebrews/habilidade/:id",name:"homebrews-power",component:()=>k(()=>import("./HomebrewPowerView-RbWN92Z0.js?v=474567b4"),__vite__mapDeps([55,5,6,24,25,26,27,56,57,14,7,8,36,58])),meta:{requiresAuth:!0}},{path:"/homebrews/ritual/:id",name:"homebrews-ritual",component:()=>k(()=>import("./HomebrewRitualView-BMjudlVK.js?v=474567b4"),__vite__mapDeps([59,5,6,38,25,26,39,40,56,57,14,7,8,36,60])),meta:{requiresAuth:!0}},{path:"/homebrews/item/:id",name:"homebrews-item",component:()=>k(()=>import("./HomebrewItemView-pT597fby.js?v=474567b4"),__vite__mapDeps([61,5,6,56,57,43,25,26,44,45,46,14,7,8,36,62])),meta:{requiresAuth:!0}},{path:"/homebrews/ameacas/:id",name:"homebrews-creature",component:()=>k(()=>import("./HomebrewCreatureView-RuH35FPv.js?v=474567b4"),__vite__mapDeps([63,5,6,48,10,11,49,50,56,57,14,7,8,36,64])),meta:{requiresAuth:!0}},{path:"/perfil/:id",name:"user-profile",component:()=>k(()=>import("./UserProfile-XMPSYckg.js?v=474567b4"),__vite__mapDeps([65,5,6,28,33,34,36,30,31,66])),meta:{requiresAuth:!0}},{path:"/criar-campanha",name:"campaign-create",component:()=>k(()=>import("./CampaignCreate-tTTtH0Ur.js?v=474567b4"),__vite__mapDeps([67,28,29,5,6,30,31,7,8,14,68])),meta:{requiresAuth:!0}},{path:"/editar-campanha/:id",name:"campaign-edit",component:()=>k(()=>import("./CampaignEdit-tHCZrlzu.js?v=474567b4"),__vite__mapDeps([69,28,29,5,6,30,31,14,70])),meta:{requiresAuth:!0}},{path:"/campanha/:id",name:"campaign-page",component:()=>k(()=>import("./CampaignPage-HDEnHJzr.js?v=474567b4"),__vite__mapDeps([71,5,6,9,10,11,12,13,7,8,32,33,34,35,36,37,21,22,56,57,72,73,14,74,75])),meta:{requiresAuth:!0}},{path:"/campanha/entrar/:id",name:"campaign-join",component:()=>k(()=>import("./CampaignJoin-QZiIWfla.js?v=474567b4"),__vite__mapDeps([76,5,6,14,77])),meta:{requiresAuth:!0}},{path:"/campanha/adicionar-agente/:id",name:"campaign-add-agent",component:()=>k(()=>import("./CampaignAddAgent-GaPBZLZi.js?v=474567b4"),__vite__mapDeps([78,9,10,11,12,13,5,6,3,4,14,79])),meta:{requiresAuth:!0}},{path:"/campanha/:id/criar-combate",name:"campaign-create-combat",component:()=>k(()=>import("./CreateCombat-D8h-c4pd.js?v=474567b4"),__vite__mapDeps([80,81,82,83,15,16,48,10,11,49,50,21,22,3,4,28,84,85,86,36,87])),meta:{requiresAuth:!0}},{path:"/campanha/:campaignId/combate/:combatId",name:"campaign-edit-combat",component:()=>k(()=>import("./EditCombat-hfeBTilJ.js?v=474567b4"),__vite__mapDeps([88,81,82,83,15,16,48,10,11,49,50,21,22,3,4,28,84,85,86,36,89])),meta:{requiresAuth:!0}},{path:"/campanha/acesso-negado",name:"campaign-page-denied",component:()=>k(()=>import("./CampaignPageDenied-hlNusaRO.js?v=474567b4"),__vite__mapDeps([90,91])),meta:{requiresAuth:!0}},{path:"/escudo-do-mestre/:id",name:"master-screen",component:()=>k(()=>import("./MasterScreen-melBecpo.js?v=474567b4"),__vite__mapDeps([92,5,6,93,39,94,95,96,16,97,36,25,98,21,22,30,31,72,73,12,99,49,44,45,28,29,15,41,42,100,3,4,38,26,40,81,82,83,48,10,11,50,84,85,86,7,8,51,52,32,33,34,35,37,53,101])),meta:{requiresAuth:!0}},{path:"/novo-agente",name:"character-creation",component:()=>k(()=>import("./CharacterCreation-e142btQN.js?v=474567b4"),__vite__mapDeps([102,15,16,97,103,24,25,26,27,104,3,4,84,85,83,7,8,5,6,105,95,36,14,106])),meta:{requiresAuth:!0}},{path:"/agente/:id",name:"character-sheet",component:()=>k(()=>import("./CharacterSheet-kkbWcUaA.js?v=474567b4"),__vite__mapDeps([107,33,34,7,8,93,39,94,95,96,16,97,36,25,98,21,22,3,4,24,26,27,38,40,43,44,45,46,23,5,6,14,28,29,30,31,15,32,35,37,41,42,47,103,104,83,86,84,85,82,52,108])),props:!0},{path:"/creditos-e-contato",name:"contact",component:()=>k(()=>import("./ContactView-XXdV8uUV.js?v=474567b4"),__vite__mapDeps([109,110]))},{path:"/agente/stream/:id",name:"character-stream",component:()=>k(()=>import("./CharacterStream-KrwL7FVS.js?v=474567b4"),__vite__mapDeps([111,52,105,95,36,112]))},{path:"/agente/despertados-stream/:id/:type",name:"character-despertados-stream",component:()=>k(()=>import("./DespertadosStream-GRxTJdZI.js?v=474567b4"),__vite__mapDeps([113,105,95,36,114]))},{path:"/agente/ghizzo-stream/:id",name:"character-ghizzo-stream",component:()=>k(()=>import("./GhizzoStream-9qNlpWGH.js?v=474567b4"),__vite__mapDeps([115,105,95,36,116]))},{path:"/agente/agua-rica-stream/:id",name:"character-agua-rica-stream",component:()=>k(()=>import("./AguaRicaStream-th7KXqQk.js?v=474567b4"),__vite__mapDeps([117,105,95,36,118]))},{path:"/agente/stream/pv/:id",name:"character-stream-pv",component:()=>k(()=>import("./CharacterPv-jSb3OR5V.js?v=474567b4"),__vite__mapDeps([119,105,95,36,120]))},{path:"/agente/stream/san/:id",name:"character-stream-san",component:()=>k(()=>import("./CharacterSan-PtZxJ_Tz.js?v=474567b4"),__vite__mapDeps([121,105,95,36,122]))},{path:"/agente/stream/pe/:id",name:"character-stream-pe",component:()=>k(()=>import("./CharacterPe-hP82AqHv.js?v=474567b4"),__vite__mapDeps([123,105,95,36,124]))},{path:"/sobre-o-cris",name:"about-view",component:()=>k(()=>import("./about-view-WwEncost.js?v=474567b4"),__vite__mapDeps([125,126]))},{path:"/politica-de-privacidade",name:"privacy-policy",component:()=>k(()=>import("./privacy-policy-w2_mnLDj.js?v=474567b4"),__vite__mapDeps([127,128]))},{path:"/ameacas",name:"creatures-list",component:()=>k(()=>import("./CreaturesList-9hR9e9Ja.js?v=474567b4"),__vite__mapDeps([129,81,82,83,15,16,48,10,11,49,50,21,22,14,5,6,3,4,84,85,86,130])),meta:{requiresAuth:!0}},{path:"/ameaca/:id",name:"creature-sheet",component:()=>k(()=>import("./CreatureSheet-oFY5xruf.js?v=474567b4"),__vite__mapDeps([131,81,82,83,15,16,99,94,49,39,25,21,22,44,45,28,29,41,42,36,100,5,6,132])),meta:{requiresAuth:!0}},{path:"/mesa-virtual/:id",name:"vtt",component:()=>k(()=>import("./VirtualTablePage-uLGo9ZKF.js?v=474567b4"),__vite__mapDeps([133,15,16,5,6,35,33,34,36,74,3,4,21,22,93,39,94,95,96,97,25,98,107,7,8,24,26,27,38,40,43,44,45,46,23,14,28,29,30,31,32,37,41,42,47,103,104,83,86,84,85,82,52,108,92,72,73,12,99,49,100,81,48,10,11,50,51,53,101,134])),meta:{requiresAuth:!0}},{path:"/despertados-dashboard",name:"despertados-dashboard",component:()=>k(()=>import("./StreamDashboard-Wqa3zTMk.js?v=474567b4"),__vite__mapDeps([135,136])),meta:{requiresAuth:!0}},{path:"/invazores",name:"invazores",component:()=>k(()=>import("./InvazoresCharacterList-j8UkjfBE.js?v=474567b4"),__vite__mapDeps([137,5,6,7,8,14,138,139])),meta:{requiresAuth:!0}},{path:"/invazores/ficha/:id",name:"invazores-ficha",component:()=>k(()=>import("./InvazoresView-knFZgEQ2.js?v=474567b4"),__vite__mapDeps([140,21,22,141,138,142])),meta:{requiresAuth:!0}},{path:"/invazores/live/:id",name:"invazores-live",component:()=>k(()=>import("./InvazoresLive-9RwLnteO.js?v=474567b4"),__vite__mapDeps([143,141,138,144]))},{path:"/brutal",name:"brutal",component:()=>k(()=>import("./BrutalSheet-KNFyzVnc.js?v=474567b4"),__vite__mapDeps([145,146,147,148,33,34,5,6,35,36,96,16,149])),meta:{requiresAuth:!0}},{path:"/brutal-diretora",name:"brutal-diretora",component:()=>k(()=>import("./BrutalDirector-_cXExitW.js?v=474567b4"),__vite__mapDeps([150,147,148,146,151,33,34,5,6,35,36,96,16,152])),meta:{requiresAuth:!0}},{path:"/brutal-camera/:id",name:"brutal-camera",component:()=>k(()=>import("./BrutalCamera-giu5XVwf.js?v=474567b4"),__vite__mapDeps([153,146,151,154]))},{path:"/oblivio",name:"oblivio",component:()=>k(()=>import("./OblivioSheet-1-c7zGGr.js?v=474567b4"),__vite__mapDeps([155,96,16,15,36,156])),meta:{requiresAuth:!0}},{path:"/blog",name:"blog-view",component:()=>k(()=>import("./blog-view-dO58Jvbr.js?v=474567b4"),__vite__mapDeps([157,158,159]))},{path:"/blog/persona-5-strikers-a-continuacao-eletrizante-de-uma-jornada-inesquecivel",name:"persona-5-strikers-a-continuacao-eletrizante-de-uma-jornada-inesquecivel",component:()=>k(()=>import("./persona-5-strikers-a-continuacao-eletrizante-de-uma-jornada-inesquecivel-Ugqp28lT.js?v=474567b4"),__vite__mapDeps([160,158,159]))},{path:"/blog/the-witcher-3-wild-hunt-um-rpg-de-acao-com-uma-narrativa-rica-e-um-vasto-mundo-aberto",name:"the-witcher-3-wild-hunt-um-rpg-de-acao-com-uma-narrativa-rica-e-um-vasto-mundo-aberto",component:()=>k(()=>import("./the-witcher-3-wild-hunt-um-rpg-de-acao-com-uma-narrativa-rica-e-um-vasto-mundo-aberto-f6-6NEyd.js?v=474567b4"),__vite__mapDeps([161,158,159]))},{path:"/blog/mass-effect-legendary-edition-uma-jornada-remasterizada-pelos-confins-da-galaxia",name:"mass-effect-legendary-edition-uma-jornada-remasterizada-pelos-confins-da-galaxia",component:()=>k(()=>import("./mass-effect-legendary-edition-uma-jornada-remasterizada-pelos-confins-da-galaxia-GMeOQaXh.js?v=474567b4"),__vite__mapDeps([162,158,159]))},{path:"/blog/genshin-impact-uma-jornada-alem-dos-limites",name:"genshin-impact-uma-jornada-alem-dos-limites",component:()=>k(()=>import("./genshin-impact-uma-jornada-alem-dos-limites-3_o6GUwR.js?v=474567b4"),__vite__mapDeps([163,158,159]))},{path:"/blog/final-fantasy-xiv-uma-odisseia-virtual-com-comunidade-forte-e-narrativa-imersiva",name:"final-fantasy-xiv-uma-odisseia-virtual-com-comunidade-forte-e-narrativa-imersiva",component:()=>k(()=>import("./final-fantasy-xiv-uma-odisseia-virtual-com-comunidade-forte-e-narrativa-imersiva-d4EK7kyr.js?v=474567b4"),__vite__mapDeps([164,158,159]))},{path:"/blog/elden-ring-a-jornada-epica-alem-das-expectativas",name:"elden-ring-a-jornada-epica-alem-das-expectativas",component:()=>k(()=>import("./elden-ring-a-jornada-epica-alem-das-expectativas-sjcqpiyC.js?v=474567b4"),__vite__mapDeps([165,158,159]))},{path:"/blog/divinity-original-sin-2-desbravando-os-mundos-magicos-do-rpg-tatico-cooperativo",name:"divinity-original-sin-2-desbravando-os-mundos-magicos-do-rpg-tatico-cooperativo",component:()=>k(()=>import("./divinity-original-sin-2-desbravando-os-mundos-magicos-do-rpg-tatico-cooperativo-VQvK4x7J.js?v=474567b4"),__vite__mapDeps([166,158,159]))},{path:"/blog/cyberpunk-2077-um-rpg-de-acao-futurista-dos-criadores-de-the-witcher-3",name:"cyberpunk-2077-um-rpg-de-acao-futurista-dos-criadores-de-the-witcher-3",component:()=>k(()=>import("./cyberpunk-2077-um-rpg-de-acao-futurista-dos-criadores-de-the-witcher-3-S3cMmpwq.js?v=474567b4"),__vite__mapDeps([167,158,159]))},{path:"/blog/assassins-creed-valhalla-a-fusao-magnifica-entre-acao-e-rpg",name:"assassins-creed-valhalla-a-fusao-magnifica-entre-acao-e-rpg",component:()=>k(()=>import("./assassins-creed-valhalla-a-fusao-magnifica-entre-acao-e-rpg-w-IKaZa8.js?v=474567b4"),__vite__mapDeps([168,158,159]))},{path:"/blog/o-que-e-rpg-de-mesa",name:"o-que-e-rpg-de-mesa",component:()=>k(()=>import("./o-que-e-rpg-de-mesa-hZJ0rwQy.js?v=474567b4"),__vite__mapDeps([169,158,159]))},{path:"/blog/o-rpg-ordem-paranormal",name:"o-rpg-ordem-paranormal",component:()=>k(()=>import("./o-rpg-ordem-paranormal-QoSITAsC.js?v=474567b4"),__vite__mapDeps([170,158,159]))},{path:"/blog/o-rpg-tormenta20",name:"o-rpg-tormenta20",component:()=>k(()=>import("./o-rpg-tormenta20-C0EYSwCy.js?v=474567b4"),__vite__mapDeps([171,158,159]))},{path:"/blog/3d-e-t-a-porta-de-entrada-pro-rpg-brasileiro",name:"3d&t-a-porta-de-entrada-pro-rpg-brasileiro",component:()=>k(()=>import("./3d_t-a-porta-de-entrada-pro-rpg-brasileiro-qmmwfEqR.js?v=474567b4"),__vite__mapDeps([172,158,159]))},{path:"/blog/vampiro-a-mascara-perdura-ao-longo-das-decadas",name:"vampiro-a-mascara-perdura-ao-longo-das-decadas",component:()=>k(()=>import("./vampiro-a-mascara-perdura-ao-longo-das-decadas-bEHYgpGO.js?v=474567b4"),__vite__mapDeps([173,158,159]))},{path:"/blog/a-popularizacao-de-dungeons-e-dragons",name:"a-popularizacao-de-dungeons-&-dragons",component:()=>k(()=>import("./a-popularizacao-de-dungeons-_-dragons-POWXuNx3.js?v=474567b4"),__vite__mapDeps([174,158,159]))},{path:"/blog/criando-personagens-memoraveis-em-rpg-de-mesa",name:"criando-personagens-memoraveis-em-rpg-de-mesa",component:()=>k(()=>import("./criando-personagens-memoraveis-em-rpg-de-mesa--e85vUAZ.js?v=474567b4"),__vite__mapDeps([175,158,159]))},{path:"/blog/diferentes-estilos-de-mestres-em-rpg-de-mesa",name:"diferentes-estilos-de-mestres-em-rpg-de-mesa",component:()=>k(()=>import("./diferentes-estilos-de-mestres-em-rpg-de-mesa-9nCShuVv.js?v=474567b4"),__vite__mapDeps([176,158,159]))},{path:"/blog/historia-do-rpg-uma-viagem-pela-evolucao-do-genero",name:"historia-do-rpg-uma-viagem-pela-evolucao-do-genero",component:()=>k(()=>import("./historia-do-rpg-uma-viagem-pela-evolucao-do-genero-k2fVpO8V.js?v=474567b4"),__vite__mapDeps([177,158,159]))},{path:"/blog/gurps-o-rpg-generico",name:"gurps-o-rpg-generico",component:()=>k(()=>import("./gurps-o-rpg-generico-A_3ngsGJ.js?v=474567b4"),__vite__mapDeps([178,158,159]))},{path:"/blog/pathfinder-o-maior-rival-de-dungeons-e-dragons",name:"pathfinder-o-maior-rival-de-dungeons-&-dragons",component:()=>k(()=>import("./pathfinder-o-maior-rival-de-dungeons-_-dragons-vfJzLzI8.js?v=474567b4"),__vite__mapDeps([179,158,159]))},{path:"/blog/um-guia-completo-sobre-pathfinder",name:"um-guia-completo-sobre-pathfinder",component:()=>k(()=>import("./um-guia-completo-sobre-pathfinder-e81Makff.js?v=474567b4"),__vite__mapDeps([180,158,159]))},{path:"/blog/os-sistemas-mais-faceis-e-mais-dificeis-de-rpg-de-mesa",name:"os-sistemas-mais-faceis-e-mais-dificeis-de-rpg-de-mesa",component:()=>k(()=>import("./os-sistemas-mais-faceis-e-mais-dificeis-de-rpg-de-mesa-qpAwmz_W.js?v=474567b4"),__vite__mapDeps([181,158,159]))},{path:"/blog/fate-core-system-e-o-sistema-mais-facil-do-mundo",name:"fate-core-system-e-o-sistema-mais-facil-do-mundo",component:()=>k(()=>import("./fate-core-system-e-o-sistema-mais-facil-do-mundo-I12s3prB.js?v=474567b4"),__vite__mapDeps([182,158,159]))},{path:"/blog/dicas-para-mestres-de-rpg",name:"dicas-para-mestres-de-rpg",component:()=>k(()=>import("./dicas-para-mestres-de-rpg-xj8ucDks.js?v=474567b4"),__vite__mapDeps([183,158,159]))},{path:"/blog/criando-um-mundo-de-rpg-personalizado",name:"criando-um-mundo-de-rpg-personalizado",component:()=>k(()=>import("./criando-um-mundo-de-rpg-personalizado-Zum4lgwL.js?v=474567b4"),__vite__mapDeps([184,158,159]))},{path:"/blog/a-psicologia-do-rpg-influencias-na-tomada-de-decisoes-criatividade-e-pensamento-estrategico",name:"a-psicologia-do-rpg-influencias-na-tomada-de-decisoes-criatividade-e-pensamento-estrategico",component:()=>k(()=>import("./a-psicologia-do-rpg-influencias-na-tomada-de-decisoes-criatividade-e-pensamento-estrategico-JGjFpAQb.js?v=474567b4"),__vite__mapDeps([185,158,159]))},{path:"/blog/os-beneficios-do-rpg-para-a-vida-real",name:"os-beneficios-do-rpg-para-a-vida-real",component:()=>k(()=>import("./os-beneficios-do-rpg-para-a-vida-real-k2-LttI3.js?v=474567b4"),__vite__mapDeps([186,158,159]))},{path:"/blog/a-influencia-de-d-e-d-na-cultura-pop",name:"a-influencia-de-d&d-na-cultura-pop",component:()=>k(()=>import("./a-influencia-de-d_d-na-cultura-pop-az265yXq.js?v=474567b4"),__vite__mapDeps([187,158,159]))},{path:"/blog/a-evolucao-das-mecanicas-de-rpg",name:"a-evolucao-das-mecanicas-de-rpg",component:()=>k(()=>import("./a-evolucao-das-mecanicas-de-rpg-KKcqFAA-.js?v=474567b4"),__vite__mapDeps([188,158,159]))},{path:"/blog/racas-e-classes-explorando-as-escolhas-de-personagem",name:"racas-e-classes-explorando-as-escolhas-de-personagem",component:()=>k(()=>import("./racas-e-classes-explorando-as-escolhas-de-personagem-SRqi-oqG.js?v=474567b4"),__vite__mapDeps([189,158,159]))},{path:"/blog/o-papel-do-mestre-na-narrativa-de-rpg",name:"o-papel-do-mestre-na-narrativa-de-rpg",component:()=>k(()=>import("./o-papel-do-mestre-na-narrativa-de-rpg-Ck6bpQYK.js?v=474567b4"),__vite__mapDeps([190,158,159]))},{path:"/blog/mundos-de-campanhas-de-rpg-famosos-forgotten-realms-greyhawk-eberron",name:"mundos-de-campanhas-de-rpg-famosos-forgotten-realms-greyhawk-eberron",component:()=>k(()=>import("./mundos-de-campanhas-de-rpg-famosos-forgotten-realms-greyhawk-eberron-IfAFHHpg.js?v=474567b4"),__vite__mapDeps([191,158,159]))},{path:"/blog/o-impacto-da-arte-na-estetica-dos-rpgs",name:"o-impacto-da-arte-na-estetica-dos-rpgs",component:()=>k(()=>import("./o-impacto-da-arte-na-estetica-dos-rpgs-ygZ8ej-4.js?v=474567b4"),__vite__mapDeps([192,158,159]))},{path:"/blog/a-psicologia-por-tras-das-escolhas-de-personagens-de-rpg",name:"a-psicologia-por-tras-das-escolhas-de-personagens-de-rpg",component:()=>k(()=>import("./a-psicologia-por-tras-das-escolhas-de-personagens-de-rpg-Bh6nkb5O.js?v=474567b4"),__vite__mapDeps([193,158,159]))},{path:"/blog/mitos-e-lendas-folcloricas-no-mundo-dos-rpgs",name:"mitos-e-lendas-folcloricas-no-mundo-dos-rpgs",component:()=>k(()=>import("./mitos-e-lendas-folcloricas-no-mundo-dos-rpgs-RQWnSvUW.js?v=474567b4"),__vite__mapDeps([194,158,159]))},{path:"/blog/o-uso-de-suplementos-e-modulos-de-aventuras-no-rpg-de-mesa",name:"o-uso-de-suplementos-e-modulos-de-aventuras-no-rpg-de-mesa",component:()=>k(()=>import("./o-uso-de-suplementos-e-modulos-de-aventuras-no-rpg-de-mesa-Fd3UnwBg.js?v=474567b4"),__vite__mapDeps([195,158,159]))},{path:"/blog/rpgs-alem-do-medieval-fantastico-explorando-rpgs-que-fogem-do-cenario-medieval",name:"rpgs-alem-do-medieval-fantastico-explorando-rpgs-que-fogem-do-cenario-medieval",component:()=>k(()=>import("./rpgs-alem-do-medieval-fantastico-explorando-rpgs-que-fogem-do-cenario-medieval-R7lHM_zv.js?v=474567b4"),__vite__mapDeps([196,158,159]))},{path:"/blog/como-criar-encontros-e-desafios-equilibrados-rpg-de-mesa",name:"como-criar-encontros-e-desafios-equilibrados-rpg-de-mesa",component:()=>k(()=>import("./como-criar-encontros-e-desafios-equilibrados-rpg-de-mesa-BugFqjyK.js?v=474567b4"),__vite__mapDeps([197,158,159]))},{path:"/blog/descobrindo-o-mundo-do-rpg-savage-worlds",name:"descobrindo-o-mundo-do-rpg-savage-worlds",component:()=>k(()=>import("./descobrindo-o-mundo-do-rpg-savage-worlds-DtDe7exq.js?v=474567b4"),__vite__mapDeps([198,158,159]))},{path:"/blog/explorando-os-subgeneros-do-rpg",name:"explorando-os-subgeneros-do-rpg",component:()=>k(()=>import("./explorando-os-subgeneros-do-rpg-6sm4et16.js?v=474567b4"),__vite__mapDeps([199,158,159]))},{path:"/blog/baldurs-gate-3-o-sucesso-que-esta-encantando-os-jogadores",name:"baldurs-gate-3-o-sucesso-que-esta-encantando-os-jogadores",component:()=>k(()=>import("./baldurs-gate-3-o-sucesso-que-esta-encantando-os-jogadores-0jAOXs9Q.js?v=474567b4"),__vite__mapDeps([200,158,159]))},{path:"/blog/descobrindo-as-qualidades-e-diferencas-do-rpg-apocalypse-world",name:"descobrindo-as-qualidades-e-diferencas-do-rpg-apocalypse-world",component:()=>k(()=>import("./descobrindo-as-qualidades-e-diferencas-do-rpg-apocalypse-world-ppWDHcVf.js?v=474567b4"),__vite__mapDeps([201,158,159]))},{path:"/blog/descobrindo-o-universo-do-rpg-world-of-darkness",name:"descobrindo-o-universo-do-rpg-world-of-darkness",component:()=>k(()=>import("./descobrindo-o-universo-do-rpg-world-of-darkness-cllYORYZ.js?v=474567b4"),__vite__mapDeps([202,158,159]))},{path:"/blog/e-dificil-comecar-a-jogar-rpg-de-mesa",name:"e-dificil-comecar-a-jogar-rpg-de-mesa",component:()=>k(()=>import("./e-dificil-comecar-a-jogar-rpg-de-mesa-pW6hx3pd.js?v=474567b4"),__vite__mapDeps([203,158,159]))},{path:"/blog/a-importancia-da-cooperacao-em-jogos-de-rpg",name:"a-importancia-da-cooperacao-em-jogos-de-rpg",component:()=>k(()=>import("./a-importancia-da-cooperacao-em-jogos-de-rpg--DAERxjM.js?v=474567b4"),__vite__mapDeps([204,158,159]))},{path:"/blog/criando-e-mantendo-uma-campanha-de-rpg-de-longo-prazo",name:"criando-e-mantendo-uma-campanha-de-rpg-de-longo-prazo",component:()=>k(()=>import("./criando-e-mantendo-uma-campanha-de-rpg-de-longo-prazo-xhEWQZGB.js?v=474567b4"),__vite__mapDeps([205,158,159]))},{path:"/blog/o-rpg-como-pilar-da-cultura-geek-e-nerd",name:"o-rpg-como-pilar-da-cultura-geek-e-nerd",component:()=>k(()=>import("./o-rpg-como-pilar-da-cultura-geek-e-nerd-9MYk-cYN.js?v=474567b4"),__vite__mapDeps([206,158,159]))},{path:"/blog/criando-personagens-complexos-e-multidimensionais-no-rpg",name:"criando-personagens-complexos-e-multidimensionais-no-rpg",component:()=>k(()=>import("./criando-personagens-complexos-e-multidimensionais-no-rpg-Nj3xFeAf.js?v=474567b4"),__vite__mapDeps([207,158,159]))},{path:"/blog/a-psicologia-da-imersao-em-jogos-de-rpg-de-mesa",name:"a-psicologia-da-imersao-em-jogos-de-rpg-de-mesa",component:()=>k(()=>import("./a-psicologia-da-imersao-em-jogos-de-rpg-de-mesa-liaIMGGF.js?v=474567b4"),__vite__mapDeps([208,158,159]))},{path:"/blog/construindo-mundos-de-campanha-de-rpg-atrativos",name:"construindo-mundos-de-campanha-de-rpg-atrativos",component:()=>k(()=>import("./construindo-mundos-de-campanha-de-rpg-atrativos-ZVCs6lj5.js?v=474567b4"),__vite__mapDeps([209,158,159]))},{path:"/blog/o-papel-da-musica-e-da-trilha-sonora-em-jogos-de-rpg",name:"o-papel-da-musica-e-da-trilha-sonora-em-jogos-de-rpg",component:()=>k(()=>import("./o-papel-da-musica-e-da-trilha-sonora-em-jogos-de-rpg-qOWhNTKD.js?v=474567b4"),__vite__mapDeps([210,158,159]))},{path:"/blog/as-origens-e-a-evolucao-dos-dados-de-rpg",name:"as-origens-e-a-evolucao-dos-dados-de-rpg",component:()=>k(()=>import("./as-origens-e-a-evolucao-dos-dados-de-rpg-aLtCeyg-.js?v=474567b4"),__vite__mapDeps([211,158,159]))},{path:"/blog/rpg-como-ferramenta-de-aprendizado",name:"rpg-como-ferramenta-de-aprendizado",component:()=>k(()=>import("./rpg-como-ferramenta-de-aprendizado-gyFsuzxC.js?v=474567b4"),__vite__mapDeps([212,158,159]))},{path:"/blog/inclusao-de-elementos-da-cultura-pop-em-campanhas-de-rpg",name:"inclusao-de-elementos-da-cultura-pop-em-campanhas-de-rpg",component:()=>k(()=>import("./inclusao-de-elementos-da-cultura-pop-em-campanhas-de-rpg-pgyby-s0.js?v=474567b4"),__vite__mapDeps([213,158,159]))},{path:"/blog/o-impacto-dos-livros-de-aventura-oficiais-em-campanhas-de-rpg",name:"o-impacto-dos-livros-de-aventura-oficiais-em-campanhas-de-rpg",component:()=>k(()=>import("./o-impacto-dos-livros-de-aventura-oficiais-em-campanhas-de-rpg-cHKtiM4R.js?v=474567b4"),__vite__mapDeps([214,158,159]))},{path:"/blog/rpgs-para-criancas-e-iniciantes",name:"rpgs-para-criancas-e-iniciantes",component:()=>k(()=>import("./rpgs-para-criancas-e-iniciantes-Irzsvx1a.js?v=474567b4"),__vite__mapDeps([215,158,159]))},{path:"/blog/etica-e-responsabilidade-em-jogos-de-rpg",name:"etica-e-responsabilidade-em-jogos-de-rpg",component:()=>k(()=>import("./etica-e-responsabilidade-em-jogos-de-rpg-1Wr5QlQg.js?v=474567b4"),__vite__mapDeps([216,158,159]))},{path:"/blog/o-uso-de-ferramentas-digitais-em-mesas-de-rpg",name:"o-uso-de-ferramentas-digitais-em-mesas-de-rpg",component:()=>k(()=>import("./o-uso-de-ferramentas-digitais-em-mesas-de-rpg-Uj2ulwp0.js?v=474567b4"),__vite__mapDeps([217,158,159]))},{path:"/blog/criando-e-jogando-em-cenarios-de-rpg-pos-apocalipticos",name:"criando-e-jogando-em-cenarios-de-rpg-pos-apocalipticos",component:()=>k(()=>import("./criando-e-jogando-em-cenarios-de-rpg-pos-apocalipticos-_SJTwysI.js?v=474567b4"),__vite__mapDeps([218,158,159]))},{path:"/blog/a-influencia-das-artes-marciais-em-personagens-de-rpg",name:"a-influencia-das-artes-marciais-em-personagens-de-rpg",component:()=>k(()=>import("./a-influencia-das-artes-marciais-em-personagens-de-rpg-AYNuo5K8.js?v=474567b4"),__vite__mapDeps([219,158,159]))},{path:"/blog/a-diversidade-de-estilos-de-narrativa-em-rpg",name:"a-diversidade-de-estilos-de-narrativa-em-rpg",component:()=>k(()=>import("./a-diversidade-de-estilos-de-narrativa-em-rpg-WIwcYhDV.js?v=474567b4"),__vite__mapDeps([220,158,159]))},{path:"/blog/o-uso-terapeutico-dos-jogos-de-rpg",name:"o-uso-terapeutico-dos-jogos-de-rpg",component:()=>k(()=>import("./o-uso-terapeutico-dos-jogos-de-rpg-Cz_bZ7UW.js?v=474567b4"),__vite__mapDeps([221,158,159]))},{path:"/blog/diferenca_entre_rpgs_de_mesa_e_rpgs_eletronicos",name:"diferenca_entre_rpgs_de_mesa_e_rpgs_eletronicos",component:()=>k(()=>import("./diferenca_entre_rpgs_de_mesa_e_rpgs_eletronicos-cNIySXYt.js?v=474567b4"),__vite__mapDeps([222,158,159]))},{path:"/blog/evolucao_das_mecanicas_de_rpg_de_gygax_a_gurps",name:"evolucao_das_mecanicas_de_rpg_de_gygax_a_gurps",component:()=>k(()=>import("./evolucao_das_mecanicas_de_rpg_de_gygax_a_gurps-vKl70MCz.js?v=474567b4"),__vite__mapDeps([223,158,159]))},{path:"/blog/influencia_da_mitologia_em_jogos_de_rpg",name:"influencia_da_mitologia_em_jogos_de_rpg",component:()=>k(()=>import("./influencia_da_mitologia_em_jogos_de_rpg-Yjj371B8.js?v=474567b4"),__vite__mapDeps([224,158,159]))},{path:"/blog/rgps_de_super_herois_explorando_os_poderes_e_desafios_um_guia_sobre_como_jogar_rpgs_de_super_herois",name:"rgps_de_super_herois_explorando_os_poderes_e_desafios_um_guia_sobre_como_jogar_rpgs_de_super_herois",component:()=>k(()=>import("./rgps_de_super_herois_explorando_os_poderes_e_desafios_um_guia_sobre_como_jogar_rpgs_de_super_herois-Hfjbgorq.js?v=474567b4"),__vite__mapDeps([225,158,159]))},{path:"/blog/impacto_da_tecnologia_rpgs_de_realidade_virtual_e_aumentada",name:"impacto_da_tecnologia_rpgs_de_realidade_virtual_e_aumentada",component:()=>k(()=>import("./impacto_da_tecnologia_rpgs_de_realidade_virtual_e_aumentada-ZuYt99d2.js?v=474567b4"),__vite__mapDeps([226,158,159]))},{path:"/blog/mundo_das_miniaturas_e_cenarios_personalizados",name:"mundo_das_miniaturas_e_cenarios_personalizados",component:()=>k(()=>import("./mundo_das_miniaturas_e_cenarios_personalizados-oZjnwL1l.js?v=474567b4"),__vite__mapDeps([227,158,159]))},{path:"/blog/evolucao_do_rpg_mobile_jogos_de_rpg_para_dispositivos_moveis",name:"evolucao_do_rpg_mobile_jogos_de_rpg_para_dispositivos_moveis",component:()=>k(()=>import("./evolucao_do_rpg_mobile_jogos_de_rpg_para_dispositivos_moveis-mtH-J1lu.js?v=474567b4"),__vite__mapDeps([228,158,159]))},{path:"/blog/historia_e_a_evolucao_dos_larp_live_action_role_playing",name:"historia_e_a_evolucao_dos_larp_live_action_role_playing",component:()=>k(()=>import("./historia_e_a_evolucao_dos_larp_live_action_role_playing-WCCEn4YV.js?v=474567b4"),__vite__mapDeps([229,158,159]))},{path:"/blog/jogos_de_rpg_e_empreendedorismo_criando_e_publicando_seu_proprio_rpg",name:"jogos_de_rpg_e_empreendedorismo_criando_e_publicando_seu_proprio_rpg",component:()=>k(()=>import("./jogos_de_rpg_e_empreendedorismo_criando_e_publicando_seu_proprio_rpg-Bv7q1exE.js?v=474567b4"),__vite__mapDeps([230,158,159]))},{path:"/blog/uso_de_enigmas_e_quebra_cabecas_em_campanhas_de_rpg",name:"uso_de_enigmas_e_quebra_cabecas_em_campanhas_de_rpg",component:()=>k(()=>import("./uso_de_enigmas_e_quebra_cabecas_em_campanhas_de_rpg-I05AD360.js?v=474567b4"),__vite__mapDeps([231,158,159]))},{path:"/blog/mundos_de_rpg_baseados_em_literatura_classica_cenarios_de_sherlock_holmes_ou_alice_no_pais_das_maravilhas",name:"mundos_de_rpg_baseados_em_literatura_classica_cenarios_de_sherlock_holmes_ou_alice_no_pais_das_maravilhas",component:()=>k(()=>import("./mundos_de_rpg_baseados_em_literatura_classica_cenarios_de_sherlock_holmes_ou_alice_no_pais_das_maravilhas-z_GQb-cT.js?v=474567b4"),__vite__mapDeps([232,158,159]))},{path:"/blog/psicologia_dos_viloes_em_rpg_criando_antagonistas_cativantes",name:"psicologia_dos_viloes_em_rpg_criando_antagonistas_cativantes",component:()=>k(()=>import("./psicologia_dos_viloes_em_rpg_criando_antagonistas_cativantes-XoVGNutD.js?v=474567b4"),__vite__mapDeps([233,158,159]))},{path:"/blog/papel_das_ferramentas_de_software_em_jogos_de_rpg",name:"papel_das_ferramentas_de_software_em_jogos_de_rpg",component:()=>k(()=>import("./papel_das_ferramentas_de_software_em_jogos_de_rpg-6bDRJozU.js?v=474567b4"),__vite__mapDeps([234,158,159]))},{path:"/blog/historia_de_sucesso_no_mundo_dos_rpgs_de_jogadores_a_autores_de_jogos",name:"historia_de_sucesso_no_mundo_dos_rpgs_de_jogadores_a_autores_de_jogos",component:()=>k(()=>import("./historia_de_sucesso_no_mundo_dos_rpgs_de_jogadores_a_autores_de_jogos-y1FsQzM5.js?v=474567b4"),__vite__mapDeps([235,158,159]))},{path:"/blog/explorando_a_cultura_do_cosplay_em_rpg",name:"explorando_a_cultura_do_cosplay_em_rpg",component:()=>k(()=>import("./explorando_a_cultura_do_cosplay_em_rpg-YtEppM1K.js?v=474567b4"),__vite__mapDeps([236,158,159]))},{path:"/blog/rpgs_de_construcao_de_imperios_explorando_o_aspecto_estrategico",name:"rpgs_de_construcao_de_imperios_explorando_o_aspecto_estrategico",component:()=>k(()=>import("./rpgs_de_construcao_de_imperios_explorando_o_aspecto_estrategico-gQRfUx1f.js?v=474567b4"),__vite__mapDeps([237,158,159]))},{path:"/blog/uso_de_simbologia_e_mitologia_em_rpgs",name:"uso_de_simbologia_e_mitologia_em_rpgs",component:()=>k(()=>import("./uso_de_simbologia_e_mitologia_em_rpgs-rr3C4QLd.js?v=474567b4"),__vite__mapDeps([238,158,159]))},{path:"/blog/economia_nos_mundos_de_rpg_moedas_e_comercio",name:"economia_nos_mundos_de_rpg_moedas_e_comercio",component:()=>k(()=>import("./economia_nos_mundos_de_rpg_moedas_e_comercio-R7RFPLl9.js?v=474567b4"),__vite__mapDeps([239,158,159]))},{path:"/blog/importancia_da_diversidade_e_representacao_nos_jogos",name:"importancia_da_diversidade_e_representacao_nos_jogos",component:()=>k(()=>import("./importancia_da_diversidade_e_representacao_nos_jogos-YABkcFpQ.js?v=474567b4"),__vite__mapDeps([240,158,159]))},{path:"/blog/futuro_dos_jogos_em_nuvem_streaming_plataformas_de_assinaturas",name:"futuro_dos_jogos_em_nuvem_streaming_plataformas_de_assinaturas",component:()=>k(()=>import("./futuro_dos_jogos_em_nuvem_streaming_plataformas_de_assinaturas-sQWPkizo.js?v=474567b4"),__vite__mapDeps([241,158,159]))},{path:"/:catchAll(.*)*",name:"not-found",component:()=>k(()=>import("./NotFoundView-ljXq4mW0.js?v=474567b4"),__vite__mapDeps([242,243]))}]}),bL=()=>new Promise((t,e)=>{const n=hr(jn(),i=>{n(),t(i)},e)});lf.beforeEach((t,e)=>{if(t.path.toLowerCase().includes("mesa-virtual")&&!1)return{name:"campaigns-list"}});lf.beforeEach(async(t,e,n)=>{var i;if(t.matched.some(s=>s.meta.requiresAuth))if(await bL()){const s=jn(),r=Wn();if(!((i=s.currentUser)!=null&&i.uid))return;const o=await cb(Tt(r,"users",s.currentUser.uid));if(o.data()){const a=o.data();let l=!1;a.pictureURL===void 0&&(a.pictureURL="",l=!0),a.pictureFullPath===void 0&&(a.pictureFullPath="",l=!0),a.tier!==7&&(a.tier=7,l=!0),a.donationAmount===void 0&&(a.donationAmount=0,l=!0),l&&await rf(Tt(r,"users",s.currentUser.uid),a),n()}else{const a={name:s.currentUser.displayName||"",uid:s.currentUser.uid,campaignsId:[],publicProfile:!1,pictureURL:"",pictureFullPath:"",tier:7,donationAmount:0};await yo(Tt(r,"users",s.currentUser.uid),a),n()}}else n({name:"login-page"});else n()});function cf(t){return(cf=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(t)}function Xm(t,e,n,i,s,r,o){try{var a=t[r](o),l=a.value}catch(c){return void n(c)}a.done?e(l):Promise.resolve(l).then(i,s)}function EL(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}function $s(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function Jm(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),n.push.apply(n,i)}return n}function Lt(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?Jm(Object(n),!0).forEach(function(i){$s(t,i,n[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):Jm(Object(n)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(n,i))})}return t}function ss(t){return function(e){if(Array.isArray(e))return cu(e)}(t)||function(e){if(typeof Symbol<"u"&&Symbol.iterator in Object(e))return Array.from(e)}(t)||function(e,n){if(e){if(typeof e=="string")return cu(e,n);var i=Object.prototype.toString.call(e).slice(8,-1);if(i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set")return Array.from(e);if(i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return cu(e,n)}}(t)||function(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function cu(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,i=new Array(e);n<e;n++)i[n]=t[n];return i}var TL=function(t){return function(e,n){return ss(e.querySelectorAll(n)||[])}(t,'button:not([disabled]), select:not([disabled]), a[href]:not([disabled]), area[href]:not([disabled]), [contentEditable=""]:not([disabled]), [contentEditable="true"]:not([disabled]), [contentEditable="TRUE"]:not([disabled]), textarea:not([disabled]), iframe:not([disabled]), input:not([disabled]), summary:not([disabled]), [tabindex]:not([tabindex="-1"])')},Zm=function(t){return t==document.activeElement},IL=function(){function t(){(function(i,s){if(!(i instanceof s))throw new TypeError("Cannot call a class as a function")})(this,t),this.root=null,this.elements=[],this.onKeyDown=this.onKeyDown.bind(this),this.enable=this.enable.bind(this),this.disable=this.disable.bind(this),this.firstElement=this.firstElement.bind(this),this.lastElement=this.lastElement.bind(this)}var e,n;return e=t,(n=[{key:"lastElement",value:function(){return this.elements[this.elements.length-1]||null}},{key:"firstElement",value:function(){return this.elements[0]||null}},{key:"onKeyDown",value:function(i){if(function(s){return s.key==="Tab"||s.keyCode===9}(i)){if(!i.shiftKey)return!document.activeElement||Zm(this.lastElement())?(this.firstElement().focus(),void i.preventDefault()):void 0;Zm(this.firstElement())&&(this.lastElement().focus(),i.preventDefault())}}},{key:"enabled",value:function(){return!!this.root}},{key:"enable",value:function(i){i&&(this.root=i,this.elements=TL(this.root),this.root.addEventListener("keydown",this.onKeyDown))}},{key:"disable",value:function(){this.root.removeEventListener("keydown",this.onKeyDown),this.root=null}}])&&EL(e.prototype,n),t}(),eg=function(t){var e=t.targetTouches?t.targetTouches[0]:t;return{x:e.clientX,y:e.clientY}},ha=function(t,e,n){return typeof t!="number"&&(t=Math.min(e,n)||e),typeof n!="number"&&(n=Math.max(e,t)),Math.min(Math.max(e,t),n)},tg=function(t){return t&&Number(t.replace(/px$/,""))||0},dl={down:{pc:"mousedown",m:"touchstart"},move:{pc:"mousemove",m:"touchmove"},up:{pc:"mouseup",m:"touchend"}},da=function(t,e,n){e&&e.addEventListener(dl[t].pc,n),e&&e.addEventListener(dl[t].m,n,{passive:!1})},fa=function(t,e,n){e&&e.removeEventListener(dl[t].pc,n),e&&e.removeEventListener(dl[t].m,n)},uf=!1;if(typeof window<"u"){var ng={get passive(){uf=!0}};window.addEventListener("testPassive",null,ng),window.removeEventListener("testPassive",null,ng)}var Hr,zr,Ib=typeof window<"u"&&window.navigator&&window.navigator.platform&&(/iP(ad|hone|od)/.test(window.navigator.platform)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1),fi=[],fl=!1,qa=0,ig=-1,CL=function(t,e){var n=!1;return function(i){for(var s=[];i;){if(s.push(i),i.classList.contains("vfm"))return s;i=i.parentElement}return s}(t).forEach(function(i){(function(s){if(!s||s.nodeType!==Node.ELEMENT_NODE)return!1;var r=window.getComputedStyle(s);return["auto","scroll"].includes(r.overflowY)&&s.scrollHeight>s.clientHeight})(i)&&function(s,r){return!(s.scrollTop===0&&r<0||s.scrollTop+s.clientHeight+r>=s.scrollHeight&&r>0)}(i,e)&&(n=!0)}),n},Cb=function(t){return fi.some(function(){return CL(t,-qa)})},dh=function(t){var e=t||window.event;return!!Cb(e.target)||e.touches.length>1||(e.preventDefault&&e.preventDefault(),!1)},kL=function(t,e){if(t){if(!fi.some(function(i){return i.targetElement===t})){var n={targetElement:t,options:e||{}};fi=[].concat(ss(fi),[n]),Ib?(t.ontouchstart=function(i){i.targetTouches.length===1&&(ig=i.targetTouches[0].clientY)},t.ontouchmove=function(i){i.targetTouches.length===1&&function(s,r){qa=s.targetTouches[0].clientY-ig,!Cb(s.target)&&(r&&r.scrollTop===0&&qa>0||function(o){return!!o&&o.scrollHeight-o.scrollTop<=o.clientHeight}(r)&&qa<0?dh(s):s.stopPropagation())}(i,t)},fl||(document.addEventListener("touchmove",dh,uf?{passive:!1}:void 0),fl=!0)):function(i){if(zr===void 0){var s=!!i&&i.reserveScrollBarGap===!0,r=window.innerWidth-document.documentElement.clientWidth;if(s&&r>0){var o=parseInt(getComputedStyle(document.body).getPropertyValue("padding-right"),10);zr=document.body.style.paddingRight,document.body.style.paddingRight="".concat(o+r,"px")}}Hr===void 0&&(Hr=document.body.style.overflow,document.body.style.overflow="hidden")}(e)}}else console.error("disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices.")},uu=function(t){t?(fi=fi.filter(function(e){return e.targetElement!==t}),Ib?(t.ontouchstart=null,t.ontouchmove=null,fl&&fi.length===0&&(document.removeEventListener("touchmove",dh,uf?{passive:!1}:void 0),fl=!1)):fi.length||(zr!==void 0&&(document.body.style.paddingRight=zr,zr=void 0),Hr!==void 0&&(document.body.style.overflow=Hr,Hr=void 0))):console.error("enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices.")},pa=function(){},sg="enter",rg="entering",ma="leave",og="leavng",SL={t:"ns-resize",tr:"nesw-resize",r:"ew-resize",br:"nwse-resize",b:"ns-resize",bl:"nesw-resize",l:"ew-resize",tl:"nwse-resize"},Ra={props:{name:{type:String,default:null},modelValue:{type:Boolean,default:!1},ssr:{type:Boolean,default:!0},classes:{type:[String,Object,Array],default:""},overlayClass:{type:[String,Object,Array],default:""},contentClass:{type:[String,Object,Array],default:""},styles:{type:[Object,Array],default:function(){return{}}},overlayStyle:{type:[Object,Array],default:function(){return{}}},contentStyle:{type:[Object,Array],default:function(){return{}}},lockScroll:{type:Boolean,default:!0},hideOverlay:{type:Boolean,default:!1},clickToClose:{type:Boolean,default:!0},escToClose:{type:Boolean,default:!1},preventClick:{type:Boolean,default:!1},attach:{type:null,default:!1,validator:function(t){var e=cf(t);return e==="boolean"||e==="string"||t.nodeType===Node.ELEMENT_NODE}},transition:{type:[String,Object],default:"vfm"},overlayTransition:{type:[String,Object],default:"vfm"},keepOverlay:{type:Boolean,default:!1},zIndexAuto:{type:Boolean,default:!0},zIndexBase:{type:[String,Number],default:1e3},zIndex:{type:[Boolean,String,Number],default:!1},focusRetain:{type:Boolean,default:!0},focusTrap:{type:Boolean,default:!1},fitParent:{type:Boolean,default:!0},drag:{type:Boolean,default:!1},dragSelector:{type:String,default:""},keepChangedStyle:{type:Boolean,default:!1},resize:{type:Boolean,default:!1},resizeDirections:{type:Array,default:function(){return["t","tr","r","br","b","bl","l","tl"]},validator:function(t){return["t","tr","r","br","b","bl","l","tl"].filter(function(e){return t.indexOf(e)!==-1}).length===t.length}},minWidth:{type:Number,default:0},minHeight:{type:Number,default:0},maxWidth:{type:Number,default:1/0},maxHeight:{type:Number,default:1/0}},emits:["update:modelValue","click-outside","before-open","opened","before-close","closed","_before-open","_opened","_closed","drag:start","drag:move","drag:end","resize:start","resize:move","resize:end"],setup:function(t,e){var n=e.emit,i=Symbol("vfm"),s=ie(null),r=ie(null),o=ie(null),a=ie(null),l=ie(null),c=ie(null),u=ie(null),d=new IL,h=ie(!1),f=Bn({modal:!1,overlay:!1,resize:!1}),m=ie(null),y=ie(null),w=ie(!1),b=ie({}),v=ie({}),E=ie(null),_=ie(null),x=pa,q=pa,D=ve(function(){return typeof t.overlayTransition=="string"?{name:t.overlayTransition}:Lt({},t.overlayTransition)}),T=ve(function(){return typeof t.transition=="string"?{name:t.transition}:Lt({},t.transition)}),M=ve(function(){return(t.hideOverlay||m.value===ma)&&y.value===ma}),z=ve(function(){return t.zIndex===!1?!!t.zIndexAuto&&+t.zIndexBase+2*(u.value||0):t.zIndex}),Z=ve(function(){return Lt({},z.value!==!1&&{zIndex:z.value})}),j=ve(function(){var S=[v.value];return Array.isArray(t.contentStyle)?S.push.apply(S,ss(t.contentStyle)):S.push(t.contentStyle),S});function oe(){return{uid:i,props:t,emit:n,vfmContainer:r,vfmContent:o,vfmResize:a,vfmOverlayTransition:l,vfmTransition:c,getAttachElement:me,modalStackIndex:u,visibility:f,handleLockScroll:qe,$focusTrap:d,toggle:tt,params:b}}function we(){if(t.modelValue){if(n("_before-open",pe({type:"_before-open"})),Ne("before-open",!1))return void q("show");var S=me();if(S||t.attach===!1){if(t.attach!==!1){if(!s.value)return h.value=!0,void di(function(){we()});S.appendChild(s.value)}var U=t.api.openedModals.findIndex(function(X){return X.uid===i});U!==-1&&t.api.openedModals.splice(U,1),t.api.openedModals.push(oe()),u.value=t.api.openedModals.length-1,qe(),t.api.openedModals.filter(function(X){return X.uid!==i}).forEach(function(X,ke){X.getAttachElement()===S&&(X.modalStackIndex.value=ke,!X.props.keepOverlay&&(X.visibility.overlay=!1))}),h.value=!0,f.overlay=!0,f.modal=!0}else S!==!1&&console.warn("Unable to locate target ".concat(t.attach))}}function et(){var S=t.api.openedModals.findIndex(function(X){return X.uid===i});if(S!==-1&&t.api.openedModals.splice(S,1),t.api.openedModals.length>0){var U=t.api.openedModals[t.api.openedModals.length-1];U.props.focusTrap&&U.$focusTrap.firstElement().focus(),(U.props.focusRetain||U.props.focusTrap)&&U.vfmContainer.value.focus(),!U.props.hideOverlay&&(U.visibility.overlay=!0)}t.drag&&Di(),t.resize&&K(),E.value=null,f.overlay=!1,f.modal=!1}function qe(){t.modelValue&&di(function(){t.lockScroll?kL(r.value,{reserveScrollBarGap:!0}):uu(r.value)})}function me(){return t.attach!==!1&&(typeof t.attach=="string"?!!window&&window.document.querySelector(t.attach):t.attach)}function pe(){var S=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Lt({ref:oe()},S)}function Ne(S,U){var X=!1,ke=pe({type:S,stop:function(){X=!0}});return n(S,ke),!!X&&(w.value=!0,di(function(){n("update:modelValue",U)}),!0)}function $t(S,U,X){E.value="".concat(U,":").concat(X),n(E.value,S)}function tt(S,U){var X=arguments;return new Promise(function(ke,ue){x=function(g){ke(g),x=pa},q=function(g){ue(g),q=pa};var p=typeof S=="boolean"?S:!t.modelValue;p&&X.length===2&&(b.value=U),n("update:modelValue",p)})}function je(S){S.stopPropagation();var U,X="resize",ke="drag",ue=S.target.getAttribute("direction");if(ue)U=X;else{if(!function(ne,ae,be){return be===""||ss(ae.querySelectorAll(be)).includes(ne.target)}(S,o.value,t.dragSelector))return;U=ke}$t(S,U,"start");var p,g,I,A,O=eg(S),$=r.value.getBoundingClientRect(),B=o.value.getBoundingClientRect(),F=window.getComputedStyle(o.value).position==="absolute",H=tg(v.value.top),N=tg(v.value.left),J=function(){if(t.fitParent){var ne={absolute:function(){return{minTop:0,minLeft:0,maxTop:$.height-B.height,maxLeft:$.width-B.width}},relative:function(){return{minTop:H+$.top-B.top,minLeft:N+$.left-B.left,maxTop:H+$.bottom-B.bottom,maxLeft:N+$.right-B.right}}};return F?ne.absolute():ne.relative()}return{}}(),Q=U===X&&(p=document.body,g="cursor",I=SL[ue],A=p.style[g],p.style[g]=I,function(){p.style[g]=A}),ee=function(ne){ne.stopPropagation(),$t(ne,U,"move");var ae,be,Se=eg(ne),Ae={x:Se.x-O.x,y:Se.y-O.y};U===X&&(Ae=function(Qn,Qo,Mi,$i,At){var Ht=function(Ot){var en,Yn=Qo[Ot.axis];Yn=t.fitParent?ha(Ot.min,Yn,Ot.max):Yn;var Xn=ha(Ot.minEdge,Ot.getEdge(Yn),Ot.maxEdge);return Yn=Ot.getOffsetAxis(Xn,At),$s(en={},Ot.edgeName,Xn),$s(en,Ot.axis,Yn),en},Yo=function(Ot,en,Yn,Xn){var mf,gf=$i[en],vf=Mi[Ot]-$i[Ot],yf=(mf=en).charAt(0).toUpperCase()+mf.slice(1);return{axis:Yn,edgeName:en,min:Xn?vf:-gf,max:Xn?gf:vf,minEdge:t["min".concat(yf)],maxEdge:t["max".concat(yf)],getEdge:function(Pc){return $i[en]-Pc*(Xn?1:-1)},getOffsetAxis:function(Pc,t0){var _f=$i[en]-Pc;return t0?Xn?_f:0:(Xn?1:-1)*_f/2}}},e0={t:["top","height","y",!0],b:["bottom","height","y",!1],l:["left","width","x",!0],r:["right","width","x",!1]},Rc={x:0,y:0};return Qn.split("").forEach(function(Ot){var en=Yo.apply(void 0,ss(e0[Ot]));Rc=Lt(Lt({},Rc),Ht(en))}),Rc}(ue,Ae,$,B,F)),F?(ae=B.top-$.top+Ae.y,be=B.left-$.left+Ae.x):(ae=H+Ae.y,be=N+Ae.x),U===ke&&t.fitParent&&(ae=ha(J.minTop,ae,J.maxTop),be=ha(J.minLeft,be,J.maxLeft));var Vt=Lt(Lt(Lt({position:"relative",top:ae+"px",left:be+"px",margin:"unset",touchAction:"none"},F&&{position:"absolute",transform:"unset",width:B.width+"px",height:B.height+"px"}),Ae.width&&{width:Ae.width+"px"}),Ae.height&&{height:Ae.height+"px"});v.value=Lt(Lt({},v.value),Vt)};da("move",document,ee),da("up",document,function ne(ae){ae.stopPropagation(),U===X&&Q&&Q(),setTimeout(function(){$t(ae,U,"end")}),fa("move",document,ee),fa("up",document,ne)})}function Zt(){da("down",o.value,je),v.value.touchAction="none"}function Di(){fa("down",o.value,je)}function R(){f.resize=!0,di(function(){da("down",a.value,je)})}function K(){fa("down",a.value,je),f.resize=!1}return _t(function(){return t.modelValue},function(S){if(w.value)w.value=!1;else if(we(),!S){if(Ne("before-close",!0))return void q("hide");et()}}),_t(function(){return t.lockScroll},qe),_t(function(){return t.hideOverlay},function(S){t.modelValue&&!S&&(f.overlay=!0)}),_t(function(){return t.attach},we),_t(M,function(S){S&&(h.value=!1,r.value.style.display="none")},{flush:"post"}),_t(function(){return t.drag},function(S){h.value&&(S?Zt():Di())}),_t(function(){return t.resize},function(S){h.value&&(S?R():K())}),_t(function(){return t.keepChangedStyle},function(S){S||(v.value={})}),t.api.modals.push(oe()),ln(function(){we()}),Al(function(){var S;et(),t.lockScroll&&r.value&&uu(r.value),s==null||(S=s.value)===null||S===void 0||S.remove();var U=t.api.modals.findIndex(function(X){return X.uid===i});t.api.modals.splice(U,1)}),{root:s,vfmContainer:r,vfmContent:o,vfmResize:a,vfmOverlayTransition:l,vfmTransition:c,computedOverlayTransition:D,computedTransition:T,visible:h,visibility:f,params:b,calculateZIndex:z,bindStyle:Z,bindContentStyle:j,beforeOverlayEnter:function(){m.value=rg},afterOverlayEnter:function(){m.value=sg},beforeOverlayLeave:function(){m.value=og},afterOverlayLeave:function(){m.value=ma},beforeModalEnter:function(){y.value=rg},afterModalEnter:function(){y.value=sg,(t.focusRetain||t.focusTrap)&&r.value.focus(),t.focusTrap&&d.enable(r.value),t.drag&&Zt(),t.resize&&R(),n("_opened"),n("opened",pe({type:"opened"})),x("show")},beforeModalLeave:function(){y.value=og,d.enabled()&&d.disable()},afterModalLeave:function(){y.value=ma,u.value=null,t.lockScroll&&uu(r.value),t.keepChangedStyle||(v.value={});var S=!1,U=pe({type:"closed",stop:function(){S=!0}});n("_closed"),n("closed",U),x("hide"),S||(b.value={})},onMousedown:function(S){_.value=S==null?void 0:S.target},onMouseupContainer:function(){_.value===r.value&&E.value!=="resize:move"&&(n("click-outside",pe({type:"click-outside"})),t.clickToClose&&n("update:modelValue",!1))},onEsc:function(){h.value&&t.escToClose&&n("update:modelValue",!1)}}}},hu=dv();Si("data-v-2836fdb5");var AL={key:0,ref:"vfmResize",class:"vfm__resize vfm--absolute vfm--inset vfm--prevent-none vfm--select-none vfm--touch-none"};Ai();var xL=hu(function(t,e,n,i,s,r){return n.ssr||i.visible?Rf((L(),Pe("div",{key:0,ref:"root",style:i.bindStyle,class:["vfm vfm--inset",[n.attach===!1?"vfm--fixed":"vfm--absolute",{"vfm--prevent-none":n.preventClick}]],onKeydown:e[4]||(e[4]=Bv(function(){return i.onEsc&&i.onEsc.apply(i,arguments)},["esc"]))},[ye(Ti,Hs(i.computedOverlayTransition,{onBeforeEnter:i.beforeOverlayEnter,onAfterEnter:i.afterOverlayEnter,onBeforeLeave:i.beforeOverlayLeave,onAfterLeave:i.afterOverlayLeave}),{default:hu(function(){return[!n.hideOverlay&&i.visibility.overlay?(L(),Pe("div",{key:0,class:["vfm__overlay vfm--overlay vfm--absolute vfm--inset",n.overlayClass],style:n.overlayStyle},null,6)):De("v-if",!0)]}),_:1},16,["onBeforeEnter","onAfterEnter","onBeforeLeave","onAfterLeave"]),ye(Ti,Hs(i.computedTransition,{onBeforeEnter:i.beforeModalEnter,onAfterEnter:i.afterModalEnter,onBeforeLeave:i.beforeModalLeave,onAfterLeave:i.afterModalLeave}),{default:hu(function(){return[Rf(ye("div",{ref:"vfmContainer",class:["vfm__container vfm--absolute vfm--inset vfm--outline-none",n.classes],style:n.styles,"aria-expanded":i.visibility.modal.toString(),role:"dialog","aria-modal":"true",tabindex:"-1",onMouseup:e[2]||(e[2]=Kt(function(){return i.onMouseupContainer&&i.onMouseupContainer.apply(i,arguments)},["self"])),onMousedown:e[3]||(e[3]=Kt(function(){return i.onMousedown&&i.onMousedown.apply(i,arguments)},["self"]))},[ye("div",{ref:"vfmContent",class:["vfm__content",[n.contentClass,{"vfm--prevent-auto":n.preventClick}]],style:i.bindContentStyle,onMousedown:e[1]||(e[1]=function(o){return i.onMousedown(null)})},[Ei(t.$slots,"default",{params:i.params,close:function(){return t.$emit("update:modelValue",!1)}}),i.visibility.resize&&i.visibility.modal?(L(),Pe("div",AL,[(L(!0),Pe(He,null,Bs(n.resizeDirections,function(o){return L(),Pe("div",{key:o,direction:o,class:["vfm--resize-".concat(o),"vfm--absolute vfm--prevent-auto"]},null,10,["direction"])}),128))],512)):De("v-if",!0)],38)],46,["aria-expanded"]),[[Jf,i.visibility.modal]])]}),_:3},16,["onBeforeEnter","onAfterEnter","onBeforeLeave","onAfterLeave"])],38)),[[Jf,!n.ssr||i.visible]]):De("v-if",!0)});(function(t,e){e===void 0&&(e={});var n=e.insertAt;if(t&&typeof document<"u"){var i=document.head||document.getElementsByTagName("head")[0],s=document.createElement("style");s.type="text/css",n==="top"&&i.firstChild?i.insertBefore(s,i.firstChild):i.appendChild(s),s.styleSheet?s.styleSheet.cssText=t:s.appendChild(document.createTextNode(t))}})(`
.vfm--fixed[data-v-2836fdb5] {
  position: fixed;
}
.vfm--absolute[data-v-2836fdb5] {
  position: absolute;
}
.vfm--inset[data-v-2836fdb5] {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
.vfm--overlay[data-v-2836fdb5] {
  background-color: rgba(0, 0, 0, 0.5);
}
.vfm--prevent-none[data-v-2836fdb5] {
  pointer-events: none;
}
.vfm--prevent-auto[data-v-2836fdb5] {
  pointer-events: auto;
}
.vfm--outline-none[data-v-2836fdb5]:focus {
  outline: none;
}
.vfm-enter-active[data-v-2836fdb5],
.vfm-leave-active[data-v-2836fdb5] {
  transition: opacity 0.2s;
}
.vfm-enter-from[data-v-2836fdb5],
.vfm-leave-to[data-v-2836fdb5] {
  opacity: 0;
}
.vfm--touch-none[data-v-2836fdb5] {
  touch-action: none;
}
.vfm--select-none[data-v-2836fdb5] {
  -webkit-user-select: none;
     -moz-user-select: none;
      -ms-user-select: none;
          user-select: none;
}
.vfm--resize-tr[data-v-2836fdb5],
.vfm--resize-br[data-v-2836fdb5],
.vfm--resize-bl[data-v-2836fdb5],
.vfm--resize-tl[data-v-2836fdb5] {
  width: 12px;
  height: 12px;
  z-index: 10;
}
.vfm--resize-t[data-v-2836fdb5] {
  top: -6px;
  left: 0;
  width: 100%;
  height: 12px;
  cursor: ns-resize;
}
.vfm--resize-tr[data-v-2836fdb5] {
  top: -6px;
  right: -6px;
  cursor: nesw-resize;
}
.vfm--resize-r[data-v-2836fdb5] {
  top: 0;
  right: -6px;
  width: 12px;
  height: 100%;
  cursor: ew-resize;
}
.vfm--resize-br[data-v-2836fdb5] {
  bottom: -6px;
  right: -6px;
  cursor: nwse-resize;
}
.vfm--resize-b[data-v-2836fdb5] {
  bottom: -6px;
  left: 0;
  width: 100%;
  height: 12px;
  cursor: ns-resize;
}
.vfm--resize-bl[data-v-2836fdb5] {
  bottom: -6px;
  left: -6px;
  cursor: nesw-resize;
}
.vfm--resize-l[data-v-2836fdb5] {
  top: 0;
  left: -6px;
  width: 12px;
  height: 100%;
  cursor: ew-resize;
}
.vfm--resize-tl[data-v-2836fdb5] {
  top: -6px;
  left: -6px;
  cursor: nwse-resize;
}
`),Ra.render=xL,Ra.__scopeId="data-v-2836fdb5",Ra.__file="lib/VueFinalModal.vue";var fh={props:{},methods:{slice:function(t){this.api.dynamicModals.splice(t,1)},beforeOpen:function(t,e,n){var i,s=this;return(i=function*(){t.ref.params.value=e.params,yield s.$nextTick(),yield s.$nextTick(),e.value||(s.slice(n),e.reject("show"))},function(){var r=this,o=arguments;return new Promise(function(a,l){var c=i.apply(r,o);function u(h){Xm(c,a,l,u,d,"next",h)}function d(h){Xm(c,a,l,u,d,"throw",h)}u(void 0)})})()},isString:function(t){return typeof t=="string"}}},qL={class:"modals-container"};function ag(t,e){var n=Lt(Lt({},t),{},{props:Lt({},t.props)});return Object.assign(n.props,{api:{type:Object,default:function(){return e}}}),n}fh.render=function(t,e,n,i,s,r){return L(),Pe("div",qL,[(L(!0),Pe(He,null,Bs(t.api.dynamicModals,function(o,a){return L(),Pe($a(o.component),Hs({key:o.id},o.bind,{modelValue:o.value,"onUpdate:modelValue":function(l){return o.value=l}},Of(o.on),{on_closed:function(l){return r.slice(a)},on_beforeOpen:function(l){return r.beforeOpen(l,o)},on_opened:o.opened}),bE({_:2},[Bs(o.slots,function(l,c){return{name:c,fn:ze(function(){return[De(" eslint-disable vue/no-v-html "),r.isString(l)?(L(),Pe("div",{key:0,innerHTML:l},null,8,["innerHTML"])):(L(),Pe($a(l.component),Hs({key:1},l.bind,Of(l.on||{})),null,16))]})}})]),1040,["modelValue","onUpdate:modelValue","on_closed","on_beforeOpen","on_opened"])}),128))])},fh.__file="lib/ModalsContainer.vue";var lg=0,kb=function(){var t,e,n=(e=null,{show:function(i){for(var s=this,r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];switch(cf(i)){case"string":return this.toggle.apply(this,[i,!0].concat(o));case"object":return Promise.allSettled([new Promise(function(l,c){var u={value:!0,id:Symbol("dynamicModal"),component:e,bind:{},slots:{},on:{},params:o[0],reject:c,opened:function(){l("show")}};s.dynamicModals.push(wu(Object.assign(u,i)))})])}},hide:function(){for(var i=arguments.length,s=new Array(i),r=0;r<i;r++)s[r]=arguments[r];return this.toggle(s,!1)},hideAll:function(){return this.hide.apply(this,ss(this.openedModals.map(function(i){return i.props.name})))},toggle:function(i){for(var s=arguments.length,r=new Array(s>1?s-1:0),o=1;o<s;o++)r[o-1]=arguments[o];var a=Array.isArray(i)?this.get.apply(this,ss(i)):this.get(i);return Promise.allSettled(a.map(function(l){return l.toggle.apply(l,r)}))},get:function(){for(var i=arguments.length,s=new Array(i),r=0;r<i;r++)s[r]=arguments[r];return this.modals.filter(function(o){return s.includes(o.props.name)})},dynamicModals:wu([]),openedModals:[],modals:[],_setDefaultModal:function(i){e=i}});return $s(t={},"$vfm",n),$s(t,"VueFinalModal",function(i){var s=ag(Ra,i);return i._setDefaultModal(s),s}(n)),$s(t,"ModalsContainer",function(i){return ag(fh,i)}(n)),t},Ec=kb();Ec.$vfm;Ec.VueFinalModal;Ec.ModalsContainer;var Sb=function(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=lg===0?Ec:kb(),i=n.$vfm,s=n.VueFinalModal,r=n.ModalsContainer;lg+=1;var o=e.key||"$vfm",a=e.componentName||"VueFinalModal",l=e.dynamicContainerName||"ModalsContainer";Object.defineProperty(t.config.globalProperties,o,{get:function(){return i}}),t.provide(o,i),t.component(a,s),t.component(l,r)},Ab=function(t){return{install:function(e,n){var i=Object.assign({},t,n);Sb(e,i)}}};Ab.install=Sb;var RL={innerWidth(t){if(t){let e=t.offsetWidth,n=getComputedStyle(t);return e+=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight),e}return 0},width(t){if(t){let e=t.offsetWidth,n=getComputedStyle(t);return e-=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight),e}return 0},getWindowScrollTop(){let t=document.documentElement;return(window.pageYOffset||t.scrollTop)-(t.clientTop||0)},getWindowScrollLeft(){let t=document.documentElement;return(window.pageXOffset||t.scrollLeft)-(t.clientLeft||0)},getOuterWidth(t,e){if(t){let n=t.offsetWidth;if(e){let i=getComputedStyle(t);n+=parseFloat(i.marginLeft)+parseFloat(i.marginRight)}return n}return 0},getOuterHeight(t,e){if(t){let n=t.offsetHeight;if(e){let i=getComputedStyle(t);n+=parseFloat(i.marginTop)+parseFloat(i.marginBottom)}return n}return 0},getClientHeight(t,e){if(t){let n=t.clientHeight;if(e){let i=getComputedStyle(t);n+=parseFloat(i.marginTop)+parseFloat(i.marginBottom)}return n}return 0},getViewport(){let t=window,e=document,n=e.documentElement,i=e.getElementsByTagName("body")[0],s=t.innerWidth||n.clientWidth||i.clientWidth,r=t.innerHeight||n.clientHeight||i.clientHeight;return{width:s,height:r}},getOffset(t){if(t){let e=t.getBoundingClientRect();return{top:e.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:e.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}return{top:"auto",left:"auto"}},index(t){if(t){let e=t.parentNode.childNodes,n=0;for(let i=0;i<e.length;i++){if(e[i]===t)return n;e[i].nodeType===1&&n++}}return-1},addMultipleClasses(t,e){if(t&&e)if(t.classList){let n=e.split(" ");for(let i=0;i<n.length;i++)t.classList.add(n[i])}else{let n=e.split(" ");for(let i=0;i<n.length;i++)t.className+=" "+n[i]}},addClass(t,e){t&&e&&(t.classList?t.classList.add(e):t.className+=" "+e)},removeClass(t,e){t&&e&&(t.classList?t.classList.remove(e):t.className=t.className.replace(new RegExp("(^|\\b)"+e.split(" ").join("|")+"(\\b|$)","gi")," "))},hasClass(t,e){return t?t.classList?t.classList.contains(e):new RegExp("(^| )"+e+"( |$)","gi").test(t.className):!1},find(t,e){return this.isElement(t)?t.querySelectorAll(e):[]},findSingle(t,e){return this.isElement(t)?t.querySelector(e):null},getHeight(t){if(t){let e=t.offsetHeight,n=getComputedStyle(t);return e-=parseFloat(n.paddingTop)+parseFloat(n.paddingBottom)+parseFloat(n.borderTopWidth)+parseFloat(n.borderBottomWidth),e}return 0},getWidth(t){if(t){let e=t.offsetWidth,n=getComputedStyle(t);return e-=parseFloat(n.paddingLeft)+parseFloat(n.paddingRight)+parseFloat(n.borderLeftWidth)+parseFloat(n.borderRightWidth),e}return 0},absolutePosition(t,e){if(t){let n=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),i=n.height,s=n.width,r=e.offsetHeight,o=e.offsetWidth,a=e.getBoundingClientRect(),l=this.getWindowScrollTop(),c=this.getWindowScrollLeft(),u=this.getViewport(),d,h;a.top+r+i>u.height?(d=a.top+l-i,t.style.transformOrigin="bottom",d<0&&(d=l)):(d=r+a.top+l,t.style.transformOrigin="top"),a.left+s>u.width?h=Math.max(0,a.left+c+o-s):h=a.left+c,t.style.top=d+"px",t.style.left=h+"px"}},relativePosition(t,e){if(t){let n=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t);const i=e.offsetHeight,s=e.getBoundingClientRect(),r=this.getViewport();let o,a;s.top+i+n.height>r.height?(o=-1*n.height,t.style.transformOrigin="bottom",s.top+o<0&&(o=-1*s.top)):(o=i,t.style.transformOrigin="top"),n.width>r.width?a=s.left*-1:s.left+n.width>r.width?a=(s.left+n.width-r.width)*-1:a=0,t.style.top=o+"px",t.style.left=a+"px"}},getParents(t,e=[]){return t.parentNode===null?e:this.getParents(t.parentNode,e.concat([t.parentNode]))},getScrollableParents(t){let e=[];if(t){let n=this.getParents(t);const i=/(auto|scroll)/,s=r=>{let o=window.getComputedStyle(r,null);return i.test(o.getPropertyValue("overflow"))||i.test(o.getPropertyValue("overflowX"))||i.test(o.getPropertyValue("overflowY"))};for(let r of n){let o=r.nodeType===1&&r.dataset.scrollselectors;if(o){let a=o.split(",");for(let l of a){let c=this.findSingle(r,l);c&&s(c)&&e.push(c)}}r.nodeType!==9&&s(r)&&e.push(r)}}return e},getHiddenElementOuterHeight(t){if(t){t.style.visibility="hidden",t.style.display="block";let e=t.offsetHeight;return t.style.display="none",t.style.visibility="visible",e}return 0},getHiddenElementOuterWidth(t){if(t){t.style.visibility="hidden",t.style.display="block";let e=t.offsetWidth;return t.style.display="none",t.style.visibility="visible",e}return 0},getHiddenElementDimensions(t){if(t){let e={};return t.style.visibility="hidden",t.style.display="block",e.width=t.offsetWidth,e.height=t.offsetHeight,t.style.display="none",t.style.visibility="visible",e}return 0},fadeIn(t,e){if(t){t.style.opacity=0;let n=+new Date,i=0,s=function(){i=+t.style.opacity+(new Date().getTime()-n)/e,t.style.opacity=i,n=+new Date,+i<1&&(window.requestAnimationFrame&&requestAnimationFrame(s)||setTimeout(s,16))};s()}},fadeOut(t,e){if(t){let n=1,i=50,s=e,r=i/s,o=setInterval(()=>{n-=r,n<=0&&(n=0,clearInterval(o)),t.style.opacity=n},i)}},getUserAgent(){return navigator.userAgent},appendChild(t,e){if(this.isElement(e))e.appendChild(t);else if(e.el&&e.elElement)e.elElement.appendChild(t);else throw new Error("Cannot append "+e+" to "+t)},isElement(t){return typeof HTMLElement=="object"?t instanceof HTMLElement:t&&typeof t=="object"&&t!==null&&t.nodeType===1&&typeof t.nodeName=="string"},scrollInView(t,e){let n=getComputedStyle(t).getPropertyValue("borderTopWidth"),i=n?parseFloat(n):0,s=getComputedStyle(t).getPropertyValue("paddingTop"),r=s?parseFloat(s):0,o=t.getBoundingClientRect(),l=e.getBoundingClientRect().top+document.body.scrollTop-(o.top+document.body.scrollTop)-i-r,c=t.scrollTop,u=t.clientHeight,d=this.getOuterHeight(e);l<0?t.scrollTop=c+l:l+d>u&&(t.scrollTop=c+l-u+d)},clearSelection(){if(window.getSelection)window.getSelection().empty?window.getSelection().empty():window.getSelection().removeAllRanges&&window.getSelection().rangeCount>0&&window.getSelection().getRangeAt(0).getClientRects().length>0&&window.getSelection().removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}},getSelection(){return window.getSelection?window.getSelection().toString():document.getSelection?document.getSelection().toString():document.selection?document.selection.createRange().text:null},calculateScrollbarWidth(){if(this.calculatedScrollbarWidth!=null)return this.calculatedScrollbarWidth;let t=document.createElement("div");t.className="p-scrollbar-measure",document.body.appendChild(t);let e=t.offsetWidth-t.clientWidth;return document.body.removeChild(t),this.calculatedScrollbarWidth=e,e},getBrowser(){if(!this.browser){let t=this.resolveUserAgent();this.browser={},t.browser&&(this.browser[t.browser]=!0,this.browser.version=t.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser},resolveUserAgent(){let t=navigator.userAgent.toLowerCase(),e=/(chrome)[ ]([\w.]+)/.exec(t)||/(webkit)[ ]([\w.]+)/.exec(t)||/(opera)(?:.*version|)[ ]([\w.]+)/.exec(t)||/(msie) ([\w.]+)/.exec(t)||t.indexOf("compatible")<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(t)||[];return{browser:e[1]||"",version:e[2]||"0"}},isVisible(t){return t&&t.offsetParent!=null},invokeElementMethod(t,e,n){t[e].apply(t,n)},isExist(t){return!!(t!==null&&typeof t<"u"&&t.nodeName&&t.parentNode)},isClient(){return!!(typeof window<"u"&&window.document&&window.document.createElement)},focus(t,e){t&&document.activeElement!==t&&t.focus(e)},isFocusableElement(t,e=""){return this.isElement(t)?t.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`):!1},getFocusableElements(t,e=""){let n=this.find(t,`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${e}`),i=[];for(let s of n)getComputedStyle(s).display!="none"&&getComputedStyle(s).visibility!="hidden"&&i.push(s);return i},getFirstFocusableElement(t,e){const n=this.getFocusableElements(t,e);return n.length>0?n[0]:null},getLastFocusableElement(t,e){const n=this.getFocusableElements(t,e);return n.length>0?n[n.length-1]:null},getNextFocusableElement(t,e,n){const i=this.getFocusableElements(t,n),s=i.length>0?i.findIndex(o=>o===e):-1,r=s>-1&&i.length>=s+1?s+1:-1;return r>-1?i[r]:null},isClickable(t){if(t){const e=t.nodeName,n=t.parentElement&&t.parentElement.nodeName;return e==="INPUT"||e==="TEXTAREA"||e==="BUTTON"||e==="A"||n==="INPUT"||n==="TEXTAREA"||n==="BUTTON"||n==="A"||!!t.closest(".p-button, .p-checkbox, .p-radiobutton")}return!1},applyStyle(t,e){if(typeof e=="string")t.style.cssText=e;else for(let n in e)t.style[n]=e[n]},isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream},isAndroid(){return/(android)/i.test(navigator.userAgent)},isTouchDevice(){return"ontouchstart"in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0},exportCSV(t,e){let n=new Blob([t],{type:"application/csv;charset=utf-8;"});if(window.navigator.msSaveOrOpenBlob)navigator.msSaveOrOpenBlob(n,e+".csv");else{let i=document.createElement("a");i.download!==void 0?(i.setAttribute("href",URL.createObjectURL(n)),i.setAttribute("download",e+".csv"),i.style.display="none",document.body.appendChild(i),i.click(),document.body.removeChild(i)):(t="data:text/csv;charset=utf-8,"+t,window.open(encodeURI(t)))}}};const gt={STARTS_WITH:"startsWith",CONTAINS:"contains",NOT_CONTAINS:"notContains",ENDS_WITH:"endsWith",EQUALS:"equals",NOT_EQUALS:"notEquals",IN:"in",LESS_THAN:"lt",LESS_THAN_OR_EQUAL_TO:"lte",GREATER_THAN:"gt",GREATER_THAN_OR_EQUAL_TO:"gte",BETWEEN:"between",DATE_IS:"dateIs",DATE_IS_NOT:"dateIsNot",DATE_BEFORE:"dateBefore",DATE_AFTER:"dateAfter"},cg={ripple:!1,inputStyle:"outlined",locale:{startsWith:"Starts with",contains:"Contains",notContains:"Not contains",endsWith:"Ends with",equals:"Equals",notEquals:"Not equals",noFilter:"No Filter",lt:"Less than",lte:"Less than or equal to",gt:"Greater than",gte:"Greater than or equal to",dateIs:"Date is",dateIsNot:"Date is not",dateBefore:"Date is before",dateAfter:"Date is after",clear:"Clear",apply:"Apply",matchAll:"Match All",matchAny:"Match Any",addRule:"Add Rule",removeRule:"Remove Rule",accept:"Yes",reject:"No",choose:"Choose",upload:"Upload",cancel:"Cancel",completed:"Completed",pending:"Pending",dayNames:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],dayNamesShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dayNamesMin:["Su","Mo","Tu","We","Th","Fr","Sa"],monthNames:["January","February","March","April","May","June","July","August","September","October","November","December"],monthNamesShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],chooseYear:"Choose Year",chooseMonth:"Choose Month",chooseDate:"Choose Date",prevDecade:"Previous Decade",nextDecade:"Next Decade",prevYear:"Previous Year",nextYear:"Next Year",prevMonth:"Previous Month",nextMonth:"Next Month",prevHour:"Previous Hour",nextHour:"Next Hour",prevMinute:"Previous Minute",nextMinute:"Next Minute",prevSecond:"Previous Second",nextSecond:"Next Second",am:"am",pm:"pm",today:"Today",weekHeader:"Wk",firstDayOfWeek:0,dateFormat:"mm/dd/yy",weak:"Weak",medium:"Medium",strong:"Strong",passwordPrompt:"Enter a password",emptyFilterMessage:"No results found",searchMessage:"{0} results are available",selectionMessage:"{0} items selected",emptySelectionMessage:"No selected item",emptySearchMessage:"No results found",emptyMessage:"No available options",aria:{trueLabel:"True",falseLabel:"False",nullLabel:"Not Selected",star:"1 star",stars:"{star} stars",selectAll:"All items selected",unselectAll:"All items unselected",close:"Close",previous:"Previous",next:"Next",navigation:"Navigation",scrollTop:"Scroll Top",moveTop:"Move Top",moveUp:"Move Up",moveDown:"Move Down",moveBottom:"Move Bottom",moveToTarget:"Move to Target",moveToSource:"Move to Source",moveAllToTarget:"Move All to Target",moveAllToSource:"Move All to Source",pageLabel:"{page}",firstPageLabel:"First Page",lastPageLabel:"Last Page",nextPageLabel:"Next Page",prevPageLabel:"Previous Page",rowsPerPageLabel:"Rows per page",jumpToPageDropdownLabel:"Jump to Page Dropdown",jumpToPageInputLabel:"Jump to Page Input",selectRow:"Row Selected",unselectRow:"Row Unselected",expandRow:"Row Expanded",collapseRow:"Row Collapsed",showFilterMenu:"Show Filter Menu",hideFilterMenu:"Hide Filter Menu",filterOperator:"Filter Operator",filterConstraint:"Filter Constraint",editRow:"Row Edit",saveEdit:"Save Edit",cancelEdit:"Cancel Edit",listView:"List View",gridView:"Grid View",slide:"Slide",slideNumber:"{slideNumber}",zoomImage:"Zoom Image",zoomIn:"Zoom In",zoomOut:"Zoom Out",rotateRight:"Rotate Right",rotateLeft:"Rotate Left"}},filterMatchModeOptions:{text:[gt.STARTS_WITH,gt.CONTAINS,gt.NOT_CONTAINS,gt.ENDS_WITH,gt.EQUALS,gt.NOT_EQUALS],numeric:[gt.EQUALS,gt.NOT_EQUALS,gt.LESS_THAN,gt.LESS_THAN_OR_EQUAL_TO,gt.GREATER_THAN,gt.GREATER_THAN_OR_EQUAL_TO],date:[gt.DATE_IS,gt.DATE_IS_NOT,gt.DATE_BEFORE,gt.DATE_AFTER]},zIndex:{modal:1100,overlay:1e3,menu:1e3,tooltip:1100}},PL=Symbol();function OL(t,e,n,i){const s=document.getElementById(n),r=s.cloneNode(!0),o=s.getAttribute("href").replace(t,e);r.setAttribute("id",n+"-clone"),r.setAttribute("href",o),r.addEventListener("load",()=>{s.remove(),r.setAttribute("id",n),i&&i()}),s.parentNode&&s.parentNode.insertBefore(r,s.nextSibling)}var LL={install:(t,e)=>{let n=e?{...cg,...e}:{...cg};const i={config:Bn(n),changeTheme:OL};t.config.globalProperties.$primevue=i,t.provide(PL,i)}};const ug=function(){try{return window.Quill}catch{return null}}();var xb={name:"Editor",emits:["update:modelValue","text-change","selection-change","load"],props:{modelValue:String,placeholder:String,readonly:Boolean,formats:Array,editorStyle:null,modules:null},data(){return{reRenderColorKey:0}},quill:null,watch:{modelValue(t,e){t!==e&&this.quill&&!this.quill.hasFocus()&&(this.reRenderColorKey++,this.renderValue(t))}},mounted(){const t={modules:{toolbar:this.$refs.toolbarElement,...this.modules},readOnly:this.readonly,theme:"snow",formats:this.formats,placeholder:this.placeholder};ug?(this.quill=new ug(this.$refs.editorElement,t),this.initQuill(),this.handleLoad()):k(()=>import("./quill-OFcVbw76.js?v=474567b4").then(e=>e.q),__vite__mapDeps([244,16])).then(e=>{e&&RL.isExist(this.$refs.editorElement)&&(e.default?this.quill=new e.default(this.$refs.editorElement,t):this.quill=new e(this.$refs.editorElement,t),this.initQuill())}).then(()=>{this.handleLoad()})},beforeUnmount(){this.quill=null},methods:{renderValue(t){this.quill&&(t?this.quill.setContents(this.quill.clipboard.convert(t)):this.quill.setText(""))},initQuill(){this.renderValue(this.modelValue),this.quill.on("text-change",(t,e,n)=>{if(n==="user"){let i=this.$refs.editorElement.children[0].innerHTML,s=this.quill.getText().trim();i==="<p><br></p>"&&(i=""),this.$emit("update:modelValue",i),this.$emit("text-change",{htmlValue:i,textValue:s,delta:t,source:n,instance:this.quill})}}),this.quill.on("selection-change",(t,e,n)=>{let i=this.$refs.editorElement.children[0].innerHTML,s=this.quill.getText().trim();this.$emit("selection-change",{htmlValue:i,textValue:s,range:t,oldRange:e,source:n,instance:this.quill})})},handleLoad(){this.quill&&this.quill.getModule("toolbar")&&this.$emit("load",{instance:this.quill})}}};const NL={class:"p-editor-container"},DL={ref:"toolbarElement",class:"p-editor-toolbar"},ML=C("span",{class:"ql-formats"},[C("select",{class:"ql-header",defaultValue:"0"},[C("option",{value:"1"},"Heading"),C("option",{value:"2"},"Subheading"),C("option",{value:"0"},"Normal")]),C("select",{class:"ql-font"},[C("option"),C("option",{value:"serif"}),C("option",{value:"monospace"})])],-1),$L=C("span",{class:"ql-formats"},[C("button",{class:"ql-bold",type:"button"}),C("button",{class:"ql-italic",type:"button"}),C("button",{class:"ql-underline",type:"button"})],-1),VL=C("select",{class:"ql-color"},null,-1),FL=C("select",{class:"ql-background"},null,-1),UL=[VL,FL],BL=C("span",{class:"ql-formats"},[C("button",{class:"ql-list",value:"ordered",type:"button"}),C("button",{class:"ql-list",value:"bullet",type:"button"}),C("select",{class:"ql-align"},[C("option",{defaultValue:""}),C("option",{value:"center"}),C("option",{value:"right"}),C("option",{value:"justify"})])],-1),HL=Jt('<span class="ql-formats"><button class="ql-link" type="button"></button><button class="ql-image" type="button"></button><button class="ql-code-block" type="button"></button></span><span class="ql-formats"><button class="ql-clean" type="button"></button></span>',2);function zL(t,e,n,i,s,r){return L(),W("div",NL,[C("div",DL,[Ei(t.$slots,"toolbar",{},()=>[ML,$L,(L(),W("span",{key:s.reRenderColorKey,class:"ql-formats"},UL)),BL,HL])],512),C("div",{ref:"editorElement",class:"p-editor-content",style:fn(n.editorStyle)},null,4)])}function jL(t,e){e===void 0&&(e={});var n=e.insertAt;if(!(!t||typeof document>"u")){var i=document.head||document.getElementsByTagName("head")[0],s=document.createElement("style");s.type="text/css",n==="top"&&i.firstChild?i.insertBefore(s,i.firstChild):i.appendChild(s),s.styleSheet?s.styleSheet.cssText=t:s.appendChild(document.createTextNode(t))}}var WL=`
/*!
 * Quill Editor v1.3.3
 * https://quilljs.com/
 * Copyright (c) 2014, Jason Chen
 * Copyright (c) 2013, salesforce.com
 */
.ql-container {
    box-sizing: border-box;
    font-family: Helvetica, Arial, sans-serif;
    font-size: 13px;
    height: 100%;
    margin: 0px;
    position: relative;
}
.ql-container.ql-disabled .ql-tooltip {
    visibility: hidden;
}
.ql-container.ql-disabled .ql-editor ul[data-checked] > li::before {
    pointer-events: none;
}
.ql-clipboard {
    left: -100000px;
    height: 1px;
    overflow-y: hidden;
    position: absolute;
    top: 50%;
}
.ql-clipboard p {
    margin: 0;
    padding: 0;
}
.ql-editor {
    box-sizing: border-box;
    line-height: 1.42;
    height: 100%;
    outline: none;
    overflow-y: auto;
    padding: 12px 15px;
    tab-size: 4;
    -moz-tab-size: 4;
    text-align: left;
    white-space: pre-wrap;
    word-wrap: break-word;
}
.ql-editor > * {
    cursor: text;
}
.ql-editor p,
.ql-editor ol,
.ql-editor ul,
.ql-editor pre,
.ql-editor blockquote,
.ql-editor h1,
.ql-editor h2,
.ql-editor h3,
.ql-editor h4,
.ql-editor h5,
.ql-editor h6 {
    margin: 0;
    padding: 0;
    counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol,
.ql-editor ul {
    padding-left: 1.5rem;
}
.ql-editor ol > li,
.ql-editor ul > li {
    list-style-type: none;
}
.ql-editor ul > li::before {
    content: '\\2022';
}
.ql-editor ul[data-checked='true'],
.ql-editor ul[data-checked='false'] {
    pointer-events: none;
}
.ql-editor ul[data-checked='true'] > li *,
.ql-editor ul[data-checked='false'] > li * {
    pointer-events: all;
}
.ql-editor ul[data-checked='true'] > li::before,
.ql-editor ul[data-checked='false'] > li::before {
    color: #777;
    cursor: pointer;
    pointer-events: all;
}
.ql-editor ul[data-checked='true'] > li::before {
    content: '\\2611';
}
.ql-editor ul[data-checked='false'] > li::before {
    content: '\\2610';
}
.ql-editor li::before {
    display: inline-block;
    white-space: nowrap;
    width: 1.2rem;
}
.ql-editor li:not(.ql-direction-rtl)::before {
    margin-left: -1.5rem;
    margin-right: 0.3rem;
    text-align: right;
}
.ql-editor li.ql-direction-rtl::before {
    margin-left: 0.3rem;
    margin-right: -1.5rem;
}
.ql-editor ol li:not(.ql-direction-rtl),
.ql-editor ul li:not(.ql-direction-rtl) {
    padding-left: 1.5rem;
}
.ql-editor ol li.ql-direction-rtl,
.ql-editor ul li.ql-direction-rtl {
    padding-right: 1.5rem;
}
.ql-editor ol li {
    counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    counter-increment: list-0;
}
.ql-editor ol li:before {
    content: counter(list-0, decimal) '. ';
}
.ql-editor ol li.ql-indent-1 {
    counter-increment: list-1;
}
.ql-editor ol li.ql-indent-1:before {
    content: counter(list-1, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-1 {
    counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-2 {
    counter-increment: list-2;
}
.ql-editor ol li.ql-indent-2:before {
    content: counter(list-2, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-2 {
    counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-3 {
    counter-increment: list-3;
}
.ql-editor ol li.ql-indent-3:before {
    content: counter(list-3, decimal) '. ';
}
.ql-editor ol li.ql-indent-3 {
    counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-4 {
    counter-increment: list-4;
}
.ql-editor ol li.ql-indent-4:before {
    content: counter(list-4, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-4 {
    counter-reset: list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-5 {
    counter-increment: list-5;
}
.ql-editor ol li.ql-indent-5:before {
    content: counter(list-5, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-5 {
    counter-reset: list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-6 {
    counter-increment: list-6;
}
.ql-editor ol li.ql-indent-6:before {
    content: counter(list-6, decimal) '. ';
}
.ql-editor ol li.ql-indent-6 {
    counter-reset: list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-7 {
    counter-increment: list-7;
}
.ql-editor ol li.ql-indent-7:before {
    content: counter(list-7, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-7 {
    counter-reset: list-8 list-9;
}
.ql-editor ol li.ql-indent-8 {
    counter-increment: list-8;
}
.ql-editor ol li.ql-indent-8:before {
    content: counter(list-8, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-8 {
    counter-reset: list-9;
}
.ql-editor ol li.ql-indent-9 {
    counter-increment: list-9;
}
.ql-editor ol li.ql-indent-9:before {
    content: counter(list-9, decimal) '. ';
}
.ql-editor .ql-indent-1:not(.ql-direction-rtl) {
    padding-left: 3rem;
}
.ql-editor li.ql-indent-1:not(.ql-direction-rtl) {
    padding-left: 4.5rem;
}
.ql-editor .ql-indent-1.ql-direction-rtl.ql-align-right {
    padding-right: 3rem;
}
.ql-editor li.ql-indent-1.ql-direction-rtl.ql-align-right {
    padding-right: 4.5rem;
}
.ql-editor .ql-indent-2:not(.ql-direction-rtl) {
    padding-left: 6rem;
}
.ql-editor li.ql-indent-2:not(.ql-direction-rtl) {
    padding-left: 7.5rem;
}
.ql-editor .ql-indent-2.ql-direction-rtl.ql-align-right {
    padding-right: 6rem;
}
.ql-editor li.ql-indent-2.ql-direction-rtl.ql-align-right {
    padding-right: 7.5rem;
}
.ql-editor .ql-indent-3:not(.ql-direction-rtl) {
    padding-left: 9rem;
}
.ql-editor li.ql-indent-3:not(.ql-direction-rtl) {
    padding-left: 10.5rem;
}
.ql-editor .ql-indent-3.ql-direction-rtl.ql-align-right {
    padding-right: 9rem;
}
.ql-editor li.ql-indent-3.ql-direction-rtl.ql-align-right {
    padding-right: 10.5rem;
}
.ql-editor .ql-indent-4:not(.ql-direction-rtl) {
    padding-left: 12rem;
}
.ql-editor li.ql-indent-4:not(.ql-direction-rtl) {
    padding-left: 13.5rem;
}
.ql-editor .ql-indent-4.ql-direction-rtl.ql-align-right {
    padding-right: 12rem;
}
.ql-editor li.ql-indent-4.ql-direction-rtl.ql-align-right {
    padding-right: 13.5rem;
}
.ql-editor .ql-indent-5:not(.ql-direction-rtl) {
    padding-left: 15rem;
}
.ql-editor li.ql-indent-5:not(.ql-direction-rtl) {
    padding-left: 16.5rem;
}
.ql-editor .ql-indent-5.ql-direction-rtl.ql-align-right {
    padding-right: 15rem;
}
.ql-editor li.ql-indent-5.ql-direction-rtl.ql-align-right {
    padding-right: 16.5rem;
}
.ql-editor .ql-indent-6:not(.ql-direction-rtl) {
    padding-left: 18rem;
}
.ql-editor li.ql-indent-6:not(.ql-direction-rtl) {
    padding-left: 19.5rem;
}
.ql-editor .ql-indent-6.ql-direction-rtl.ql-align-right {
    padding-right: 18rem;
}
.ql-editor li.ql-indent-6.ql-direction-rtl.ql-align-right {
    padding-right: 19.5rem;
}
.ql-editor .ql-indent-7:not(.ql-direction-rtl) {
    padding-left: 21rem;
}
.ql-editor li.ql-indent-7:not(.ql-direction-rtl) {
    padding-left: 22.5rem;
}
.ql-editor .ql-indent-7.ql-direction-rtl.ql-align-right {
    padding-right: 21rem;
}
.ql-editor li.ql-indent-7.ql-direction-rtl.ql-align-right {
    padding-right: 22.5rem;
}
.ql-editor .ql-indent-8:not(.ql-direction-rtl) {
    padding-left: 24rem;
}
.ql-editor li.ql-indent-8:not(.ql-direction-rtl) {
    padding-left: 25.5rem;
}
.ql-editor .ql-indent-8.ql-direction-rtl.ql-align-right {
    padding-right: 24rem;
}
.ql-editor li.ql-indent-8.ql-direction-rtl.ql-align-right {
    padding-right: 25.5rem;
}
.ql-editor .ql-indent-9:not(.ql-direction-rtl) {
    padding-left: 27rem;
}
.ql-editor li.ql-indent-9:not(.ql-direction-rtl) {
    padding-left: 28.5rem;
}
.ql-editor .ql-indent-9.ql-direction-rtl.ql-align-right {
    padding-right: 27rem;
}
.ql-editor li.ql-indent-9.ql-direction-rtl.ql-align-right {
    padding-right: 28.5rem;
}
.ql-editor .ql-video {
    display: block;
    max-width: 100%;
}
.ql-editor .ql-video.ql-align-center {
    margin: 0 auto;
}
.ql-editor .ql-video.ql-align-right {
    margin: 0 0 0 auto;
}
.ql-editor .ql-bg-black {
    background-color: #000;
}
.ql-editor .ql-bg-red {
    background-color: #e60000;
}
.ql-editor .ql-bg-orange {
    background-color: #f90;
}
.ql-editor .ql-bg-yellow {
    background-color: #ff0;
}
.ql-editor .ql-bg-green {
    background-color: #008a00;
}
.ql-editor .ql-bg-blue {
    background-color: #06c;
}
.ql-editor .ql-bg-purple {
    background-color: #93f;
}
.ql-editor .ql-color-white {
    color: #fff;
}
.ql-editor .ql-color-red {
    color: #e60000;
}
.ql-editor .ql-color-orange {
    color: #f90;
}
.ql-editor .ql-color-yellow {
    color: #ff0;
}
.ql-editor .ql-color-green {
    color: #008a00;
}
.ql-editor .ql-color-blue {
    color: #06c;
}
.ql-editor .ql-color-purple {
    color: #93f;
}
.ql-editor .ql-font-serif {
    font-family: Georgia, Times New Roman, serif;
}
.ql-editor .ql-font-monospace {
    font-family: Monaco, Courier New, monospace;
}
.ql-editor .ql-size-small {
    font-size: 0.75rem;
}
.ql-editor .ql-size-large {
    font-size: 1.5rem;
}
.ql-editor .ql-size-huge {
    font-size: 2.5rem;
}
.ql-editor .ql-direction-rtl {
    direction: rtl;
    text-align: inherit;
}
.ql-editor .ql-align-center {
    text-align: center;
}
.ql-editor .ql-align-justify {
    text-align: justify;
}
.ql-editor .ql-align-right {
    text-align: right;
}
.ql-editor.ql-blank::before {
    color: rgba(0, 0, 0, 0.6);
    content: attr(data-placeholder);
    font-style: italic;
    left: 15px;
    pointer-events: none;
    position: absolute;
    right: 15px;
}
.ql-snow.ql-toolbar:after,
.ql-snow .ql-toolbar:after {
    clear: both;
    content: '';
    display: table;
}
.ql-snow.ql-toolbar button,
.ql-snow .ql-toolbar button {
    background: none;
    border: none;
    cursor: pointer;
    display: inline-block;
    float: left;
    height: 24px;
    padding: 3px 5px;
    width: 28px;
}
.ql-snow.ql-toolbar button svg,
.ql-snow .ql-toolbar button svg {
    float: left;
    height: 100%;
}
.ql-snow.ql-toolbar button:active:hover,
.ql-snow .ql-toolbar button:active:hover {
    outline: none;
}
.ql-snow.ql-toolbar input.ql-image[type='file'],
.ql-snow .ql-toolbar input.ql-image[type='file'] {
    display: none;
}
.ql-snow.ql-toolbar button:hover,
.ql-snow .ql-toolbar button:hover,
.ql-snow.ql-toolbar button:focus,
.ql-snow .ql-toolbar button:focus,
.ql-snow.ql-toolbar button.ql-active,
.ql-snow .ql-toolbar button.ql-active,
.ql-snow.ql-toolbar .ql-picker-label:hover,
.ql-snow .ql-toolbar .ql-picker-label:hover,
.ql-snow.ql-toolbar .ql-picker-label.ql-active,
.ql-snow .ql-toolbar .ql-picker-label.ql-active,
.ql-snow.ql-toolbar .ql-picker-item:hover,
.ql-snow .ql-toolbar .ql-picker-item:hover,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected {
    color: #06c;
}
.ql-snow.ql-toolbar button:hover .ql-fill,
.ql-snow .ql-toolbar button:hover .ql-fill,
.ql-snow.ql-toolbar button:focus .ql-fill,
.ql-snow .ql-toolbar button:focus .ql-fill,
.ql-snow.ql-toolbar button.ql-active .ql-fill,
.ql-snow .ql-toolbar button.ql-active .ql-fill,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-fill,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-fill,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-fill,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-fill,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-fill,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-fill,
.ql-snow.ql-toolbar button:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar button:focus .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button:focus .ql-stroke.ql-fill,
.ql-snow.ql-toolbar button.ql-active .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button.ql-active .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill {
    fill: #06c;
}
.ql-snow.ql-toolbar button:hover .ql-stroke,
.ql-snow .ql-toolbar button:hover .ql-stroke,
.ql-snow.ql-toolbar button:focus .ql-stroke,
.ql-snow .ql-toolbar button:focus .ql-stroke,
.ql-snow.ql-toolbar button.ql-active .ql-stroke,
.ql-snow .ql-toolbar button.ql-active .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
.ql-snow.ql-toolbar button:hover .ql-stroke-miter,
.ql-snow .ql-toolbar button:hover .ql-stroke-miter,
.ql-snow.ql-toolbar button:focus .ql-stroke-miter,
.ql-snow .ql-toolbar button:focus .ql-stroke-miter,
.ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
.ql-snow .ql-toolbar button.ql-active .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter {
    stroke: #06c;
}
@media (pointer: coarse) {
.ql-snow.ql-toolbar button:hover:not(.ql-active),
    .ql-snow .ql-toolbar button:hover:not(.ql-active) {
        color: #444;
}
.ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-fill,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-fill,
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill {
        fill: #444;
}
.ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke,
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter {
        stroke: #444;
}
}
.ql-snow {
    box-sizing: border-box;
}
.ql-snow * {
    box-sizing: border-box;
}
.ql-snow .ql-hidden {
    display: none;
}
.ql-snow .ql-out-bottom,
.ql-snow .ql-out-top {
    visibility: hidden;
}
.ql-snow .ql-tooltip {
    position: absolute;
    transform: translateY(10px);
}
.ql-snow .ql-tooltip a {
    cursor: pointer;
    text-decoration: none;
}
.ql-snow .ql-tooltip.ql-flip {
    transform: translateY(-10px);
}
.ql-snow .ql-formats {
    display: inline-block;
    vertical-align: middle;
}
.ql-snow .ql-formats:after {
    clear: both;
    content: '';
    display: table;
}
.ql-snow .ql-stroke {
    fill: none;
    stroke: #444;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2;
}
.ql-snow .ql-stroke-miter {
    fill: none;
    stroke: #444;
    stroke-miterlimit: 10;
    stroke-width: 2;
}
.ql-snow .ql-fill,
.ql-snow .ql-stroke.ql-fill {
    fill: #444;
}
.ql-snow .ql-empty {
    fill: none;
}
.ql-snow .ql-even {
    fill-rule: evenodd;
}
.ql-snow .ql-thin,
.ql-snow .ql-stroke.ql-thin {
    stroke-width: 1;
}
.ql-snow .ql-transparent {
    opacity: 0.4;
}
.ql-snow .ql-direction svg:last-child {
    display: none;
}
.ql-snow .ql-direction.ql-active svg:last-child {
    display: inline;
}
.ql-snow .ql-direction.ql-active svg:first-child {
    display: none;
}
.ql-snow .ql-editor h1 {
    font-size: 2rem;
}
.ql-snow .ql-editor h2 {
    font-size: 1.5rem;
}
.ql-snow .ql-editor h3 {
    font-size: 1.17rem;
}
.ql-snow .ql-editor h4 {
    font-size: 1rem;
}
.ql-snow .ql-editor h5 {
    font-size: 0.83rem;
}
.ql-snow .ql-editor h6 {
    font-size: 0.67rem;
}
.ql-snow .ql-editor a {
    text-decoration: underline;
}
.ql-snow .ql-editor blockquote {
    border-left: 4px solid #ccc;
    margin-bottom: 5px;
    margin-top: 5px;
    padding-left: 16px;
}
.ql-snow .ql-editor code,
.ql-snow .ql-editor pre {
    background-color: #f0f0f0;
    border-radius: 3px;
}
.ql-snow .ql-editor pre {
    white-space: pre-wrap;
    margin-bottom: 5px;
    margin-top: 5px;
    padding: 5px 10px;
}
.ql-snow .ql-editor code {
    font-size: 85%;
    padding: 2px 4px;
}
.ql-snow .ql-editor pre.ql-syntax {
    background-color: #23241f;
    color: #f8f8f2;
    overflow: visible;
}
.ql-snow .ql-editor img {
    max-width: 100%;
}
.ql-snow .ql-picker {
    color: #444;
    display: inline-block;
    float: left;
    font-size: 14px;
    font-weight: 500;
    height: 24px;
    position: relative;
    vertical-align: middle;
}
.ql-snow .ql-picker-label {
    cursor: pointer;
    display: inline-block;
    height: 100%;
    padding-left: 8px;
    padding-right: 2px;
    position: relative;
    width: 100%;
}
.ql-snow .ql-picker-label::before {
    display: inline-block;
    line-height: 22px;
}
.ql-snow .ql-picker-options {
    background-color: #fff;
    display: none;
    min-width: 100%;
    padding: 4px 8px;
    position: absolute;
    white-space: nowrap;
}
.ql-snow .ql-picker-options .ql-picker-item {
    cursor: pointer;
    display: block;
    padding-bottom: 5px;
    padding-top: 5px;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    color: #ccc;
    z-index: 2;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
    fill: #ccc;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
    stroke: #ccc;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-options {
    display: block;
    margin-top: -1px;
    top: 100%;
    z-index: 1;
}
.ql-snow .ql-color-picker,
.ql-snow .ql-icon-picker {
    width: 28px;
}
.ql-snow .ql-color-picker .ql-picker-label,
.ql-snow .ql-icon-picker .ql-picker-label {
    padding: 2px 4px;
}
.ql-snow .ql-color-picker .ql-picker-label svg,
.ql-snow .ql-icon-picker .ql-picker-label svg {
    right: 4px;
}
.ql-snow .ql-icon-picker .ql-picker-options {
    padding: 4px 0px;
}
.ql-snow .ql-icon-picker .ql-picker-item {
    height: 24px;
    width: 24px;
    padding: 2px 4px;
}
.ql-snow .ql-color-picker .ql-picker-options {
    padding: 3px 5px;
    width: 152px;
}
.ql-snow .ql-color-picker .ql-picker-item {
    border: 1px solid transparent;
    float: left;
    height: 16px;
    margin: 2px;
    padding: 0px;
    width: 16px;
}
.ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
    position: absolute;
    margin-top: -9px;
    right: 0;
    top: 50%;
    width: 18px;
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-font .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-size .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-label]:not([data-label=''])::before {
    content: attr(data-label);
}
.ql-snow .ql-picker.ql-header {
    width: 98px;
}
.ql-snow .ql-picker.ql-header .ql-picker-label::before,
.ql-snow .ql-picker.ql-header .ql-picker-item::before {
    content: 'Normal';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='1']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
    content: 'Heading 1';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
    content: 'Heading 2';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
    content: 'Heading 3';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
    content: 'Heading 4';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='5']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
    content: 'Heading 5';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='6']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
    content: 'Heading 6';
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
    font-size: 2rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
    font-size: 1.5rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
    font-size: 1.17rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
    font-size: 1rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
    font-size: 0.83rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
    font-size: 0.67rem;
}
.ql-snow .ql-picker.ql-font {
    width: 108px;
}
.ql-snow .ql-picker.ql-font .ql-picker-label::before,
.ql-snow .ql-picker.ql-font .ql-picker-item::before {
    content: 'Sans Serif';
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value='serif']::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
    content: 'Serif';
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value='monospace']::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
    content: 'Monospace';
}
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
    font-family: Georgia, Times New Roman, serif;
}
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
    font-family: Monaco, Courier New, monospace;
}
.ql-snow .ql-picker.ql-size {
    width: 98px;
}
.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
    content: 'Normal';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='small']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
    content: 'Small';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='large']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
    content: 'Large';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='huge']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
    content: 'Huge';
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
    font-size: 10px;
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
    font-size: 18px;
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
    font-size: 32px;
}
.ql-snow .ql-color-picker.ql-background .ql-picker-item {
    background-color: #fff;
}
.ql-snow .ql-color-picker.ql-color .ql-picker-item {
    background-color: #000;
}
.ql-toolbar.ql-snow {
    border: 1px solid #ccc;
    box-sizing: border-box;
    font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
    padding: 8px;
}
.ql-toolbar.ql-snow .ql-formats {
    margin-right: 15px;
}
.ql-toolbar.ql-snow .ql-picker-label {
    border: 1px solid transparent;
}
.ql-toolbar.ql-snow .ql-picker-options {
    border: 1px solid transparent;
    box-shadow: rgba(0, 0, 0, 0.2) 0 2px 8px;
}
.ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    border-color: #ccc;
}
.ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
    border-color: #ccc;
}
.ql-toolbar.ql-snow .ql-color-picker .ql-picker-item.ql-selected,
.ql-toolbar.ql-snow .ql-color-picker .ql-picker-item:hover {
    border-color: #000;
}
.ql-toolbar.ql-snow + .ql-container.ql-snow {
    border-top: 0px;
}
.ql-snow .ql-tooltip {
    background-color: #fff;
    border: 1px solid #ccc;
    box-shadow: 0px 0px 5px #ddd;
    color: #444;
    padding: 5px 12px;
    white-space: nowrap;
}
.ql-snow .ql-tooltip::before {
    content: 'Visit URL:';
    line-height: 26px;
    margin-right: 8px;
}
.ql-snow .ql-tooltip input[type='text'] {
    display: none;
    border: 1px solid #ccc;
    font-size: 13px;
    height: 26px;
    margin: 0px;
    padding: 3px 5px;
    width: 170px;
}
.ql-snow .ql-tooltip a.ql-preview {
    display: inline-block;
    max-width: 200px;
    overflow-x: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
}
.ql-snow .ql-tooltip a.ql-action::after {
    border-right: 1px solid #ccc;
    content: 'Edit';
    margin-left: 16px;
    padding-right: 8px;
}
.ql-snow .ql-tooltip a.ql-remove::before {
    content: 'Remove';
    margin-left: 8px;
}
.ql-snow .ql-tooltip a {
    line-height: 26px;
}
.ql-snow .ql-tooltip.ql-editing a.ql-preview,
.ql-snow .ql-tooltip.ql-editing a.ql-remove {
    display: none;
}
.ql-snow .ql-tooltip.ql-editing input[type='text'] {
    display: inline-block;
}
.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
    border-right: 0px;
    content: 'Save';
    padding-right: 0px;
}
.ql-snow .ql-tooltip[data-mode='link']::before {
    content: 'Enter link:';
}
.ql-snow .ql-tooltip[data-mode='formula']::before {
    content: 'Enter formula:';
}
.ql-snow .ql-tooltip[data-mode='video']::before {
    content: 'Enter video:';
}
.ql-snow a {
    color: #06c;
}
.ql-container.ql-snow {
    border: 1px solid #ccc;
}
`;jL(WL);xb.render=zL;function Kn(t){return t.split("-")[0]}function Vs(t){return t.split("-")[1]}function Wo(t){return["top","bottom"].includes(Kn(t))?"x":"y"}function hf(t){return t==="y"?"height":"width"}function hg(t){let{reference:e,floating:n,placement:i}=t;const s=e.x+e.width/2-n.width/2,r=e.y+e.height/2-n.height/2;let o;switch(Kn(i)){case"top":o={x:s,y:e.y-n.height};break;case"bottom":o={x:s,y:e.y+e.height};break;case"right":o={x:e.x+e.width,y:r};break;case"left":o={x:e.x-n.width,y:r};break;default:o={x:e.x,y:e.y}}const a=Wo(i),l=hf(a);switch(Vs(i)){case"start":o[a]=o[a]-(e[l]/2-n[l]/2);break;case"end":o[a]=o[a]+(e[l]/2-n[l]/2);break}return o}const KL=async(t,e,n)=>{const{placement:i="bottom",strategy:s="absolute",middleware:r=[],platform:o}=n;let a=await o.getElementRects({reference:t,floating:e,strategy:s}),{x:l,y:c}=hg({...a,placement:i}),u=i,d={};for(let h=0;h<r.length;h++){const{name:f,fn:m}=r[h],{x:y,y:w,data:b,reset:v}=await m({x:l,y:c,initialPlacement:i,placement:u,strategy:s,middlewareData:d,rects:a,platform:o,elements:{reference:t,floating:e}});if(l=y??l,c=w??c,d={...d,[f]:b??{}},v){typeof v=="object"&&(v.placement&&(u=v.placement),v.rects&&(a=v.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:s}):v.rects),{x:l,y:c}=hg({...a,placement:u})),h=-1;continue}}return{x:l,y:c,placement:u,strategy:s,middlewareData:d}};function GL(t){return{top:0,right:0,bottom:0,left:0,...t}}function qb(t){return typeof t!="number"?GL(t):{top:t,right:t,bottom:t,left:t}}function ph(t){return{...t,top:t.y,left:t.x,right:t.x+t.width,bottom:t.y+t.height}}async function Tc(t,e){e===void 0&&(e={});const{x:n,y:i,platform:s,rects:r,elements:o,strategy:a}=t,{boundary:l="clippingParents",rootBoundary:c="viewport",elementContext:u="floating",altBoundary:d=!1,padding:h=0}=e,f=qb(h),y=o[d?u==="floating"?"reference":"floating":u],w=await s.getClippingClientRect({element:await s.isElement(y)?y:y.contextElement||await s.getDocumentElement({element:o.floating}),boundary:l,rootBoundary:c}),b=ph(await s.convertOffsetParentRelativeRectToViewportRelativeRect({rect:u==="floating"?{...r.floating,x:n,y:i}:r.reference,offsetParent:await s.getOffsetParent({element:o.floating}),strategy:a}));return{top:w.top-b.top+f.top,bottom:b.bottom-w.bottom+f.bottom,left:w.left-b.left+f.left,right:b.right-w.right+f.right}}const QL=Math.min,ji=Math.max;function mh(t,e,n){return ji(t,QL(e,n))}const YL=t=>({name:"arrow",options:t,async fn(e){const{element:n,padding:i=0}=t??{},{x:s,y:r,placement:o,rects:a,platform:l}=e;if(n==null)return{};const c=qb(i),u={x:s,y:r},d=Kn(o),h=Wo(d),f=hf(h),m=await l.getDimensions({element:n}),y=h==="y"?"top":"left",w=h==="y"?"bottom":"right",b=a.reference[f]+a.reference[h]-u[h]-a.floating[f],v=u[h]-a.reference[h],E=await l.getOffsetParent({element:n}),_=E?h==="y"?E.clientHeight||0:E.clientWidth||0:0,x=b/2-v/2,q=c[y],D=_-m[f]-c[w],T=_/2-m[f]/2+x,M=mh(q,T,D);return{data:{[h]:M,centerOffset:T-M}}}}),XL={left:"right",right:"left",bottom:"top",top:"bottom"};function pl(t){return t.replace(/left|right|bottom|top/g,e=>XL[e])}function Rb(t,e){const n=Vs(t)==="start",i=Wo(t),s=hf(i);let r=i==="x"?n?"right":"left":n?"bottom":"top";return e.reference[s]>e.floating[s]&&(r=pl(r)),{main:r,cross:pl(r)}}const JL={start:"end",end:"start"};function gh(t){return t.replace(/start|end/g,e=>JL[e])}const ZL=["top","right","bottom","left"],eN=ZL.reduce((t,e)=>t.concat(e,e+"-start",e+"-end"),[]);function tN(t,e,n){return(t?[...n.filter(s=>Vs(s)===t),...n.filter(s=>Vs(s)!==t)]:n.filter(s=>Kn(s)===s)).filter(s=>t?Vs(s)===t||(e?gh(s)!==s:!1):!0)}const nN=function(t){return t===void 0&&(t={}),{name:"autoPlacement",options:t,async fn(e){var n,i,s,r,o,a;const{x:l,y:c,rects:u,middlewareData:d,placement:h}=e,{alignment:f=null,allowedPlacements:m=eN,autoAlignment:y=!0,...w}=t;if((n=d.autoPlacement)!=null&&n.skip)return{};const b=tN(f,y,m),v=await Tc(e,w),E=(i=(s=d.autoPlacement)==null?void 0:s.index)!=null?i:0,_=b[E],{main:x,cross:q}=Rb(_,u);if(h!==_)return{x:l,y:c,reset:{placement:b[0]}};const D=[v[Kn(_)],v[x],v[q]],T=[...(r=(o=d.autoPlacement)==null?void 0:o.overflows)!=null?r:[],{placement:_,overflows:D}],M=b[E+1];if(M)return{data:{index:E+1,overflows:T},reset:{placement:M}};const z=T.slice().sort((j,oe)=>j.overflows[0]-oe.overflows[0]),Z=(a=z.find(j=>{let{overflows:oe}=j;return oe.every(we=>we<=0)}))==null?void 0:a.placement;return{data:{skip:!0},reset:{placement:Z??z[0].placement}}}}};function iN(t){const e=pl(t);return[gh(t),e,gh(e)]}const sN=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var n,i;const{placement:s,middlewareData:r,rects:o,initialPlacement:a}=e;if((n=r.flip)!=null&&n.skip)return{};const{mainAxis:l=!0,crossAxis:c=!0,fallbackPlacements:u,fallbackStrategy:d="bestFit",flipAlignment:h=!0,...f}=t,m=Kn(s),w=u||(m===a||!h?[pl(a)]:iN(a)),b=[a,...w],v=await Tc(e,f),E=[];let _=((i=r.flip)==null?void 0:i.overflows)||[];if(l&&E.push(v[m]),c){const{main:T,cross:M}=Rb(s,o);E.push(v[T],v[M])}if(_=[..._,{placement:s,overflows:E}],!E.every(T=>T<=0)){var x,q;const T=((x=(q=r.flip)==null?void 0:q.index)!=null?x:0)+1,M=b[T];if(M)return{data:{index:T,overflows:_},reset:{placement:M}};let z="bottom";switch(d){case"bestFit":{var D;const Z=(D=_.slice().sort((j,oe)=>j.overflows.filter(we=>we>0).reduce((we,et)=>we+et,0)-oe.overflows.filter(we=>we>0).reduce((we,et)=>we+et,0))[0])==null?void 0:D.placement;Z&&(z=Z);break}case"initialPlacement":z=a;break}return{data:{skip:!0},reset:{placement:z}}}return{}}}};function rN(t){let{placement:e,rects:n,value:i}=t;const s=Kn(e),r=["left","top"].includes(s)?-1:1,o=typeof i=="function"?i({...n,placement:e}):i,{mainAxis:a,crossAxis:l}=typeof o=="number"?{mainAxis:o,crossAxis:0}:{mainAxis:0,crossAxis:0,...o};return Wo(s)==="x"?{x:l,y:a*r}:{x:a*r,y:l}}const oN=function(t){return t===void 0&&(t=0),{name:"offset",options:t,fn(e){const{x:n,y:i,placement:s,rects:r}=e,o=rN({placement:s,rects:r,value:t});return{x:n+o.x,y:i+o.y,data:o}}}};function aN(t){return t==="x"?"y":"x"}const lN=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:n,y:i,placement:s}=e,{mainAxis:r=!0,crossAxis:o=!1,limiter:a={fn:w=>{let{x:b,y:v}=w;return{x:b,y:v}}},...l}=t,c={x:n,y:i},u=await Tc(e,l),d=Wo(Kn(s)),h=aN(d);let f=c[d],m=c[h];if(r){const w=d==="y"?"top":"left",b=d==="y"?"bottom":"right",v=f+u[w],E=f-u[b];f=mh(v,f,E)}if(o){const w=h==="y"?"top":"left",b=h==="y"?"bottom":"right",v=m+u[w],E=m-u[b];m=mh(v,m,E)}const y=a.fn({...e,[d]:f,[h]:m});return{...y,data:{x:y.x-n,y:y.y-i}}}}},cN=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){var n;const{placement:i,rects:s,middlewareData:r}=e,{apply:o,...a}=t;if((n=r.size)!=null&&n.skip)return{};const l=await Tc(e,a),c=Kn(i),u=Vs(i)==="end";let d,h;c==="top"||c==="bottom"?(d=c,h=u?"left":"right"):(h=c,d=u?"top":"bottom");const f=ji(l.left,0),m=ji(l.right,0),y=ji(l.top,0),w=ji(l.bottom,0),b={height:s.floating.height-(["left","right"].includes(i)?2*(y!==0||w!==0?y+w:ji(l.top,l.bottom)):l[d]),width:s.floating.width-(["top","bottom"].includes(i)?2*(f!==0||m!==0?f+m:ji(l.left,l.right)):l[h])};return o==null||o({...b,...s}),{data:{skip:!0},reset:{rects:!0}}}}};function df(t){return(t==null?void 0:t.toString())==="[object Window]"}function Oi(t){if(t==null)return window;if(!df(t)){const e=t.ownerDocument;return e&&e.defaultView||window}return t}function Ic(t){return Oi(t).getComputedStyle(t)}function Fn(t){return df(t)?"":t?(t.nodeName||"").toLowerCase():""}function Un(t){return t instanceof Oi(t).HTMLElement}function ml(t){return t instanceof Oi(t).Element}function uN(t){return t instanceof Oi(t).Node}function Pb(t){const e=Oi(t).ShadowRoot;return t instanceof e||t instanceof ShadowRoot}function Cc(t){const{overflow:e,overflowX:n,overflowY:i}=Ic(t);return/auto|scroll|overlay|hidden/.test(e+i+n)}function hN(t){return["table","td","th"].includes(Fn(t))}function Ob(t){const e=navigator.userAgent.toLowerCase().includes("firefox"),n=Ic(t);return n.transform!=="none"||n.perspective!=="none"||n.contain==="paint"||["transform","perspective"].includes(n.willChange)||e&&n.willChange==="filter"||e&&(n.filter?n.filter!=="none":!1)}const dg=Math.min,jr=Math.max,gl=Math.round;function rr(t,e){e===void 0&&(e=!1);const n=t.getBoundingClientRect();let i=1,s=1;return e&&Un(t)&&(i=t.offsetWidth>0&&gl(n.width)/t.offsetWidth||1,s=t.offsetHeight>0&&gl(n.height)/t.offsetHeight||1),{width:n.width/i,height:n.height/s,top:n.top/s,right:n.right/i,bottom:n.bottom/s,left:n.left/i,x:n.left/i,y:n.top/s}}function Li(t){return((uN(t)?t.ownerDocument:t.document)||window.document).documentElement}function kc(t){return df(t)?{scrollLeft:t.pageXOffset,scrollTop:t.pageYOffset}:{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}}function Lb(t){return rr(Li(t)).left+kc(t).scrollLeft}function dN(t){const e=rr(t);return gl(e.width)!==t.offsetWidth||gl(e.height)!==t.offsetHeight}function fN(t,e,n){const i=Un(e),s=Li(e),r=rr(t,i&&dN(e));let o={scrollLeft:0,scrollTop:0};const a={x:0,y:0};if(i||!i&&n!=="fixed")if((Fn(e)!=="body"||Cc(s))&&(o=kc(e)),Un(e)){const l=rr(e,!0);a.x=l.x+e.clientLeft,a.y=l.y+e.clientTop}else s&&(a.x=Lb(s));return{x:r.left+o.scrollLeft-a.x,y:r.top+o.scrollTop-a.y,width:r.width,height:r.height}}function Sc(t){return Fn(t)==="html"?t:t.assignedSlot||t.parentNode||(Pb(t)?t.host:null)||Li(t)}function fg(t){return!Un(t)||getComputedStyle(t).position==="fixed"?null:t.offsetParent}function pN(t){let e=Sc(t);for(;Un(e)&&!["html","body"].includes(Fn(e));){if(Ob(e))return e;e=e.parentNode}return null}function vh(t){const e=Oi(t);let n=fg(t);for(;n&&hN(n)&&getComputedStyle(n).position==="static";)n=fg(n);return n&&(Fn(n)==="html"||Fn(n)==="body"&&getComputedStyle(n).position==="static"&&!Ob(n))?e:n||pN(t)||e}function pg(t){return{width:t.offsetWidth,height:t.offsetHeight}}function mN(t){let{rect:e,offsetParent:n,strategy:i}=t;const s=Un(n),r=Li(n);if(n===r)return e;let o={scrollLeft:0,scrollTop:0};const a={x:0,y:0};if((s||!s&&i!=="fixed")&&((Fn(n)!=="body"||Cc(r))&&(o=kc(n)),Un(n))){const l=rr(n,!0);a.x=l.x+n.clientLeft,a.y=l.y+n.clientTop}return{...e,x:e.x-o.scrollLeft+a.x,y:e.y-o.scrollTop+a.y}}function gN(t){const e=Oi(t),n=Li(t),i=e.visualViewport;let s=n.clientWidth,r=n.clientHeight,o=0,a=0;return i&&(s=i.width,r=i.height,Math.abs(e.innerWidth/i.scale-i.width)<.01&&(o=i.offsetLeft,a=i.offsetTop)),{width:s,height:r,x:o,y:a}}function vN(t){var e;const n=Li(t),i=kc(t),s=(e=t.ownerDocument)==null?void 0:e.body,r=jr(n.scrollWidth,n.clientWidth,s?s.scrollWidth:0,s?s.clientWidth:0),o=jr(n.scrollHeight,n.clientHeight,s?s.scrollHeight:0,s?s.clientHeight:0);let a=-i.scrollLeft+Lb(t);const l=-i.scrollTop;return Ic(s||n).direction==="rtl"&&(a+=jr(n.clientWidth,s?s.clientWidth:0)-r),{width:r,height:o,x:a,y:l}}function Nb(t){return["html","body","#document"].includes(Fn(t))?t.ownerDocument.body:Un(t)&&Cc(t)?t:Nb(Sc(t))}function vl(t,e){var n;e===void 0&&(e=[]);const i=Nb(t),s=i===((n=t.ownerDocument)==null?void 0:n.body),r=Oi(i),o=s?[r].concat(r.visualViewport||[],Cc(i)?i:[]):i,a=e.concat(o);return s?a:a.concat(vl(Sc(o)))}function yN(t,e){const n=e.getRootNode==null?void 0:e.getRootNode();if(t.contains(e))return!0;if(n&&Pb(n)){let i=e;do{if(i&&t===i)return!0;i=i.parentNode||i.host}while(i)}return!1}function _N(t){const e=rr(t),n=e.top+t.clientTop,i=e.left+t.clientLeft;return{top:n,left:i,x:i,y:n,right:i+t.clientWidth,bottom:n+t.clientHeight,width:t.clientWidth,height:t.clientHeight}}function mg(t,e){return e==="viewport"?ph(gN(t)):ml(e)?_N(e):ph(vN(Li(t)))}function wN(t){const e=vl(Sc(t)),i=["absolute","fixed"].includes(Ic(t).position)&&Un(t)?vh(t):t;return ml(i)?e.filter(s=>ml(s)&&yN(s,i)&&Fn(s)!=="body"):[]}function bN(t){let{element:e,boundary:n,rootBoundary:i}=t;const r=[...n==="clippingParents"?wN(e):[].concat(n),i],o=r[0],a=r.reduce((l,c)=>{const u=mg(e,c);return l.top=jr(u.top,l.top),l.right=dg(u.right,l.right),l.bottom=dg(u.bottom,l.bottom),l.left=jr(u.left,l.left),l},mg(e,o));return a.width=a.right-a.left,a.height=a.bottom-a.top,a.x=a.left,a.y=a.top,a}const EN={getElementRects:t=>{let{reference:e,floating:n,strategy:i}=t;return{reference:fN(e,vh(n),i),floating:{...pg(n),x:0,y:0}}},convertOffsetParentRelativeRectToViewportRelativeRect:t=>mN(t),getOffsetParent:t=>{let{element:e}=t;return vh(e)},isElement:t=>ml(t),getDocumentElement:t=>{let{element:e}=t;return Li(e)},getClippingClientRect:t=>bN(t),getDimensions:t=>{let{element:e}=t;return pg(e)},getClientRects:t=>{let{element:e}=t;return e.getClientRects()}},TN=(t,e,n)=>KL(t,e,{platform:EN,...n});var IN=Object.defineProperty,CN=Object.defineProperties,kN=Object.getOwnPropertyDescriptors,gg=Object.getOwnPropertySymbols,SN=Object.prototype.hasOwnProperty,AN=Object.prototype.propertyIsEnumerable,vg=(t,e,n)=>e in t?IN(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,In=(t,e)=>{for(var n in e||(e={}))SN.call(e,n)&&vg(t,n,e[n]);if(gg)for(var n of gg(e))AN.call(e,n)&&vg(t,n,e[n]);return t},Ko=(t,e)=>CN(t,kN(e));function Db(t,e){for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&(typeof e[n]=="object"&&t[n]?Db(t[n],e[n]):t[n]=e[n])}const Rn={disabled:!1,distance:5,skidding:0,container:"body",boundary:void 0,instantMove:!1,disposeTimeout:5e3,popperTriggers:[],strategy:"absolute",preventOverflow:!0,flip:!0,shift:!0,overflowPadding:0,arrowPadding:0,arrowOverflow:!0,themes:{tooltip:{placement:"top",triggers:["hover","focus","touch"],hideTriggers:t=>[...t,"click"],delay:{show:200,hide:0},handleResize:!1,html:!1,loadingContent:"..."},dropdown:{placement:"bottom",triggers:["click"],delay:0,handleResize:!0,autoHide:!0},menu:{$extend:"dropdown",triggers:["hover","focus"],popperTriggers:["hover","focus"],delay:{show:0,hide:400}}}};function or(t,e){let n=Rn.themes[t]||{},i;do i=n[e],typeof i>"u"?n.$extend?n=Rn.themes[n.$extend]||{}:(n=null,i=Rn[e]):n=null;while(n);return i}function xN(t){const e=[t];let n=Rn.themes[t]||{};do n.$extend&&!n.$resetCss?(e.push(n.$extend),n=Rn.themes[n.$extend]||{}):n=null;while(n);return e.map(i=>`v-popper--theme-${i}`)}function yg(t){const e=[t];let n=Rn.themes[t]||{};do n.$extend?(e.push(n.$extend),n=Rn.themes[n.$extend]||{}):n=null;while(n);return e}let hs=!1;if(typeof window<"u"){hs=!1;try{const t=Object.defineProperty({},"passive",{get(){hs=!0}});window.addEventListener("test",null,t)}catch{}}let Mb=!1;typeof window<"u"&&typeof navigator<"u"&&(Mb=/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream);const $b=["auto","top","bottom","left","right"].reduce((t,e)=>t.concat([e,`${e}-start`,`${e}-end`]),[]),_g={hover:"mouseenter",focus:"focus",click:"click",touch:"touchstart"},wg={hover:"mouseleave",focus:"blur",click:"click",touch:"touchend"};function bg(t,e){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}function du(){return new Promise(t=>requestAnimationFrame(()=>{requestAnimationFrame(t)}))}const sn=[];let Bi=null;const Eg={};function Tg(t){let e=Eg[t];return e||(e=Eg[t]=[]),e}let yh=function(){};typeof window<"u"&&(yh=window.Element);function Ie(t){return function(e){return or(e.theme,t)}}const fu="__floating-vue__popper";var Vb=()=>Ye({name:"VPopper",provide(){return{[fu]:{parentPopper:this}}},inject:{[fu]:{default:null}},props:{theme:{type:String,required:!0},targetNodes:{type:Function,required:!0},referenceNode:{type:Function,default:null},popperNode:{type:Function,required:!0},shown:{type:Boolean,default:!1},showGroup:{type:String,default:null},ariaId:{default:null},disabled:{type:Boolean,default:Ie("disabled")},positioningDisabled:{type:Boolean,default:Ie("positioningDisabled")},placement:{type:String,default:Ie("placement"),validator:t=>$b.includes(t)},delay:{type:[String,Number,Object],default:Ie("delay")},distance:{type:[Number,String],default:Ie("distance")},skidding:{type:[Number,String],default:Ie("skidding")},triggers:{type:Array,default:Ie("triggers")},showTriggers:{type:[Array,Function],default:Ie("showTriggers")},hideTriggers:{type:[Array,Function],default:Ie("hideTriggers")},popperTriggers:{type:Array,default:Ie("popperTriggers")},popperShowTriggers:{type:[Array,Function],default:Ie("popperShowTriggers")},popperHideTriggers:{type:[Array,Function],default:Ie("popperHideTriggers")},container:{type:[String,Object,yh,Boolean],default:Ie("container")},boundary:{type:[String,yh],default:Ie("boundary")},strategy:{type:String,validator:t=>["absolute","fixed"].includes(t),default:Ie("strategy")},autoHide:{type:[Boolean,Function],default:Ie("autoHide")},handleResize:{type:Boolean,default:Ie("handleResize")},instantMove:{type:Boolean,default:Ie("instantMove")},eagerMount:{type:Boolean,default:Ie("eagerMount")},popperClass:{type:[String,Array,Object],default:Ie("popperClass")},computeTransformOrigin:{type:Boolean,default:Ie("computeTransformOrigin")},autoMinSize:{type:Boolean,default:Ie("autoMinSize")},autoSize:{type:[Boolean,String],default:Ie("autoSize")},autoMaxSize:{type:Boolean,default:Ie("autoMaxSize")},autoBoundaryMaxSize:{type:Boolean,default:Ie("autoBoundaryMaxSize")},preventOverflow:{type:Boolean,default:Ie("preventOverflow")},overflowPadding:{type:[Number,String],default:Ie("overflowPadding")},arrowPadding:{type:[Number,String],default:Ie("arrowPadding")},arrowOverflow:{type:Boolean,default:Ie("arrowOverflow")},flip:{type:Boolean,default:Ie("flip")},shift:{type:Boolean,default:Ie("shift")},shiftCrossAxis:{type:Boolean,default:Ie("shiftCrossAxis")},noAutoFocus:{type:Boolean,default:Ie("noAutoFocus")}},emits:["show","hide","update:shown","apply-show","apply-hide","close-group","close-directive","auto-hide","resize","dispose"],data(){return{isShown:!1,isMounted:!1,skipTransition:!1,classes:{showFrom:!1,showTo:!1,hideFrom:!1,hideTo:!0},result:{x:0,y:0,placement:"",strategy:this.strategy,arrow:{x:0,y:0,centerOffset:0},transformOrigin:null},shownChildren:new Set,lastAutoHide:!0}},computed:{popperId(){return this.ariaId!=null?this.ariaId:this.randomId},shouldMountContent(){return this.eagerMount||this.isMounted},slotData(){return{popperId:this.popperId,isShown:this.isShown,shouldMountContent:this.shouldMountContent,skipTransition:this.skipTransition,autoHide:typeof this.autoHide=="function"?this.lastAutoHide:this.autoHide,show:this.show,hide:this.hide,handleResize:this.handleResize,onResize:this.onResize,classes:Ko(In({},this.classes),{popperClass:this.popperClass}),result:this.positioningDisabled?null:this.result,attrs:this.$attrs}},parentPopper(){var t;return(t=this[fu])==null?void 0:t.parentPopper},hasPopperShowTriggerHover(){var t,e;return((t=this.popperTriggers)==null?void 0:t.includes("hover"))||((e=this.popperShowTriggers)==null?void 0:e.includes("hover"))}},watch:In(In({shown:"$_autoShowHide",disabled(t){t?this.dispose():this.init()},async container(){this.isShown&&(this.$_ensureTeleport(),await this.$_computePosition())}},["triggers","positioningDisabled"].reduce((t,e)=>(t[e]="$_refreshListeners",t),{})),["placement","distance","skidding","boundary","strategy","overflowPadding","arrowPadding","preventOverflow","shift","shiftCrossAxis","flip"].reduce((t,e)=>(t[e]="$_computePosition",t),{})),created(){this.$_isDisposed=!0,this.randomId=`popper_${[Math.random(),Date.now()].map(t=>t.toString(36).substring(2,10)).join("_")}`,this.autoMinSize&&console.warn('[floating-vue] `autoMinSize` option is deprecated. Use `autoSize="min"` instead.'),this.autoMaxSize&&console.warn("[floating-vue] `autoMaxSize` option is deprecated. Use `autoBoundaryMaxSize` instead.")},mounted(){this.init(),this.$_detachPopperNode()},activated(){this.$_autoShowHide()},deactivated(){this.hide()},beforeUnmount(){this.dispose()},methods:{show({event:t=null,skipDelay:e=!1,force:n=!1}={}){var i,s;(i=this.parentPopper)!=null&&i.lockedChild&&this.parentPopper.lockedChild!==this||(this.$_pendingHide=!1,(n||!this.disabled)&&(((s=this.parentPopper)==null?void 0:s.lockedChild)===this&&(this.parentPopper.lockedChild=null),this.$_scheduleShow(t,e),this.$emit("show"),this.$_showFrameLocked=!0,requestAnimationFrame(()=>{this.$_showFrameLocked=!1})),this.$emit("update:shown",!0))},hide({event:t=null,skipDelay:e=!1}={}){var n;if(!this.$_hideInProgress){if(this.shownChildren.size>0){this.$_pendingHide=!0;return}if(this.hasPopperShowTriggerHover&&this.$_isAimingPopper()){this.parentPopper&&(this.parentPopper.lockedChild=this,clearTimeout(this.parentPopper.lockedChildTimer),this.parentPopper.lockedChildTimer=setTimeout(()=>{this.parentPopper.lockedChild===this&&(this.parentPopper.lockedChild.hide({skipDelay:e}),this.parentPopper.lockedChild=null)},1e3));return}((n=this.parentPopper)==null?void 0:n.lockedChild)===this&&(this.parentPopper.lockedChild=null),this.$_pendingHide=!1,this.$_scheduleHide(t,e),this.$emit("hide"),this.$emit("update:shown",!1)}},init(){var t,e;this.$_isDisposed&&(this.$_isDisposed=!1,this.isMounted=!1,this.$_events=[],this.$_preventShow=!1,this.$_referenceNode=(e=(t=this.referenceNode)==null?void 0:t.call(this))!=null?e:this.$el,this.$_targetNodes=this.targetNodes().filter(n=>n.nodeType===n.ELEMENT_NODE),this.$_popperNode=this.popperNode(),this.$_innerNode=this.$_popperNode.querySelector(".v-popper__inner"),this.$_arrowNode=this.$_popperNode.querySelector(".v-popper__arrow-container"),this.$_swapTargetAttrs("title","data-original-title"),this.$_detachPopperNode(),this.triggers.length&&this.$_addEventListeners(),this.shown&&this.show())},dispose(){this.$_isDisposed||(this.$_isDisposed=!0,this.$_removeEventListeners(),this.hide({skipDelay:!0}),this.$_detachPopperNode(),this.isMounted=!1,this.isShown=!1,this.$_updateParentShownChildren(!1),this.$_swapTargetAttrs("data-original-title","title"),this.$emit("dispose"))},async onResize(){this.isShown&&(await this.$_computePosition(),this.$emit("resize"))},async $_computePosition(){var t;if(this.$_isDisposed||this.positioningDisabled)return;const e={strategy:this.strategy,middleware:[]};(this.distance||this.skidding)&&e.middleware.push(oN({mainAxis:this.distance,crossAxis:this.skidding}));const n=this.placement.startsWith("auto");if(n?e.middleware.push(nN({alignment:(t=this.placement.split("-")[1])!=null?t:""})):e.placement=this.placement,this.preventOverflow&&(this.shift&&e.middleware.push(lN({padding:this.overflowPadding,boundary:this.boundary,crossAxis:this.shiftCrossAxis})),!n&&this.flip&&e.middleware.push(sN({padding:this.overflowPadding,boundary:this.boundary}))),e.middleware.push(YL({element:this.$_arrowNode,padding:this.arrowPadding})),this.arrowOverflow&&e.middleware.push({name:"arrowOverflow",fn:({placement:s,rects:r,middlewareData:o})=>{let a;const{centerOffset:l}=o.arrow;return s.startsWith("top")||s.startsWith("bottom")?a=Math.abs(l)>r.reference.width/2:a=Math.abs(l)>r.reference.height/2,{data:{overflow:a}}}}),this.autoMinSize||this.autoSize){const s=this.autoSize?this.autoSize:this.autoMinSize?"min":null;e.middleware.push({name:"autoSize",fn:({rects:r,placement:o,middlewareData:a})=>{var l;if((l=a.autoSize)!=null&&l.skip)return{};let c,u;return o.startsWith("top")||o.startsWith("bottom")?c=r.reference.width:u=r.reference.height,this.$_innerNode.style[s==="min"?"minWidth":s==="max"?"maxWidth":"width"]=c!=null?`${c}px`:null,this.$_innerNode.style[s==="min"?"minHeight":s==="max"?"maxHeight":"height"]=u!=null?`${u}px`:null,{data:{skip:!0},reset:{rects:!0}}}})}(this.autoMaxSize||this.autoBoundaryMaxSize)&&(this.$_innerNode.style.maxWidth=null,this.$_innerNode.style.maxHeight=null,e.middleware.push(cN({boundary:this.boundary,padding:this.overflowPadding,apply:({width:s,height:r})=>{this.$_innerNode.style.maxWidth=s!=null?`${s}px`:null,this.$_innerNode.style.maxHeight=r!=null?`${r}px`:null}})));const i=await TN(this.$_referenceNode,this.$_popperNode,e);Object.assign(this.result,{x:i.x,y:i.y,placement:i.placement,strategy:i.strategy,arrow:In(In({},i.middlewareData.arrow),i.middlewareData.arrowOverflow)})},$_scheduleShow(t=null,e=!1){if(this.$_updateParentShownChildren(!0),this.$_hideInProgress=!1,clearTimeout(this.$_scheduleTimer),Bi&&this.instantMove&&Bi.instantMove&&Bi!==this.parentPopper){Bi.$_applyHide(!0),this.$_applyShow(!0);return}e?this.$_applyShow():this.$_scheduleTimer=setTimeout(this.$_applyShow.bind(this),this.$_computeDelay("show"))},$_scheduleHide(t=null,e=!1){if(this.shownChildren.size>0){this.$_pendingHide=!0;return}this.$_updateParentShownChildren(!1),this.$_hideInProgress=!0,clearTimeout(this.$_scheduleTimer),this.isShown&&(Bi=this),e?this.$_applyHide():this.$_scheduleTimer=setTimeout(this.$_applyHide.bind(this),this.$_computeDelay("hide"))},$_computeDelay(t){const e=this.delay;return parseInt(e&&e[t]||e||0)},async $_applyShow(t=!1){clearTimeout(this.$_disposeTimer),clearTimeout(this.$_scheduleTimer),this.skipTransition=t,!this.isShown&&(this.$_ensureTeleport(),await du(),await this.$_computePosition(),await this.$_applyShowEffect(),this.positioningDisabled||this.$_registerEventListeners([...vl(this.$_referenceNode),...vl(this.$_popperNode)],"scroll",()=>{this.$_computePosition()}))},async $_applyShowEffect(){if(this.$_hideInProgress)return;if(this.computeTransformOrigin){const e=this.$_referenceNode.getBoundingClientRect(),n=this.$_popperNode.querySelector(".v-popper__wrapper"),i=n.parentNode.getBoundingClientRect(),s=e.x+e.width/2-(i.left+n.offsetLeft),r=e.y+e.height/2-(i.top+n.offsetTop);this.result.transformOrigin=`${s}px ${r}px`}this.isShown=!0,this.$_applyAttrsToTarget({"aria-describedby":this.popperId,"data-popper-shown":""});const t=this.showGroup;if(t){let e;for(let n=0;n<sn.length;n++)e=sn[n],e.showGroup!==t&&(e.hide(),e.$emit("close-group"))}sn.push(this),document.body.classList.add("v-popper--some-open");for(const e of yg(this.theme))Tg(e).push(this),document.body.classList.add(`v-popper--some-open--${e}`);this.$emit("apply-show"),this.classes.showFrom=!0,this.classes.showTo=!1,this.classes.hideFrom=!1,this.classes.hideTo=!1,await du(),this.classes.showFrom=!1,this.classes.showTo=!0,this.noAutoFocus||this.$_popperNode.focus()},async $_applyHide(t=!1){if(this.shownChildren.size>0){this.$_pendingHide=!0,this.$_hideInProgress=!1;return}if(clearTimeout(this.$_scheduleTimer),!this.isShown)return;this.skipTransition=t,bg(sn,this),sn.length===0&&document.body.classList.remove("v-popper--some-open");for(const n of yg(this.theme)){const i=Tg(n);bg(i,this),i.length===0&&document.body.classList.remove(`v-popper--some-open--${n}`)}Bi===this&&(Bi=null),this.isShown=!1,this.$_applyAttrsToTarget({"aria-describedby":void 0,"data-popper-shown":void 0}),clearTimeout(this.$_disposeTimer);const e=or(this.theme,"disposeTimeout");e!==null&&(this.$_disposeTimer=setTimeout(()=>{this.$_popperNode&&(this.$_detachPopperNode(),this.isMounted=!1)},e)),this.$_removeEventListeners("scroll"),this.$emit("apply-hide"),this.classes.showFrom=!1,this.classes.showTo=!1,this.classes.hideFrom=!0,this.classes.hideTo=!1,await du(),this.classes.hideFrom=!1,this.classes.hideTo=!0},$_autoShowHide(){this.shown?this.show():this.hide()},$_ensureTeleport(){if(this.$_isDisposed)return;let t=this.container;if(typeof t=="string"?t=window.document.querySelector(t):t===!1&&(t=this.$_targetNodes[0].parentNode),!t)throw new Error("No container for popover: "+this.container);t.appendChild(this.$_popperNode),this.isMounted=!0},$_addEventListeners(){const t=n=>{this.isShown&&!this.$_hideInProgress||(n.usedByTooltip=!0,!this.$_preventShow&&this.show({event:n}))};this.$_registerTriggerListeners(this.$_targetNodes,_g,this.triggers,this.showTriggers,t),this.$_registerTriggerListeners([this.$_popperNode],_g,this.popperTriggers,this.popperShowTriggers,t);const e=n=>{n.usedByTooltip||this.hide({event:n})};this.$_registerTriggerListeners(this.$_targetNodes,wg,this.triggers,this.hideTriggers,e),this.$_registerTriggerListeners([this.$_popperNode],wg,this.popperTriggers,this.popperHideTriggers,e)},$_registerEventListeners(t,e,n){this.$_events.push({targetNodes:t,eventType:e,handler:n}),t.forEach(i=>i.addEventListener(e,n,hs?{passive:!0}:void 0))},$_registerTriggerListeners(t,e,n,i,s){let r=n;i!=null&&(r=typeof i=="function"?i(r):i),r.forEach(o=>{const a=e[o];a&&this.$_registerEventListeners(t,a,s)})},$_removeEventListeners(t){const e=[];this.$_events.forEach(n=>{const{targetNodes:i,eventType:s,handler:r}=n;!t||t===s?i.forEach(o=>o.removeEventListener(s,r)):e.push(n)}),this.$_events=e},$_refreshListeners(){this.$_isDisposed||(this.$_removeEventListeners(),this.$_addEventListeners())},$_handleGlobalClose(t,e=!1){this.$_showFrameLocked||(this.hide({event:t}),t.closePopover?this.$emit("close-directive"):this.$emit("auto-hide"),e&&(this.$_preventShow=!0,setTimeout(()=>{this.$_preventShow=!1},300)))},$_detachPopperNode(){this.$_popperNode.parentNode&&this.$_popperNode.parentNode.removeChild(this.$_popperNode)},$_swapTargetAttrs(t,e){for(const n of this.$_targetNodes){const i=n.getAttribute(t);i&&(n.removeAttribute(t),n.setAttribute(e,i))}},$_applyAttrsToTarget(t){for(const e of this.$_targetNodes)for(const n in t){const i=t[n];i==null?e.removeAttribute(n):e.setAttribute(n,i)}},$_updateParentShownChildren(t){let e=this.parentPopper;for(;e;)t?e.shownChildren.add(this.randomId):(e.shownChildren.delete(this.randomId),e.$_pendingHide&&e.hide()),e=e.parentPopper},$_isAimingPopper(){const t=this.$_referenceNode.getBoundingClientRect();if(Wr>=t.left&&Wr<=t.right&&Kr>=t.top&&Kr<=t.bottom){const e=this.$_popperNode.getBoundingClientRect(),n=Wr-ii,i=Kr-si,r=e.left+e.width/2-ii+(e.top+e.height/2)-si+e.width+e.height,o=ii+n*r,a=si+i*r;return ga(ii,si,o,a,e.left,e.top,e.left,e.bottom)||ga(ii,si,o,a,e.left,e.top,e.right,e.top)||ga(ii,si,o,a,e.right,e.top,e.right,e.bottom)||ga(ii,si,o,a,e.left,e.bottom,e.right,e.bottom)}return!1}},render(){return this.$slots.default(this.slotData)}});typeof document<"u"&&typeof window<"u"&&(Mb?(document.addEventListener("touchstart",Ig,hs?{passive:!0,capture:!0}:!0),document.addEventListener("touchend",RN,hs?{passive:!0,capture:!0}:!0)):(window.addEventListener("mousedown",Ig,!0),window.addEventListener("click",qN,!0)),window.addEventListener("resize",LN));function Ig(t){for(let e=0;e<sn.length;e++){const n=sn[e];try{const i=n.popperNode();n.$_mouseDownContains=i.contains(t.target)}catch{}}}function qN(t){Fb(t)}function RN(t){Fb(t,!0)}function Fb(t,e=!1){const n={};for(let i=sn.length-1;i>=0;i--){const s=sn[i];try{const r=s.$_containsGlobalTarget=PN(s,t);s.$_pendingHide=!1,requestAnimationFrame(()=>{if(s.$_pendingHide=!1,!n[s.randomId]&&Cg(s,r,t)){if(s.$_handleGlobalClose(t,e),!t.closeAllPopover&&t.closePopover&&r){let a=s.parentPopper;for(;a;)n[a.randomId]=!0,a=a.parentPopper;return}let o=s.parentPopper;for(;o&&Cg(o,o.$_containsGlobalTarget,t);){o.$_handleGlobalClose(t,e);o=o.parentPopper}}})}catch{}}}function PN(t,e){const n=t.popperNode();return t.$_mouseDownContains||n.contains(e.target)}function Cg(t,e,n){return n.closeAllPopover||n.closePopover&&e||ON(t,n)&&!e}function ON(t,e){if(typeof t.autoHide=="function"){const n=t.autoHide(e);return t.lastAutoHide=n,n}return t.autoHide}function LN(t){for(let e=0;e<sn.length;e++)sn[e].$_computePosition(t)}let ii=0,si=0,Wr=0,Kr=0;typeof window<"u"&&window.addEventListener("mousemove",t=>{ii=Wr,si=Kr,Wr=t.clientX,Kr=t.clientY},hs?{passive:!0}:void 0);function ga(t,e,n,i,s,r,o,a){const l=((o-s)*(e-r)-(a-r)*(t-s))/((a-r)*(n-t)-(o-s)*(i-e)),c=((n-t)*(e-r)-(i-e)*(t-s))/((a-r)*(n-t)-(o-s)*(i-e));return l>=0&&l<=1&&c>=0&&c<=1}var Ac=(t,e)=>{const n=t.__vccOpts||t;for(const[i,s]of e)n[i]=s;return n};const NN={extends:Vb()};function DN(t,e,n,i,s,r){return L(),W("div",{ref:"reference",class:Le(["v-popper",{"v-popper--shown":t.slotData.isShown}])},[Ei(t.$slots,"default",p0(Pv(t.slotData)))],2)}var MN=Ac(NN,[["render",DN]]);function $N(){var t=window.navigator.userAgent,e=t.indexOf("MSIE ");if(e>0)return parseInt(t.substring(e+5,t.indexOf(".",e)),10);var n=t.indexOf("Trident/");if(n>0){var i=t.indexOf("rv:");return parseInt(t.substring(i+3,t.indexOf(".",i)),10)}var s=t.indexOf("Edge/");return s>0?parseInt(t.substring(s+5,t.indexOf(".",s)),10):-1}let Pa;function _h(){_h.init||(_h.init=!0,Pa=$N()!==-1)}var xc={name:"ResizeObserver",props:{emitOnMount:{type:Boolean,default:!1},ignoreWidth:{type:Boolean,default:!1},ignoreHeight:{type:Boolean,default:!1}},emits:["notify"],mounted(){_h(),di(()=>{this._w=this.$el.offsetWidth,this._h=this.$el.offsetHeight,this.emitOnMount&&this.emitSize()});const t=document.createElement("object");this._resizeObject=t,t.setAttribute("aria-hidden","true"),t.setAttribute("tabindex",-1),t.onload=this.addResizeHandlers,t.type="text/html",Pa&&this.$el.appendChild(t),t.data="about:blank",Pa||this.$el.appendChild(t)},beforeUnmount(){this.removeResizeHandlers()},methods:{compareAndNotify(){(!this.ignoreWidth&&this._w!==this.$el.offsetWidth||!this.ignoreHeight&&this._h!==this.$el.offsetHeight)&&(this._w=this.$el.offsetWidth,this._h=this.$el.offsetHeight,this.emitSize())},emitSize(){this.$emit("notify",{width:this._w,height:this._h})},addResizeHandlers(){this._resizeObject.contentDocument.defaultView.addEventListener("resize",this.compareAndNotify),this.compareAndNotify()},removeResizeHandlers(){this._resizeObject&&this._resizeObject.onload&&(!Pa&&this._resizeObject.contentDocument&&this._resizeObject.contentDocument.defaultView.removeEventListener("resize",this.compareAndNotify),this.$el.removeChild(this._resizeObject),this._resizeObject.onload=null,this._resizeObject=null)}}};const VN=dv();Si("data-v-b329ee4c");const FN={class:"resize-observer",tabindex:"-1"};Ai();const UN=VN((t,e,n,i,s,r)=>(L(),Pe("div",FN)));xc.render=UN;xc.__scopeId="data-v-b329ee4c";xc.__file="src/components/ResizeObserver.vue";var Ub=(t="theme")=>({computed:{themeClass(){return xN(this[t])}}});const BN=Ye({name:"VPopperContent",components:{ResizeObserver:xc},mixins:[Ub()],props:{popperId:String,theme:String,shown:Boolean,mounted:Boolean,skipTransition:Boolean,autoHide:Boolean,handleResize:Boolean,classes:Object,result:Object},emits:["hide","resize"],methods:{toPx(t){return t!=null&&!isNaN(t)?`${t}px`:null}}}),HN=["id","aria-hidden","tabindex","data-popper-placement"],zN={ref:"inner",class:"v-popper__inner"},jN=C("div",{class:"v-popper__arrow-outer"},null,-1),WN=C("div",{class:"v-popper__arrow-inner"},null,-1),KN=[jN,WN];function GN(t,e,n,i,s,r){const o=Pn("ResizeObserver");return L(),W("div",{id:t.popperId,ref:"popover",class:Le(["v-popper__popper",[t.themeClass,t.classes.popperClass,{"v-popper__popper--shown":t.shown,"v-popper__popper--hidden":!t.shown,"v-popper__popper--show-from":t.classes.showFrom,"v-popper__popper--show-to":t.classes.showTo,"v-popper__popper--hide-from":t.classes.hideFrom,"v-popper__popper--hide-to":t.classes.hideTo,"v-popper__popper--skip-transition":t.skipTransition,"v-popper__popper--arrow-overflow":t.result&&t.result.arrow.overflow,"v-popper__popper--no-positioning":!t.result}]]),style:fn(t.result?{position:t.result.strategy,transform:`translate3d(${Math.round(t.result.x)}px,${Math.round(t.result.y)}px,0)`}:void 0),"aria-hidden":t.shown?"false":"true",tabindex:t.autoHide?0:void 0,"data-popper-placement":t.result?t.result.placement:void 0,onKeyup:e[2]||(e[2]=Bv(a=>t.autoHide&&t.$emit("hide"),["esc"]))},[C("div",{class:"v-popper__backdrop",onClick:e[0]||(e[0]=a=>t.autoHide&&t.$emit("hide"))}),C("div",{class:"v-popper__wrapper",style:fn(t.result?{transformOrigin:t.result.transformOrigin}:void 0)},[C("div",zN,[t.mounted?(L(),W(He,{key:0},[C("div",null,[Ei(t.$slots,"default")]),t.handleResize?(L(),Pe(o,{key:0,onNotify:e[1]||(e[1]=a=>t.$emit("resize",a))})):De("",!0)],64)):De("",!0)],512),C("div",{ref:"arrow",class:"v-popper__arrow-container",style:fn(t.result?{left:t.toPx(t.result.arrow.x),top:t.toPx(t.result.arrow.y)}:void 0)},KN,4)],4)],46,HN)}var Bb=Ac(BN,[["render",GN]]),Hb={methods:{show(...t){return this.$refs.popper.show(...t)},hide(...t){return this.$refs.popper.hide(...t)},dispose(...t){return this.$refs.popper.dispose(...t)},onResize(...t){return this.$refs.popper.onResize(...t)}}};const QN=Ye({name:"VPopperWrapper",components:{Popper:MN,PopperContent:Bb},mixins:[Hb,Ub("finalTheme")],props:{theme:{type:String,default:null}},computed:{finalTheme(){var t;return(t=this.theme)!=null?t:this.$options.vPopperTheme}},methods:{getTargetNodes(){return Array.from(this.$el.children).filter(t=>t!==this.$refs.popperContent.$el)}}});function YN(t,e,n,i,s,r){const o=Pn("PopperContent"),a=Pn("Popper");return L(),Pe(a,{ref:"popper",theme:t.finalTheme,"target-nodes":t.getTargetNodes,"popper-node":()=>t.$refs.popperContent.$el,class:Le([t.themeClass])},{default:ze(({popperId:l,isShown:c,shouldMountContent:u,skipTransition:d,autoHide:h,show:f,hide:m,handleResize:y,onResize:w,classes:b,result:v})=>[Ei(t.$slots,"default",{shown:c,show:f,hide:m}),ye(o,{ref:"popperContent","popper-id":l,theme:t.finalTheme,shown:c,mounted:u,"skip-transition":d,"auto-hide":h,"handle-resize":y,classes:b,result:v,onHide:m,onResize:w},{default:ze(()=>[Ei(t.$slots,"popper",{shown:c,hide:m})]),_:2},1032,["popper-id","theme","shown","mounted","skip-transition","auto-hide","handle-resize","classes","result","onHide","onResize"])]),_:3},8,["theme","target-nodes","popper-node","class"])}var ff=Ac(QN,[["render",YN]]);const XN=Ye(Ko(In({},ff),{name:"VDropdown",vPopperTheme:"dropdown"})),JN=Ye(Ko(In({},ff),{name:"VMenu",vPopperTheme:"menu"})),ZN=Ye(Ko(In({},ff),{name:"VTooltip",vPopperTheme:"tooltip"})),eD=Ye({name:"VTooltipDirective",components:{Popper:Vb(),PopperContent:Bb},mixins:[Hb],inheritAttrs:!1,props:{theme:{type:String,default:"tooltip"},html:{type:Boolean,default:t=>or(t.theme,"html")},content:{type:[String,Number,Function],default:null},loadingContent:{type:String,default:t=>or(t.theme,"loadingContent")}},data(){return{asyncContent:null}},computed:{isContentAsync(){return typeof this.content=="function"},loading(){return this.isContentAsync&&this.asyncContent==null},finalContent(){return this.isContentAsync?this.loading?this.loadingContent:this.asyncContent:this.content}},watch:{content:{handler(){this.fetchContent(!0)},immediate:!0},async finalContent(){await this.$nextTick(),this.$refs.popper.onResize()}},created(){this.$_fetchId=0},methods:{fetchContent(t){if(typeof this.content=="function"&&this.$_isShown&&(t||!this.$_loading&&this.asyncContent==null)){this.asyncContent=null,this.$_loading=!0;const e=++this.$_fetchId,n=this.content(this);n.then?n.then(i=>this.onResult(e,i)):this.onResult(e,n)}},onResult(t,e){t===this.$_fetchId&&(this.$_loading=!1,this.asyncContent=e)},onShow(){this.$_isShown=!0,this.fetchContent()},onHide(){this.$_isShown=!1}}}),tD=["innerHTML"],nD=["textContent"];function iD(t,e,n,i,s,r){const o=Pn("PopperContent"),a=Pn("Popper");return L(),Pe(a,Hs({ref:"popper"},t.$attrs,{theme:t.theme,"popper-node":()=>t.$refs.popperContent.$el,onApplyShow:t.onShow,onApplyHide:t.onHide}),{default:ze(({popperId:l,isShown:c,shouldMountContent:u,skipTransition:d,autoHide:h,hide:f,handleResize:m,onResize:y,classes:w,result:b})=>[ye(o,{ref:"popperContent",class:Le({"v-popper--tooltip-loading":t.loading}),"popper-id":l,theme:t.theme,shown:c,mounted:u,"skip-transition":d,"auto-hide":h,"handle-resize":m,classes:w,result:b,onHide:f,onResize:y},{default:ze(()=>[t.html?(L(),W("div",{key:0,innerHTML:t.finalContent},null,8,tD)):(L(),W("div",{key:1,textContent:pi(t.finalContent)},null,8,nD))]),_:2},1032,["class","popper-id","theme","shown","mounted","skip-transition","auto-hide","handle-resize","classes","result","onHide","onResize"])]),_:1},16,["theme","popper-node","onApplyShow","onApplyHide"])}var sD=Ac(eD,[["render",iD]]);const zb="v-popper--has-tooltip";function rD(t,e){let n=t.placement;if(!n&&e)for(const i of $b)e[i]&&(n=i);return n||(n=or(t.theme||"tooltip","placement")),n}function jb(t,e,n){let i;const s=typeof e;return s==="string"?i={content:e}:e&&s==="object"?i=e:i={content:!1},i.placement=rD(i,n),i.targetNodes=()=>[t],i.referenceNode=()=>t,i}let pu,_o,oD=0;function aD(){if(pu)return;_o=ie([]),pu=Hv({name:"VTooltipDirectiveApp",setup(){return{directives:_o}},render(){return this.directives.map(e=>Pl(sD,Ko(In({},e.options),{shown:e.shown||e.options.shown,key:e.id})))},devtools:{hide:!0}});const t=document.createElement("div");document.body.appendChild(t),pu.mount(t)}function lD(t,e,n){aD();const i=ie(jb(t,e,n)),s=ie(!1),r={id:oD++,options:i,shown:s};return _o.value.push(r),t.classList&&t.classList.add(zb),t.$_popper={options:i,item:r,show(){s.value=!0},hide(){s.value=!1}}}function Wb(t){if(t.$_popper){const e=_o.value.indexOf(t.$_popper.item);e!==-1&&_o.value.splice(e,1),delete t.$_popper,delete t.$_popperOldShown,delete t.$_popperMountTarget}t.classList&&t.classList.remove(zb)}function kg(t,{value:e,modifiers:n}){const i=jb(t,e,n);if(!i.content||or(i.theme||"tooltip","disabled"))Wb(t);else{let s;t.$_popper?(s=t.$_popper,s.options.value=i):s=lD(t,e,n),typeof e.shown<"u"&&e.shown!==t.$_popperOldShown&&(t.$_popperOldShown=e.shown,e.shown?s.show():s.hide())}}var cD={beforeMount:kg,updated:kg,beforeUnmount(t){Wb(t)}};function Sg(t){t.addEventListener("click",Kb),t.addEventListener("touchstart",Gb,hs?{passive:!0}:!1)}function Ag(t){t.removeEventListener("click",Kb),t.removeEventListener("touchstart",Gb),t.removeEventListener("touchend",Qb),t.removeEventListener("touchcancel",Yb)}function Kb(t){const e=t.currentTarget;t.closePopover=!e.$_vclosepopover_touch,t.closeAllPopover=e.$_closePopoverModifiers&&!!e.$_closePopoverModifiers.all}function Gb(t){if(t.changedTouches.length===1){const e=t.currentTarget;e.$_vclosepopover_touch=!0;const n=t.changedTouches[0];e.$_vclosepopover_touchPoint=n,e.addEventListener("touchend",Qb),e.addEventListener("touchcancel",Yb)}}function Qb(t){const e=t.currentTarget;if(e.$_vclosepopover_touch=!1,t.changedTouches.length===1){const n=t.changedTouches[0],i=e.$_vclosepopover_touchPoint;t.closePopover=Math.abs(n.screenY-i.screenY)<20&&Math.abs(n.screenX-i.screenX)<20,t.closeAllPopover=e.$_closePopoverModifiers&&!!e.$_closePopoverModifiers.all}}function Yb(t){const e=t.currentTarget;e.$_vclosepopover_touch=!1}var uD={beforeMount(t,{value:e,modifiers:n}){t.$_closePopoverModifiers=n,(typeof e>"u"||e)&&Sg(t)},updated(t,{value:e,oldValue:n,modifiers:i}){t.$_closePopoverModifiers=i,e!==n&&(typeof e>"u"||e?Sg(t):Ag(t))},beforeUnmount(t){Ag(t)}};function hD(t,e={}){t.$_vTooltipInstalled||(t.$_vTooltipInstalled=!0,Db(Rn,e),t.directive("tooltip",cD),t.directive("close-popper",uD),t.component("VTooltip",ZN),t.component("VDropdown",XN),t.component("VMenu",JN))}const dD={version:"2.0.0-beta.20",install:hD,options:Rn};var fD="firebase",pD="9.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_i(fD,pD,"app");var qc=function(){return typeof document<"u"&&typeof window<"u"},mD=function(e,n){return new Promise(function(i,s){var r=document.head||document.getElementsByTagName("head")[0],o=document.createElement("script");if(o.async=!0,o.src=e,o.charset="utf-8",n){var a=document.createElement("link");a.href=n,a.rel="preconnect",r.appendChild(a)}r.appendChild(o),o.onload=i,o.onerror=s})},gD=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};Object.keys(n).forEach(function(i){e[i]=n[i]})},Xb=Bn({property:null,isEnabled:!0,disableScriptLoader:!1,useDebugger:!1,globalObjectName:"gtag",dataLayerName:"dataLayer",resourceURL:"https://www.googletagmanager.com/gtag/js",preconnectOrigin:"https://www.googletagmanager.com",customResource:null,appName:null,appId:null,appVersion:null}),Ni=function(){return z0(Xb)},Jb=ve(function(){var t=Ni(),e=t.property;if(e.value)return Array.isArray(e.value)?e.value.find(function(n){return n.default===!0})||e.value[0]:e.value}),vD=ve(function(){var t=Ni(),e=t.property;return!!(e.value&&e.value.id!==null)}),wo=ve(function(){var t=Ni(),e=t.property;return Array.isArray(e.value)?e.value:[e.value]}),yD=ve(function(){var t=Ni(),e=t.isEnabled,n=Jb.value;return!!(n&&n.id&&e.value)}),Go=function(){var t;if(qc()){for(var e=Ni(),n=e.globalObjectName,i=e.useDebugger,s=arguments.length,r=new Array(s),o=0;o<s;o++)r[o]=arguments[o];i.value&&console.warn("[vue-gtag] Debugger:",r),(t=window)[n.value].apply(t,r)}},pf=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];wo.value.forEach(function(i){Go.apply(void 0,["config",i.id].concat(e))})},_D=function(t){pf({custom_map:t})},wD=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:!0;qc()&&wo.value.forEach(function(e){window["ga-disable-".concat(e.id)]=t})},_s=function(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=Object.assign({},e);!n.send_to&&wo.value.length>1&&(n.send_to=wo.value.map(function(i){return i.id})),Go("event",t,n)},bD=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];_s.apply(void 0,["exception"].concat(e))},ED=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];pf.apply(void 0,["linker"].concat(e))},TD=function(t){var e={};typeof t=="string"?e={page_path:t,page_location:window.location.href}:e=t,typeof e.send_page_view>"u"&&(e.send_page_view=!0),_s("page_view",e)},ID=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];_s.apply(void 0,["purchase"].concat(e))},CD=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];_s.apply(void 0,["refund"].concat(e))},kD=function(){for(var t=Ni(),e=t.appName,n=t.appId,i=t.appVersion,s=arguments.length,r=new Array(s),o=0;o<s;o++)r[o]=arguments[o];var a=r[0],l={};typeof a=="string"?l={screen_name:a}:l=a,l.app_name==null&&e.value!=null&&(l.app_name=e.value),l.app_id==null&&n.value!=null&&(l.app_id=n.value),l.app_version==null&&i.value!=null&&(l.app_version=i.value),_s("screen_view",l)},SD=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];Go.apply(void 0,["set"].concat(e))},AD=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];_s.apply(void 0,["timing_complete"].concat(e))},xD=Object.freeze({__proto__:null,config:pf,customMap:_D,disable:wD,event:_s,exception:bD,linker:ED,pageview:TD,purchase:ID,query:Go,refund:CD,screenview:kD,set:SD,time:AD}),xg=ie(!1),qg=ie(!1),qD=function(){var e=Ni(),n=e.disableScriptLoader,i=e.preconnectOrigin,s=e.resourceURL,r=e.dataLayerName;if(!(!qc()||!vD.value||qg.value)){if(qg.value=!0,wo.value.forEach(function(a){var l=Object.assign({send_page_view:!1},a.params);Go("config",a.id,l)}),n.value){xg.value=!0;return}var o="".concat(s.value,"?id=").concat(Jb.value.id,"&l=").concat(r.value);mD(o,i.value).then(function(){xg.value=!0})}},RD=function(){_t(function(){return yD.value},function(e){return e&&qD()},{immediate:!0})},PD=function(){if(qc()){var t=Ni(),e=t.globalObjectName,n=t.dataLayerName;window[e.value]==null&&(window[n.value]=window[n.value]||[],window[e.value]=function(){window[n.value].push(arguments)}),window[e.value]("js",new Date)}};Bn({template:null,useScreenview:!1,skipSamePath:!0});var OD={install:function(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};gD(Xb,n),PD(),RD(),e.config.globalProperties.$gtag=xD}};const Wt={addEventListeners(t,e,n){for(let i=0,s=e.length;i<s;i++)t.addEventListener(e[i],n,{passive:!1})},removeEventListeners(t,e,n){for(let i=0,s=e.length;i<s;i++)t.removeEventListener(e[i],n,{passive:!1})},emitEvent:function(t,e,n){if(t.componentInstance)t.componentInstance.$emit(e,n);else{let i=new window.CustomEvent(e,{detail:n});t.el.dispatchEvent(i)}}},wh=["mousedown","touchstart"],bh=["mousemove","touchmove"],Eh=["mouseup","touchend"],Rg=function(t,e,n){let i=t,s=!0,r=window;typeof e.value=="boolean"?s=e.value:typeof e.value=="object"?(typeof e.value.target=="string"?(i=t.querySelector(e.value.target),i||console.error("There is no element with the current target value.")):typeof e.value.target<"u"&&console.error(`The parameter "target" should be either 'undefined' or 'string'.`),typeof e.value.container=="string"?(r=document.querySelector(e.value.container),r||console.error("There is no element with the current container value.")):typeof e.value.container<"u"&&console.error(`The parameter "container" should be be either 'undefined' or 'string'.`),typeof e.value.active=="boolean"?s=e.value.active:typeof e.value.active<"u"&&console.error(`The parameter "active" value should be either 'undefined', 'true' or 'false'.`)):typeof e.value<"u"&&console.error("The passed value should be either 'undefined', 'true' or 'false' or 'object'.");const o=function(l,c){r===window?window.scrollBy(l,c):(r.scrollLeft+=l,r.scrollTop+=c)},a=function(){let l,c,u,d=!1;i.md=function(h){const f=h instanceof window.MouseEvent,m=f?h.pageX:h.touches[0].pageX,y=f?h.pageY:h.touches[0].pageY,w=document.elementFromPoint(m-window.pageXOffset,y-window.pageYOffset),b=e.arg==="nochilddrag",v=e.modifiers.noleft,E=e.modifiers.noright,_=e.modifiers.nomiddle,x=e.modifiers.noback,q=e.modifiers.noforward,D=e.arg==="firstchilddrag",T=w===i,M=w===i.firstChild,z=b?typeof(w==null?void 0:w.dataset.dragscroll)<"u":typeof(w==null?void 0:w.dataset.noDragscroll)>"u";if(!(!T&&(!z||D&&!M))&&!(h.button===0&&v)){if(h.button===1&&_||h.button===2&&E||h.button===3&&x||h.button===4&&q)return;u=1,l=f?h.clientX:h.touches[0].clientX,c=f?h.clientY:h.touches[0].clientY}},i.mu=function(h){u=0,d&&Wt.emitEvent(n,"dragscrollend"),d=!1},i.mm=function(h){const f=h instanceof window.MouseEvent;let m,y;if(u){h.preventDefault(),d||Wt.emitEvent(n,"dragscrollstart"),d=!0;const w=i.scrollLeft+i.clientWidth>=i.scrollWidth||i.scrollLeft===0,b=i.scrollTop+i.clientHeight>=i.scrollHeight||i.scrollTop===0;m=-l+(l=f?h.clientX:h.touches[0].clientX),y=-c+(c=f?h.clientY:h.touches[0].clientY),e.modifiers.pass?(i.scrollLeft-=e.modifiers.y?-0:m,i.scrollTop-=e.modifiers.x?-0:y,i===document.body&&(i.scrollLeft-=e.modifiers.y?-0:m,i.scrollTop-=e.modifiers.x?-0:y),(w||e.modifiers.y)&&o(-m,0),(b||e.modifiers.x)&&o(0,-y)):(e.modifiers.x&&(y=-0),e.modifiers.y&&(m=-0),i.scrollLeft-=m,i.scrollTop-=y,i===document.body&&(i.scrollLeft-=m,i.scrollTop-=y)),Wt.emitEvent(n,"dragscrollmove",{deltaX:-m,deltaY:-y})}},Wt.addEventListeners(i,wh,i.md),Wt.addEventListeners(window,Eh,i.mu),Wt.addEventListeners(window,bh,i.mm)};s?document.readyState==="complete"?a():window.addEventListener("load",a):(Wt.removeEventListeners(i,wh,i.md),Wt.removeEventListeners(window,Eh,i.mu),Wt.removeEventListeners(window,bh,i.mm))},LD=t=>{const e=t;Wt.removeEventListeners(e,wh,e.md),Wt.removeEventListeners(window,Eh,e.mu),Wt.removeEventListeners(window,bh,e.mm)},Zb={mounted:(t,e,n)=>Rg(t,e,n),updated:(t,e,n)=>{JSON.stringify(e.value)!==JSON.stringify(e.oldValue)&&Rg(t,e,n)},unmounted:t=>LD(t)},ND={install(t){t.directive("dragscroll",Zb)}};typeof window<"u"&&window.Vue&&(window.VueDragscroll=Zb);const Pg=new WeakMap;function DD(t){let e=Pg.get(t);return e||Pg.set(t,e=Object.create(null)),e}function vt(t,e,...n){t&&t.$emit&&t.$emit(e,...n);const i=DD(t)[e];return i&&i.map(s=>s.apply(t,n)),t}function Og(t){return typeof t=="function"||Object.prototype.toString.call(t)==="[object Function]"}function Tr(t,e,n,i=1){const s=Math.round(e/i/t[0])*t[0],r=Math.round(n/i/t[1])*t[1];return[s,r]}function Lg(t,e,n){return t-e-n}function Ng(t,e,n){return t-e-n}function yt(t,e,n){return e!==null&&t<e?e:n!==null&&n<t?n:t}function va(t,e,n,i,s){const r=Math.PI/180*s,o=Math.cos(r),a=Math.sin(r);let l=n-t,c=i-e;return{x:l*o-c*a+t,y:l*a+c*o+e}}function MD(t,e){let n=Math.atan2(e,t);return n=Math.round(180/Math.PI*n),n<0&&(n=360+n),n}function Dg(t,e,n){let i=t;const s=["matches","webkitMatchesSelector","mozMatchesSelector","msMatchesSelector","oMatchesSelector"].find(r=>Og(i[r]));if(!Og(i[s]))return!1;do{if(i[s](e))return!0;if(i===n)return!1;i=i.parentNode}while(i);return!1}function $D(t){const e=window.getComputedStyle(t);return[parseFloat(e.getPropertyValue("width"),10),parseFloat(e.getPropertyValue("height"),10)]}function Hi(t,e,n){t&&(t.attachEvent?t.attachEvent("on"+e,n):t.addEventListener?t.addEventListener(e,n,!0):t["on"+e]=n)}function wn(t,e,n){t&&(t.detachEvent?t.detachEvent("on"+e,n):t.removeEventListener?t.removeEventListener(e,n,!0):t["on"+e]=null)}const Oa={mouse:{start:"mousedown",move:"mousemove",stop:"mouseup"},touch:{start:"touchstart",move:"touchmove",stop:"touchend"}},VD={userSelect:"none",MozUserSelect:"none",WebkitUserSelect:"none",MsUserSelect:"none"},FD={userSelect:"auto",MozUserSelect:"auto",WebkitUserSelect:"auto",MsUserSelect:"auto"};let bn=Oa.mouse;var yr={name:"VueDragResizeRotate",props:{className:{type:String,default:"vue-drag-resize-rotate"},classNameDraggable:{type:String,default:"draggable"},classNameResizable:{type:String,default:"resizable"},classNameRotatable:{type:String,default:"rotatable"},classNameDragging:{type:String,default:"dragging"},classNameResizing:{type:String,default:"resizing"},classNameRotating:{type:String,default:"rotating"},classNameActive:{type:String,default:"active"},classNameHandle:{type:String,default:"handle"},disableUserSelect:{type:Boolean,default:!0},enableNativeDrag:{type:Boolean,default:!1},preventDeactivation:{type:Boolean,default:!1},active:{type:Boolean,default:!1},draggable:{type:Boolean,default:!0},resizable:{type:Boolean,default:!0},rotatable:{type:Boolean,default:!1},lockAspectRatio:{type:Boolean,default:!1},outsideAspectRatio:{type:[Number,String],default:0},w:{type:[Number,String],default:200,validator:t=>typeof t=="number"?t>0:t==="auto"},h:{type:[Number,String],default:200,validator:t=>typeof t=="number"?t>0:t==="auto"},minWidth:{type:Number,default:0,validator:t=>t>=0},minHeight:{type:Number,default:0,validator:t=>t>=0},maxWidth:{type:Number,default:1/0,validator:t=>t>=0},maxHeight:{type:Number,default:1/0,validator:t=>t>=0},x:{type:[String,Number],default:0},y:{type:[String,Number],default:0},z:{type:[String,Number],default:"auto",validator:t=>typeof t=="string"?t==="auto":t>=0},r:{type:[String,Number],default:0},handles:{type:Array,default:()=>["tl","tm","tr","mr","br","bm","bl","ml","rot"],validator:t=>{const e=new Set(["tl","tm","tr","mr","br","bm","bl","ml","rot"]);return new Set(t.filter(n=>e.has(n))).size===t.length}},dragHandle:{type:String,default:null},dragCancel:{type:String,default:null},axis:{type:String,default:"both",validator:t=>["x","y","both"].includes(t)},grid:{type:Array,default:()=>[1,1]},parent:{type:[Boolean,String],default:!1},onDragStart:{type:Function,default:()=>!0},onDrag:{type:Function,default:()=>!0},onResizeStart:{type:Function,default:()=>!0},onResize:{type:Function,default:()=>!0},onRotateStart:{type:Function,default:()=>!0},onRotate:{type:Function,default:()=>!0},isConflictCheck:{type:Boolean,default:!1},snap:{type:Boolean,default:!1},snapBorder:{type:Boolean,default:!1},snapTolerance:{type:Number,default:5,validator:function(t){return typeof t=="number"}},scaleRatio:{type:Number,default:1,validator:t=>typeof t=="number"},handleInfo:{type:Object,default:()=>({size:8,offset:-4,switch:!0})}},data:function(){return{left:this.x,top:this.y,right:null,bottom:null,rotate:this.r,width:null,height:null,widthTouched:!1,heightTouched:!1,aspectFactor:null,parentWidth:null,parentHeight:null,minW:this.minWidth,minH:this.minHeight,maxW:this.maxWidth,maxH:this.maxHeight,handle:null,enabled:this.active,resizing:!1,dragging:!1,rotating:!1,zIndex:this.z,parentX:0,parentY:0}},computed:{handleStyle(){return t=>{if(!this.handleInfo.switch)return{display:this.enabled?"block":"none"};if(t==="rot"&&!this.rotatable)return{display:"none"};if(t!=="rot"&&!this.resizable)return{display:"none"};const e=(this.handleInfo.size/this.scaleRatio).toFixed(2),n=(this.handleInfo.offset/this.scaleRatio).toFixed(2),i=(e/2).toFixed(2),s={tl:{top:`${n}px`,left:`${n}px`},tm:{top:`${n}px`,left:`calc(50% - ${i}px)`},tr:{top:`${n}px`,right:`${n}px`},mr:{top:`calc(50% - ${i}px)`,right:`${n}px`},br:{bottom:`${n}px`,right:`${n}px`},bm:{bottom:`${n}px`,right:`calc(50% - ${i}px)`},bl:{bottom:`${n}px`,left:`${n}px`},ml:{top:`calc(50% - ${i}px)`,left:`${n}px`},rot:{top:`-${e*3}px`,left:"50%"}},r={width:s[t].width||`${e}px`,height:s[t].height||`${e}px`,top:s[t].top,left:s[t].left,right:s[t].right,bottom:s[t].bottom},o={tl:0,tm:1,tr:2,mr:3,br:4,bm:5,bl:6,ml:7,rot:8};if(t!=="rot"){const a=["nw-resize","n-resize","ne-resize","e-resize","se-resize","s-resize","sw-resize","w-resize"],c=this.rotate+22.5,u=Math.floor(c/45);let d=(o[t]+u)%8;r.cursor=a[d]}return r.display=this.enabled?"block":"none",r}},style(){return{transform:`translate(${this.left}px, ${this.top}px) rotate(${this.rotate}deg)`,width:this.computedWidth,height:this.computedHeight,zIndex:this.zIndex,fontSize:this.handleInfo.size*2+"px",...this.dragging&&this.disableUserSelect?VD:FD}},actualHandles(){return!this.resizable&&!this.rotatable?[]:this.handles},computedWidth(){return this.w==="auto"&&!this.widthTouched?"auto":this.width+"px"},computedHeight(){return this.h==="auto"&&!this.heightTouched?"auto":this.height+"px"}},watch:{active(t){this.enabled=t,t?(this.updateParentSize(),vt(this,"activated")):vt(this,"deactivated")},x(t){this.resizing||this.dragging||(this.parent&&(this.bounds=this.calcDragLimits()),this.moveHorizontally(t))},y(t){this.resizing||this.dragging||(this.parent&&(this.bounds=this.calcDragLimits()),this.moveVertically(t))},z(t){(t>=0||t==="auto")&&(this.zIndex=t)},r(t){t>=0&&(this.rotate=t%360)},lockAspectRatio(t){t?this.outsideAspectRatio?this.aspectFactor=this.outsideAspectRatio:this.aspectFactor=this.width/this.height:this.aspectFactor=void 0},outsideAspectRatio(t){t&&(this.aspectFactor=t)},minWidth(t){t>0&&(this.minW=t),this.correctSize()},minHeight(t){t>0&&(this.minH=t),this.correctSize()},maxWidth(t){t>0&&(this.maxW=t),this.correctSize()},maxHeight(t){t>0&&(this.maxH=t),this.correctSize()},w(t){this.resizing||this.dragging||(this.parent&&(this.bounds=this.calcResizeLimits()),this.changeWidth(t))},h(t){this.resizing||this.dragging||(this.parent&&(this.bounds=this.calcResizeLimits()),this.changeHeight(t))}},created(){this.maxWidth&&this.minWidth>this.maxWidth&&console.warn("[Vdr warn]: Invalid prop: minWidth cannot be greater than maxWidth"),this.maxHeight&&this.minHeight>this.maxHeight&&console.warn("[Vdr warn]: Invalid prop: minHeight cannot be greater than maxHeight"),this.Center={x:0,y:0},this.TL={x:0,y:0},this.TR={x:0,y:0},this.BL={x:0,y:0},this.BR={x:0,y:0},this.resetBoundsAndMouseState()},mounted(){this.enableNativeDrag||(this.$el.ondragstart=()=>!1);const[t,e]=this.getParentSize();this.parentWidth=t,this.parentHeight=e;const[n,i]=$D(this.$el);this.aspectFactor=(this.w!=="auto"?this.w:n)/(this.h!=="auto"?this.h:i),this.outsideAspectRatio&&(this.aspectFactor=this.outsideAspectRatio),this.width=this.w!=="auto"?this.w:n,this.height=this.h!=="auto"?this.h:i,this.right=this.parentWidth-this.width-this.left,this.bottom=this.parentHeight-this.height-this.top,this.settingAttribute(),Hi(document.documentElement,"mousedown",this.deselect),Hi(document.documentElement,"touchend touchcancel",this.deselect),this.checkParentSize(),Hi(window,"resize",this.checkParentSize)},beforeUnmount:function(){wn(document.documentElement,"mousedown",this.deselect),wn(document.documentElement,"touchstart",this.handleUp),wn(document.documentElement,"mousemove",this.move),wn(document.documentElement,"touchmove",this.move),wn(document.documentElement,"mouseup",this.handleUp),wn(document.documentElement,"touchend touchcancel",this.deselect),wn(window,"resize",this.checkParentSize)},methods:{correctSize(){this.width<this.minW&&(this.width=this.minW),this.height<this.minH&&(this.height=this.minH),this.height>this.maxH&&(this.height=this.maxH),this.width>this.maxW&&(this.width=this.maxW),vt(this,"resizestop",this.left,this.top,this.width,this.height)},resetBoundsAndMouseState(){this.mouseClickPosition={mouseX:0,mouseY:0,x:0,y:0,w:0,h:0},this.bounds={minLeft:null,maxLeft:null,minRight:null,maxRight:null,minTop:null,maxTop:null,minBottom:null,maxBottom:null}},checkParentSize(){if(this.parent){const[t,e]=this.getParentSize();this.right=t-this.width-this.left,this.bottom=e-this.height-this.top,this.parentWidth=t,this.parentHeight=e}},updateParentSize(){const[t,e]=this.getParentSize();this.parentWidth=t,this.parentHeight=e},getParentSize(){if(this.parent===!0){const t=window.getComputedStyle(this.$el.parentNode,null),e=this.$el.parentNode.getBoundingClientRect();return this.parentX=e.x,this.parentY=e.y,[Math.round(parseFloat(t.getPropertyValue("width"),10)),Math.round(parseFloat(t.getPropertyValue("height"),10))]}if(typeof this.parent=="string"){const t=document.querySelector(this.parent);if(!(t instanceof HTMLElement))throw new Error(`The selector ${this.parent} does not match any element`);return[t.offsetWidth,t.offsetHeight]}return[null,null]},elementTouchDown(t){bn=Oa.touch,this.elementDown(t)},elementMouseDown(t){bn=Oa.mouse,this.elementDown(t)},elementDown(t){if(t instanceof MouseEvent&&t.which!==1)return;const e=t.target||t.srcElement;if(this.$el.contains(e)){if(this.onDragStart(t)===!1)return;if(this.enabled||(this.enabled=!0,vt(this,"activated"),vt(this,"update:active",!0)),this.dragHandle&&!Dg(e,this.dragHandle,this.$el)||this.dragCancel&&Dg(e,this.dragCancel,this.$el)){this.dragging=!1;return}this.draggable&&(this.dragging=!0),this.mouseClickPosition.mouseX=t.touches?t.touches[0].pageX:t.pageX,this.mouseClickPosition.mouseY=t.touches?t.touches[0].pageY:t.pageY,this.mouseClickPosition.left=this.left,this.mouseClickPosition.right=this.right,this.mouseClickPosition.top=this.top,this.mouseClickPosition.bottom=this.bottom,this.mouseClickPosition.width=this.width,this.mouseClickPosition.height=this.height,this.parent&&(this.bounds=this.calcDragLimits()),Hi(document.documentElement,bn.move,this.move),Hi(document.documentElement,bn.stop,this.handleUp)}},calcDragLimits(){return this.checkParentSize(),this.rotatable?{minLeft:-this.width/2,maxLeft:this.parentWidth-this.width/2,minRight:this.width/2,maxRight:this.parentWidth+this.width/2,minTop:-this.height/2,maxTop:this.parentHeight-this.height/2,minBottom:this.height/2,maxBottom:this.parentHeight+this.height/2}:{minLeft:this.left%this.grid[0],maxLeft:Math.floor((this.parentWidth-this.width-this.left)/this.grid[0])*this.grid[0]+this.left,minRight:this.right%this.grid[0],maxRight:Math.floor((this.parentWidth-this.width-this.right)/this.grid[0])*this.grid[0]+this.right,minTop:this.top%this.grid[1],maxTop:Math.floor((this.parentHeight-this.height-this.top)/this.grid[1])*this.grid[1]+this.top,minBottom:this.bottom%this.grid[1],maxBottom:Math.floor((this.parentHeight-this.height-this.bottom)/this.grid[1])*this.grid[1]+this.bottom}},deselect(t){const e=t.target||t.srcElement,n=new RegExp(this.className+"-([trmbl]{2})","");!this.$el.contains(e)&&!n.test(e.className)&&(this.enabled&&!this.preventDeactivation&&(this.enabled=!1,vt(this,"deactivated"),vt(this,"update:active",!1)),wn(document.documentElement,bn.move,this.move)),this.resetBoundsAndMouseState()},handleTouchDown(t,e){bn=Oa.touch,this.handleDown(t,e)},handleDown(t,e){if(e instanceof MouseEvent&&e.which!==1||this.onResizeStart(t,e)===!1)return!1;e.stopPropagation&&e.stopPropagation(),this.handle=t,this.handle==="rot"?this.rotating=!0:this.resizing=!0;const n=this.$el.getBoundingClientRect(),{top:i,left:s,width:r,height:o}=n;this.Center.x=window.pageXOffset+s+r/2,this.Center.y=window.pageYOffset+i+o/2;let a=this.left,l=this.top,c=this.width,u=this.height,d=a+c/2,h=l+u/2,f=this.rotate;this.TL=va(d,h,a,l,f),this.TR=va(d,h,a+c,l,f),this.BL=va(d,h,a,l+u,f),this.BR=va(d,h,a+c,l+u,f),this.mouseClickPosition.mouseX=e.touches?e.touches[0].pageX:e.pageX,this.mouseClickPosition.mouseY=e.touches?e.touches[0].pageY:e.pageY,this.mouseClickPosition.left=this.left,this.mouseClickPosition.right=this.right,this.mouseClickPosition.top=this.top,this.mouseClickPosition.bottom=this.bottom,this.mouseClickPosition.width=this.width,this.mouseClickPosition.height=this.height,this.bounds=this.calcResizeLimits(),Hi(document.documentElement,bn.move,this.move),Hi(document.documentElement,bn.stop,this.handleUp)},calcResizeLimits(){let t=this.minW,e=this.minH,n=this.maxW,i=this.maxH;const[s,r]=this.grid,o=this.width,a=this.height,l=this.left,c=this.top,u=this.right,d=this.bottom;n=n-n%s,i=i-i%r;const h={minLeft:null,maxLeft:null,minTop:null,maxTop:null,minRight:null,maxRight:null,minBottom:null,maxBottom:null};return this.parent?(h.minLeft=l,h.maxLeft=l+Math.floor((o-t)/s),h.minTop=c,h.maxTop=c+Math.floor((a-e)/r),h.minRight=u,h.maxRight=u+Math.floor((o-t)/s),h.minBottom=d,h.maxBottom=d+Math.floor((a-e)/r),n&&(h.minLeft=Math.max(h.minLeft,this.parentWidth-u-n),h.minRight=Math.max(h.minRight,this.parentWidth-l-n)),i&&(h.minTop=Math.max(h.minTop,this.parentHeight-d-i),h.minBottom=Math.max(h.minBottom,this.parentHeight-c-i))):(h.minLeft=null,h.maxLeft=l+Math.floor(o-t),h.minTop=null,h.maxTop=c+Math.floor(a-e),h.minRight=null,h.maxRight=u+Math.floor(o-t),h.minBottom=null,h.maxBottom=d+Math.floor(a-e),n&&(h.minLeft=-(u+n),h.minRight=-(l+n)),i&&(h.minTop=-(d+i),h.minBottom=-(c+i)),this.lockAspectRatio&&n&&i&&(h.minLeft=Math.min(h.minLeft,-(u+n)),h.minTop=Math.min(h.minTop,-(i+d)),h.minRight=Math.min(h.minRight,-l-n),h.minBottom=Math.min(h.minBottom,-c-i))),h},move(t){this.resizing?this.handleResize(t):this.dragging?this.handleDrag(t):this.rotating&&this.handleRotate(t)},getMouseCoordinate(t){return t.type.indexOf("touch")!==-1?{x:t.changedTouches[0].clientX,y:t.changedTouches[0].clientY}:{x:t.pageX||t.clientX+document.documentElement.scrollLeft,y:t.pageY||t.clientY+document.documentElement.scrollTop}},handleRotate(t){const{x:e,y:n}=this.getMouseCoordinate(t),i=e-this.Center.x,s=n-this.Center.y;this.rotate=(MD(i,s)+90)%360,vt(this,"rotating",this.rotate)},async handleDrag(t){const e=this.axis,n=this.grid,i=this.bounds,s=this.mouseClickPosition,r=e&&e!=="y"?s.mouseX-(t.touches?t.touches[0].pageX:t.pageX):0,o=e&&e!=="x"?s.mouseY-(t.touches?t.touches[0].pageY:t.pageY):0,[a,l]=Tr(n,r,o,this.scaleRatio),c=yt(s.left-a,i.minLeft,i.maxLeft),u=yt(s.top-l,i.minTop,i.maxTop);if(this.onDrag(c,u)===!1)return;const d=yt(s.right+a,i.minRight,i.maxRight),h=yt(s.bottom+l,i.minBottom,i.maxBottom);this.left=c,this.top=u,this.right=d,this.bottom=h,await this.snapCheck(),vt(this,"dragging",this.left,this.top)},moveHorizontally(t){const[e]=Tr(this.grid,t,this.top,this.scale),n=yt(e,this.bounds.minLeft,this.bounds.maxLeft);this.left=n,this.right=this.parentWidth-this.width-n},moveVertically(t){const[,e]=Tr(this.grid,this.left,t,this.scale),n=yt(e,this.bounds.minTop,this.bounds.maxTop);this.top=n,this.bottom=this.parentHeight-this.height-n},handleResize(t){const e=this.handle,n=this.scaleRatio,{TL:i,TR:s,BL:r,BR:o}=this;let{x:a,y:l}=this.getMouseCoordinate(t);!this.rotatable&&this.parent&&(a=yt(a,this.parentX,this.parentX+this.parentWidth*n),l=yt(l,this.parentY,this.parentY+this.parentHeight*n));let c=a-this.mouseClickPosition.mouseX,u=l-this.mouseClickPosition.mouseY;c=c/n,u=u/n;let d,h,f,m,y,w,b,v,E,_={},x={},q={},D={},T={},M={},z={},Z={};if(e.includes("m")){switch(e){case"tm":d=c+(i.x+s.x)/2,h=u+(i.y+s.y)/2,_=r,x=i,q=o,D={x:d-_.x,y:h-_.y},T={x:x.x-_.x,y:x.y-_.y},f=(D.x*T.x+D.y*T.y)/(Math.pow(T.x,2)+Math.pow(T.y,2)),z={x:q.x-_.x,y:q.y-_.y},Z={x:T.x*f,y:T.y*f};break;case"bm":d=c+(r.x+o.x)/2,h=u+(r.y+o.y)/2,_=i,x=r,q=s,D={x:d-_.x,y:h-_.y},T={x:x.x-_.x,y:x.y-_.y},f=(D.x*T.x+D.y*T.y)/(Math.pow(T.x,2)+Math.pow(T.y,2)),z={x:q.x-_.x,y:q.y-_.y},Z={x:T.x*f,y:T.y*f};break;case"ml":d=c+(i.x+r.x)/2,h=u+(i.y+r.y)/2,_=o,x=r,q=s,D={x:d-_.x,y:h-_.y},T={x:x.x-_.x,y:x.y-_.y},f=(D.x*T.x+D.y*T.y)/(Math.pow(T.x,2)+Math.pow(T.y,2)),Z={x:q.x-_.x,y:q.y-_.y},z={x:T.x*f,y:T.y*f};break;case"mr":d=c+(s.x+s.x)/2,h=u+(s.y+s.y)/2,_=r,x=o,q=i,D={x:d-_.x,y:h-_.y},T={x:x.x-_.x,y:x.y-_.y},f=(D.x*T.x+D.y*T.y)/(Math.pow(T.x,2)+Math.pow(T.y,2)),Z={x:q.x-_.x,y:q.y-_.y},z={x:T.x*f,y:T.y*f};break}w=_.x+(z.x+Z.x)/2,b=_.y+(z.y+Z.y)/2,v=Math.sqrt(Math.pow(z.x,2)+Math.pow(z.y,2)),E=Math.sqrt(Math.pow(Z.x,2)+Math.pow(Z.y,2))}else{switch(e){case"tl":d=c+i.x,h=u+i.y,_=o,x=r,q=s;break;case"tr":d=c+s.x,h=u+s.y,_=r,x=o,q=i;break;case"bl":d=c+r.x,h=u+r.y,_=s,x=i,q=o;break;case"br":d=c+o.x,h=u+o.y,_=i,x=s,q=r;break}D={x:d-_.x,y:h-_.y},T={x:x.x-_.x,y:x.y-_.y},M={x:q.x-_.x,y:q.y-_.y},m=(D.x*T.x+D.y*T.y)/(Math.pow(T.x,2)+Math.pow(T.y,2)),y=(D.x*M.x+D.y*M.y)/(Math.pow(M.x,2)+Math.pow(M.y,2)),z={x:T.x*m,y:T.y*m},Z={x:M.x*y,y:M.y*y},w=_.x+(z.x+Z.x)/2,b=_.y+(z.y+Z.y)/2,v=Math.sqrt(Math.pow(z.x,2)+Math.pow(z.y,2)),E=Math.sqrt(Math.pow(Z.x,2)+Math.pow(Z.y,2))}this.left=w-v/2,this.top=b-E/2,v=yt(v,this.minW||0,this.maxW),E=yt(E,this.minH||0,this.maxH),this.parent&&(v=yt(v,0,this.parentWidth),E=yt(E,0,this.parentHeight)),this.lockAspectRatio&&(v/E>this.aspectFactor?v=E*this.aspectFactor:E=v/this.aspectFactor),this.width=v,this.height=E,vt(this,"resizing",this.left,this.top,this.width,this.height)},changeWidth(t){const[e]=Tr(this.grid,t,0,this.scale),n=this.parentWidth-e-this.left;let i=this.bottom;this.lockAspectRatio&&(i=this.bottom-(this.right-n)/this.aspectFactor);const s=Lg(this.parentWidth,this.left,n),r=Ng(this.parentHeight,this.top,i);this.right=n,this.bottom=i,this.width=s,this.height=r},changeHeight(t){const[,e]=Tr(this.grid,0,t,this.scale),n=this.parentHeight-e-this.top;let i=this.right;this.lockAspectRatio&&(i=this.right-(this.bottom-n)*this.aspectFactor);const s=Lg(this.parentWidth,this.left,i),r=Ng(this.parentHeight,this.top,n);this.right=i,this.bottom=n,this.width=s,this.height=r},async handleUp(t){this.handle=null;const e=new Array(3).fill({display:!1,position:"",origin:"",lineLength:""}),n={vLine:[],hLine:[]};for(const r in n)n[r]=JSON.parse(JSON.stringify(e));const{x:i,y:s}=this.getMouseCoordinate(t);this.lastMouseX=i,this.lastMouseY=s,this.resizing&&(this.resizing=!1,await this.conflictCheck(),vt(this,"refLineParams",n),vt(this,"resizestop",this.left,this.top,this.width,this.height)),this.dragging&&(this.dragging=!1,await this.conflictCheck(),vt(this,"refLineParams",n),vt(this,"dragstop",this.left,this.top)),this.rotating&&(this.rotating=!1,vt(this,"rotatestop",this.rotate)),this.resetBoundsAndMouseState(),wn(document.documentElement,bn.move,this.move)},settingAttribute(){this.$el.setAttribute("data-is-check",`${this.isConflictCheck}`),this.$el.setAttribute("data-is-snap",`${this.snap}`)},conflictCheck(){const t=this.top,e=this.left,n=this.width,i=this.height;if(this.isConflictCheck){const s=this.$el.parentNode.childNodes;for(const r of s)if(r.className!==void 0&&!r.className.split(" ").includes(this.classNameActive)&&r.getAttribute("data-is-check")!==null&&r.getAttribute("data-is-check")!=="false"){const o=r.offsetWidth,a=r.offsetHeight,[l,c]=this.formatTransformVal(r.style.transform),u=t>=c&&e>=l&&c+a>t&&l+o>e||t<=c&&e<l&&t+i>c&&e+n>l,d=e<=l&&t>=c&&e+n>l&&t<c+a||t<c&&e>l&&t+i>c&&e<l+o,h=t<=c&&e>=l&&t+i>c&&e<l+o||t>=c&&e<=l&&t<c+a&&e>l+o,f=t<=c&&e>=l&&t+i>c&&e<l+o||t>=c&&e<=l&&t<c+a&&e>l+o,m=e>=l&&t>=c&&e<l+o&&t<c+a||t>c&&e<=l&&e+n>l&&t<c+a,y=t<=c&&e>=l&&t+i>c&&e<l+o||t>=c&&e<=l&&t<c+a&&e+n>l;(u||d||h||f||m||y)&&(this.top=this.mouseClickPosition.top,this.left=this.mouseClickPosition.left,this.width=this.mouseClickPosition.width,this.height=this.mouseClickPosition.height)}}},async snapCheck(){if(this.snap){let t=this.width,e=this.height,n=this.left,i=this.left+t,s=this.top,r=this.top+e;const o=new Array(3).fill({display:!1,position:"",origin:"",lineLength:""}),a={vLine:[],hLine:[]};for(const y in a)a[y]=JSON.parse(JSON.stringify(o));const l={value:{x:[[],[],[]],y:[[],[],[]]},display:[],position:[]},c=this.$el.parentNode.childNodes,{groupWidth:u,groupHeight:d,groupLeft:h,groupTop:f,bln:m}=await this.getActiveAll(c);m||(t=u,e=d,n=h,i=h+u,s=f,r=f+d);for(const y of c)if(y.className!==void 0&&!y.className.split(" ").includes(this.classNameActive)&&y.getAttribute("data-is-snap")!==null&&y.getAttribute("data-is-snap")!=="false"){const[w,b,v]=this.formatTransformVal(y.style.transform);if((v-this.rotate)%90===0){const E=y.offsetWidth,_=y.offsetHeight,x=w+E,q=b+_,D=Math.abs(s+e/2-(b+_/2))<=this.snapTolerance,T=Math.abs(n+t/2-(w+E/2))<=this.snapTolerance,M=Math.abs(b-r)<=this.snapTolerance,z=Math.abs(q-r)<=this.snapTolerance,Z=Math.abs(b-s)<=this.snapTolerance,j=Math.abs(q-s)<=this.snapTolerance,oe=Math.abs(w-i)<=this.snapTolerance,we=Math.abs(x-i)<=this.snapTolerance,et=Math.abs(w-n)<=this.snapTolerance,qe=Math.abs(x-n)<=this.snapTolerance;l.display=[M,z,Z,j,D,D,oe,we,et,qe,T,T],l.position=[b,q,b,q,b+_/2,b+_/2,w,x,w,x,w+E/2,w+E/2],m&&(M&&(this.top=b-e,this.bottom=this.parentHeight-this.top-e,l.value.y[0].push(w,x,n,i)),Z&&(this.top=b,this.bottom=this.parentHeight-this.top-e,l.value.y[0].push(w,x,n,i)),z&&(this.top=q-e,this.bottom=this.parentHeight-this.top-e,l.value.y[1].push(w,x,n,i)),j&&(this.top=q,this.bottom=this.parentHeight-this.top-e,l.value.y[1].push(w,x,n,i)),oe&&(this.left=w-t,this.right=this.parentWidth-this.left-t,l.value.x[0].push(b,q,s,r)),et&&(this.left=w,this.right=this.parentWidth-this.left-t,l.value.x[0].push(b,q,s,r)),we&&(this.left=x-t,this.right=this.parentWidth-this.left-t,l.value.x[1].push(b,q,s,r)),qe&&(this.left=x,this.right=this.parentWidth-this.left-t,l.value.x[1].push(b,q,s,r)),D&&(this.top=b+_/2-e/2,this.bottom=this.parentHeight-this.top-e,l.value.y[2].push(w,x,n,i)),T&&(this.left=w+E/2-t/2,this.right=this.parentWidth-this.left-t,l.value.x[2].push(b,q,s,r)),this.snapBorder&&(Math.abs(this.left-0)<=this.snapTolerance&&(this.left=0,this.right=this.parentWidth-this.left-t),Math.abs(this.right-0)<=this.snapTolerance&&(this.right=0,this.left=this.parentWidth-this.width-this.right),Math.abs(this.top-0)<=this.snapTolerance&&(this.top=0,this.bottom=this.parentHeight-this.top-e),Math.abs(this.bottom-0)<=this.snapTolerance&&(this.bottom=0,this.top=this.parentHeight-this.bottom-e)));let me=this.bounds;this.left=yt(this.left,me.minLeft,me.maxLeft),this.top=yt(this.top,me.minTop,me.maxTop),this.right=yt(this.right,me.minRight,me.maxRight),this.bottom=yt(this.bottom,me.minBottom,me.maxBottom);const pe=[0,1,0,1,2,2,0,1,0,1,2,2];for(let Ne=0;Ne<=pe.length;Ne++){const $t=Ne<6?"y":"x",tt=Ne<6?"hLine":"vLine";if(l.display[Ne]){const{origin:je,length:Zt}=this.calcLineValues(l.value[$t][pe[Ne]]);a[tt][pe[Ne]].display=l.display[Ne],a[tt][pe[Ne]].position=l.position[Ne]+"px",a[tt][pe[Ne]].origin=je,a[tt][pe[Ne]].lineLength=Zt}}}}vt(this,"refLineParams",a)}},calcLineValues(t){const e=Math.max(...t)-Math.min(...t)+"px",n=Math.min(...t)+"px";return{length:e,origin:n}},async getActiveAll(t){const e=[],n=[],i=[];let s=0,r=0,o=0,a=0;for(const u of t)u.className!==void 0&&u.className.split(" ").includes(this.classNameActive)&&e.push(u);const l=e.length;if(l>1){for(const u of e){const d=u.offsetLeft,h=d+u.offsetWidth,f=u.offsetTop,m=f+u.offsetHeight;n.push(d,h),i.push(f,m)}s=Math.max(...n)-Math.min(...n),r=Math.max(...i)-Math.min(...i),o=Math.min(...n),a=Math.min(...i)}return{groupWidth:s,groupHeight:r,groupLeft:o,groupTop:a,bln:l===1}},formatTransformVal(t){let[e,n,i=0]=t.match(/[\d|.]+/g);return n===void 0&&(n=0),[Number(e),Number(n),i]}},emits:["update:active","rotating","dragging","resizing","refLineParams","resizestop","dragstop","rotatestop","activated","deactivated"]};const UD=["onMousedown","onTouchstart"];function BD(t,e,n,i,s,r){return L(),W("div",{style:fn(r.style),class:Le([{[n.classNameActive]:t.enabled,[n.classNameDragging]:t.dragging,[n.classNameResizing]:t.resizing,[n.classNameDraggable]:n.draggable,[n.classNameResizable]:n.resizable,[n.classNameRotating]:t.rotating,[n.classNameRotatable]:n.rotatable},n.className]),onMousedown:e[0]||(e[0]=(...o)=>r.elementMouseDown&&r.elementMouseDown(...o)),onTouchstart:e[1]||(e[1]=(...o)=>r.elementTouchDown&&r.elementTouchDown(...o))},[(L(!0),W(He,null,Bs(r.actualHandles,(o,a)=>(L(),W("div",{key:a,class:Le([n.classNameHandle,n.classNameHandle+"-"+o]),style:fn(r.handleStyle(o,a)),onMousedown:Kt(l=>r.handleDown(o,l),["stop","prevent"]),onTouchstart:Kt(l=>r.handleTouchDown(o,l),["stop","prevent"])},[Ei(t.$slots,o)],46,UD))),128)),Ei(t.$slots,"default")],38)}yr.render=BD;yr.__scopeId="data-v-3c286975";yr.__file="src/components/vue-drag-resize-rotate/index.vue";function Th(t){Th.installed||(Th.installed=!0,t.component("VueDragResizeRotate",yr))}yr.install=Th;const HD={apiKey:"AIzaSyADXkE6U5j_hlSRxK3nfqyylmPXgUeGWsQ",authDomain:"cris-ordem-paranormal.firebaseapp.com",projectId:"cris-ordem-paranormal",storageBucket:"cris-ordem-paranormal.appspot.com",messagingSenderId:"713229784986",appId:"1:713229784986:web:8096a40ec5021bbbf18c23",measurementId:"G-XCBC726H4S"};py(HD);const Gn=Hv(XO);Gn.use(OD,{property:{id:"G-XCBC726H4S"}});Gn.use(lf);Gn.use(LL);Gn.use(Ab);Gn.use(dD);Gn.use(ND);Gn.use(yr);Gn.component("PEditor",xb);

/* cris-selfhost:bridge */
;(function () {
  try {
    var fs = window.CRIS && window.CRIS.fs;
    if (!fs) { console.warn('[cris-selfhost] fs-client.js não carregado'); return; }
    Wn = fs.getFirestore;
    Dq = fs.collection;
    Tt = fs.doc;
    rR = fs.where;
    iR = fs.query;
    cb = fs.getDoc;
    cR = fs.getDocs;
    yo = fs.setDoc;
    rf = fs.updateDoc;
    lM = fs.addDoc;
    aM = fs.deleteDoc;
    of = fs.onSnapshot;
    cM = fs.serverTimestamp;
    hb = fs.arrayUnion;
    uM = fs.arrayRemove;
    hl = fs.increment;
    oM = fs.documentId;
    ro = function () { return window.CRIS.signInWithPopup(); };
    var __crisSignOut = My;
    My = function (auth) {
      return fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(function () {}).then(function () { return __crisSignOut(auth); });
    };
    window.__crisBridge = true;
  } catch (e) { console.error('[cris-selfhost] bridge error:', e); }
})();
/* cris-selfhost:bridge-end */
Gn.mount("#app");export{rR as $,Tt as A,Rf as B,WD as C,Bv as D,ht as E,He as F,Ut as G,aM as H,wc as I,fn as J,Pt as K,Wn as L,iR as M,rf as N,uM as O,Ol as P,ur as Q,Nt as R,My as S,Ti as T,hM as U,db as V,hb as W,Jt as X,of as Y,cr as Z,mt as _,C as a,Ha as a0,Le as a1,Eo as a2,RO as a3,$a as a4,_v as a5,hl as a6,Ei as a7,Jf as a8,Hs as a9,Gs as aa,os as ab,_i as ac,st as ad,Zh as ae,uy as af,my as ag,Co as ah,i1 as ai,zn as aj,zD as ak,ty as al,k as am,yo as an,jD as ao,on as ap,oM as aq,Ai as b,W as c,Ye as d,ln as e,Dq as f,jn as g,cR as h,ve as i,Pn as j,Kt as k,ye as l,De as m,Bs as n,L as o,Si as p,Pe as q,ie as r,ro as s,pi as t,Gh as u,ze as v,_t as w,cM as x,lM as y,cb as z};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/LoginPage-rvEzQxn1.js?v=474567b4","assets/LoginPage-eaGdDaNQ.css","assets/CharacterList-b2CIV06P.js?v=474567b4","assets/SearchInput-mmmjKAgw.js?v=474567b4","assets/SearchInput-jPRLRlnv.css","assets/LoadingView-z-kxpZVM.js?v=474567b4","assets/LoadingView-qh-7N428.css","assets/ToastNotification-wiR-fpdi.js?v=474567b4","assets/ToastNotification-6ONUaJjV.css","assets/CharacterCard-VtC3i64y.js?v=474567b4","assets/share-icon-J6b_MEIl.js?v=474567b4","assets/trash-icon-Dl18GMfa.js?v=474567b4","assets/exit-icon-7lL51GVi.js?v=474567b4","assets/CharacterCard-ocRKK6cr.css","assets/firebase-wXQRHnff.js?v=474567b4","assets/lodash-gzw5KmHd.js?v=474567b4","assets/_commonjsHelpers-4gQjN7DL.js?v=474567b4","assets/CharacterList-vQbJMpxE.css","assets/CampaignsList-T8eJlZiI.js?v=474567b4","assets/CampaignsList-Rgega6nH.css","assets/HomebrewList-FrU_Xj3M.js?v=474567b4","assets/TabNav-tt2W9s2B.js?v=474567b4","assets/TabNav-SEMpRPlS.css","assets/HomebrewItems-AfpvYTR0.js?v=474567b4","assets/PowerCard-fDs7I7YT.js?v=474567b4","assets/show-more-icon-VvUXKiHG.js?v=474567b4","assets/add-icon-fJ4uQHUZ.js?v=474567b4","assets/PowerCard-AtvhC0iw.css","assets/default-s9aktn1T.js?v=474567b4","assets/forms-elmqtkmr.js?v=474567b4","assets/SwitchButtonBool-nYVN3UnI.js?v=474567b4","assets/SwitchButtonBool-VT84EvRG.css","assets/PictureModal-AdZnsQr9.js?v=474567b4","assets/index.esm2017-_LoUc3-5.js?v=474567b4","assets/index-3xVl3Iu4.css","assets/browser-image-compression-9kymdGFS.js?v=474567b4","assets/v4-cyCr5FZV.js?v=474567b4","assets/PictureModal-yAp0FYnC.css","assets/RitualCard-lWNyzwHE.js?v=474567b4","assets/d20-icon-vaz1En3o.js?v=474567b4","assets/RitualCard-iFNGvJoI.css","assets/DropdownSimple-JA2EmWPJ.js?v=474567b4","assets/DropdownSimple-ElMOUPOp.css","assets/CursedItemCard-A-pk2QUp.js?v=474567b4","assets/CardSource-zTx43BCc.js?v=474567b4","assets/CardSource-AYATzklZ.css","assets/CursedItemCard-9o2J_eqG.css","assets/HomebrewItems-ZfmZOS3d.css","assets/CreatureCard-2aPGWAkO.js?v=474567b4","assets/creatureData-R8saWVyd.js?v=474567b4","assets/CreatureCard-pnIVtSlp.css","assets/CreatureForm-CT_-BBSM.js?v=474567b4","assets/blank-profile-picture-wMh28flS.js?v=474567b4","assets/CreatureForm-c_ldYfwU.css","assets/HomebrewList-eMZ2PHJC.css","assets/HomebrewPowerView-RbWN92Z0.js?v=474567b4","assets/PlayerCard--k1uSkg8.js?v=474567b4","assets/PlayerCard-mAVqW8Kc.css","assets/HomebrewPowerView-oH1rxoLq.css","assets/HomebrewRitualView-BMjudlVK.js?v=474567b4","assets/HomebrewRitualView-A5dhjcNK.css","assets/HomebrewItemView-pT597fby.js?v=474567b4","assets/HomebrewItemView-xVelEn5u.css","assets/HomebrewCreatureView-RuH35FPv.js?v=474567b4","assets/HomebrewCreatureView-_m7VsP0t.css","assets/UserProfile-XMPSYckg.js?v=474567b4","assets/UserProfile-JwlY0uEO.css","assets/CampaignCreate-tTTtH0Ur.js?v=474567b4","assets/CampaignCreate-ZGKciBb7.css","assets/CampaignEdit-tHCZrlzu.js?v=474567b4","assets/CampaignEdit-9GLyxi99.css","assets/CampaignPage-HDEnHJzr.js?v=474567b4","assets/CombatCard-cMaeoyzW.js?v=474567b4","assets/CombatCard-2RYFPG_X.css","assets/vtt-modal-close-icon-A-6lhVcU.js?v=474567b4","assets/CampaignPage-YsVaLxN3.css","assets/CampaignJoin-QZiIWfla.js?v=474567b4","assets/CampaignJoin-Y3mQwTGd.css","assets/CampaignAddAgent-GaPBZLZi.js?v=474567b4","assets/CampaignAddAgent-ak7wNOog.css","assets/CreateCombat-D8h-c4pd.js?v=474567b4","assets/creatures-yvRsC-R-.js?v=474567b4","assets/cultoDaCriacaoContent-lXBbI8k2.js?v=474567b4","assets/marcasFragmentadas-KAZRxM-G.js?v=474567b4","assets/SourcesNavigation-Kabz9uyQ.js?v=474567b4","assets/SourcesNavigation-08Ept6Mg.css","assets/parceitosData-y-LBTtuP.js?v=474567b4","assets/CreateCombat-XaOS64Ep.css","assets/EditCombat-hfeBTilJ.js?v=474567b4","assets/EditCombat-rvdM2LNM.css","assets/CampaignPageDenied-hlNusaRO.js?v=474567b4","assets/CampaignPageDenied-gbq2rXKF.css","assets/MasterScreen-melBecpo.js?v=474567b4","assets/ToastAttack-EJus8BXe.js?v=474567b4","assets/edit-icon-u1vf_q3w.js?v=474567b4","assets/characterAutomations-3K9JWEvl.js?v=474567b4","assets/dice-roll-GHkdSrke.js?v=474567b4","assets/attributes-I0efBVjK.js?v=474567b4","assets/ToastAttack-y8_Jg1kk.css","assets/ActionModal-5POtaNs3.js?v=474567b4","assets/ActionModal-QdTpAnn5.css","assets/MasterScreen-J-mRkeFe.css","assets/CharacterCreation-e142btQN.js?v=474567b4","assets/ClassCard-vB9SFlsm.js?v=474567b4","assets/ClassCard-Ns6rpgJn.css","assets/characterCreationUtils-oS1RCUcs.js?v=474567b4","assets/CharacterCreation-ArZnJCil.css","assets/CharacterSheet-kkbWcUaA.js?v=474567b4","assets/CharacterSheet-OO2TzGO5.css","assets/ContactView-XXdV8uUV.js?v=474567b4","assets/ContactView-8FCoscjA.css","assets/CharacterStream-KrwL7FVS.js?v=474567b4","assets/CharacterStream-9tlGFTRM.css","assets/DespertadosStream-GRxTJdZI.js?v=474567b4","assets/DespertadosStream-K9tcQO7o.css","assets/GhizzoStream-9qNlpWGH.js?v=474567b4","assets/GhizzoStream-hkiw4lYC.css","assets/AguaRicaStream-th7KXqQk.js?v=474567b4","assets/AguaRicaStream-mgLHcY_G.css","assets/CharacterPv-jSb3OR5V.js?v=474567b4","assets/CharacterPv-T9RjlDJ-.css","assets/CharacterSan-PtZxJ_Tz.js?v=474567b4","assets/CharacterSan-5FC5fBOx.css","assets/CharacterPe-hP82AqHv.js?v=474567b4","assets/CharacterPe-Akcgawku.css","assets/about-view-WwEncost.js?v=474567b4","assets/about-view-cV6NrGbs.css","assets/privacy-policy-w2_mnLDj.js?v=474567b4","assets/privacy-policy-K8p3o3Le.css","assets/CreaturesList-9hR9e9Ja.js?v=474567b4","assets/CreaturesList--6bHPjGM.css","assets/CreatureSheet-oFY5xruf.js?v=474567b4","assets/CreatureSheet-n4j9BMhI.css","assets/VirtualTablePage-uLGo9ZKF.js?v=474567b4","assets/VirtualTablePage-RCLPXgWr.css","assets/StreamDashboard-Wqa3zTMk.js?v=474567b4","assets/StreamDashboard-DjeFcF5w.css","assets/InvazoresCharacterList-j8UkjfBE.js?v=474567b4","assets/invazoresUtils-_v7hwIVH.js?v=474567b4","assets/InvazoresCharacterList-VWMbeskn.css","assets/InvazoresView-knFZgEQ2.js?v=474567b4","assets/invazores-moeda-prata-6q8hM6jy.js?v=474567b4","assets/InvazoresView-5N4F8Uma.css","assets/InvazoresLive-9RwLnteO.js?v=474567b4","assets/InvazoresLive-mqhiisa9.css","assets/BrutalSheet-KNFyzVnc.js?v=474567b4","assets/brutal-dice-QS6emWMy.js?v=474567b4","assets/brutal-dice-icon-CRt2j8C8.js?v=474567b4","assets/brutal-dice-icon-gq7szUhM.css","assets/BrutalSheet-F3N_t3GJ.css","assets/BrutalDirector-_cXExitW.js?v=474567b4","assets/brutal-mini-fuga-icon-ZC8U7hLU.js?v=474567b4","assets/BrutalDirector-Nb6GRkrH.css","assets/BrutalCamera-giu5XVwf.js?v=474567b4","assets/BrutalCamera-qT_ExUwe.css","assets/OblivioSheet-1-c7zGGr.js?v=474567b4","assets/OblivioSheet-yGjyj7YT.css","assets/blog-view-dO58Jvbr.js?v=474567b4","assets/BlogList-5O8WnnQb.js?v=474567b4","assets/BlogList-vZBULAIh.css","assets/persona-5-strikers-a-continuacao-eletrizante-de-uma-jornada-inesquecivel-Ugqp28lT.js?v=474567b4","assets/the-witcher-3-wild-hunt-um-rpg-de-acao-com-uma-narrativa-rica-e-um-vasto-mundo-aberto-f6-6NEyd.js?v=474567b4","assets/mass-effect-legendary-edition-uma-jornada-remasterizada-pelos-confins-da-galaxia-GMeOQaXh.js?v=474567b4","assets/genshin-impact-uma-jornada-alem-dos-limites-3_o6GUwR.js?v=474567b4","assets/final-fantasy-xiv-uma-odisseia-virtual-com-comunidade-forte-e-narrativa-imersiva-d4EK7kyr.js?v=474567b4","assets/elden-ring-a-jornada-epica-alem-das-expectativas-sjcqpiyC.js?v=474567b4","assets/divinity-original-sin-2-desbravando-os-mundos-magicos-do-rpg-tatico-cooperativo-VQvK4x7J.js?v=474567b4","assets/cyberpunk-2077-um-rpg-de-acao-futurista-dos-criadores-de-the-witcher-3-S3cMmpwq.js?v=474567b4","assets/assassins-creed-valhalla-a-fusao-magnifica-entre-acao-e-rpg-w-IKaZa8.js?v=474567b4","assets/o-que-e-rpg-de-mesa-hZJ0rwQy.js?v=474567b4","assets/o-rpg-ordem-paranormal-QoSITAsC.js?v=474567b4","assets/o-rpg-tormenta20-C0EYSwCy.js?v=474567b4","assets/3d_t-a-porta-de-entrada-pro-rpg-brasileiro-qmmwfEqR.js?v=474567b4","assets/vampiro-a-mascara-perdura-ao-longo-das-decadas-bEHYgpGO.js?v=474567b4","assets/a-popularizacao-de-dungeons-_-dragons-POWXuNx3.js?v=474567b4","assets/criando-personagens-memoraveis-em-rpg-de-mesa--e85vUAZ.js?v=474567b4","assets/diferentes-estilos-de-mestres-em-rpg-de-mesa-9nCShuVv.js?v=474567b4","assets/historia-do-rpg-uma-viagem-pela-evolucao-do-genero-k2fVpO8V.js?v=474567b4","assets/gurps-o-rpg-generico-A_3ngsGJ.js?v=474567b4","assets/pathfinder-o-maior-rival-de-dungeons-_-dragons-vfJzLzI8.js?v=474567b4","assets/um-guia-completo-sobre-pathfinder-e81Makff.js?v=474567b4","assets/os-sistemas-mais-faceis-e-mais-dificeis-de-rpg-de-mesa-qpAwmz_W.js?v=474567b4","assets/fate-core-system-e-o-sistema-mais-facil-do-mundo-I12s3prB.js?v=474567b4","assets/dicas-para-mestres-de-rpg-xj8ucDks.js?v=474567b4","assets/criando-um-mundo-de-rpg-personalizado-Zum4lgwL.js?v=474567b4","assets/a-psicologia-do-rpg-influencias-na-tomada-de-decisoes-criatividade-e-pensamento-estrategico-JGjFpAQb.js?v=474567b4","assets/os-beneficios-do-rpg-para-a-vida-real-k2-LttI3.js?v=474567b4","assets/a-influencia-de-d_d-na-cultura-pop-az265yXq.js?v=474567b4","assets/a-evolucao-das-mecanicas-de-rpg-KKcqFAA-.js?v=474567b4","assets/racas-e-classes-explorando-as-escolhas-de-personagem-SRqi-oqG.js?v=474567b4","assets/o-papel-do-mestre-na-narrativa-de-rpg-Ck6bpQYK.js?v=474567b4","assets/mundos-de-campanhas-de-rpg-famosos-forgotten-realms-greyhawk-eberron-IfAFHHpg.js?v=474567b4","assets/o-impacto-da-arte-na-estetica-dos-rpgs-ygZ8ej-4.js?v=474567b4","assets/a-psicologia-por-tras-das-escolhas-de-personagens-de-rpg-Bh6nkb5O.js?v=474567b4","assets/mitos-e-lendas-folcloricas-no-mundo-dos-rpgs-RQWnSvUW.js?v=474567b4","assets/o-uso-de-suplementos-e-modulos-de-aventuras-no-rpg-de-mesa-Fd3UnwBg.js?v=474567b4","assets/rpgs-alem-do-medieval-fantastico-explorando-rpgs-que-fogem-do-cenario-medieval-R7lHM_zv.js?v=474567b4","assets/como-criar-encontros-e-desafios-equilibrados-rpg-de-mesa-BugFqjyK.js?v=474567b4","assets/descobrindo-o-mundo-do-rpg-savage-worlds-DtDe7exq.js?v=474567b4","assets/explorando-os-subgeneros-do-rpg-6sm4et16.js?v=474567b4","assets/baldurs-gate-3-o-sucesso-que-esta-encantando-os-jogadores-0jAOXs9Q.js?v=474567b4","assets/descobrindo-as-qualidades-e-diferencas-do-rpg-apocalypse-world-ppWDHcVf.js?v=474567b4","assets/descobrindo-o-universo-do-rpg-world-of-darkness-cllYORYZ.js?v=474567b4","assets/e-dificil-comecar-a-jogar-rpg-de-mesa-pW6hx3pd.js?v=474567b4","assets/a-importancia-da-cooperacao-em-jogos-de-rpg--DAERxjM.js?v=474567b4","assets/criando-e-mantendo-uma-campanha-de-rpg-de-longo-prazo-xhEWQZGB.js?v=474567b4","assets/o-rpg-como-pilar-da-cultura-geek-e-nerd-9MYk-cYN.js?v=474567b4","assets/criando-personagens-complexos-e-multidimensionais-no-rpg-Nj3xFeAf.js?v=474567b4","assets/a-psicologia-da-imersao-em-jogos-de-rpg-de-mesa-liaIMGGF.js?v=474567b4","assets/construindo-mundos-de-campanha-de-rpg-atrativos-ZVCs6lj5.js?v=474567b4","assets/o-papel-da-musica-e-da-trilha-sonora-em-jogos-de-rpg-qOWhNTKD.js?v=474567b4","assets/as-origens-e-a-evolucao-dos-dados-de-rpg-aLtCeyg-.js?v=474567b4","assets/rpg-como-ferramenta-de-aprendizado-gyFsuzxC.js?v=474567b4","assets/inclusao-de-elementos-da-cultura-pop-em-campanhas-de-rpg-pgyby-s0.js?v=474567b4","assets/o-impacto-dos-livros-de-aventura-oficiais-em-campanhas-de-rpg-cHKtiM4R.js?v=474567b4","assets/rpgs-para-criancas-e-iniciantes-Irzsvx1a.js?v=474567b4","assets/etica-e-responsabilidade-em-jogos-de-rpg-1Wr5QlQg.js?v=474567b4","assets/o-uso-de-ferramentas-digitais-em-mesas-de-rpg-Uj2ulwp0.js?v=474567b4","assets/criando-e-jogando-em-cenarios-de-rpg-pos-apocalipticos-_SJTwysI.js?v=474567b4","assets/a-influencia-das-artes-marciais-em-personagens-de-rpg-AYNuo5K8.js?v=474567b4","assets/a-diversidade-de-estilos-de-narrativa-em-rpg-WIwcYhDV.js?v=474567b4","assets/o-uso-terapeutico-dos-jogos-de-rpg-Cz_bZ7UW.js?v=474567b4","assets/diferenca_entre_rpgs_de_mesa_e_rpgs_eletronicos-cNIySXYt.js?v=474567b4","assets/evolucao_das_mecanicas_de_rpg_de_gygax_a_gurps-vKl70MCz.js?v=474567b4","assets/influencia_da_mitologia_em_jogos_de_rpg-Yjj371B8.js?v=474567b4","assets/rgps_de_super_herois_explorando_os_poderes_e_desafios_um_guia_sobre_como_jogar_rpgs_de_super_herois-Hfjbgorq.js?v=474567b4","assets/impacto_da_tecnologia_rpgs_de_realidade_virtual_e_aumentada-ZuYt99d2.js?v=474567b4","assets/mundo_das_miniaturas_e_cenarios_personalizados-oZjnwL1l.js?v=474567b4","assets/evolucao_do_rpg_mobile_jogos_de_rpg_para_dispositivos_moveis-mtH-J1lu.js?v=474567b4","assets/historia_e_a_evolucao_dos_larp_live_action_role_playing-WCCEn4YV.js?v=474567b4","assets/jogos_de_rpg_e_empreendedorismo_criando_e_publicando_seu_proprio_rpg-Bv7q1exE.js?v=474567b4","assets/uso_de_enigmas_e_quebra_cabecas_em_campanhas_de_rpg-I05AD360.js?v=474567b4","assets/mundos_de_rpg_baseados_em_literatura_classica_cenarios_de_sherlock_holmes_ou_alice_no_pais_das_maravilhas-z_GQb-cT.js?v=474567b4","assets/psicologia_dos_viloes_em_rpg_criando_antagonistas_cativantes-XoVGNutD.js?v=474567b4","assets/papel_das_ferramentas_de_software_em_jogos_de_rpg-6bDRJozU.js?v=474567b4","assets/historia_de_sucesso_no_mundo_dos_rpgs_de_jogadores_a_autores_de_jogos-y1FsQzM5.js?v=474567b4","assets/explorando_a_cultura_do_cosplay_em_rpg-YtEppM1K.js?v=474567b4","assets/rpgs_de_construcao_de_imperios_explorando_o_aspecto_estrategico-gQRfUx1f.js?v=474567b4","assets/uso_de_simbologia_e_mitologia_em_rpgs-rr3C4QLd.js?v=474567b4","assets/economia_nos_mundos_de_rpg_moedas_e_comercio-R7RFPLl9.js?v=474567b4","assets/importancia_da_diversidade_e_representacao_nos_jogos-YABkcFpQ.js?v=474567b4","assets/futuro_dos_jogos_em_nuvem_streaming_plataformas_de_assinaturas-sQWPkizo.js?v=474567b4","assets/NotFoundView-ljXq4mW0.js?v=474567b4","assets/NotFoundView-imReMPlA.css","assets/quill-OFcVbw76.js?v=474567b4"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}

