(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const bP="modulepreload",SP=function(n){return"/app/"+n},iT={},RP=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(t.map(u=>{if(u=SP(u),u in iT)return;iT[u]=!0;const c=u.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":bP,c||(f.as="script"),f.crossOrigin="",f.href=u,o&&f.setAttribute("nonce",o),document.head.appendChild(f),c)return new Promise((p,g)=>{f.addEventListener("load",p),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};var QB=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{};function CP(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}function $B(n){if(n.__esModule)return n;var e=n.default;if(typeof e=="function"){var t=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(n).forEach(function(i){var r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r.get?r:{enumerable:!0,get:function(){return n[i]}})}),t}var zA={exports:{}},cf={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var DP=Symbol.for("react.transitional.element"),PP=Symbol.for("react.fragment");function FA(n,e,t){var i=null;if(t!==void 0&&(i=""+t),e.key!==void 0&&(i=""+e.key),"key"in e){t={};for(var r in e)r!=="key"&&(t[r]=e[r])}else t=e;return e=t.ref,{$$typeof:DP,type:n,key:i,ref:e!==void 0?e:null,props:t}}cf.Fragment=PP;cf.jsx=FA;cf.jsxs=FA;zA.exports=cf;var ue=zA.exports,qA={exports:{}},te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_=Symbol.for("react.transitional.element"),NP=Symbol.for("react.portal"),OP=Symbol.for("react.fragment"),VP=Symbol.for("react.strict_mode"),kP=Symbol.for("react.profiler"),xP=Symbol.for("react.consumer"),MP=Symbol.for("react.context"),LP=Symbol.for("react.forward_ref"),UP=Symbol.for("react.suspense"),BP=Symbol.for("react.memo"),jA=Symbol.for("react.lazy"),rT=Symbol.iterator;function zP(n){return n===null||typeof n!="object"?null:(n=rT&&n[rT]||n["@@iterator"],typeof n=="function"?n:null)}var HA={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},GA=Object.assign,KA={};function Mo(n,e,t){this.props=n,this.context=e,this.refs=KA,this.updater=t||HA}Mo.prototype.isReactComponent={};Mo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Mo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function QA(){}QA.prototype=Mo.prototype;function T_(n,e,t){this.props=n,this.context=e,this.refs=KA,this.updater=t||HA}var w_=T_.prototype=new QA;w_.constructor=T_;GA(w_,Mo.prototype);w_.isPureReactComponent=!0;var sT=Array.isArray,Me={H:null,A:null,T:null,S:null,V:null},$A=Object.prototype.hasOwnProperty;function I_(n,e,t,i,r,s){return t=s.ref,{$$typeof:E_,type:n,key:e,ref:t!==void 0?t:null,props:s}}function FP(n,e){return I_(n.type,e,void 0,void 0,void 0,n.props)}function A_(n){return typeof n=="object"&&n!==null&&n.$$typeof===E_}function qP(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var aT=/\/+/g;function Mm(n,e){return typeof n=="object"&&n!==null&&n.key!=null?qP(""+n.key):e.toString(36)}function oT(){}function jP(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(oT,oT):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function va(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"bigint":case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case E_:case NP:a=!0;break;case jA:return a=n._init,va(a(n._payload),e,t,i,r)}}if(a)return r=r(n),a=i===""?"."+Mm(n,0):i,sT(r)?(t="",a!=null&&(t=a.replace(aT,"$&/")+"/"),va(r,e,t,"",function(c){return c})):r!=null&&(A_(r)&&(r=FP(r,t+(r.key==null||n&&n.key===r.key?"":(""+r.key).replace(aT,"$&/")+"/")+a)),e.push(r)),1;a=0;var o=i===""?".":i+":";if(sT(n))for(var u=0;u<n.length;u++)i=n[u],s=o+Mm(i,u),a+=va(i,e,t,s,r);else if(u=zP(n),typeof u=="function")for(n=u.call(n),u=0;!(i=n.next()).done;)i=i.value,s=o+Mm(i,u++),a+=va(i,e,t,s,r);else if(s==="object"){if(typeof n.then=="function")return va(jP(n),e,t,i,r);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return a}function oh(n,e,t){if(n==null)return n;var i=[],r=0;return va(n,i,"","",function(s){return e.call(t,s,r++)}),i}function HP(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var lT=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function GP(){}te.Children={map:oh,forEach:function(n,e,t){oh(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return oh(n,function(){e++}),e},toArray:function(n){return oh(n,function(e){return e})||[]},only:function(n){if(!A_(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};te.Component=Mo;te.Fragment=OP;te.Profiler=kP;te.PureComponent=T_;te.StrictMode=VP;te.Suspense=UP;te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Me;te.__COMPILER_RUNTIME={__proto__:null,c:function(n){return Me.H.useMemoCache(n)}};te.cache=function(n){return function(){return n.apply(null,arguments)}};te.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var i=GA({},n.props),r=n.key,s=void 0;if(e!=null)for(a in e.ref!==void 0&&(s=void 0),e.key!==void 0&&(r=""+e.key),e)!$A.call(e,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&e.ref===void 0||(i[a]=e[a]);var a=arguments.length-2;if(a===1)i.children=t;else if(1<a){for(var o=Array(a),u=0;u<a;u++)o[u]=arguments[u+2];i.children=o}return I_(n.type,r,void 0,void 0,s,i)};te.createContext=function(n){return n={$$typeof:MP,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:xP,_context:n},n};te.createElement=function(n,e,t){var i,r={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)$A.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var o=Array(a),u=0;u<a;u++)o[u]=arguments[u+2];r.children=o}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return I_(n,s,void 0,void 0,null,r)};te.createRef=function(){return{current:null}};te.forwardRef=function(n){return{$$typeof:LP,render:n}};te.isValidElement=A_;te.lazy=function(n){return{$$typeof:jA,_payload:{_status:-1,_result:n},_init:HP}};te.memo=function(n,e){return{$$typeof:BP,type:n,compare:e===void 0?null:e}};te.startTransition=function(n){var e=Me.T,t={};Me.T=t;try{var i=n(),r=Me.S;r!==null&&r(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(GP,lT)}catch(s){lT(s)}finally{Me.T=e}};te.unstable_useCacheRefresh=function(){return Me.H.useCacheRefresh()};te.use=function(n){return Me.H.use(n)};te.useActionState=function(n,e,t){return Me.H.useActionState(n,e,t)};te.useCallback=function(n,e){return Me.H.useCallback(n,e)};te.useContext=function(n){return Me.H.useContext(n)};te.useDebugValue=function(){};te.useDeferredValue=function(n,e){return Me.H.useDeferredValue(n,e)};te.useEffect=function(n,e,t){var i=Me.H;if(typeof t=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(n,e)};te.useId=function(){return Me.H.useId()};te.useImperativeHandle=function(n,e,t){return Me.H.useImperativeHandle(n,e,t)};te.useInsertionEffect=function(n,e){return Me.H.useInsertionEffect(n,e)};te.useLayoutEffect=function(n,e){return Me.H.useLayoutEffect(n,e)};te.useMemo=function(n,e){return Me.H.useMemo(n,e)};te.useOptimistic=function(n,e){return Me.H.useOptimistic(n,e)};te.useReducer=function(n,e,t){return Me.H.useReducer(n,e,t)};te.useRef=function(n){return Me.H.useRef(n)};te.useState=function(n){return Me.H.useState(n)};te.useSyncExternalStore=function(n,e,t){return Me.H.useSyncExternalStore(n,e,t)};te.useTransition=function(){return Me.H.useTransition()};te.version="19.1.4";qA.exports=te;var Ni=qA.exports;const YB=CP(Ni);var YA={exports:{}},hf={},WA={exports:{}},XA={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(K,Z){var J=K.length;K.push(Z);e:for(;0<J;){var Re=J-1>>>1,Qe=K[Re];if(0<r(Qe,Z))K[Re]=Z,K[J]=Qe,J=Re;else break e}}function t(K){return K.length===0?null:K[0]}function i(K){if(K.length===0)return null;var Z=K[0],J=K.pop();if(J!==Z){K[0]=J;e:for(var Re=0,Qe=K.length,sa=Qe>>>1;Re<sa;){var en=2*(Re+1)-1,Ze=K[en],mi=en+1,jn=K[mi];if(0>r(Ze,J))mi<Qe&&0>r(jn,Ze)?(K[Re]=jn,K[mi]=J,Re=mi):(K[Re]=Ze,K[en]=J,Re=en);else if(mi<Qe&&0>r(jn,J))K[Re]=jn,K[mi]=J,Re=mi;else break e}}return Z}function r(K,Z){var J=K.sortIndex-Z.sortIndex;return J!==0?J:K.id-Z.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var u=[],c=[],d=1,f=null,p=3,g=!1,R=!1,O=!1,k=!1,w=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function N(K){for(var Z=t(c);Z!==null;){if(Z.callback===null)i(c);else if(Z.startTime<=K)i(c),Z.sortIndex=Z.expirationTime,e(u,Z);else break;Z=t(c)}}function B(K){if(O=!1,N(K),!R)if(t(u)!==null)R=!0,F||(F=!0,D());else{var Z=t(c);Z!==null&&fi(B,Z.startTime-K)}}var F=!1,E=-1,y=5,T=-1;function A(){return k?!0:!(n.unstable_now()-T<y)}function S(){if(k=!1,F){var K=n.unstable_now();T=K;var Z=!0;try{e:{R=!1,O&&(O=!1,v(E),E=-1),g=!0;var J=p;try{t:{for(N(K),f=t(u);f!==null&&!(f.expirationTime>K&&A());){var Re=f.callback;if(typeof Re=="function"){f.callback=null,p=f.priorityLevel;var Qe=Re(f.expirationTime<=K);if(K=n.unstable_now(),typeof Qe=="function"){f.callback=Qe,N(K),Z=!0;break t}f===t(u)&&i(u),N(K)}else i(u);f=t(u)}if(f!==null)Z=!0;else{var sa=t(c);sa!==null&&fi(B,sa.startTime-K),Z=!1}}break e}finally{f=null,p=J,g=!1}Z=void 0}}finally{Z?D():F=!1}}}var D;if(typeof I=="function")D=function(){I(S)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,Nn=b.port2;b.port1.onmessage=S,D=function(){Nn.postMessage(null)}}else D=function(){w(S,0)};function fi(K,Z){E=w(function(){K(n.unstable_now())},Z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(K){K.callback=null},n.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<K?Math.floor(1e3/K):5},n.unstable_getCurrentPriorityLevel=function(){return p},n.unstable_next=function(K){switch(p){case 1:case 2:case 3:var Z=3;break;default:Z=p}var J=p;p=Z;try{return K()}finally{p=J}},n.unstable_requestPaint=function(){k=!0},n.unstable_runWithPriority=function(K,Z){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var J=p;p=K;try{return Z()}finally{p=J}},n.unstable_scheduleCallback=function(K,Z,J){var Re=n.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?Re+J:Re):J=Re,K){case 1:var Qe=-1;break;case 2:Qe=250;break;case 5:Qe=1073741823;break;case 4:Qe=1e4;break;default:Qe=5e3}return Qe=J+Qe,K={id:d++,callback:Z,priorityLevel:K,startTime:J,expirationTime:Qe,sortIndex:-1},J>Re?(K.sortIndex=J,e(c,K),t(u)===null&&K===t(c)&&(O?(v(E),E=-1):O=!0,fi(B,J-Re))):(K.sortIndex=Qe,e(u,K),R||g||(R=!0,F||(F=!0,D()))),K},n.unstable_shouldYield=A,n.unstable_wrapCallback=function(K){var Z=p;return function(){var J=p;p=Z;try{return K.apply(this,arguments)}finally{p=J}}}})(XA);WA.exports=XA;var KP=WA.exports,JA={exports:{}},Ht={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var QP=Ni;function ZA(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wi(){}var zt={d:{f:Wi,r:function(){throw Error(ZA(522))},D:Wi,C:Wi,L:Wi,m:Wi,X:Wi,S:Wi,M:Wi},p:0,findDOMNode:null},$P=Symbol.for("react.portal");function YP(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$P,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}var Hl=QP.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function df(n,e){if(n==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zt;Ht.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(ZA(299));return YP(n,e,null,t)};Ht.flushSync=function(n){var e=Hl.T,t=zt.p;try{if(Hl.T=null,zt.p=2,n)return n()}finally{Hl.T=e,zt.p=t,zt.d.f()}};Ht.preconnect=function(n,e){typeof n=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,zt.d.C(n,e))};Ht.prefetchDNS=function(n){typeof n=="string"&&zt.d.D(n)};Ht.preinit=function(n,e){if(typeof n=="string"&&e&&typeof e.as=="string"){var t=e.as,i=df(t,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?zt.d.S(n,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:s}):t==="script"&&zt.d.X(n,{crossOrigin:i,integrity:r,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ht.preinitModule=function(n,e){if(typeof n=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=df(e.as,e.crossOrigin);zt.d.M(n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&zt.d.M(n)};Ht.preload=function(n,e){if(typeof n=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,i=df(t,e.crossOrigin);zt.d.L(n,t,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ht.preloadModule=function(n,e){if(typeof n=="string")if(e){var t=df(e.as,e.crossOrigin);zt.d.m(n,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else zt.d.m(n)};Ht.requestFormReset=function(n){zt.d.r(n)};Ht.unstable_batchedUpdates=function(n,e){return n(e)};Ht.useFormState=function(n,e,t){return Hl.H.useFormState(n,e,t)};Ht.useFormStatus=function(){return Hl.H.useHostTransitionStatus()};Ht.version="19.1.4";function eb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eb)}catch(n){console.error(n)}}eb(),JA.exports=Ht;var WP=JA.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lt=KP,tb=Ni,XP=WP;function L(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function nb(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function rc(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function ib(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function uT(n){if(rc(n)!==n)throw Error(L(188))}function JP(n){var e=n.alternate;if(!e){if(e=rc(n),e===null)throw Error(L(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return uT(r),n;if(s===i)return uT(r),e;s=s.sibling}throw Error(L(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(L(189))}}if(t.alternate!==i)throw Error(L(190))}if(t.tag!==3)throw Error(L(188));return t.stateNode.current===t?n:e}function rb(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=rb(n),e!==null)return e;n=n.sibling}return null}var Pe=Object.assign,ZP=Symbol.for("react.element"),lh=Symbol.for("react.transitional.element"),Ol=Symbol.for("react.portal"),Ca=Symbol.for("react.fragment"),sb=Symbol.for("react.strict_mode"),Mp=Symbol.for("react.profiler"),eN=Symbol.for("react.provider"),ab=Symbol.for("react.consumer"),Ti=Symbol.for("react.context"),b_=Symbol.for("react.forward_ref"),Lp=Symbol.for("react.suspense"),Up=Symbol.for("react.suspense_list"),S_=Symbol.for("react.memo"),rr=Symbol.for("react.lazy"),Bp=Symbol.for("react.activity"),tN=Symbol.for("react.memo_cache_sentinel"),cT=Symbol.iterator;function pl(n){return n===null||typeof n!="object"?null:(n=cT&&n[cT]||n["@@iterator"],typeof n=="function"?n:null)}var nN=Symbol.for("react.client.reference");function zp(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===nN?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ca:return"Fragment";case Mp:return"Profiler";case sb:return"StrictMode";case Lp:return"Suspense";case Up:return"SuspenseList";case Bp:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case Ol:return"Portal";case Ti:return(n.displayName||"Context")+".Provider";case ab:return(n._context.displayName||"Context")+".Consumer";case b_:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case S_:return e=n.displayName||null,e!==null?e:zp(n.type)||"Memo";case rr:e=n._payload,n=n._init;try{return zp(n(e))}catch{}}return null}var Vl=Array.isArray,X=tb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=XP.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Is={pending:!1,data:null,method:null,action:null},Fp=[],Da=-1;function hi(n){return{current:n}}function pt(n){0>Da||(n.current=Fp[Da],Fp[Da]=null,Da--)}function Le(n,e){Da++,Fp[Da]=n.current,n.current=e}var ni=hi(null),Eu=hi(null),vr=hi(null),ad=hi(null);function od(n,e){switch(Le(vr,e),Le(Eu,n),Le(ni,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?pw(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=pw(e),n=IS(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}pt(ni),Le(ni,n)}function to(){pt(ni),pt(Eu),pt(vr)}function qp(n){n.memoizedState!==null&&Le(ad,n);var e=ni.current,t=IS(e,n.type);e!==t&&(Le(Eu,n),Le(ni,t))}function ld(n){Eu.current===n&&(pt(ni),pt(Eu)),ad.current===n&&(pt(ad),Pu._currentValue=Is)}var jp=Object.prototype.hasOwnProperty,R_=lt.unstable_scheduleCallback,Lm=lt.unstable_cancelCallback,iN=lt.unstable_shouldYield,rN=lt.unstable_requestPaint,ii=lt.unstable_now,sN=lt.unstable_getCurrentPriorityLevel,ob=lt.unstable_ImmediatePriority,lb=lt.unstable_UserBlockingPriority,ud=lt.unstable_NormalPriority,aN=lt.unstable_LowPriority,ub=lt.unstable_IdlePriority,oN=lt.log,lN=lt.unstable_setDisableYieldValue,sc=null,cn=null;function dr(n){if(typeof oN=="function"&&lN(n),cn&&typeof cn.setStrictMode=="function")try{cn.setStrictMode(sc,n)}catch{}}var hn=Math.clz32?Math.clz32:hN,uN=Math.log,cN=Math.LN2;function hN(n){return n>>>=0,n===0?32:31-(uN(n)/cN|0)|0}var uh=256,ch=4194304;function ls(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function ff(n,e,t){var i=n.pendingLanes;if(i===0)return 0;var r=0,s=n.suspendedLanes,a=n.pingedLanes;n=n.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?r=ls(i):(a&=o,a!==0?r=ls(a):t||(t=o&~n,t!==0&&(r=ls(t))))):(o=i&~s,o!==0?r=ls(o):a!==0?r=ls(a):t||(t=i&~n,t!==0&&(r=ls(t)))),r===0?0:e!==0&&e!==r&&!(e&s)&&(s=r&-r,t=e&-e,s>=t||s===32&&(t&4194048)!==0)?e:r}function ac(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function dN(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cb(){var n=uh;return uh<<=1,!(uh&4194048)&&(uh=256),n}function hb(){var n=ch;return ch<<=1,!(ch&62914560)&&(ch=4194304),n}function Um(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function oc(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function fN(n,e,t,i,r,s){var a=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var o=n.entanglements,u=n.expirationTimes,c=n.hiddenUpdates;for(t=a&~t;0<t;){var d=31-hn(t),f=1<<d;o[d]=0,u[d]=-1;var p=c[d];if(p!==null)for(c[d]=null,d=0;d<p.length;d++){var g=p[d];g!==null&&(g.lane&=-536870913)}t&=~f}i!==0&&db(n,i,0),s!==0&&r===0&&n.tag!==0&&(n.suspendedLanes|=s&~(a&~e))}function db(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var i=31-hn(e);n.entangledLanes|=e,n.entanglements[i]=n.entanglements[i]|1073741824|t&4194090}function fb(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-hn(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}function C_(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function D_(n){return n&=-n,2<n?8<n?n&134217727?32:268435456:8:2}function mb(){var n=me.p;return n!==0?n:(n=window.event,n===void 0?32:VS(n.type))}function mN(n,e){var t=me.p;try{return me.p=n,e()}finally{me.p=t}}var Qr=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Qr,Jt="__reactProps$"+Qr,Lo="__reactContainer$"+Qr,Hp="__reactEvents$"+Qr,pN="__reactListeners$"+Qr,gN="__reactHandles$"+Qr,hT="__reactResources$"+Qr,lc="__reactMarker$"+Qr;function P_(n){delete n[Nt],delete n[Jt],delete n[Hp],delete n[pN],delete n[gN]}function Pa(n){var e=n[Nt];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Lo]||t[Nt]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=yw(n);n!==null;){if(t=n[Nt])return t;n=yw(n)}return e}n=t,t=n.parentNode}return null}function Uo(n){if(n=n[Nt]||n[Lo]){var e=n.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return n}return null}function kl(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(L(33))}function Fa(n){var e=n[hT];return e||(e=n[hT]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ft(n){n[lc]=!0}var pb=new Set,gb={};function Ys(n,e){no(n,e),no(n+"Capture",e)}function no(n,e){for(gb[n]=e,n=0;n<e.length;n++)pb.add(e[n])}var _N=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),dT={},fT={};function yN(n){return jp.call(fT,n)?!0:jp.call(dT,n)?!1:_N.test(n)?fT[n]=!0:(dT[n]=!0,!1)}function Ph(n,e,t){if(yN(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function hh(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function _i(n,e,t,i){if(i===null)n.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+i)}}var Bm,mT;function Ea(n){if(Bm===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Bm=e&&e[1]||"",mT=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bm+n+mT}var zm=!1;function Fm(n,e){if(!n||zm)return"";zm=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(g){var p=g}Reflect.construct(n,[],f)}else{try{f.call()}catch(g){p=g}n.call(f.prototype)}}else{try{throw Error()}catch(g){p=g}(f=n())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(g){if(g&&p&&typeof g.stack=="string")return[g.stack,p.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),a=s[0],o=s[1];if(a&&o){var u=a.split(`
`),c=o.split(`
`);for(r=i=0;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===u.length||r===c.length)for(i=u.length-1,r=c.length-1;1<=i&&0<=r&&u[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(u[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||u[i]!==c[r]){var d=`
`+u[i].replace(" at new "," at ");return n.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",n.displayName)),d}while(1<=i&&0<=r);break}}}finally{zm=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?Ea(t):""}function vN(n){switch(n.tag){case 26:case 27:case 5:return Ea(n.type);case 16:return Ea("Lazy");case 13:return Ea("Suspense");case 19:return Ea("SuspenseList");case 0:case 15:return Fm(n.type,!1);case 11:return Fm(n.type.render,!1);case 1:return Fm(n.type,!0);case 31:return Ea("Activity");default:return""}}function pT(n){try{var e="";do e+=vN(n),n=n.return;while(n);return e}catch(t){return`
Error generating stack: `+t.message+`
`+t.stack}}function vn(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function _b(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function EN(n){var e=_b(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function cd(n){n._valueTracker||(n._valueTracker=EN(n))}function yb(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=_b(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function hd(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var TN=/[\n"\\]/g;function wn(n){return n.replace(TN,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Gp(n,e,t,i,r,s,a,o){n.name="",a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"?n.type=a:n.removeAttribute("type"),e!=null?a==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+vn(e)):n.value!==""+vn(e)&&(n.value=""+vn(e)):a!=="submit"&&a!=="reset"||n.removeAttribute("value"),e!=null?Kp(n,a,vn(e)):t!=null?Kp(n,a,vn(t)):i!=null&&n.removeAttribute("value"),r==null&&s!=null&&(n.defaultChecked=!!s),r!=null&&(n.checked=r&&typeof r!="function"&&typeof r!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?n.name=""+vn(o):n.removeAttribute("name")}function vb(n,e,t,i,r,s,a,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(n.type=s),e!=null||t!=null){if(!(s!=="submit"&&s!=="reset"||e!=null))return;t=t!=null?""+vn(t):"",e=e!=null?""+vn(e):t,o||e===n.value||(n.value=e),n.defaultValue=e}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,n.checked=o?n.checked:!!i,n.defaultChecked=!!i,a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(n.name=a)}function Kp(n,e,t){e==="number"&&hd(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function qa(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+vn(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Eb(n,e,t){if(e!=null&&(e=""+vn(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+vn(t):""}function Tb(n,e,t,i){if(e==null){if(i!=null){if(t!=null)throw Error(L(92));if(Vl(i)){if(1<i.length)throw Error(L(93));i=i[0]}t=i}t==null&&(t=""),e=t}t=vn(e),n.defaultValue=t,i=n.textContent,i===t&&i!==""&&i!==null&&(n.value=i)}function io(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var wN=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gT(n,e,t){var i=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":i?n.setProperty(e,t):typeof t!="number"||t===0||wN.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function wb(n,e,t){if(e!=null&&typeof e!="object")throw Error(L(62));if(n=n.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?n.setProperty(i,""):i==="float"?n.cssFloat="":n[i]="");for(var r in e)i=e[r],e.hasOwnProperty(r)&&t[r]!==i&&gT(n,r,i)}else for(var s in e)e.hasOwnProperty(s)&&gT(n,s,e[s])}function N_(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var IN=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),AN=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nh(n){return AN.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}var Qp=null;function O_(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Na=null,ja=null;function _T(n){var e=Uo(n);if(e&&(n=e.stateNode)){var t=n[Jt]||null;e:switch(n=e.stateNode,e.type){case"input":if(Gp(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wn(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=i[Jt]||null;if(!r)throw Error(L(90));Gp(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<t.length;e++)i=t[e],i.form===n.form&&yb(i)}break e;case"textarea":Eb(n,t.value,t.defaultValue);break e;case"select":e=t.value,e!=null&&qa(n,!!t.multiple,e,!1)}}}var qm=!1;function Ib(n,e,t){if(qm)return n(e,t);qm=!0;try{var i=n(e);return i}finally{if(qm=!1,(Na!==null||ja!==null)&&(If(),Na&&(e=Na,n=ja,ja=Na=null,_T(e),n)))for(e=0;e<n.length;e++)_T(n[e])}}function Tu(n,e){var t=n.stateNode;if(t===null)return null;var i=t[Jt]||null;if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(L(231,e,typeof t));return t}var Oi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$p=!1;if(Oi)try{var gl={};Object.defineProperty(gl,"passive",{get:function(){$p=!0}}),window.addEventListener("test",gl,gl),window.removeEventListener("test",gl,gl)}catch{$p=!1}var fr=null,V_=null,Oh=null;function Ab(){if(Oh)return Oh;var n,e=V_,t=e.length,i,r="value"in fr?fr.value:fr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Oh=r.slice(n,1<i?1-i:void 0)}function Vh(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function dh(){return!0}function yT(){return!1}function Zt(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?dh:yT,this.isPropagationStopped=yT,this}return Pe(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=dh)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=dh)},persist:function(){},isPersistent:dh}),e}var Ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mf=Zt(Ws),uc=Pe({},Ws,{view:0,detail:0}),bN=Zt(uc),jm,Hm,_l,pf=Pe({},uc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:k_,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==_l&&(_l&&n.type==="mousemove"?(jm=n.screenX-_l.screenX,Hm=n.screenY-_l.screenY):Hm=jm=0,_l=n),jm)},movementY:function(n){return"movementY"in n?n.movementY:Hm}}),vT=Zt(pf),SN=Pe({},pf,{dataTransfer:0}),RN=Zt(SN),CN=Pe({},uc,{relatedTarget:0}),Gm=Zt(CN),DN=Pe({},Ws,{animationName:0,elapsedTime:0,pseudoElement:0}),PN=Zt(DN),NN=Pe({},Ws,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ON=Zt(NN),VN=Pe({},Ws,{data:0}),ET=Zt(VN),kN={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xN={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},MN={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function LN(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=MN[n])?!!e[n]:!1}function k_(){return LN}var UN=Pe({},uc,{key:function(n){if(n.key){var e=kN[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Vh(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?xN[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:k_,charCode:function(n){return n.type==="keypress"?Vh(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Vh(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),BN=Zt(UN),zN=Pe({},pf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),TT=Zt(zN),FN=Pe({},uc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:k_}),qN=Zt(FN),jN=Pe({},Ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),HN=Zt(jN),GN=Pe({},pf,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),KN=Zt(GN),QN=Pe({},Ws,{newState:0,oldState:0}),$N=Zt(QN),YN=[9,13,27,32],x_=Oi&&"CompositionEvent"in window,Gl=null;Oi&&"documentMode"in document&&(Gl=document.documentMode);var WN=Oi&&"TextEvent"in window&&!Gl,bb=Oi&&(!x_||Gl&&8<Gl&&11>=Gl),wT=" ",IT=!1;function Sb(n,e){switch(n){case"keyup":return YN.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rb(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Oa=!1;function XN(n,e){switch(n){case"compositionend":return Rb(e);case"keypress":return e.which!==32?null:(IT=!0,wT);case"textInput":return n=e.data,n===wT&&IT?null:n;default:return null}}function JN(n,e){if(Oa)return n==="compositionend"||!x_&&Sb(n,e)?(n=Ab(),Oh=V_=fr=null,Oa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return bb&&e.locale!=="ko"?null:e.data;default:return null}}var ZN={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function AT(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!ZN[n.type]:e==="textarea"}function Cb(n,e,t,i){Na?ja?ja.push(i):ja=[i]:Na=i,e=Dd(e,"onChange"),0<e.length&&(t=new mf("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Kl=null,wu=null;function eO(n){ES(n,0)}function gf(n){var e=kl(n);if(yb(e))return n}function bT(n,e){if(n==="change")return e}var Db=!1;if(Oi){var Km;if(Oi){var Qm="oninput"in document;if(!Qm){var ST=document.createElement("div");ST.setAttribute("oninput","return;"),Qm=typeof ST.oninput=="function"}Km=Qm}else Km=!1;Db=Km&&(!document.documentMode||9<document.documentMode)}function RT(){Kl&&(Kl.detachEvent("onpropertychange",Pb),wu=Kl=null)}function Pb(n){if(n.propertyName==="value"&&gf(wu)){var e=[];Cb(e,wu,n,O_(n)),Ib(eO,e)}}function tO(n,e,t){n==="focusin"?(RT(),Kl=e,wu=t,Kl.attachEvent("onpropertychange",Pb)):n==="focusout"&&RT()}function nO(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return gf(wu)}function iO(n,e){if(n==="click")return gf(e)}function rO(n,e){if(n==="input"||n==="change")return gf(e)}function sO(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var mn=typeof Object.is=="function"?Object.is:sO;function Iu(n,e){if(mn(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!jp.call(e,r)||!mn(n[r],e[r]))return!1}return!0}function CT(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function DT(n,e){var t=CT(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=CT(t)}}function Nb(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Nb(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Ob(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=hd(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=hd(n.document)}return e}function M_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var aO=Oi&&"documentMode"in document&&11>=document.documentMode,Va=null,Yp=null,Ql=null,Wp=!1;function PT(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Wp||Va==null||Va!==hd(i)||(i=Va,"selectionStart"in i&&M_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ql&&Iu(Ql,i)||(Ql=i,i=Dd(Yp,"onSelect"),0<i.length&&(e=new mf("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Va)))}function as(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ka={animationend:as("Animation","AnimationEnd"),animationiteration:as("Animation","AnimationIteration"),animationstart:as("Animation","AnimationStart"),transitionrun:as("Transition","TransitionRun"),transitionstart:as("Transition","TransitionStart"),transitioncancel:as("Transition","TransitionCancel"),transitionend:as("Transition","TransitionEnd")},$m={},Vb={};Oi&&(Vb=document.createElement("div").style,"AnimationEvent"in window||(delete ka.animationend.animation,delete ka.animationiteration.animation,delete ka.animationstart.animation),"TransitionEvent"in window||delete ka.transitionend.transition);function Xs(n){if($m[n])return $m[n];if(!ka[n])return n;var e=ka[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Vb)return $m[n]=e[t];return n}var kb=Xs("animationend"),xb=Xs("animationiteration"),Mb=Xs("animationstart"),oO=Xs("transitionrun"),lO=Xs("transitionstart"),uO=Xs("transitioncancel"),Lb=Xs("transitionend"),Ub=new Map,Xp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xp.push("scrollEnd");function qn(n,e){Ub.set(n,e),Ys(e,[n])}var NT=new WeakMap;function In(n,e){if(typeof n=="object"&&n!==null){var t=NT.get(n);return t!==void 0?t:(e={value:n,source:e,stack:pT(e)},NT.set(n,e),e)}return{value:n,source:e,stack:pT(e)}}var _n=[],xa=0,L_=0;function _f(){for(var n=xa,e=L_=xa=0;e<n;){var t=_n[e];_n[e++]=null;var i=_n[e];_n[e++]=null;var r=_n[e];_n[e++]=null;var s=_n[e];if(_n[e++]=null,i!==null&&r!==null){var a=i.pending;a===null?r.next=r:(r.next=a.next,a.next=r),i.pending=r}s!==0&&Bb(t,r,s)}}function yf(n,e,t,i){_n[xa++]=n,_n[xa++]=e,_n[xa++]=t,_n[xa++]=i,L_|=i,n.lanes|=i,n=n.alternate,n!==null&&(n.lanes|=i)}function U_(n,e,t,i){return yf(n,e,t,i),dd(n)}function Bo(n,e){return yf(n,null,null,e),dd(n)}function Bb(n,e,t){n.lanes|=t;var i=n.alternate;i!==null&&(i.lanes|=t);for(var r=!1,s=n.return;s!==null;)s.childLanes|=t,i=s.alternate,i!==null&&(i.childLanes|=t),s.tag===22&&(n=s.stateNode,n===null||n._visibility&1||(r=!0)),n=s,s=s.return;return n.tag===3?(s=n.stateNode,r&&e!==null&&(r=31-hn(t),n=s.hiddenUpdates,i=n[r],i===null?n[r]=[e]:i.push(e),e.lane=t|536870912),s):null}function dd(n){if(50<iu)throw iu=0,yg=null,Error(L(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var Ma={};function cO(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ln(n,e,t,i){return new cO(n,e,t,i)}function B_(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Ci(n,e){var t=n.alternate;return t===null?(t=ln(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function zb(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function kh(n,e,t,i,r,s){var a=0;if(i=n,typeof n=="function")B_(n)&&(a=1);else if(typeof n=="string")a=dV(n,t,ni.current)?26:n==="html"||n==="head"||n==="body"?27:5;else e:switch(n){case Bp:return n=ln(31,t,e,r),n.elementType=Bp,n.lanes=s,n;case Ca:return As(t.children,r,s,e);case sb:a=8,r|=24;break;case Mp:return n=ln(12,t,e,r|2),n.elementType=Mp,n.lanes=s,n;case Lp:return n=ln(13,t,e,r),n.elementType=Lp,n.lanes=s,n;case Up:return n=ln(19,t,e,r),n.elementType=Up,n.lanes=s,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case eN:case Ti:a=10;break e;case ab:a=9;break e;case b_:a=11;break e;case S_:a=14;break e;case rr:a=16,i=null;break e}a=29,t=Error(L(130,n===null?"null":typeof n,"")),i=null}return e=ln(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function As(n,e,t,i){return n=ln(7,n,i,e),n.lanes=t,n}function Ym(n,e,t){return n=ln(6,n,null,e),n.lanes=t,n}function Wm(n,e,t){return e=ln(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var La=[],Ua=0,fd=null,md=0,En=[],Tn=0,bs=null,wi=1,Ii="";function us(n,e){La[Ua++]=md,La[Ua++]=fd,fd=n,md=e}function Fb(n,e,t){En[Tn++]=wi,En[Tn++]=Ii,En[Tn++]=bs,bs=n;var i=wi;n=Ii;var r=32-hn(i)-1;i&=~(1<<r),t+=1;var s=32-hn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,wi=1<<32-hn(e)+r|t<<r|i,Ii=s+n}else wi=1<<s|t<<r|i,Ii=n}function z_(n){n.return!==null&&(us(n,1),Fb(n,1,0))}function F_(n){for(;n===fd;)fd=La[--Ua],La[Ua]=null,md=La[--Ua],La[Ua]=null;for(;n===bs;)bs=En[--Tn],En[Tn]=null,Ii=En[--Tn],En[Tn]=null,wi=En[--Tn],En[Tn]=null}var Bt=null,qe=null,fe=!1,Ss=null,Qn=!1,Jp=Error(L(519));function Vs(n){var e=Error(L(418,""));throw Au(In(e,n)),Jp}function OT(n){var e=n.stateNode,t=n.type,i=n.memoizedProps;switch(e[Nt]=n,e[Jt]=i,t){case"dialog":ie("cancel",e),ie("close",e);break;case"iframe":case"object":case"embed":ie("load",e);break;case"video":case"audio":for(t=0;t<Ru.length;t++)ie(Ru[t],e);break;case"source":ie("error",e);break;case"img":case"image":case"link":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"input":ie("invalid",e),vb(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),cd(e);break;case"select":ie("invalid",e);break;case"textarea":ie("invalid",e),Tb(e,i.value,i.defaultValue,i.children),cd(e)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||i.suppressHydrationWarning===!0||wS(e.textContent,t)?(i.popover!=null&&(ie("beforetoggle",e),ie("toggle",e)),i.onScroll!=null&&ie("scroll",e),i.onScrollEnd!=null&&ie("scrollend",e),i.onClick!=null&&(e.onclick=Sf),e=!0):e=!1,e||Vs(n)}function VT(n){for(Bt=n.return;Bt;)switch(Bt.tag){case 5:case 13:Qn=!1;return;case 27:case 3:Qn=!0;return;default:Bt=Bt.return}}function yl(n){if(n!==Bt)return!1;if(!fe)return VT(n),fe=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||Ag(n.type,n.memoizedProps)),t=!t),t&&qe&&Vs(n),VT(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(L(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8)if(t=n.data,t==="/$"){if(e===0){qe=Ln(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++;n=n.nextSibling}qe=null}}else e===27?(e=qe,$r(n.type)?(n=Rg,Rg=null,qe=n):qe=e):qe=Bt?Ln(n.stateNode.nextSibling):null;return!0}function cc(){qe=Bt=null,fe=!1}function kT(){var n=Ss;return n!==null&&(Qt===null?Qt=n:Qt.push.apply(Qt,n),Ss=null),n}function Au(n){Ss===null?Ss=[n]:Ss.push(n)}var Zp=hi(null),Js=null,Ai=null;function or(n,e,t){Le(Zp,e._currentValue),e._currentValue=t}function Di(n){n._currentValue=Zp.current,pt(Zp)}function eg(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function tg(n,e,t,i){var r=n.child;for(r!==null&&(r.return=n);r!==null;){var s=r.dependencies;if(s!==null){var a=r.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=r;for(var u=0;u<e.length;u++)if(o.context===e[u]){s.lanes|=t,o=s.alternate,o!==null&&(o.lanes|=t),eg(s.return,t,n),i||(a=null);break e}s=o.next}}else if(r.tag===18){if(a=r.return,a===null)throw Error(L(341));a.lanes|=t,s=a.alternate,s!==null&&(s.lanes|=t),eg(a,t,n),a=null}else a=r.child;if(a!==null)a.return=r;else for(a=r;a!==null;){if(a===n){a=null;break}if(r=a.sibling,r!==null){r.return=a.return,a=r;break}a=a.return}r=a}}function hc(n,e,t,i){n=null;for(var r=e,s=!1;r!==null;){if(!s){if(r.flags&524288)s=!0;else if(r.flags&262144)break}if(r.tag===10){var a=r.alternate;if(a===null)throw Error(L(387));if(a=a.memoizedProps,a!==null){var o=r.type;mn(r.pendingProps.value,a.value)||(n!==null?n.push(o):n=[o])}}else if(r===ad.current){if(a=r.alternate,a===null)throw Error(L(387));a.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(n!==null?n.push(Pu):n=[Pu])}r=r.return}n!==null&&tg(e,n,t,i),e.flags|=262144}function pd(n){for(n=n.firstContext;n!==null;){if(!mn(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ks(n){Js=n,Ai=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Ot(n){return qb(Js,n)}function fh(n,e){return Js===null&&ks(n),qb(n,e)}function qb(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Ai===null){if(n===null)throw Error(L(308));Ai=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else Ai=Ai.next=e;return t}var hO=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,i){n.push(i)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},dO=lt.unstable_scheduleCallback,fO=lt.unstable_NormalPriority,st={$$typeof:Ti,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function q_(){return{controller:new hO,data:new Map,refCount:0}}function dc(n){n.refCount--,n.refCount===0&&dO(fO,function(){n.controller.abort()})}var $l=null,ng=0,ro=0,Ha=null;function mO(n,e){if($l===null){var t=$l=[];ng=0,ro=hy(),Ha={status:"pending",value:void 0,then:function(i){t.push(i)}}}return ng++,e.then(xT,xT),e}function xT(){if(--ng===0&&$l!==null){Ha!==null&&(Ha.status="fulfilled");var n=$l;$l=null,ro=0,Ha=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function pO(n,e){var t=[],i={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return n.then(function(){i.status="fulfilled",i.value=e;for(var r=0;r<t.length;r++)(0,t[r])(e)},function(r){for(i.status="rejected",i.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),i}var MT=X.S;X.S=function(n,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&mO(n,e),MT!==null&&MT(n,e)};var Rs=hi(null);function j_(){var n=Rs.current;return n!==null?n:Ae.pooledCache}function xh(n,e){e===null?Le(Rs,Rs.current):Le(Rs,e.pool)}function jb(){var n=j_();return n===null?null:{parent:st._currentValue,pool:n}}var fc=Error(L(460)),Hb=Error(L(474)),vf=Error(L(542)),ig={then:function(){}};function LT(n){return n=n.status,n==="fulfilled"||n==="rejected"}function mh(){}function Gb(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(mh,mh),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,BT(n),n;default:if(typeof e.status=="string")e.then(mh,mh);else{if(n=Ae,n!==null&&100<n.shellSuspendCounter)throw Error(L(482));n=e,n.status="pending",n.then(function(i){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=i}},function(i){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,BT(n),n}throw Yl=e,fc}}var Yl=null;function UT(){if(Yl===null)throw Error(L(459));var n=Yl;return Yl=null,n}function BT(n){if(n===fc||n===vf)throw Error(L(483))}var sr=!1;function H_(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rg(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Er(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Tr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_e&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,e=dd(n),Bb(n,null,t),e}return yf(n,i,e,t),dd(n)}function Wl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fb(n,t)}}function Xm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var sg=!1;function Xl(){if(sg){var n=Ha;if(n!==null)throw n}}function Jl(n,e,t,i){sg=!1;var r=n.updateQueue;sr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var u=o,c=u.next;u.next=null,a===null?s=c:a.next=c,a=u;var d=n.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=u))}if(s!==null){var f=r.baseState;a=0,d=c=u=null,o=s;do{var p=o.lane&-536870913,g=p!==o.lane;if(g?(ce&p)===p:(i&p)===p){p!==0&&p===ro&&(sg=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var R=n,O=o;p=e;var k=t;switch(O.tag){case 1:if(R=O.payload,typeof R=="function"){f=R.call(k,f,p);break e}f=R;break e;case 3:R.flags=R.flags&-65537|128;case 0:if(R=O.payload,p=typeof R=="function"?R.call(k,f,p):R,p==null)break e;f=Pe({},f,p);break e;case 2:sr=!0}}p=o.callback,p!==null&&(n.flags|=64,g&&(n.flags|=8192),g=r.callbacks,g===null?r.callbacks=[p]:g.push(p))}else g={lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=g,u=f):d=d.next=g,a|=p;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;g=o,o=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);d===null&&(u=f),r.baseState=u,r.firstBaseUpdate=c,r.lastBaseUpdate=d,s===null&&(r.shared.lanes=0),kr|=a,n.lanes=a,n.memoizedState=f}}function Kb(n,e){if(typeof n!="function")throw Error(L(191,n));n.call(e)}function Qb(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)Kb(t[n],e)}var so=hi(null),gd=hi(0);function zT(n,e){n=xi,Le(gd,n),Le(so,e),xi=n|e.baseLanes}function ag(){Le(gd,xi),Le(so,so.current)}function G_(){xi=gd.current,pt(so),pt(gd)}var Or=0,ne=null,Te=null,nt=null,_d=!1,Ga=!1,xs=!1,yd=0,bu=0,Ka=null,gO=0;function $e(){throw Error(L(321))}function K_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!mn(n[t],e[t]))return!1;return!0}function Q_(n,e,t,i,r,s){return Or=s,ne=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,X.H=n===null||n.memoizedState===null?A0:b0,xs=!1,s=t(i,r),xs=!1,Ga&&(s=Yb(e,t,i,r)),$b(n),s}function $b(n){X.H=vd;var e=Te!==null&&Te.next!==null;if(Or=0,nt=Te=ne=null,_d=!1,bu=0,Ka=null,e)throw Error(L(300));n===null||mt||(n=n.dependencies,n!==null&&pd(n)&&(mt=!0))}function Yb(n,e,t,i){ne=n;var r=0;do{if(Ga&&(Ka=null),bu=0,Ga=!1,25<=r)throw Error(L(301));if(r+=1,nt=Te=null,n.updateQueue!=null){var s=n.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}X.H=IO,s=e(t,i)}while(Ga);return s}function _O(){var n=X.H,e=n.useState()[0];return e=typeof e.then=="function"?mc(e):e,n=n.useState()[0],(Te!==null?Te.memoizedState:null)!==n&&(ne.flags|=1024),e}function $_(){var n=yd!==0;return yd=0,n}function Y_(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function W_(n){if(_d){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}_d=!1}Or=0,nt=Te=ne=null,Ga=!1,bu=yd=0,Ka=null}function Gt(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?ne.memoizedState=nt=n:nt=nt.next=n,nt}function rt(){if(Te===null){var n=ne.alternate;n=n!==null?n.memoizedState:null}else n=Te.next;var e=nt===null?ne.memoizedState:nt.next;if(e!==null)nt=e,Te=n;else{if(n===null)throw ne.alternate===null?Error(L(467)):Error(L(310));Te=n,n={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},nt===null?ne.memoizedState=nt=n:nt=nt.next=n}return nt}function X_(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mc(n){var e=bu;return bu+=1,Ka===null&&(Ka=[]),n=Gb(Ka,n,e),e=ne,(nt===null?e.memoizedState:nt.next)===null&&(e=e.alternate,X.H=e===null||e.memoizedState===null?A0:b0),n}function Ef(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return mc(n);if(n.$$typeof===Ti)return Ot(n)}throw Error(L(438,String(n)))}function J_(n){var e=null,t=ne.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var i=ne.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=X_(),ne.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),i=0;i<n;i++)t[i]=tN;return e.index++,t}function Vi(n,e){return typeof e=="function"?e(n):e}function Mh(n){var e=rt();return Z_(e,Te,n)}function Z_(n,e,t){var i=n.queue;if(i===null)throw Error(L(311));i.lastRenderedReducer=t;var r=n.baseQueue,s=i.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}e.baseQueue=r=s,i.pending=null}if(s=n.baseState,r===null)n.memoizedState=s;else{e=r.next;var o=a=null,u=null,c=e,d=!1;do{var f=c.lane&-536870913;if(f!==c.lane?(ce&f)===f:(Or&f)===f){var p=c.revertLane;if(p===0)u!==null&&(u=u.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),f===ro&&(d=!0);else if((Or&p)===p){c=c.next,p===ro&&(d=!0);continue}else f={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(o=u=f,a=s):u=u.next=f,ne.lanes|=p,kr|=p;f=c.action,xs&&t(s,f),s=c.hasEagerState?c.eagerState:t(s,f)}else p={lane:f,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},u===null?(o=u=p,a=s):u=u.next=p,ne.lanes|=f,kr|=f;c=c.next}while(c!==null&&c!==e);if(u===null?a=s:u.next=o,!mn(s,n.memoizedState)&&(mt=!0,d&&(t=Ha,t!==null)))throw t;n.memoizedState=s,n.baseState=a,n.baseQueue=u,i.lastRenderedState=s}return r===null&&(i.lanes=0),[n.memoizedState,i.dispatch]}function Jm(n){var e=rt(),t=e.queue;if(t===null)throw Error(L(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);mn(s,e.memoizedState)||(mt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Wb(n,e,t){var i=ne,r=rt(),s=fe;if(s){if(t===void 0)throw Error(L(407));t=t()}else t=e();var a=!mn((Te||r).memoizedState,t);a&&(r.memoizedState=t,mt=!0),r=r.queue;var o=Zb.bind(null,i,r,n);if(pc(2048,8,o,[n]),r.getSnapshot!==e||a||nt!==null&&nt.memoizedState.tag&1){if(i.flags|=2048,ao(9,Tf(),Jb.bind(null,i,r,t,e),null),Ae===null)throw Error(L(349));s||Or&124||Xb(i,e,t)}return t}function Xb(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=ne.updateQueue,e===null?(e=X_(),ne.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Jb(n,e,t,i){e.value=t,e.getSnapshot=i,e0(e)&&t0(n)}function Zb(n,e,t){return t(function(){e0(e)&&t0(n)})}function e0(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!mn(n,t)}catch{return!0}}function t0(n){var e=Bo(n,2);e!==null&&fn(e,n,2)}function og(n){var e=Gt();if(typeof n=="function"){var t=n;if(n=t(),xs){dr(!0);try{t()}finally{dr(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:n},e}function n0(n,e,t,i){return n.baseState=t,Z_(n,Te,typeof i=="function"?i:Vi)}function yO(n,e,t,i,r){if(wf(n))throw Error(L(485));if(n=e.action,n!==null){var s={payload:r,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(a){s.listeners.push(a)}};X.T!==null?t(!0):s.isTransition=!1,i(s),t=e.pending,t===null?(s.next=e.pending=s,i0(e,s)):(s.next=t.next,e.pending=t.next=s)}}function i0(n,e){var t=e.action,i=e.payload,r=n.state;if(e.isTransition){var s=X.T,a={};X.T=a;try{var o=t(r,i),u=X.S;u!==null&&u(a,o),FT(n,e,o)}catch(c){lg(n,e,c)}finally{X.T=s}}else try{s=t(r,i),FT(n,e,s)}catch(c){lg(n,e,c)}}function FT(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){qT(n,e,i)},function(i){return lg(n,e,i)}):qT(n,e,t)}function qT(n,e,t){e.status="fulfilled",e.value=t,r0(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,i0(n,t)))}function lg(n,e,t){var i=n.pending;if(n.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=t,r0(e),e=e.next;while(e!==i)}n.action=null}function r0(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function s0(n,e){return e}function jT(n,e){if(fe){var t=Ae.formState;if(t!==null){e:{var i=ne;if(fe){if(qe){t:{for(var r=qe,s=Qn;r.nodeType!==8;){if(!s){r=null;break t}if(r=Ln(r.nextSibling),r===null){r=null;break t}}s=r.data,r=s==="F!"||s==="F"?r:null}if(r){qe=Ln(r.nextSibling),i=r.data==="F!";break e}}Vs(i)}i=!1}i&&(e=t[0])}}return t=Gt(),t.memoizedState=t.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:s0,lastRenderedState:e},t.queue=i,t=T0.bind(null,ne,i),i.dispatch=t,i=og(!1),s=iy.bind(null,ne,!1,i.queue),i=Gt(),r={state:e,dispatch:null,action:n,pending:null},i.queue=r,t=yO.bind(null,ne,r,s,t),r.dispatch=t,i.memoizedState=n,[e,t,!1]}function HT(n){var e=rt();return a0(e,Te,n)}function a0(n,e,t){if(e=Z_(n,e,s0)[0],n=Mh(Vi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=mc(e)}catch(a){throw a===fc?vf:a}else i=e;e=rt();var r=e.queue,s=r.dispatch;return t!==e.memoizedState&&(ne.flags|=2048,ao(9,Tf(),vO.bind(null,r,t),null)),[i,s,n]}function vO(n,e){n.action=e}function GT(n){var e=rt(),t=Te;if(t!==null)return a0(e,t,n);rt(),e=e.memoizedState,t=rt();var i=t.queue.dispatch;return t.memoizedState=n,[e,i,!1]}function ao(n,e,t,i){return n={tag:n,create:t,deps:i,inst:e,next:null},e=ne.updateQueue,e===null&&(e=X_(),ne.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n),n}function Tf(){return{destroy:void 0,resource:void 0}}function o0(){return rt().memoizedState}function Lh(n,e,t,i){var r=Gt();i=i===void 0?null:i,ne.flags|=n,r.memoizedState=ao(1|e,Tf(),t,i)}function pc(n,e,t,i){var r=rt();i=i===void 0?null:i;var s=r.memoizedState.inst;Te!==null&&i!==null&&K_(i,Te.memoizedState.deps)?r.memoizedState=ao(e,s,t,i):(ne.flags|=n,r.memoizedState=ao(1|e,s,t,i))}function KT(n,e){Lh(8390656,8,n,e)}function l0(n,e){pc(2048,8,n,e)}function u0(n,e){return pc(4,2,n,e)}function c0(n,e){return pc(4,4,n,e)}function h0(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function d0(n,e,t){t=t!=null?t.concat([n]):null,pc(4,4,h0.bind(null,e,n),t)}function ey(){}function f0(n,e){var t=rt();e=e===void 0?null:e;var i=t.memoizedState;return e!==null&&K_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function m0(n,e){var t=rt();e=e===void 0?null:e;var i=t.memoizedState;if(e!==null&&K_(e,i[1]))return i[0];if(i=n(),xs){dr(!0);try{n()}finally{dr(!1)}}return t.memoizedState=[i,e],i}function ty(n,e,t){return t===void 0||Or&1073741824?n.memoizedState=e:(n.memoizedState=t,n=rS(),ne.lanes|=n,kr|=n,t)}function p0(n,e,t,i){return mn(t,e)?t:so.current!==null?(n=ty(n,t,i),mn(n,e)||(mt=!0),n):Or&42?(n=rS(),ne.lanes|=n,kr|=n,e):(mt=!0,n.memoizedState=t)}function g0(n,e,t,i,r){var s=me.p;me.p=s!==0&&8>s?s:8;var a=X.T,o={};X.T=o,iy(n,!1,e,t);try{var u=r(),c=X.S;if(c!==null&&c(o,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=pO(u,i);Zl(n,e,d,dn(n))}else Zl(n,e,i,dn(n))}catch(f){Zl(n,e,{then:function(){},status:"rejected",reason:f},dn())}finally{me.p=s,X.T=a}}function EO(){}function ug(n,e,t,i){if(n.tag!==5)throw Error(L(476));var r=_0(n).queue;g0(n,r,e,Is,t===null?EO:function(){return y0(n),t(i)})}function _0(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:Is,baseState:Is,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:Is},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vi,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function y0(n){var e=_0(n).next.queue;Zl(n,e,{},dn())}function ny(){return Ot(Pu)}function v0(){return rt().memoizedState}function E0(){return rt().memoizedState}function TO(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=dn();n=Er(t);var i=Tr(e,n,t);i!==null&&(fn(i,e,t),Wl(i,e,t)),e={cache:q_()},n.payload=e;return}e=e.return}}function wO(n,e,t){var i=dn();t={lane:i,revertLane:0,action:t,hasEagerState:!1,eagerState:null,next:null},wf(n)?w0(e,t):(t=U_(n,e,t,i),t!==null&&(fn(t,n,i),I0(t,e,i)))}function T0(n,e,t){var i=dn();Zl(n,e,t,i)}function Zl(n,e,t,i){var r={lane:i,revertLane:0,action:t,hasEagerState:!1,eagerState:null,next:null};if(wf(n))w0(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,mn(o,a))return yf(n,e,r,0),Ae===null&&_f(),!1}catch{}finally{}if(t=U_(n,e,r,i),t!==null)return fn(t,n,i),I0(t,e,i),!0}return!1}function iy(n,e,t,i){if(i={lane:2,revertLane:hy(),action:i,hasEagerState:!1,eagerState:null,next:null},wf(n)){if(e)throw Error(L(479))}else e=U_(n,t,i,2),e!==null&&fn(e,n,2)}function wf(n){var e=n.alternate;return n===ne||e!==null&&e===ne}function w0(n,e){Ga=_d=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function I0(n,e,t){if(t&4194048){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fb(n,t)}}var vd={readContext:Ot,use:Ef,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e},A0={readContext:Ot,use:Ef,useCallback:function(n,e){return Gt().memoizedState=[n,e===void 0?null:e],n},useContext:Ot,useEffect:KT,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Lh(4194308,4,h0.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Lh(4194308,4,n,e)},useInsertionEffect:function(n,e){Lh(4,2,n,e)},useMemo:function(n,e){var t=Gt();e=e===void 0?null:e;var i=n();if(xs){dr(!0);try{n()}finally{dr(!1)}}return t.memoizedState=[i,e],i},useReducer:function(n,e,t){var i=Gt();if(t!==void 0){var r=t(e);if(xs){dr(!0);try{t(e)}finally{dr(!1)}}}else r=e;return i.memoizedState=i.baseState=r,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},i.queue=n,n=n.dispatch=wO.bind(null,ne,n),[i.memoizedState,n]},useRef:function(n){var e=Gt();return n={current:n},e.memoizedState=n},useState:function(n){n=og(n);var e=n.queue,t=T0.bind(null,ne,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:ey,useDeferredValue:function(n,e){var t=Gt();return ty(t,n,e)},useTransition:function(){var n=og(!1);return n=g0.bind(null,ne,n.queue,!0,!1),Gt().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var i=ne,r=Gt();if(fe){if(t===void 0)throw Error(L(407));t=t()}else{if(t=e(),Ae===null)throw Error(L(349));ce&124||Xb(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,KT(Zb.bind(null,i,s,n),[n]),i.flags|=2048,ao(9,Tf(),Jb.bind(null,i,s,t,e),null),t},useId:function(){var n=Gt(),e=Ae.identifierPrefix;if(fe){var t=Ii,i=wi;t=(i&~(1<<32-hn(i)-1)).toString(32)+t,e="«"+e+"R"+t,t=yd++,0<t&&(e+="H"+t.toString(32)),e+="»"}else t=gO++,e="«"+e+"r"+t.toString(32)+"»";return n.memoizedState=e},useHostTransitionStatus:ny,useFormState:jT,useActionState:jT,useOptimistic:function(n){var e=Gt();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=iy.bind(null,ne,!0,t),t.dispatch=e,[n,e]},useMemoCache:J_,useCacheRefresh:function(){return Gt().memoizedState=TO.bind(null,ne)}},b0={readContext:Ot,use:Ef,useCallback:f0,useContext:Ot,useEffect:l0,useImperativeHandle:d0,useInsertionEffect:u0,useLayoutEffect:c0,useMemo:m0,useReducer:Mh,useRef:o0,useState:function(){return Mh(Vi)},useDebugValue:ey,useDeferredValue:function(n,e){var t=rt();return p0(t,Te.memoizedState,n,e)},useTransition:function(){var n=Mh(Vi)[0],e=rt().memoizedState;return[typeof n=="boolean"?n:mc(n),e]},useSyncExternalStore:Wb,useId:v0,useHostTransitionStatus:ny,useFormState:HT,useActionState:HT,useOptimistic:function(n,e){var t=rt();return n0(t,Te,n,e)},useMemoCache:J_,useCacheRefresh:E0},IO={readContext:Ot,use:Ef,useCallback:f0,useContext:Ot,useEffect:l0,useImperativeHandle:d0,useInsertionEffect:u0,useLayoutEffect:c0,useMemo:m0,useReducer:Jm,useRef:o0,useState:function(){return Jm(Vi)},useDebugValue:ey,useDeferredValue:function(n,e){var t=rt();return Te===null?ty(t,n,e):p0(t,Te.memoizedState,n,e)},useTransition:function(){var n=Jm(Vi)[0],e=rt().memoizedState;return[typeof n=="boolean"?n:mc(n),e]},useSyncExternalStore:Wb,useId:v0,useHostTransitionStatus:ny,useFormState:GT,useActionState:GT,useOptimistic:function(n,e){var t=rt();return Te!==null?n0(t,Te,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:J_,useCacheRefresh:E0},Qa=null,Su=0;function ph(n){var e=Su;return Su+=1,Qa===null&&(Qa=[]),Gb(Qa,n,e)}function vl(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function gh(n,e){throw e.$$typeof===ZP?Error(L(525)):(n=Object.prototype.toString.call(e),Error(L(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function QT(n){var e=n._init;return e(n._payload)}function S0(n){function e(w,v){if(n){var I=w.deletions;I===null?(w.deletions=[v],w.flags|=16):I.push(v)}}function t(w,v){if(!n)return null;for(;v!==null;)e(w,v),v=v.sibling;return null}function i(w){for(var v=new Map;w!==null;)w.key!==null?v.set(w.key,w):v.set(w.index,w),w=w.sibling;return v}function r(w,v){return w=Ci(w,v),w.index=0,w.sibling=null,w}function s(w,v,I){return w.index=I,n?(I=w.alternate,I!==null?(I=I.index,I<v?(w.flags|=67108866,v):I):(w.flags|=67108866,v)):(w.flags|=1048576,v)}function a(w){return n&&w.alternate===null&&(w.flags|=67108866),w}function o(w,v,I,N){return v===null||v.tag!==6?(v=Ym(I,w.mode,N),v.return=w,v):(v=r(v,I),v.return=w,v)}function u(w,v,I,N){var B=I.type;return B===Ca?d(w,v,I.props.children,N,I.key):v!==null&&(v.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===rr&&QT(B)===v.type)?(v=r(v,I.props),vl(v,I),v.return=w,v):(v=kh(I.type,I.key,I.props,null,w.mode,N),vl(v,I),v.return=w,v)}function c(w,v,I,N){return v===null||v.tag!==4||v.stateNode.containerInfo!==I.containerInfo||v.stateNode.implementation!==I.implementation?(v=Wm(I,w.mode,N),v.return=w,v):(v=r(v,I.children||[]),v.return=w,v)}function d(w,v,I,N,B){return v===null||v.tag!==7?(v=As(I,w.mode,N,B),v.return=w,v):(v=r(v,I),v.return=w,v)}function f(w,v,I){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=Ym(""+v,w.mode,I),v.return=w,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case lh:return I=kh(v.type,v.key,v.props,null,w.mode,I),vl(I,v),I.return=w,I;case Ol:return v=Wm(v,w.mode,I),v.return=w,v;case rr:var N=v._init;return v=N(v._payload),f(w,v,I)}if(Vl(v)||pl(v))return v=As(v,w.mode,I,null),v.return=w,v;if(typeof v.then=="function")return f(w,ph(v),I);if(v.$$typeof===Ti)return f(w,fh(w,v),I);gh(w,v)}return null}function p(w,v,I,N){var B=v!==null?v.key:null;if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return B!==null?null:o(w,v,""+I,N);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case lh:return I.key===B?u(w,v,I,N):null;case Ol:return I.key===B?c(w,v,I,N):null;case rr:return B=I._init,I=B(I._payload),p(w,v,I,N)}if(Vl(I)||pl(I))return B!==null?null:d(w,v,I,N,null);if(typeof I.then=="function")return p(w,v,ph(I),N);if(I.$$typeof===Ti)return p(w,v,fh(w,I),N);gh(w,I)}return null}function g(w,v,I,N,B){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return w=w.get(I)||null,o(v,w,""+N,B);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case lh:return w=w.get(N.key===null?I:N.key)||null,u(v,w,N,B);case Ol:return w=w.get(N.key===null?I:N.key)||null,c(v,w,N,B);case rr:var F=N._init;return N=F(N._payload),g(w,v,I,N,B)}if(Vl(N)||pl(N))return w=w.get(I)||null,d(v,w,N,B,null);if(typeof N.then=="function")return g(w,v,I,ph(N),B);if(N.$$typeof===Ti)return g(w,v,I,fh(v,N),B);gh(v,N)}return null}function R(w,v,I,N){for(var B=null,F=null,E=v,y=v=0,T=null;E!==null&&y<I.length;y++){E.index>y?(T=E,E=null):T=E.sibling;var A=p(w,E,I[y],N);if(A===null){E===null&&(E=T);break}n&&E&&A.alternate===null&&e(w,E),v=s(A,v,y),F===null?B=A:F.sibling=A,F=A,E=T}if(y===I.length)return t(w,E),fe&&us(w,y),B;if(E===null){for(;y<I.length;y++)E=f(w,I[y],N),E!==null&&(v=s(E,v,y),F===null?B=E:F.sibling=E,F=E);return fe&&us(w,y),B}for(E=i(E);y<I.length;y++)T=g(E,w,y,I[y],N),T!==null&&(n&&T.alternate!==null&&E.delete(T.key===null?y:T.key),v=s(T,v,y),F===null?B=T:F.sibling=T,F=T);return n&&E.forEach(function(S){return e(w,S)}),fe&&us(w,y),B}function O(w,v,I,N){if(I==null)throw Error(L(151));for(var B=null,F=null,E=v,y=v=0,T=null,A=I.next();E!==null&&!A.done;y++,A=I.next()){E.index>y?(T=E,E=null):T=E.sibling;var S=p(w,E,A.value,N);if(S===null){E===null&&(E=T);break}n&&E&&S.alternate===null&&e(w,E),v=s(S,v,y),F===null?B=S:F.sibling=S,F=S,E=T}if(A.done)return t(w,E),fe&&us(w,y),B;if(E===null){for(;!A.done;y++,A=I.next())A=f(w,A.value,N),A!==null&&(v=s(A,v,y),F===null?B=A:F.sibling=A,F=A);return fe&&us(w,y),B}for(E=i(E);!A.done;y++,A=I.next())A=g(E,w,y,A.value,N),A!==null&&(n&&A.alternate!==null&&E.delete(A.key===null?y:A.key),v=s(A,v,y),F===null?B=A:F.sibling=A,F=A);return n&&E.forEach(function(D){return e(w,D)}),fe&&us(w,y),B}function k(w,v,I,N){if(typeof I=="object"&&I!==null&&I.type===Ca&&I.key===null&&(I=I.props.children),typeof I=="object"&&I!==null){switch(I.$$typeof){case lh:e:{for(var B=I.key;v!==null;){if(v.key===B){if(B=I.type,B===Ca){if(v.tag===7){t(w,v.sibling),N=r(v,I.props.children),N.return=w,w=N;break e}}else if(v.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===rr&&QT(B)===v.type){t(w,v.sibling),N=r(v,I.props),vl(N,I),N.return=w,w=N;break e}t(w,v);break}else e(w,v);v=v.sibling}I.type===Ca?(N=As(I.props.children,w.mode,N,I.key),N.return=w,w=N):(N=kh(I.type,I.key,I.props,null,w.mode,N),vl(N,I),N.return=w,w=N)}return a(w);case Ol:e:{for(B=I.key;v!==null;){if(v.key===B)if(v.tag===4&&v.stateNode.containerInfo===I.containerInfo&&v.stateNode.implementation===I.implementation){t(w,v.sibling),N=r(v,I.children||[]),N.return=w,w=N;break e}else{t(w,v);break}else e(w,v);v=v.sibling}N=Wm(I,w.mode,N),N.return=w,w=N}return a(w);case rr:return B=I._init,I=B(I._payload),k(w,v,I,N)}if(Vl(I))return R(w,v,I,N);if(pl(I)){if(B=pl(I),typeof B!="function")throw Error(L(150));return I=B.call(I),O(w,v,I,N)}if(typeof I.then=="function")return k(w,v,ph(I),N);if(I.$$typeof===Ti)return k(w,v,fh(w,I),N);gh(w,I)}return typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint"?(I=""+I,v!==null&&v.tag===6?(t(w,v.sibling),N=r(v,I),N.return=w,w=N):(t(w,v),N=Ym(I,w.mode,N),N.return=w,w=N),a(w)):t(w,v)}return function(w,v,I,N){try{Su=0;var B=k(w,v,I,N);return Qa=null,B}catch(E){if(E===fc||E===vf)throw E;var F=ln(29,E,null,w.mode);return F.lanes=N,F.return=w,F}finally{}}}var oo=S0(!0),R0=S0(!1),Cn=hi(null),ri=null;function lr(n){var e=n.alternate;Le(at,at.current&1),Le(Cn,n),ri===null&&(e===null||so.current!==null||e.memoizedState!==null)&&(ri=n)}function C0(n){if(n.tag===22){if(Le(at,at.current),Le(Cn,n),ri===null){var e=n.alternate;e!==null&&e.memoizedState!==null&&(ri=n)}}else ur()}function ur(){Le(at,at.current),Le(Cn,Cn.current)}function bi(n){pt(Cn),ri===n&&(ri=null),pt(at)}var at=hi(0);function Ed(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||Sg(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}function Zm(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Pe({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var cg={enqueueSetState:function(n,e,t){n=n._reactInternals;var i=dn(),r=Er(i);r.payload=e,t!=null&&(r.callback=t),e=Tr(n,r,i),e!==null&&(fn(e,n,i),Wl(e,n,i))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=dn(),r=Er(i);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=Tr(n,r,i),e!==null&&(fn(e,n,i),Wl(e,n,i))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=dn(),i=Er(t);i.tag=2,e!=null&&(i.callback=e),e=Tr(n,i,t),e!==null&&(fn(e,n,t),Wl(e,n,t))}};function $T(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Iu(t,i)||!Iu(r,s):!0}function YT(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&cg.enqueueReplaceState(e,e.state,null)}function Ms(n,e){var t=e;if("ref"in e){t={};for(var i in e)i!=="ref"&&(t[i]=e[i])}if(n=n.defaultProps){t===e&&(t=Pe({},t));for(var r in n)t[r]===void 0&&(t[r]=n[r])}return t}var Td=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function D0(n){Td(n)}function P0(n){console.error(n)}function N0(n){Td(n)}function wd(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function WT(n,e,t){try{var i=n.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function hg(n,e,t){return t=Er(t),t.tag=3,t.payload={element:null},t.callback=function(){wd(n,e)},t}function O0(n){return n=Er(n),n.tag=3,n}function V0(n,e,t,i){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=i.value;n.payload=function(){return r(s)},n.callback=function(){WT(e,t,i)}}var a=t.stateNode;a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){WT(e,t,i),typeof r!="function"&&(wr===null?wr=new Set([this]):wr.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function AO(n,e,t,i,r){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=t.alternate,e!==null&&hc(e,t,r,!0),t=Cn.current,t!==null){switch(t.tag){case 13:return ri===null?vg():t.alternate===null&&je===0&&(je=3),t.flags&=-257,t.flags|=65536,t.lanes=r,i===ig?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([i]):e.add(i),cp(n,i,r)),!1;case 22:return t.flags|=65536,i===ig?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([i]):t.add(i)),cp(n,i,r)),!1}throw Error(L(435,t.tag))}return cp(n,i,r),vg(),!1}if(fe)return e=Cn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=r,i!==Jp&&(n=Error(L(422),{cause:i}),Au(In(n,t)))):(i!==Jp&&(e=Error(L(423),{cause:i}),Au(In(e,t))),n=n.current.alternate,n.flags|=65536,r&=-r,n.lanes|=r,i=In(i,t),r=hg(n.stateNode,i,r),Xm(n,r),je!==4&&(je=2)),!1;var s=Error(L(520),{cause:i});if(s=In(s,t),nu===null?nu=[s]:nu.push(s),je!==4&&(je=2),e===null)return!0;i=In(i,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=r&-r,t.lanes|=n,n=hg(t.stateNode,i,n),Xm(t,n),!1;case 1:if(e=t.type,s=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(wr===null||!wr.has(s))))return t.flags|=65536,r&=-r,t.lanes|=r,r=O0(r),V0(r,n,t,i),Xm(t,r),!1}t=t.return}while(t!==null);return!1}var k0=Error(L(461)),mt=!1;function yt(n,e,t,i){e.child=n===null?R0(e,null,t,i):oo(e,n.child,t,i)}function XT(n,e,t,i,r){t=t.render;var s=e.ref;if("ref"in i){var a={};for(var o in i)o!=="ref"&&(a[o]=i[o])}else a=i;return ks(e),i=Q_(n,e,t,a,s,r),o=$_(),n!==null&&!mt?(Y_(n,e,r),ki(n,e,r)):(fe&&o&&z_(e),e.flags|=1,yt(n,e,i,r),e.child)}function JT(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!B_(s)&&s.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=s,x0(n,e,s,i,r)):(n=kh(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!ry(n,r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Iu,t(a,i)&&n.ref===e.ref)return ki(n,e,r)}return e.flags|=1,n=Ci(s,i),n.ref=e.ref,n.return=e,e.child=n}function x0(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Iu(s,i)&&n.ref===e.ref)if(mt=!1,e.pendingProps=i=s,ry(n,r))n.flags&131072&&(mt=!0);else return e.lanes=n.lanes,ki(n,e,r)}return dg(n,e,t,i,r)}function M0(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden"){if(e.flags&128){if(i=s!==null?s.baseLanes|t:t,n!==null){for(r=e.child=n.child,s=0;r!==null;)s=s|r.lanes|r.childLanes,r=r.sibling;e.childLanes=s&~i}else e.childLanes=0,e.child=null;return ZT(n,e,i,t)}if(t&536870912)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&xh(e,s!==null?s.cachePool:null),s!==null?zT(e,s):ag(),C0(e);else return e.lanes=e.childLanes=536870912,ZT(n,e,s!==null?s.baseLanes|t:t,t)}else s!==null?(xh(e,s.cachePool),zT(e,s),ur(),e.memoizedState=null):(n!==null&&xh(e,null),ag(),ur());return yt(n,e,r,t),e.child}function ZT(n,e,t,i){var r=j_();return r=r===null?null:{parent:st._currentValue,pool:r},e.memoizedState={baseLanes:t,cachePool:r},n!==null&&xh(e,null),ag(),C0(e),n!==null&&hc(n,e,i,!0),null}function Uh(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(L(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function dg(n,e,t,i,r){return ks(e),t=Q_(n,e,t,i,void 0,r),i=$_(),n!==null&&!mt?(Y_(n,e,r),ki(n,e,r)):(fe&&i&&z_(e),e.flags|=1,yt(n,e,t,r),e.child)}function ew(n,e,t,i,r,s){return ks(e),e.updateQueue=null,t=Yb(e,i,t,r),$b(n),i=$_(),n!==null&&!mt?(Y_(n,e,s),ki(n,e,s)):(fe&&i&&z_(e),e.flags|=1,yt(n,e,t,s),e.child)}function tw(n,e,t,i,r){if(ks(e),e.stateNode===null){var s=Ma,a=t.contextType;typeof a=="object"&&a!==null&&(s=Ot(a)),s=new t(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=cg,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},H_(e),a=t.contextType,s.context=typeof a=="object"&&a!==null?Ot(a):Ma,s.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Zm(e,t,a,i),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(a=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),a!==s.state&&cg.enqueueReplaceState(s,s.state,null),Jl(e,i,s,r),Xl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(n===null){s=e.stateNode;var o=e.memoizedProps,u=Ms(t,o);s.props=u;var c=s.context,d=t.contextType;a=Ma,typeof d=="object"&&d!==null&&(a=Ot(d));var f=t.getDerivedStateFromProps;d=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==a)&&YT(e,s,i,a),sr=!1;var p=e.memoizedState;s.state=p,Jl(e,i,s,r),Xl(),c=e.memoizedState,o||p!==c||sr?(typeof f=="function"&&(Zm(e,t,f,i),c=e.memoizedState),(u=sr||$T(e,t,u,i,p,c,a))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=a,i=u):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,rg(n,e),a=e.memoizedProps,d=Ms(t,a),s.props=d,f=e.pendingProps,p=s.context,c=t.contextType,u=Ma,typeof c=="object"&&c!==null&&(u=Ot(c)),o=t.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==f||p!==u)&&YT(e,s,i,u),sr=!1,p=e.memoizedState,s.state=p,Jl(e,i,s,r),Xl();var g=e.memoizedState;a!==f||p!==g||sr||n!==null&&n.dependencies!==null&&pd(n.dependencies)?(typeof o=="function"&&(Zm(e,t,o,i),g=e.memoizedState),(d=sr||$T(e,t,d,i,p,g,u)||n!==null&&n.dependencies!==null&&pd(n.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,g,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,g,u)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===n.memoizedProps&&p===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&p===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),s.props=i,s.state=g,s.context=u,i=d):(typeof s.componentDidUpdate!="function"||a===n.memoizedProps&&p===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&p===n.memoizedState||(e.flags|=1024),i=!1)}return s=i,Uh(n,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,n!==null&&i?(e.child=oo(e,n.child,null,r),e.child=oo(e,null,t,r)):yt(n,e,t,r),e.memoizedState=s.state,n=e.child):n=ki(n,e,r),n}function nw(n,e,t,i){return cc(),e.flags|=256,yt(n,e,t,i),e.child}var ep={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tp(n){return{baseLanes:n,cachePool:jb()}}function np(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=An),n}function L0(n,e,t){var i=e.pendingProps,r=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=n!==null&&n.memoizedState===null?!1:(at.current&2)!==0),a&&(r=!0,e.flags&=-129),a=(e.flags&32)!==0,e.flags&=-33,n===null){if(fe){if(r?lr(e):ur(),fe){var o=qe,u;if(u=o){e:{for(u=o,o=Qn;u.nodeType!==8;){if(!o){o=null;break e}if(u=Ln(u.nextSibling),u===null){o=null;break e}}o=u}o!==null?(e.memoizedState={dehydrated:o,treeContext:bs!==null?{id:wi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},u=ln(18,null,null,0),u.stateNode=o,u.return=e,e.child=u,Bt=e,qe=null,u=!0):u=!1}u||Vs(e)}if(o=e.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Sg(o)?e.lanes=32:e.lanes=536870912,null;bi(e)}return o=i.children,i=i.fallback,r?(ur(),r=e.mode,o=Id({mode:"hidden",children:o},r),i=As(i,r,t,null),o.return=e,i.return=e,o.sibling=i,e.child=o,r=e.child,r.memoizedState=tp(t),r.childLanes=np(n,a,t),e.memoizedState=ep,i):(lr(e),fg(e,o))}if(u=n.memoizedState,u!==null&&(o=u.dehydrated,o!==null)){if(s)e.flags&256?(lr(e),e.flags&=-257,e=ip(n,e,t)):e.memoizedState!==null?(ur(),e.child=n.child,e.flags|=128,e=null):(ur(),r=i.fallback,o=e.mode,i=Id({mode:"visible",children:i.children},o),r=As(r,o,t,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,oo(e,n.child,null,t),i=e.child,i.memoizedState=tp(t),i.childLanes=np(n,a,t),e.memoizedState=ep,e=r);else if(lr(e),Sg(o)){if(a=o.nextSibling&&o.nextSibling.dataset,a)var c=a.dgst;a=c,i=Error(L(419)),i.stack="",i.digest=a,Au({value:i,source:null,stack:null}),e=ip(n,e,t)}else if(mt||hc(n,e,t,!1),a=(t&n.childLanes)!==0,mt||a){if(a=Ae,a!==null&&(i=t&-t,i=i&42?1:C_(i),i=i&(a.suspendedLanes|t)?0:i,i!==0&&i!==u.retryLane))throw u.retryLane=i,Bo(n,i),fn(a,n,i),k0;o.data==="$?"||vg(),e=ip(n,e,t)}else o.data==="$?"?(e.flags|=192,e.child=n.child,e=null):(n=u.treeContext,qe=Ln(o.nextSibling),Bt=e,fe=!0,Ss=null,Qn=!1,n!==null&&(En[Tn++]=wi,En[Tn++]=Ii,En[Tn++]=bs,wi=n.id,Ii=n.overflow,bs=e),e=fg(e,i.children),e.flags|=4096);return e}return r?(ur(),r=i.fallback,o=e.mode,u=n.child,c=u.sibling,i=Ci(u,{mode:"hidden",children:i.children}),i.subtreeFlags=u.subtreeFlags&65011712,c!==null?r=Ci(c,r):(r=As(r,o,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,o=n.child.memoizedState,o===null?o=tp(t):(u=o.cachePool,u!==null?(c=st._currentValue,u=u.parent!==c?{parent:c,pool:c}:u):u=jb(),o={baseLanes:o.baseLanes|t,cachePool:u}),r.memoizedState=o,r.childLanes=np(n,a,t),e.memoizedState=ep,i):(lr(e),t=n.child,n=t.sibling,t=Ci(t,{mode:"visible",children:i.children}),t.return=e,t.sibling=null,n!==null&&(a=e.deletions,a===null?(e.deletions=[n],e.flags|=16):a.push(n)),e.child=t,e.memoizedState=null,t)}function fg(n,e){return e=Id({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function Id(n,e){return n=ln(22,n,null,e),n.lanes=0,n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},n}function ip(n,e,t){return oo(e,n.child,null,t),n=fg(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function iw(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),eg(n.return,e,t)}function rp(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function U0(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yt(n,e,i.children,t),i=at.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&iw(n,t,e);else if(n.tag===19)iw(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}switch(Le(at,i),r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Ed(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),rp(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Ed(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}rp(e,!0,t,null,s);break;case"together":rp(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ki(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),kr|=e.lanes,!(t&e.childLanes))if(n!==null){if(hc(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(L(153));if(e.child!==null){for(n=e.child,t=Ci(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ci(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ry(n,e){return n.lanes&e?!0:(n=n.dependencies,!!(n!==null&&pd(n)))}function bO(n,e,t){switch(e.tag){case 3:od(e,e.stateNode.containerInfo),or(e,st,n.memoizedState.cache),cc();break;case 27:case 5:qp(e);break;case 4:od(e,e.stateNode.containerInfo);break;case 10:or(e,e.type,e.memoizedProps.value);break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(lr(e),e.flags|=128,null):t&e.child.childLanes?L0(n,e,t):(lr(e),n=ki(n,e,t),n!==null?n.sibling:null);lr(e);break;case 19:var r=(n.flags&128)!==0;if(i=(t&e.childLanes)!==0,i||(hc(n,e,t,!1),i=(t&e.childLanes)!==0),r){if(i)return U0(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Le(at,at.current),i)break;return null;case 22:case 23:return e.lanes=0,M0(n,e,t);case 24:or(e,st,n.memoizedState.cache)}return ki(n,e,t)}function B0(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)mt=!0;else{if(!ry(n,t)&&!(e.flags&128))return mt=!1,bO(n,e,t);mt=!!(n.flags&131072)}else mt=!1,fe&&e.flags&1048576&&Fb(e,md,e.index);switch(e.lanes=0,e.tag){case 16:e:{n=e.pendingProps;var i=e.elementType,r=i._init;if(i=r(i._payload),e.type=i,typeof i=="function")B_(i)?(n=Ms(i,n),e.tag=1,e=tw(null,e,i,n,t)):(e.tag=0,e=dg(null,e,i,n,t));else{if(i!=null){if(r=i.$$typeof,r===b_){e.tag=11,e=XT(null,e,i,n,t);break e}else if(r===S_){e.tag=14,e=JT(null,e,i,n,t);break e}}throw e=zp(i)||i,Error(L(306,e,""))}}return e;case 0:return dg(n,e,e.type,e.pendingProps,t);case 1:return i=e.type,r=Ms(i,e.pendingProps),tw(n,e,i,r,t);case 3:e:{if(od(e,e.stateNode.containerInfo),n===null)throw Error(L(387));i=e.pendingProps;var s=e.memoizedState;r=s.element,rg(n,e),Jl(e,i,null,t);var a=e.memoizedState;if(i=a.cache,or(e,st,i),i!==s.cache&&tg(e,[st],t,!0),Xl(),i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=nw(n,e,i,t);break e}else if(i!==r){r=In(Error(L(424)),e),Au(r),e=nw(n,e,i,t);break e}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(qe=Ln(n.firstChild),Bt=e,fe=!0,Ss=null,Qn=!0,t=R0(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(cc(),i===r){e=ki(n,e,t);break e}yt(n,e,i,t)}e=e.child}return e;case 26:return Uh(n,e),n===null?(t=Ew(e.type,null,e.pendingProps,null))?e.memoizedState=t:fe||(t=e.type,n=e.pendingProps,i=Pd(vr.current).createElement(t),i[Nt]=e,i[Jt]=n,wt(i,t,n),ft(i),e.stateNode=i):e.memoizedState=Ew(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return qp(e),n===null&&fe&&(i=e.stateNode=bS(e.type,e.pendingProps,vr.current),Bt=e,Qn=!0,r=qe,$r(e.type)?(Rg=r,qe=Ln(i.firstChild)):qe=r),yt(n,e,e.pendingProps.children,t),Uh(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&fe&&((r=i=qe)&&(i=ZO(i,e.type,e.pendingProps,Qn),i!==null?(e.stateNode=i,Bt=e,qe=Ln(i.firstChild),Qn=!1,r=!0):r=!1),r||Vs(e)),qp(e),r=e.type,s=e.pendingProps,a=n!==null?n.memoizedProps:null,i=s.children,Ag(r,s)?i=null:a!==null&&Ag(r,a)&&(e.flags|=32),e.memoizedState!==null&&(r=Q_(n,e,_O,null,null,t),Pu._currentValue=r),Uh(n,e),yt(n,e,i,t),e.child;case 6:return n===null&&fe&&((n=t=qe)&&(t=eV(t,e.pendingProps,Qn),t!==null?(e.stateNode=t,Bt=e,qe=null,n=!0):n=!1),n||Vs(e)),null;case 13:return L0(n,e,t);case 4:return od(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=oo(e,null,i,t):yt(n,e,i,t),e.child;case 11:return XT(n,e,e.type,e.pendingProps,t);case 7:return yt(n,e,e.pendingProps,t),e.child;case 8:return yt(n,e,e.pendingProps.children,t),e.child;case 12:return yt(n,e,e.pendingProps.children,t),e.child;case 10:return i=e.pendingProps,or(e,e.type,i.value),yt(n,e,i.children,t),e.child;case 9:return r=e.type._context,i=e.pendingProps.children,ks(e),r=Ot(r),i=i(r),e.flags|=1,yt(n,e,i,t),e.child;case 14:return JT(n,e,e.type,e.pendingProps,t);case 15:return x0(n,e,e.type,e.pendingProps,t);case 19:return U0(n,e,t);case 31:return i=e.pendingProps,t=e.mode,i={mode:i.mode,children:i.children},n===null?(t=Id(i,t),t.ref=e.ref,e.child=t,t.return=e,e=t):(t=Ci(n.child,i),t.ref=e.ref,e.child=t,t.return=e,e=t),e;case 22:return M0(n,e,t);case 24:return ks(e),i=Ot(st),n===null?(r=j_(),r===null&&(r=Ae,s=q_(),r.pooledCache=s,s.refCount++,s!==null&&(r.pooledCacheLanes|=t),r=s),e.memoizedState={parent:i,cache:r},H_(e),or(e,st,r)):(n.lanes&t&&(rg(n,e),Jl(e,null,null,t),Xl()),r=n.memoizedState,s=e.memoizedState,r.parent!==i?(r={parent:i,cache:i},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),or(e,st,i)):(i=s.cache,or(e,st,i),i!==r.cache&&tg(e,[st],t,!0))),yt(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(L(156,e.tag))}function yi(n){n.flags|=4}function rw(n,e){if(e.type!=="stylesheet"||e.state.loading&4)n.flags&=-16777217;else if(n.flags|=16777216,!CS(e)){if(e=Cn.current,e!==null&&((ce&4194048)===ce?ri!==null:(ce&62914560)!==ce&&!(ce&536870912)||e!==ri))throw Yl=ig,Hb;n.flags|=8192}}function _h(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?hb():536870912,n.lanes|=e,lo|=e)}function El(n,e){if(!fe)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Ue(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&65011712,i|=r.flags&65011712,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function SO(n,e,t){var i=e.pendingProps;switch(F_(e),e.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(e),null;case 1:return Ue(e),null;case 3:return t=e.stateNode,i=null,n!==null&&(i=n.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Di(st),to(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(yl(e)?yi(e):n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,kT())),Ue(e),null;case 26:return t=e.memoizedState,n===null?(yi(e),t!==null?(Ue(e),rw(e,t)):(Ue(e),e.flags&=-16777217)):t?t!==n.memoizedState?(yi(e),Ue(e),rw(e,t)):(Ue(e),e.flags&=-16777217):(n.memoizedProps!==i&&yi(e),Ue(e),e.flags&=-16777217),null;case 27:ld(e),t=vr.current;var r=e.type;if(n!==null&&e.stateNode!=null)n.memoizedProps!==i&&yi(e);else{if(!i){if(e.stateNode===null)throw Error(L(166));return Ue(e),null}n=ni.current,yl(e)?OT(e):(n=bS(r,i,t),e.stateNode=n,yi(e))}return Ue(e),null;case 5:if(ld(e),t=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==i&&yi(e);else{if(!i){if(e.stateNode===null)throw Error(L(166));return Ue(e),null}if(n=ni.current,yl(e))OT(e);else{switch(r=Pd(vr.current),n){case 1:n=r.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:n=r.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":n=r.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":n=r.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":n=r.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?n.multiple=!0:i.size&&(n.size=i.size);break;default:n=typeof i.is=="string"?r.createElement(t,{is:i.is}):r.createElement(t)}}n[Nt]=e,n[Jt]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)n.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=n;e:switch(wt(n,t,i),t){case"button":case"input":case"select":case"textarea":n=!!i.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&yi(e)}}return Ue(e),e.flags&=-16777217,null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==i&&yi(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(L(166));if(n=vr.current,yl(e)){if(n=e.stateNode,t=e.memoizedProps,i=null,r=Bt,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}n[Nt]=e,n=!!(n.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||wS(n.nodeValue,t)),n||Vs(e)}else n=Pd(n).createTextNode(i),n[Nt]=e,e.stateNode=n}return Ue(e),null;case 13:if(i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(r=yl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(L(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(L(317));r[Nt]=e}else cc(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Ue(e),r=!1}else r=kT(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(bi(e),e):(bi(e),null)}if(bi(e),e.flags&128)return e.lanes=t,e;if(t=i!==null,n=n!==null&&n.memoizedState!==null,t){i=e.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool);var s=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==r&&(i.flags|=2048)}return t!==n&&t&&(e.child.flags|=8192),_h(e,e.updateQueue),Ue(e),null;case 4:return to(),n===null&&dy(e.stateNode.containerInfo),Ue(e),null;case 10:return Di(e.type),Ue(e),null;case 19:if(pt(at),r=e.memoizedState,r===null)return Ue(e),null;if(i=(e.flags&128)!==0,s=r.rendering,s===null)if(i)El(r,!1);else{if(je!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(s=Ed(n),s!==null){for(e.flags|=128,El(r,!1),n=s.updateQueue,e.updateQueue=n,_h(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)zb(t,n),t=t.sibling;return Le(at,at.current&1|2),e.child}n=n.sibling}r.tail!==null&&ii()>bd&&(e.flags|=128,i=!0,El(r,!1),e.lanes=4194304)}else{if(!i)if(n=Ed(s),n!==null){if(e.flags|=128,i=!0,n=n.updateQueue,e.updateQueue=n,_h(e,n),El(r,!0),r.tail===null&&r.tailMode==="hidden"&&!s.alternate&&!fe)return Ue(e),null}else 2*ii()-r.renderingStartTime>bd&&t!==536870912&&(e.flags|=128,i=!0,El(r,!1),e.lanes=4194304);r.isBackwards?(s.sibling=e.child,e.child=s):(n=r.last,n!==null?n.sibling=s:e.child=s,r.last=s)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ii(),e.sibling=null,n=at.current,Le(at,i?n&1|2:n&1),e):(Ue(e),null);case 22:case 23:return bi(e),G_(),i=e.memoizedState!==null,n!==null?n.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?t&536870912&&!(e.flags&128)&&(Ue(e),e.subtreeFlags&6&&(e.flags|=8192)):Ue(e),t=e.updateQueue,t!==null&&_h(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==t&&(e.flags|=2048),n!==null&&pt(Rs),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Di(st),Ue(e),null;case 25:return null;case 30:return null}throw Error(L(156,e.tag))}function RO(n,e){switch(F_(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Di(st),to(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return ld(e),null;case 13:if(bi(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(L(340));cc()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return pt(at),null;case 4:return to(),null;case 10:return Di(e.type),null;case 22:case 23:return bi(e),G_(),n!==null&&pt(Rs),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return Di(st),null;case 25:return null;default:return null}}function z0(n,e){switch(F_(e),e.tag){case 3:Di(st),to();break;case 26:case 27:case 5:ld(e);break;case 4:to();break;case 13:bi(e);break;case 19:pt(at);break;case 10:Di(e.type);break;case 22:case 23:bi(e),G_(),n!==null&&pt(Rs);break;case 24:Di(st)}}function gc(n,e){try{var t=e.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var r=i.next;t=r;do{if((t.tag&n)===n){i=void 0;var s=t.create,a=t.inst;i=s(),a.destroy=i}t=t.next}while(t!==r)}}catch(o){Ie(e,e.return,o)}}function Vr(n,e,t){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var s=r.next;i=s;do{if((i.tag&n)===n){var a=i.inst,o=a.destroy;if(o!==void 0){a.destroy=void 0,r=e;var u=t,c=o;try{c()}catch(d){Ie(r,u,d)}}}i=i.next}while(i!==s)}}catch(d){Ie(e,e.return,d)}}function F0(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{Qb(e,t)}catch(i){Ie(n,n.return,i)}}}function q0(n,e,t){t.props=Ms(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(i){Ie(n,e,i)}}function eu(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var i=n.stateNode;break;case 30:i=n.stateNode;break;default:i=n.stateNode}typeof t=="function"?n.refCleanup=t(i):t.current=i}}catch(r){Ie(n,e,r)}}function Jn(n,e){var t=n.ref,i=n.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(r){Ie(n,e,r)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ie(n,e,r)}else t.current=null}function j0(n){var e=n.type,t=n.memoizedProps,i=n.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(r){Ie(n,n.return,r)}}function sp(n,e,t){try{var i=n.stateNode;$O(i,n.type,t,e),i[Jt]=e}catch(r){Ie(n,n.return,r)}}function H0(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&$r(n.type)||n.tag===4}function ap(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||H0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&$r(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function mg(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Sf));else if(i!==4&&(i===27&&$r(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(mg(n,e,t),n=n.sibling;n!==null;)mg(n,e,t),n=n.sibling}function Ad(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(i===27&&$r(n.type)&&(t=n.stateNode),n=n.child,n!==null))for(Ad(n,e,t),n=n.sibling;n!==null;)Ad(n,e,t),n=n.sibling}function G0(n){var e=n.stateNode,t=n.memoizedProps;try{for(var i=n.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);wt(e,i,t),e[Nt]=n,e[Jt]=t}catch(s){Ie(n,n.return,s)}}var Ei=!1,Ye=!1,op=!1,sw=typeof WeakSet=="function"?WeakSet:Set,ht=null;function CO(n,e){if(n=n.containerInfo,wg=kd,n=Ob(n),M_(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,u=-1,c=0,d=0,f=n,p=null;t:for(;;){for(var g;f!==t||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(u=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(g=f.firstChild)!==null;)p=f,f=g;for(;;){if(f===n)break t;if(p===t&&++c===r&&(o=a),p===s&&++d===i&&(u=a),(g=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=g}t=o===-1||u===-1?null:{start:o,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ig={focusedElem:n,selectionRange:t},kd=!1,ht=e;ht!==null;)if(e=ht,n=e.child,(e.subtreeFlags&1024)!==0&&n!==null)n.return=e,ht=n;else for(;ht!==null;){switch(e=ht,s=e.alternate,n=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if(n&1024&&s!==null){n=void 0,t=e,r=s.memoizedProps,s=s.memoizedState,i=t.stateNode;try{var R=Ms(t.type,r,t.elementType===t.type);n=i.getSnapshotBeforeUpdate(R,s),i.__reactInternalSnapshotBeforeUpdate=n}catch(O){Ie(t,t.return,O)}}break;case 3:if(n&1024){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)bg(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":bg(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(n&1024)throw Error(L(163))}if(n=e.sibling,n!==null){n.return=e.return,ht=n;break}ht=e.return}}function K0(n,e,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Xi(n,t),i&4&&gc(5,t);break;case 1:if(Xi(n,t),i&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(a){Ie(t,t.return,a)}else{var r=Ms(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(r,e,n.__reactInternalSnapshotBeforeUpdate)}catch(a){Ie(t,t.return,a)}}i&64&&F0(t),i&512&&eu(t,t.return);break;case 3:if(Xi(n,t),i&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{Qb(n,e)}catch(a){Ie(t,t.return,a)}}break;case 27:e===null&&i&4&&G0(t);case 26:case 5:Xi(n,t),e===null&&i&4&&j0(t),i&512&&eu(t,t.return);break;case 12:Xi(n,t);break;case 13:Xi(n,t),i&4&&Y0(n,t),i&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=LO.bind(null,t),tV(n,t))));break;case 22:if(i=t.memoizedState!==null||Ei,!i){e=e!==null&&e.memoizedState!==null||Ye,r=Ei;var s=Ye;Ei=i,(Ye=e)&&!s?ir(n,t,(t.subtreeFlags&8772)!==0):Xi(n,t),Ei=r,Ye=s}break;case 30:break;default:Xi(n,t)}}function Q0(n){var e=n.alternate;e!==null&&(n.alternate=null,Q0(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&P_(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var Ne=null,Kt=!1;function vi(n,e,t){for(t=t.child;t!==null;)$0(n,e,t),t=t.sibling}function $0(n,e,t){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(sc,t)}catch{}switch(t.tag){case 26:Ye||Jn(t,e),vi(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ye||Jn(t,e);var i=Ne,r=Kt;$r(t.type)&&(Ne=t.stateNode,Kt=!1),vi(n,e,t),ru(t.stateNode),Ne=i,Kt=r;break;case 5:Ye||Jn(t,e);case 6:if(i=Ne,r=Kt,Ne=null,vi(n,e,t),Ne=i,Kt=r,Ne!==null)if(Kt)try{(Ne.nodeType===9?Ne.body:Ne.nodeName==="HTML"?Ne.ownerDocument.body:Ne).removeChild(t.stateNode)}catch(s){Ie(t,e,s)}else try{Ne.removeChild(t.stateNode)}catch(s){Ie(t,e,s)}break;case 18:Ne!==null&&(Kt?(n=Ne,_w(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Vu(n)):_w(Ne,t.stateNode));break;case 4:i=Ne,r=Kt,Ne=t.stateNode.containerInfo,Kt=!0,vi(n,e,t),Ne=i,Kt=r;break;case 0:case 11:case 14:case 15:Ye||Vr(2,t,e),Ye||Vr(4,t,e),vi(n,e,t);break;case 1:Ye||(Jn(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"&&q0(t,e,i)),vi(n,e,t);break;case 21:vi(n,e,t);break;case 22:Ye=(i=Ye)||t.memoizedState!==null,vi(n,e,t),Ye=i;break;default:vi(n,e,t)}}function Y0(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Vu(n)}catch(t){Ie(e,e.return,t)}}function DO(n){switch(n.tag){case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new sw),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new sw),e;default:throw Error(L(435,n.tag))}}function lp(n,e){var t=DO(n);e.forEach(function(i){var r=UO.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}function nn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i],s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 27:if($r(o.type)){Ne=o.stateNode,Kt=!1;break e}break;case 5:Ne=o.stateNode,Kt=!1;break e;case 3:case 4:Ne=o.stateNode.containerInfo,Kt=!0;break e}o=o.return}if(Ne===null)throw Error(L(160));$0(s,a,r),Ne=null,Kt=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)W0(e,n),e=e.sibling}var Vn=null;function W0(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:nn(e,n),rn(n),i&4&&(Vr(3,n,n.return),gc(3,n),Vr(5,n,n.return));break;case 1:nn(e,n),rn(n),i&512&&(Ye||t===null||Jn(t,t.return)),i&64&&Ei&&(n=n.updateQueue,n!==null&&(i=n.callbacks,i!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?i:t.concat(i))));break;case 26:var r=Vn;if(nn(e,n),rn(n),i&512&&(Ye||t===null||Jn(t,t.return)),i&4){var s=t!==null?t.memoizedState:null;if(i=n.memoizedState,t===null)if(i===null)if(n.stateNode===null){e:{i=n.type,t=n.memoizedProps,r=r.ownerDocument||r;t:switch(i){case"title":s=r.getElementsByTagName("title")[0],(!s||s[lc]||s[Nt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=r.createElement(i),r.head.insertBefore(s,r.querySelector("head > title"))),wt(s,i,t),s[Nt]=n,ft(s),i=s;break e;case"link":var a=ww("link","href",r).get(i+(t.href||""));if(a){for(var o=0;o<a.length;o++)if(s=a[o],s.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&s.getAttribute("rel")===(t.rel==null?null:t.rel)&&s.getAttribute("title")===(t.title==null?null:t.title)&&s.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){a.splice(o,1);break t}}s=r.createElement(i),wt(s,i,t),r.head.appendChild(s);break;case"meta":if(a=ww("meta","content",r).get(i+(t.content||""))){for(o=0;o<a.length;o++)if(s=a[o],s.getAttribute("content")===(t.content==null?null:""+t.content)&&s.getAttribute("name")===(t.name==null?null:t.name)&&s.getAttribute("property")===(t.property==null?null:t.property)&&s.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&s.getAttribute("charset")===(t.charSet==null?null:t.charSet)){a.splice(o,1);break t}}s=r.createElement(i),wt(s,i,t),r.head.appendChild(s);break;default:throw Error(L(468,i))}s[Nt]=n,ft(s),i=s}n.stateNode=i}else Iw(r,n.type,n.stateNode);else n.stateNode=Tw(r,i,n.memoizedProps);else s!==i?(s===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):s.count--,i===null?Iw(r,n.type,n.stateNode):Tw(r,i,n.memoizedProps)):i===null&&n.stateNode!==null&&sp(n,n.memoizedProps,t.memoizedProps)}break;case 27:nn(e,n),rn(n),i&512&&(Ye||t===null||Jn(t,t.return)),t!==null&&i&4&&sp(n,n.memoizedProps,t.memoizedProps);break;case 5:if(nn(e,n),rn(n),i&512&&(Ye||t===null||Jn(t,t.return)),n.flags&32){r=n.stateNode;try{io(r,"")}catch(g){Ie(n,n.return,g)}}i&4&&n.stateNode!=null&&(r=n.memoizedProps,sp(n,r,t!==null?t.memoizedProps:r)),i&1024&&(op=!0);break;case 6:if(nn(e,n),rn(n),i&4){if(n.stateNode===null)throw Error(L(162));i=n.memoizedProps,t=n.stateNode;try{t.nodeValue=i}catch(g){Ie(n,n.return,g)}}break;case 3:if(Fh=null,r=Vn,Vn=Nd(e.containerInfo),nn(e,n),Vn=r,rn(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Vu(e.containerInfo)}catch(g){Ie(n,n.return,g)}op&&(op=!1,X0(n));break;case 4:i=Vn,Vn=Nd(n.stateNode.containerInfo),nn(e,n),rn(n),Vn=i;break;case 12:nn(e,n),rn(n);break;case 13:nn(e,n),rn(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(uy=ii()),i&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,lp(n,i)));break;case 22:r=n.memoizedState!==null;var u=t!==null&&t.memoizedState!==null,c=Ei,d=Ye;if(Ei=c||r,Ye=d||u,nn(e,n),Ye=d,Ei=c,rn(n),i&8192)e:for(e=n.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,r&&(t===null||u||Ei||Ye||cs(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){u=t=e;try{if(s=u.stateNode,r)a=s.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none";else{o=u.stateNode;var f=u.memoizedProps.style,p=f!=null&&f.hasOwnProperty("display")?f.display:null;o.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(g){Ie(u,u.return,g)}}}else if(e.tag===6){if(t===null){u=e;try{u.stateNode.nodeValue=r?"":u.memoizedProps}catch(g){Ie(u,u.return,g)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=n.updateQueue,i!==null&&(t=i.retryQueue,t!==null&&(i.retryQueue=null,lp(n,t))));break;case 19:nn(e,n),rn(n),i&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,lp(n,i)));break;case 30:break;case 21:break;default:nn(e,n),rn(n)}}function rn(n){var e=n.flags;if(e&2){try{for(var t,i=n.return;i!==null;){if(H0(i)){t=i;break}i=i.return}if(t==null)throw Error(L(160));switch(t.tag){case 27:var r=t.stateNode,s=ap(n);Ad(n,s,r);break;case 5:var a=t.stateNode;t.flags&32&&(io(a,""),t.flags&=-33);var o=ap(n);Ad(n,o,a);break;case 3:case 4:var u=t.stateNode.containerInfo,c=ap(n);mg(n,c,u);break;default:throw Error(L(161))}}catch(d){Ie(n,n.return,d)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function X0(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;X0(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function Xi(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)K0(n,e.alternate,e),e=e.sibling}function cs(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:Vr(4,e,e.return),cs(e);break;case 1:Jn(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&q0(e,e.return,t),cs(e);break;case 27:ru(e.stateNode);case 26:case 5:Jn(e,e.return),cs(e);break;case 22:e.memoizedState===null&&cs(e);break;case 30:cs(e);break;default:cs(e)}n=n.sibling}}function ir(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,r=n,s=e,a=s.flags;switch(s.tag){case 0:case 11:case 15:ir(r,s,t),gc(4,s);break;case 1:if(ir(r,s,t),i=s,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(c){Ie(i,i.return,c)}if(i=s,r=i.updateQueue,r!==null){var o=i.stateNode;try{var u=r.shared.hiddenCallbacks;if(u!==null)for(r.shared.hiddenCallbacks=null,r=0;r<u.length;r++)Kb(u[r],o)}catch(c){Ie(i,i.return,c)}}t&&a&64&&F0(s),eu(s,s.return);break;case 27:G0(s);case 26:case 5:ir(r,s,t),t&&i===null&&a&4&&j0(s),eu(s,s.return);break;case 12:ir(r,s,t);break;case 13:ir(r,s,t),t&&a&4&&Y0(r,s);break;case 22:s.memoizedState===null&&ir(r,s,t),eu(s,s.return);break;case 30:break;default:ir(r,s,t)}e=e.sibling}}function sy(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&dc(t))}function ay(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&dc(n))}function Hn(n,e,t,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)J0(n,e,t,i),e=e.sibling}function J0(n,e,t,i){var r=e.flags;switch(e.tag){case 0:case 11:case 15:Hn(n,e,t,i),r&2048&&gc(9,e);break;case 1:Hn(n,e,t,i);break;case 3:Hn(n,e,t,i),r&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&dc(n)));break;case 12:if(r&2048){Hn(n,e,t,i),n=e.stateNode;try{var s=e.memoizedProps,a=s.id,o=s.onPostCommit;typeof o=="function"&&o(a,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(u){Ie(e,e.return,u)}}else Hn(n,e,t,i);break;case 13:Hn(n,e,t,i);break;case 23:break;case 22:s=e.stateNode,a=e.alternate,e.memoizedState!==null?s._visibility&2?Hn(n,e,t,i):tu(n,e):s._visibility&2?Hn(n,e,t,i):(s._visibility|=2,Ta(n,e,t,i,(e.subtreeFlags&10256)!==0)),r&2048&&sy(a,e);break;case 24:Hn(n,e,t,i),r&2048&&ay(e.alternate,e);break;default:Hn(n,e,t,i)}}function Ta(n,e,t,i,r){for(r=r&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var s=n,a=e,o=t,u=i,c=a.flags;switch(a.tag){case 0:case 11:case 15:Ta(s,a,o,u,r),gc(8,a);break;case 23:break;case 22:var d=a.stateNode;a.memoizedState!==null?d._visibility&2?Ta(s,a,o,u,r):tu(s,a):(d._visibility|=2,Ta(s,a,o,u,r)),r&&c&2048&&sy(a.alternate,a);break;case 24:Ta(s,a,o,u,r),r&&c&2048&&ay(a.alternate,a);break;default:Ta(s,a,o,u,r)}e=e.sibling}}function tu(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,i=e,r=i.flags;switch(i.tag){case 22:tu(t,i),r&2048&&sy(i.alternate,i);break;case 24:tu(t,i),r&2048&&ay(i.alternate,i);break;default:tu(t,i)}e=e.sibling}}var xl=8192;function ca(n){if(n.subtreeFlags&xl)for(n=n.child;n!==null;)Z0(n),n=n.sibling}function Z0(n){switch(n.tag){case 26:ca(n),n.flags&xl&&n.memoizedState!==null&&mV(Vn,n.memoizedState,n.memoizedProps);break;case 5:ca(n);break;case 3:case 4:var e=Vn;Vn=Nd(n.stateNode.containerInfo),ca(n),Vn=e;break;case 22:n.memoizedState===null&&(e=n.alternate,e!==null&&e.memoizedState!==null?(e=xl,xl=16777216,ca(n),xl=e):ca(n));break;default:ca(n)}}function eS(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function Tl(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var i=e[t];ht=i,nS(i,n)}eS(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)tS(n),n=n.sibling}function tS(n){switch(n.tag){case 0:case 11:case 15:Tl(n),n.flags&2048&&Vr(9,n,n.return);break;case 3:Tl(n);break;case 12:Tl(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,Bh(n)):Tl(n);break;default:Tl(n)}}function Bh(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var i=e[t];ht=i,nS(i,n)}eS(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Vr(8,e,e.return),Bh(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Bh(e));break;default:Bh(e)}n=n.sibling}}function nS(n,e){for(;ht!==null;){var t=ht;switch(t.tag){case 0:case 11:case 15:Vr(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:dc(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,ht=i;else e:for(t=n;ht!==null;){i=ht;var r=i.sibling,s=i.return;if(Q0(i),i===t){ht=null;break e}if(r!==null){r.return=s,ht=r;break e}ht=s}}}var PO={getCacheForType:function(n){var e=Ot(st),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t}},NO=typeof WeakMap=="function"?WeakMap:Map,_e=0,Ae=null,se=null,ce=0,ge=0,sn=null,mr=!1,zo=!1,oy=!1,xi=0,je=0,kr=0,Cs=0,ly=0,An=0,lo=0,nu=null,Qt=null,pg=!1,uy=0,bd=1/0,Sd=null,wr=null,Et=0,Ir=null,uo=null,$a=0,gg=0,_g=null,iS=null,iu=0,yg=null;function dn(){if(_e&2&&ce!==0)return ce&-ce;if(X.T!==null){var n=ro;return n!==0?n:hy()}return mb()}function rS(){An===0&&(An=!(ce&536870912)||fe?cb():536870912);var n=Cn.current;return n!==null&&(n.flags|=32),An}function fn(n,e,t){(n===Ae&&(ge===2||ge===9)||n.cancelPendingCommit!==null)&&(co(n,0),pr(n,ce,An,!1)),oc(n,t),(!(_e&2)||n!==Ae)&&(n===Ae&&(!(_e&2)&&(Cs|=t),je===4&&pr(n,ce,An,!1)),di(n))}function sS(n,e,t){if(_e&6)throw Error(L(327));var i=!t&&(e&124)===0&&(e&n.expiredLanes)===0||ac(n,e),r=i?kO(n,e):up(n,e,!0),s=i;do{if(r===0){zo&&!i&&pr(n,e,0,!1);break}else{if(t=n.current.alternate,s&&!OO(t)){r=up(n,e,!1),s=!1;continue}if(r===2){if(s=e,n.errorRecoveryDisabledLanes&s)var a=0;else a=n.pendingLanes&-536870913,a=a!==0?a:a&536870912?536870912:0;if(a!==0){e=a;e:{var o=n;r=nu;var u=o.current.memoizedState.isDehydrated;if(u&&(co(o,a).flags|=256),a=up(o,a,!1),a!==2){if(oy&&!u){o.errorRecoveryDisabledLanes|=s,Cs|=s,r=4;break e}s=Qt,Qt=r,s!==null&&(Qt===null?Qt=s:Qt.push.apply(Qt,s))}r=a}if(s=!1,r!==2)continue}}if(r===1){co(n,0),pr(n,e,0,!0);break}e:{switch(i=n,s=r,s){case 0:case 1:throw Error(L(345));case 4:if((e&4194048)!==e)break;case 6:pr(i,e,An,!mr);break e;case 2:Qt=null;break;case 3:case 5:break;default:throw Error(L(329))}if((e&62914560)===e&&(r=uy+300-ii(),10<r)){if(pr(i,e,An,!mr),ff(i,0,!0)!==0)break e;i.timeoutHandle=AS(aw.bind(null,i,t,Qt,Sd,pg,e,An,Cs,lo,mr,s,2,-0,0),r);break e}aw(i,t,Qt,Sd,pg,e,An,Cs,lo,mr,s,0,-0,0)}}break}while(!0);di(n)}function aw(n,e,t,i,r,s,a,o,u,c,d,f,p,g){if(n.timeoutHandle=-1,f=e.subtreeFlags,(f&8192||(f&16785408)===16785408)&&(Du={stylesheets:null,count:0,unsuspend:fV},Z0(e),f=pV(),f!==null)){n.cancelPendingCommit=f(lw.bind(null,n,e,s,t,i,r,a,o,u,d,1,p,g)),pr(n,s,a,!c);return}lw(n,e,s,t,i,r,a,o,u)}function OO(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!mn(s(),r))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function pr(n,e,t,i){e&=~ly,e&=~Cs,n.suspendedLanes|=e,n.pingedLanes&=~e,i&&(n.warmLanes|=e),i=n.expirationTimes;for(var r=e;0<r;){var s=31-hn(r),a=1<<s;i[s]=-1,r&=~a}t!==0&&db(n,t,e)}function If(){return _e&6?!0:(_c(0),!1)}function cy(){if(se!==null){if(ge===0)var n=se.return;else n=se,Ai=Js=null,W_(n),Qa=null,Su=0,n=se;for(;n!==null;)z0(n.alternate,n),n=n.return;se=null}}function co(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,WO(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),cy(),Ae=n,se=t=Ci(n.current,null),ce=e,ge=0,sn=null,mr=!1,zo=ac(n,e),oy=!1,lo=An=ly=Cs=kr=je=0,Qt=nu=null,pg=!1,e&8&&(e|=e&32);var i=n.entangledLanes;if(i!==0)for(n=n.entanglements,i&=e;0<i;){var r=31-hn(i),s=1<<r;e|=n[r],i&=~s}return xi=e,_f(),t}function aS(n,e){ne=null,X.H=vd,e===fc||e===vf?(e=UT(),ge=3):e===Hb?(e=UT(),ge=4):ge=e===k0?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,sn=e,se===null&&(je=1,wd(n,In(e,n.current)))}function oS(){var n=X.H;return X.H=vd,n===null?vd:n}function lS(){var n=X.A;return X.A=PO,n}function vg(){je=4,mr||(ce&4194048)!==ce&&Cn.current!==null||(zo=!0),!(kr&134217727)&&!(Cs&134217727)||Ae===null||pr(Ae,ce,An,!1)}function up(n,e,t){var i=_e;_e|=2;var r=oS(),s=lS();(Ae!==n||ce!==e)&&(Sd=null,co(n,e)),e=!1;var a=je;e:do try{if(ge!==0&&se!==null){var o=se,u=sn;switch(ge){case 8:cy(),a=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(e=!0);var c=ge;if(ge=0,sn=null,Ba(n,o,u,c),t&&zo){a=0;break e}break;default:c=ge,ge=0,sn=null,Ba(n,o,u,c)}}VO(),a=je;break}catch(d){aS(n,d)}while(!0);return e&&n.shellSuspendCounter++,Ai=Js=null,_e=i,X.H=r,X.A=s,se===null&&(Ae=null,ce=0,_f()),a}function VO(){for(;se!==null;)uS(se)}function kO(n,e){var t=_e;_e|=2;var i=oS(),r=lS();Ae!==n||ce!==e?(Sd=null,bd=ii()+500,co(n,e)):zo=ac(n,e);e:do try{if(ge!==0&&se!==null){e=se;var s=sn;t:switch(ge){case 1:ge=0,sn=null,Ba(n,e,s,1);break;case 2:case 9:if(LT(s)){ge=0,sn=null,ow(e);break}e=function(){ge!==2&&ge!==9||Ae!==n||(ge=7),di(n)},s.then(e,e);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:LT(s)?(ge=0,sn=null,ow(e)):(ge=0,sn=null,Ba(n,e,s,7));break;case 5:var a=null;switch(se.tag){case 26:a=se.memoizedState;case 5:case 27:var o=se;if(!a||CS(a)){ge=0,sn=null;var u=o.sibling;if(u!==null)se=u;else{var c=o.return;c!==null?(se=c,Af(c)):se=null}break t}}ge=0,sn=null,Ba(n,e,s,5);break;case 6:ge=0,sn=null,Ba(n,e,s,6);break;case 8:cy(),je=6;break e;default:throw Error(L(462))}}xO();break}catch(d){aS(n,d)}while(!0);return Ai=Js=null,X.H=i,X.A=r,_e=t,se!==null?0:(Ae=null,ce=0,_f(),je)}function xO(){for(;se!==null&&!iN();)uS(se)}function uS(n){var e=B0(n.alternate,n,xi);n.memoizedProps=n.pendingProps,e===null?Af(n):se=e}function ow(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=ew(t,e,e.pendingProps,e.type,void 0,ce);break;case 11:e=ew(t,e,e.pendingProps,e.type.render,e.ref,ce);break;case 5:W_(e);default:z0(t,e),e=se=zb(e,xi),e=B0(t,e,xi)}n.memoizedProps=n.pendingProps,e===null?Af(n):se=e}function Ba(n,e,t,i){Ai=Js=null,W_(e),Qa=null,Su=0;var r=e.return;try{if(AO(n,r,e,t,ce)){je=1,wd(n,In(t,n.current)),se=null;return}}catch(s){if(r!==null)throw se=r,s;je=1,wd(n,In(t,n.current)),se=null;return}e.flags&32768?(fe||i===1?n=!0:zo||ce&536870912?n=!1:(mr=n=!0,(i===2||i===9||i===3||i===6)&&(i=Cn.current,i!==null&&i.tag===13&&(i.flags|=16384))),cS(e,n)):Af(e)}function Af(n){var e=n;do{if(e.flags&32768){cS(e,mr);return}n=e.return;var t=SO(e.alternate,e,xi);if(t!==null){se=t;return}if(e=e.sibling,e!==null){se=e;return}se=e=n}while(e!==null);je===0&&(je=5)}function cS(n,e){do{var t=RO(n.alternate,n);if(t!==null){t.flags&=32767,se=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){se=n;return}se=n=t}while(n!==null);je=6,se=null}function lw(n,e,t,i,r,s,a,o,u){n.cancelPendingCommit=null;do bf();while(Et!==0);if(_e&6)throw Error(L(327));if(e!==null){if(e===n.current)throw Error(L(177));if(s=e.lanes|e.childLanes,s|=L_,fN(n,t,s,a,o,u),n===Ae&&(se=Ae=null,ce=0),uo=e,Ir=n,$a=t,gg=s,_g=r,iS=i,e.subtreeFlags&10256||e.flags&10256?(n.callbackNode=null,n.callbackPriority=0,BO(ud,function(){return pS(),null})):(n.callbackNode=null,n.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=X.T,X.T=null,r=me.p,me.p=2,a=_e,_e|=4;try{CO(n,e,t)}finally{_e=a,me.p=r,X.T=i}}Et=1,hS(),dS(),fS()}}function hS(){if(Et===1){Et=0;var n=Ir,e=uo,t=(e.flags&13878)!==0;if(e.subtreeFlags&13878||t){t=X.T,X.T=null;var i=me.p;me.p=2;var r=_e;_e|=4;try{W0(e,n);var s=Ig,a=Ob(n.containerInfo),o=s.focusedElem,u=s.selectionRange;if(a!==o&&o&&o.ownerDocument&&Nb(o.ownerDocument.documentElement,o)){if(u!==null&&M_(o)){var c=u.start,d=u.end;if(d===void 0&&(d=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(d,o.value.length);else{var f=o.ownerDocument||document,p=f&&f.defaultView||window;if(p.getSelection){var g=p.getSelection(),R=o.textContent.length,O=Math.min(u.start,R),k=u.end===void 0?O:Math.min(u.end,R);!g.extend&&O>k&&(a=k,k=O,O=a);var w=DT(o,O),v=DT(o,k);if(w&&v&&(g.rangeCount!==1||g.anchorNode!==w.node||g.anchorOffset!==w.offset||g.focusNode!==v.node||g.focusOffset!==v.offset)){var I=f.createRange();I.setStart(w.node,w.offset),g.removeAllRanges(),O>k?(g.addRange(I),g.extend(v.node,v.offset)):(I.setEnd(v.node,v.offset),g.addRange(I))}}}}for(f=[],g=o;g=g.parentNode;)g.nodeType===1&&f.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var N=f[o];N.element.scrollLeft=N.left,N.element.scrollTop=N.top}}kd=!!wg,Ig=wg=null}finally{_e=r,me.p=i,X.T=t}}n.current=e,Et=2}}function dS(){if(Et===2){Et=0;var n=Ir,e=uo,t=(e.flags&8772)!==0;if(e.subtreeFlags&8772||t){t=X.T,X.T=null;var i=me.p;me.p=2;var r=_e;_e|=4;try{K0(n,e.alternate,e)}finally{_e=r,me.p=i,X.T=t}}Et=3}}function fS(){if(Et===4||Et===3){Et=0,rN();var n=Ir,e=uo,t=$a,i=iS;e.subtreeFlags&10256||e.flags&10256?Et=5:(Et=0,uo=Ir=null,mS(n,n.pendingLanes));var r=n.pendingLanes;if(r===0&&(wr=null),D_(t),e=e.stateNode,cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(sc,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=X.T,r=me.p,me.p=2,X.T=null;try{for(var s=n.onRecoverableError,a=0;a<i.length;a++){var o=i[a];s(o.value,{componentStack:o.stack})}}finally{X.T=e,me.p=r}}$a&3&&bf(),di(n),r=n.pendingLanes,t&4194090&&r&42?n===yg?iu++:(iu=0,yg=n):iu=0,_c(0)}}function mS(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,dc(e)))}function bf(n){return hS(),dS(),fS(),pS()}function pS(){if(Et!==5)return!1;var n=Ir,e=gg;gg=0;var t=D_($a),i=X.T,r=me.p;try{me.p=32>t?32:t,X.T=null,t=_g,_g=null;var s=Ir,a=$a;if(Et=0,uo=Ir=null,$a=0,_e&6)throw Error(L(331));var o=_e;if(_e|=4,tS(s.current),J0(s,s.current,a,t),_e=o,_c(0,!1),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(sc,s)}catch{}return!0}finally{me.p=r,X.T=i,mS(n,e)}}function uw(n,e,t){e=In(t,e),e=hg(n.stateNode,e,2),n=Tr(n,e,2),n!==null&&(oc(n,2),di(n))}function Ie(n,e,t){if(n.tag===3)uw(n,n,t);else for(;e!==null;){if(e.tag===3){uw(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(wr===null||!wr.has(i))){n=In(t,n),t=O0(2),i=Tr(e,t,2),i!==null&&(V0(t,i,e,n),oc(i,2),di(i));break}}e=e.return}}function cp(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new NO;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(oy=!0,r.add(t),n=MO.bind(null,n,e,t),e.then(n,n))}function MO(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,Ae===n&&(ce&t)===t&&(je===4||je===3&&(ce&62914560)===ce&&300>ii()-uy?!(_e&2)&&co(n,0):ly|=t,lo===ce&&(lo=0)),di(n)}function gS(n,e){e===0&&(e=hb()),n=Bo(n,e),n!==null&&(oc(n,e),di(n))}function LO(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),gS(n,t)}function UO(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;case 22:i=n.stateNode._retryCache;break;default:throw Error(L(314))}i!==null&&i.delete(e),gS(n,t)}function BO(n,e){return R_(n,e)}var Rd=null,wa=null,Eg=!1,Cd=!1,hp=!1,Ds=0;function di(n){n!==wa&&n.next===null&&(wa===null?Rd=wa=n:wa=wa.next=n),Cd=!0,Eg||(Eg=!0,FO())}function _c(n,e){if(!hp&&Cd){hp=!0;do for(var t=!1,i=Rd;i!==null;){if(n!==0){var r=i.pendingLanes;if(r===0)var s=0;else{var a=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-hn(42|n)+1)-1,s&=r&~(a&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(t=!0,cw(i,s))}else s=ce,s=ff(i,i===Ae?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||ac(i,s)||(t=!0,cw(i,s));i=i.next}while(t);hp=!1}}function zO(){_S()}function _S(){Cd=Eg=!1;var n=0;Ds!==0&&(YO()&&(n=Ds),Ds=0);for(var e=ii(),t=null,i=Rd;i!==null;){var r=i.next,s=yS(i,e);s===0?(i.next=null,t===null?Rd=r:t.next=r,r===null&&(wa=t)):(t=i,(n!==0||s&3)&&(Cd=!0)),i=r}_c(n)}function yS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes&-62914561;0<s;){var a=31-hn(s),o=1<<a,u=r[a];u===-1?(!(o&t)||o&i)&&(r[a]=dN(o,e)):u<=e&&(n.expiredLanes|=o),s&=~o}if(e=Ae,t=ce,t=ff(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),i=n.callbackNode,t===0||n===e&&(ge===2||ge===9)||n.cancelPendingCommit!==null)return i!==null&&i!==null&&Lm(i),n.callbackNode=null,n.callbackPriority=0;if(!(t&3)||ac(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(i!==null&&Lm(i),D_(t)){case 2:case 8:t=lb;break;case 32:t=ud;break;case 268435456:t=ub;break;default:t=ud}return i=vS.bind(null,n),t=R_(t,i),n.callbackPriority=e,n.callbackNode=t,e}return i!==null&&i!==null&&Lm(i),n.callbackPriority=2,n.callbackNode=null,2}function vS(n,e){if(Et!==0&&Et!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(bf()&&n.callbackNode!==t)return null;var i=ce;return i=ff(n,n===Ae?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),i===0?null:(sS(n,i,e),yS(n,ii()),n.callbackNode!=null&&n.callbackNode===t?vS.bind(null,n):null)}function cw(n,e){if(bf())return null;sS(n,e,!0)}function FO(){XO(function(){_e&6?R_(ob,zO):_S()})}function hy(){return Ds===0&&(Ds=cb()),Ds}function hw(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Nh(""+n)}function dw(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function qO(n,e,t,i,r){if(e==="submit"&&t&&t.stateNode===r){var s=hw((r[Jt]||null).action),a=i.submitter;a&&(e=(e=a[Jt]||null)?hw(e.formAction):a.getAttribute("formAction"),e!==null&&(s=e,a=null));var o=new mf("action","action",null,i,r);n.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ds!==0){var u=a?dw(r,a):new FormData(r);ug(t,{pending:!0,data:u,method:r.method,action:s},null,u)}}else typeof s=="function"&&(o.preventDefault(),u=a?dw(r,a):new FormData(r),ug(t,{pending:!0,data:u,method:r.method,action:s},s,u))},currentTarget:r}]})}}for(var dp=0;dp<Xp.length;dp++){var fp=Xp[dp],jO=fp.toLowerCase(),HO=fp[0].toUpperCase()+fp.slice(1);qn(jO,"on"+HO)}qn(kb,"onAnimationEnd");qn(xb,"onAnimationIteration");qn(Mb,"onAnimationStart");qn("dblclick","onDoubleClick");qn("focusin","onFocus");qn("focusout","onBlur");qn(oO,"onTransitionRun");qn(lO,"onTransitionStart");qn(uO,"onTransitionCancel");qn(Lb,"onTransitionEnd");no("onMouseEnter",["mouseout","mouseover"]);no("onMouseLeave",["mouseout","mouseover"]);no("onPointerEnter",["pointerout","pointerover"]);no("onPointerLeave",["pointerout","pointerover"]);Ys("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ys("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ys("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ys("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ys("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ys("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ru="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GO=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ru));function ES(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],u=o.instance,c=o.currentTarget;if(o=o.listener,u!==s&&r.isPropagationStopped())break e;s=o,r.currentTarget=c;try{s(r)}catch(d){Td(d)}r.currentTarget=null,s=u}else for(a=0;a<i.length;a++){if(o=i[a],u=o.instance,c=o.currentTarget,o=o.listener,u!==s&&r.isPropagationStopped())break e;s=o,r.currentTarget=c;try{s(r)}catch(d){Td(d)}r.currentTarget=null,s=u}}}}function ie(n,e){var t=e[Hp];t===void 0&&(t=e[Hp]=new Set);var i=n+"__bubble";t.has(i)||(TS(e,n,2,!1),t.add(i))}function mp(n,e,t){var i=0;e&&(i|=4),TS(t,n,i,e)}var yh="_reactListening"+Math.random().toString(36).slice(2);function dy(n){if(!n[yh]){n[yh]=!0,pb.forEach(function(t){t!=="selectionchange"&&(GO.has(t)||mp(t,!1,n),mp(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[yh]||(e[yh]=!0,mp("selectionchange",!1,e))}}function TS(n,e,t,i){switch(VS(e)){case 2:var r=yV;break;case 8:r=vV;break;default:r=gy}t=r.bind(null,e,t,n),r=void 0,!$p||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function pp(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r)break;if(a===4)for(a=i.return;a!==null;){var u=a.tag;if((u===3||u===4)&&a.stateNode.containerInfo===r)return;a=a.return}for(;o!==null;){if(a=Pa(o),a===null)return;if(u=a.tag,u===5||u===6||u===26||u===27){i=s=a;continue e}o=o.parentNode}}i=i.return}Ib(function(){var c=s,d=O_(t),f=[];e:{var p=Ub.get(n);if(p!==void 0){var g=mf,R=n;switch(n){case"keypress":if(Vh(t)===0)break e;case"keydown":case"keyup":g=BN;break;case"focusin":R="focus",g=Gm;break;case"focusout":R="blur",g=Gm;break;case"beforeblur":case"afterblur":g=Gm;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=vT;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=RN;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=qN;break;case kb:case xb:case Mb:g=PN;break;case Lb:g=HN;break;case"scroll":case"scrollend":g=bN;break;case"wheel":g=KN;break;case"copy":case"cut":case"paste":g=ON;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=TT;break;case"toggle":case"beforetoggle":g=$N}var O=(e&4)!==0,k=!O&&(n==="scroll"||n==="scrollend"),w=O?p!==null?p+"Capture":null:p;O=[];for(var v=c,I;v!==null;){var N=v;if(I=N.stateNode,N=N.tag,N!==5&&N!==26&&N!==27||I===null||w===null||(N=Tu(v,w),N!=null&&O.push(Cu(v,N,I))),k)break;v=v.return}0<O.length&&(p=new g(p,R,null,t,d),f.push({event:p,listeners:O}))}}if(!(e&7)){e:{if(p=n==="mouseover"||n==="pointerover",g=n==="mouseout"||n==="pointerout",p&&t!==Qp&&(R=t.relatedTarget||t.fromElement)&&(Pa(R)||R[Lo]))break e;if((g||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,g?(R=t.relatedTarget||t.toElement,g=c,R=R?Pa(R):null,R!==null&&(k=rc(R),O=R.tag,R!==k||O!==5&&O!==27&&O!==6)&&(R=null)):(g=null,R=c),g!==R)){if(O=vT,N="onMouseLeave",w="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(O=TT,N="onPointerLeave",w="onPointerEnter",v="pointer"),k=g==null?p:kl(g),I=R==null?p:kl(R),p=new O(N,v+"leave",g,t,d),p.target=k,p.relatedTarget=I,N=null,Pa(d)===c&&(O=new O(w,v+"enter",R,t,d),O.target=I,O.relatedTarget=k,N=O),k=N,g&&R)t:{for(O=g,w=R,v=0,I=O;I;I=ha(I))v++;for(I=0,N=w;N;N=ha(N))I++;for(;0<v-I;)O=ha(O),v--;for(;0<I-v;)w=ha(w),I--;for(;v--;){if(O===w||w!==null&&O===w.alternate)break t;O=ha(O),w=ha(w)}O=null}else O=null;g!==null&&fw(f,p,g,O,!1),R!==null&&k!==null&&fw(f,k,R,O,!0)}}e:{if(p=c?kl(c):window,g=p.nodeName&&p.nodeName.toLowerCase(),g==="select"||g==="input"&&p.type==="file")var B=bT;else if(AT(p))if(Db)B=rO;else{B=nO;var F=tO}else g=p.nodeName,!g||g.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?c&&N_(c.elementType)&&(B=bT):B=iO;if(B&&(B=B(n,c))){Cb(f,B,t,d);break e}F&&F(n,p,c),n==="focusout"&&c&&p.type==="number"&&c.memoizedProps.value!=null&&Kp(p,"number",p.value)}switch(F=c?kl(c):window,n){case"focusin":(AT(F)||F.contentEditable==="true")&&(Va=F,Yp=c,Ql=null);break;case"focusout":Ql=Yp=Va=null;break;case"mousedown":Wp=!0;break;case"contextmenu":case"mouseup":case"dragend":Wp=!1,PT(f,t,d);break;case"selectionchange":if(aO)break;case"keydown":case"keyup":PT(f,t,d)}var E;if(x_)e:{switch(n){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Oa?Sb(n,t)&&(y="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(y="onCompositionStart");y&&(bb&&t.locale!=="ko"&&(Oa||y!=="onCompositionStart"?y==="onCompositionEnd"&&Oa&&(E=Ab()):(fr=d,V_="value"in fr?fr.value:fr.textContent,Oa=!0)),F=Dd(c,y),0<F.length&&(y=new ET(y,n,null,t,d),f.push({event:y,listeners:F}),E?y.data=E:(E=Rb(t),E!==null&&(y.data=E)))),(E=WN?XN(n,t):JN(n,t))&&(y=Dd(c,"onBeforeInput"),0<y.length&&(F=new ET("onBeforeInput","beforeinput",null,t,d),f.push({event:F,listeners:y}),F.data=E)),qO(f,n,c,t,d)}ES(f,e)})}function Cu(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Dd(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||s===null||(r=Tu(n,t),r!=null&&i.unshift(Cu(n,r,s)),r=Tu(n,e),r!=null&&i.push(Cu(n,r,s))),n.tag===3)return i;n=n.return}return[]}function ha(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function fw(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,u=o.alternate,c=o.stateNode;if(o=o.tag,u!==null&&u===i)break;o!==5&&o!==26&&o!==27||c===null||(u=c,r?(c=Tu(t,s),c!=null&&a.unshift(Cu(t,c,u))):r||(c=Tu(t,s),c!=null&&a.push(Cu(t,c,u)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var KO=/\r\n?/g,QO=/\u0000|\uFFFD/g;function mw(n){return(typeof n=="string"?n:""+n).replace(KO,`
`).replace(QO,"")}function wS(n,e){return e=mw(e),mw(n)===e}function Sf(){}function Ee(n,e,t,i,r,s){switch(t){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||io(n,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&io(n,""+i);break;case"className":hh(n,"class",i);break;case"tabIndex":hh(n,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":hh(n,t,i);break;case"style":wb(n,i,s);break;case"data":if(e!=="object"){hh(n,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){n.removeAttribute(t);break}i=Nh(""+i),n.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(t==="formAction"?(e!=="input"&&Ee(n,e,"name",r.name,r,null),Ee(n,e,"formEncType",r.formEncType,r,null),Ee(n,e,"formMethod",r.formMethod,r,null),Ee(n,e,"formTarget",r.formTarget,r,null)):(Ee(n,e,"encType",r.encType,r,null),Ee(n,e,"method",r.method,r,null),Ee(n,e,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){n.removeAttribute(t);break}i=Nh(""+i),n.setAttribute(t,i);break;case"onClick":i!=null&&(n.onclick=Sf);break;case"onScroll":i!=null&&ie("scroll",n);break;case"onScrollEnd":i!=null&&ie("scrollend",n);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(L(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(L(60));n.innerHTML=t}}break;case"multiple":n.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":n.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){n.removeAttribute("xlink:href");break}t=Nh(""+i),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,""+i):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":i===!0?n.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,i):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?n.setAttribute(t,i):n.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?n.removeAttribute(t):n.setAttribute(t,i);break;case"popover":ie("beforetoggle",n),ie("toggle",n),Ph(n,"popover",i);break;case"xlinkActuate":_i(n,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":_i(n,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":_i(n,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":_i(n,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":_i(n,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":_i(n,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":_i(n,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":_i(n,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":_i(n,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ph(n,"is",i);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=IN.get(t)||t,Ph(n,t,i))}}function Tg(n,e,t,i,r,s){switch(t){case"style":wb(n,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(L(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(L(60));n.innerHTML=t}}break;case"children":typeof i=="string"?io(n,i):(typeof i=="number"||typeof i=="bigint")&&io(n,""+i);break;case"onScroll":i!=null&&ie("scroll",n);break;case"onScrollEnd":i!=null&&ie("scrollend",n);break;case"onClick":i!=null&&(n.onclick=Sf);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gb.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),e=t.slice(2,r?t.length-7:void 0),s=n[Jt]||null,s=s!=null?s[t]:null,typeof s=="function"&&n.removeEventListener(e,s,r),typeof i=="function")){typeof s!="function"&&s!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,i,r);break e}t in n?n[t]=i:i===!0?n.setAttribute(t,""):Ph(n,t,i)}}}function wt(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",n),ie("load",n);var i=!1,r=!1,s;for(s in t)if(t.hasOwnProperty(s)){var a=t[s];if(a!=null)switch(s){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(L(137,e));default:Ee(n,e,s,a,t,null)}}r&&Ee(n,e,"srcSet",t.srcSet,t,null),i&&Ee(n,e,"src",t.src,t,null);return;case"input":ie("invalid",n);var o=s=a=r=null,u=null,c=null;for(i in t)if(t.hasOwnProperty(i)){var d=t[i];if(d!=null)switch(i){case"name":r=d;break;case"type":a=d;break;case"checked":u=d;break;case"defaultChecked":c=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(L(137,e));break;default:Ee(n,e,i,d,t,null)}}vb(n,s,o,u,c,a,r,!1),cd(n);return;case"select":ie("invalid",n),i=a=s=null;for(r in t)if(t.hasOwnProperty(r)&&(o=t[r],o!=null))switch(r){case"value":s=o;break;case"defaultValue":a=o;break;case"multiple":i=o;default:Ee(n,e,r,o,t,null)}e=s,t=a,n.multiple=!!i,e!=null?qa(n,!!i,e,!1):t!=null&&qa(n,!!i,t,!0);return;case"textarea":ie("invalid",n),s=r=i=null;for(a in t)if(t.hasOwnProperty(a)&&(o=t[a],o!=null))switch(a){case"value":i=o;break;case"defaultValue":r=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(L(91));break;default:Ee(n,e,a,o,t,null)}Tb(n,i,r,s),cd(n);return;case"option":for(u in t)if(t.hasOwnProperty(u)&&(i=t[u],i!=null))switch(u){case"selected":n.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ee(n,e,u,i,t,null)}return;case"dialog":ie("beforetoggle",n),ie("toggle",n),ie("cancel",n),ie("close",n);break;case"iframe":case"object":ie("load",n);break;case"video":case"audio":for(i=0;i<Ru.length;i++)ie(Ru[i],n);break;case"image":ie("error",n),ie("load",n);break;case"details":ie("toggle",n);break;case"embed":case"source":case"link":ie("error",n),ie("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in t)if(t.hasOwnProperty(c)&&(i=t[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(L(137,e));default:Ee(n,e,c,i,t,null)}return;default:if(N_(e)){for(d in t)t.hasOwnProperty(d)&&(i=t[d],i!==void 0&&Tg(n,e,d,i,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(i=t[o],i!=null&&Ee(n,e,o,i,t,null))}function $O(n,e,t,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,s=null,a=null,o=null,u=null,c=null,d=null;for(g in t){var f=t[g];if(t.hasOwnProperty(g)&&f!=null)switch(g){case"checked":break;case"value":break;case"defaultValue":u=f;default:i.hasOwnProperty(g)||Ee(n,e,g,null,i,f)}}for(var p in i){var g=i[p];if(f=t[p],i.hasOwnProperty(p)&&(g!=null||f!=null))switch(p){case"type":s=g;break;case"name":r=g;break;case"checked":c=g;break;case"defaultChecked":d=g;break;case"value":a=g;break;case"defaultValue":o=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(L(137,e));break;default:g!==f&&Ee(n,e,p,g,i,f)}}Gp(n,a,o,u,c,d,s,r);return;case"select":g=a=o=p=null;for(s in t)if(u=t[s],t.hasOwnProperty(s)&&u!=null)switch(s){case"value":break;case"multiple":g=u;default:i.hasOwnProperty(s)||Ee(n,e,s,null,i,u)}for(r in i)if(s=i[r],u=t[r],i.hasOwnProperty(r)&&(s!=null||u!=null))switch(r){case"value":p=s;break;case"defaultValue":o=s;break;case"multiple":a=s;default:s!==u&&Ee(n,e,r,s,i,u)}e=o,t=a,i=g,p!=null?qa(n,!!t,p,!1):!!i!=!!t&&(e!=null?qa(n,!!t,e,!0):qa(n,!!t,t?[]:"",!1));return;case"textarea":g=p=null;for(o in t)if(r=t[o],t.hasOwnProperty(o)&&r!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(n,e,o,null,i,r)}for(a in i)if(r=i[a],s=t[a],i.hasOwnProperty(a)&&(r!=null||s!=null))switch(a){case"value":p=r;break;case"defaultValue":g=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(L(91));break;default:r!==s&&Ee(n,e,a,r,i,s)}Eb(n,p,g);return;case"option":for(var R in t)if(p=t[R],t.hasOwnProperty(R)&&p!=null&&!i.hasOwnProperty(R))switch(R){case"selected":n.selected=!1;break;default:Ee(n,e,R,null,i,p)}for(u in i)if(p=i[u],g=t[u],i.hasOwnProperty(u)&&p!==g&&(p!=null||g!=null))switch(u){case"selected":n.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Ee(n,e,u,p,i,g)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var O in t)p=t[O],t.hasOwnProperty(O)&&p!=null&&!i.hasOwnProperty(O)&&Ee(n,e,O,null,i,p);for(c in i)if(p=i[c],g=t[c],i.hasOwnProperty(c)&&p!==g&&(p!=null||g!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(L(137,e));break;default:Ee(n,e,c,p,i,g)}return;default:if(N_(e)){for(var k in t)p=t[k],t.hasOwnProperty(k)&&p!==void 0&&!i.hasOwnProperty(k)&&Tg(n,e,k,void 0,i,p);for(d in i)p=i[d],g=t[d],!i.hasOwnProperty(d)||p===g||p===void 0&&g===void 0||Tg(n,e,d,p,i,g);return}}for(var w in t)p=t[w],t.hasOwnProperty(w)&&p!=null&&!i.hasOwnProperty(w)&&Ee(n,e,w,null,i,p);for(f in i)p=i[f],g=t[f],!i.hasOwnProperty(f)||p===g||p==null&&g==null||Ee(n,e,f,p,i,g)}var wg=null,Ig=null;function Pd(n){return n.nodeType===9?n:n.ownerDocument}function pw(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function IS(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Ag(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gp=null;function YO(){var n=window.event;return n&&n.type==="popstate"?n===gp?!1:(gp=n,!0):(gp=null,!1)}var AS=typeof setTimeout=="function"?setTimeout:void 0,WO=typeof clearTimeout=="function"?clearTimeout:void 0,gw=typeof Promise=="function"?Promise:void 0,XO=typeof queueMicrotask=="function"?queueMicrotask:typeof gw<"u"?function(n){return gw.resolve(null).then(n).catch(JO)}:AS;function JO(n){setTimeout(function(){throw n})}function $r(n){return n==="head"}function _w(n,e){var t=e,i=0,r=0;do{var s=t.nextSibling;if(n.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(0<i&&8>i){t=i;var a=n.ownerDocument;if(t&1&&ru(a.documentElement),t&2&&ru(a.body),t&4)for(t=a.head,ru(t),a=t.firstChild;a;){var o=a.nextSibling,u=a.nodeName;a[lc]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&a.rel.toLowerCase()==="stylesheet"||t.removeChild(a),a=o}}if(r===0){n.removeChild(s),Vu(e);return}r--}else t==="$"||t==="$?"||t==="$!"?r++:i=t.charCodeAt(0)-48;else i=0;t=s}while(t);Vu(e)}function bg(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":bg(t),P_(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function ZO(n,e,t,i){for(;n.nodeType===1;){var r=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(i){if(!n[lc])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(s=n.getAttribute("rel"),s==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(s!==r.rel||n.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||n.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||n.getAttribute("title")!==(r.title==null?null:r.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(s=n.getAttribute("src"),(s!==(r.src==null?null:r.src)||n.getAttribute("type")!==(r.type==null?null:r.type)||n.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&s&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var s=r.name==null?null:""+r.name;if(r.type==="hidden"&&n.getAttribute("name")===s)return n}else return n;if(n=Ln(n.nextSibling),n===null)break}return null}function eV(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=Ln(n.nextSibling),n===null))return null;return n}function Sg(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState==="complete"}function tV(n,e){var t=n.ownerDocument;if(n.data!=="$?"||t.readyState==="complete")e();else{var i=function(){e(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),n._reactRetry=i}}function Ln(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return n}var Rg=null;function yw(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}function bS(n,e,t){switch(e=Pd(t),n){case"html":if(n=e.documentElement,!n)throw Error(L(452));return n;case"head":if(n=e.head,!n)throw Error(L(453));return n;case"body":if(n=e.body,!n)throw Error(L(454));return n;default:throw Error(L(451))}}function ru(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);P_(n)}var Dn=new Map,vw=new Set;function Nd(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var zi=me.d;me.d={f:nV,r:iV,D:rV,C:sV,L:aV,m:oV,X:uV,S:lV,M:cV};function nV(){var n=zi.f(),e=If();return n||e}function iV(n){var e=Uo(n);e!==null&&e.tag===5&&e.type==="form"?y0(e):zi.r(n)}var Fo=typeof document>"u"?null:document;function SS(n,e,t){var i=Fo;if(i&&typeof e=="string"&&e){var r=wn(e);r='link[rel="'+n+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),vw.has(r)||(vw.add(r),n={rel:n,crossOrigin:t,href:e},i.querySelector(r)===null&&(e=i.createElement("link"),wt(e,"link",n),ft(e),i.head.appendChild(e)))}}function rV(n){zi.D(n),SS("dns-prefetch",n,null)}function sV(n,e){zi.C(n,e),SS("preconnect",n,e)}function aV(n,e,t){zi.L(n,e,t);var i=Fo;if(i&&n&&e){var r='link[rel="preload"][as="'+wn(e)+'"]';e==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+wn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+wn(t.imageSizes)+'"]')):r+='[href="'+wn(n)+'"]';var s=r;switch(e){case"style":s=ho(n);break;case"script":s=qo(n)}Dn.has(s)||(n=Pe({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),Dn.set(s,n),i.querySelector(r)!==null||e==="style"&&i.querySelector(yc(s))||e==="script"&&i.querySelector(vc(s))||(e=i.createElement("link"),wt(e,"link",n),ft(e),i.head.appendChild(e)))}}function oV(n,e){zi.m(n,e);var t=Fo;if(t&&n){var i=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+wn(i)+'"][href="'+wn(n)+'"]',s=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=qo(n)}if(!Dn.has(s)&&(n=Pe({rel:"modulepreload",href:n},e),Dn.set(s,n),t.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(vc(s)))return}i=t.createElement("link"),wt(i,"link",n),ft(i),t.head.appendChild(i)}}}function lV(n,e,t){zi.S(n,e,t);var i=Fo;if(i&&n){var r=Fa(i).hoistableStyles,s=ho(n);e=e||"default";var a=r.get(s);if(!a){var o={loading:0,preload:null};if(a=i.querySelector(yc(s)))o.loading=5;else{n=Pe({rel:"stylesheet",href:n,"data-precedence":e},t),(t=Dn.get(s))&&fy(n,t);var u=a=i.createElement("link");ft(u),wt(u,"link",n),u._p=new Promise(function(c,d){u.onload=c,u.onerror=d}),u.addEventListener("load",function(){o.loading|=1}),u.addEventListener("error",function(){o.loading|=2}),o.loading|=4,zh(a,e,i)}a={type:"stylesheet",instance:a,count:1,state:o},r.set(s,a)}}}function uV(n,e){zi.X(n,e);var t=Fo;if(t&&n){var i=Fa(t).hoistableScripts,r=qo(n),s=i.get(r);s||(s=t.querySelector(vc(r)),s||(n=Pe({src:n,async:!0},e),(e=Dn.get(r))&&my(n,e),s=t.createElement("script"),ft(s),wt(s,"link",n),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function cV(n,e){zi.M(n,e);var t=Fo;if(t&&n){var i=Fa(t).hoistableScripts,r=qo(n),s=i.get(r);s||(s=t.querySelector(vc(r)),s||(n=Pe({src:n,async:!0,type:"module"},e),(e=Dn.get(r))&&my(n,e),s=t.createElement("script"),ft(s),wt(s,"link",n),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function Ew(n,e,t,i){var r=(r=vr.current)?Nd(r):null;if(!r)throw Error(L(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=ho(t.href),t=Fa(r).hoistableStyles,i=t.get(e),i||(i={type:"style",instance:null,count:0,state:null},t.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=ho(t.href);var s=Fa(r).hoistableStyles,a=s.get(n);if(a||(r=r.ownerDocument||r,a={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(n,a),(s=r.querySelector(yc(n)))&&!s._p&&(a.instance=s,a.state.loading=5),Dn.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Dn.set(n,t),s||hV(r,n,t,a.state))),e&&i===null)throw Error(L(528,""));return a}if(e&&i!==null)throw Error(L(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=qo(t),t=Fa(r).hoistableScripts,i=t.get(e),i||(i={type:"script",instance:null,count:0,state:null},t.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(L(444,n))}}function ho(n){return'href="'+wn(n)+'"'}function yc(n){return'link[rel="stylesheet"]['+n+"]"}function RS(n){return Pe({},n,{"data-precedence":n.precedence,precedence:null})}function hV(n,e,t,i){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=n.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),wt(e,"link",t),ft(e),n.head.appendChild(e))}function qo(n){return'[src="'+wn(n)+'"]'}function vc(n){return"script[async]"+n}function Tw(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var i=n.querySelector('style[data-href~="'+wn(t.href)+'"]');if(i)return e.instance=i,ft(i),i;var r=Pe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(n.ownerDocument||n).createElement("style"),ft(i),wt(i,"style",r),zh(i,t.precedence,n),e.instance=i;case"stylesheet":r=ho(t.href);var s=n.querySelector(yc(r));if(s)return e.state.loading|=4,e.instance=s,ft(s),s;i=RS(t),(r=Dn.get(r))&&fy(i,r),s=(n.ownerDocument||n).createElement("link"),ft(s);var a=s;return a._p=new Promise(function(o,u){a.onload=o,a.onerror=u}),wt(s,"link",i),e.state.loading|=4,zh(s,t.precedence,n),e.instance=s;case"script":return s=qo(t.src),(r=n.querySelector(vc(s)))?(e.instance=r,ft(r),r):(i=t,(r=Dn.get(s))&&(i=Pe({},t),my(i,r)),n=n.ownerDocument||n,r=n.createElement("script"),ft(r),wt(r,"link",i),n.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(L(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,zh(i,t.precedence,n));return e.instance}function zh(n,e,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,s=r,a=0;a<i.length;a++){var o=i[a];if(o.dataset.precedence===e)s=o;else if(s!==r)break}s?s.parentNode.insertBefore(n,s.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function fy(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function my(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Fh=null;function ww(n,e,t){if(Fh===null){var i=new Map,r=Fh=new Map;r.set(t,i)}else r=Fh,i=r.get(t),i||(i=new Map,r.set(t,i));if(i.has(n))return i;for(i.set(n,null),t=t.getElementsByTagName(n),r=0;r<t.length;r++){var s=t[r];if(!(s[lc]||s[Nt]||n==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var a=s.getAttribute(e)||"";a=n+a;var o=i.get(a);o?o.push(s):i.set(a,[s])}}return i}function Iw(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function dV(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function CS(n){return!(n.type==="stylesheet"&&!(n.state.loading&3))}var Du=null;function fV(){}function mV(n,e,t){if(Du===null)throw Error(L(475));var i=Du;if(e.type==="stylesheet"&&(typeof t.media!="string"||matchMedia(t.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var r=ho(t.href),s=n.querySelector(yc(r));if(s){n=s._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(i.count++,i=Od.bind(i),n.then(i,i)),e.state.loading|=4,e.instance=s,ft(s);return}s=n.ownerDocument||n,t=RS(t),(r=Dn.get(r))&&fy(t,r),s=s.createElement("link"),ft(s);var a=s;a._p=new Promise(function(o,u){a.onload=o,a.onerror=u}),wt(s,"link",t),e.instance=s}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(e,n),(n=e.state.preload)&&!(e.state.loading&3)&&(i.count++,e=Od.bind(i),n.addEventListener("load",e),n.addEventListener("error",e))}}function pV(){if(Du===null)throw Error(L(475));var n=Du;return n.stylesheets&&n.count===0&&Cg(n,n.stylesheets),0<n.count?function(e){var t=setTimeout(function(){if(n.stylesheets&&Cg(n,n.stylesheets),n.unsuspend){var i=n.unsuspend;n.unsuspend=null,i()}},6e4);return n.unsuspend=e,function(){n.unsuspend=null,clearTimeout(t)}}:null}function Od(){if(this.count--,this.count===0){if(this.stylesheets)Cg(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var Vd=null;function Cg(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Vd=new Map,e.forEach(gV,n),Vd=null,Od.call(n))}function gV(n,e){if(!(e.state.loading&4)){var t=Vd.get(n);if(t)var i=t.get(null);else{t=new Map,Vd.set(n,t);for(var r=n.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<r.length;s++){var a=r[s];(a.nodeName==="LINK"||a.getAttribute("media")!=="not all")&&(t.set(a.dataset.precedence,a),i=a)}i&&t.set(null,i)}r=e.instance,a=r.getAttribute("data-precedence"),s=t.get(a)||i,s===i&&t.set(null,r),t.set(a,r),this.count++,i=Od.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),s?s.parentNode.insertBefore(r,s.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(r,n.firstChild)),e.state.loading|=4}}var Pu={$$typeof:Ti,Provider:null,Consumer:null,_currentValue:Is,_currentValue2:Is,_threadCount:0};function _V(n,e,t,i,r,s,a,o){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Um(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Um(0),this.hiddenUpdates=Um(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=s,this.onRecoverableError=a,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function DS(n,e,t,i,r,s,a,o,u,c,d,f){return n=new _V(n,e,t,a,o,u,c,f),e=1,s===!0&&(e|=24),s=ln(3,null,null,e),n.current=s,s.stateNode=n,e=q_(),e.refCount++,n.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:t,cache:e},H_(s),n}function PS(n){return n?(n=Ma,n):Ma}function NS(n,e,t,i,r,s){r=PS(r),i.context===null?i.context=r:i.pendingContext=r,i=Er(e),i.payload={element:t},s=s===void 0?null:s,s!==null&&(i.callback=s),t=Tr(n,i,e),t!==null&&(fn(t,n,e),Wl(t,n,e))}function Aw(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function py(n,e){Aw(n,e),(n=n.alternate)&&Aw(n,e)}function OS(n){if(n.tag===13){var e=Bo(n,67108864);e!==null&&fn(e,n,67108864),py(n,67108864)}}var kd=!0;function yV(n,e,t,i){var r=X.T;X.T=null;var s=me.p;try{me.p=2,gy(n,e,t,i)}finally{me.p=s,X.T=r}}function vV(n,e,t,i){var r=X.T;X.T=null;var s=me.p;try{me.p=8,gy(n,e,t,i)}finally{me.p=s,X.T=r}}function gy(n,e,t,i){if(kd){var r=Dg(i);if(r===null)pp(n,e,i,xd,t),bw(n,i);else if(TV(r,n,e,t,i))i.stopPropagation();else if(bw(n,i),e&4&&-1<EV.indexOf(n)){for(;r!==null;){var s=Uo(r);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var a=ls(s.pendingLanes);if(a!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;a;){var u=1<<31-hn(a);o.entanglements[1]|=u,a&=~u}di(s),!(_e&6)&&(bd=ii()+500,_c(0))}}break;case 13:o=Bo(s,2),o!==null&&fn(o,s,2),If(),py(s,2)}if(s=Dg(i),s===null&&pp(n,e,i,xd,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else pp(n,e,i,null,t)}}function Dg(n){return n=O_(n),_y(n)}var xd=null;function _y(n){if(xd=null,n=Pa(n),n!==null){var e=rc(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=ib(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return xd=n,null}function VS(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sN()){case ob:return 2;case lb:return 8;case ud:case aN:return 32;case ub:return 268435456;default:return 32}default:return 32}}var Pg=!1,Ar=null,br=null,Sr=null,Nu=new Map,Ou=new Map,cr=[],EV="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bw(n,e){switch(n){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":br=null;break;case"mouseover":case"mouseout":Sr=null;break;case"pointerover":case"pointerout":Nu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ou.delete(e.pointerId)}}function wl(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Uo(e),e!==null&&OS(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function TV(n,e,t,i,r){switch(e){case"focusin":return Ar=wl(Ar,n,e,t,i,r),!0;case"dragenter":return br=wl(br,n,e,t,i,r),!0;case"mouseover":return Sr=wl(Sr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Nu.set(s,wl(Nu.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ou.set(s,wl(Ou.get(s)||null,n,e,t,i,r)),!0}return!1}function kS(n){var e=Pa(n.target);if(e!==null){var t=rc(e);if(t!==null){if(e=t.tag,e===13){if(e=ib(t),e!==null){n.blockedOn=e,mN(n.priority,function(){if(t.tag===13){var i=dn();i=C_(i);var r=Bo(t,i);r!==null&&fn(r,t,i),py(t,i)}});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function qh(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Dg(n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Qp=i,t.target.dispatchEvent(i),Qp=null}else return e=Uo(t),e!==null&&OS(e),n.blockedOn=t,!1;e.shift()}return!0}function Sw(n,e,t){qh(n)&&t.delete(e)}function wV(){Pg=!1,Ar!==null&&qh(Ar)&&(Ar=null),br!==null&&qh(br)&&(br=null),Sr!==null&&qh(Sr)&&(Sr=null),Nu.forEach(Sw),Ou.forEach(Sw)}function vh(n,e){n.blockedOn===e&&(n.blockedOn=null,Pg||(Pg=!0,lt.unstable_scheduleCallback(lt.unstable_NormalPriority,wV)))}var Eh=null;function Rw(n){Eh!==n&&(Eh=n,lt.unstable_scheduleCallback(lt.unstable_NormalPriority,function(){Eh===n&&(Eh=null);for(var e=0;e<n.length;e+=3){var t=n[e],i=n[e+1],r=n[e+2];if(typeof i!="function"){if(_y(i||t)===null)continue;break}var s=Uo(t);s!==null&&(n.splice(e,3),e-=3,ug(s,{pending:!0,data:r,method:t.method,action:i},i,r))}}))}function Vu(n){function e(u){return vh(u,n)}Ar!==null&&vh(Ar,n),br!==null&&vh(br,n),Sr!==null&&vh(Sr,n),Nu.forEach(e),Ou.forEach(e);for(var t=0;t<cr.length;t++){var i=cr[t];i.blockedOn===n&&(i.blockedOn=null)}for(;0<cr.length&&(t=cr[0],t.blockedOn===null);)kS(t),t.blockedOn===null&&cr.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var r=t[i],s=t[i+1],a=r[Jt]||null;if(typeof s=="function")a||Rw(t);else if(a){var o=null;if(s&&s.hasAttribute("formAction")){if(r=s,a=s[Jt]||null)o=a.formAction;else if(_y(r)!==null)continue}else o=a.action;typeof o=="function"?t[i+1]=o:(t.splice(i,3),i-=3),Rw(t)}}}function yy(n){this._internalRoot=n}Rf.prototype.render=yy.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(L(409));var t=e.current,i=dn();NS(t,i,n,e,null,null)};Rf.prototype.unmount=yy.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;NS(n.current,2,null,n,null,null),If(),e[Lo]=null}};function Rf(n){this._internalRoot=n}Rf.prototype.unstable_scheduleHydration=function(n){if(n){var e=mb();n={blockedOn:null,target:n,priority:e};for(var t=0;t<cr.length&&e!==0&&e<cr[t].priority;t++);cr.splice(t,0,n),t===0&&kS(n)}};var Cw=tb.version;if(Cw!=="19.1.4")throw Error(L(527,Cw,"19.1.4"));me.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(L(188)):(n=Object.keys(n).join(","),Error(L(268,n)));return n=JP(e),n=n!==null?rb(n):null,n=n===null?null:n.stateNode,n};var IV={bundleType:0,version:"19.1.4",rendererPackageName:"react-dom",currentDispatcherRef:X,reconcilerVersion:"19.1.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Th=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Th.isDisabled&&Th.supportsFiber)try{sc=Th.inject(IV),cn=Th}catch{}}hf.createRoot=function(n,e){if(!nb(n))throw Error(L(299));var t=!1,i="",r=D0,s=P0,a=N0,o=null;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(a=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(o=e.unstable_transitionCallbacks)),e=DS(n,1,!1,null,null,t,i,r,s,a,o,null),n[Lo]=e.current,dy(n),new yy(e)};hf.hydrateRoot=function(n,e,t){if(!nb(n))throw Error(L(299));var i=!1,r="",s=D0,a=P0,o=N0,u=null,c=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(u=t.unstable_transitionCallbacks),t.formState!==void 0&&(c=t.formState)),e=DS(n,1,!0,e,t??null,i,r,s,a,o,u,c),e.context=PS(null),t=e.current,i=dn(),i=C_(i),r=Er(i),r.callback=null,Tr(t,r,i),t=i,e.current.lanes=t,oc(e,t),di(e),n[Lo]=e.current,dy(n),new Rf(e)};hf.version="19.1.4";function xS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xS)}catch(n){console.error(n)}}xS(),YA.exports=hf;var AV=YA.exports;const bV=()=>{};var Dw={};/**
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
 */const MS=function(n){const e=[];let t=0;for(let i=0;i<n.length;i++){let r=n.charCodeAt(i);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},SV=function(n){const e=[];let t=0,i=0;for(;t<n.length;){const r=n[t++];if(r<128)e[i++]=String.fromCharCode(r);else if(r>191&&r<224){const s=n[t++];e[i++]=String.fromCharCode((r&31)<<6|s&63)}else if(r>239&&r<365){const s=n[t++],a=n[t++],o=n[t++],u=((r&7)<<18|(s&63)<<12|(a&63)<<6|o&63)-65536;e[i++]=String.fromCharCode(55296+(u>>10)),e[i++]=String.fromCharCode(56320+(u&1023))}else{const s=n[t++],a=n[t++];e[i++]=String.fromCharCode((r&15)<<12|(s&63)<<6|a&63)}}return e.join("")},LS={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let r=0;r<n.length;r+=3){const s=n[r],a=r+1<n.length,o=a?n[r+1]:0,u=r+2<n.length,c=u?n[r+2]:0,d=s>>2,f=(s&3)<<4|o>>4;let p=(o&15)<<2|c>>6,g=c&63;u||(g=64,a||(p=64)),i.push(t[d],t[f],t[p],t[g])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(MS(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):SV(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let r=0;r<n.length;){const s=t[n.charAt(r++)],o=r<n.length?t[n.charAt(r)]:0;++r;const c=r<n.length?t[n.charAt(r)]:64;++r;const f=r<n.length?t[n.charAt(r)]:64;if(++r,s==null||o==null||c==null||f==null)throw new RV;const p=s<<2|o>>4;if(i.push(p),c!==64){const g=o<<4&240|c>>2;if(i.push(g),f!==64){const R=c<<6&192|f;i.push(R)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class RV extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const CV=function(n){const e=MS(n);return LS.encodeByteArray(e,!0)},Md=function(n){return CV(n).replace(/\./g,"")},vy=function(n){try{return LS.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Ld(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!DV(t)||(n[t]=Ld(n[t],e[t]));return n}function DV(n){return n!=="__proto__"}/**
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
 */function Ey(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof globalThis<"u")return globalThis;throw new Error("Unable to locate global object.")}/**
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
 */const PV=()=>Ey().__FIREBASE_DEFAULTS__,NV=()=>{if(typeof process>"u"||typeof Dw>"u")return;const n=Dw.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},OV=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&vy(n[1]);return e&&JSON.parse(e)},Ty=()=>{try{return bV()||PV()||NV()||OV()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},US=()=>{var n;return(n=Ty())===null||n===void 0?void 0:n.config},VV=n=>{var e;return(e=Ty())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class kV{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}}/**
 * @license
 * Copyright 2025 Google LLC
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
 */function jo(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function BS(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function xV(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},i=e||"demo-project",r=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${i}`,aud:i,iat:r,exp:r+3600,auth_time:r,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Md(JSON.stringify(t)),Md(JSON.stringify(a)),""].join(".")}const su={};function MV(){const n={prod:[],emulator:[]};for(const e of Object.keys(su))su[e]?n.emulator.push(e):n.prod.push(e);return n}function LV(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Pw=!1;function zS(n,e){if(typeof window>"u"||typeof document>"u"||!jo(window.location.host)||su[n]===e||su[n]||Pw)return;su[n]=e;function t(p){return`__firebase__banner__${p}`}const i="__firebase__banner",s=MV().prod.length>0;function a(){const p=document.getElementById(i);p&&p.remove()}function o(p){p.style.display="flex",p.style.background="#7faaf0",p.style.position="fixed",p.style.bottom="5px",p.style.left="5px",p.style.padding=".5em",p.style.borderRadius="5px",p.style.alignItems="center"}function u(p,g){p.setAttribute("width","24"),p.setAttribute("id",g),p.setAttribute("height","24"),p.setAttribute("viewBox","0 0 24 24"),p.setAttribute("fill","none"),p.style.marginLeft="-6px"}function c(){const p=document.createElement("span");return p.style.cursor="pointer",p.style.marginLeft="16px",p.style.fontSize="24px",p.innerHTML=" &times;",p.onclick=()=>{Pw=!0,a()},p}function d(p,g){p.setAttribute("id",g),p.innerText="Learn more",p.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",p.setAttribute("target","__blank"),p.style.paddingLeft="5px",p.style.textDecoration="underline"}function f(){const p=LV(i),g=t("text"),R=document.getElementById(g)||document.createElement("span"),O=t("learnmore"),k=document.getElementById(O)||document.createElement("a"),w=t("preprendIcon"),v=document.getElementById(w)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(p.created){const I=p.element;o(I),d(k,O);const N=c();u(v,w),I.append(v,R,k,N),document.body.appendChild(I)}s?(R.innerText="Preview backend disconnected.",v.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(v.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",g)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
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
 */function Be(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function UV(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Be())}function Cf(){var n;const e=(n=Ty())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(globalThis.process)==="[object process]"}catch{return!1}}function BV(){return typeof window<"u"||FS()}function FS(){return typeof WorkerGlobalScope<"u"&&typeof self<"u"&&self instanceof WorkerGlobalScope}function zV(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function qS(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function wy(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function jS(){const n=Be();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function HS(){return!Cf()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function GS(){return!Cf()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function ku(){try{return typeof indexedDB=="object"}catch{return!1}}function FV(){return new Promise((n,e)=>{try{let t=!0;const i="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(i);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var s;e(((s=r.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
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
 */const qV="FirebaseError";class Ft extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=qV,Object.setPrototypeOf(this,Ft.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Zs.prototype.create)}}class Zs{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){const i=t[0]||{},r=`${this.service}/${e}`,s=this.errors[e],a=s?jV(s,i):"Error",o=`${this.serviceName}: ${a} (${r}).`;return new Ft(r,o,i)}}function jV(n,e){return n.replace(HV,(t,i)=>{const r=e[i];return r!=null?String(r):`<${i}?>`})}const HV=/\{\$([^}]+)}/g;/**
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
 */function Nw(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function GV(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function xr(n,e){if(n===e)return!0;const t=Object.keys(n),i=Object.keys(e);for(const r of t){if(!i.includes(r))return!1;const s=n[r],a=e[r];if(Ow(s)&&Ow(a)){if(!xr(s,a))return!1}else if(s!==a)return!1}for(const r of i)if(!t.includes(r))return!1;return!0}function Ow(n){return n!==null&&typeof n=="object"}/**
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
 */function Ho(n){const e=[];for(const[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function za(n){const e={};return n.replace(/^\?/,"").split("&").forEach(i=>{if(i){const[r,s]=i.split("=");e[decodeURIComponent(r)]=decodeURIComponent(s)}}),e}function Ml(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function KS(n,e){const t=new KV(n,e);return t.subscribe.bind(t)}class KV{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let r;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");QV(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:i},r.next===void 0&&(r.next=_p),r.error===void 0&&(r.error=_p),r.complete===void 0&&(r.complete=_p);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function QV(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function _p(){}/**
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
 */function Y(n){return n&&n._delegate?n._delegate:n}class li{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const hs="[DEFAULT]";/**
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
 */class $V{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const i=new kV;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&i.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const i=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(WV(e))try{this.getOrInitializeService({instanceIdentifier:hs})}catch{}for(const[t,i]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:r});i.resolve(s)}catch{}}}}clearInstance(e=hs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hs){return this.instances.has(e)}getOptions(e=hs){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:i,options:t});for(const[s,a]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(s);i===o&&a.resolve(r)}return r}onInit(e,t){var i;const r=this.normalizeInstanceIdentifier(t),s=(i=this.onInitCallbacks.get(r))!==null&&i!==void 0?i:new Set;s.add(e),this.onInitCallbacks.set(r,s);const a=this.instances.get(r);return a&&e(a,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const i=this.onInitCallbacks.get(t);if(i)for(const r of i)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:YV(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=hs){return this.component?this.component.multipleInstances?e:hs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function YV(n){return n===hs?void 0:n}function WV(n){return n.instantiationMode==="EAGER"}/**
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
 */class QS{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new $V(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */const Iy=[];var re;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(re||(re={}));const $S={debug:re.DEBUG,verbose:re.VERBOSE,info:re.INFO,warn:re.WARN,error:re.ERROR,silent:re.SILENT},XV=re.INFO,JV={[re.DEBUG]:"log",[re.VERBOSE]:"log",[re.INFO]:"info",[re.WARN]:"warn",[re.ERROR]:"error"},ZV=(n,e,...t)=>{if(e<n.logLevel)return;const i=new Date().toISOString(),r=JV[e];if(r)console[r](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Df{constructor(e){this.name=e,this._logLevel=XV,this._logHandler=ZV,this._userLogHandler=null,Iy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in re))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?$S[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,re.DEBUG,...e),this._logHandler(this,re.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,re.VERBOSE,...e),this._logHandler(this,re.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,re.INFO,...e),this._logHandler(this,re.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,re.WARN,...e),this._logHandler(this,re.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,re.ERROR,...e),this._logHandler(this,re.ERROR,...e)}}function ek(n){Iy.forEach(e=>{e.setLogLevel(n)})}function tk(n,e){for(const t of Iy){let i=null;e&&e.level&&(i=$S[e.level]),n===null?t.userLogHandler=null:t.userLogHandler=(r,s,...a)=>{const o=a.map(u=>{if(u==null)return null;if(typeof u=="string")return u;if(typeof u=="number"||typeof u=="boolean")return u.toString();if(u instanceof Error)return u.message;try{return JSON.stringify(u)}catch{return null}}).filter(u=>u).join(" ");s>=(i??r.logLevel)&&n({level:re[s].toLowerCase(),message:o,args:a,type:r.name})}}}const nk=(n,e)=>e.some(t=>n instanceof t);let Vw,kw;function ik(){return Vw||(Vw=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rk(){return kw||(kw=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const YS=new WeakMap,Ng=new WeakMap,WS=new WeakMap,yp=new WeakMap,Ay=new WeakMap;function sk(n){const e=new Promise((t,i)=>{const r=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Rr(n.result)),r()},a=()=>{i(n.error),r()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&YS.set(t,n)}).catch(()=>{}),Ay.set(e,n),e}function ak(n){if(Ng.has(n))return;const e=new Promise((t,i)=>{const r=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),r()},a=()=>{i(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Ng.set(n,e)}let Og={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ng.get(n);if(e==="objectStoreNames")return n.objectStoreNames||WS.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Rr(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ok(n){Og=n(Og)}function lk(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const i=n.call(vp(this),e,...t);return WS.set(i,e.sort?e.sort():[e]),Rr(i)}:rk().includes(n)?function(...e){return n.apply(vp(this),e),Rr(YS.get(this))}:function(...e){return Rr(n.apply(vp(this),e))}}function uk(n){return typeof n=="function"?lk(n):(n instanceof IDBTransaction&&ak(n),nk(n,ik())?new Proxy(n,Og):n)}function Rr(n){if(n instanceof IDBRequest)return sk(n);if(yp.has(n))return yp.get(n);const e=uk(n);return e!==n&&(yp.set(n,e),Ay.set(e,n)),e}const vp=n=>Ay.get(n);function ck(n,e,{blocked:t,upgrade:i,blocking:r,terminated:s}={}){const a=indexedDB.open(n,e),o=Rr(a);return i&&a.addEventListener("upgradeneeded",u=>{i(Rr(a.result),u.oldVersion,u.newVersion,Rr(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),o.then(u=>{s&&u.addEventListener("close",()=>s()),r&&u.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),o}const hk=["get","getKey","getAll","getAllKeys","count"],dk=["put","add","delete","clear"],Ep=new Map;function xw(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ep.get(e))return Ep.get(e);const t=e.replace(/FromIndex$/,""),i=e!==t,r=dk.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(r||hk.includes(t)))return;const s=async function(a,...o){const u=this.transaction(a,r?"readwrite":"readonly");let c=u.store;return i&&(c=c.index(o.shift())),(await Promise.all([c[t](...o),r&&u.done]))[0]};return Ep.set(e,s),s}ok(n=>({...n,get:(e,t,i)=>xw(e,t)||n.get(e,t,i),has:(e,t)=>!!xw(e,t)||n.has(e,t)}));/**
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
 */class fk{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(mk(t)){const i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}}function mk(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ud="@firebase/app",Vg="0.13.2";/**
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
 */const Mi=new Df("@firebase/app"),pk="@firebase/app-compat",gk="@firebase/analytics-compat",_k="@firebase/analytics",yk="@firebase/app-check-compat",vk="@firebase/app-check",Ek="@firebase/auth",Tk="@firebase/auth-compat",wk="@firebase/database",Ik="@firebase/data-connect",Ak="@firebase/database-compat",bk="@firebase/functions",Sk="@firebase/functions-compat",Rk="@firebase/installations",Ck="@firebase/installations-compat",Dk="@firebase/messaging",Pk="@firebase/messaging-compat",Nk="@firebase/performance",Ok="@firebase/performance-compat",Vk="@firebase/remote-config",kk="@firebase/remote-config-compat",xk="@firebase/storage",Mk="@firebase/storage-compat",Lk="@firebase/firestore",Uk="@firebase/ai",Bk="@firebase/firestore-compat",zk="firebase",Fk="11.10.0";/**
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
 */const Mr="[DEFAULT]",qk={[Ud]:"fire-core",[pk]:"fire-core-compat",[_k]:"fire-analytics",[gk]:"fire-analytics-compat",[vk]:"fire-app-check",[yk]:"fire-app-check-compat",[Ek]:"fire-auth",[Tk]:"fire-auth-compat",[wk]:"fire-rtdb",[Ik]:"fire-data-connect",[Ak]:"fire-rtdb-compat",[bk]:"fire-fn",[Sk]:"fire-fn-compat",[Rk]:"fire-iid",[Ck]:"fire-iid-compat",[Dk]:"fire-fcm",[Pk]:"fire-fcm-compat",[Nk]:"fire-perf",[Ok]:"fire-perf-compat",[Vk]:"fire-rc",[kk]:"fire-rc-compat",[xk]:"fire-gcs",[Mk]:"fire-gcs-compat",[Lk]:"fire-fst",[Bk]:"fire-fst-compat",[Uk]:"fire-vertex","fire-js":"fire-js",[zk]:"fire-js-all"};/**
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
 */const Lr=new Map,fo=new Map,mo=new Map;function xu(n,e){try{n.container.addComponent(e)}catch(t){Mi.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function XS(n,e){n.container.addOrOverwriteComponent(e)}function Ur(n){const e=n.name;if(mo.has(e))return Mi.debug(`There were multiple attempts to register component ${e}.`),!1;mo.set(e,n);for(const t of Lr.values())xu(t,n);for(const t of fo.values())xu(t,n);return!0}function JS(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function jk(n,e,t=Mr){JS(n,e).clearInstance(t)}function ZS(n){return n.options!==void 0}function Ve(n){return n==null?!1:n.settings!==void 0}function Hk(){mo.clear()}/**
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
 */const Gk={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Sn=new Zs("app","Firebase",Gk);/**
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
 */let eR=class{constructor(e,t,i){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new li("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Sn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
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
 */function Mw(n,e){const t=vy(n.split(".")[1]);if(t===null){console.error(`FirebaseServerApp ${e} is invalid: second part could not be parsed.`);return}if(JSON.parse(t).exp===void 0){console.error(`FirebaseServerApp ${e} is invalid: expiration claim could not be parsed`);return}const r=JSON.parse(t).exp*1e3,s=new Date().getTime();r-s<=0&&console.error(`FirebaseServerApp ${e} is invalid: the token has expired.`)}class Kk extends eR{constructor(e,t,i,r){const s=t.automaticDataCollectionEnabled!==void 0?t.automaticDataCollectionEnabled:!0,a={name:i,automaticDataCollectionEnabled:s};if(e.apiKey!==void 0)super(e,a,r);else{const o=e;super(o.options,a,r)}this._serverConfig=Object.assign({automaticDataCollectionEnabled:s},t),this._serverConfig.authIdToken&&Mw(this._serverConfig.authIdToken,"authIdToken"),this._serverConfig.appCheckToken&&Mw(this._serverConfig.appCheckToken,"appCheckToken"),this._finalizationRegistry=null,typeof FinalizationRegistry<"u"&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,Un(Ud,Vg,"serverapp")}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,e!==void 0&&this._finalizationRegistry!==null&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){Sy(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw Sn.create("server-app-deleted")}}/**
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
 */const Yr=Fk;function by(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const i=Object.assign({name:Mr,automaticDataCollectionEnabled:!0},e),r=i.name;if(typeof r!="string"||!r)throw Sn.create("bad-app-name",{appName:String(r)});if(t||(t=US()),!t)throw Sn.create("no-options");const s=Lr.get(r);if(s){if(xr(t,s.options)&&xr(i,s.config))return s;throw Sn.create("duplicate-app",{appName:r})}const a=new QS(r);for(const u of mo.values())a.addComponent(u);const o=new eR(t,i,a);return Lr.set(r,o),o}function Qk(n,e){if(BV()&&!FS())throw Sn.create("invalid-server-app-environment");e.automaticDataCollectionEnabled===void 0&&(e.automaticDataCollectionEnabled=!0);let t;ZS(n)?t=n.options:t=n;const i=Object.assign(Object.assign({},e),t);i.releaseOnDeref!==void 0&&delete i.releaseOnDeref;const r=c=>[...c].reduce((d,f)=>Math.imul(31,d)+f.charCodeAt(0)|0,0);if(e.releaseOnDeref!==void 0&&typeof FinalizationRegistry>"u")throw Sn.create("finalization-registry-not-supported",{});const s=""+r(JSON.stringify(i)),a=fo.get(s);if(a)return a.incRefCount(e.releaseOnDeref),a;const o=new QS(s);for(const c of mo.values())o.addComponent(c);const u=new Kk(t,e,s,o);return fo.set(s,u),u}function $k(n=Mr){const e=Lr.get(n);if(!e&&n===Mr&&US())return by();if(!e)throw Sn.create("no-app",{appName:n});return e}function Yk(){return Array.from(Lr.values())}async function Sy(n){let e=!1;const t=n.name;Lr.has(t)?(e=!0,Lr.delete(t)):fo.has(t)&&n.decRefCount()<=0&&(fo.delete(t),e=!0),e&&(await Promise.all(n.container.getProviders().map(i=>i.delete())),n.isDeleted=!0)}function Un(n,e,t){var i;let r=(i=qk[n])!==null&&i!==void 0?i:n;t&&(r+=`-${t}`);const s=r.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&a&&o.push("and"),a&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Mi.warn(o.join(" "));return}Ur(new li(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}function tR(n,e){if(n!==null&&typeof n!="function")throw Sn.create("invalid-log-argument");tk(n,e)}function nR(n){ek(n)}/**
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
 */const Wk="firebase-heartbeat-database",Xk=1,Mu="firebase-heartbeat-store";let Tp=null;function iR(){return Tp||(Tp=ck(Wk,Xk,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Mu)}catch(t){console.warn(t)}}}}).catch(n=>{throw Sn.create("idb-open",{originalErrorMessage:n.message})})),Tp}async function Jk(n){try{const t=(await iR()).transaction(Mu),i=await t.objectStore(Mu).get(rR(n));return await t.done,i}catch(e){if(e instanceof Ft)Mi.warn(e.message);else{const t=Sn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Mi.warn(t.message)}}}async function Lw(n,e){try{const i=(await iR()).transaction(Mu,"readwrite");await i.objectStore(Mu).put(e,rR(n)),await i.done}catch(t){if(t instanceof Ft)Mi.warn(t.message);else{const i=Sn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Mi.warn(i.message)}}}function rR(n){return`${n.name}!${n.options.appId}`}/**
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
 */const Zk=1024,ex=30;class tx{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ix(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Uw();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:r}),this._heartbeatsCache.heartbeats.length>ex){const a=rx(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){Mi.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Uw(),{heartbeatsToSend:i,unsentEntries:r}=nx(this._heartbeatsCache.heartbeats),s=Md(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Mi.warn(t),""}}}function Uw(){return new Date().toISOString().substring(0,10)}function nx(n,e=Zk){const t=[];let i=n.slice();for(const r of n){const s=t.find(a=>a.agent===r.agent);if(s){if(s.dates.push(r.date),Bw(t)>e){s.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Bw(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}class ix{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ku()?FV().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Jk(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Lw(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Lw(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Bw(n){return Md(JSON.stringify({version:2,heartbeats:n})).length}function rx(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}/**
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
 */function sx(n){Ur(new li("platform-logger",e=>new fk(e),"PRIVATE")),Ur(new li("heartbeat",e=>new tx(e),"PRIVATE")),Un(Ud,Vg,n),Un(Ud,Vg,"esm2017"),Un("fire-js","")}sx("");const ax=Object.freeze(Object.defineProperty({__proto__:null,FirebaseError:Ft,SDK_VERSION:Yr,_DEFAULT_ENTRY_NAME:Mr,_addComponent:xu,_addOrOverwriteComponent:XS,_apps:Lr,_clearComponents:Hk,_components:mo,_getProvider:JS,_isFirebaseApp:ZS,_isFirebaseServerApp:Ve,_registerComponent:Ur,_removeServiceInstance:jk,_serverApps:fo,deleteApp:Sy,getApp:$k,getApps:Yk,initializeApp:by,initializeServerApp:Qk,onLog:tR,registerVersion:Un,setLogLevel:nR},Symbol.toStringTag,{value:"Module"}));/**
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
 */class ox{constructor(e,t){this._delegate=e,this.firebase=t,xu(e,new li("app-compat",()=>this,"PUBLIC")),this.container=e.container}get automaticDataCollectionEnabled(){return this._delegate.automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this._delegate.automaticDataCollectionEnabled=e}get name(){return this._delegate.name}get options(){return this._delegate.options}delete(){return new Promise(e=>{this._delegate.checkDestroyed(),e()}).then(()=>(this.firebase.INTERNAL.removeApp(this.name),Sy(this._delegate)))}_getService(e,t=Mr){var i;this._delegate.checkDestroyed();const r=this._delegate.container.getProvider(e);return!r.isInitialized()&&((i=r.getComponent())===null||i===void 0?void 0:i.instantiationMode)==="EXPLICIT"&&r.initialize(),r.getImmediate({identifier:t})}_removeServiceInstance(e,t=Mr){this._delegate.container.getProvider(e).clearInstance(t)}_addComponent(e){xu(this._delegate,e)}_addOrOverwriteComponent(e){XS(this._delegate,e)}toJSON(){return{name:this.name,automaticDataCollectionEnabled:this.automaticDataCollectionEnabled,options:this.options}}}/**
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
 */const lx={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance."},zw=new Zs("app-compat","Firebase",lx);/**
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
 */function ux(n){const e={},t={__esModule:!0,initializeApp:s,app:r,registerVersion:Un,setLogLevel:nR,onLog:tR,apps:null,SDK_VERSION:Yr,INTERNAL:{registerComponent:o,removeApp:i,useAsService:u,modularAPIs:ax}};t.default=t,Object.defineProperty(t,"apps",{get:a});function i(c){delete e[c]}function r(c){if(c=c||Mr,!Nw(e,c))throw zw.create("no-app",{appName:c});return e[c]}r.App=n;function s(c,d={}){const f=by(c,d);if(Nw(e,f.name))return e[f.name];const p=new n(f,t);return e[f.name]=p,p}function a(){return Object.keys(e).map(c=>e[c])}function o(c){const d=c.name,f=d.replace("-compat","");if(Ur(c)&&c.type==="PUBLIC"){const p=(g=r())=>{if(typeof g[f]!="function")throw zw.create("invalid-app-argument",{appName:d});return g[f]()};c.serviceProps!==void 0&&Ld(p,c.serviceProps),t[f]=p,n.prototype[f]=function(...g){return this._getService.bind(this,d).apply(this,c.multipleInstances?g:[])}}return c.type==="PUBLIC"?t[f]:null}function u(c,d){return d==="serverAuth"?null:d}return t}/**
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
 */function sR(){const n=ux(ox);n.INTERNAL=Object.assign(Object.assign({},n.INTERNAL),{createFirebaseNamespace:sR,extendNamespace:e,createSubscribe:KS,ErrorFactory:Zs,deepExtend:Ld});function e(t){Ld(n,t)}return n}const cx=sR();/**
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
 */const Fw=new Df("@firebase/app-compat"),hx="@firebase/app-compat",dx="0.4.2";/**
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
 */function fx(n){Un(hx,dx,n)}/**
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
 */try{const n=Ey();if(n.firebase!==void 0){Fw.warn(`
      Warning: Firebase is already defined in the global scope. Please make sure
      Firebase library is only loaded once.
    `);const e=n.firebase.SDK_VERSION;e&&e.indexOf("LITE")>=0&&Fw.warn(`
        Warning: You are trying to load Firebase while using Firebase Performance standalone script.
        You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.
        `)}}catch{}const xn=cx;fx();var mx="firebase",px="11.10.0";/**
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
 */xn.registerVersion(mx,px,"app-compat");function Ry(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,i=Object.getOwnPropertySymbols(n);r<i.length;r++)e.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(n,i[r])&&(t[i[r]]=n[i[r]]);return t}const Il={FACEBOOK:"facebook.com",GITHUB:"github.com",GOOGLE:"google.com",PASSWORD:"password",TWITTER:"twitter.com"},da={EMAIL_SIGNIN:"EMAIL_SIGNIN",PASSWORD_RESET:"PASSWORD_RESET",RECOVER_EMAIL:"RECOVER_EMAIL",REVERT_SECOND_FACTOR_ADDITION:"REVERT_SECOND_FACTOR_ADDITION",VERIFY_AND_CHANGE_EMAIL:"VERIFY_AND_CHANGE_EMAIL",VERIFY_EMAIL:"VERIFY_EMAIL"};/**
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
 */function gx(){return{"admin-restricted-operation":"This operation is restricted to administrators only.","argument-error":"","app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":"Cordova framework is not ready.","cors-unsupported":"This browser is not supported.","credential-already-in-use":"This credential is already associated with a different user account.","custom-token-mismatch":"The custom token corresponds to a different audience.","requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":"Multi-factor users must always have a verified email.","email-already-in-use":"The email address is already in use by another account.","emulator-config-failed":'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',"expired-action-code":"The action code has expired.","cancelled-popup-request":"This operation has been cancelled due to another conflicting popup being opened.","internal-error":"An internal AuthError has occurred.","invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":"The mobile app identifier is not registered for the current project.","invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":"An internal AuthError has occurred.","invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":"The continue URL provided in the request is invalid.","invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":"The custom token format is incorrect. Please check the documentation.","invalid-dynamic-link-domain":"The provided dynamic link domain is not configured or authorized for the current project.","invalid-email":"The email address is badly formatted.","invalid-emulator-scheme":"Emulator URL must start with a valid scheme (http:// or https://).","invalid-api-key":"Your API key is invalid, please check you have copied it correctly.","invalid-cert-hash":"The SHA-1 certificate hash provided is invalid.","invalid-credential":"The supplied auth credential is incorrect, malformed or has expired.","invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":"The request does not contain a valid proof of first factor successful sign-in.","invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":"The password is invalid or the user does not have a password.","invalid-persistence-type":"The specified persistence type is invalid. It can only be local, session or none.","invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":"The specified provider ID is invalid.","invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":"The verification ID used to create the phone auth credential is invalid.","invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":"Login blocked by user-provided method: {$originalMessage}","missing-android-pkg-name":"An Android Package Name must be provided if the Android App is required to be installed.","auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":"The phone auth credential was created with an empty SMS verification code.","missing-continue-uri":"A continue URL must be provided in the request.","missing-iframe-start":"An internal AuthError has occurred.","missing-ios-bundle-id":"An iOS Bundle ID must be provided if an App Store ID is provided.","missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":"A non-empty password must be provided","missing-multi-factor-info":"No second factor identifier is provided.","missing-multi-factor-session":"The request is missing proof of first factor successful sign-in.","missing-phone-number":"To send verification codes, provide a phone number for the recipient.","missing-verification-id":"The phone auth credential was created with an empty verification ID.","app-deleted":"This instance of FirebaseApp has been deleted.","multi-factor-info-not-found":"The user does not have a second factor matching the identifier provided.","multi-factor-auth-required":"Proof of ownership of a second factor is required to complete sign-in.","account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":"A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.","no-auth-event":"An internal AuthError has occurred.","no-such-provider":"User was not linked to an account with the given provider.","null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',"popup-blocked":"Unable to establish a connection with the popup. It may have been blocked by the browser.","popup-closed-by-user":"The popup has been closed by the user before finalizing the operation.","provider-already-linked":"User can only be linked to one identity for the given provider.","quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":"The redirect operation has been cancelled by the user before finalizing.","redirect-operation-pending":"A redirect sign-in operation is already pending.","rejected-credential":"The request contains malformed or mismatching credentials.","second-factor-already-in-use":"The second factor is already enrolled on this account.","maximum-second-factor-count-exceeded":"The maximum allowed number of second factors on a user has been exceeded.","tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:"The operation has timed out.","user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":"Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.","unsupported-persistence-type":"The current environment does not support the specified persistence type.","unsupported-tenant-operation":"This operation is not supported in a multi-tenant context.","unverified-email":"The operation requires a verified email.","user-cancelled":"The user did not grant your application the permissions it requested.","user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":"The user account has been disabled by an administrator.","user-mismatch":"The supplied credentials do not correspond to the previously signed in user.","user-signed-out":"","weak-password":"The password must be 6 characters long or more.","web-storage-unsupported":"This browser is not supported or 3rd party cookies and data may be disabled.","already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":"The reCAPTCHA token is missing when sending request to the backend.","invalid-recaptcha-token":"The reCAPTCHA token is invalid when sending request to the backend.","invalid-recaptcha-action":"The reCAPTCHA action is invalid when sending request to the backend.","recaptcha-not-enabled":"reCAPTCHA Enterprise integration is not enabled for this project.","missing-client-type":"The reCAPTCHA client type is missing when sending request to the backend.","missing-recaptcha-version":"The reCAPTCHA version is missing when sending request to the backend.","invalid-req-type":"Invalid request parameters.","invalid-recaptcha-version":"The reCAPTCHA version is invalid when sending request to the backend.","unsupported-password-policy-schema-version":"The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.","password-does-not-meet-requirements":"The password does not meet the requirements.","invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}}function aR(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const _x=gx,yx=aR,oR=new Zs("auth","Firebase",aR());/**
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
 */const Bd=new Df("@firebase/auth");function vx(n,...e){Bd.logLevel<=re.WARN&&Bd.warn(`Auth (${Yr}): ${n}`,...e)}function jh(n,...e){Bd.logLevel<=re.ERROR&&Bd.error(`Auth (${Yr}): ${n}`,...e)}/**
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
 */function At(n,...e){throw Dy(n,...e)}function ot(n,...e){return Dy(n,...e)}function Cy(n,e,t){const i=Object.assign(Object.assign({},yx()),{[e]:t});return new Zs("auth","Firebase",i).create(e,{appName:n.name})}function gt(n){return Cy(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Go(n,e,t){const i=t;if(!(e instanceof i))throw i.name!==e.constructor.name&&At(n,"argument-error"),Cy(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Dy(n,...e){if(typeof n!="string"){const t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=n.name),n._errorFactory.create(t,...i)}return oR.create(n,...e)}function z(n,e,...t){if(!n)throw Dy(e,...t)}function Zn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw jh(e),new Error(e)}function Fn(n,e){n||Zn(e)}/**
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
 */function Lu(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Py(){return qw()==="http:"||qw()==="https:"}function qw(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Ex(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Py()||qS()||"connection"in navigator)?navigator.onLine:!0}function Tx(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class Ec{constructor(e,t){this.shortDelay=e,this.longDelay=t,Fn(t>e,"Short delay should be less than long delay!"),this.isMobile=UV()||wy()}get(){return Ex()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Ny(n,e){Fn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class lR{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const wx={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Ix=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ax=new Ec(3e4,6e4);function Ge(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Ke(n,e,t,i,r={}){return uR(n,r,async()=>{let s={},a={};i&&(e==="GET"?a=i:s={body:JSON.stringify(i)});const o=Ho(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const c=Object.assign({method:e,headers:u},s);return zV()||(c.referrerPolicy="no-referrer"),n.emulatorConfig&&jo(n.emulatorConfig.host)&&(c.credentials="include"),lR.fetch()(await cR(n,n.config.apiHost,t,o),c)})}async function uR(n,e,t){n._canInitEmulator=!1;const i=Object.assign(Object.assign({},wx),e);try{const r=new Sx(n),s=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const a=await s.json();if("needConfirmation"in a)throw Ll(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{const o=s.ok?a.errorMessage:a.error.message,[u,c]=o.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ll(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Ll(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Ll(n,"user-disabled",a);const d=i[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw Cy(n,d,c);At(n,d)}}catch(r){if(r instanceof Ft)throw r;At(n,"network-request-failed",{message:String(r)})}}async function Fi(n,e,t,i,r={}){const s=await Ke(n,e,t,i,r);return"mfaPendingCredential"in s&&At(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function cR(n,e,t,i){const r=`${e}${t}?${i}`,s=n,a=s.config.emulator?Ny(n.config,r):`${n.config.apiScheme}://${r}`;return Ix.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function bx(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Sx{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i(ot(this.auth,"network-request-failed")),Ax.get())})}}function Ll(n,e,t){const i={appName:n.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);const r=ot(n,e,i);return r.customData._tokenResponse=t,r}/**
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
 */function jw(n){return n!==void 0&&n.getResponse!==void 0}function Hw(n){return n!==void 0&&n.enterprise!==void 0}class hR{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return bx(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}/**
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
 */async function Rx(n){return(await Ke(n,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function dR(n,e){return Ke(n,"GET","/v2/recaptchaConfig",Ge(n,e))}/**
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
 */async function Cx(n,e){return Ke(n,"POST","/v1/accounts:delete",e)}async function Dx(n,e){return Ke(n,"POST","/v1/accounts:update",e)}async function zd(n,e){return Ke(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function au(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Px(n,e=!1){const t=Y(n),i=await t.getIdToken(e),r=Pf(i);z(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const s=typeof r.firebase=="object"?r.firebase:void 0,a=s==null?void 0:s.sign_in_provider;return{claims:r,token:i,authTime:au(wp(r.auth_time)),issuedAtTime:au(wp(r.iat)),expirationTime:au(wp(r.exp)),signInProvider:a||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function wp(n){return Number(n)*1e3}function Pf(n){const[e,t,i]=n.split(".");if(e===void 0||t===void 0||i===void 0)return jh("JWT malformed, contained fewer than 3 sections"),null;try{const r=vy(t);return r?JSON.parse(r):(jh("Failed to decode base64 JWT payload"),null)}catch(r){return jh("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function Gw(n){const e=Pf(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Li(n,e,t=!1){if(t)return e;try{return await e}catch(i){throw i instanceof Ft&&Nx(i)&&n.auth.currentUser===n&&await n.auth.signOut(),i}}function Nx({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Ox{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;const r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class kg{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=au(this.lastLoginAt),this.creationTime=au(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Uu(n){var e;const t=n.auth,i=await n.getIdToken(),r=await Li(n,zd(t,{idToken:i}));z(r==null?void 0:r.users.length,t,"internal-error");const s=r.users[0];n._notifyReloadListener(s);const a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?fR(s.providerUserInfo):[],o=kx(n.providerData,a),u=n.isAnonymous,c=!(n.email&&s.passwordHash)&&!(o!=null&&o.length),d=u?c:!1,f={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new kg(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(n,f)}async function Vx(n){const e=Y(n);await Uu(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function kx(n,e){return[...n.filter(i=>!e.some(r=>r.providerId===i.providerId)),...e]}function fR(n){return n.map(e=>{var{providerId:t}=e,i=Ry(e,["providerId"]);return{providerId:t,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}})}/**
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
 */async function xx(n,e){const t=await uR(n,{},async()=>{const i=Ho({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:s}=n.config,a=await cR(n,r,"/v1/token",`key=${s}`),o=await n._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:o,body:i};return n.emulatorConfig&&jo(n.emulatorConfig.host)&&(u.credentials="include"),lR.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Mx(n,e){return Ke(n,"POST","/v2/accounts:revokeToken",Ge(n,e))}/**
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
 */class Ya{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Gw(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");const t=Gw(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:i,refreshToken:r,expiresIn:s}=await xx(e,t);this.updateTokensAndExpiration(i,r,Number(s))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){const{refreshToken:i,accessToken:r,expirationTime:s}=t,a=new Ya;return i&&(z(typeof i=="string","internal-error",{appName:e}),a.refreshToken=i),r&&(z(typeof r=="string","internal-error",{appName:e}),a.accessToken=r),s&&(z(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ya,this.toJSON())}_performRefresh(){return Zn("not implemented")}}/**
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
 */function Ji(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Mn{constructor(e){var{uid:t,auth:i,stsTokenManager:r}=e,s=Ry(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ox(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=i,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new kg(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await Li(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Px(this,e)}reload(){return Vx(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Mn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await Uu(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(gt(this.auth));const e=await this.getIdToken();return await Li(this,Cx(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var i,r,s,a,o,u,c,d;const f=(i=t.displayName)!==null&&i!==void 0?i:void 0,p=(r=t.email)!==null&&r!==void 0?r:void 0,g=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,R=(a=t.photoURL)!==null&&a!==void 0?a:void 0,O=(o=t.tenantId)!==null&&o!==void 0?o:void 0,k=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,w=(c=t.createdAt)!==null&&c!==void 0?c:void 0,v=(d=t.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:I,emailVerified:N,isAnonymous:B,providerData:F,stsTokenManager:E}=t;z(I&&E,e,"internal-error");const y=Ya.fromJSON(this.name,E);z(typeof I=="string",e,"internal-error"),Ji(f,e.name),Ji(p,e.name),z(typeof N=="boolean",e,"internal-error"),z(typeof B=="boolean",e,"internal-error"),Ji(g,e.name),Ji(R,e.name),Ji(O,e.name),Ji(k,e.name),Ji(w,e.name),Ji(v,e.name);const T=new Mn({uid:I,auth:e,email:p,emailVerified:N,displayName:f,isAnonymous:B,photoURL:R,phoneNumber:g,tenantId:O,stsTokenManager:y,createdAt:w,lastLoginAt:v});return F&&Array.isArray(F)&&(T.providerData=F.map(A=>Object.assign({},A))),k&&(T._redirectEventId=k),T}static async _fromIdTokenResponse(e,t,i=!1){const r=new Ya;r.updateFromServerResponse(t);const s=new Mn({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:i});return await Uu(s),s}static async _fromGetAccountInfoResponse(e,t,i){const r=t.users[0];z(r.localId!==void 0,"internal-error");const s=r.providerUserInfo!==void 0?fR(r.providerUserInfo):[],a=!(r.email&&r.passwordHash)&&!(s!=null&&s.length),o=new Ya;o.updateFromIdToken(i);const u=new Mn({uid:r.localId,auth:e,stsTokenManager:o,isAnonymous:a}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:s,metadata:new kg(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,c),u}}/**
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
 */const Kw=new Map;function un(n){Fn(n instanceof Function,"Expected a class definition");let e=Kw.get(n);return e?(Fn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Kw.set(n,e),e)}/**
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
 */class mR{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}mR.type="NONE";const po=mR;/**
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
 */function Ps(n,e,t){return`firebase:${n}:${e}:${t}`}class Wa{constructor(e,t,i){this.persistence=e,this.auth=t,this.userKey=i;const{config:r,name:s}=this.auth;this.fullUserKey=Ps(this.userKey,r.apiKey,s),this.fullPersistenceKey=Ps("persistence",r.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await zd(this.auth,{idToken:e}).catch(()=>{});return t?Mn._fromGetAccountInfoResponse(this.auth,t,e):null}return Mn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,i="authUser"){if(!t.length)return new Wa(un(po),e,i);const r=(await Promise.all(t.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let s=r[0]||un(po);const a=Ps(i,e.config.apiKey,e.name);let o=null;for(const c of t)try{const d=await c._get(a);if(d){let f;if(typeof d=="string"){const p=await zd(e,{idToken:d}).catch(()=>{});if(!p)break;f=await Mn._fromGetAccountInfoResponse(e,p,d)}else f=Mn._fromJSON(e,d);c!==s&&(o=f),s=c;break}}catch{}const u=r.filter(c=>c._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new Wa(s,e,i):(s=u[0],o&&await s._set(a,o.toJSON()),await Promise.all(t.map(async c=>{if(c!==s)try{await c._remove(a)}catch{}})),new Wa(s,e,i))}}/**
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
 */function Qw(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(yR(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(pR(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(vR(e))return"Blackberry";if(ER(e))return"Webos";if(gR(e))return"Safari";if((e.includes("chrome/")||_R(e))&&!e.includes("edge/"))return"Chrome";if(Tc(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=n.match(t);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function pR(n=Be()){return/firefox\//i.test(n)}function gR(n=Be()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function _R(n=Be()){return/crios\//i.test(n)}function yR(n=Be()){return/iemobile/i.test(n)}function Tc(n=Be()){return/android/i.test(n)}function vR(n=Be()){return/blackberry/i.test(n)}function ER(n=Be()){return/webos/i.test(n)}function wc(n=Be()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Lx(n=Be()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(n)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(n)}function Ux(n=Be()){var e;return wc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Bx(){return jS()&&document.documentMode===10}function TR(n=Be()){return wc(n)||Tc(n)||ER(n)||vR(n)||/windows phone/i.test(n)||yR(n)}/**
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
 */function wR(n,e=[]){let t;switch(n){case"Browser":t=Qw(Be());break;case"Worker":t=`${Qw(Be())}-${n}`;break;default:t=n}const i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Yr}/${i}`}/**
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
 */class zx{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const i=s=>new Promise((a,o)=>{try{const u=e(s);a(u)}catch(u){o(u)}});i.onAbort=t,this.queue.push(i);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i==null?void 0:i.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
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
 */async function Fx(n,e={}){return Ke(n,"GET","/v2/passwordPolicy",Ge(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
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
 */const qx=6;class jx{constructor(e){var t,i,r,s;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:qx,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(i=e.allowedNonAlphanumericCharacters)===null||i===void 0?void 0:i.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,i,r,s,a,o;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(i=u.meetsMaxPasswordLength)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(o=u.containsNonAlphanumericCharacter)!==null&&o!==void 0?o:!0),u}validatePasswordLengthOptions(e,t){const i=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let r=0;r<e.length;r++)i=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,r,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class Hx{constructor(e,t,i,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new $w(this),this.idTokenSubscription=new $w(this),this.beforeStateQueue=new zx(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=oR,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=un(t)),this._initializationPromise=this.queue(async()=>{var i,r,s;if(!this._deleted&&(this.persistenceManager=await Wa.create(this,e),(i=this._resolvePersistenceManagerAvailable)===null||i===void 0||i.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await zd(this,{idToken:e}),i=await Mn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}const i=await this.assertedPersistence.getCurrentUser();let r=i,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,o=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===o)&&(u!=null&&u.user)&&(r=u.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=i,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Uu(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Tx()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(gt(this));const t=e?Y(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(gt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(gt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(un(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Fx(this),t=new jx(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Zs("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await Mx(this,i)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&un(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await Wa.create(this,[un(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,i;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((i=this.redirectUser)===null||i===void 0?void 0:i._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const i=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==i&&(this.lastNotifiedUid=i,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,r){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let a=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(o,this,"internal-error"),o.then(()=>{a||s(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,i,r);return()=>{a=!0,u()}}else{const u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=wR(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const i=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());i&&(t["X-Firebase-Client"]=i);const r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Ve(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&vx(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function ze(n){return Y(n)}class $w{constructor(e){this.auth=e,this.observer=null,this.addObserver=KS(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Ic={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Gx(n){Ic=n}function Oy(n){return Ic.loadJS(n)}function Kx(){return Ic.recaptchaV2Script}function Qx(){return Ic.recaptchaEnterpriseScript}function $x(){return Ic.gapiScript}function IR(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */const Yx=500,Wx=6e4,wh=1e12;class Xx{constructor(e){this.auth=e,this.counter=wh,this._widgets=new Map}render(e,t){const i=this.counter;return this._widgets.set(i,new eM(e,this.auth.name,t||{})),this.counter++,i}reset(e){var t;const i=e||wh;(t=this._widgets.get(i))===null||t===void 0||t.delete(),this._widgets.delete(i)}getResponse(e){var t;const i=e||wh;return((t=this._widgets.get(i))===null||t===void 0?void 0:t.getResponse())||""}async execute(e){var t;const i=e||wh;return(t=this._widgets.get(i))===null||t===void 0||t.execute(),""}}class Jx{constructor(){this.enterprise=new Zx}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Zx{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class eM{constructor(e,t,i){this.params=i,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const r=typeof e=="string"?document.getElementById(e):e;z(r,"argument-error",{appName:t}),this.container=r,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=tM(50);const{callback:e,"expired-callback":t}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch{}this.isVisible&&this.execute()},Wx)},Yx))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}function tM(n){const e=[],t="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let i=0;i<n;i++)e.push(t.charAt(Math.floor(Math.random()*t.length)));return e.join("")}const nM="recaptcha-enterprise",ou="NO_RECAPTCHA";class AR{constructor(e){this.type=nM,this.auth=ze(e)}async verify(e="verify",t=!1){async function i(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,o)=>{dR(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{const c=new hR(u);return s.tenantId==null?s._agentRecaptchaConfig=c:s._tenantRecaptchaConfigs[s.tenantId]=c,a(c.siteKey)}}).catch(u=>{o(u)})})}function r(s,a,o){const u=window.grecaptcha;Hw(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(c=>{a(c)}).catch(()=>{a(ou)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Jx().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{i(this.auth).then(o=>{if(!t&&Hw(window.grecaptcha))r(o,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Qx();u.length!==0&&(u+=o),Oy(u).then(()=>{r(o,s,a)}).catch(c=>{a(c)})}}).catch(o=>{a(o)})})}}async function Al(n,e,t,i=!1,r=!1){const s=new AR(n);let a;if(r)a=ou;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}const o=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){const u=o.phoneEnrollmentInfo.phoneNumber,c=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){const u=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return i?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Cr(n,e,t,i,r){var s,a;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await Al(n,e,t,t==="getOobCode");return i(n,o)}else return i(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const u=await Al(n,e,t,t==="getOobCode");return i(n,u)}else return Promise.reject(o)});else if(r==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){const o=await Al(n,e,t);return i(n,o).catch(async u=>{var c;if(((c=n._getRecaptchaConfig())===null||c===void 0?void 0:c.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);const d=await Al(n,e,t,!1,!0);return i(n,d)}return Promise.reject(u)})}else{const o=await Al(n,e,t,!1,!0);return i(n,o)}else return Promise.reject(r+" provider is not supported.")}async function iM(n){const e=ze(n),t=await dR(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new hR(t);e.tenantId==null?e._agentRecaptchaConfig=i:e._tenantRecaptchaConfigs[e.tenantId]=i,i.isAnyProviderEnabled()&&new AR(e).verify()}function rM(n,e){const t=(e==null?void 0:e.persistence)||[],i=(Array.isArray(t)?t:[t]).map(un);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(i,e==null?void 0:e.popupRedirectResolver)}function sM(n,e,t){const i=ze(n);z(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");const r=!!(t!=null&&t.disableWarnings),s=bR(e),{host:a,port:o}=aM(e),u=o===null?"":`:${o}`,c={url:`${s}//${a}${u}/`},d=Object.freeze({host:a,port:o,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!i._canInitEmulator){z(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),z(xr(c,i.config.emulator)&&xr(d,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=c,i.emulatorConfig=d,i.settings.appVerificationDisabledForTesting=!0,jo(a)?(BS(`${s}//${a}${u}`),zS("Auth",!0)):r||oM()}function bR(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function aM(n){const e=bR(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const i=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(i);if(r){const s=r[1];return{host:s,port:Yw(i.substr(s.length+1))}}else{const[s,a]=i.split(":");return{host:s,port:Yw(a)}}}function Yw(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function oM(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Ko{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Zn("not implemented")}_getIdTokenResponse(e){return Zn("not implemented")}_linkToIdToken(e,t){return Zn("not implemented")}_getReauthenticationResolver(e){return Zn("not implemented")}}/**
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
 */async function SR(n,e){return Ke(n,"POST","/v1/accounts:resetPassword",Ge(n,e))}async function lM(n,e){return Ke(n,"POST","/v1/accounts:update",e)}async function uM(n,e){return Ke(n,"POST","/v1/accounts:signUp",e)}async function cM(n,e){return Ke(n,"POST","/v1/accounts:update",Ge(n,e))}/**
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
 */async function hM(n,e){return Fi(n,"POST","/v1/accounts:signInWithPassword",Ge(n,e))}async function Nf(n,e){return Ke(n,"POST","/v1/accounts:sendOobCode",Ge(n,e))}async function dM(n,e){return Nf(n,e)}async function fM(n,e){return Nf(n,e)}async function mM(n,e){return Nf(n,e)}async function pM(n,e){return Nf(n,e)}/**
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
 */async function gM(n,e){return Fi(n,"POST","/v1/accounts:signInWithEmailLink",Ge(n,e))}async function _M(n,e){return Fi(n,"POST","/v1/accounts:signInWithEmailLink",Ge(n,e))}/**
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
 */class Bu extends Ko{constructor(e,t,i,r=null){super("password",i),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Bu(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new Bu(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Cr(e,t,"signInWithPassword",hM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return gM(e,{email:this._email,oobCode:this._password});default:At(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Cr(e,i,"signUpPassword",uM,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return _M(e,{idToken:t,email:this._email,oobCode:this._password});default:At(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Pi(n,e){return Fi(n,"POST","/v1/accounts:signInWithIdp",Ge(n,e))}/**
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
 */const yM="http://localhost";class ui extends Ko{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new ui(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):At("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r}=t,s=Ry(t,["providerId","signInMethod"]);if(!i||!r)return null;const a=new ui(i,r);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Pi(e,t)}_linkToIdToken(e,t){const i=this.buildRequest();return i.idToken=t,Pi(e,i)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Pi(e,t)}buildRequest(){const e={requestUri:yM,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ho(t)}return e}}/**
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
 */async function Ww(n,e){return Ke(n,"POST","/v1/accounts:sendVerificationCode",Ge(n,e))}async function vM(n,e){return Fi(n,"POST","/v1/accounts:signInWithPhoneNumber",Ge(n,e))}async function EM(n,e){const t=await Fi(n,"POST","/v1/accounts:signInWithPhoneNumber",Ge(n,e));if(t.temporaryProof)throw Ll(n,"account-exists-with-different-credential",t);return t}const TM={USER_NOT_FOUND:"user-not-found"};async function wM(n,e){const t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Fi(n,"POST","/v1/accounts:signInWithPhoneNumber",Ge(n,t),TM)}/**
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
 */class Ns extends Ko{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new Ns({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new Ns({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return vM(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return EM(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return wM(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:i,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:i,code:r}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));const{verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s}=e;return!i&&!t&&!r&&!s?null:new Ns({verificationId:t,verificationCode:i,phoneNumber:r,temporaryProof:s})}}/**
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
 */function IM(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function AM(n){const e=za(Ml(n)).link,t=e?za(Ml(e)).deep_link_id:null,i=za(Ml(n)).deep_link_id;return(i?za(Ml(i)).link:null)||i||t||e||n}class Of{constructor(e){var t,i,r,s,a,o;const u=za(Ml(e)),c=(t=u.apiKey)!==null&&t!==void 0?t:null,d=(i=u.oobCode)!==null&&i!==void 0?i:null,f=IM((r=u.mode)!==null&&r!==void 0?r:null);z(c&&d&&f,"argument-error"),this.apiKey=c,this.operation=f,this.code=d,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(o=u.tenantId)!==null&&o!==void 0?o:null}static parseLink(e){const t=AM(e);try{return new Of(t)}catch{return null}}}/**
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
 */class Wr{constructor(){this.providerId=Wr.PROVIDER_ID}static credential(e,t){return Bu._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const i=Of.parseLink(t);return z(i,"argument-error"),Bu._fromEmailAndCode(e,i.code,i.tenantId)}}Wr.PROVIDER_ID="password";Wr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Wr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class qi{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Qo extends qi{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Xa extends Qo{static credentialFromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;return z("providerId"in t&&"signInMethod"in t,"argument-error"),ui._fromParams(t)}credential(e){return this._credential(Object.assign(Object.assign({},e),{nonce:e.rawNonce}))}_credential(e){return z(e.idToken||e.accessToken,"argument-error"),ui._fromParams(Object.assign(Object.assign({},e),{providerId:this.providerId,signInMethod:this.providerId}))}static credentialFromResult(e){return Xa.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return Xa.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:i,oauthTokenSecret:r,pendingToken:s,nonce:a,providerId:o}=e;if(!i&&!r&&!t&&!s||!o)return null;try{return new Xa(o)._credential({idToken:t,accessToken:i,nonce:a,pendingToken:s})}catch{return null}}}/**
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
 */class $n extends Qo{constructor(){super("facebook.com")}static credential(e){return ui._fromParams({providerId:$n.PROVIDER_ID,signInMethod:$n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $n.credentialFromTaggedObject(e)}static credentialFromError(e){return $n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $n.credential(e.oauthAccessToken)}catch{return null}}}$n.FACEBOOK_SIGN_IN_METHOD="facebook.com";$n.PROVIDER_ID="facebook.com";/**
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
 */class Yn extends Qo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ui._fromParams({providerId:Yn.PROVIDER_ID,signInMethod:Yn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Yn.credentialFromTaggedObject(e)}static credentialFromError(e){return Yn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return Yn.credential(t,i)}catch{return null}}}Yn.GOOGLE_SIGN_IN_METHOD="google.com";Yn.PROVIDER_ID="google.com";/**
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
 */class Wn extends Qo{constructor(){super("github.com")}static credential(e){return ui._fromParams({providerId:Wn.PROVIDER_ID,signInMethod:Wn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Wn.credentialFromTaggedObject(e)}static credentialFromError(e){return Wn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Wn.credential(e.oauthAccessToken)}catch{return null}}}Wn.GITHUB_SIGN_IN_METHOD="github.com";Wn.PROVIDER_ID="github.com";/**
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
 */const bM="http://localhost";class go extends Ko{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){const t=this.buildRequest();return Pi(e,t)}_linkToIdToken(e,t){const i=this.buildRequest();return i.idToken=t,Pi(e,i)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Pi(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:r,pendingToken:s}=t;return!i||!r||!s||i!==r?null:new go(i,s)}static _create(e,t){return new go(e,t)}buildRequest(){return{requestUri:bM,returnSecureToken:!0,pendingToken:this.pendingToken}}}/**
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
 */const SM="saml.";class Fd extends qi{constructor(e){z(e.startsWith(SM),"argument-error"),super(e)}static credentialFromResult(e){return Fd.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Fd.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=go.fromJSON(e);return z(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:i}=e;if(!t||!i)return null;try{return go._create(i,t)}catch{return null}}}/**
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
 */class Xn extends Qo{constructor(){super("twitter.com")}static credential(e,t){return ui._fromParams({providerId:Xn.PROVIDER_ID,signInMethod:Xn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Xn.credentialFromTaggedObject(e)}static credentialFromError(e){return Xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return Xn.credential(t,i)}catch{return null}}}Xn.TWITTER_SIGN_IN_METHOD="twitter.com";Xn.PROVIDER_ID="twitter.com";/**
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
 */async function RR(n,e){return Fi(n,"POST","/v1/accounts:signUp",Ge(n,e))}/**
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
 */class Pn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,r=!1){const s=await Mn._fromIdTokenResponse(e,i,r),a=Xw(i);return new Pn({user:s,providerId:a,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);const r=Xw(i);return new Pn({user:e,providerId:r,_tokenResponse:i,operationType:t})}}function Xw(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */async function RM(n){var e;if(Ve(n.app))return Promise.reject(gt(n));const t=ze(n);if(await t._initializationPromise,!((e=t.currentUser)===null||e===void 0)&&e.isAnonymous)return new Pn({user:t.currentUser,providerId:null,operationType:"signIn"});const i=await RR(t,{returnSecureToken:!0}),r=await Pn._fromIdTokenResponse(t,"signIn",i,!0);return await t._updateCurrentUser(r.user),r}/**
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
 */class qd extends Ft{constructor(e,t,i,r){var s;super(t.code,t.message),this.operationType=i,this.user=r,Object.setPrototypeOf(this,qd.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,r){return new qd(e,t,i,r)}}function CR(n,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?qd._fromErrorAndOperation(n,s,e,i):s})}/**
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
 */function DR(n){return new Set(n.map(({providerId:e})=>e).filter(e=>!!e))}/**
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
 */async function CM(n,e){const t=Y(n);await Vf(!0,t,e);const{providerUserInfo:i}=await Dx(t.auth,{idToken:await t.getIdToken(),deleteProvider:[e]}),r=DR(i||[]);return t.providerData=t.providerData.filter(s=>r.has(s.providerId)),r.has("phone")||(t.phoneNumber=null),await t.auth._persistUserIfCurrent(t),t}async function Vy(n,e,t=!1){const i=await Li(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Pn._forOperation(n,"link",i)}async function Vf(n,e,t){await Uu(e);const i=DR(e.providerData),r=n===!1?"provider-already-linked":"no-such-provider";z(i.has(t)===n,e.auth,r)}/**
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
 */async function PR(n,e,t=!1){const{auth:i}=n;if(Ve(i.app))return Promise.reject(gt(i));const r="reauthenticate";try{const s=await Li(n,CR(i,r,e,n),t);z(s.idToken,i,"internal-error");const a=Pf(s.idToken);z(a,i,"internal-error");const{sub:o}=a;return z(n.uid===o,i,"user-mismatch"),Pn._forOperation(n,r,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&At(i,"user-mismatch"),s}}/**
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
 */async function NR(n,e,t=!1){if(Ve(n.app))return Promise.reject(gt(n));const i="signIn",r=await CR(n,i,e),s=await Pn._fromIdTokenResponse(n,i,r);return t||await n._updateCurrentUser(s.user),s}async function kf(n,e){return NR(ze(n),e)}async function OR(n,e){const t=Y(n);return await Vf(!1,t,e.providerId),Vy(t,e)}async function VR(n,e){return PR(Y(n),e)}/**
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
 */async function DM(n,e){return Fi(n,"POST","/v1/accounts:signInWithCustomToken",Ge(n,e))}/**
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
 */async function PM(n,e){if(Ve(n.app))return Promise.reject(gt(n));const t=ze(n),i=await DM(t,{token:e,returnSecureToken:!0}),r=await Pn._fromIdTokenResponse(t,"signIn",i);return await t._updateCurrentUser(r.user),r}/**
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
 */class Ac{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return"phoneInfo"in t?ky._fromServerResponse(e,t):"totpInfo"in t?xy._fromServerResponse(e,t):At(e,"internal-error")}}class ky extends Ac{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new ky(t)}}class xy extends Ac{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new xy(t)}}/**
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
 */function xf(n,e,t){var i;z(((i=t.url)===null||i===void 0?void 0:i.length)>0,n,"invalid-continue-uri"),z(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,n,"invalid-dynamic-link-domain"),z(typeof t.linkDomain>"u"||t.linkDomain.length>0,n,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(z(t.iOS.bundleId.length>0,n,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(z(t.android.packageName.length>0,n,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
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
 */async function My(n){const e=ze(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function NM(n,e,t){const i=ze(n),r={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&xf(i,r,t),await Cr(i,r,"getOobCode",fM,"EMAIL_PASSWORD_PROVIDER")}async function OM(n,e,t){await SR(Y(n),{oobCode:e,newPassword:t}).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&My(n),i})}async function VM(n,e){await cM(Y(n),{oobCode:e})}async function kR(n,e){const t=Y(n),i=await SR(t,{oobCode:e}),r=i.requestType;switch(z(r,t,"internal-error"),r){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":z(i.newEmail,t,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":z(i.mfaInfo,t,"internal-error");default:z(i.email,t,"internal-error")}let s=null;return i.mfaInfo&&(s=Ac._fromServerResponse(ze(t),i.mfaInfo)),{data:{email:(i.requestType==="VERIFY_AND_CHANGE_EMAIL"?i.newEmail:i.email)||null,previousEmail:(i.requestType==="VERIFY_AND_CHANGE_EMAIL"?i.email:i.newEmail)||null,multiFactorInfo:s},operation:r}}async function kM(n,e){const{data:t}=await kR(Y(n),e);return t.email}async function xM(n,e,t){if(Ve(n.app))return Promise.reject(gt(n));const i=ze(n),a=await Cr(i,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",RR,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&My(n),u}),o=await Pn._fromIdTokenResponse(i,"signIn",a);return await i._updateCurrentUser(o.user),o}function MM(n,e,t){return Ve(n.app)?Promise.reject(gt(n)):kf(Y(n),Wr.credential(e,t)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&My(n),i})}/**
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
 */async function LM(n,e,t){const i=ze(n),r={requestType:"EMAIL_SIGNIN",email:e,clientType:"CLIENT_TYPE_WEB"};function s(a,o){z(o.handleCodeInApp,i,"argument-error"),o&&xf(i,a,o)}s(r,t),await Cr(i,r,"getOobCode",mM,"EMAIL_PASSWORD_PROVIDER")}function UM(n,e){const t=Of.parseLink(e);return(t==null?void 0:t.operation)==="EMAIL_SIGNIN"}async function BM(n,e,t){if(Ve(n.app))return Promise.reject(gt(n));const i=Y(n),r=Wr.credentialWithLink(e,t||Lu());return z(r._tenantId===(i.tenantId||null),i,"tenant-id-mismatch"),kf(i,r)}/**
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
 */async function zM(n,e){return Ke(n,"POST","/v1/accounts:createAuthUri",Ge(n,e))}/**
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
 */async function FM(n,e){const t=Py()?Lu():"http://localhost",i={identifier:e,continueUri:t},{signinMethods:r}=await zM(Y(n),i);return r||[]}async function qM(n,e){const t=Y(n),r={requestType:"VERIFY_EMAIL",idToken:await n.getIdToken()};e&&xf(t.auth,r,e);const{email:s}=await dM(t.auth,r);s!==n.email&&await n.reload()}async function jM(n,e,t){const i=Y(n),s={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await n.getIdToken(),newEmail:e};t&&xf(i.auth,s,t);const{email:a}=await pM(i.auth,s);a!==n.email&&await n.reload()}/**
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
 */async function HM(n,e){return Ke(n,"POST","/v1/accounts:update",e)}/**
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
 */async function GM(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const i=Y(n),s={idToken:await i.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},a=await Li(i,HM(i.auth,s));i.displayName=a.displayName||null,i.photoURL=a.photoUrl||null;const o=i.providerData.find(({providerId:u})=>u==="password");o&&(o.displayName=i.displayName,o.photoURL=i.photoURL),await i._updateTokensIfNecessary(a)}function KM(n,e){const t=Y(n);return Ve(t.auth.app)?Promise.reject(gt(t.auth)):xR(t,e,null)}function QM(n,e){return xR(Y(n),null,e)}async function xR(n,e,t){const{auth:i}=n,s={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(s.email=e),t&&(s.password=t);const a=await Li(n,lM(i,s));await n._updateTokensIfNecessary(a,!0)}/**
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
 */function $M(n){var e,t;if(!n)return null;const{providerId:i}=n,r=n.rawUserInfo?JSON.parse(n.rawUserInfo):{},s=n.isNewUser||n.kind==="identitytoolkit#SignupNewUserResponse";if(!i&&(n!=null&&n.idToken)){const a=(t=(e=Pf(n.idToken))===null||e===void 0?void 0:e.firebase)===null||t===void 0?void 0:t.sign_in_provider;if(a){const o=a!=="anonymous"&&a!=="custom"?a:null;return new Ja(s,o)}}if(!i)return null;switch(i){case"facebook.com":return new YM(s,r);case"github.com":return new WM(s,r);case"google.com":return new XM(s,r);case"twitter.com":return new JM(s,r,n.screenName||null);case"custom":case"anonymous":return new Ja(s,null);default:return new Ja(s,i,r)}}class Ja{constructor(e,t,i={}){this.isNewUser=e,this.providerId=t,this.profile=i}}class MR extends Ja{constructor(e,t,i,r){super(e,t,i),this.username=r}}class YM extends Ja{constructor(e,t){super(e,"facebook.com",t)}}class WM extends MR{constructor(e,t){super(e,"github.com",t,typeof(t==null?void 0:t.login)=="string"?t==null?void 0:t.login:null)}}class XM extends Ja{constructor(e,t){super(e,"google.com",t)}}class JM extends MR{constructor(e,t,i){super(e,"twitter.com",t,i)}}function ZM(n){const{user:e,_tokenResponse:t}=n;return e.isAnonymous&&!t?{providerId:null,isNewUser:!1,profile:null}:$M(t)}/**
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
 */class vs{constructor(e,t,i){this.type=e,this.credential=t,this.user=i}static _fromIdtoken(e,t){return new vs("enroll",e,t)}static _fromMfaPendingCredential(e){return new vs("signin",e)}toJSON(){return{multiFactorSession:{[this.type==="enroll"?"idToken":"pendingCredential"]:this.credential}}}static fromJSON(e){var t,i;if(e!=null&&e.multiFactorSession){if(!((t=e.multiFactorSession)===null||t===void 0)&&t.pendingCredential)return vs._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if(!((i=e.multiFactorSession)===null||i===void 0)&&i.idToken)return vs._fromIdtoken(e.multiFactorSession.idToken)}return null}}/**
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
 */class Ly{constructor(e,t,i){this.session=e,this.hints=t,this.signInResolver=i}static _fromError(e,t){const i=ze(e),r=t.customData._serverResponse,s=(r.mfaInfo||[]).map(o=>Ac._fromServerResponse(i,o));z(r.mfaPendingCredential,i,"internal-error");const a=vs._fromMfaPendingCredential(r.mfaPendingCredential);return new Ly(a,s,async o=>{const u=await o._process(i,a);delete r.mfaInfo,delete r.mfaPendingCredential;const c=Object.assign(Object.assign({},r),{idToken:u.idToken,refreshToken:u.refreshToken});switch(t.operationType){case"signIn":const d=await Pn._fromIdTokenResponse(i,t.operationType,c);return await i._updateCurrentUser(d.user),d;case"reauthenticate":return z(t.user,i,"internal-error"),Pn._forOperation(t.user,t.operationType,c);default:At(i,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function eL(n,e){var t;const i=Y(n),r=e;return z(e.customData.operationType,i,"argument-error"),z((t=r.customData._serverResponse)===null||t===void 0?void 0:t.mfaPendingCredential,i,"argument-error"),Ly._fromError(i,r)}/**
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
 */function Jw(n,e){return Ke(n,"POST","/v2/accounts/mfaEnrollment:start",Ge(n,e))}function tL(n,e){return Ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ge(n,e))}function nL(n,e){return Ke(n,"POST","/v2/accounts/mfaEnrollment:withdraw",Ge(n,e))}class Uy{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(i=>Ac._fromServerResponse(e.auth,i)))})}static _fromUser(e){return new Uy(e)}async getSession(){return vs._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const i=e,r=await this.getSession(),s=await Li(this.user,i._process(this.user.auth,r,t));return await this.user._updateTokensIfNecessary(s),this.user.reload()}async unenroll(e){const t=typeof e=="string"?e:e.uid,i=await this.user.getIdToken();try{const r=await Li(this.user,nL(this.user.auth,{idToken:i,mfaEnrollmentId:t}));this.enrolledFactors=this.enrolledFactors.filter(({uid:s})=>s!==t),await this.user._updateTokensIfNecessary(r),await this.user.reload()}catch(r){throw r}}}const Ip=new WeakMap;function iL(n){const e=Y(n);return Ip.has(e)||Ip.set(e,Uy._fromUser(e)),Ip.get(e)}const jd="__sak";/**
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
 */class LR{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(jd,"1"),this.storage.removeItem(jd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const rL=1e3,sL=10;class UR extends LR{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=TR(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const i=this.storage.getItem(t),r=this.localCache[t];i!==r&&e(t,r,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,u)=>{this.notifyListeners(a,u)});return}const i=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const a=this.storage.getItem(i);!t&&this.localCache[i]===a||this.notifyListeners(i,a)},s=this.storage.getItem(i);Bx()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,sL):r()}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const r of Array.from(i))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},rL)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}UR.type="LOCAL";const By=UR;/**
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
 */class BR extends LR{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}BR.type="SESSION";const Ls=BR;/**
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
 */function aL(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Mf{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const i=new Mf(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:i,eventType:r,data:s}=t.data,a=this.handlersMap[r];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:r});const o=Array.from(a).map(async c=>c(t.origin,s)),u=await aL(o);t.ports[0].postMessage({status:"done",eventId:i,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Mf.receivers=[];/**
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
 */function bc(n="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class oL{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let s,a;return new Promise((o,u)=>{const c=bc("",20);r.port1.start();const d=setTimeout(()=>{u(new Error("unsupported_event"))},i);a={messageChannel:r,onMessage(f){const p=f;if(p.data.eventId===c)switch(p.data.status){case"ack":clearTimeout(d),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),o(p.data.response);break;default:clearTimeout(d),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),r.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function tt(){return window}function lL(n){tt().location.href=n}/**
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
 */function zy(){return typeof tt().WorkerGlobalScope<"u"&&typeof tt().importScripts=="function"}async function uL(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function cL(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function hL(){return zy()?self:null}/**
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
 */const zR="firebaseLocalStorageDb",dL=1,Hd="firebaseLocalStorage",FR="fbase_key";class Sc{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Lf(n,e){return n.transaction([Hd],e?"readwrite":"readonly").objectStore(Hd)}function fL(){const n=indexedDB.deleteDatabase(zR);return new Sc(n).toPromise()}function xg(){const n=indexedDB.open(zR,dL);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const i=n.result;try{i.createObjectStore(Hd,{keyPath:FR})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const i=n.result;i.objectStoreNames.contains(Hd)?e(i):(i.close(),await fL(),e(await xg()))})})}async function Zw(n,e,t){const i=Lf(n,!0).put({[FR]:e,value:t});return new Sc(i).toPromise()}async function mL(n,e){const t=Lf(n,!1).get(e),i=await new Sc(t).toPromise();return i===void 0?null:i.value}function eI(n,e){const t=Lf(n,!0).delete(e);return new Sc(t).toPromise()}const pL=800,gL=3;class qR{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await xg(),this.db)}async _withRetries(e){let t=0;for(;;)try{const i=await this._openDb();return await e(i)}catch(i){if(t++>gL)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return zy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Mf._getInstance(hL()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await uL(),!this.activeServiceWorker)return;this.sender=new oL(this.activeServiceWorker);const i=await this.sender._send("ping",{},800);i&&!((e=i[0])===null||e===void 0)&&e.fulfilled&&!((t=i[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||cL()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await xg();return await Zw(e,jd,"1"),await eI(e,jd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(i=>Zw(i,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(i=>mL(i,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>eI(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const s=Lf(r,!1).getAll();return new Sc(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],i=new Set;if(e.length!==0)for(const{fbase_key:r,value:s}of e)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(s)&&(this.notifyListeners(r,s),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const r of Array.from(i))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),pL)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}qR.type="LOCAL";const zu=qR;/**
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
 */function tI(n,e){return Ke(n,"POST","/v2/accounts/mfaSignIn:start",Ge(n,e))}function _L(n,e){return Ke(n,"POST","/v2/accounts/mfaSignIn:finalize",Ge(n,e))}/**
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
 */const Ap=IR("rcb"),yL=new Ec(3e4,6e4);class vL{constructor(){var e;this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!(!((e=tt().grecaptcha)===null||e===void 0)&&e.render)}load(e,t=""){return z(EL(t),e,"argument-error"),this.shouldResolveImmediately(t)&&jw(tt().grecaptcha)?Promise.resolve(tt().grecaptcha):new Promise((i,r)=>{const s=tt().setTimeout(()=>{r(ot(e,"network-request-failed"))},yL.get());tt()[Ap]=()=>{tt().clearTimeout(s),delete tt()[Ap];const o=tt().grecaptcha;if(!o||!jw(o)){r(ot(e,"internal-error"));return}const u=o.render;o.render=(c,d)=>{const f=u(c,d);return this.counter++,f},this.hostLanguage=t,i(o)};const a=`${Kx()}?${Ho({onload:Ap,render:"explicit",hl:t})}`;Oy(a).catch(()=>{clearTimeout(s),r(ot(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){var t;return!!(!((t=tt().grecaptcha)===null||t===void 0)&&t.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function EL(n){return n.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(n)}class TL{async load(e){return new Xx(e)}clearedOneInstance(){}}/**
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
 */const lu="recaptcha",wL={theme:"light",type:"image"};let IL=class{constructor(e,t,i=Object.assign({},wL)){this.parameters=i,this.type=lu,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=ze(e),this.isInvisible=this.parameters.size==="invisible",z(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");const r=typeof t=="string"?document.getElementById(t):t;z(r,this.auth,"argument-error"),this.container=r,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new TL:new vL,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),i=t.getResponse(e);return i||new Promise(r=>{const s=a=>{a&&(this.tokenChangeListeners.delete(s),r(a))};this.tokenChangeListeners.add(s),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){z(!this.parameters.sitekey,this.auth,"argument-error"),z(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),z(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(i=>i(t)),typeof e=="function")e(t);else if(typeof e=="string"){const i=tt()[e];typeof i=="function"&&i(t)}}}assertNotDestroyed(){z(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement("div");e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){z(Py()&&!zy(),this.auth,"internal-error"),await AL(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await Rx(this.auth);z(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return z(this.recaptcha,this.auth,"internal-error"),this.recaptcha}};function AL(){let n=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}n=()=>e(),window.addEventListener("load",n)}).catch(e=>{throw n&&window.removeEventListener("load",n),e})}/**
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
 */class Fy{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=Ns._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function bL(n,e,t){if(Ve(n.app))return Promise.reject(gt(n));const i=ze(n),r=await Uf(i,e,Y(t));return new Fy(r,s=>kf(i,s))}async function SL(n,e,t){const i=Y(n);await Vf(!1,i,"phone");const r=await Uf(i.auth,e,Y(t));return new Fy(r,s=>OR(i,s))}async function RL(n,e,t){const i=Y(n);if(Ve(i.auth.app))return Promise.reject(gt(i.auth));const r=await Uf(i.auth,e,Y(t));return new Fy(r,s=>VR(i,s))}async function Uf(n,e,t){var i;if(!n._getRecaptchaConfig())try{await iM(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){const s=r.session;if("phoneNumber"in r){z(s.type==="enroll",n,"internal-error");const a={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Cr(n,a,"mfaSmsEnrollment",async(d,f)=>{if(f.phoneEnrollmentInfo.captchaResponse===ou){z((t==null?void 0:t.type)===lu,d,"argument-error");const p=await bp(d,f,t);return Jw(d,p)}return Jw(d,f)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).phoneSessionInfo.sessionInfo}else{z(s.type==="signin",n,"internal-error");const a=((i=r.multiFactorHint)===null||i===void 0?void 0:i.uid)||r.multiFactorUid;z(a,n,"missing-multi-factor-info");const o={mfaPendingCredential:s.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Cr(n,o,"mfaSmsSignIn",async(f,p)=>{if(p.phoneSignInInfo.captchaResponse===ou){z((t==null?void 0:t.type)===lu,f,"argument-error");const g=await bp(f,p,t);return tI(f,g)}return tI(f,p)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneResponseInfo.sessionInfo}}else{const s={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Cr(n,s,"sendVerificationCode",async(c,d)=>{if(d.captchaResponse===ou){z((t==null?void 0:t.type)===lu,c,"argument-error");const f=await bp(c,d,t);return Ww(c,f)}return Ww(c,d)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t==null||t._reset()}}async function CL(n,e){const t=Y(n);if(Ve(t.auth.app))return Promise.reject(gt(t.auth));await Vy(t,e)}async function bp(n,e,t){z(t.type===lu,n,"argument-error");const i=await t.verify();z(typeof i=="string",n,"argument-error");const r=Object.assign({},e);if("phoneEnrollmentInfo"in r){const s=r.phoneEnrollmentInfo.phoneNumber,a=r.phoneEnrollmentInfo.captchaResponse,o=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:i,captchaResponse:a,clientType:o,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){const s=r.phoneSignInInfo.captchaResponse,a=r.phoneSignInInfo.clientType,o=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:s,clientType:a,recaptchaVersion:o}}),r}else return Object.assign(r,{recaptchaToken:i}),r}/**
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
 */let Us=class Hh{constructor(e){this.providerId=Hh.PROVIDER_ID,this.auth=ze(e)}verifyPhoneNumber(e,t){return Uf(this.auth,e,Y(t))}static credential(e,t){return Ns._fromVerification(e,t)}static credentialFromResult(e){const t=e;return Hh.credentialFromTaggedObject(t)}static credentialFromError(e){return Hh.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:i}=e;return t&&i?Ns._fromTokenResponse(t,i):null}};Us.PROVIDER_ID="phone";Us.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function ea(n,e){return e?un(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class qy extends Ko{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Pi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Pi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Pi(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function DL(n){return NR(n.auth,new qy(n),n.bypassAuthState)}function PL(n){const{auth:e,user:t}=n;return z(t,e,"internal-error"),PR(t,new qy(n),n.bypassAuthState)}async function NL(n){const{auth:e,user:t}=n;return z(t,e,"internal-error"),Vy(t,new qy(n),n.bypassAuthState)}/**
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
 */class jR{constructor(e,t,i,r,s=!1){this.auth=e,this.resolver=i,this.user=r,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:i,postBody:r,tenantId:s,error:a,type:o}=e;if(a){this.reject(a);return}const u={auth:this.auth,requestUri:t,sessionId:i,tenantId:s||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(u))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return DL;case"linkViaPopup":case"linkViaRedirect":return NL;case"reauthViaPopup":case"reauthViaRedirect":return PL;default:At(this.auth,"internal-error")}}resolve(e){Fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const OL=new Ec(2e3,1e4);async function VL(n,e,t){if(Ve(n.app))return Promise.reject(ot(n,"operation-not-supported-in-this-environment"));const i=ze(n);Go(n,e,qi);const r=ea(i,t);return new Si(i,"signInViaPopup",e,r).executeNotNull()}async function kL(n,e,t){const i=Y(n);if(Ve(i.auth.app))return Promise.reject(ot(i.auth,"operation-not-supported-in-this-environment"));Go(i.auth,e,qi);const r=ea(i.auth,t);return new Si(i.auth,"reauthViaPopup",e,r,i).executeNotNull()}async function xL(n,e,t){const i=Y(n);Go(i.auth,e,qi);const r=ea(i.auth,t);return new Si(i.auth,"linkViaPopup",e,r,i).executeNotNull()}class Si extends jR{constructor(e,t,i,r,s){super(e,t,r,s),this.provider=i,this.authWindow=null,this.pollId=null,Si.currentPopupAction&&Si.currentPopupAction.cancel(),Si.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){Fn(this.filter.length===1,"Popup operations only handle one event");const e=bc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ot(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ot(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Si.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,i;if(!((i=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||i===void 0)&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ot(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,OL.get())};e()}}Si.currentPopupAction=null;/**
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
 */const ML="pendingRedirect",uu=new Map;class LL extends jR{constructor(e,t,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,i),this.eventId=null}async execute(){let e=uu.get(this.auth._key());if(!e){try{const i=await UL(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(t){e=()=>Promise.reject(t)}uu.set(this.auth._key(),e)}return this.bypassAuthState||uu.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function UL(n,e){const t=GR(e),i=HR(n);if(!await i._isAvailable())return!1;const r=await i._get(t)==="true";return await i._remove(t),r}async function jy(n,e){return HR(n)._set(GR(e),"true")}function BL(){uu.clear()}function Hy(n,e){uu.set(n._key(),e)}function HR(n){return un(n._redirectPersistence)}function GR(n){return Ps(ML,n.config.apiKey,n.name)}/**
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
 */function zL(n,e,t){return FL(n,e,t)}async function FL(n,e,t){if(Ve(n.app))return Promise.reject(gt(n));const i=ze(n);Go(n,e,qi),await i._initializationPromise;const r=ea(i,t);return await jy(r,i),r._openRedirect(i,e,"signInViaRedirect")}function qL(n,e,t){return jL(n,e,t)}async function jL(n,e,t){const i=Y(n);if(Go(i.auth,e,qi),Ve(i.auth.app))return Promise.reject(gt(i.auth));await i.auth._initializationPromise;const r=ea(i.auth,t);await jy(r,i.auth);const s=await KR(i);return r._openRedirect(i.auth,e,"reauthViaRedirect",s)}function HL(n,e,t){return GL(n,e,t)}async function GL(n,e,t){const i=Y(n);Go(i.auth,e,qi),await i.auth._initializationPromise;const r=ea(i.auth,t);await Vf(!1,i,e.providerId),await jy(r,i.auth);const s=await KR(i);return r._openRedirect(i.auth,e,"linkViaRedirect",s)}async function KL(n,e){return await ze(n)._initializationPromise,Bf(n,e,!1)}async function Bf(n,e,t=!1){if(Ve(n.app))return Promise.reject(gt(n));const i=ze(n),r=ea(i,e),a=await new LL(i,r,t).execute();return a&&!t&&(delete a.user._redirectEventId,await i._persistUserIfCurrent(a.user),await i._setRedirectUser(null,e)),a}async function KR(n){const e=bc(`${n.uid}:::`);return n._redirectEventId=e,await n.auth._setRedirectUser(n),await n.auth._persistUserIfCurrent(n),e}/**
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
 */const QL=10*60*1e3;class QR{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(t=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!$L(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var i;if(e.error&&!$R(e)){const r=((i=e.error.code)===null||i===void 0?void 0:i.split("auth/")[1])||"internal-error";t.onError(ot(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const i=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=QL&&this.cachedEventUids.clear(),this.cachedEventUids.has(nI(e))}saveEventToCache(e){this.cachedEventUids.add(nI(e)),this.lastProcessedEventTime=Date.now()}}function nI(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function $R({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function $L(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return $R(n);default:return!1}}/**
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
 */async function YR(n,e={}){return Ke(n,"GET","/v1/projects",e)}/**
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
 */const YL=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,WL=/^https?/;async function XL(n){if(n.config.emulator)return;const{authorizedDomains:e}=await YR(n);for(const t of e)try{if(JL(t))return}catch{}At(n,"unauthorized-domain")}function JL(n){const e=Lu(),{protocol:t,hostname:i}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&i===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===i}if(!WL.test(t))return!1;if(YL.test(n))return i===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(i)}/**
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
 */const ZL=new Ec(3e4,6e4);function iI(){const n=tt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function e4(n){return new Promise((e,t)=>{var i,r,s;function a(){iI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{iI(),t(ot(n,"network-request-failed"))},timeout:ZL.get()})}if(!((r=(i=tt().gapi)===null||i===void 0?void 0:i.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((s=tt().gapi)===null||s===void 0)&&s.load)a();else{const o=IR("iframefcb");return tt()[o]=()=>{gapi.load?a():t(ot(n,"network-request-failed"))},Oy(`${$x()}?onload=${o}`).catch(u=>t(u))}}).catch(e=>{throw Gh=null,e})}let Gh=null;function t4(n){return Gh=Gh||e4(n),Gh}/**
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
 */const n4=new Ec(5e3,15e3),i4="__/auth/iframe",r4="emulator/auth/iframe",s4={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},a4=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function o4(n){const e=n.config;z(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Ny(e,r4):`https://${n.config.authDomain}/${i4}`,i={apiKey:e.apiKey,appName:n.name,v:Yr},r=a4.get(n.config.apiHost);r&&(i.eid=r);const s=n._getFrameworks();return s.length&&(i.fw=s.join(",")),`${t}?${Ho(i).slice(1)}`}async function l4(n){const e=await t4(n),t=tt().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:o4(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:s4,dontclear:!0},i=>new Promise(async(r,s)=>{await i.restyle({setHideOnLeave:!1});const a=ot(n,"network-request-failed"),o=tt().setTimeout(()=>{s(a)},n4.get());function u(){tt().clearTimeout(o),r(i)}i.ping(u).then(u,()=>{s(a)})}))}/**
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
 */const u4={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},c4=500,h4=600,d4="_blank",f4="http://localhost";class rI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function m4(n,e,t,i=c4,r=h4){const s=Math.max((window.screen.availHeight-r)/2,0).toString(),a=Math.max((window.screen.availWidth-i)/2,0).toString();let o="";const u=Object.assign(Object.assign({},u4),{width:i.toString(),height:r.toString(),top:s,left:a}),c=Be().toLowerCase();t&&(o=_R(c)?d4:t),pR(c)&&(e=e||f4,u.scrollbars="yes");const d=Object.entries(u).reduce((p,[g,R])=>`${p}${g}=${R},`,"");if(Ux(c)&&o!=="_self")return p4(e||"",o),new rI(null);const f=window.open(e||"",o,d);z(f,n,"popup-blocked");try{f.focus()}catch{}return new rI(f)}function p4(n,e){const t=document.createElement("a");t.href=n,t.target=e;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(i)}/**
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
 */const g4="__/auth/handler",_4="emulator/auth/handler",y4=encodeURIComponent("fac");async function Mg(n,e,t,i,r,s){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:i,v:Yr,eventId:r};if(e instanceof qi){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",GV(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,f]of Object.entries(s||{}))a[d]=f}if(e instanceof Qo){const d=e.getScopes().filter(f=>f!=="");d.length>0&&(a.scopes=d.join(","))}n.tenantId&&(a.tid=n.tenantId);const o=a;for(const d of Object.keys(o))o[d]===void 0&&delete o[d];const u=await n._getAppCheckToken(),c=u?`#${y4}=${encodeURIComponent(u)}`:"";return`${v4(n)}?${Ho(o).slice(1)}${c}`}function v4({config:n}){return n.emulator?Ny(n,_4):`https://${n.authDomain}/${g4}`}/**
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
 */const Sp="webStorageSupport";class E4{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ls,this._completeRedirectFn=Bf,this._overrideRedirectResult=Hy}async _openPopup(e,t,i,r){var s;Fn((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const a=await Mg(e,t,i,Lu(),r);return m4(e,a,bc())}async _openRedirect(e,t,i,r){await this._originValidation(e);const s=await Mg(e,t,i,Lu(),r);return lL(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:s}=this.eventManagers[t];return r?Promise.resolve(r):(Fn(s,"If manager is not set, promise should be"),s)}const i=this.initAndGetManager(e);return this.eventManagers[t]={promise:i},i.catch(()=>{delete this.eventManagers[t]}),i}async initAndGetManager(e){const t=await l4(e),i=new QR(e);return t.register("authEvent",r=>(z(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:i.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=t,i}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Sp,{type:Sp},r=>{var s;const a=(s=r==null?void 0:r[0])===null||s===void 0?void 0:s[Sp];a!==void 0&&t(!!a),At(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=XL(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return TR()||gR()||wc()}}const T4=E4;class w4{constructor(e){this.factorId=e}_process(e,t,i){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,i);case"signin":return this._finalizeSignIn(e,t.credential);default:return Zn("unexpected MultiFactorSessionType")}}}class Gy extends w4{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new Gy(e)}_finalizeEnroll(e,t,i){return tL(e,{idToken:t,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return _L(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class WR{constructor(){}static assertion(e){return Gy._fromCredential(e)}}WR.FACTOR_ID="phone";var sI="@firebase/auth",aI="1.10.8";/**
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
 */class I4{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(i=>{e((i==null?void 0:i.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function A4(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function b4(n){Ur(new li("auth",(e,{options:t})=>{const i=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=i.options;z(a&&!a.includes(":"),"invalid-api-key",{appName:i.name});const u={apiKey:a,authDomain:o,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:wR(n)},c=new Hx(i,r,s,u);return rM(c,t),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),Ur(new li("auth-internal",e=>{const t=ze(e.getProvider("auth").getImmediate());return(i=>new I4(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Un(sI,aI,A4(n)),Un(sI,aI,"esm2017")}/**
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
 */const S4=5*60;VV("authIdTokenMaxAge");function R4(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Gx({loadJS(n){return new Promise((e,t)=>{const i=document.createElement("script");i.setAttribute("src",n),i.onload=e,i.onerror=r=>{const s=ot("internal-error");s.customData=r,t(s)},i.type="text/javascript",i.charset="UTF-8",R4().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});b4("Browser");/**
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
 */function Bs(){return window}/**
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
 */const C4=2e3;async function D4(n,e,t){var i;const{BuildInfo:r}=Bs();Fn(e.sessionId,"AuthEvent did not contain a session ID");const s=await k4(e.sessionId),a={};return wc()?a.ibi=r.packageName:Tc()?a.apn=r.packageName:At(n,"operation-not-supported-in-this-environment"),r.displayName&&(a.appDisplayName=r.displayName),a.sessionId=s,Mg(n,t,e.type,void 0,(i=e.eventId)!==null&&i!==void 0?i:void 0,a)}async function P4(n){const{BuildInfo:e}=Bs(),t={};wc()?t.iosBundleId=e.packageName:Tc()?t.androidPackageName=e.packageName:At(n,"operation-not-supported-in-this-environment"),await YR(n,t)}function N4(n){const{cordova:e}=Bs();return new Promise(t=>{e.plugins.browsertab.isAvailable(i=>{let r=null;i?e.plugins.browsertab.openUrl(n):r=e.InAppBrowser.open(n,Lx()?"_blank":"_system","location=yes"),t(r)})})}async function O4(n,e,t){const{cordova:i}=Bs();let r=()=>{};try{await new Promise((s,a)=>{let o=null;function u(){var f;s();const p=(f=i.plugins.browsertab)===null||f===void 0?void 0:f.close;typeof p=="function"&&p(),typeof(t==null?void 0:t.close)=="function"&&t.close()}function c(){o||(o=window.setTimeout(()=>{a(ot(n,"redirect-cancelled-by-user"))},C4))}function d(){(document==null?void 0:document.visibilityState)==="visible"&&c()}e.addPassiveListener(u),document.addEventListener("resume",c,!1),Tc()&&document.addEventListener("visibilitychange",d,!1),r=()=>{e.removePassiveListener(u),document.removeEventListener("resume",c,!1),document.removeEventListener("visibilitychange",d,!1),o&&window.clearTimeout(o)}})}finally{r()}}function V4(n){var e,t,i,r,s,a,o,u,c,d;const f=Bs();z(typeof((e=f==null?void 0:f.universalLinks)===null||e===void 0?void 0:e.subscribe)=="function",n,"invalid-cordova-configuration",{missingPlugin:"cordova-universal-links-plugin-fix"}),z(typeof((t=f==null?void 0:f.BuildInfo)===null||t===void 0?void 0:t.packageName)<"u",n,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-buildInfo"}),z(typeof((s=(r=(i=f==null?void 0:f.cordova)===null||i===void 0?void 0:i.plugins)===null||r===void 0?void 0:r.browsertab)===null||s===void 0?void 0:s.openUrl)=="function",n,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),z(typeof((u=(o=(a=f==null?void 0:f.cordova)===null||a===void 0?void 0:a.plugins)===null||o===void 0?void 0:o.browsertab)===null||u===void 0?void 0:u.isAvailable)=="function",n,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),z(typeof((d=(c=f==null?void 0:f.cordova)===null||c===void 0?void 0:c.InAppBrowser)===null||d===void 0?void 0:d.open)=="function",n,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-inappbrowser"})}async function k4(n){const e=x4(n),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(r=>r.toString(16).padStart(2,"0")).join("")}function x4(n){if(Fn(/[0-9a-zA-Z]+/.test(n),"Can only convert alpha-numeric strings"),typeof TextEncoder<"u")return new TextEncoder().encode(n);const e=new ArrayBuffer(n.length),t=new Uint8Array(e);for(let i=0;i<n.length;i++)t[i]=n.charCodeAt(i);return t}/**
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
 */const M4=20;class L4 extends QR{constructor(){super(...arguments),this.passiveListeners=new Set,this.initPromise=new Promise(e=>{this.resolveInitialized=e})}addPassiveListener(e){this.passiveListeners.add(e)}removePassiveListener(e){this.passiveListeners.delete(e)}resetRedirect(){this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1}onEvent(e){return this.resolveInitialized(),this.passiveListeners.forEach(t=>t(e)),super.onEvent(e)}async initialized(){await this.initPromise}}function U4(n,e,t=null){return{type:e,eventId:t,urlResponse:null,sessionId:F4(),postBody:null,tenantId:n.tenantId,error:ot(n,"no-auth-event")}}function B4(n,e){return Lg()._set(Ug(n),e)}async function oI(n){const e=await Lg()._get(Ug(n));return e&&await Lg()._remove(Ug(n)),e}function z4(n,e){var t,i;const r=j4(e);if(r.includes("/__/auth/callback")){const s=Kh(r),a=s.firebaseError?q4(decodeURIComponent(s.firebaseError)):null,o=(i=(t=a==null?void 0:a.code)===null||t===void 0?void 0:t.split("auth/"))===null||i===void 0?void 0:i[1],u=o?ot(o):null;return u?{type:n.type,eventId:n.eventId,tenantId:n.tenantId,error:u,urlResponse:null,sessionId:null,postBody:null}:{type:n.type,eventId:n.eventId,tenantId:n.tenantId,sessionId:n.sessionId,urlResponse:r,postBody:null}}return null}function F4(){const n=[],e="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let t=0;t<M4;t++){const i=Math.floor(Math.random()*e.length);n.push(e.charAt(i))}return n.join("")}function Lg(){return un(By)}function Ug(n){return Ps("authEvent",n.config.apiKey,n.name)}function q4(n){try{return JSON.parse(n)}catch{return null}}function j4(n){const e=Kh(n),t=e.link?decodeURIComponent(e.link):void 0,i=Kh(t).link,r=e.deep_link_id?decodeURIComponent(e.deep_link_id):void 0;return Kh(r).link||r||i||t||n}function Kh(n){if(!(n!=null&&n.includes("?")))return{};const[e,...t]=n.split("?");return za(t.join("?"))}/**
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
 */const H4=500;class G4{constructor(){this._redirectPersistence=Ls,this._shouldInitProactively=!0,this.eventManagers=new Map,this.originValidationPromises={},this._completeRedirectFn=Bf,this._overrideRedirectResult=Hy}async _initialize(e){const t=e._key();let i=this.eventManagers.get(t);return i||(i=new L4(e),this.eventManagers.set(t,i),this.attachCallbackListeners(e,i)),i}_openPopup(e){At(e,"operation-not-supported-in-this-environment")}async _openRedirect(e,t,i,r){V4(e);const s=await this._initialize(e);await s.initialized(),s.resetRedirect(),BL(),await this._originValidation(e);const a=U4(e,i,r);await B4(e,a);const o=await D4(e,a,t),u=await N4(o);return O4(e,s,u)}_isIframeWebStorageSupported(e,t){throw new Error("Method not implemented.")}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=P4(e)),this.originValidationPromises[t]}attachCallbackListeners(e,t){const{universalLinks:i,handleOpenURL:r,BuildInfo:s}=Bs(),a=setTimeout(async()=>{await oI(e),t.onEvent(lI())},H4),o=async d=>{clearTimeout(a);const f=await oI(e);let p=null;f&&(d!=null&&d.url)&&(p=z4(f,d.url)),t.onEvent(p||lI())};typeof i<"u"&&typeof i.subscribe=="function"&&i.subscribe(null,o);const u=r,c=`${s.packageName.toLowerCase()}://`;Bs().handleOpenURL=async d=>{if(d.toLowerCase().startsWith(c)&&o({url:d}),typeof u=="function")try{u(d)}catch(f){console.error(f)}}}}const K4=G4;function lI(){return{type:"unknown",eventId:null,sessionId:null,urlResponse:null,postBody:null,tenantId:null,error:ot("no-auth-event")}}/**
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
 */function Q4(n,e){ze(n)._logFramework(e)}var $4="@firebase/auth-compat",Y4="0.5.28";/**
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
 */const W4=1e3;function cu(){var n;return((n=self==null?void 0:self.location)===null||n===void 0?void 0:n.protocol)||null}function X4(){return cu()==="http:"||cu()==="https:"}function XR(n=Be()){return!!((cu()==="file:"||cu()==="ionic:"||cu()==="capacitor:")&&n.toLowerCase().match(/iphone|ipad|ipod|android/))}function J4(){return wy()||Cf()}function Z4(){return jS()&&(document==null?void 0:document.documentMode)===11}function eU(n=Be()){return/Edge\/\d+/.test(n)}function tU(n=Be()){return Z4()||eU(n)}function JR(){try{const n=self.localStorage,e=bc();if(n)return n.setItem(e,"1"),n.removeItem(e),tU()?ku():!0}catch{return Ky()&&ku()}return!1}function Ky(){return typeof globalThis<"u"&&"WorkerGlobalScope"in globalThis&&"importScripts"in globalThis}function Rp(){return(X4()||qS()||XR())&&!J4()&&JR()&&!Ky()}function ZR(){return XR()&&typeof document<"u"}async function nU(){return ZR()?new Promise(n=>{const e=setTimeout(()=>{n(!1)},W4);document.addEventListener("deviceready",()=>{clearTimeout(e),n(!0)})}):!1}function iU(){return typeof window<"u"?window:null}/**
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
 */const on={LOCAL:"local",NONE:"none",SESSION:"session"},bl=z,e1="persistence";function rU(n,e){if(bl(Object.values(on).includes(e),n,"invalid-persistence-type"),wy()){bl(e!==on.SESSION,n,"unsupported-persistence-type");return}if(Cf()){bl(e===on.NONE,n,"unsupported-persistence-type");return}if(Ky()){bl(e===on.NONE||e===on.LOCAL&&ku(),n,"unsupported-persistence-type");return}bl(e===on.NONE||JR(),n,"unsupported-persistence-type")}async function Bg(n){await n._initializationPromise;const e=t1(),t=Ps(e1,n.config.apiKey,n.name);e&&e.setItem(t,n._getPersistenceType())}function sU(n,e){const t=t1();if(!t)return[];const i=Ps(e1,n,e);switch(t.getItem(i)){case on.NONE:return[po];case on.LOCAL:return[zu,Ls];case on.SESSION:return[Ls];default:return[]}}function t1(){var n;try{return((n=iU())===null||n===void 0?void 0:n.sessionStorage)||null}catch{return null}}/**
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
 */const aU=z;class gr{constructor(){this.browserResolver=un(T4),this.cordovaResolver=un(K4),this.underlyingResolver=null,this._redirectPersistence=Ls,this._completeRedirectFn=Bf,this._overrideRedirectResult=Hy}async _initialize(e){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._initialize(e)}async _openPopup(e,t,i,r){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openPopup(e,t,i,r)}async _openRedirect(e,t,i,r){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openRedirect(e,t,i,r)}_isIframeWebStorageSupported(e,t){this.assertedUnderlyingResolver._isIframeWebStorageSupported(e,t)}_originValidation(e){return this.assertedUnderlyingResolver._originValidation(e)}get _shouldInitProactively(){return ZR()||this.browserResolver._shouldInitProactively}get assertedUnderlyingResolver(){return aU(this.underlyingResolver,"internal-error"),this.underlyingResolver}async selectUnderlyingResolver(){if(this.underlyingResolver)return;const e=await nU();this.underlyingResolver=e?this.cordovaResolver:this.browserResolver}}/**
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
 */function n1(n){return n.unwrap()}function oU(n){return n.wrapped()}/**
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
 */function lU(n){return i1(n)}function uU(n,e){var t;const i=(t=e.customData)===null||t===void 0?void 0:t._tokenResponse;if((e==null?void 0:e.code)==="auth/multi-factor-auth-required"){const r=e;r.resolver=new cU(n,eL(n,e))}else if(i){const r=i1(e),s=e;r&&(s.credential=r,s.tenantId=i.tenantId||void 0,s.email=i.email||void 0,s.phoneNumber=i.phoneNumber||void 0)}}function i1(n){const{_tokenResponse:e}=n instanceof Ft?n.customData:n;if(!e)return null;if(!(n instanceof Ft)&&"temporaryProof"in e&&"phoneNumber"in e)return Us.credentialFromResult(n);const t=e.providerId;if(!t||t===Il.PASSWORD)return null;let i;switch(t){case Il.GOOGLE:i=Yn;break;case Il.FACEBOOK:i=$n;break;case Il.GITHUB:i=Wn;break;case Il.TWITTER:i=Xn;break;default:const{oauthIdToken:r,oauthAccessToken:s,oauthTokenSecret:a,pendingToken:o,nonce:u}=e;return!s&&!a&&!r&&!o?null:o?t.startsWith("saml.")?go._create(t,o):ui._fromParams({providerId:t,signInMethod:t,pendingToken:o,idToken:r,accessToken:s}):new Xa(t).credential({idToken:r,accessToken:s,rawNonce:u})}return n instanceof Ft?i.credentialFromError(n):i.credentialFromResult(n)}function $t(n,e){return e.catch(t=>{throw t instanceof Ft&&uU(n,t),t}).then(t=>{const i=t.operationType,r=t.user;return{operationType:i,credential:lU(t),additionalUserInfo:ZM(t),user:zf.getOrCreate(r)}})}async function zg(n,e){const t=await e;return{verificationId:t.verificationId,confirm:i=>$t(n,t.confirm(i))}}class cU{constructor(e,t){this.resolver=t,this.auth=oU(e)}get session(){return this.resolver.session}get hints(){return this.resolver.hints}resolveSignIn(e){return $t(n1(this.auth),this.resolver.resolveSignIn(e))}}/**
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
 */let zf=class Ul{constructor(e){this._delegate=e,this.multiFactor=iL(e)}static getOrCreate(e){return Ul.USER_MAP.has(e)||Ul.USER_MAP.set(e,new Ul(e)),Ul.USER_MAP.get(e)}delete(){return this._delegate.delete()}reload(){return this._delegate.reload()}toJSON(){return this._delegate.toJSON()}getIdTokenResult(e){return this._delegate.getIdTokenResult(e)}getIdToken(e){return this._delegate.getIdToken(e)}linkAndRetrieveDataWithCredential(e){return this.linkWithCredential(e)}async linkWithCredential(e){return $t(this.auth,OR(this._delegate,e))}async linkWithPhoneNumber(e,t){return zg(this.auth,SL(this._delegate,e,t))}async linkWithPopup(e){return $t(this.auth,xL(this._delegate,e,gr))}async linkWithRedirect(e){return await Bg(ze(this.auth)),HL(this._delegate,e,gr)}reauthenticateAndRetrieveDataWithCredential(e){return this.reauthenticateWithCredential(e)}async reauthenticateWithCredential(e){return $t(this.auth,VR(this._delegate,e))}reauthenticateWithPhoneNumber(e,t){return zg(this.auth,RL(this._delegate,e,t))}reauthenticateWithPopup(e){return $t(this.auth,kL(this._delegate,e,gr))}async reauthenticateWithRedirect(e){return await Bg(ze(this.auth)),qL(this._delegate,e,gr)}sendEmailVerification(e){return qM(this._delegate,e)}async unlink(e){return await CM(this._delegate,e),this}updateEmail(e){return KM(this._delegate,e)}updatePassword(e){return QM(this._delegate,e)}updatePhoneNumber(e){return CL(this._delegate,e)}updateProfile(e){return GM(this._delegate,e)}verifyBeforeUpdateEmail(e,t){return jM(this._delegate,e,t)}get emailVerified(){return this._delegate.emailVerified}get isAnonymous(){return this._delegate.isAnonymous}get metadata(){return this._delegate.metadata}get phoneNumber(){return this._delegate.phoneNumber}get providerData(){return this._delegate.providerData}get refreshToken(){return this._delegate.refreshToken}get tenantId(){return this._delegate.tenantId}get displayName(){return this._delegate.displayName}get email(){return this._delegate.email}get photoURL(){return this._delegate.photoURL}get providerId(){return this._delegate.providerId}get uid(){return this._delegate.uid}get auth(){return this._delegate.auth}};zf.USER_MAP=new WeakMap;/**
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
 */const Sl=z;class Fg{constructor(e,t){if(this.app=e,t.isInitialized()){this._delegate=t.getImmediate(),this.linkUnderlyingAuth();return}const{apiKey:i}=e.options;Sl(i,"invalid-api-key",{appName:e.name}),Sl(i,"invalid-api-key",{appName:e.name});const r=typeof window<"u"?gr:void 0;this._delegate=t.initialize({options:{persistence:hU(i,e.name),popupRedirectResolver:r}}),this._delegate._updateErrorMap(_x),this.linkUnderlyingAuth()}get emulatorConfig(){return this._delegate.emulatorConfig}get currentUser(){return this._delegate.currentUser?zf.getOrCreate(this._delegate.currentUser):null}get languageCode(){return this._delegate.languageCode}set languageCode(e){this._delegate.languageCode=e}get settings(){return this._delegate.settings}get tenantId(){return this._delegate.tenantId}set tenantId(e){this._delegate.tenantId=e}useDeviceLanguage(){this._delegate.useDeviceLanguage()}signOut(){return this._delegate.signOut()}useEmulator(e,t){sM(this._delegate,e,t)}applyActionCode(e){return VM(this._delegate,e)}checkActionCode(e){return kR(this._delegate,e)}confirmPasswordReset(e,t){return OM(this._delegate,e,t)}async createUserWithEmailAndPassword(e,t){return $t(this._delegate,xM(this._delegate,e,t))}fetchProvidersForEmail(e){return this.fetchSignInMethodsForEmail(e)}fetchSignInMethodsForEmail(e){return FM(this._delegate,e)}isSignInWithEmailLink(e){return UM(this._delegate,e)}async getRedirectResult(){Sl(Rp(),this._delegate,"operation-not-supported-in-this-environment");const e=await KL(this._delegate,gr);return e?$t(this._delegate,Promise.resolve(e)):{credential:null,user:null}}addFrameworkForLogging(e){Q4(this._delegate,e)}onAuthStateChanged(e,t,i){const{next:r,error:s,complete:a}=uI(e,t,i);return this._delegate.onAuthStateChanged(r,s,a)}onIdTokenChanged(e,t,i){const{next:r,error:s,complete:a}=uI(e,t,i);return this._delegate.onIdTokenChanged(r,s,a)}sendSignInLinkToEmail(e,t){return LM(this._delegate,e,t)}sendPasswordResetEmail(e,t){return NM(this._delegate,e,t||void 0)}async setPersistence(e){rU(this._delegate,e);let t;switch(e){case on.SESSION:t=Ls;break;case on.LOCAL:t=await un(zu)._isAvailable()?zu:By;break;case on.NONE:t=po;break;default:return At("argument-error",{appName:this._delegate.name})}return this._delegate.setPersistence(t)}signInAndRetrieveDataWithCredential(e){return this.signInWithCredential(e)}signInAnonymously(){return $t(this._delegate,RM(this._delegate))}signInWithCredential(e){return $t(this._delegate,kf(this._delegate,e))}signInWithCustomToken(e){return $t(this._delegate,PM(this._delegate,e))}signInWithEmailAndPassword(e,t){return $t(this._delegate,MM(this._delegate,e,t))}signInWithEmailLink(e,t){return $t(this._delegate,BM(this._delegate,e,t))}signInWithPhoneNumber(e,t){return zg(this._delegate,bL(this._delegate,e,t))}async signInWithPopup(e){return Sl(Rp(),this._delegate,"operation-not-supported-in-this-environment"),$t(this._delegate,VL(this._delegate,e,gr))}async signInWithRedirect(e){return Sl(Rp(),this._delegate,"operation-not-supported-in-this-environment"),await Bg(this._delegate),zL(this._delegate,e,gr)}updateCurrentUser(e){return this._delegate.updateCurrentUser(e)}verifyPasswordResetCode(e){return kM(this._delegate,e)}unwrap(){return this._delegate}_delete(){return this._delegate._delete()}linkUnderlyingAuth(){this._delegate.wrapped=()=>this}}Fg.Persistence=on;function uI(n,e,t){let i=n;typeof n!="function"&&({next:i,error:e,complete:t}=n);const r=i;return{next:a=>r(a&&zf.getOrCreate(a)),error:e,complete:t}}function hU(n,e){const t=sU(n,e);if(typeof self<"u"&&!t.includes(zu)&&t.push(zu),typeof window<"u")for(const i of[By,Ls])t.includes(i)||t.push(i);return t.includes(po)||t.push(po),t}/**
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
 */class Qy{static credential(e,t){return Us.credential(e,t)}constructor(){this.providerId="phone",this._delegate=new Us(n1(xn.auth()))}verifyPhoneNumber(e,t){return this._delegate.verifyPhoneNumber(e,t)}unwrap(){return this._delegate}}Qy.PHONE_SIGN_IN_METHOD=Us.PHONE_SIGN_IN_METHOD;Qy.PROVIDER_ID=Us.PROVIDER_ID;/**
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
 */const dU=z;class fU{constructor(e,t,i=xn.app()){var r;dU((r=i.options)===null||r===void 0?void 0:r.apiKey,"invalid-api-key",{appName:i.name}),this._delegate=new IL(i.auth(),e,t),this.type=this._delegate.type}clear(){this._delegate.clear()}render(){return this._delegate.render()}verify(){return this._delegate.verify()}}/**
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
 */const mU="auth-compat";function pU(n){n.INTERNAL.registerComponent(new li(mU,e=>{const t=e.getProvider("app-compat").getImmediate(),i=e.getProvider("auth");return new Fg(t,i)},"PUBLIC").setServiceProps({ActionCodeInfo:{Operation:{EMAIL_SIGNIN:da.EMAIL_SIGNIN,PASSWORD_RESET:da.PASSWORD_RESET,RECOVER_EMAIL:da.RECOVER_EMAIL,REVERT_SECOND_FACTOR_ADDITION:da.REVERT_SECOND_FACTOR_ADDITION,VERIFY_AND_CHANGE_EMAIL:da.VERIFY_AND_CHANGE_EMAIL,VERIFY_EMAIL:da.VERIFY_EMAIL}},EmailAuthProvider:Wr,FacebookAuthProvider:$n,GithubAuthProvider:Wn,GoogleAuthProvider:Yn,OAuthProvider:Xa,SAMLAuthProvider:Fd,PhoneAuthProvider:Qy,PhoneMultiFactorGenerator:WR,RecaptchaVerifier:fU,TwitterAuthProvider:Xn,Auth:Fg,AuthCredential:Ko,Error:Ft}).setInstantiationMode("LAZY").setMultipleInstances(!1)),n.registerVersion($4,Y4)}pU(xn);var cI=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Dr,r1;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,y){function T(){}T.prototype=y.prototype,E.D=y.prototype,E.prototype=new T,E.prototype.constructor=E,E.C=function(A,S,D){for(var b=Array(arguments.length-2),Nn=2;Nn<arguments.length;Nn++)b[Nn-2]=arguments[Nn];return y.prototype[S].apply(A,b)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(i,t),i.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(E,y,T){T||(T=0);var A=Array(16);if(typeof y=="string")for(var S=0;16>S;++S)A[S]=y.charCodeAt(T++)|y.charCodeAt(T++)<<8|y.charCodeAt(T++)<<16|y.charCodeAt(T++)<<24;else for(S=0;16>S;++S)A[S]=y[T++]|y[T++]<<8|y[T++]<<16|y[T++]<<24;y=E.g[0],T=E.g[1],S=E.g[2];var D=E.g[3],b=y+(D^T&(S^D))+A[0]+3614090360&4294967295;y=T+(b<<7&4294967295|b>>>25),b=D+(S^y&(T^S))+A[1]+3905402710&4294967295,D=y+(b<<12&4294967295|b>>>20),b=S+(T^D&(y^T))+A[2]+606105819&4294967295,S=D+(b<<17&4294967295|b>>>15),b=T+(y^S&(D^y))+A[3]+3250441966&4294967295,T=S+(b<<22&4294967295|b>>>10),b=y+(D^T&(S^D))+A[4]+4118548399&4294967295,y=T+(b<<7&4294967295|b>>>25),b=D+(S^y&(T^S))+A[5]+1200080426&4294967295,D=y+(b<<12&4294967295|b>>>20),b=S+(T^D&(y^T))+A[6]+2821735955&4294967295,S=D+(b<<17&4294967295|b>>>15),b=T+(y^S&(D^y))+A[7]+4249261313&4294967295,T=S+(b<<22&4294967295|b>>>10),b=y+(D^T&(S^D))+A[8]+1770035416&4294967295,y=T+(b<<7&4294967295|b>>>25),b=D+(S^y&(T^S))+A[9]+2336552879&4294967295,D=y+(b<<12&4294967295|b>>>20),b=S+(T^D&(y^T))+A[10]+4294925233&4294967295,S=D+(b<<17&4294967295|b>>>15),b=T+(y^S&(D^y))+A[11]+2304563134&4294967295,T=S+(b<<22&4294967295|b>>>10),b=y+(D^T&(S^D))+A[12]+1804603682&4294967295,y=T+(b<<7&4294967295|b>>>25),b=D+(S^y&(T^S))+A[13]+4254626195&4294967295,D=y+(b<<12&4294967295|b>>>20),b=S+(T^D&(y^T))+A[14]+2792965006&4294967295,S=D+(b<<17&4294967295|b>>>15),b=T+(y^S&(D^y))+A[15]+1236535329&4294967295,T=S+(b<<22&4294967295|b>>>10),b=y+(S^D&(T^S))+A[1]+4129170786&4294967295,y=T+(b<<5&4294967295|b>>>27),b=D+(T^S&(y^T))+A[6]+3225465664&4294967295,D=y+(b<<9&4294967295|b>>>23),b=S+(y^T&(D^y))+A[11]+643717713&4294967295,S=D+(b<<14&4294967295|b>>>18),b=T+(D^y&(S^D))+A[0]+3921069994&4294967295,T=S+(b<<20&4294967295|b>>>12),b=y+(S^D&(T^S))+A[5]+3593408605&4294967295,y=T+(b<<5&4294967295|b>>>27),b=D+(T^S&(y^T))+A[10]+38016083&4294967295,D=y+(b<<9&4294967295|b>>>23),b=S+(y^T&(D^y))+A[15]+3634488961&4294967295,S=D+(b<<14&4294967295|b>>>18),b=T+(D^y&(S^D))+A[4]+3889429448&4294967295,T=S+(b<<20&4294967295|b>>>12),b=y+(S^D&(T^S))+A[9]+568446438&4294967295,y=T+(b<<5&4294967295|b>>>27),b=D+(T^S&(y^T))+A[14]+3275163606&4294967295,D=y+(b<<9&4294967295|b>>>23),b=S+(y^T&(D^y))+A[3]+4107603335&4294967295,S=D+(b<<14&4294967295|b>>>18),b=T+(D^y&(S^D))+A[8]+1163531501&4294967295,T=S+(b<<20&4294967295|b>>>12),b=y+(S^D&(T^S))+A[13]+2850285829&4294967295,y=T+(b<<5&4294967295|b>>>27),b=D+(T^S&(y^T))+A[2]+4243563512&4294967295,D=y+(b<<9&4294967295|b>>>23),b=S+(y^T&(D^y))+A[7]+1735328473&4294967295,S=D+(b<<14&4294967295|b>>>18),b=T+(D^y&(S^D))+A[12]+2368359562&4294967295,T=S+(b<<20&4294967295|b>>>12),b=y+(T^S^D)+A[5]+4294588738&4294967295,y=T+(b<<4&4294967295|b>>>28),b=D+(y^T^S)+A[8]+2272392833&4294967295,D=y+(b<<11&4294967295|b>>>21),b=S+(D^y^T)+A[11]+1839030562&4294967295,S=D+(b<<16&4294967295|b>>>16),b=T+(S^D^y)+A[14]+4259657740&4294967295,T=S+(b<<23&4294967295|b>>>9),b=y+(T^S^D)+A[1]+2763975236&4294967295,y=T+(b<<4&4294967295|b>>>28),b=D+(y^T^S)+A[4]+1272893353&4294967295,D=y+(b<<11&4294967295|b>>>21),b=S+(D^y^T)+A[7]+4139469664&4294967295,S=D+(b<<16&4294967295|b>>>16),b=T+(S^D^y)+A[10]+3200236656&4294967295,T=S+(b<<23&4294967295|b>>>9),b=y+(T^S^D)+A[13]+681279174&4294967295,y=T+(b<<4&4294967295|b>>>28),b=D+(y^T^S)+A[0]+3936430074&4294967295,D=y+(b<<11&4294967295|b>>>21),b=S+(D^y^T)+A[3]+3572445317&4294967295,S=D+(b<<16&4294967295|b>>>16),b=T+(S^D^y)+A[6]+76029189&4294967295,T=S+(b<<23&4294967295|b>>>9),b=y+(T^S^D)+A[9]+3654602809&4294967295,y=T+(b<<4&4294967295|b>>>28),b=D+(y^T^S)+A[12]+3873151461&4294967295,D=y+(b<<11&4294967295|b>>>21),b=S+(D^y^T)+A[15]+530742520&4294967295,S=D+(b<<16&4294967295|b>>>16),b=T+(S^D^y)+A[2]+3299628645&4294967295,T=S+(b<<23&4294967295|b>>>9),b=y+(S^(T|~D))+A[0]+4096336452&4294967295,y=T+(b<<6&4294967295|b>>>26),b=D+(T^(y|~S))+A[7]+1126891415&4294967295,D=y+(b<<10&4294967295|b>>>22),b=S+(y^(D|~T))+A[14]+2878612391&4294967295,S=D+(b<<15&4294967295|b>>>17),b=T+(D^(S|~y))+A[5]+4237533241&4294967295,T=S+(b<<21&4294967295|b>>>11),b=y+(S^(T|~D))+A[12]+1700485571&4294967295,y=T+(b<<6&4294967295|b>>>26),b=D+(T^(y|~S))+A[3]+2399980690&4294967295,D=y+(b<<10&4294967295|b>>>22),b=S+(y^(D|~T))+A[10]+4293915773&4294967295,S=D+(b<<15&4294967295|b>>>17),b=T+(D^(S|~y))+A[1]+2240044497&4294967295,T=S+(b<<21&4294967295|b>>>11),b=y+(S^(T|~D))+A[8]+1873313359&4294967295,y=T+(b<<6&4294967295|b>>>26),b=D+(T^(y|~S))+A[15]+4264355552&4294967295,D=y+(b<<10&4294967295|b>>>22),b=S+(y^(D|~T))+A[6]+2734768916&4294967295,S=D+(b<<15&4294967295|b>>>17),b=T+(D^(S|~y))+A[13]+1309151649&4294967295,T=S+(b<<21&4294967295|b>>>11),b=y+(S^(T|~D))+A[4]+4149444226&4294967295,y=T+(b<<6&4294967295|b>>>26),b=D+(T^(y|~S))+A[11]+3174756917&4294967295,D=y+(b<<10&4294967295|b>>>22),b=S+(y^(D|~T))+A[2]+718787259&4294967295,S=D+(b<<15&4294967295|b>>>17),b=T+(D^(S|~y))+A[9]+3951481745&4294967295,E.g[0]=E.g[0]+y&4294967295,E.g[1]=E.g[1]+(S+(b<<21&4294967295|b>>>11))&4294967295,E.g[2]=E.g[2]+S&4294967295,E.g[3]=E.g[3]+D&4294967295}i.prototype.u=function(E,y){y===void 0&&(y=E.length);for(var T=y-this.blockSize,A=this.B,S=this.h,D=0;D<y;){if(S==0)for(;D<=T;)r(this,E,D),D+=this.blockSize;if(typeof E=="string"){for(;D<y;)if(A[S++]=E.charCodeAt(D++),S==this.blockSize){r(this,A),S=0;break}}else for(;D<y;)if(A[S++]=E[D++],S==this.blockSize){r(this,A),S=0;break}}this.h=S,this.o+=y},i.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var y=1;y<E.length-8;++y)E[y]=0;var T=8*this.o;for(y=E.length-8;y<E.length;++y)E[y]=T&255,T/=256;for(this.u(E),E=Array(16),y=T=0;4>y;++y)for(var A=0;32>A;A+=8)E[T++]=this.g[y]>>>A&255;return E};function s(E,y){var T=o;return Object.prototype.hasOwnProperty.call(T,E)?T[E]:T[E]=y(E)}function a(E,y){this.h=y;for(var T=[],A=!0,S=E.length-1;0<=S;S--){var D=E[S]|0;A&&D==y||(T[S]=D,A=!1)}this.g=T}var o={};function u(E){return-128<=E&&128>E?s(E,function(y){return new a([y|0],0>y?-1:0)}):new a([E|0],0>E?-1:0)}function c(E){if(isNaN(E)||!isFinite(E))return f;if(0>E)return k(c(-E));for(var y=[],T=1,A=0;E>=T;A++)y[A]=E/T|0,T*=4294967296;return new a(y,0)}function d(E,y){if(E.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(E.charAt(0)=="-")return k(d(E.substring(1),y));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var T=c(Math.pow(y,8)),A=f,S=0;S<E.length;S+=8){var D=Math.min(8,E.length-S),b=parseInt(E.substring(S,S+D),y);8>D?(D=c(Math.pow(y,D)),A=A.j(D).add(c(b))):(A=A.j(T),A=A.add(c(b)))}return A}var f=u(0),p=u(1),g=u(16777216);n=a.prototype,n.m=function(){if(O(this))return-k(this).m();for(var E=0,y=1,T=0;T<this.g.length;T++){var A=this.i(T);E+=(0<=A?A:4294967296+A)*y,y*=4294967296}return E},n.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(R(this))return"0";if(O(this))return"-"+k(this).toString(E);for(var y=c(Math.pow(E,6)),T=this,A="";;){var S=N(T,y).g;T=w(T,S.j(y));var D=((0<T.g.length?T.g[0]:T.h)>>>0).toString(E);if(T=S,R(T))return D+A;for(;6>D.length;)D="0"+D;A=D+A}},n.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function R(E){if(E.h!=0)return!1;for(var y=0;y<E.g.length;y++)if(E.g[y]!=0)return!1;return!0}function O(E){return E.h==-1}n.l=function(E){return E=w(this,E),O(E)?-1:R(E)?0:1};function k(E){for(var y=E.g.length,T=[],A=0;A<y;A++)T[A]=~E.g[A];return new a(T,~E.h).add(p)}n.abs=function(){return O(this)?k(this):this},n.add=function(E){for(var y=Math.max(this.g.length,E.g.length),T=[],A=0,S=0;S<=y;S++){var D=A+(this.i(S)&65535)+(E.i(S)&65535),b=(D>>>16)+(this.i(S)>>>16)+(E.i(S)>>>16);A=b>>>16,D&=65535,b&=65535,T[S]=b<<16|D}return new a(T,T[T.length-1]&-2147483648?-1:0)};function w(E,y){return E.add(k(y))}n.j=function(E){if(R(this)||R(E))return f;if(O(this))return O(E)?k(this).j(k(E)):k(k(this).j(E));if(O(E))return k(this.j(k(E)));if(0>this.l(g)&&0>E.l(g))return c(this.m()*E.m());for(var y=this.g.length+E.g.length,T=[],A=0;A<2*y;A++)T[A]=0;for(A=0;A<this.g.length;A++)for(var S=0;S<E.g.length;S++){var D=this.i(A)>>>16,b=this.i(A)&65535,Nn=E.i(S)>>>16,fi=E.i(S)&65535;T[2*A+2*S]+=b*fi,v(T,2*A+2*S),T[2*A+2*S+1]+=D*fi,v(T,2*A+2*S+1),T[2*A+2*S+1]+=b*Nn,v(T,2*A+2*S+1),T[2*A+2*S+2]+=D*Nn,v(T,2*A+2*S+2)}for(A=0;A<y;A++)T[A]=T[2*A+1]<<16|T[2*A];for(A=y;A<2*y;A++)T[A]=0;return new a(T,0)};function v(E,y){for(;(E[y]&65535)!=E[y];)E[y+1]+=E[y]>>>16,E[y]&=65535,y++}function I(E,y){this.g=E,this.h=y}function N(E,y){if(R(y))throw Error("division by zero");if(R(E))return new I(f,f);if(O(E))return y=N(k(E),y),new I(k(y.g),k(y.h));if(O(y))return y=N(E,k(y)),new I(k(y.g),y.h);if(30<E.g.length){if(O(E)||O(y))throw Error("slowDivide_ only works with positive integers.");for(var T=p,A=y;0>=A.l(E);)T=B(T),A=B(A);var S=F(T,1),D=F(A,1);for(A=F(A,2),T=F(T,2);!R(A);){var b=D.add(A);0>=b.l(E)&&(S=S.add(T),D=b),A=F(A,1),T=F(T,1)}return y=w(E,S.j(y)),new I(S,y)}for(S=f;0<=E.l(y);){for(T=Math.max(1,Math.floor(E.m()/y.m())),A=Math.ceil(Math.log(T)/Math.LN2),A=48>=A?1:Math.pow(2,A-48),D=c(T),b=D.j(y);O(b)||0<b.l(E);)T-=A,D=c(T),b=D.j(y);R(D)&&(D=p),S=S.add(D),E=w(E,b)}return new I(S,E)}n.A=function(E){return N(this,E).h},n.and=function(E){for(var y=Math.max(this.g.length,E.g.length),T=[],A=0;A<y;A++)T[A]=this.i(A)&E.i(A);return new a(T,this.h&E.h)},n.or=function(E){for(var y=Math.max(this.g.length,E.g.length),T=[],A=0;A<y;A++)T[A]=this.i(A)|E.i(A);return new a(T,this.h|E.h)},n.xor=function(E){for(var y=Math.max(this.g.length,E.g.length),T=[],A=0;A<y;A++)T[A]=this.i(A)^E.i(A);return new a(T,this.h^E.h)};function B(E){for(var y=E.g.length+1,T=[],A=0;A<y;A++)T[A]=E.i(A)<<1|E.i(A-1)>>>31;return new a(T,E.h)}function F(E,y){var T=y>>5;y%=32;for(var A=E.g.length-T,S=[],D=0;D<A;D++)S[D]=0<y?E.i(D+T)>>>y|E.i(D+T+1)<<32-y:E.i(D+T);return new a(S,E.h)}i.prototype.digest=i.prototype.v,i.prototype.reset=i.prototype.s,i.prototype.update=i.prototype.u,r1=i,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=c,a.fromString=d,Dr=a}).apply(typeof cI<"u"?cI:typeof self<"u"?self:typeof window<"u"?window:{});var Ih=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var s1,Bl,a1,Qh,qg,o1,l1,u1;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(l,h,m){return l==Array.prototype||l==Object.prototype||(l[h]=m.value),l};function t(l){l=[typeof globalThis=="object"&&globalThis,l,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ih=="object"&&Ih];for(var h=0;h<l.length;++h){var m=l[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var i=t(this);function r(l,h){if(h)e:{var m=i;l=l.split(".");for(var _=0;_<l.length-1;_++){var P=l[_];if(!(P in m))break e;m=m[P]}l=l[l.length-1],_=m[l],h=h(_),h!=_&&h!=null&&e(m,l,{configurable:!0,writable:!0,value:h})}}function s(l,h){l instanceof String&&(l+="");var m=0,_=!1,P={next:function(){if(!_&&m<l.length){var x=m++;return{value:h(x,l[x]),done:!1}}return _=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}r("Array.prototype.values",function(l){return l||function(){return s(this,function(h,m){return m})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},o=this||self;function u(l){var h=typeof l;return h=h!="object"?h:l?Array.isArray(l)?"array":h:"null",h=="array"||h=="object"&&typeof l.length=="number"}function c(l){var h=typeof l;return h=="object"&&l!=null||h=="function"}function d(l,h,m){return l.call.apply(l.bind,arguments)}function f(l,h,m){if(!l)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,_),l.apply(h,P)}}return function(){return l.apply(h,arguments)}}function p(l,h,m){return p=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?d:f,p.apply(null,arguments)}function g(l,h){var m=Array.prototype.slice.call(arguments,1);return function(){var _=m.slice();return _.push.apply(_,arguments),l.apply(this,_)}}function R(l,h){function m(){}m.prototype=h.prototype,l.aa=h.prototype,l.prototype=new m,l.prototype.constructor=l,l.Qb=function(_,P,x){for(var j=Array(arguments.length-2),we=2;we<arguments.length;we++)j[we-2]=arguments[we];return h.prototype[P].apply(_,j)}}function O(l){const h=l.length;if(0<h){const m=Array(h);for(let _=0;_<h;_++)m[_]=l[_];return m}return[]}function k(l,h){for(let m=1;m<arguments.length;m++){const _=arguments[m];if(u(_)){const P=l.length||0,x=_.length||0;l.length=P+x;for(let j=0;j<x;j++)l[P+j]=_[j]}else l.push(_)}}class w{constructor(h,m){this.i=h,this.j=m,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function v(l){return/^[\s\xa0]*$/.test(l)}function I(){var l=o.navigator;return l&&(l=l.userAgent)?l:""}function N(l){return N[" "](l),l}N[" "]=function(){};var B=I().indexOf("Gecko")!=-1&&!(I().toLowerCase().indexOf("webkit")!=-1&&I().indexOf("Edge")==-1)&&!(I().indexOf("Trident")!=-1||I().indexOf("MSIE")!=-1)&&I().indexOf("Edge")==-1;function F(l,h,m){for(const _ in l)h.call(m,l[_],_,l)}function E(l,h){for(const m in l)h.call(void 0,l[m],m,l)}function y(l){const h={};for(const m in l)h[m]=l[m];return h}const T="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function A(l,h){let m,_;for(let P=1;P<arguments.length;P++){_=arguments[P];for(m in _)l[m]=_[m];for(let x=0;x<T.length;x++)m=T[x],Object.prototype.hasOwnProperty.call(_,m)&&(l[m]=_[m])}}function S(l){var h=1;l=l.split(":");const m=[];for(;0<h&&l.length;)m.push(l.shift()),h--;return l.length&&m.push(l.join(":")),m}function D(l){o.setTimeout(()=>{throw l},0)}function b(){var l=Re;let h=null;return l.g&&(h=l.g,l.g=l.g.next,l.g||(l.h=null),h.next=null),h}class Nn{constructor(){this.h=this.g=null}add(h,m){const _=fi.get();_.set(h,m),this.h?this.h.next=_:this.g=_,this.h=_}}var fi=new w(()=>new K,l=>l.reset());class K{constructor(){this.next=this.g=this.h=null}set(h,m){this.h=h,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let Z,J=!1,Re=new Nn,Qe=()=>{const l=o.Promise.resolve(void 0);Z=()=>{l.then(sa)}};var sa=()=>{for(var l;l=b();){try{l.h.call(l.g)}catch(m){D(m)}var h=fi;h.j(l),100>h.h&&(h.h++,l.next=h.g,h.g=l)}J=!1};function en(){this.s=this.s,this.C=this.C}en.prototype.s=!1,en.prototype.ma=function(){this.s||(this.s=!0,this.N())},en.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ze(l,h){this.type=l,this.g=this.target=h,this.defaultPrevented=!1}Ze.prototype.h=function(){this.defaultPrevented=!0};var mi=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var l=!1,h=Object.defineProperty({},"passive",{get:function(){l=!0}});try{const m=()=>{};o.addEventListener("test",m,h),o.removeEventListener("test",m,h)}catch{}return l}();function jn(l,h){if(Ze.call(this,l?l.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,l){var m=this.type=l.type,_=l.changedTouches&&l.changedTouches.length?l.changedTouches[0]:null;if(this.target=l.target||l.srcElement,this.g=h,h=l.relatedTarget){if(B){e:{try{N(h.nodeName);var P=!0;break e}catch{}P=!1}P||(h=null)}}else m=="mouseover"?h=l.fromElement:m=="mouseout"&&(h=l.toElement);this.relatedTarget=h,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=l.clientX!==void 0?l.clientX:l.pageX,this.clientY=l.clientY!==void 0?l.clientY:l.pageY,this.screenX=l.screenX||0,this.screenY=l.screenY||0),this.button=l.button,this.key=l.key||"",this.ctrlKey=l.ctrlKey,this.altKey=l.altKey,this.shiftKey=l.shiftKey,this.metaKey=l.metaKey,this.pointerId=l.pointerId||0,this.pointerType=typeof l.pointerType=="string"?l.pointerType:QD[l.pointerType]||"",this.state=l.state,this.i=l,l.defaultPrevented&&jn.aa.h.call(this)}}R(jn,Ze);var QD={2:"touch",3:"pen",4:"mouse"};jn.prototype.h=function(){jn.aa.h.call(this);var l=this.i;l.preventDefault?l.preventDefault():l.returnValue=!1};var qc="closure_listenable_"+(1e6*Math.random()|0),$D=0;function YD(l,h,m,_,P){this.listener=l,this.proxy=null,this.src=h,this.type=m,this.capture=!!_,this.ha=P,this.key=++$D,this.da=this.fa=!1}function jc(l){l.da=!0,l.listener=null,l.proxy=null,l.src=null,l.ha=null}function Hc(l){this.src=l,this.g={},this.h=0}Hc.prototype.add=function(l,h,m,_,P){var x=l.toString();l=this.g[x],l||(l=this.g[x]=[],this.h++);var j=mm(l,h,_,P);return-1<j?(h=l[j],m||(h.fa=!1)):(h=new YD(h,this.src,x,!!_,P),h.fa=m,l.push(h)),h};function fm(l,h){var m=h.type;if(m in l.g){var _=l.g[m],P=Array.prototype.indexOf.call(_,h,void 0),x;(x=0<=P)&&Array.prototype.splice.call(_,P,1),x&&(jc(h),l.g[m].length==0&&(delete l.g[m],l.h--))}}function mm(l,h,m,_){for(var P=0;P<l.length;++P){var x=l[P];if(!x.da&&x.listener==h&&x.capture==!!m&&x.ha==_)return P}return-1}var pm="closure_lm_"+(1e6*Math.random()|0),gm={};function rE(l,h,m,_,P){if(Array.isArray(h)){for(var x=0;x<h.length;x++)rE(l,h[x],m,_,P);return null}return m=oE(m),l&&l[qc]?l.K(h,m,c(_)?!!_.capture:!1,P):WD(l,h,m,!1,_,P)}function WD(l,h,m,_,P,x){if(!h)throw Error("Invalid event type");var j=c(P)?!!P.capture:!!P,we=ym(l);if(we||(l[pm]=we=new Hc(l)),m=we.add(h,m,_,j,x),m.proxy)return m;if(_=XD(),m.proxy=_,_.src=l,_.listener=m,l.addEventListener)mi||(P=j),P===void 0&&(P=!1),l.addEventListener(h.toString(),_,P);else if(l.attachEvent)l.attachEvent(aE(h.toString()),_);else if(l.addListener&&l.removeListener)l.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return m}function XD(){function l(m){return h.call(l.src,l.listener,m)}const h=JD;return l}function sE(l,h,m,_,P){if(Array.isArray(h))for(var x=0;x<h.length;x++)sE(l,h[x],m,_,P);else _=c(_)?!!_.capture:!!_,m=oE(m),l&&l[qc]?(l=l.i,h=String(h).toString(),h in l.g&&(x=l.g[h],m=mm(x,m,_,P),-1<m&&(jc(x[m]),Array.prototype.splice.call(x,m,1),x.length==0&&(delete l.g[h],l.h--)))):l&&(l=ym(l))&&(h=l.g[h.toString()],l=-1,h&&(l=mm(h,m,_,P)),(m=-1<l?h[l]:null)&&_m(m))}function _m(l){if(typeof l!="number"&&l&&!l.da){var h=l.src;if(h&&h[qc])fm(h.i,l);else{var m=l.type,_=l.proxy;h.removeEventListener?h.removeEventListener(m,_,l.capture):h.detachEvent?h.detachEvent(aE(m),_):h.addListener&&h.removeListener&&h.removeListener(_),(m=ym(h))?(fm(m,l),m.h==0&&(m.src=null,h[pm]=null)):jc(l)}}}function aE(l){return l in gm?gm[l]:gm[l]="on"+l}function JD(l,h){if(l.da)l=!0;else{h=new jn(h,this);var m=l.listener,_=l.ha||l.src;l.fa&&_m(l),l=m.call(_,h)}return l}function ym(l){return l=l[pm],l instanceof Hc?l:null}var vm="__closure_events_fn_"+(1e9*Math.random()>>>0);function oE(l){return typeof l=="function"?l:(l[vm]||(l[vm]=function(h){return l.handleEvent(h)}),l[vm])}function bt(){en.call(this),this.i=new Hc(this),this.M=this,this.F=null}R(bt,en),bt.prototype[qc]=!0,bt.prototype.removeEventListener=function(l,h,m,_){sE(this,l,h,m,_)};function xt(l,h){var m,_=l.F;if(_)for(m=[];_;_=_.F)m.push(_);if(l=l.M,_=h.type||h,typeof h=="string")h=new Ze(h,l);else if(h instanceof Ze)h.target=h.target||l;else{var P=h;h=new Ze(_,l),A(h,P)}if(P=!0,m)for(var x=m.length-1;0<=x;x--){var j=h.g=m[x];P=Gc(j,_,!0,h)&&P}if(j=h.g=l,P=Gc(j,_,!0,h)&&P,P=Gc(j,_,!1,h)&&P,m)for(x=0;x<m.length;x++)j=h.g=m[x],P=Gc(j,_,!1,h)&&P}bt.prototype.N=function(){if(bt.aa.N.call(this),this.i){var l=this.i,h;for(h in l.g){for(var m=l.g[h],_=0;_<m.length;_++)jc(m[_]);delete l.g[h],l.h--}}this.F=null},bt.prototype.K=function(l,h,m,_){return this.i.add(String(l),h,!1,m,_)},bt.prototype.L=function(l,h,m,_){return this.i.add(String(l),h,!0,m,_)};function Gc(l,h,m,_){if(h=l.i.g[String(h)],!h)return!0;h=h.concat();for(var P=!0,x=0;x<h.length;++x){var j=h[x];if(j&&!j.da&&j.capture==m){var we=j.listener,_t=j.ha||j.src;j.fa&&fm(l.i,j),P=we.call(_t,_)!==!1&&P}}return P&&!_.defaultPrevented}function lE(l,h,m){if(typeof l=="function")m&&(l=p(l,m));else if(l&&typeof l.handleEvent=="function")l=p(l.handleEvent,l);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:o.setTimeout(l,h||0)}function uE(l){l.g=lE(()=>{l.g=null,l.i&&(l.i=!1,uE(l))},l.l);const h=l.h;l.h=null,l.m.apply(null,h)}class ZD extends en{constructor(h,m){super(),this.m=h,this.l=m,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:uE(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function nl(l){en.call(this),this.h=l,this.g={}}R(nl,en);var cE=[];function hE(l){F(l.g,function(h,m){this.g.hasOwnProperty(m)&&_m(h)},l),l.g={}}nl.prototype.N=function(){nl.aa.N.call(this),hE(this)},nl.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Em=o.JSON.stringify,eP=o.JSON.parse,tP=class{stringify(l){return o.JSON.stringify(l,void 0)}parse(l){return o.JSON.parse(l,void 0)}};function Tm(){}Tm.prototype.h=null;function dE(l){return l.h||(l.h=l.i())}function fE(){}var il={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function wm(){Ze.call(this,"d")}R(wm,Ze);function Im(){Ze.call(this,"c")}R(Im,Ze);var ns={},mE=null;function Kc(){return mE=mE||new bt}ns.La="serverreachability";function pE(l){Ze.call(this,ns.La,l)}R(pE,Ze);function rl(l){const h=Kc();xt(h,new pE(h))}ns.STAT_EVENT="statevent";function gE(l,h){Ze.call(this,ns.STAT_EVENT,l),this.stat=h}R(gE,Ze);function Mt(l){const h=Kc();xt(h,new gE(h,l))}ns.Ma="timingevent";function _E(l,h){Ze.call(this,ns.Ma,l),this.size=h}R(_E,Ze);function sl(l,h){if(typeof l!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){l()},h)}function al(){this.g=!0}al.prototype.xa=function(){this.g=!1};function nP(l,h,m,_,P,x){l.info(function(){if(l.g)if(x)for(var j="",we=x.split("&"),_t=0;_t<we.length;_t++){var he=we[_t].split("=");if(1<he.length){var St=he[0];he=he[1];var Rt=St.split("_");j=2<=Rt.length&&Rt[1]=="type"?j+(St+"="+he+"&"):j+(St+"=redacted&")}}else j=null;else j=x;return"XMLHTTP REQ ("+_+") [attempt "+P+"]: "+h+`
`+m+`
`+j})}function iP(l,h,m,_,P,x,j){l.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+P+"]: "+h+`
`+m+`
`+x+" "+j})}function aa(l,h,m,_){l.info(function(){return"XMLHTTP TEXT ("+h+"): "+sP(l,m)+(_?" "+_:"")})}function rP(l,h){l.info(function(){return"TIMEOUT: "+h})}al.prototype.info=function(){};function sP(l,h){if(!l.g)return h;if(!h)return null;try{var m=JSON.parse(h);if(m){for(l=0;l<m.length;l++)if(Array.isArray(m[l])){var _=m[l];if(!(2>_.length)){var P=_[1];if(Array.isArray(P)&&!(1>P.length)){var x=P[0];if(x!="noop"&&x!="stop"&&x!="close")for(var j=1;j<P.length;j++)P[j]=""}}}}return Em(m)}catch{return h}}var Qc={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},yE={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Am;function $c(){}R($c,Tm),$c.prototype.g=function(){return new XMLHttpRequest},$c.prototype.i=function(){return{}},Am=new $c;function Qi(l,h,m,_){this.j=l,this.i=h,this.l=m,this.R=_||1,this.U=new nl(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new vE}function vE(){this.i=null,this.g="",this.h=!1}var EE={},bm={};function Sm(l,h,m){l.L=1,l.v=Jc(pi(h)),l.m=m,l.P=!0,TE(l,null)}function TE(l,h){l.F=Date.now(),Yc(l),l.A=pi(l.v);var m=l.A,_=l.R;Array.isArray(_)||(_=[String(_)]),xE(m.i,"t",_),l.C=0,m=l.j.J,l.h=new vE,l.g=ZE(l.j,m?h:null,!l.m),0<l.O&&(l.M=new ZD(p(l.Y,l,l.g),l.O)),h=l.U,m=l.g,_=l.ca;var P="readystatechange";Array.isArray(P)||(P&&(cE[0]=P.toString()),P=cE);for(var x=0;x<P.length;x++){var j=rE(m,P[x],_||h.handleEvent,!1,h.h||h);if(!j)break;h.g[j.key]=j}h=l.H?y(l.H):{},l.m?(l.u||(l.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",l.g.ea(l.A,l.u,l.m,h)):(l.u="GET",l.g.ea(l.A,l.u,null,h)),rl(),nP(l.i,l.u,l.A,l.l,l.R,l.m)}Qi.prototype.ca=function(l){l=l.target;const h=this.M;h&&gi(l)==3?h.j():this.Y(l)},Qi.prototype.Y=function(l){try{if(l==this.g)e:{const Rt=gi(this.g);var h=this.g.Ba();const ua=this.g.Z();if(!(3>Rt)&&(Rt!=3||this.g&&(this.h.h||this.g.oa()||qE(this.g)))){this.J||Rt!=4||h==7||(h==8||0>=ua?rl(3):rl(2)),Rm(this);var m=this.g.Z();this.X=m;t:if(wE(this)){var _=qE(this.g);l="";var P=_.length,x=gi(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){is(this),ol(this);var j="";break t}this.h.i=new o.TextDecoder}for(h=0;h<P;h++)this.h.h=!0,l+=this.h.i.decode(_[h],{stream:!(x&&h==P-1)});_.length=0,this.h.g+=l,this.C=0,j=this.h.g}else j=this.g.oa();if(this.o=m==200,iP(this.i,this.u,this.A,this.l,this.R,Rt,m),this.o){if(this.T&&!this.K){t:{if(this.g){var we,_t=this.g;if((we=_t.g?_t.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!v(we)){var he=we;break t}}he=null}if(m=he)aa(this.i,this.l,m,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Cm(this,m);else{this.o=!1,this.s=3,Mt(12),is(this),ol(this);break e}}if(this.P){m=!0;let On;for(;!this.J&&this.C<j.length;)if(On=aP(this,j),On==bm){Rt==4&&(this.s=4,Mt(14),m=!1),aa(this.i,this.l,null,"[Incomplete Response]");break}else if(On==EE){this.s=4,Mt(15),aa(this.i,this.l,j,"[Invalid Chunk]"),m=!1;break}else aa(this.i,this.l,On,null),Cm(this,On);if(wE(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Rt!=4||j.length!=0||this.h.h||(this.s=1,Mt(16),m=!1),this.o=this.o&&m,!m)aa(this.i,this.l,j,"[Invalid Chunked Response]"),is(this),ol(this);else if(0<j.length&&!this.W){this.W=!0;var St=this.j;St.g==this&&St.ba&&!St.M&&(St.j.info("Great, no buffering proxy detected. Bytes received: "+j.length),km(St),St.M=!0,Mt(11))}}else aa(this.i,this.l,j,null),Cm(this,j);Rt==4&&is(this),this.o&&!this.J&&(Rt==4?YE(this.j,this):(this.o=!1,Yc(this)))}else IP(this.g),m==400&&0<j.indexOf("Unknown SID")?(this.s=3,Mt(12)):(this.s=0,Mt(13)),is(this),ol(this)}}}catch{}finally{}};function wE(l){return l.g?l.u=="GET"&&l.L!=2&&l.j.Ca:!1}function aP(l,h){var m=l.C,_=h.indexOf(`
`,m);return _==-1?bm:(m=Number(h.substring(m,_)),isNaN(m)?EE:(_+=1,_+m>h.length?bm:(h=h.slice(_,_+m),l.C=_+m,h)))}Qi.prototype.cancel=function(){this.J=!0,is(this)};function Yc(l){l.S=Date.now()+l.I,IE(l,l.I)}function IE(l,h){if(l.B!=null)throw Error("WatchDog timer not null");l.B=sl(p(l.ba,l),h)}function Rm(l){l.B&&(o.clearTimeout(l.B),l.B=null)}Qi.prototype.ba=function(){this.B=null;const l=Date.now();0<=l-this.S?(rP(this.i,this.A),this.L!=2&&(rl(),Mt(17)),is(this),this.s=2,ol(this)):IE(this,this.S-l)};function ol(l){l.j.G==0||l.J||YE(l.j,l)}function is(l){Rm(l);var h=l.M;h&&typeof h.ma=="function"&&h.ma(),l.M=null,hE(l.U),l.g&&(h=l.g,l.g=null,h.abort(),h.ma())}function Cm(l,h){try{var m=l.j;if(m.G!=0&&(m.g==l||Dm(m.h,l))){if(!l.K&&Dm(m.h,l)&&m.G==3){try{var _=m.Da.g.parse(h)}catch{_=null}if(Array.isArray(_)&&_.length==3){var P=_;if(P[0]==0){e:if(!m.u){if(m.g)if(m.g.F+3e3<l.F)rh(m),nh(m);else break e;Vm(m),Mt(18)}}else m.za=P[1],0<m.za-m.T&&37500>P[2]&&m.F&&m.v==0&&!m.C&&(m.C=sl(p(m.Za,m),6e3));if(1>=SE(m.h)&&m.ca){try{m.ca()}catch{}m.ca=void 0}}else ss(m,11)}else if((l.K||m.g==l)&&rh(m),!v(h))for(P=m.Da.g.parse(h),h=0;h<P.length;h++){let he=P[h];if(m.T=he[0],he=he[1],m.G==2)if(he[0]=="c"){m.K=he[1],m.ia=he[2];const St=he[3];St!=null&&(m.la=St,m.j.info("VER="+m.la));const Rt=he[4];Rt!=null&&(m.Aa=Rt,m.j.info("SVER="+m.Aa));const ua=he[5];ua!=null&&typeof ua=="number"&&0<ua&&(_=1.5*ua,m.L=_,m.j.info("backChannelRequestTimeoutMs_="+_)),_=m;const On=l.g;if(On){const ah=On.g?On.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ah){var x=_.h;x.g||ah.indexOf("spdy")==-1&&ah.indexOf("quic")==-1&&ah.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(Pm(x,x.h),x.h=null))}if(_.D){const xm=On.g?On.g.getResponseHeader("X-HTTP-Session-Id"):null;xm&&(_.ya=xm,Ce(_.I,_.D,xm))}}m.G=3,m.l&&m.l.ua(),m.ba&&(m.R=Date.now()-l.F,m.j.info("Handshake RTT: "+m.R+"ms")),_=m;var j=l;if(_.qa=JE(_,_.J?_.ia:null,_.W),j.K){RE(_.h,j);var we=j,_t=_.L;_t&&(we.I=_t),we.B&&(Rm(we),Yc(we)),_.g=j}else QE(_);0<m.i.length&&ih(m)}else he[0]!="stop"&&he[0]!="close"||ss(m,7);else m.G==3&&(he[0]=="stop"||he[0]=="close"?he[0]=="stop"?ss(m,7):Om(m):he[0]!="noop"&&m.l&&m.l.ta(he),m.v=0)}}rl(4)}catch{}}var oP=class{constructor(l,h){this.g=l,this.map=h}};function AE(l){this.l=l||10,o.PerformanceNavigationTiming?(l=o.performance.getEntriesByType("navigation"),l=0<l.length&&(l[0].nextHopProtocol=="hq"||l[0].nextHopProtocol=="h2")):l=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=l?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function bE(l){return l.h?!0:l.g?l.g.size>=l.j:!1}function SE(l){return l.h?1:l.g?l.g.size:0}function Dm(l,h){return l.h?l.h==h:l.g?l.g.has(h):!1}function Pm(l,h){l.g?l.g.add(h):l.h=h}function RE(l,h){l.h&&l.h==h?l.h=null:l.g&&l.g.has(h)&&l.g.delete(h)}AE.prototype.cancel=function(){if(this.i=CE(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const l of this.g.values())l.cancel();this.g.clear()}};function CE(l){if(l.h!=null)return l.i.concat(l.h.D);if(l.g!=null&&l.g.size!==0){let h=l.i;for(const m of l.g.values())h=h.concat(m.D);return h}return O(l.i)}function lP(l){if(l.V&&typeof l.V=="function")return l.V();if(typeof Map<"u"&&l instanceof Map||typeof Set<"u"&&l instanceof Set)return Array.from(l.values());if(typeof l=="string")return l.split("");if(u(l)){for(var h=[],m=l.length,_=0;_<m;_++)h.push(l[_]);return h}h=[],m=0;for(_ in l)h[m++]=l[_];return h}function uP(l){if(l.na&&typeof l.na=="function")return l.na();if(!l.V||typeof l.V!="function"){if(typeof Map<"u"&&l instanceof Map)return Array.from(l.keys());if(!(typeof Set<"u"&&l instanceof Set)){if(u(l)||typeof l=="string"){var h=[];l=l.length;for(var m=0;m<l;m++)h.push(m);return h}h=[],m=0;for(const _ in l)h[m++]=_;return h}}}function DE(l,h){if(l.forEach&&typeof l.forEach=="function")l.forEach(h,void 0);else if(u(l)||typeof l=="string")Array.prototype.forEach.call(l,h,void 0);else for(var m=uP(l),_=lP(l),P=_.length,x=0;x<P;x++)h.call(void 0,_[x],m&&m[x],l)}var PE=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function cP(l,h){if(l){l=l.split("&");for(var m=0;m<l.length;m++){var _=l[m].indexOf("="),P=null;if(0<=_){var x=l[m].substring(0,_);P=l[m].substring(_+1)}else x=l[m];h(x,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function rs(l){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,l instanceof rs){this.h=l.h,Wc(this,l.j),this.o=l.o,this.g=l.g,Xc(this,l.s),this.l=l.l;var h=l.i,m=new cl;m.i=h.i,h.g&&(m.g=new Map(h.g),m.h=h.h),NE(this,m),this.m=l.m}else l&&(h=String(l).match(PE))?(this.h=!1,Wc(this,h[1]||"",!0),this.o=ll(h[2]||""),this.g=ll(h[3]||"",!0),Xc(this,h[4]),this.l=ll(h[5]||"",!0),NE(this,h[6]||"",!0),this.m=ll(h[7]||"")):(this.h=!1,this.i=new cl(null,this.h))}rs.prototype.toString=function(){var l=[],h=this.j;h&&l.push(ul(h,OE,!0),":");var m=this.g;return(m||h=="file")&&(l.push("//"),(h=this.o)&&l.push(ul(h,OE,!0),"@"),l.push(encodeURIComponent(String(m)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.s,m!=null&&l.push(":",String(m))),(m=this.l)&&(this.g&&m.charAt(0)!="/"&&l.push("/"),l.push(ul(m,m.charAt(0)=="/"?fP:dP,!0))),(m=this.i.toString())&&l.push("?",m),(m=this.m)&&l.push("#",ul(m,pP)),l.join("")};function pi(l){return new rs(l)}function Wc(l,h,m){l.j=m?ll(h,!0):h,l.j&&(l.j=l.j.replace(/:$/,""))}function Xc(l,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);l.s=h}else l.s=null}function NE(l,h,m){h instanceof cl?(l.i=h,gP(l.i,l.h)):(m||(h=ul(h,mP)),l.i=new cl(h,l.h))}function Ce(l,h,m){l.i.set(h,m)}function Jc(l){return Ce(l,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),l}function ll(l,h){return l?h?decodeURI(l.replace(/%25/g,"%2525")):decodeURIComponent(l):""}function ul(l,h,m){return typeof l=="string"?(l=encodeURI(l).replace(h,hP),m&&(l=l.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l):null}function hP(l){return l=l.charCodeAt(0),"%"+(l>>4&15).toString(16)+(l&15).toString(16)}var OE=/[#\/\?@]/g,dP=/[#\?:]/g,fP=/[#\?]/g,mP=/[#\?@]/g,pP=/#/g;function cl(l,h){this.h=this.g=null,this.i=l||null,this.j=!!h}function $i(l){l.g||(l.g=new Map,l.h=0,l.i&&cP(l.i,function(h,m){l.add(decodeURIComponent(h.replace(/\+/g," ")),m)}))}n=cl.prototype,n.add=function(l,h){$i(this),this.i=null,l=oa(this,l);var m=this.g.get(l);return m||this.g.set(l,m=[]),m.push(h),this.h+=1,this};function VE(l,h){$i(l),h=oa(l,h),l.g.has(h)&&(l.i=null,l.h-=l.g.get(h).length,l.g.delete(h))}function kE(l,h){return $i(l),h=oa(l,h),l.g.has(h)}n.forEach=function(l,h){$i(this),this.g.forEach(function(m,_){m.forEach(function(P){l.call(h,P,_,this)},this)},this)},n.na=function(){$i(this);const l=Array.from(this.g.values()),h=Array.from(this.g.keys()),m=[];for(let _=0;_<h.length;_++){const P=l[_];for(let x=0;x<P.length;x++)m.push(h[_])}return m},n.V=function(l){$i(this);let h=[];if(typeof l=="string")kE(this,l)&&(h=h.concat(this.g.get(oa(this,l))));else{l=Array.from(this.g.values());for(let m=0;m<l.length;m++)h=h.concat(l[m])}return h},n.set=function(l,h){return $i(this),this.i=null,l=oa(this,l),kE(this,l)&&(this.h-=this.g.get(l).length),this.g.set(l,[h]),this.h+=1,this},n.get=function(l,h){return l?(l=this.V(l),0<l.length?String(l[0]):h):h};function xE(l,h,m){VE(l,h),0<m.length&&(l.i=null,l.g.set(oa(l,h),O(m)),l.h+=m.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const l=[],h=Array.from(this.g.keys());for(var m=0;m<h.length;m++){var _=h[m];const x=encodeURIComponent(String(_)),j=this.V(_);for(_=0;_<j.length;_++){var P=x;j[_]!==""&&(P+="="+encodeURIComponent(String(j[_]))),l.push(P)}}return this.i=l.join("&")};function oa(l,h){return h=String(h),l.j&&(h=h.toLowerCase()),h}function gP(l,h){h&&!l.j&&($i(l),l.i=null,l.g.forEach(function(m,_){var P=_.toLowerCase();_!=P&&(VE(this,_),xE(this,P,m))},l)),l.j=h}function _P(l,h){const m=new al;if(o.Image){const _=new Image;_.onload=g(Yi,m,"TestLoadImage: loaded",!0,h,_),_.onerror=g(Yi,m,"TestLoadImage: error",!1,h,_),_.onabort=g(Yi,m,"TestLoadImage: abort",!1,h,_),_.ontimeout=g(Yi,m,"TestLoadImage: timeout",!1,h,_),o.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=l}else h(!1)}function yP(l,h){const m=new al,_=new AbortController,P=setTimeout(()=>{_.abort(),Yi(m,"TestPingServer: timeout",!1,h)},1e4);fetch(l,{signal:_.signal}).then(x=>{clearTimeout(P),x.ok?Yi(m,"TestPingServer: ok",!0,h):Yi(m,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),Yi(m,"TestPingServer: error",!1,h)})}function Yi(l,h,m,_,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),_(m)}catch{}}function vP(){this.g=new tP}function EP(l,h,m){const _=m||"";try{DE(l,function(P,x){let j=P;c(P)&&(j=Em(P)),h.push(_+x+"="+encodeURIComponent(j))})}catch(P){throw h.push(_+"type="+encodeURIComponent("_badmap")),P}}function Zc(l){this.l=l.Ub||null,this.j=l.eb||!1}R(Zc,Tm),Zc.prototype.g=function(){return new eh(this.l,this.j)},Zc.prototype.i=function(l){return function(){return l}}({});function eh(l,h){bt.call(this),this.D=l,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(eh,bt),n=eh.prototype,n.open=function(l,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=l,this.A=h,this.readyState=1,dl(this)},n.send=function(l){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};l&&(h.body=l),(this.D||o).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,hl(this)),this.readyState=0},n.Sa=function(l){if(this.g&&(this.l=l,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=l.headers,this.readyState=2,dl(this)),this.g&&(this.readyState=3,dl(this),this.g)))if(this.responseType==="arraybuffer")l.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in l){if(this.j=l.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ME(this)}else l.text().then(this.Ra.bind(this),this.ga.bind(this))};function ME(l){l.j.read().then(l.Pa.bind(l)).catch(l.ga.bind(l))}n.Pa=function(l){if(this.g){if(this.o&&l.value)this.response.push(l.value);else if(!this.o){var h=l.value?l.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!l.done}))&&(this.response=this.responseText+=h)}l.done?hl(this):dl(this),this.readyState==3&&ME(this)}},n.Ra=function(l){this.g&&(this.response=this.responseText=l,hl(this))},n.Qa=function(l){this.g&&(this.response=l,hl(this))},n.ga=function(){this.g&&hl(this)};function hl(l){l.readyState=4,l.l=null,l.j=null,l.v=null,dl(l)}n.setRequestHeader=function(l,h){this.u.append(l,h)},n.getResponseHeader=function(l){return this.h&&this.h.get(l.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const l=[],h=this.h.entries();for(var m=h.next();!m.done;)m=m.value,l.push(m[0]+": "+m[1]),m=h.next();return l.join(`\r
`)};function dl(l){l.onreadystatechange&&l.onreadystatechange.call(l)}Object.defineProperty(eh.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(l){this.m=l?"include":"same-origin"}});function LE(l){let h="";return F(l,function(m,_){h+=_,h+=":",h+=m,h+=`\r
`}),h}function Nm(l,h,m){e:{for(_ in m){var _=!1;break e}_=!0}_||(m=LE(m),typeof l=="string"?m!=null&&encodeURIComponent(String(m)):Ce(l,h,m))}function Fe(l){bt.call(this),this.headers=new Map,this.o=l||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(Fe,bt);var TP=/^https?$/i,wP=["POST","PUT"];n=Fe.prototype,n.Ha=function(l){this.J=l},n.ea=function(l,h,m,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+l);h=h?h.toUpperCase():"GET",this.D=l,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Am.g(),this.v=this.o?dE(this.o):dE(Am),this.g.onreadystatechange=p(this.Ea,this);try{this.B=!0,this.g.open(h,String(l),!0),this.B=!1}catch(x){UE(this,x);return}if(l=m||"",m=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var P in _)m.set(P,_[P]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(const x of _.keys())m.set(x,_.get(x));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(m.keys()).find(x=>x.toLowerCase()=="content-type"),P=o.FormData&&l instanceof o.FormData,!(0<=Array.prototype.indexOf.call(wP,h,void 0))||_||P||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[x,j]of m)this.g.setRequestHeader(x,j);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{FE(this),this.u=!0,this.g.send(l),this.u=!1}catch(x){UE(this,x)}};function UE(l,h){l.h=!1,l.g&&(l.j=!0,l.g.abort(),l.j=!1),l.l=h,l.m=5,BE(l),th(l)}function BE(l){l.A||(l.A=!0,xt(l,"complete"),xt(l,"error"))}n.abort=function(l){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=l||7,xt(this,"complete"),xt(this,"abort"),th(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),th(this,!0)),Fe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?zE(this):this.bb())},n.bb=function(){zE(this)};function zE(l){if(l.h&&typeof a<"u"&&(!l.v[1]||gi(l)!=4||l.Z()!=2)){if(l.u&&gi(l)==4)lE(l.Ea,0,l);else if(xt(l,"readystatechange"),gi(l)==4){l.h=!1;try{const j=l.Z();e:switch(j){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var m;if(!(m=h)){var _;if(_=j===0){var P=String(l.D).match(PE)[1]||null;!P&&o.self&&o.self.location&&(P=o.self.location.protocol.slice(0,-1)),_=!TP.test(P?P.toLowerCase():"")}m=_}if(m)xt(l,"complete"),xt(l,"success");else{l.m=6;try{var x=2<gi(l)?l.g.statusText:""}catch{x=""}l.l=x+" ["+l.Z()+"]",BE(l)}}finally{th(l)}}}}function th(l,h){if(l.g){FE(l);const m=l.g,_=l.v[0]?()=>{}:null;l.g=null,l.v=null,h||xt(l,"ready");try{m.onreadystatechange=_}catch{}}}function FE(l){l.I&&(o.clearTimeout(l.I),l.I=null)}n.isActive=function(){return!!this.g};function gi(l){return l.g?l.g.readyState:0}n.Z=function(){try{return 2<gi(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(l){if(this.g){var h=this.g.responseText;return l&&h.indexOf(l)==0&&(h=h.substring(l.length)),eP(h)}};function qE(l){try{if(!l.g)return null;if("response"in l.g)return l.g.response;switch(l.H){case"":case"text":return l.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in l.g)return l.g.mozResponseArrayBuffer}return null}catch{return null}}function IP(l){const h={};l=(l.g&&2<=gi(l)&&l.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<l.length;_++){if(v(l[_]))continue;var m=S(l[_]);const P=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();const x=h[P]||[];h[P]=x,x.push(m)}E(h,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function fl(l,h,m){return m&&m.internalChannelParams&&m.internalChannelParams[l]||h}function jE(l){this.Aa=0,this.i=[],this.j=new al,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=fl("failFast",!1,l),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=fl("baseRetryDelayMs",5e3,l),this.cb=fl("retryDelaySeedMs",1e4,l),this.Wa=fl("forwardChannelMaxRetries",2,l),this.wa=fl("forwardChannelRequestTimeoutMs",2e4,l),this.pa=l&&l.xmlHttpFactory||void 0,this.Xa=l&&l.Tb||void 0,this.Ca=l&&l.useFetchStreams||!1,this.L=void 0,this.J=l&&l.supportsCrossDomainXhr||!1,this.K="",this.h=new AE(l&&l.concurrentRequestLimit),this.Da=new vP,this.P=l&&l.fastHandshake||!1,this.O=l&&l.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=l&&l.Rb||!1,l&&l.xa&&this.j.xa(),l&&l.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&l&&l.detectBufferingProxy||!1,this.ja=void 0,l&&l.longPollingTimeout&&0<l.longPollingTimeout&&(this.ja=l.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=jE.prototype,n.la=8,n.G=1,n.connect=function(l,h,m,_){Mt(0),this.W=l,this.H=h||{},m&&_!==void 0&&(this.H.OSID=m,this.H.OAID=_),this.F=this.X,this.I=JE(this,null,this.W),ih(this)};function Om(l){if(HE(l),l.G==3){var h=l.U++,m=pi(l.I);if(Ce(m,"SID",l.K),Ce(m,"RID",h),Ce(m,"TYPE","terminate"),ml(l,m),h=new Qi(l,l.j,h),h.L=2,h.v=Jc(pi(m)),m=!1,o.navigator&&o.navigator.sendBeacon)try{m=o.navigator.sendBeacon(h.v.toString(),"")}catch{}!m&&o.Image&&(new Image().src=h.v,m=!0),m||(h.g=ZE(h.j,null),h.g.ea(h.v)),h.F=Date.now(),Yc(h)}XE(l)}function nh(l){l.g&&(km(l),l.g.cancel(),l.g=null)}function HE(l){nh(l),l.u&&(o.clearTimeout(l.u),l.u=null),rh(l),l.h.cancel(),l.s&&(typeof l.s=="number"&&o.clearTimeout(l.s),l.s=null)}function ih(l){if(!bE(l.h)&&!l.s){l.s=!0;var h=l.Ga;Z||Qe(),J||(Z(),J=!0),Re.add(h,l),l.B=0}}function AP(l,h){return SE(l.h)>=l.h.j-(l.s?1:0)?!1:l.s?(l.i=h.D.concat(l.i),!0):l.G==1||l.G==2||l.B>=(l.Va?0:l.Wa)?!1:(l.s=sl(p(l.Ga,l,h),WE(l,l.B)),l.B++,!0)}n.Ga=function(l){if(this.s)if(this.s=null,this.G==1){if(!l){this.U=Math.floor(1e5*Math.random()),l=this.U++;const P=new Qi(this,this.j,l);let x=this.o;if(this.S&&(x?(x=y(x),A(x,this.S)):x=this.S),this.m!==null||this.O||(P.H=x,x=null),this.P)e:{for(var h=0,m=0;m<this.i.length;m++){t:{var _=this.i[m];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(h+=_,4096<h){h=m;break e}if(h===4096||m===this.i.length-1){h=m+1;break e}}h=1e3}else h=1e3;h=KE(this,P,h),m=pi(this.I),Ce(m,"RID",l),Ce(m,"CVER",22),this.D&&Ce(m,"X-HTTP-Session-Id",this.D),ml(this,m),x&&(this.O?h="headers="+encodeURIComponent(String(LE(x)))+"&"+h:this.m&&Nm(m,this.m,x)),Pm(this.h,P),this.Ua&&Ce(m,"TYPE","init"),this.P?(Ce(m,"$req",h),Ce(m,"SID","null"),P.T=!0,Sm(P,m,null)):Sm(P,m,h),this.G=2}}else this.G==3&&(l?GE(this,l):this.i.length==0||bE(this.h)||GE(this))};function GE(l,h){var m;h?m=h.l:m=l.U++;const _=pi(l.I);Ce(_,"SID",l.K),Ce(_,"RID",m),Ce(_,"AID",l.T),ml(l,_),l.m&&l.o&&Nm(_,l.m,l.o),m=new Qi(l,l.j,m,l.B+1),l.m===null&&(m.H=l.o),h&&(l.i=h.D.concat(l.i)),h=KE(l,m,1e3),m.I=Math.round(.5*l.wa)+Math.round(.5*l.wa*Math.random()),Pm(l.h,m),Sm(m,_,h)}function ml(l,h){l.H&&F(l.H,function(m,_){Ce(h,_,m)}),l.l&&DE({},function(m,_){Ce(h,_,m)})}function KE(l,h,m){m=Math.min(l.i.length,m);var _=l.l?p(l.l.Na,l.l,l):null;e:{var P=l.i;let x=-1;for(;;){const j=["count="+m];x==-1?0<m?(x=P[0].g,j.push("ofs="+x)):x=0:j.push("ofs="+x);let we=!0;for(let _t=0;_t<m;_t++){let he=P[_t].g;const St=P[_t].map;if(he-=x,0>he)x=Math.max(0,P[_t].g-100),we=!1;else try{EP(St,j,"req"+he+"_")}catch{_&&_(St)}}if(we){_=j.join("&");break e}}}return l=l.i.splice(0,m),h.D=l,_}function QE(l){if(!l.g&&!l.u){l.Y=1;var h=l.Fa;Z||Qe(),J||(Z(),J=!0),Re.add(h,l),l.v=0}}function Vm(l){return l.g||l.u||3<=l.v?!1:(l.Y++,l.u=sl(p(l.Fa,l),WE(l,l.v)),l.v++,!0)}n.Fa=function(){if(this.u=null,$E(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var l=2*this.R;this.j.info("BP detection timer enabled: "+l),this.A=sl(p(this.ab,this),l)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Mt(10),nh(this),$E(this))};function km(l){l.A!=null&&(o.clearTimeout(l.A),l.A=null)}function $E(l){l.g=new Qi(l,l.j,"rpc",l.Y),l.m===null&&(l.g.H=l.o),l.g.O=0;var h=pi(l.qa);Ce(h,"RID","rpc"),Ce(h,"SID",l.K),Ce(h,"AID",l.T),Ce(h,"CI",l.F?"0":"1"),!l.F&&l.ja&&Ce(h,"TO",l.ja),Ce(h,"TYPE","xmlhttp"),ml(l,h),l.m&&l.o&&Nm(h,l.m,l.o),l.L&&(l.g.I=l.L);var m=l.g;l=l.ia,m.L=1,m.v=Jc(pi(h)),m.m=null,m.P=!0,TE(m,l)}n.Za=function(){this.C!=null&&(this.C=null,nh(this),Vm(this),Mt(19))};function rh(l){l.C!=null&&(o.clearTimeout(l.C),l.C=null)}function YE(l,h){var m=null;if(l.g==h){rh(l),km(l),l.g=null;var _=2}else if(Dm(l.h,h))m=h.D,RE(l.h,h),_=1;else return;if(l.G!=0){if(h.o)if(_==1){m=h.m?h.m.length:0,h=Date.now()-h.F;var P=l.B;_=Kc(),xt(_,new _E(_,m)),ih(l)}else QE(l);else if(P=h.s,P==3||P==0&&0<h.X||!(_==1&&AP(l,h)||_==2&&Vm(l)))switch(m&&0<m.length&&(h=l.h,h.i=h.i.concat(m)),P){case 1:ss(l,5);break;case 4:ss(l,10);break;case 3:ss(l,6);break;default:ss(l,2)}}}function WE(l,h){let m=l.Ta+Math.floor(Math.random()*l.cb);return l.isActive()||(m*=2),m*h}function ss(l,h){if(l.j.info("Error code "+h),h==2){var m=p(l.fb,l),_=l.Xa;const P=!_;_=new rs(_||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Wc(_,"https"),Jc(_),P?_P(_.toString(),m):yP(_.toString(),m)}else Mt(2);l.G=0,l.l&&l.l.sa(h),XE(l),HE(l)}n.fb=function(l){l?(this.j.info("Successfully pinged google.com"),Mt(2)):(this.j.info("Failed to ping google.com"),Mt(1))};function XE(l){if(l.G=0,l.ka=[],l.l){const h=CE(l.h);(h.length!=0||l.i.length!=0)&&(k(l.ka,h),k(l.ka,l.i),l.h.i.length=0,O(l.i),l.i.length=0),l.l.ra()}}function JE(l,h,m){var _=m instanceof rs?pi(m):new rs(m);if(_.g!="")h&&(_.g=h+"."+_.g),Xc(_,_.s);else{var P=o.location;_=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;var x=new rs(null);_&&Wc(x,_),h&&(x.g=h),P&&Xc(x,P),m&&(x.l=m),_=x}return m=l.D,h=l.ya,m&&h&&Ce(_,m,h),Ce(_,"VER",l.la),ml(l,_),_}function ZE(l,h,m){if(h&&!l.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=l.Ca&&!l.pa?new Fe(new Zc({eb:m})):new Fe(l.pa),h.Ha(l.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function eT(){}n=eT.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function sh(){}sh.prototype.g=function(l,h){return new tn(l,h)};function tn(l,h){bt.call(this),this.g=new jE(h),this.l=l,this.h=h&&h.messageUrlParams||null,l=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(l?l["X-Client-Protocol"]="webchannel":l={"X-Client-Protocol":"webchannel"}),this.g.o=l,l=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(l?l["X-WebChannel-Content-Type"]=h.messageContentType:l={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(l?l["X-WebChannel-Client-Profile"]=h.va:l={"X-WebChannel-Client-Profile":h.va}),this.g.S=l,(l=h&&h.Sb)&&!v(l)&&(this.g.m=l),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!v(h)&&(this.g.D=h,l=this.h,l!==null&&h in l&&(l=this.h,h in l&&delete l[h])),this.j=new la(this)}R(tn,bt),tn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},tn.prototype.close=function(){Om(this.g)},tn.prototype.o=function(l){var h=this.g;if(typeof l=="string"){var m={};m.__data__=l,l=m}else this.u&&(m={},m.__data__=Em(l),l=m);h.i.push(new oP(h.Ya++,l)),h.G==3&&ih(h)},tn.prototype.N=function(){this.g.l=null,delete this.j,Om(this.g),delete this.g,tn.aa.N.call(this)};function tT(l){wm.call(this),l.__headers__&&(this.headers=l.__headers__,this.statusCode=l.__status__,delete l.__headers__,delete l.__status__);var h=l.__sm__;if(h){e:{for(const m in h){l=m;break e}l=void 0}(this.i=l)&&(l=this.i,h=h!==null&&l in h?h[l]:void 0),this.data=h}else this.data=l}R(tT,wm);function nT(){Im.call(this),this.status=1}R(nT,Im);function la(l){this.g=l}R(la,eT),la.prototype.ua=function(){xt(this.g,"a")},la.prototype.ta=function(l){xt(this.g,new tT(l))},la.prototype.sa=function(l){xt(this.g,new nT)},la.prototype.ra=function(){xt(this.g,"b")},sh.prototype.createWebChannel=sh.prototype.g,tn.prototype.send=tn.prototype.o,tn.prototype.open=tn.prototype.m,tn.prototype.close=tn.prototype.close,u1=function(){return new sh},l1=function(){return Kc()},o1=ns,qg={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Qc.NO_ERROR=0,Qc.TIMEOUT=8,Qc.HTTP_ERROR=6,Qh=Qc,yE.COMPLETE="complete",a1=yE,fE.EventType=il,il.OPEN="a",il.CLOSE="b",il.ERROR="c",il.MESSAGE="d",bt.prototype.listen=bt.prototype.K,Bl=fE,Fe.prototype.listenOnce=Fe.prototype.L,Fe.prototype.getLastError=Fe.prototype.Ka,Fe.prototype.getLastErrorCode=Fe.prototype.Ba,Fe.prototype.getStatus=Fe.prototype.Z,Fe.prototype.getResponseJson=Fe.prototype.Oa,Fe.prototype.getResponseText=Fe.prototype.oa,Fe.prototype.send=Fe.prototype.ea,Fe.prototype.setWithCredentials=Fe.prototype.Ha,s1=Fe}).apply(typeof Ih<"u"?Ih:typeof self<"u"?self:typeof window<"u"?window:{});const hI="@firebase/firestore",dI="4.8.0";/**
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
 */class dt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}dt.UNAUTHENTICATED=new dt(null),dt.GOOGLE_CREDENTIALS=new dt("google-credentials-uid"),dt.FIRST_PARTY=new dt("first-party-uid"),dt.MOCK_USER=new dt("mock-user");/**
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
 */let $o="11.10.0";/**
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
 */const Br=new Df("@firebase/firestore");function Ia(){return Br.logLevel}function gU(n){Br.setLogLevel(n)}function U(n,...e){if(Br.logLevel<=re.DEBUG){const t=e.map($y);Br.debug(`Firestore (${$o}): ${n}`,...t)}}function We(n,...e){if(Br.logLevel<=re.ERROR){const t=e.map($y);Br.error(`Firestore (${$o}): ${n}`,...t)}}function pn(n,...e){if(Br.logLevel<=re.WARN){const t=e.map($y);Br.warn(`Firestore (${$o}): ${n}`,...t)}}function $y(n){if(typeof n=="string")return n;try{/**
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
*/return function(t){return JSON.stringify(t)}(n)}catch{return n}}/**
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
 */function G(n,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,c1(n,i,t)}function c1(n,e,t){let i=`FIRESTORE (${$o}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw We(i),new Error(i)}function Q(n,e,t,i){let r="Unexpected state";typeof t=="string"?r=t:i=t,n||c1(e,r,i)}function _U(n,e){n||G(57014,e)}function H(n,e){return n}/**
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
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class M extends Ft{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class It{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class h1{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class yU{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(dt.UNAUTHENTICATED))}shutdown(){}}class vU{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class EU{constructor(e){this.t=e,this.currentUser=dt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Q(this.o===void 0,42304);let i=this.i;const r=u=>this.i!==i?(i=this.i,t(u)):Promise.resolve();let s=new It;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new It,e.enqueueRetryable(()=>r(this.currentUser))};const a=()=>{const u=s;e.enqueueRetryable(async()=>{await u.promise,await r(this.currentUser)})},o=u=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(u=>o(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?o(u):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new It)}},0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(i=>this.i!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):i?(Q(typeof i.accessToken=="string",31837,{l:i}),new h1(i.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return Q(e===null||typeof e=="string",2055,{h:e}),new dt(e)}}class TU{constructor(e,t,i){this.P=e,this.T=t,this.I=i,this.type="FirstParty",this.user=dt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class wU{constructor(e,t,i){this.P=e,this.T=t,this.I=i}getToken(){return Promise.resolve(new TU(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(dt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class fI{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class IU{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ve(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Q(this.o===void 0,3512);const i=s=>{s.error!=null&&U("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const a=s.token!==this.m;return this.m=s.token,U("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>i(s))};const r=s=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>r(s)),setTimeout(()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?r(s):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new fI(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Q(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new fI(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function AU(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<n;i++)t[i]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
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
 */function Yy(){return new TextEncoder}/**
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
 */class Wy{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let i="";for(;i.length<20;){const r=AU(40);for(let s=0;s<r.length;++s)i.length<20&&r[s]<t&&(i+=e.charAt(r[s]%62))}return i}}function W(n,e){return n<e?-1:n>e?1:0}function jg(n,e){let t=0;for(;t<n.length&&t<e.length;){const i=n.codePointAt(t),r=e.codePointAt(t);if(i!==r){if(i<128&&r<128)return W(i,r);{const s=Yy(),a=bU(s.encode(mI(n,t)),s.encode(mI(e,t)));return a!==0?a:W(i,r)}}t+=i>65535?2:1}return W(n.length,e.length)}function mI(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function bU(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return W(n[t],e[t]);return W(n.length,e.length)}function _o(n,e,t){return n.length===e.length&&n.every((i,r)=>t(i,e[r]))}function d1(n){return n+"\0"}/**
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
 */const pI="__name__";class Gn{constructor(e,t,i){t===void 0?t=0:t>e.length&&G(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&G(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return Gn.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Gn?e.forEach(i=>{t.push(i)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const i=Math.min(e.length,t.length);for(let r=0;r<i;r++){const s=Gn.compareSegments(e.get(r),t.get(r));if(s!==0)return s}return W(e.length,t.length)}static compareSegments(e,t){const i=Gn.isNumericId(e),r=Gn.isNumericId(t);return i&&!r?-1:!i&&r?1:i&&r?Gn.extractNumericId(e).compare(Gn.extractNumericId(t)):jg(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Dr.fromString(e.substring(4,e.length-2))}}class ae extends Gn{construct(e,t,i){return new ae(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const i of e){if(i.indexOf("//")>=0)throw new M(V.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter(r=>r.length>0))}return new ae(t)}static emptyPath(){return new ae([])}}const SU=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ke extends Gn{construct(e,t,i){return new ke(e,t,i)}static isValidIdentifier(e){return SU.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ke.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===pI}static keyField(){return new ke([pI])}static fromServerFormat(e){const t=[];let i="",r=0;const s=()=>{if(i.length===0)throw new M(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""};let a=!1;for(;r<e.length;){const o=e[r];if(o==="\\"){if(r+1===e.length)throw new M(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new M(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=u,r+=2}else o==="`"?(a=!a,r++):o!=="."||a?(i+=o,r++):(s(),r++)}if(s(),a)throw new M(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ke(t)}static emptyPath(){return new ke([])}}/**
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
 */class q{constructor(e){this.path=e}static fromPath(e){return new q(ae.fromString(e))}static fromName(e){return new q(ae.fromString(e).popFirst(5))}static empty(){return new q(ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new q(new ae(e.slice()))}}/**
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
 */function Xy(n,e,t){if(!t)throw new M(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function f1(n,e,t,i){if(e===!0&&i===!0)throw new M(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function gI(n){if(!q.isDocumentKey(n))throw new M(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function _I(n){if(q.isDocumentKey(n))throw new M(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function m1(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ff(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(i){return i.constructor?i.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":G(12329,{type:typeof n})}function de(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new M(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Ff(n);throw new M(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function p1(n,e){if(e<=0)throw new M(V.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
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
 */function it(n,e){const t={typeString:n};return e&&(t.value=e),t}function Rc(n,e){if(!m1(n))throw new M(V.INVALID_ARGUMENT,"JSON must be an object");let t;for(const i in e)if(e[i]){const r=e[i].typeString,s="value"in e[i]?{value:e[i].value}:void 0;if(!(i in n)){t=`JSON missing required field: '${i}'`;break}const a=n[i];if(r&&typeof a!==r){t=`JSON field '${i}' must be a ${r}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${i}' field to equal '${s.value}'`;break}}if(t)throw new M(V.INVALID_ARGUMENT,t);return!0}/**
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
 */const yI=-62135596800,vI=1e6;class pe{static now(){return pe.fromMillis(Date.now())}static fromDate(e){return pe.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*vI);return new pe(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new M(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new M(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<yI)throw new M(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new M(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/vI}_compareTo(e){return this.seconds===e.seconds?W(this.nanoseconds,e.nanoseconds):W(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:pe._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Rc(e,pe._jsonSchema))return new pe(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-yI;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}pe._jsonSchemaVersion="firestore/timestamp/1.0",pe._jsonSchema={type:it("string",pe._jsonSchemaVersion),seconds:it("number"),nanoseconds:it("number")};/**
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
 */class ${static fromTimestamp(e){return new $(e)}static min(){return new $(new pe(0,0))}static max(){return new $(new pe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const yo=-1;class Gd{constructor(e,t,i,r){this.indexId=e,this.collectionGroup=t,this.fields=i,this.indexState=r}}function Hg(n){return n.fields.find(e=>e.kind===2)}function ds(n){return n.fields.filter(e=>e.kind!==2)}Gd.UNKNOWN_ID=-1;class $h{constructor(e,t){this.fieldPath=e,this.kind=t}}class Fu{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new Fu(0,gn.min())}}function g1(n,e){const t=n.toTimestamp().seconds,i=n.toTimestamp().nanoseconds+1,r=$.fromTimestamp(i===1e9?new pe(t+1,0):new pe(t,i));return new gn(r,q.empty(),e)}function _1(n){return new gn(n.readTime,n.key,yo)}class gn{constructor(e,t,i){this.readTime=e,this.documentKey=t,this.largestBatchId=i}static min(){return new gn($.min(),q.empty(),yo)}static max(){return new gn($.max(),q.empty(),yo)}}function Jy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=q.comparator(n.documentKey,e.documentKey),t!==0?t:W(n.largestBatchId,e.largestBatchId))}/**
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
 */const y1="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class v1{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Xr(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==y1)throw n;U("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class C{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&G(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new C((i,r)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(i,r)},this.catchCallback=s=>{this.wrapFailure(t,s).next(i,r)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof C?t:C.resolve(t)}catch(t){return C.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):C.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):C.reject(t)}static resolve(e){return new C((t,i)=>{t(e)})}static reject(e){return new C((t,i)=>{i(e)})}static waitFor(e){return new C((t,i)=>{let r=0,s=0,a=!1;e.forEach(o=>{++r,o.next(()=>{++s,a&&s===r&&t()},u=>i(u))}),a=!0,s===r&&t()})}static or(e){let t=C.resolve(!1);for(const i of e)t=t.next(r=>r?C.resolve(r):i());return t}static forEach(e,t){const i=[];return e.forEach((r,s)=>{i.push(t.call(this,r,s))}),this.waitFor(i)}static mapArray(e,t){return new C((i,r)=>{const s=e.length,a=new Array(s);let o=0;for(let u=0;u<s;u++){const c=u;t(e[c]).next(d=>{a[c]=d,++o,o===s&&i(a)},d=>r(d))}})}static doWhile(e,t){return new C((i,r)=>{const s=()=>{e()===!0?t().next(()=>{s()},r):i()};s()})}}/**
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
 */const an="SimpleDb";class qf{static open(e,t,i,r){try{return new qf(t,e.transaction(r,i))}catch(s){throw new hu(t,s)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new It,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new hu(e,t.error)):this.S.resolve()},this.transaction.onerror=i=>{const r=Zy(i.target.error);this.S.reject(new hu(e,r))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(U(an,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}v(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new CU(t)}}class si{static delete(e){return U(an,"Removing database:",e),ms(Ey().indexedDB.deleteDatabase(e)).toPromise()}static C(){if(!ku())return!1;if(si.F())return!0;const e=Be(),t=si.M(e),i=0<t&&t<10,r=E1(e),s=0<r&&r<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||i||s)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.O)==="YES"}static N(e,t){return e.store(t)}static M(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),i=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(i)}constructor(e,t,i){this.name=e,this.version=t,this.B=i,this.L=null,si.M(Be())===12.2&&We("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async k(e){return this.db||(U(an,"Opening database:",this.name),this.db=await new Promise((t,i)=>{const r=indexedDB.open(this.name,this.version);r.onsuccess=s=>{const a=s.target.result;t(a)},r.onblocked=()=>{i(new hu(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},r.onerror=s=>{const a=s.target.error;a.name==="VersionError"?i(new M(V.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?i(new M(V.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):i(new hu(e,a))},r.onupgradeneeded=s=>{U(an,'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);const a=s.target.result;if(this.L!==null&&this.L!==s.oldVersion)throw new Error(`refusing to open IndexedDB database due to potential corruption of the IndexedDB database data; this corruption could be caused by clicking the "clear site data" button in a web browser; try reloading the web page to re-initialize the IndexedDB database: lastClosedDbVersion=${this.L}, event.oldVersion=${s.oldVersion}, event.newVersion=${s.newVersion}, db.version=${a.version}`);this.B.q(a,r.transaction,s.oldVersion,this.version).next(()=>{U(an,"Database upgrade to version "+this.version+" complete")})}}),this.db.addEventListener("close",t=>{const i=t.target;this.L=i.version},{passive:!0})),this.db.addEventListener("versionchange",t=>{var i;t.newVersion===null&&(pn('Received "versionchange" event with newVersion===null; notifying the registered DatabaseDeletedListener, if any'),(i=this.databaseDeletedListener)===null||i===void 0||i.call(this))},{passive:!0}),this.db}setDatabaseDeletedListener(e){if(this.databaseDeletedListener)throw new Error("setDatabaseDeletedListener() may only be called once, and it has already been called");this.databaseDeletedListener=e}async runTransaction(e,t,i,r){const s=t==="readonly";let a=0;for(;;){++a;try{this.db=await this.k(e);const o=qf.open(this.db,e,s?"readonly":"readwrite",i),u=r(o).next(c=>(o.v(),c)).catch(c=>(o.abort(c),C.reject(c))).toPromise();return u.catch(()=>{}),await o.D,u}catch(o){const u=o,c=u.name!=="FirebaseError"&&a<3;if(U(an,"Transaction failed with error:",u.message,"Retrying:",c),this.close(),!c)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}}function E1(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class RU{constructor(e){this.$=e,this.U=!1,this.K=null}get isDone(){return this.U}get W(){return this.K}set cursor(e){this.$=e}done(){this.U=!0}G(e){this.K=e}delete(){return ms(this.$.delete())}}class hu extends M{constructor(e,t){super(V.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function Jr(n){return n.name==="IndexedDbTransactionError"}class CU{constructor(e){this.store=e}put(e,t){let i;return t!==void 0?(U(an,"PUT",this.store.name,e,t),i=this.store.put(t,e)):(U(an,"PUT",this.store.name,"<auto-key>",e),i=this.store.put(e)),ms(i)}add(e){return U(an,"ADD",this.store.name,e,e),ms(this.store.add(e))}get(e){return ms(this.store.get(e)).next(t=>(t===void 0&&(t=null),U(an,"GET",this.store.name,e,t),t))}delete(e){return U(an,"DELETE",this.store.name,e),ms(this.store.delete(e))}count(){return U(an,"COUNT",this.store.name),ms(this.store.count())}j(e,t){const i=this.options(e,t),r=i.index?this.store.index(i.index):this.store;if(typeof r.getAll=="function"){const s=r.getAll(i.range);return new C((a,o)=>{s.onerror=u=>{o(u.target.error)},s.onsuccess=u=>{a(u.target.result)}})}{const s=this.cursor(i),a=[];return this.J(s,(o,u)=>{a.push(u)}).next(()=>a)}}H(e,t){const i=this.store.getAll(e,t===null?void 0:t);return new C((r,s)=>{i.onerror=a=>{s(a.target.error)},i.onsuccess=a=>{r(a.target.result)}})}Y(e,t){U(an,"DELETE ALL",this.store.name);const i=this.options(e,t);i.Z=!1;const r=this.cursor(i);return this.J(r,(s,a,o)=>o.delete())}X(e,t){let i;t?i=e:(i={},t=e);const r=this.cursor(i);return this.J(r,t)}ee(e){const t=this.cursor({});return new C((i,r)=>{t.onerror=s=>{const a=Zy(s.target.error);r(a)},t.onsuccess=s=>{const a=s.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():i()}):i()}})}J(e,t){const i=[];return new C((r,s)=>{e.onerror=a=>{s(a.target.error)},e.onsuccess=a=>{const o=a.target.result;if(!o)return void r();const u=new RU(o),c=t(o.primaryKey,o.value,u);if(c instanceof C){const d=c.catch(f=>(u.done(),C.reject(f)));i.push(d)}u.isDone?r():u.W===null?o.continue():o.continue(u.W)}}).next(()=>C.waitFor(i))}options(e,t){let i;return e!==void 0&&(typeof e=="string"?i=e:t=e),{index:i,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const i=this.store.index(e.index);return e.Z?i.openKeyCursor(e.range,t):i.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function ms(n){return new C((e,t)=>{n.onsuccess=i=>{const r=i.target.result;e(r)},n.onerror=i=>{const r=Zy(i.target.error);t(r)}})}let EI=!1;function Zy(n){const e=si.M(Be());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){const i=new M("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return EI||(EI=!0,setTimeout(()=>{throw i},0)),i}}return n}const du="IndexBackfiller";class DU{constructor(e,t){this.asyncQueue=e,this.te=t,this.task=null}start(){this.ne(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}ne(e){U(du,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const t=await this.te.re();U(du,`Documents written: ${t}`)}catch(t){Jr(t)?U(du,"Ignoring IndexedDB error during index backfill: ",t):await Xr(t)}await this.ne(6e4)})}}class PU{constructor(e,t){this.localStore=e,this.persistence=t}async re(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.ie(t,e))}ie(e,t){const i=new Set;let r=t,s=!0;return C.doWhile(()=>s===!0&&r>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!i.has(a))return U(du,`Processing collection: ${a}`),this.se(e,a,r).next(o=>{r-=o,i.add(a)});s=!1})).next(()=>t-r)}se(e,t,i){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(r=>this.localStore.localDocuments.getNextDocuments(e,t,r,i).next(s=>{const a=s.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.oe(r,s)).next(o=>(U(du,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}oe(e,t){let i=e;return t.changes.forEach((r,s)=>{const a=_1(s);Jy(a,i)>0&&(i=a)}),new gn(i.readTime,i.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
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
 */class Yt{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=i=>this._e(i),this.ae=i=>t.writeSequenceNumber(i))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Yt.ue=-1;/**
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
 */const Pr=-1;function Cc(n){return n==null}function qu(n){return n===0&&1/n==-1/0}function T1(n){return typeof n=="number"&&Number.isInteger(n)&&!qu(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const Kd="";function Vt(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=TI(e)),e=NU(n.get(t),e);return TI(e)}function NU(n,e){let t=e;const i=n.length;for(let r=0;r<i;r++){const s=n.charAt(r);switch(s){case"\0":t+="";break;case Kd:t+="";break;default:t+=s}}return t}function TI(n){return n+Kd+""}function ei(n){const e=n.length;if(Q(e>=2,64408,{path:n}),e===2)return Q(n.charAt(0)===Kd&&n.charAt(1)==="",56145,{path:n}),ae.emptyPath();const t=e-2,i=[];let r="";for(let s=0;s<e;){const a=n.indexOf(Kd,s);switch((a<0||a>t)&&G(50515,{path:n}),n.charAt(a+1)){case"":const o=n.substring(s,a);let u;r.length===0?u=o:(r+=o,u=r,r=""),i.push(u);break;case"":r+=n.substring(s,a),r+="\0";break;case"":r+=n.substring(s,a+1);break;default:G(61167,{path:n})}s=a+2}return new ae(i)}/**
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
 */const fs="remoteDocuments",Dc="owner",fa="owner",ju="mutationQueues",OU="userId",kn="mutations",wI="batchId",Es="userMutationsIndex",II=["userId","batchId"];/**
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
 */function Yh(n,e){return[n,Vt(e)]}function w1(n,e,t){return[n,Vt(e),t]}const VU={},vo="documentMutations",Qd="remoteDocumentsV14",kU=["prefixPath","collectionGroup","readTime","documentId"],Wh="documentKeyIndex",xU=["prefixPath","collectionGroup","documentId"],I1="collectionGroupIndex",MU=["collectionGroup","readTime","prefixPath","documentId"],Hu="remoteDocumentGlobal",Gg="remoteDocumentGlobalKey",Eo="targets",A1="queryTargetsIndex",LU=["canonicalId","targetId"],To="targetDocuments",UU=["targetId","path"],ev="documentTargetsIndex",BU=["path","targetId"],$d="targetGlobalKey",Os="targetGlobal",Gu="collectionParents",zU=["collectionId","parent"],wo="clientMetadata",FU="clientId",jf="bundles",qU="bundleId",Hf="namedQueries",jU="name",tv="indexConfiguration",HU="indexId",Kg="collectionGroupIndex",GU="collectionGroup",fu="indexState",KU=["indexId","uid"],b1="sequenceNumberIndex",QU=["uid","sequenceNumber"],mu="indexEntries",$U=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],S1="documentKeyIndex",YU=["indexId","uid","orderedDocumentKey"],Gf="documentOverlays",WU=["userId","collectionPath","documentId"],Qg="collectionPathOverlayIndex",XU=["userId","collectionPath","largestBatchId"],R1="collectionGroupOverlayIndex",JU=["userId","collectionGroup","largestBatchId"],nv="globals",ZU="name",C1=[ju,kn,vo,fs,Eo,Dc,Os,To,wo,Hu,Gu,jf,Hf],e6=[...C1,Gf],D1=[ju,kn,vo,Qd,Eo,Dc,Os,To,wo,Hu,Gu,jf,Hf,Gf],P1=D1,iv=[...P1,tv,fu,mu],t6=iv,N1=[...iv,nv],n6=N1;/**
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
 */class $g extends v1{constructor(e,t){super(),this.ce=e,this.currentSequenceNumber=t}}function ut(n,e){const t=H(n);return si.N(t.ce,e)}/**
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
 */function AI(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Zr(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function O1(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class Se{constructor(e,t){this.comparator=e,this.root=t||vt.EMPTY}insert(e,t){return new Se(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,vt.BLACK,null,null))}remove(e){return new Se(this.comparator,this.root.remove(e,this.comparator).copy(null,null,vt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){const r=this.comparator(e,i.key);if(r===0)return t+i.left.size;r<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,i)=>(e(t,i),!1))}toString(){const e=[];return this.inorderTraversal((t,i)=>(e.push(`${t}:${i}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ah(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ah(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ah(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ah(this.root,e,this.comparator,!0)}}class Ah{constructor(e,t,i,r){this.isReverse=r,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?i(e.key,t):1,t&&r&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class vt{constructor(e,t,i,r,s){this.key=e,this.value=t,this.color=i??vt.RED,this.left=r??vt.EMPTY,this.right=s??vt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,r,s){return new vt(e??this.key,t??this.value,i??this.color,r??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let r=this;const s=i(e,r.key);return r=s<0?r.copy(null,null,null,r.left.insert(e,t,i),null):s===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,i)),r.fixUp()}removeMin(){if(this.left.isEmpty())return vt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return vt.EMPTY;i=r.right.min(),r=r.copy(i.key,i.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,vt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,vt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw G(43730,{key:this.key,value:this.value});if(this.right.isRed())throw G(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw G(27949);return e+(this.isRed()?0:1)}}vt.EMPTY=null,vt.RED=!0,vt.BLACK=!1;vt.EMPTY=new class{constructor(){this.size=0}get key(){throw G(57766)}get value(){throw G(16141)}get color(){throw G(16727)}get left(){throw G(29726)}get right(){throw G(36894)}copy(e,t,i,r,s){return this}insert(e,t,i){return new vt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class ve{constructor(e){this.comparator=e,this.data=new Se(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,i)=>(e(t),!1))}forEachInRange(e,t){const i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){const r=i.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new bI(this.data.getIterator())}getIteratorFrom(e){return new bI(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(i=>{t=t.add(i)}),t}isEqual(e){if(!(e instanceof ve)||this.size!==e.size)return!1;const t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,s=i.getNext().key;if(this.comparator(r,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new ve(this.comparator);return t.data=e,t}}class bI{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function ma(n){return n.hasNext()?n.getNext():void 0}/**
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
 */class Wt{constructor(e){this.fields=e,e.sort(ke.comparator)}static empty(){return new Wt([])}unionWith(e){let t=new ve(ke.comparator);for(const i of this.fields)t=t.add(i);for(const i of e)t=t.add(i);return new Wt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return _o(this.fields,e.fields,(t,i)=>t.isEqual(i))}}/**
 * @license
 * Copyright 2023 Google LLC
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
 */class V1 extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */function i6(){return typeof atob<"u"}/**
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
 */class He{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(r){try{return atob(r)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new V1("Invalid base64 string: "+s):s}}(e);return new He(t)}static fromUint8Array(e){const t=function(r){let s="";for(let a=0;a<r.length;++a)s+=String.fromCharCode(r[a]);return s}(e);return new He(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return W(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}He.EMPTY_BYTE_STRING=new He("");const r6=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ui(n){if(Q(!!n,39018),typeof n=="string"){let e=0;const t=r6.exec(n);if(Q(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const i=new Date(n);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:Oe(n.seconds),nanos:Oe(n.nanos)}}function Oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Bi(n){return typeof n=="string"?He.fromBase64String(n):He.fromUint8Array(n)}/**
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
 */const k1="server_timestamp",x1="__type__",M1="__previous_value__",L1="__local_write_time__";function Kf(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[x1])===null||t===void 0?void 0:t.stringValue)===k1}function Qf(n){const e=n.mapValue.fields[M1];return Kf(e)?Qf(e):e}function Ku(n){const e=Ui(n.mapValue.fields[L1].timestampValue);return new pe(e.seconds,e.nanos)}/**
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
 */class s6{constructor(e,t,i,r,s,a,o,u,c,d){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=r,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=u,this.useFetchStreams=c,this.isUsingEmulator=d}}const Yg="(default)";class zr{constructor(e,t){this.projectId=e,this.database=t||Yg}static empty(){return new zr("","")}get isDefaultDatabase(){return this.database===Yg}isEqual(e){return e instanceof zr&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const rv="__type__",U1="__max__",_r={mapValue:{fields:{__type__:{stringValue:U1}}}},sv="__vector__",Io="value",Xh={nullValue:"NULL_VALUE"};function Fr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Kf(n)?4:B1(n)?9007199254740991:$f(n)?10:11:G(28295,{value:n})}function ci(n,e){if(n===e)return!0;const t=Fr(n);if(t!==Fr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ku(n).isEqual(Ku(e));case 3:return function(r,s){if(typeof r.timestampValue=="string"&&typeof s.timestampValue=="string"&&r.timestampValue.length===s.timestampValue.length)return r.timestampValue===s.timestampValue;const a=Ui(r.timestampValue),o=Ui(s.timestampValue);return a.seconds===o.seconds&&a.nanos===o.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(r,s){return Bi(r.bytesValue).isEqual(Bi(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(r,s){return Oe(r.geoPointValue.latitude)===Oe(s.geoPointValue.latitude)&&Oe(r.geoPointValue.longitude)===Oe(s.geoPointValue.longitude)}(n,e);case 2:return function(r,s){if("integerValue"in r&&"integerValue"in s)return Oe(r.integerValue)===Oe(s.integerValue);if("doubleValue"in r&&"doubleValue"in s){const a=Oe(r.doubleValue),o=Oe(s.doubleValue);return a===o?qu(a)===qu(o):isNaN(a)&&isNaN(o)}return!1}(n,e);case 9:return _o(n.arrayValue.values||[],e.arrayValue.values||[],ci);case 10:case 11:return function(r,s){const a=r.mapValue.fields||{},o=s.mapValue.fields||{};if(AI(a)!==AI(o))return!1;for(const u in a)if(a.hasOwnProperty(u)&&(o[u]===void 0||!ci(a[u],o[u])))return!1;return!0}(n,e);default:return G(52216,{left:n})}}function Qu(n,e){return(n.values||[]).find(t=>ci(t,e))!==void 0}function qr(n,e){if(n===e)return 0;const t=Fr(n),i=Fr(e);if(t!==i)return W(t,i);switch(t){case 0:case 9007199254740991:return 0;case 1:return W(n.booleanValue,e.booleanValue);case 2:return function(s,a){const o=Oe(s.integerValue||s.doubleValue),u=Oe(a.integerValue||a.doubleValue);return o<u?-1:o>u?1:o===u?0:isNaN(o)?isNaN(u)?0:-1:1}(n,e);case 3:return SI(n.timestampValue,e.timestampValue);case 4:return SI(Ku(n),Ku(e));case 5:return jg(n.stringValue,e.stringValue);case 6:return function(s,a){const o=Bi(s),u=Bi(a);return o.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(s,a){const o=s.split("/"),u=a.split("/");for(let c=0;c<o.length&&c<u.length;c++){const d=W(o[c],u[c]);if(d!==0)return d}return W(o.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,a){const o=W(Oe(s.latitude),Oe(a.latitude));return o!==0?o:W(Oe(s.longitude),Oe(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return RI(n.arrayValue,e.arrayValue);case 10:return function(s,a){var o,u,c,d;const f=s.fields||{},p=a.fields||{},g=(o=f[Io])===null||o===void 0?void 0:o.arrayValue,R=(u=p[Io])===null||u===void 0?void 0:u.arrayValue,O=W(((c=g==null?void 0:g.values)===null||c===void 0?void 0:c.length)||0,((d=R==null?void 0:R.values)===null||d===void 0?void 0:d.length)||0);return O!==0?O:RI(g,R)}(n.mapValue,e.mapValue);case 11:return function(s,a){if(s===_r.mapValue&&a===_r.mapValue)return 0;if(s===_r.mapValue)return 1;if(a===_r.mapValue)return-1;const o=s.fields||{},u=Object.keys(o),c=a.fields||{},d=Object.keys(c);u.sort(),d.sort();for(let f=0;f<u.length&&f<d.length;++f){const p=jg(u[f],d[f]);if(p!==0)return p;const g=qr(o[u[f]],c[d[f]]);if(g!==0)return g}return W(u.length,d.length)}(n.mapValue,e.mapValue);default:throw G(23264,{le:t})}}function SI(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return W(n,e);const t=Ui(n),i=Ui(e),r=W(t.seconds,i.seconds);return r!==0?r:W(t.nanos,i.nanos)}function RI(n,e){const t=n.values||[],i=e.values||[];for(let r=0;r<t.length&&r<i.length;++r){const s=qr(t[r],i[r]);if(s)return s}return W(t.length,i.length)}function Ao(n){return Wg(n)}function Wg(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const i=Ui(t);return`time(${i.seconds},${i.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Bi(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return q.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let i="[",r=!0;for(const s of t.values||[])r?r=!1:i+=",",i+=Wg(s);return i+"]"}(n.arrayValue):"mapValue"in n?function(t){const i=Object.keys(t.fields||{}).sort();let r="{",s=!0;for(const a of i)s?s=!1:r+=",",r+=`${a}:${Wg(t.fields[a])}`;return r+"}"}(n.mapValue):G(61005,{value:n})}function Jh(n){switch(Fr(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Qf(n);return e?16+Jh(e):16;case 5:return 2*n.stringValue.length;case 6:return Bi(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(i){return(i.values||[]).reduce((r,s)=>r+Jh(s),0)}(n.arrayValue);case 10:case 11:return function(i){let r=0;return Zr(i.fields,(s,a)=>{r+=s.length+Jh(a)}),r}(n.mapValue);default:throw G(13486,{value:n})}}function zs(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Xg(n){return!!n&&"integerValue"in n}function $u(n){return!!n&&"arrayValue"in n}function CI(n){return!!n&&"nullValue"in n}function DI(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Zh(n){return!!n&&"mapValue"in n}function $f(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[rv])===null||t===void 0?void 0:t.stringValue)===sv}function pu(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Zr(n.mapValue.fields,(t,i)=>e.mapValue.fields[t]=pu(i)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=pu(n.arrayValue.values[t]);return e}return Object.assign({},n)}function B1(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===U1}const z1={mapValue:{fields:{[rv]:{stringValue:sv},[Io]:{arrayValue:{}}}}};function a6(n){return"nullValue"in n?Xh:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?zs(zr.empty(),q.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?$f(n)?z1:{mapValue:{}}:G(35942,{value:n})}function o6(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?zs(zr.empty(),q.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?z1:"mapValue"in n?$f(n)?{mapValue:{}}:_r:G(61959,{value:n})}function PI(n,e){const t=qr(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function NI(n,e){const t=qr(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}/**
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
 */class Tt{constructor(e){this.value=e}static empty(){return new Tt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!Zh(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=pu(t)}setAll(e){let t=ke.emptyPath(),i={},r=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){const u=this.getFieldsMap(t);this.applyChanges(u,i,r),i={},r=[],t=o.popLast()}a?i[o.lastSegment()]=pu(a):r.push(o.lastSegment())});const s=this.getFieldsMap(t);this.applyChanges(s,i,r)}delete(e){const t=this.field(e.popLast());Zh(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ci(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let r=t.mapValue.fields[e.get(i)];Zh(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,i){Zr(t,(r,s)=>e[r]=s);for(const r of i)delete e[r]}clone(){return new Tt(pu(this.value))}}function F1(n){const e=[];return Zr(n.fields,(t,i)=>{const r=new ke([t]);if(Zh(i)){const s=F1(i.mapValue).fields;if(s.length===0)e.push(r);else for(const a of s)e.push(r.child(a))}else e.push(r)}),new Wt(e)}/**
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
 */class De{constructor(e,t,i,r,s,a,o){this.key=e,this.documentType=t,this.version=i,this.readTime=r,this.createTime=s,this.data=a,this.documentState=o}static newInvalidDocument(e){return new De(e,0,$.min(),$.min(),$.min(),Tt.empty(),0)}static newFoundDocument(e,t,i,r){return new De(e,1,t,$.min(),i,r,0)}static newNoDocument(e,t){return new De(e,2,t,$.min(),$.min(),Tt.empty(),0)}static newUnknownDocument(e,t){return new De(e,3,t,$.min(),$.min(),Tt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual($.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Tt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Tt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=$.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof De&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new De(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class jr{constructor(e,t){this.position=e,this.inclusive=t}}function OI(n,e,t){let i=0;for(let r=0;r<n.position.length;r++){const s=e[r],a=n.position[r];if(s.field.isKeyField()?i=q.comparator(q.fromName(a.referenceValue),t.key):i=qr(a,t.data.field(s.field)),s.dir==="desc"&&(i*=-1),i!==0)break}return i}function VI(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ci(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Yu{constructor(e,t="asc"){this.field=e,this.dir=t}}function l6(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class q1{}class oe extends q1{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new u6(e,t,i):t==="array-contains"?new d6(e,i):t==="in"?new $1(e,i):t==="not-in"?new f6(e,i):t==="array-contains-any"?new m6(e,i):new oe(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new c6(e,i):new h6(e,i)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(qr(t,this.value)):t!==null&&Fr(this.value)===Fr(t)&&this.matchesComparison(qr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return G(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class ye extends q1{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new ye(e,t)}matches(e){return bo(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function bo(n){return n.op==="and"}function Jg(n){return n.op==="or"}function av(n){return j1(n)&&bo(n)}function j1(n){for(const e of n.filters)if(e instanceof ye)return!1;return!0}function Zg(n){if(n instanceof oe)return n.field.canonicalString()+n.op.toString()+Ao(n.value);if(av(n))return n.filters.map(e=>Zg(e)).join(",");{const e=n.filters.map(t=>Zg(t)).join(",");return`${n.op}(${e})`}}function H1(n,e){return n instanceof oe?function(i,r){return r instanceof oe&&i.op===r.op&&i.field.isEqual(r.field)&&ci(i.value,r.value)}(n,e):n instanceof ye?function(i,r){return r instanceof ye&&i.op===r.op&&i.filters.length===r.filters.length?i.filters.reduce((s,a,o)=>s&&H1(a,r.filters[o]),!0):!1}(n,e):void G(19439)}function G1(n,e){const t=n.filters.concat(e);return ye.create(t,n.op)}function K1(n){return n instanceof oe?function(t){return`${t.field.canonicalString()} ${t.op} ${Ao(t.value)}`}(n):n instanceof ye?function(t){return t.op.toString()+" {"+t.getFilters().map(K1).join(" ,")+"}"}(n):"Filter"}class u6 extends oe{constructor(e,t,i){super(e,t,i),this.key=q.fromName(i.referenceValue)}matches(e){const t=q.comparator(e.key,this.key);return this.matchesComparison(t)}}class c6 extends oe{constructor(e,t){super(e,"in",t),this.keys=Q1("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class h6 extends oe{constructor(e,t){super(e,"not-in",t),this.keys=Q1("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function Q1(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(i=>q.fromName(i.referenceValue))}class d6 extends oe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return $u(t)&&Qu(t.arrayValue,this.value)}}class $1 extends oe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Qu(this.value.arrayValue,t)}}class f6 extends oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Qu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Qu(this.value.arrayValue,t)}}class m6 extends oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!$u(t)||!t.arrayValue.values)&&t.arrayValue.values.some(i=>Qu(this.value.arrayValue,i))}}/**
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
 */class p6{constructor(e,t=null,i=[],r=[],s=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=r,this.limit=s,this.startAt=a,this.endAt=o,this.Pe=null}}function e_(n,e=null,t=[],i=[],r=null,s=null,a=null){return new p6(n,e,t,i,r,s,a)}function Fs(n){const e=H(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(i=>Zg(i)).join(","),t+="|ob:",t+=e.orderBy.map(i=>function(s){return s.field.canonicalString()+s.dir}(i)).join(","),Cc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(i=>Ao(i)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(i=>Ao(i)).join(",")),e.Pe=t}return e.Pe}function Pc(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!l6(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!H1(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!VI(n.startAt,e.startAt)&&VI(n.endAt,e.endAt)}function Yd(n){return q.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Wd(n,e){return n.filters.filter(t=>t instanceof oe&&t.field.isEqual(e))}function kI(n,e,t){let i=Xh,r=!0;for(const s of Wd(n,e)){let a=Xh,o=!0;switch(s.op){case"<":case"<=":a=a6(s.value);break;case"==":case"in":case">=":a=s.value;break;case">":a=s.value,o=!1;break;case"!=":case"not-in":a=Xh}PI({value:i,inclusive:r},{value:a,inclusive:o})<0&&(i=a,r=o)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){const a=t.position[s];PI({value:i,inclusive:r},{value:a,inclusive:t.inclusive})<0&&(i=a,r=t.inclusive);break}}return{value:i,inclusive:r}}function xI(n,e,t){let i=_r,r=!0;for(const s of Wd(n,e)){let a=_r,o=!0;switch(s.op){case">=":case">":a=o6(s.value),o=!1;break;case"==":case"in":case"<=":a=s.value;break;case"<":a=s.value,o=!1;break;case"!=":case"not-in":a=_r}NI({value:i,inclusive:r},{value:a,inclusive:o})>0&&(i=a,r=o)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){const a=t.position[s];NI({value:i,inclusive:r},{value:a,inclusive:t.inclusive})>0&&(i=a,r=t.inclusive);break}}return{value:i,inclusive:r}}/**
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
 */class ji{constructor(e,t=null,i=[],r=[],s=null,a="F",o=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=r,this.limit=s,this.limitType=a,this.startAt=o,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function Y1(n,e,t,i,r,s,a,o){return new ji(n,e,t,i,r,s,a,o)}function Yo(n){return new ji(n)}function MI(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function ov(n){return n.collectionGroup!==null}function Za(n){const e=H(n);if(e.Te===null){e.Te=[];const t=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());const i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new ve(ke.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(c=>{c.isInequality()&&(o=o.add(c.field))})}),o})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new Yu(s,i))}),t.has(ke.keyField().canonicalString())||e.Te.push(new Yu(ke.keyField(),i))}return e.Te}function qt(n){const e=H(n);return e.Ie||(e.Ie=g6(e,Za(n))),e.Ie}function g6(n,e){if(n.limitType==="F")return e_(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{const s=r.dir==="desc"?"asc":"desc";return new Yu(r.field,s)});const t=n.endAt?new jr(n.endAt.position,n.endAt.inclusive):null,i=n.startAt?new jr(n.startAt.position,n.startAt.inclusive):null;return e_(n.path,n.collectionGroup,e,n.filters,n.limit,t,i)}}function t_(n,e){const t=n.filters.concat([e]);return new ji(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Xd(n,e,t){return new ji(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Nc(n,e){return Pc(qt(n),qt(e))&&n.limitType===e.limitType}function W1(n){return`${Fs(qt(n))}|lt:${n.limitType}`}function Aa(n){return`Query(target=${function(t){let i=t.path.canonicalString();return t.collectionGroup!==null&&(i+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(i+=`, filters: [${t.filters.map(r=>K1(r)).join(", ")}]`),Cc(t.limit)||(i+=", limit: "+t.limit),t.orderBy.length>0&&(i+=`, orderBy: [${t.orderBy.map(r=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(r)).join(", ")}]`),t.startAt&&(i+=", startAt: ",i+=t.startAt.inclusive?"b:":"a:",i+=t.startAt.position.map(r=>Ao(r)).join(",")),t.endAt&&(i+=", endAt: ",i+=t.endAt.inclusive?"a:":"b:",i+=t.endAt.position.map(r=>Ao(r)).join(",")),`Target(${i})`}(qt(n))}; limitType=${n.limitType})`}function Oc(n,e){return e.isFoundDocument()&&function(i,r){const s=r.key.path;return i.collectionGroup!==null?r.key.hasCollectionId(i.collectionGroup)&&i.path.isPrefixOf(s):q.isDocumentKey(i.path)?i.path.isEqual(s):i.path.isImmediateParentOf(s)}(n,e)&&function(i,r){for(const s of Za(i))if(!s.field.isKeyField()&&r.data.field(s.field)===null)return!1;return!0}(n,e)&&function(i,r){for(const s of i.filters)if(!s.matches(r))return!1;return!0}(n,e)&&function(i,r){return!(i.startAt&&!function(a,o,u){const c=OI(a,o,u);return a.inclusive?c<=0:c<0}(i.startAt,Za(i),r)||i.endAt&&!function(a,o,u){const c=OI(a,o,u);return a.inclusive?c>=0:c>0}(i.endAt,Za(i),r))}(n,e)}function X1(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function J1(n){return(e,t)=>{let i=!1;for(const r of Za(n)){const s=_6(r,e,t);if(s!==0)return s;i=i||r.field.isKeyField()}return 0}}function _6(n,e,t){const i=n.field.isKeyField()?q.comparator(e.key,t.key):function(s,a,o){const u=a.data.field(s),c=o.data.field(s);return u!==null&&c!==null?qr(u,c):G(42886)}(n.field,e,t);switch(n.dir){case"asc":return i;case"desc":return-1*i;default:return G(19790,{direction:n.dir})}}/**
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
 */class Hi{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i!==void 0){for(const[r,s]of i)if(this.equalsFn(r,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const i=this.mapKeyFn(e),r=this.inner[i];if(r===void 0)return this.inner[i]=[[e,t]],void this.innerSize++;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return void(r[s]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i===void 0)return!1;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return i.length===1?delete this.inner[t]:i.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Zr(this.inner,(t,i)=>{for(const[r,s]of i)e(r,s)})}isEmpty(){return O1(this.inner)}size(){return this.innerSize}}/**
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
 */const y6=new Se(q.comparator);function Xt(){return y6}const Z1=new Se(q.comparator);function zl(...n){let e=Z1;for(const t of n)e=e.insert(t.key,t);return e}function eC(n){let e=Z1;return n.forEach((t,i)=>e=e.insert(t,i.overlayedDocument)),e}function ti(){return gu()}function tC(){return gu()}function gu(){return new Hi(n=>n.toString(),(n,e)=>n.isEqual(e))}const v6=new Se(q.comparator),E6=new ve(q.comparator);function ee(...n){let e=E6;for(const t of n)e=e.add(t);return e}const T6=new ve(W);function lv(){return T6}/**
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
 */function uv(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:qu(e)?"-0":e}}function nC(n){return{integerValue:""+n}}function iC(n,e){return T1(e)?nC(e):uv(n,e)}/**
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
 */class Yf{constructor(){this._=void 0}}function w6(n,e,t){return n instanceof So?function(r,s){const a={fields:{[x1]:{stringValue:k1},[L1]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return s&&Kf(s)&&(s=Qf(s)),s&&(a.fields[M1]=s),{mapValue:a}}(t,e):n instanceof qs?sC(n,e):n instanceof js?aC(n,e):function(r,s){const a=rC(r,s),o=LI(a)+LI(r.Ee);return Xg(a)&&Xg(r.Ee)?nC(o):uv(r.serializer,o)}(n,e)}function I6(n,e,t){return n instanceof qs?sC(n,e):n instanceof js?aC(n,e):t}function rC(n,e){return n instanceof Ro?function(i){return Xg(i)||function(s){return!!s&&"doubleValue"in s}(i)}(e)?e:{integerValue:0}:null}class So extends Yf{}class qs extends Yf{constructor(e){super(),this.elements=e}}function sC(n,e){const t=oC(e);for(const i of n.elements)t.some(r=>ci(r,i))||t.push(i);return{arrayValue:{values:t}}}class js extends Yf{constructor(e){super(),this.elements=e}}function aC(n,e){let t=oC(e);for(const i of n.elements)t=t.filter(r=>!ci(r,i));return{arrayValue:{values:t}}}class Ro extends Yf{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function LI(n){return Oe(n.integerValue||n.doubleValue)}function oC(n){return $u(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Vc{constructor(e,t){this.field=e,this.transform=t}}function A6(n,e){return n.field.isEqual(e.field)&&function(i,r){return i instanceof qs&&r instanceof qs||i instanceof js&&r instanceof js?_o(i.elements,r.elements,ci):i instanceof Ro&&r instanceof Ro?ci(i.Ee,r.Ee):i instanceof So&&r instanceof So}(n.transform,e.transform)}class b6{constructor(e,t){this.version=e,this.transformResults=t}}class xe{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new xe}static exists(e){return new xe(void 0,e)}static updateTime(e){return new xe(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function ed(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Wf{}function lC(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Xo(n.key,xe.none()):new Wo(n.key,n.data,xe.none());{const t=n.data,i=Tt.empty();let r=new ve(ke.comparator);for(let s of e.fields)if(!r.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?i.delete(s):i.set(s,a),r=r.add(s)}return new Gi(n.key,i,new Wt(r.toArray()),xe.none())}}function S6(n,e,t){n instanceof Wo?function(r,s,a){const o=r.value.clone(),u=BI(r.fieldTransforms,s,a.transformResults);o.setAll(u),s.convertToFoundDocument(a.version,o).setHasCommittedMutations()}(n,e,t):n instanceof Gi?function(r,s,a){if(!ed(r.precondition,s))return void s.convertToUnknownDocument(a.version);const o=BI(r.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(uC(r)),u.setAll(o),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(n,e,t):function(r,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function _u(n,e,t,i){return n instanceof Wo?function(s,a,o,u){if(!ed(s.precondition,a))return o;const c=s.value.clone(),d=zI(s.fieldTransforms,u,a);return c.setAll(d),a.convertToFoundDocument(a.version,c).setHasLocalMutations(),null}(n,e,t,i):n instanceof Gi?function(s,a,o,u){if(!ed(s.precondition,a))return o;const c=zI(s.fieldTransforms,u,a),d=a.data;return d.setAll(uC(s)),d.setAll(c),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),o===null?null:o.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(f=>f.field))}(n,e,t,i):function(s,a,o){return ed(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o}(n,e,t)}function R6(n,e){let t=null;for(const i of n.fieldTransforms){const r=e.data.field(i.field),s=rC(i.transform,r||null);s!=null&&(t===null&&(t=Tt.empty()),t.set(i.field,s))}return t||null}function UI(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(i,r){return i===void 0&&r===void 0||!(!i||!r)&&_o(i,r,(s,a)=>A6(s,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Wo extends Wf{constructor(e,t,i,r=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class Gi extends Wf{constructor(e,t,i,r,s=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=r,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function uC(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const i=n.data.field(t);e.set(t,i)}}),e}function BI(n,e,t){const i=new Map;Q(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){const s=n[r],a=s.transform,o=e.data.field(s.field);i.set(s.field,I6(a,o,t[r]))}return i}function zI(n,e,t){const i=new Map;for(const r of n){const s=r.transform,a=t.data.field(r.field);i.set(r.field,w6(s,a,e))}return i}class Xo extends Wf{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class cv extends Wf{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class hv{constructor(e,t,i,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=i,this.mutations=r}applyToRemoteDocument(e,t){const i=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const s=this.mutations[r];s.key.isEqual(e.key)&&S6(s,e,i[r])}}applyToLocalView(e,t){for(const i of this.baseMutations)i.key.isEqual(e.key)&&(t=_u(i,e,t,this.localWriteTime));for(const i of this.mutations)i.key.isEqual(e.key)&&(t=_u(i,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const i=tC();return this.mutations.forEach(r=>{const s=e.get(r.key),a=s.overlayedDocument;let o=this.applyToLocalView(a,s.mutatedFields);o=t.has(r.key)?null:o;const u=lC(a,o);u!==null&&i.set(r.key,u),a.isValidDocument()||a.convertToNoDocument($.min())}),i}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ee())}isEqual(e){return this.batchId===e.batchId&&_o(this.mutations,e.mutations,(t,i)=>UI(t,i))&&_o(this.baseMutations,e.baseMutations,(t,i)=>UI(t,i))}}class dv{constructor(e,t,i,r){this.batch=e,this.commitVersion=t,this.mutationResults=i,this.docVersions=r}static from(e,t,i){Q(e.mutations.length===i.length,58842,{Ve:e.mutations.length,me:i.length});let r=function(){return v6}();const s=e.mutations;for(let a=0;a<s.length;a++)r=r.insert(s[a].key,i[a].version);return new dv(e,t,i,r)}}/**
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
 */class fv{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class C6{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var et,le;function cC(n){switch(n){case V.OK:return G(64938);case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0;default:return G(15467,{code:n})}}function hC(n){if(n===void 0)return We("GRPC error has no .code"),V.UNKNOWN;switch(n){case et.OK:return V.OK;case et.CANCELLED:return V.CANCELLED;case et.UNKNOWN:return V.UNKNOWN;case et.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case et.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case et.INTERNAL:return V.INTERNAL;case et.UNAVAILABLE:return V.UNAVAILABLE;case et.UNAUTHENTICATED:return V.UNAUTHENTICATED;case et.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case et.NOT_FOUND:return V.NOT_FOUND;case et.ALREADY_EXISTS:return V.ALREADY_EXISTS;case et.PERMISSION_DENIED:return V.PERMISSION_DENIED;case et.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case et.ABORTED:return V.ABORTED;case et.OUT_OF_RANGE:return V.OUT_OF_RANGE;case et.UNIMPLEMENTED:return V.UNIMPLEMENTED;case et.DATA_LOSS:return V.DATA_LOSS;default:return G(39323,{code:n})}}(le=et||(et={}))[le.OK=0]="OK",le[le.CANCELLED=1]="CANCELLED",le[le.UNKNOWN=2]="UNKNOWN",le[le.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",le[le.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",le[le.NOT_FOUND=5]="NOT_FOUND",le[le.ALREADY_EXISTS=6]="ALREADY_EXISTS",le[le.PERMISSION_DENIED=7]="PERMISSION_DENIED",le[le.UNAUTHENTICATED=16]="UNAUTHENTICATED",le[le.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",le[le.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",le[le.ABORTED=10]="ABORTED",le[le.OUT_OF_RANGE=11]="OUT_OF_RANGE",le[le.UNIMPLEMENTED=12]="UNIMPLEMENTED",le[le.INTERNAL=13]="INTERNAL",le[le.UNAVAILABLE=14]="UNAVAILABLE",le[le.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const D6=new Dr([4294967295,4294967295],0);function FI(n){const e=Yy().encode(n),t=new r1;return t.update(e),new Uint8Array(t.digest())}function qI(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),i=e.getUint32(4,!0),r=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Dr([t,i],0),new Dr([r,s],0)]}class mv{constructor(e,t,i){if(this.bitmap=e,this.padding=t,this.hashCount=i,t<0||t>=8)throw new Fl(`Invalid padding: ${t}`);if(i<0)throw new Fl(`Invalid hash count: ${i}`);if(e.length>0&&this.hashCount===0)throw new Fl(`Invalid hash count: ${i}`);if(e.length===0&&t!==0)throw new Fl(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Dr.fromNumber(this.fe)}pe(e,t,i){let r=e.add(t.multiply(Dr.fromNumber(i)));return r.compare(D6)===1&&(r=new Dr([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=FI(e),[i,r]=qI(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(i,r,s);if(!this.ye(a))return!1}return!0}static create(e,t,i){const r=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new mv(s,r,t);return i.forEach(o=>a.insert(o)),a}insert(e){if(this.fe===0)return;const t=FI(e),[i,r]=qI(t);for(let s=0;s<this.hashCount;s++){const a=this.pe(i,r,s);this.we(a)}}we(e){const t=Math.floor(e/8),i=e%8;this.bitmap[t]|=1<<i}}class Fl extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class kc{constructor(e,t,i,r,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=i,this.documentUpdates=r,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,i){const r=new Map;return r.set(e,xc.createSynthesizedTargetChangeForCurrentChange(e,t,i)),new kc($.min(),r,new Se(W),Xt(),ee())}}class xc{constructor(e,t,i,r,s){this.resumeToken=e,this.current=t,this.addedDocuments=i,this.modifiedDocuments=r,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,i){return new xc(i,t,ee(),ee(),ee())}}/**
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
 */class td{constructor(e,t,i,r){this.Se=e,this.removedTargetIds=t,this.key=i,this.be=r}}class dC{constructor(e,t){this.targetId=e,this.De=t}}class fC{constructor(e,t,i=He.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=i,this.cause=r}}class jI{constructor(){this.ve=0,this.Ce=HI(),this.Fe=He.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ee(),t=ee(),i=ee();return this.Ce.forEach((r,s)=>{switch(s){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:i=i.add(r);break;default:G(38017,{changeType:s})}}),new xc(this.Fe,this.Me,e,t,i)}ke(){this.xe=!1,this.Ce=HI()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,Q(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class P6{constructor(e){this.We=e,this.Ge=new Map,this.ze=Xt(),this.je=bh(),this.Je=bh(),this.He=new Se(W)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{const i=this.tt(t);switch(e.state){case 0:this.nt(t)&&i.Be(e.resumeToken);break;case 1:i.Ue(),i.Oe||i.ke(),i.Be(e.resumeToken);break;case 2:i.Ue(),i.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(i.Ke(),i.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),i.Be(e.resumeToken));break;default:G(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((i,r)=>{this.nt(r)&&t(r)})}it(e){const t=e.targetId,i=e.De.count,r=this.st(t);if(r){const s=r.target;if(Yd(s))if(i===0){const a=new q(s.path);this.Xe(t,a,De.newNoDocument(a,$.min()))}else Q(i===1,20013,{expectedCount:i});else{const a=this.ot(t);if(a!==i){const o=this._t(e),u=o?this.ut(o,e,a):1;if(u!==0){this.rt(t);const c=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,c)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:i="",padding:r=0},hashCount:s=0}=t;let a,o;try{a=Bi(i).toUint8Array()}catch(u){if(u instanceof V1)return pn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{o=new mv(a,r,s)}catch(u){return pn(u instanceof Fl?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return o.fe===0?null:o}ut(e,t,i){return t.De.count===i-this.ht(e,t.targetId)?0:2}ht(e,t){const i=this.We.getRemoteKeysForTarget(t);let r=0;return i.forEach(s=>{const a=this.We.lt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(o)||(this.Xe(t,s,null),r++)}),r}Pt(e){const t=new Map;this.Ge.forEach((s,a)=>{const o=this.st(a);if(o){if(s.current&&Yd(o.target)){const u=new q(o.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,De.newNoDocument(u,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}});let i=ee();this.Je.forEach((s,a)=>{let o=!0;a.forEachWhile(u=>{const c=this.st(u);return!c||c.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(i=i.add(s))}),this.ze.forEach((s,a)=>a.setReadTime(e));const r=new kc(e,t,this.He,this.ze,i);return this.ze=Xt(),this.je=bh(),this.Je=bh(),this.He=new Se(W),r}Ze(e,t){if(!this.nt(e))return;const i=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,i),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,i){if(!this.nt(e))return;const r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),i&&(this.ze=this.ze.insert(t,i))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new jI,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ve(W),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ve(W),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||U("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new jI),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function bh(){return new Se(q.comparator)}function HI(){return new Se(q.comparator)}const N6={asc:"ASCENDING",desc:"DESCENDING"},O6={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},V6={and:"AND",or:"OR"};class k6{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function n_(n,e){return n.useProto3Json||Cc(e)?e:{value:e}}function Co(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function mC(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function x6(n,e){return Co(n,e.toTimestamp())}function Xe(n){return Q(!!n,49232),$.fromTimestamp(function(t){const i=Ui(t);return new pe(i.seconds,i.nanos)}(n))}function pv(n,e){return i_(n,e).canonicalString()}function i_(n,e){const t=function(r){return new ae(["projects",r.projectId,"databases",r.database])}(n).child("documents");return e===void 0?t:t.child(e)}function pC(n){const e=ae.fromString(n);return Q(bC(e),10190,{key:e.toString()}),e}function Wu(n,e){return pv(n.databaseId,e.path)}function ai(n,e){const t=pC(e);if(t.get(1)!==n.databaseId.projectId)throw new M(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new M(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new q(yC(t))}function gC(n,e){return pv(n.databaseId,e)}function _C(n){const e=pC(n);return e.length===4?ae.emptyPath():yC(e)}function r_(n){return new ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function yC(n){return Q(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function GI(n,e,t){return{name:Wu(n,e),fields:t.value.mapValue.fields}}function vC(n,e,t){const i=ai(n,e.name),r=Xe(e.updateTime),s=e.createTime?Xe(e.createTime):$.min(),a=new Tt({mapValue:{fields:e.fields}}),o=De.newFoundDocument(i,r,s,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function M6(n,e){return"found"in e?function(i,r){Q(!!r.found,43571),r.found.name,r.found.updateTime;const s=ai(i,r.found.name),a=Xe(r.found.updateTime),o=r.found.createTime?Xe(r.found.createTime):$.min(),u=new Tt({mapValue:{fields:r.found.fields}});return De.newFoundDocument(s,a,o,u)}(n,e):"missing"in e?function(i,r){Q(!!r.missing,3894),Q(!!r.readTime,22933);const s=ai(i,r.missing),a=Xe(r.readTime);return De.newNoDocument(s,a)}(n,e):G(7234,{result:e})}function L6(n,e){let t;if("targetChange"in e){e.targetChange;const i=function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:G(39313,{state:c})}(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],s=function(c,d){return c.useProto3Json?(Q(d===void 0||typeof d=="string",58123),He.fromBase64String(d||"")):(Q(d===void 0||d instanceof Buffer||d instanceof Uint8Array,16193),He.fromUint8Array(d||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&function(c){const d=c.code===void 0?V.UNKNOWN:hC(c.code);return new M(d,c.message||"")}(a);t=new fC(i,r,s,o||null)}else if("documentChange"in e){e.documentChange;const i=e.documentChange;i.document,i.document.name,i.document.updateTime;const r=ai(n,i.document.name),s=Xe(i.document.updateTime),a=i.document.createTime?Xe(i.document.createTime):$.min(),o=new Tt({mapValue:{fields:i.document.fields}}),u=De.newFoundDocument(r,s,a,o),c=i.targetIds||[],d=i.removedTargetIds||[];t=new td(c,d,u.key,u)}else if("documentDelete"in e){e.documentDelete;const i=e.documentDelete;i.document;const r=ai(n,i.document),s=i.readTime?Xe(i.readTime):$.min(),a=De.newNoDocument(r,s),o=i.removedTargetIds||[];t=new td([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;const i=e.documentRemove;i.document;const r=ai(n,i.document),s=i.removedTargetIds||[];t=new td([],s,r,null)}else{if(!("filter"in e))return G(11601,{At:e});{e.filter;const i=e.filter;i.targetId;const{count:r=0,unchangedNames:s}=i,a=new C6(r,s),o=i.targetId;t=new dC(o,a)}}return t}function Xu(n,e){let t;if(e instanceof Wo)t={update:GI(n,e.key,e.value)};else if(e instanceof Xo)t={delete:Wu(n,e.key)};else if(e instanceof Gi)t={update:GI(n,e.key,e.data),updateMask:j6(e.fieldMask)};else{if(!(e instanceof cv))return G(16599,{Rt:e.type});t={verify:Wu(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(i=>function(s,a){const o=a.transform;if(o instanceof So)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof qs)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof js)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Ro)return{fieldPath:a.field.canonicalString(),increment:o.Ee};throw G(20930,{transform:a.transform})}(0,i))),e.precondition.isNone||(t.currentDocument=function(r,s){return s.updateTime!==void 0?{updateTime:x6(r,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:G(27497)}(n,e.precondition)),t}function s_(n,e){const t=e.currentDocument?function(s){return s.updateTime!==void 0?xe.updateTime(Xe(s.updateTime)):s.exists!==void 0?xe.exists(s.exists):xe.none()}(e.currentDocument):xe.none(),i=e.updateTransforms?e.updateTransforms.map(r=>function(a,o){let u=null;if("setToServerValue"in o)Q(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),u=new So;else if("appendMissingElements"in o){const d=o.appendMissingElements.values||[];u=new qs(d)}else if("removeAllFromArray"in o){const d=o.removeAllFromArray.values||[];u=new js(d)}else"increment"in o?u=new Ro(a,o.increment):G(16584,{proto:o});const c=ke.fromServerFormat(o.fieldPath);return new Vc(c,u)}(n,r)):[];if(e.update){e.update.name;const r=ai(n,e.update.name),s=new Tt({mapValue:{fields:e.update.fields}});if(e.updateMask){const a=function(u){const c=u.fieldPaths||[];return new Wt(c.map(d=>ke.fromServerFormat(d)))}(e.updateMask);return new Gi(r,s,a,t,i)}return new Wo(r,s,t,i)}if(e.delete){const r=ai(n,e.delete);return new Xo(r,t)}if(e.verify){const r=ai(n,e.verify);return new cv(r,t)}return G(1463,{proto:e})}function U6(n,e){return n&&n.length>0?(Q(e!==void 0,14353),n.map(t=>function(r,s){let a=r.updateTime?Xe(r.updateTime):Xe(s);return a.isEqual($.min())&&(a=Xe(s)),new b6(a,r.transformResults||[])}(t,e))):[]}function EC(n,e){return{documents:[gC(n,e.path)]}}function TC(n,e){const t={structuredQuery:{}},i=e.path;let r;e.collectionGroup!==null?(r=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=gC(n,r);const s=function(c){if(c.length!==0)return AC(ye.create(c,"and"))}(e.filters);s&&(t.structuredQuery.where=s);const a=function(c){if(c.length!==0)return c.map(d=>function(p){return{field:ba(p.field),direction:z6(p.dir)}}(d))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);const o=n_(n,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=function(c){return{before:c.inclusive,values:c.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(c){return{before:!c.inclusive,values:c.position}}(e.endAt)),{Vt:t,parent:r}}function wC(n){let e=_C(n.parent);const t=n.structuredQuery,i=t.from?t.from.length:0;let r=null;if(i>0){Q(i===1,65062);const d=t.from[0];d.allDescendants?r=d.collectionId:e=e.child(d.collectionId)}let s=[];t.where&&(s=function(f){const p=IC(f);return p instanceof ye&&av(p)?p.getFilters():[p]}(t.where));let a=[];t.orderBy&&(a=function(f){return f.map(p=>function(R){return new Yu(Sa(R.field),function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(p))}(t.orderBy));let o=null;t.limit&&(o=function(f){let p;return p=typeof f=="object"?f.value:f,Cc(p)?null:p}(t.limit));let u=null;t.startAt&&(u=function(f){const p=!!f.before,g=f.values||[];return new jr(g,p)}(t.startAt));let c=null;return t.endAt&&(c=function(f){const p=!f.before,g=f.values||[];return new jr(g,p)}(t.endAt)),Y1(e,r,a,s,o,"F",u,c)}function B6(n,e){const t=function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return G(28987,{purpose:r})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function IC(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const i=Sa(t.unaryFilter.field);return oe.create(i,"==",{doubleValue:NaN});case"IS_NULL":const r=Sa(t.unaryFilter.field);return oe.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Sa(t.unaryFilter.field);return oe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Sa(t.unaryFilter.field);return oe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return G(61313);default:return G(60726)}}(n):n.fieldFilter!==void 0?function(t){return oe.create(Sa(t.fieldFilter.field),function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return G(58110);default:return G(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return ye.create(t.compositeFilter.filters.map(i=>IC(i)),function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return G(1026)}}(t.compositeFilter.op))}(n):G(30097,{filter:n})}function z6(n){return N6[n]}function F6(n){return O6[n]}function q6(n){return V6[n]}function ba(n){return{fieldPath:n.canonicalString()}}function Sa(n){return ke.fromServerFormat(n.fieldPath)}function AC(n){return n instanceof oe?function(t){if(t.op==="=="){if(DI(t.value))return{unaryFilter:{field:ba(t.field),op:"IS_NAN"}};if(CI(t.value))return{unaryFilter:{field:ba(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(DI(t.value))return{unaryFilter:{field:ba(t.field),op:"IS_NOT_NAN"}};if(CI(t.value))return{unaryFilter:{field:ba(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ba(t.field),op:F6(t.op),value:t.value}}}(n):n instanceof ye?function(t){const i=t.getFilters().map(r=>AC(r));return i.length===1?i[0]:{compositeFilter:{op:q6(t.op),filters:i}}}(n):G(54877,{filter:n})}function j6(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function bC(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Ri{constructor(e,t,i,r,s=$.min(),a=$.min(),o=He.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=i,this.sequenceNumber=r,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=u}withSequenceNumber(e){return new Ri(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Ri(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Ri(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Ri(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class SC{constructor(e){this.gt=e}}function H6(n,e){let t;if(e.document)t=vC(n.gt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const i=q.fromSegments(e.noDocument.path),r=Gs(e.noDocument.readTime);t=De.newNoDocument(i,r),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return G(56709);{const i=q.fromSegments(e.unknownDocument.path),r=Gs(e.unknownDocument.version);t=De.newUnknownDocument(i,r)}}return e.readTime&&t.setReadTime(function(r){const s=new pe(r[0],r[1]);return $.fromTimestamp(s)}(e.readTime)),t}function KI(n,e){const t=e.key,i={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Jd(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())i.document=function(s,a){return{name:Wu(s,a.key),fields:a.data.value.mapValue.fields,updateTime:Co(s,a.version.toTimestamp()),createTime:Co(s,a.createTime.toTimestamp())}}(n.gt,e);else if(e.isNoDocument())i.noDocument={path:t.path.toArray(),readTime:Hs(e.version)};else{if(!e.isUnknownDocument())return G(57904,{document:e});i.unknownDocument={path:t.path.toArray(),version:Hs(e.version)}}return i}function Jd(n){const e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Hs(n){const e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Gs(n){const e=new pe(n.seconds,n.nanoseconds);return $.fromTimestamp(e)}function ps(n,e){const t=(e.baseMutations||[]).map(s=>s_(n.gt,s));for(let s=0;s<e.mutations.length-1;++s){const a=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){const o=e.mutations[s+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}const i=e.mutations.map(s=>s_(n.gt,s)),r=pe.fromMillis(e.localWriteTimeMs);return new hv(e.batchId,r,t,i)}function ql(n){const e=Gs(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Gs(n.lastLimboFreeSnapshotVersion):$.min();let i;return i=function(s){return s.documents!==void 0}(n.query)?function(s){const a=s.documents.length;return Q(a===1,1966,{count:a}),qt(Yo(_C(s.documents[0])))}(n.query):function(s){return qt(wC(s))}(n.query),new Ri(i,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,He.fromBase64String(n.resumeToken))}function RC(n,e){const t=Hs(e.snapshotVersion),i=Hs(e.lastLimboFreeSnapshotVersion);let r;r=Yd(e.target)?EC(n.gt,e.target):TC(n.gt,e.target).Vt;const s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Fs(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:i,query:r}}function gv(n){const e=wC({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Xd(e,e.limit,"L"):e}function Cp(n,e){return new fv(e.largestBatchId,s_(n.gt,e.overlayMutation))}function QI(n,e){const t=e.path.lastSegment();return[n,Vt(e.path.popLast()),t]}function $I(n,e,t,i){return{indexId:n,uid:e,sequenceNumber:t,readTime:Hs(i.readTime),documentKey:Vt(i.documentKey.path),largestBatchId:i.largestBatchId}}/**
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
 */class G6{getBundleMetadata(e,t){return YI(e).get(t).next(i=>{if(i)return function(s){return{id:s.bundleId,createTime:Gs(s.createTime),version:s.version}}(i)})}saveBundleMetadata(e,t){return YI(e).put(function(r){return{bundleId:r.id,createTime:Hs(Xe(r.createTime)),version:r.version}}(t))}getNamedQuery(e,t){return WI(e).get(t).next(i=>{if(i)return function(s){return{name:s.name,query:gv(s.bundledQuery),readTime:Gs(s.readTime)}}(i)})}saveNamedQuery(e,t){return WI(e).put(function(r){return{name:r.name,readTime:Hs(Xe(r.readTime)),bundledQuery:r.bundledQuery}}(t))}}function YI(n){return ut(n,jf)}function WI(n){return ut(n,Hf)}/**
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
 */class Xf{constructor(e,t){this.serializer=e,this.userId=t}static yt(e,t){const i=t.uid||"";return new Xf(e,i)}getOverlay(e,t){return Rl(e).get(QI(this.userId,t)).next(i=>i?Cp(this.serializer,i):null)}getOverlays(e,t){const i=ti();return C.forEach(t,r=>this.getOverlay(e,r).next(s=>{s!==null&&i.set(r,s)})).next(()=>i)}saveOverlays(e,t,i){const r=[];return i.forEach((s,a)=>{const o=new fv(t,a);r.push(this.wt(e,o))}),C.waitFor(r)}removeOverlaysForBatchId(e,t,i){const r=new Set;t.forEach(a=>r.add(Vt(a.getCollectionPath())));const s=[];return r.forEach(a=>{const o=IDBKeyRange.bound([this.userId,a,i],[this.userId,a,i+1],!1,!0);s.push(Rl(e).Y(Qg,o))}),C.waitFor(s)}getOverlaysForCollection(e,t,i){const r=ti(),s=Vt(t),a=IDBKeyRange.bound([this.userId,s,i],[this.userId,s,Number.POSITIVE_INFINITY],!0);return Rl(e).j(Qg,a).next(o=>{for(const u of o){const c=Cp(this.serializer,u);r.set(c.getKey(),c)}return r})}getOverlaysForCollectionGroup(e,t,i,r){const s=ti();let a;const o=IDBKeyRange.bound([this.userId,t,i],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Rl(e).X({index:R1,range:o},(u,c,d)=>{const f=Cp(this.serializer,c);s.size()<r||f.largestBatchId===a?(s.set(f.getKey(),f),a=f.largestBatchId):d.done()}).next(()=>s)}wt(e,t){return Rl(e).put(function(r,s,a){const[o,u,c]=QI(s,a.mutation.key);return{userId:s,collectionPath:u,documentId:c,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:Xu(r.gt,a.mutation)}}(this.serializer,this.userId,t))}}function Rl(n){return ut(n,Gf)}/**
 * @license
 * Copyright 2024 Google LLC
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
 */class K6{St(e){return ut(e,nv)}getSessionToken(e){return this.St(e).get("sessionToken").next(t=>{const i=t==null?void 0:t.value;return i?He.fromUint8Array(i):He.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.St(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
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
 */class gs{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(Oe(e.integerValue));else if("doubleValue"in e){const i=Oe(e.doubleValue);isNaN(i)?this.Ct(t,13):(this.Ct(t,15),qu(i)?t.Ft(0):t.Ft(i))}else if("timestampValue"in e){let i=e.timestampValue;this.Ct(t,20),typeof i=="string"&&(i=Ui(i)),t.Mt(`${i.seconds||""}`),t.Ft(i.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Bi(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){const i=e.geoPointValue;this.Ct(t,45),t.Ft(i.latitude||0),t.Ft(i.longitude||0)}else"mapValue"in e?B1(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):$f(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):G(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){const i=e.fields||{};this.Ct(t,55);for(const r of Object.keys(i))this.xt(r,t),this.Dt(i[r],t)}Lt(e,t){var i,r;const s=e.fields||{};this.Ct(t,53);const a=Io,o=((r=(i=s[a].arrayValue)===null||i===void 0?void 0:i.values)===null||r===void 0?void 0:r.length)||0;this.Ct(t,15),t.Ft(Oe(o)),this.xt(a,t),this.Dt(s[a],t)}qt(e,t){const i=e.values||[];this.Ct(t,50);for(const r of i)this.Dt(r,t)}Bt(e,t){this.Ct(t,37),q.fromName(e).path.forEach(i=>{this.Ct(t,60),this.$t(i,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}}gs.Ut=new gs;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pa=255;function Q6(n){if(n===0)return 8;let e=0;return n>>4||(e+=4,n<<=4),n>>6||(e+=2,n<<=2),n>>7||(e+=1),e}function XI(n){const e=64-function(i){let r=0;for(let s=0;s<8;++s){const a=Q6(255&i[s]);if(r+=a,a!==8)break}return r}(n);return Math.ceil(e/8)}class $6{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Kt(e){const t=e[Symbol.iterator]();let i=t.next();for(;!i.done;)this.Wt(i.value),i=t.next();this.Gt()}zt(e){const t=e[Symbol.iterator]();let i=t.next();for(;!i.done;)this.jt(i.value),i=t.next();this.Jt()}Ht(e){for(const t of e){const i=t.charCodeAt(0);if(i<128)this.Wt(i);else if(i<2048)this.Wt(960|i>>>6),this.Wt(128|63&i);else if(t<"\uD800"||"\uDBFF"<t)this.Wt(480|i>>>12),this.Wt(128|63&i>>>6),this.Wt(128|63&i);else{const r=t.codePointAt(0);this.Wt(240|r>>>18),this.Wt(128|63&r>>>12),this.Wt(128|63&r>>>6),this.Wt(128|63&r)}}this.Gt()}Yt(e){for(const t of e){const i=t.charCodeAt(0);if(i<128)this.jt(i);else if(i<2048)this.jt(960|i>>>6),this.jt(128|63&i);else if(t<"\uD800"||"\uDBFF"<t)this.jt(480|i>>>12),this.jt(128|63&i>>>6),this.jt(128|63&i);else{const r=t.codePointAt(0);this.jt(240|r>>>18),this.jt(128|63&r>>>12),this.jt(128|63&r>>>6),this.jt(128|63&r)}}this.Jt()}Zt(e){const t=this.Xt(e),i=XI(t);this.en(1+i),this.buffer[this.position++]=255&i;for(let r=t.length-i;r<t.length;++r)this.buffer[this.position++]=255&t[r]}tn(e){const t=this.Xt(e),i=XI(t);this.en(1+i),this.buffer[this.position++]=~(255&i);for(let r=t.length-i;r<t.length;++r)this.buffer[this.position++]=~(255&t[r])}nn(){this.rn(pa),this.rn(255)}sn(){this._n(pa),this._n(255)}reset(){this.position=0}seed(e){this.en(e.length),this.buffer.set(e,this.position),this.position+=e.length}an(){return this.buffer.slice(0,this.position)}Xt(e){const t=function(s){const a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,s,!1),new Uint8Array(a.buffer)}(e),i=!!(128&t[0]);t[0]^=i?255:128;for(let r=1;r<t.length;++r)t[r]^=i?255:0;return t}Wt(e){const t=255&e;t===0?(this.rn(0),this.rn(255)):t===pa?(this.rn(pa),this.rn(0)):this.rn(t)}jt(e){const t=255&e;t===0?(this._n(0),this._n(255)):t===pa?(this._n(pa),this._n(0)):this._n(e)}Gt(){this.rn(0),this.rn(1)}Jt(){this._n(0),this._n(1)}rn(e){this.en(1),this.buffer[this.position++]=e}_n(e){this.en(1),this.buffer[this.position++]=~e}en(e){const t=e+this.position;if(t<=this.buffer.length)return;let i=2*this.buffer.length;i<t&&(i=t);const r=new Uint8Array(i);r.set(this.buffer),this.buffer=r}}class Y6{constructor(e){this.un=e}Nt(e){this.un.Kt(e)}Mt(e){this.un.Ht(e)}Ft(e){this.un.Zt(e)}vt(){this.un.nn()}}class W6{constructor(e){this.un=e}Nt(e){this.un.zt(e)}Mt(e){this.un.Yt(e)}Ft(e){this.un.tn(e)}vt(){this.un.sn()}}class Cl{constructor(){this.un=new $6,this.cn=new Y6(this.un),this.ln=new W6(this.un)}seed(e){this.un.seed(e)}hn(e){return e===0?this.cn:this.ln}an(){return this.un.an()}reset(){this.un.reset()}}/**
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
 */class _s{constructor(e,t,i,r){this.Pn=e,this.Tn=t,this.In=i,this.dn=r}En(){const e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,i=new Uint8Array(t);return i.set(this.dn,0),t!==e?i.set([0],this.dn.length):++i[i.length-1],new _s(this.Pn,this.Tn,this.In,i)}An(e,t,i){return{indexId:this.Pn,uid:e,arrayValue:nd(this.In),directionalValue:nd(this.dn),orderedDocumentKey:nd(t),documentKey:i.path.toArray()}}Rn(e,t,i){const r=this.An(e,t,i);return[r.indexId,r.uid,r.arrayValue,r.directionalValue,r.orderedDocumentKey,r.documentKey]}}function Zi(n,e){let t=n.Pn-e.Pn;return t!==0?t:(t=JI(n.In,e.In),t!==0?t:(t=JI(n.dn,e.dn),t!==0?t:q.comparator(n.Tn,e.Tn)))}function JI(n,e){for(let t=0;t<n.length&&t<e.length;++t){const i=n[t]-e[t];if(i!==0)return i}return n.length-e.length}function nd(n){return GS()?function(t){let i="";for(let r=0;r<t.length;r++)i+=String.fromCharCode(t[r]);return i}(n):n}function ZI(n){return typeof n!="string"?n:function(t){const i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i}(n)}class eA{constructor(e){this.Vn=new ve((t,i)=>ke.comparator(t.field,i.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.mn=e.orderBy,this.fn=[];for(const t of e.filters){const i=t;i.isInequality()?this.Vn=this.Vn.add(i):this.fn.push(i)}}get gn(){return this.Vn.size>1}pn(e){if(Q(e.collectionGroup===this.collectionId,49279),this.gn)return!1;const t=Hg(e);if(t!==void 0&&!this.yn(t))return!1;const i=ds(e);let r=new Set,s=0,a=0;for(;s<i.length&&this.yn(i[s]);++s)r=r.add(i[s].fieldPath.canonicalString());if(s===i.length)return!0;if(this.Vn.size>0){const o=this.Vn.getIterator().getNext();if(!r.has(o.field.canonicalString())){const u=i[s];if(!this.wn(o,u)||!this.Sn(this.mn[a++],u))return!1}++s}for(;s<i.length;++s){const o=i[s];if(a>=this.mn.length||!this.Sn(this.mn[a++],o))return!1}return!0}bn(){if(this.gn)return null;let e=new ve(ke.comparator);const t=[];for(const i of this.fn)if(!i.field.isKeyField())if(i.op==="array-contains"||i.op==="array-contains-any")t.push(new $h(i.field,2));else{if(e.has(i.field))continue;e=e.add(i.field),t.push(new $h(i.field,0))}for(const i of this.mn)i.field.isKeyField()||e.has(i.field)||(e=e.add(i.field),t.push(new $h(i.field,i.dir==="asc"?0:1)));return new Gd(Gd.UNKNOWN_ID,this.collectionId,t,Fu.empty())}yn(e){for(const t of this.fn)if(this.wn(t,e))return!0;return!1}wn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const i=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===i}Sn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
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
 */function CC(n){var e,t;if(Q(n instanceof oe||n instanceof ye,20012),n instanceof oe){if(n instanceof $1){const r=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>oe.create(n.field,"==",s)))||[];return ye.create(r,"or")}return n}const i=n.filters.map(r=>CC(r));return ye.create(i,n.op)}function X6(n){if(n.getFilters().length===0)return[];const e=l_(CC(n));return Q(DC(e),7391),a_(e)||o_(e)?[e]:e.getFilters()}function a_(n){return n instanceof oe}function o_(n){return n instanceof ye&&av(n)}function DC(n){return a_(n)||o_(n)||function(t){if(t instanceof ye&&Jg(t)){for(const i of t.getFilters())if(!a_(i)&&!o_(i))return!1;return!0}return!1}(n)}function l_(n){if(Q(n instanceof oe||n instanceof ye,34018),n instanceof oe)return n;if(n.filters.length===1)return l_(n.filters[0]);const e=n.filters.map(i=>l_(i));let t=ye.create(e,n.op);return t=Zd(t),DC(t)?t:(Q(t instanceof ye,64498),Q(bo(t),40251),Q(t.filters.length>1,57927),t.filters.reduce((i,r)=>_v(i,r)))}function _v(n,e){let t;return Q(n instanceof oe||n instanceof ye,38388),Q(e instanceof oe||e instanceof ye,25473),t=n instanceof oe?e instanceof oe?function(r,s){return ye.create([r,s],"and")}(n,e):tA(n,e):e instanceof oe?tA(e,n):function(r,s){if(Q(r.filters.length>0&&s.filters.length>0,48005),bo(r)&&bo(s))return G1(r,s.getFilters());const a=Jg(r)?r:s,o=Jg(r)?s:r,u=a.filters.map(c=>_v(c,o));return ye.create(u,"or")}(n,e),Zd(t)}function tA(n,e){if(bo(e))return G1(e,n.getFilters());{const t=e.filters.map(i=>_v(n,i));return ye.create(t,"or")}}function Zd(n){if(Q(n instanceof oe||n instanceof ye,11850),n instanceof oe)return n;const e=n.getFilters();if(e.length===1)return Zd(e[0]);if(j1(n))return n;const t=e.map(r=>Zd(r)),i=[];return t.forEach(r=>{r instanceof oe?i.push(r):r instanceof ye&&(r.op===n.op?i.push(...r.filters):i.push(r))}),i.length===1?i[0]:ye.create(i,n.op)}/**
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
 */class J6{constructor(){this.Dn=new yv}addToCollectionParentIndex(e,t){return this.Dn.add(t),C.resolve()}getCollectionParents(e,t){return C.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return C.resolve()}deleteFieldIndex(e,t){return C.resolve()}deleteAllFieldIndexes(e){return C.resolve()}createTargetIndexes(e,t){return C.resolve()}getDocumentsMatchingTarget(e,t){return C.resolve(null)}getIndexType(e,t){return C.resolve(0)}getFieldIndexes(e,t){return C.resolve([])}getNextCollectionGroupToUpdate(e){return C.resolve(null)}getMinOffset(e,t){return C.resolve(gn.min())}getMinOffsetFromCollectionGroup(e,t){return C.resolve(gn.min())}updateCollectionGroup(e,t,i){return C.resolve()}updateIndexEntries(e,t){return C.resolve()}}class yv{constructor(){this.index={}}add(e){const t=e.lastSegment(),i=e.popLast(),r=this.index[t]||new ve(ae.comparator),s=!r.has(i);return this.index[t]=r.add(i),s}has(e){const t=e.lastSegment(),i=e.popLast(),r=this.index[t];return r&&r.has(i)}getEntries(e){return(this.index[e]||new ve(ae.comparator)).toArray()}}/**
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
 */const nA="IndexedDbIndexManager",Sh=new Uint8Array(0);class Z6{constructor(e,t){this.databaseId=t,this.vn=new yv,this.Cn=new Hi(i=>Fs(i),(i,r)=>Pc(i,r)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){const i=t.lastSegment(),r=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});const s={collectionId:i,parent:Vt(r)};return iA(e).put(s)}return C.resolve()}getCollectionParents(e,t){const i=[],r=IDBKeyRange.bound([t,""],[d1(t),""],!1,!0);return iA(e).j(r).next(s=>{for(const a of s){if(a.collectionId!==t)break;i.push(ei(a.parent))}return i})}addFieldIndex(e,t){const i=Dl(e),r=function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete r.indexId;const s=i.add(r);if(t.indexState){const a=_a(e);return s.next(o=>{a.put($I(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){const i=Dl(e),r=_a(e),s=ga(e);return i.delete(t.indexId).next(()=>r.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const t=Dl(e),i=ga(e),r=_a(e);return t.Y().next(()=>i.Y()).next(()=>r.Y())}createTargetIndexes(e,t){return C.forEach(this.Fn(t),i=>this.getIndexType(e,i).next(r=>{if(r===0||r===1){const s=new eA(i).bn();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){const i=ga(e);let r=!0;const s=new Map;return C.forEach(this.Fn(t),a=>this.Mn(e,a).next(o=>{r&&(r=!!o),s.set(a,o)})).next(()=>{if(r){let a=ee();const o=[];return C.forEach(s,(u,c)=>{U(nA,`Using index ${function(I){return`id=${I.indexId}|cg=${I.collectionGroup}|f=${I.fields.map(N=>`${N.fieldPath}:${N.kind}`).join(",")}`}(u)} to execute ${Fs(t)}`);const d=function(I,N){const B=Hg(N);if(B===void 0)return null;for(const F of Wd(I,B.fieldPath))switch(F.op){case"array-contains-any":return F.value.arrayValue.values||[];case"array-contains":return[F.value]}return null}(c,u),f=function(I,N){const B=new Map;for(const F of ds(N))for(const E of Wd(I,F.fieldPath))switch(E.op){case"==":case"in":B.set(F.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return B.set(F.fieldPath.canonicalString(),E.value),Array.from(B.values())}return null}(c,u),p=function(I,N){const B=[];let F=!0;for(const E of ds(N)){const y=E.kind===0?kI(I,E.fieldPath,I.startAt):xI(I,E.fieldPath,I.startAt);B.push(y.value),F&&(F=y.inclusive)}return new jr(B,F)}(c,u),g=function(I,N){const B=[];let F=!0;for(const E of ds(N)){const y=E.kind===0?xI(I,E.fieldPath,I.endAt):kI(I,E.fieldPath,I.endAt);B.push(y.value),F&&(F=y.inclusive)}return new jr(B,F)}(c,u),R=this.xn(u,c,p),O=this.xn(u,c,g),k=this.On(u,c,f),w=this.Nn(u.indexId,d,R,p.inclusive,O,g.inclusive,k);return C.forEach(w,v=>i.H(v,t.limit).next(I=>{I.forEach(N=>{const B=q.fromSegments(N.documentKey);a.has(B)||(a=a.add(B),o.push(B))})}))}).next(()=>o)}return C.resolve(null)})}Fn(e){let t=this.Cn.get(e);return t||(e.filters.length===0?t=[e]:t=X6(ye.create(e.filters,"and")).map(i=>e_(e.path,e.collectionGroup,e.orderBy,i.getFilters(),e.limit,e.startAt,e.endAt)),this.Cn.set(e,t),t)}Nn(e,t,i,r,s,a,o){const u=(t!=null?t.length:1)*Math.max(i.length,s.length),c=u/(t!=null?t.length:1),d=[];for(let f=0;f<u;++f){const p=t?this.Bn(t[f/c]):Sh,g=this.Ln(e,p,i[f%c],r),R=this.kn(e,p,s[f%c],a),O=o.map(k=>this.Ln(e,p,k,!0));d.push(...this.createRange(g,R,O))}return d}Ln(e,t,i,r){const s=new _s(e,q.empty(),t,i);return r?s:s.En()}kn(e,t,i,r){const s=new _s(e,q.empty(),t,i);return r?s.En():s}Mn(e,t){const i=new eA(t),r=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,r).next(s=>{let a=null;for(const o of s)i.pn(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let i=2;const r=this.Fn(t);return C.forEach(r,s=>this.Mn(e,s).next(a=>{a?i!==0&&a.fields.length<function(u){let c=new ve(ke.comparator),d=!1;for(const f of u.filters)for(const p of f.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?d=!0:c=c.add(p.field));for(const f of u.orderBy)f.field.isKeyField()||(c=c.add(f.field));return c.size+(d?1:0)}(s)&&(i=1):i=0})).next(()=>function(a){return a.limit!==null}(t)&&r.length>1&&i===2?1:i)}qn(e,t){const i=new Cl;for(const r of ds(e)){const s=t.data.field(r.fieldPath);if(s==null)return null;const a=i.hn(r.kind);gs.Ut.bt(s,a)}return i.an()}Bn(e){const t=new Cl;return gs.Ut.bt(e,t.hn(0)),t.an()}Qn(e,t){const i=new Cl;return gs.Ut.bt(zs(this.databaseId,t),i.hn(function(s){const a=ds(s);return a.length===0?0:a[a.length-1].kind}(e))),i.an()}On(e,t,i){if(i===null)return[];let r=[];r.push(new Cl);let s=0;for(const a of ds(e)){const o=i[s++];for(const u of r)if(this.$n(t,a.fieldPath)&&$u(o))r=this.Un(r,a,o);else{const c=u.hn(a.kind);gs.Ut.bt(o,c)}}return this.Kn(r)}xn(e,t,i){return this.On(e,t,i.position)}Kn(e){const t=[];for(let i=0;i<e.length;++i)t[i]=e[i].an();return t}Un(e,t,i){const r=[...e],s=[];for(const a of i.arrayValue.values||[])for(const o of r){const u=new Cl;u.seed(o.an()),gs.Ut.bt(a,u.hn(t.kind)),s.push(u)}return s}$n(e,t){return!!e.filters.find(i=>i instanceof oe&&i.field.isEqual(t)&&(i.op==="in"||i.op==="not-in"))}getFieldIndexes(e,t){const i=Dl(e),r=_a(e);return(t?i.j(Kg,IDBKeyRange.bound(t,t)):i.j()).next(s=>{const a=[];return C.forEach(s,o=>r.get([o.indexId,this.uid]).next(u=>{a.push(function(d,f){const p=f?new Fu(f.sequenceNumber,new gn(Gs(f.readTime),new q(ei(f.documentKey)),f.largestBatchId)):Fu.empty(),g=d.fields.map(([R,O])=>new $h(ke.fromServerFormat(R),O));return new Gd(d.indexId,d.collectionGroup,g,p)}(o,u))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((i,r)=>{const s=i.indexState.sequenceNumber-r.indexState.sequenceNumber;return s!==0?s:W(i.collectionGroup,r.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,i){const r=Dl(e),s=_a(e);return this.Wn(e).next(a=>r.j(Kg,IDBKeyRange.bound(t,t)).next(o=>C.forEach(o,u=>s.put($I(u.indexId,this.uid,a,i)))))}updateIndexEntries(e,t){const i=new Map;return C.forEach(t,(r,s)=>{const a=i.get(r.collectionGroup);return(a?C.resolve(a):this.getFieldIndexes(e,r.collectionGroup)).next(o=>(i.set(r.collectionGroup,o),C.forEach(o,u=>this.Gn(e,r,u).next(c=>{const d=this.zn(s,u);return c.isEqual(d)?C.resolve():this.jn(e,s,u,c,d)}))))})}Jn(e,t,i,r){return ga(e).put(r.An(this.uid,this.Qn(i,t.key),t.key))}Hn(e,t,i,r){return ga(e).delete(r.Rn(this.uid,this.Qn(i,t.key),t.key))}Gn(e,t,i){const r=ga(e);let s=new ve(Zi);return r.X({index:S1,range:IDBKeyRange.only([i.indexId,this.uid,nd(this.Qn(i,t))])},(a,o)=>{s=s.add(new _s(i.indexId,t,ZI(o.arrayValue),ZI(o.directionalValue)))}).next(()=>s)}zn(e,t){let i=new ve(Zi);const r=this.qn(t,e);if(r==null)return i;const s=Hg(t);if(s!=null){const a=e.data.field(s.fieldPath);if($u(a))for(const o of a.arrayValue.values||[])i=i.add(new _s(t.indexId,e.key,this.Bn(o),r))}else i=i.add(new _s(t.indexId,e.key,Sh,r));return i}jn(e,t,i,r,s){U(nA,"Updating index entries for document '%s'",t.key);const a=[];return function(u,c,d,f,p){const g=u.getIterator(),R=c.getIterator();let O=ma(g),k=ma(R);for(;O||k;){let w=!1,v=!1;if(O&&k){const I=d(O,k);I<0?v=!0:I>0&&(w=!0)}else O!=null?v=!0:w=!0;w?(f(k),k=ma(R)):v?(p(O),O=ma(g)):(O=ma(g),k=ma(R))}}(r,s,Zi,o=>{a.push(this.Jn(e,t,i,o))},o=>{a.push(this.Hn(e,t,i,o))}),C.waitFor(a)}Wn(e){let t=1;return _a(e).X({index:b1,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(i,r,s)=>{s.done(),t=r.sequenceNumber+1}).next(()=>t)}createRange(e,t,i){i=i.sort((a,o)=>Zi(a,o)).filter((a,o,u)=>!o||Zi(a,u[o-1])!==0);const r=[];r.push(e);for(const a of i){const o=Zi(a,e),u=Zi(a,t);if(o===0)r[0]=e.En();else if(o>0&&u<0)r.push(a),r.push(a.En());else if(u>0)break}r.push(t);const s=[];for(let a=0;a<r.length;a+=2){if(this.Yn(r[a],r[a+1]))return[];const o=r[a].Rn(this.uid,Sh,q.empty()),u=r[a+1].Rn(this.uid,Sh,q.empty());s.push(IDBKeyRange.bound(o,u))}return s}Yn(e,t){return Zi(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(rA)}getMinOffset(e,t){return C.mapArray(this.Fn(t),i=>this.Mn(e,i).next(r=>r||G(44426))).next(rA)}}function iA(n){return ut(n,Gu)}function ga(n){return ut(n,mu)}function Dl(n){return ut(n,tv)}function _a(n){return ut(n,fu)}function rA(n){Q(n.length!==0,28825);let e=n[0].indexState.offset,t=e.largestBatchId;for(let i=1;i<n.length;i++){const r=n[i].indexState.offset;Jy(r,e)<0&&(e=r),t<r.largestBatchId&&(t=r.largestBatchId)}return new gn(e.readTime,e.documentKey,t)}/**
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
 */const sA={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},PC=41943040;class Dt{static withCacheSize(e){return new Dt(e,Dt.DEFAULT_COLLECTION_PERCENTILE,Dt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,i){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=i}}/**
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
 */function NC(n,e,t){const i=n.store(kn),r=n.store(vo),s=[],a=IDBKeyRange.only(t.batchId);let o=0;const u=i.X({range:a},(d,f,p)=>(o++,p.delete()));s.push(u.next(()=>{Q(o===1,47070,{batchId:t.batchId})}));const c=[];for(const d of t.mutations){const f=w1(e,d.key.path,t.batchId);s.push(r.delete(f)),c.push(d.key)}return C.waitFor(s).next(()=>c)}function ef(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw G(14731);e=n.noDocument}return JSON.stringify(e).length}/**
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
 */Dt.DEFAULT_COLLECTION_PERCENTILE=10,Dt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Dt.DEFAULT=new Dt(PC,Dt.DEFAULT_COLLECTION_PERCENTILE,Dt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Dt.DISABLED=new Dt(-1,0,0);class Jf{constructor(e,t,i,r){this.userId=e,this.serializer=t,this.indexManager=i,this.referenceDelegate=r,this.Zn={}}static yt(e,t,i,r){Q(e.uid!=="",64387);const s=e.isAuthenticated()?e.uid:"";return new Jf(s,t,i,r)}checkEmpty(e){let t=!0;const i=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return er(e).X({index:Es,range:i},(r,s,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,i,r){const s=Ra(e),a=er(e);return a.add({}).next(o=>{Q(typeof o=="number",49019);const u=new hv(o,t,i,r),c=function(g,R,O){const k=O.baseMutations.map(v=>Xu(g.gt,v)),w=O.mutations.map(v=>Xu(g.gt,v));return{userId:R,batchId:O.batchId,localWriteTimeMs:O.localWriteTime.toMillis(),baseMutations:k,mutations:w}}(this.serializer,this.userId,u),d=[];let f=new ve((p,g)=>W(p.canonicalString(),g.canonicalString()));for(const p of r){const g=w1(this.userId,p.key.path,o);f=f.add(p.key.path.popLast()),d.push(a.put(c)),d.push(s.put(g,VU))}return f.forEach(p=>{d.push(this.indexManager.addToCollectionParentIndex(e,p))}),e.addOnCommittedListener(()=>{this.Zn[o]=u.keys()}),C.waitFor(d).next(()=>u)})}lookupMutationBatch(e,t){return er(e).get(t).next(i=>i?(Q(i.userId===this.userId,48,"Unexpected user for mutation batch",{userId:i.userId,batchId:t}),ps(this.serializer,i)):null)}Xn(e,t){return this.Zn[t]?C.resolve(this.Zn[t]):this.lookupMutationBatch(e,t).next(i=>{if(i){const r=i.keys();return this.Zn[t]=r,r}return null})}getNextMutationBatchAfterBatchId(e,t){const i=t+1,r=IDBKeyRange.lowerBound([this.userId,i]);let s=null;return er(e).X({index:Es,range:r},(a,o,u)=>{o.userId===this.userId&&(Q(o.batchId>=i,47524,{er:i}),s=ps(this.serializer,o)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let i=Pr;return er(e).X({index:Es,range:t,reverse:!0},(r,s,a)=>{i=s.batchId,a.done()}).next(()=>i)}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,Pr],[this.userId,Number.POSITIVE_INFINITY]);return er(e).j(Es,t).next(i=>i.map(r=>ps(this.serializer,r)))}getAllMutationBatchesAffectingDocumentKey(e,t){const i=Yh(this.userId,t.path),r=IDBKeyRange.lowerBound(i),s=[];return Ra(e).X({range:r},(a,o,u)=>{const[c,d,f]=a,p=ei(d);if(c===this.userId&&t.path.isEqual(p))return er(e).get(f).next(g=>{if(!g)throw G(61480,{tr:a,batchId:f});Q(g.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:g.userId,batchId:f}),s.push(ps(this.serializer,g))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let i=new ve(W);const r=[];return t.forEach(s=>{const a=Yh(this.userId,s.path),o=IDBKeyRange.lowerBound(a),u=Ra(e).X({range:o},(c,d,f)=>{const[p,g,R]=c,O=ei(g);p===this.userId&&s.path.isEqual(O)?i=i.add(R):f.done()});r.push(u)}),C.waitFor(r).next(()=>this.nr(e,i))}getAllMutationBatchesAffectingQuery(e,t){const i=t.path,r=i.length+1,s=Yh(this.userId,i),a=IDBKeyRange.lowerBound(s);let o=new ve(W);return Ra(e).X({range:a},(u,c,d)=>{const[f,p,g]=u,R=ei(p);f===this.userId&&i.isPrefixOf(R)?R.length===r&&(o=o.add(g)):d.done()}).next(()=>this.nr(e,o))}nr(e,t){const i=[],r=[];return t.forEach(s=>{r.push(er(e).get(s).next(a=>{if(a===null)throw G(35274,{batchId:s});Q(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:s}),i.push(ps(this.serializer,a))}))}),C.waitFor(r).next(()=>i)}removeMutationBatch(e,t){return NC(e.ce,this.userId,t).next(i=>(e.addOnCommittedListener(()=>{this.rr(t.batchId)}),C.forEach(i,r=>this.referenceDelegate.markPotentiallyOrphaned(e,r))))}rr(e){delete this.Zn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return C.resolve();const i=IDBKeyRange.lowerBound(function(a){return[a]}(this.userId)),r=[];return Ra(e).X({range:i},(s,a,o)=>{if(s[0]===this.userId){const u=ei(s[1]);r.push(u)}else o.done()}).next(()=>{Q(r.length===0,56720,{ir:r.map(s=>s.canonicalString())})})})}containsKey(e,t){return OC(e,this.userId,t)}sr(e){return VC(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Pr,lastStreamToken:""})}}function OC(n,e,t){const i=Yh(e,t.path),r=i[1],s=IDBKeyRange.lowerBound(i);let a=!1;return Ra(n).X({range:s,Z:!0},(o,u,c)=>{const[d,f,p]=o;d===e&&f===r&&(a=!0),c.done()}).next(()=>a)}function er(n){return ut(n,kn)}function Ra(n){return ut(n,vo)}function VC(n){return ut(n,ju)}/**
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
 */class Ks{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Ks(0)}static ur(){return new Ks(-1)}}/**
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
 */class e3{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.cr(e).next(t=>{const i=new Ks(t.highestTargetId);return t.highestTargetId=i.next(),this.lr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.cr(e).next(t=>$.fromTimestamp(new pe(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.cr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,i){return this.cr(e).next(r=>(r.highestListenSequenceNumber=t,i&&(r.lastRemoteSnapshotVersion=i.toTimestamp()),t>r.highestListenSequenceNumber&&(r.highestListenSequenceNumber=t),this.lr(e,r)))}addTargetData(e,t){return this.hr(e,t).next(()=>this.cr(e).next(i=>(i.targetCount+=1,this.Pr(t,i),this.lr(e,i))))}updateTargetData(e,t){return this.hr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ya(e).delete(t.targetId)).next(()=>this.cr(e)).next(i=>(Q(i.targetCount>0,8065),i.targetCount-=1,this.lr(e,i)))}removeTargets(e,t,i){let r=0;const s=[];return ya(e).X((a,o)=>{const u=ql(o);u.sequenceNumber<=t&&i.get(u.targetId)===null&&(r++,s.push(this.removeTargetData(e,u)))}).next(()=>C.waitFor(s)).next(()=>r)}forEachTarget(e,t){return ya(e).X((i,r)=>{const s=ql(r);t(s)})}cr(e){return aA(e).get($d).next(t=>(Q(t!==null,2888),t))}lr(e,t){return aA(e).put($d,t)}hr(e,t){return ya(e).put(RC(this.serializer,t))}Pr(e,t){let i=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,i=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,i=!0),i}getTargetCount(e){return this.cr(e).next(t=>t.targetCount)}getTargetData(e,t){const i=Fs(t),r=IDBKeyRange.bound([i,Number.NEGATIVE_INFINITY],[i,Number.POSITIVE_INFINITY]);let s=null;return ya(e).X({range:r,index:A1},(a,o,u)=>{const c=ql(o);Pc(t,c.target)&&(s=c,u.done())}).next(()=>s)}addMatchingKeys(e,t,i){const r=[],s=hr(e);return t.forEach(a=>{const o=Vt(a.path);r.push(s.put({targetId:i,path:o})),r.push(this.referenceDelegate.addReference(e,i,a))}),C.waitFor(r)}removeMatchingKeys(e,t,i){const r=hr(e);return C.forEach(t,s=>{const a=Vt(s.path);return C.waitFor([r.delete([i,a]),this.referenceDelegate.removeReference(e,i,s)])})}removeMatchingKeysForTargetId(e,t){const i=hr(e),r=IDBKeyRange.bound([t],[t+1],!1,!0);return i.delete(r)}getMatchingKeysForTargetId(e,t){const i=IDBKeyRange.bound([t],[t+1],!1,!0),r=hr(e);let s=ee();return r.X({range:i,Z:!0},(a,o,u)=>{const c=ei(a[1]),d=new q(c);s=s.add(d)}).next(()=>s)}containsKey(e,t){const i=Vt(t.path),r=IDBKeyRange.bound([i],[d1(i)],!1,!0);let s=0;return hr(e).X({index:ev,Z:!0,range:r},([a,o],u,c)=>{a!==0&&(s++,c.done())}).next(()=>s>0)}Et(e,t){return ya(e).get(t).next(i=>i?ql(i):null)}}function ya(n){return ut(n,Eo)}function aA(n){return ut(n,Os)}function hr(n){return ut(n,To)}/**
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
 */const oA="LruGarbageCollector",t3=1048576;function lA([n,e],[t,i]){const r=W(n,t);return r===0?W(e,i):r}class n3{constructor(e){this.Tr=e,this.buffer=new ve(lA),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const i=this.buffer.last();lA(t,i)<0&&(this.buffer=this.buffer.delete(i).add(t))}}get maxValue(){return this.buffer.last()[0]}}class kC{constructor(e,t,i){this.garbageCollector=e,this.asyncQueue=t,this.localStore=i,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){U(oA,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Jr(t)?U(oA,"Ignoring IndexedDB error during garbage collection: ",t):await Xr(t)}await this.Rr(3e5)})}}class i3{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(i=>Math.floor(t/100*i))}nthSequenceNumber(e,t){if(t===0)return C.resolve(Yt.ue);const i=new n3(t);return this.Vr.forEachTarget(e,r=>i.Er(r.sequenceNumber)).next(()=>this.Vr.gr(e,r=>i.Er(r))).next(()=>i.maxValue)}removeTargets(e,t,i){return this.Vr.removeTargets(e,t,i)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),C.resolve(sA)):this.getCacheSize(e).next(i=>i<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${i} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),sA):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let i,r,s,a,o,u,c;const d=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),r=this.params.maximumSequenceNumbersToCollect):r=f,a=Date.now(),this.nthSequenceNumber(e,r))).next(f=>(i=f,o=Date.now(),this.removeTargets(e,i,t))).next(f=>(s=f,u=Date.now(),this.removeOrphanedDocuments(e,i))).next(f=>(c=Date.now(),Ia()<=re.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-d}ms
	Determined least recently used ${r} in `+(o-a)+`ms
	Removed ${s} targets in `+(u-o)+`ms
	Removed ${f} documents in `+(c-u)+`ms
Total Duration: ${c-d}ms`),C.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:s,documentsRemoved:f})))}}function xC(n,e){return new i3(n,e)}/**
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
 */class r3{constructor(e,t){this.db=e,this.garbageCollector=xC(this,t)}mr(e){const t=this.yr(e);return this.db.getTargetCache().getTargetCount(e).next(i=>t.next(r=>i+r))}yr(e){let t=0;return this.gr(e,i=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}gr(e,t){return this.wr(e,(i,r)=>t(r))}addReference(e,t,i){return Rh(e,i)}removeReference(e,t,i){return Rh(e,i)}removeTargets(e,t,i){return this.db.getTargetCache().removeTargets(e,t,i)}markPotentiallyOrphaned(e,t){return Rh(e,t)}Sr(e,t){return function(r,s){let a=!1;return VC(r).ee(o=>OC(r,o,s).next(u=>(u&&(a=!0),C.resolve(!u)))).next(()=>a)}(e,t)}removeOrphanedDocuments(e,t){const i=this.db.getRemoteDocumentCache().newChangeBuffer(),r=[];let s=0;return this.wr(e,(a,o)=>{if(o<=t){const u=this.Sr(e,a).next(c=>{if(!c)return s++,i.getEntry(e,a).next(()=>(i.removeEntry(a,$.min()),hr(e).delete(function(f){return[0,Vt(f.path)]}(a))))});r.push(u)}}).next(()=>C.waitFor(r)).next(()=>i.apply(e)).next(()=>s)}removeTarget(e,t){const i=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,i)}updateLimboDocument(e,t){return Rh(e,t)}wr(e,t){const i=hr(e);let r,s=Yt.ue;return i.X({index:ev},([a,o],{path:u,sequenceNumber:c})=>{a===0?(s!==Yt.ue&&t(new q(ei(r)),s),s=c,r=u):s=Yt.ue}).next(()=>{s!==Yt.ue&&t(new q(ei(r)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Rh(n,e){return hr(n).put(function(i,r){return{targetId:0,path:Vt(i.path),sequenceNumber:r}}(e,n.currentSequenceNumber))}/**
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
 */class MC{constructor(){this.changes=new Hi(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,De.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const i=this.changes.get(t);return i!==void 0?C.resolve(i):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class s3{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,i){return os(e).put(i)}removeEntry(e,t,i){return os(e).delete(function(s,a){const o=s.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],Jd(a),o[o.length-1]]}(t,i))}updateMetadata(e,t){return this.getMetadata(e).next(i=>(i.byteSize+=t,this.br(e,i)))}getEntry(e,t){let i=De.newInvalidDocument(t);return os(e).X({index:Wh,range:IDBKeyRange.only(Pl(t))},(r,s)=>{i=this.Dr(t,s)}).next(()=>i)}vr(e,t){let i={size:0,document:De.newInvalidDocument(t)};return os(e).X({index:Wh,range:IDBKeyRange.only(Pl(t))},(r,s)=>{i={document:this.Dr(t,s),size:ef(s)}}).next(()=>i)}getEntries(e,t){let i=Xt();return this.Cr(e,t,(r,s)=>{const a=this.Dr(r,s);i=i.insert(r,a)}).next(()=>i)}Fr(e,t){let i=Xt(),r=new Se(q.comparator);return this.Cr(e,t,(s,a)=>{const o=this.Dr(s,a);i=i.insert(s,o),r=r.insert(s,ef(a))}).next(()=>({documents:i,Mr:r}))}Cr(e,t,i){if(t.isEmpty())return C.resolve();let r=new ve(hA);t.forEach(u=>r=r.add(u));const s=IDBKeyRange.bound(Pl(r.first()),Pl(r.last())),a=r.getIterator();let o=a.getNext();return os(e).X({index:Wh,range:s},(u,c,d)=>{const f=q.fromSegments([...c.prefixPath,c.collectionGroup,c.documentId]);for(;o&&hA(o,f)<0;)i(o,null),o=a.getNext();o&&o.isEqual(f)&&(i(o,c),o=a.hasNext()?a.getNext():null),o?d.G(Pl(o)):d.done()}).next(()=>{for(;o;)i(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,i,r,s){const a=t.path,o=[a.popLast().toArray(),a.lastSegment(),Jd(i.readTime),i.documentKey.path.isEmpty()?"":i.documentKey.path.lastSegment()],u=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return os(e).j(IDBKeyRange.bound(o,u,!0)).next(c=>{s==null||s.incrementDocumentReadCount(c.length);let d=Xt();for(const f of c){const p=this.Dr(q.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);p.isFoundDocument()&&(Oc(t,p)||r.has(p.key))&&(d=d.insert(p.key,p))}return d})}getAllFromCollectionGroup(e,t,i,r){let s=Xt();const a=cA(t,i),o=cA(t,gn.max());return os(e).X({index:I1,range:IDBKeyRange.bound(a,o,!0)},(u,c,d)=>{const f=this.Dr(q.fromSegments(c.prefixPath.concat(c.collectionGroup,c.documentId)),c);s=s.insert(f.key,f),s.size===r&&d.done()}).next(()=>s)}newChangeBuffer(e){return new a3(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return uA(e).get(Gg).next(t=>(Q(!!t,20021),t))}br(e,t){return uA(e).put(Gg,t)}Dr(e,t){if(t){const i=H6(this.serializer,t);if(!(i.isNoDocument()&&i.version.isEqual($.min())))return i}return De.newInvalidDocument(e)}}function LC(n){return new s3(n)}class a3 extends MC{constructor(e,t){super(),this.Or=e,this.trackRemovals=t,this.Nr=new Hi(i=>i.toString(),(i,r)=>i.isEqual(r))}applyChanges(e){const t=[];let i=0,r=new ve((s,a)=>W(s.canonicalString(),a.canonicalString()));return this.changes.forEach((s,a)=>{const o=this.Nr.get(s);if(t.push(this.Or.removeEntry(e,s,o.readTime)),a.isValidDocument()){const u=KI(this.Or.serializer,a);r=r.add(s.path.popLast());const c=ef(u);i+=c-o.size,t.push(this.Or.addEntry(e,s,u))}else if(i-=o.size,this.trackRemovals){const u=KI(this.Or.serializer,a.convertToNoDocument($.min()));t.push(this.Or.addEntry(e,s,u))}}),r.forEach(s=>{t.push(this.Or.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.Or.updateMetadata(e,i)),C.waitFor(t)}getFromCache(e,t){return this.Or.vr(e,t).next(i=>(this.Nr.set(t,{size:i.size,readTime:i.document.readTime}),i.document))}getAllFromCache(e,t){return this.Or.Fr(e,t).next(({documents:i,Mr:r})=>(r.forEach((s,a)=>{this.Nr.set(s,{size:a,readTime:i.get(s).readTime})}),i))}}function uA(n){return ut(n,Hu)}function os(n){return ut(n,Qd)}function Pl(n){const e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function cA(n,e){const t=e.documentKey.path.toArray();return[n,Jd(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function hA(n,e){const t=n.path.toArray(),i=e.path.toArray();let r=0;for(let s=0;s<t.length-2&&s<i.length-2;++s)if(r=W(t[s],i[s]),r)return r;return r=W(t.length,i.length),r||(r=W(t[t.length-2],i[i.length-2]),r||W(t[t.length-1],i[i.length-1]))}/**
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
 */class o3{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class UC{constructor(e,t,i,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=i,this.indexManager=r}getDocument(e,t){let i=null;return this.documentOverlayCache.getOverlay(e,t).next(r=>(i=r,this.remoteDocumentCache.getEntry(e,t))).next(r=>(i!==null&&_u(i.mutation,r,Wt.empty(),pe.now()),r))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(i=>this.getLocalViewOfDocuments(e,i,ee()).next(()=>i))}getLocalViewOfDocuments(e,t,i=ee()){const r=ti();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,i).next(s=>{let a=zl();return s.forEach((o,u)=>{a=a.insert(o,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){const i=ti();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,ee()))}populateOverlays(e,t,i){const r=[];return i.forEach(s=>{t.has(s)||r.push(s)}),this.documentOverlayCache.getOverlays(e,r).next(s=>{s.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,i,r){let s=Xt();const a=gu(),o=function(){return gu()}();return t.forEach((u,c)=>{const d=i.get(c.key);r.has(c.key)&&(d===void 0||d.mutation instanceof Gi)?s=s.insert(c.key,c):d!==void 0?(a.set(c.key,d.mutation.getFieldMask()),_u(d.mutation,c,d.mutation.getFieldMask(),pe.now())):a.set(c.key,Wt.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((c,d)=>a.set(c,d)),t.forEach((c,d)=>{var f;return o.set(c,new o3(d,(f=a.get(c))!==null&&f!==void 0?f:null))}),o))}recalculateAndSaveOverlays(e,t){const i=gu();let r=new Se((a,o)=>a-o),s=ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(const o of a)o.keys().forEach(u=>{const c=t.get(u);if(c===null)return;let d=i.get(u)||Wt.empty();d=o.applyToLocalView(c,d),i.set(u,d);const f=(r.get(o.batchId)||ee()).add(u);r=r.insert(o.batchId,f)})}).next(()=>{const a=[],o=r.getReverseIterator();for(;o.hasNext();){const u=o.getNext(),c=u.key,d=u.value,f=tC();d.forEach(p=>{if(!s.has(p)){const g=lC(t.get(p),i.get(p));g!==null&&f.set(p,g),s=s.add(p)}}),a.push(this.documentOverlayCache.saveOverlays(e,c,f))}return C.waitFor(a)}).next(()=>i)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(i=>this.recalculateAndSaveOverlays(e,i))}getDocumentsMatchingQuery(e,t,i,r){return function(a){return q.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):ov(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,i,r):this.getDocumentsMatchingCollectionQuery(e,t,i,r)}getNextDocuments(e,t,i,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,i,r).next(s=>{const a=r-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,i.largestBatchId,r-s.size):C.resolve(ti());let o=yo,u=s;return a.next(c=>C.forEach(c,(d,f)=>(o<f.largestBatchId&&(o=f.largestBatchId),s.get(d)?C.resolve():this.remoteDocumentCache.getEntry(e,d).next(p=>{u=u.insert(d,p)}))).next(()=>this.populateOverlays(e,c,s)).next(()=>this.computeViews(e,u,c,ee())).next(d=>({batchId:o,changes:eC(d)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new q(t)).next(i=>{let r=zl();return i.isFoundDocument()&&(r=r.insert(i.key,i)),r})}getDocumentsMatchingCollectionGroupQuery(e,t,i,r){const s=t.collectionGroup;let a=zl();return this.indexManager.getCollectionParents(e,s).next(o=>C.forEach(o,u=>{const c=function(f,p){return new ji(p,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,c,i,r).next(d=>{d.forEach((f,p)=>{a=a.insert(f,p)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,i,r){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,i.largestBatchId).next(a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,i,s,r))).next(a=>{s.forEach((u,c)=>{const d=c.getKey();a.get(d)===null&&(a=a.insert(d,De.newInvalidDocument(d)))});let o=zl();return a.forEach((u,c)=>{const d=s.get(u);d!==void 0&&_u(d.mutation,c,Wt.empty(),pe.now()),Oc(t,c)&&(o=o.insert(u,c))}),o})}}/**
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
 */class l3{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return C.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(r){return{id:r.id,version:r.version,createTime:Xe(r.createTime)}}(t)),C.resolve()}getNamedQuery(e,t){return C.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(r){return{name:r.name,query:gv(r.bundledQuery),readTime:Xe(r.readTime)}}(t)),C.resolve()}}/**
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
 */class u3{constructor(){this.overlays=new Se(q.comparator),this.kr=new Map}getOverlay(e,t){return C.resolve(this.overlays.get(t))}getOverlays(e,t){const i=ti();return C.forEach(t,r=>this.getOverlay(e,r).next(s=>{s!==null&&i.set(r,s)})).next(()=>i)}saveOverlays(e,t,i){return i.forEach((r,s)=>{this.wt(e,t,s)}),C.resolve()}removeOverlaysForBatchId(e,t,i){const r=this.kr.get(i);return r!==void 0&&(r.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(i)),C.resolve()}getOverlaysForCollection(e,t,i){const r=ti(),s=t.length+1,a=new q(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){const u=o.getNext().value,c=u.getKey();if(!t.isPrefixOf(c.path))break;c.path.length===s&&u.largestBatchId>i&&r.set(u.getKey(),u)}return C.resolve(r)}getOverlaysForCollectionGroup(e,t,i,r){let s=new Se((c,d)=>c-d);const a=this.overlays.getIterator();for(;a.hasNext();){const c=a.getNext().value;if(c.getKey().getCollectionGroup()===t&&c.largestBatchId>i){let d=s.get(c.largestBatchId);d===null&&(d=ti(),s=s.insert(c.largestBatchId,d)),d.set(c.getKey(),c)}}const o=ti(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((c,d)=>o.set(c,d)),!(o.size()>=r)););return C.resolve(o)}wt(e,t,i){const r=this.overlays.get(i.key);if(r!==null){const a=this.kr.get(r.largestBatchId).delete(i.key);this.kr.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(i.key,new fv(t,i));let s=this.kr.get(t);s===void 0&&(s=ee(),this.kr.set(t,s)),this.kr.set(t,s.add(i.key))}}/**
 * @license
 * Copyright 2024 Google LLC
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
 */class c3{constructor(){this.sessionToken=He.EMPTY_BYTE_STRING}getSessionToken(e){return C.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,C.resolve()}}/**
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
 */class vv{constructor(){this.qr=new ve(ct.Qr),this.$r=new ve(ct.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const i=new ct(e,t);this.qr=this.qr.add(i),this.$r=this.$r.add(i)}Kr(e,t){e.forEach(i=>this.addReference(i,t))}removeReference(e,t){this.Wr(new ct(e,t))}Gr(e,t){e.forEach(i=>this.removeReference(i,t))}zr(e){const t=new q(new ae([])),i=new ct(t,e),r=new ct(t,e+1),s=[];return this.$r.forEachInRange([i,r],a=>{this.Wr(a),s.push(a.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new q(new ae([])),i=new ct(t,e),r=new ct(t,e+1);let s=ee();return this.$r.forEachInRange([i,r],a=>{s=s.add(a.key)}),s}containsKey(e){const t=new ct(e,0),i=this.qr.firstAfterOrEqual(t);return i!==null&&e.isEqual(i.key)}}class ct{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return q.comparator(e.key,t.key)||W(e.Hr,t.Hr)}static Ur(e,t){return W(e.Hr,t.Hr)||q.comparator(e.key,t.key)}}/**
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
 */class h3{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ve(ct.Qr)}checkEmpty(e){return C.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,i,r){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new hv(s,t,i,r);this.mutationQueue.push(a);for(const o of r)this.Yr=this.Yr.add(new ct(o.key,s)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return C.resolve(a)}lookupMutationBatch(e,t){return C.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const i=t+1,r=this.Xr(i),s=r<0?0:r;return C.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return C.resolve(this.mutationQueue.length===0?Pr:this.er-1)}getAllMutationBatches(e){return C.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const i=new ct(t,0),r=new ct(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([i,r],a=>{const o=this.Zr(a.Hr);s.push(o)}),C.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let i=new ve(W);return t.forEach(r=>{const s=new ct(r,0),a=new ct(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],o=>{i=i.add(o.Hr)})}),C.resolve(this.ei(i))}getAllMutationBatchesAffectingQuery(e,t){const i=t.path,r=i.length+1;let s=i;q.isDocumentKey(s)||(s=s.child(""));const a=new ct(new q(s),0);let o=new ve(W);return this.Yr.forEachWhile(u=>{const c=u.key.path;return!!i.isPrefixOf(c)&&(c.length===r&&(o=o.add(u.Hr)),!0)},a),C.resolve(this.ei(o))}ei(e){const t=[];return e.forEach(i=>{const r=this.Zr(i);r!==null&&t.push(r)}),t}removeMutationBatch(e,t){Q(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let i=this.Yr;return C.forEach(t.mutations,r=>{const s=new ct(r.key,t.batchId);return i=i.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)}).next(()=>{this.Yr=i})}rr(e){}containsKey(e,t){const i=new ct(t,0),r=this.Yr.firstAfterOrEqual(i);return C.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,C.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class d3{constructor(e){this.ni=e,this.docs=function(){return new Se(q.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const i=t.key,r=this.docs.get(i),s=r?r.size:0,a=this.ni(t);return this.docs=this.docs.insert(i,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,i.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const i=this.docs.get(t);return C.resolve(i?i.document.mutableCopy():De.newInvalidDocument(t))}getEntries(e,t){let i=Xt();return t.forEach(r=>{const s=this.docs.get(r);i=i.insert(r,s?s.document.mutableCopy():De.newInvalidDocument(r))}),C.resolve(i)}getDocumentsMatchingQuery(e,t,i,r){let s=Xt();const a=t.path,o=new q(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(o);for(;u.hasNext();){const{key:c,value:{document:d}}=u.getNext();if(!a.isPrefixOf(c.path))break;c.path.length>a.length+1||Jy(_1(d),i)<=0||(r.has(d.key)||Oc(t,d))&&(s=s.insert(d.key,d.mutableCopy()))}return C.resolve(s)}getAllFromCollectionGroup(e,t,i,r){G(9500)}ri(e,t){return C.forEach(this.docs,i=>t(i))}newChangeBuffer(e){return new f3(this)}getSize(e){return C.resolve(this.size)}}class f3 extends MC{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach((i,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(i)}),C.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class m3{constructor(e){this.persistence=e,this.ii=new Hi(t=>Fs(t),Pc),this.lastRemoteSnapshotVersion=$.min(),this.highestTargetId=0,this.si=0,this.oi=new vv,this.targetCount=0,this._i=Ks.ar()}forEachTarget(e,t){return this.ii.forEach((i,r)=>t(r)),C.resolve()}getLastRemoteSnapshotVersion(e){return C.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return C.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),C.resolve(this.highestTargetId)}setTargetsMetadata(e,t,i){return i&&(this.lastRemoteSnapshotVersion=i),t>this.si&&(this.si=t),C.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Ks(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,C.resolve()}updateTargetData(e,t){return this.hr(t),C.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,C.resolve()}removeTargets(e,t,i){let r=0;const s=[];return this.ii.forEach((a,o)=>{o.sequenceNumber<=t&&i.get(o.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,o.targetId)),r++)}),C.waitFor(s).next(()=>r)}getTargetCount(e){return C.resolve(this.targetCount)}getTargetData(e,t){const i=this.ii.get(t)||null;return C.resolve(i)}addMatchingKeys(e,t,i){return this.oi.Kr(t,i),C.resolve()}removeMatchingKeys(e,t,i){this.oi.Gr(t,i);const r=this.persistence.referenceDelegate,s=[];return r&&t.forEach(a=>{s.push(r.markPotentiallyOrphaned(e,a))}),C.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),C.resolve()}getMatchingKeysForTargetId(e,t){const i=this.oi.Jr(t);return C.resolve(i)}containsKey(e,t){return C.resolve(this.oi.containsKey(t))}}/**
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
 */class Ev{constructor(e,t){this.ai={},this.overlays={},this.ui=new Yt(0),this.ci=!1,this.ci=!0,this.li=new c3,this.referenceDelegate=e(this),this.hi=new m3(this),this.indexManager=new J6,this.remoteDocumentCache=function(r){return new d3(r)}(i=>this.referenceDelegate.Pi(i)),this.serializer=new SC(t),this.Ti=new l3(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new u3,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let i=this.ai[e.toKey()];return i||(i=new h3(t,this.referenceDelegate),this.ai[e.toKey()]=i),i}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,i){U("MemoryPersistence","Starting transaction:",e);const r=new p3(this.ui.next());return this.referenceDelegate.Ii(),i(r).next(s=>this.referenceDelegate.di(r).next(()=>s)).toPromise().then(s=>(r.raiseOnCommittedEvent(),s))}Ei(e,t){return C.or(Object.values(this.ai).map(i=>()=>i.containsKey(e,t)))}}class p3 extends v1{constructor(e){super(),this.currentSequenceNumber=e}}class Zf{constructor(e){this.persistence=e,this.Ai=new vv,this.Ri=null}static Vi(e){return new Zf(e)}get mi(){if(this.Ri)return this.Ri;throw G(60996)}addReference(e,t,i){return this.Ai.addReference(i,t),this.mi.delete(i.toString()),C.resolve()}removeReference(e,t,i){return this.Ai.removeReference(i,t),this.mi.add(i.toString()),C.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),C.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(r=>this.mi.add(r.toString()));const i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(e,t.targetId).next(r=>{r.forEach(s=>this.mi.add(s.toString()))}).next(()=>i.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return C.forEach(this.mi,i=>{const r=q.fromPath(i);return this.fi(e,r).next(s=>{s||t.removeEntry(r,$.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(i=>{i?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return C.or([()=>C.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class tf{constructor(e,t){this.persistence=e,this.gi=new Hi(i=>Vt(i.path),(i,r)=>i.isEqual(r)),this.garbageCollector=xC(this,t)}static Vi(e,t){return new tf(e,t)}Ii(){}di(e){return C.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(i=>t.next(r=>i+r))}yr(e){let t=0;return this.gr(e,i=>{t++}).next(()=>t)}gr(e,t){return C.forEach(this.gi,(i,r)=>this.Sr(e,i,r).next(s=>s?C.resolve():t(r)))}removeTargets(e,t,i){return this.persistence.getTargetCache().removeTargets(e,t,i)}removeOrphanedDocuments(e,t){let i=0;const r=this.persistence.getRemoteDocumentCache(),s=r.newChangeBuffer();return r.ri(e,a=>this.Sr(e,a,t).next(o=>{o||(i++,s.removeEntry(a,$.min()))})).next(()=>s.apply(e)).next(()=>i)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),C.resolve()}removeTarget(e,t){const i=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,i)}addReference(e,t,i){return this.gi.set(i,e.currentSequenceNumber),C.resolve()}removeReference(e,t,i){return this.gi.set(i,e.currentSequenceNumber),C.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),C.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Jh(e.data.value)),t}Sr(e,t,i){return C.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.gi.get(t);return C.resolve(r!==void 0&&r>i)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class g3{constructor(e){this.serializer=e}q(e,t,i,r){const s=new qf("createOrUpgrade",t);i<1&&r>=1&&(function(u){u.createObjectStore(Dc)}(e),function(u){u.createObjectStore(ju,{keyPath:OU}),u.createObjectStore(kn,{keyPath:wI,autoIncrement:!0}).createIndex(Es,II,{unique:!0}),u.createObjectStore(vo)}(e),dA(e),function(u){u.createObjectStore(fs)}(e));let a=C.resolve();return i<3&&r>=3&&(i!==0&&(function(u){u.deleteObjectStore(To),u.deleteObjectStore(Eo),u.deleteObjectStore(Os)}(e),dA(e)),a=a.next(()=>function(u){const c=u.store(Os),d={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:$.min().toTimestamp(),targetCount:0};return c.put($d,d)}(s))),i<4&&r>=4&&(i!==0&&(a=a.next(()=>function(u,c){return c.store(kn).j().next(f=>{u.deleteObjectStore(kn),u.createObjectStore(kn,{keyPath:wI,autoIncrement:!0}).createIndex(Es,II,{unique:!0});const p=c.store(kn),g=f.map(R=>p.put(R));return C.waitFor(g)})}(e,s))),a=a.next(()=>{(function(u){u.createObjectStore(wo,{keyPath:FU})})(e)})),i<5&&r>=5&&(a=a.next(()=>this.pi(s))),i<6&&r>=6&&(a=a.next(()=>(function(u){u.createObjectStore(Hu)}(e),this.yi(s)))),i<7&&r>=7&&(a=a.next(()=>this.wi(s))),i<8&&r>=8&&(a=a.next(()=>this.Si(e,s))),i<9&&r>=9&&(a=a.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),i<10&&r>=10&&(a=a.next(()=>this.bi(s))),i<11&&r>=11&&(a=a.next(()=>{(function(u){u.createObjectStore(jf,{keyPath:qU})})(e),function(u){u.createObjectStore(Hf,{keyPath:jU})}(e)})),i<12&&r>=12&&(a=a.next(()=>{(function(u){const c=u.createObjectStore(Gf,{keyPath:WU});c.createIndex(Qg,XU,{unique:!1}),c.createIndex(R1,JU,{unique:!1})})(e)})),i<13&&r>=13&&(a=a.next(()=>function(u){const c=u.createObjectStore(Qd,{keyPath:kU});c.createIndex(Wh,xU),c.createIndex(I1,MU)}(e)).next(()=>this.Di(e,s)).next(()=>e.deleteObjectStore(fs))),i<14&&r>=14&&(a=a.next(()=>this.Ci(e,s))),i<15&&r>=15&&(a=a.next(()=>function(u){u.createObjectStore(tv,{keyPath:HU,autoIncrement:!0}).createIndex(Kg,GU,{unique:!1}),u.createObjectStore(fu,{keyPath:KU}).createIndex(b1,QU,{unique:!1}),u.createObjectStore(mu,{keyPath:$U}).createIndex(S1,YU,{unique:!1})}(e))),i<16&&r>=16&&(a=a.next(()=>{t.objectStore(fu).clear()}).next(()=>{t.objectStore(mu).clear()})),i<17&&r>=17&&(a=a.next(()=>{(function(u){u.createObjectStore(nv,{keyPath:ZU})})(e)})),i<18&&r>=18&&GS()&&(a=a.next(()=>{t.objectStore(fu).clear()}).next(()=>{t.objectStore(mu).clear()})),a}yi(e){let t=0;return e.store(fs).X((i,r)=>{t+=ef(r)}).next(()=>{const i={byteSize:t};return e.store(Hu).put(Gg,i)})}pi(e){const t=e.store(ju),i=e.store(kn);return t.j().next(r=>C.forEach(r,s=>{const a=IDBKeyRange.bound([s.userId,Pr],[s.userId,s.lastAcknowledgedBatchId]);return i.j(Es,a).next(o=>C.forEach(o,u=>{Q(u.userId===s.userId,18650,"Cannot process batch from unexpected user",{batchId:u.batchId});const c=ps(this.serializer,u);return NC(e,s.userId,c).next(()=>{})}))}))}wi(e){const t=e.store(To),i=e.store(fs);return e.store(Os).get($d).next(r=>{const s=[];return i.X((a,o)=>{const u=new ae(a),c=function(f){return[0,Vt(f)]}(u);s.push(t.get(c).next(d=>d?C.resolve():(f=>t.put({targetId:0,path:Vt(f),sequenceNumber:r.highestListenSequenceNumber}))(u)))}).next(()=>C.waitFor(s))})}Si(e,t){e.createObjectStore(Gu,{keyPath:zU});const i=t.store(Gu),r=new yv,s=a=>{if(r.add(a)){const o=a.lastSegment(),u=a.popLast();return i.put({collectionId:o,parent:Vt(u)})}};return t.store(fs).X({Z:!0},(a,o)=>{const u=new ae(a);return s(u.popLast())}).next(()=>t.store(vo).X({Z:!0},([a,o,u],c)=>{const d=ei(o);return s(d.popLast())}))}bi(e){const t=e.store(Eo);return t.X((i,r)=>{const s=ql(r),a=RC(this.serializer,s);return t.put(a)})}Di(e,t){const i=t.store(fs),r=[];return i.X((s,a)=>{const o=t.store(Qd),u=function(f){return f.document?new q(ae.fromString(f.document.name).popFirst(5)):f.noDocument?q.fromSegments(f.noDocument.path):f.unknownDocument?q.fromSegments(f.unknownDocument.path):G(36783)}(a).path.toArray(),c={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};r.push(o.put(c))}).next(()=>C.waitFor(r))}Ci(e,t){const i=t.store(kn),r=LC(this.serializer),s=new Ev(Zf.Vi,this.serializer.gt);return i.j().next(a=>{const o=new Map;return a.forEach(u=>{var c;let d=(c=o.get(u.userId))!==null&&c!==void 0?c:ee();ps(this.serializer,u).keys().forEach(f=>d=d.add(f)),o.set(u.userId,d)}),C.forEach(o,(u,c)=>{const d=new dt(c),f=Xf.yt(this.serializer,d),p=s.getIndexManager(d),g=Jf.yt(d,this.serializer,p,s.referenceDelegate);return new UC(r,g,f,p).recalculateAndSaveOverlaysForDocumentKeys(new $g(t,Yt.ue),u).next()})})}}function dA(n){n.createObjectStore(To,{keyPath:UU}).createIndex(ev,BU,{unique:!0}),n.createObjectStore(Eo,{keyPath:"targetId"}).createIndex(A1,LU,{unique:!0}),n.createObjectStore(Os)}const tr="IndexedDbPersistence",Dp=18e5,Pp=5e3,Np="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",BC="main";class Tv{constructor(e,t,i,r,s,a,o,u,c,d,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=i,this.Fi=s,this.window=a,this.document=o,this.Mi=c,this.xi=d,this.Oi=f,this.ui=null,this.ci=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Ni=null,this.inForeground=!1,this.Bi=null,this.Li=null,this.ki=Number.NEGATIVE_INFINITY,this.qi=p=>Promise.resolve(),!Tv.C())throw new M(V.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new r3(this,r),this.Qi=t+BC,this.serializer=new SC(u),this.$i=new si(this.Qi,this.Oi,new g3(this.serializer)),this.li=new K6,this.hi=new e3(this.referenceDelegate,this.serializer),this.remoteDocumentCache=LC(this.serializer),this.Ti=new G6,this.window&&this.window.localStorage?this.Ui=this.window.localStorage:(this.Ui=null,d===!1&&We(tr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Ki().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new M(V.FAILED_PRECONDITION,Np);return this.Wi(),this.Gi(),this.zi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.hi.getHighestSequenceNumber(e))}).then(e=>{this.ui=new Yt(e,this.Mi)}).then(()=>{this.ci=!0}).catch(e=>(this.$i&&this.$i.close(),Promise.reject(e)))}ji(e){return this.qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.$i.setDatabaseDeletedListener(e)}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Fi.enqueueAndForget(async()=>{this.started&&await this.Ki()}))}Ki(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ch(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Ji(e).next(t=>{t||(this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)))})}).next(()=>this.Hi(e)).next(t=>this.isPrimary&&!t?this.Yi(e).next(()=>!1):!!t&&this.Zi(e).next(()=>!0))).catch(e=>{if(Jr(e))return U(tr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return U(tr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Fi.enqueueRetryable(()=>this.qi(e)),this.isPrimary=e})}Ji(e){return Nl(e).get(fa).next(t=>C.resolve(this.Xi(t)))}es(e){return Ch(e).delete(this.clientId)}async ts(){if(this.isPrimary&&!this.ns(this.ki,Dp)){this.ki=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{const i=ut(t,wo);return i.j().next(r=>{const s=this.rs(r,Dp),a=r.filter(o=>s.indexOf(o)===-1);return C.forEach(a,o=>i.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ui)for(const t of e)this.Ui.removeItem(this.ss(t.clientId))}}zi(){this.Li=this.Fi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Ki().then(()=>this.ts()).then(()=>this.zi()))}Xi(e){return!!e&&e.ownerId===this.clientId}Hi(e){return this.xi?C.resolve(!0):Nl(e).get(fa).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Pp)&&!this._s(t.ownerId)){if(this.Xi(t)&&this.networkEnabled)return!0;if(!this.Xi(t)){if(!t.allowTabSynchronization)throw new M(V.FAILED_PRECONDITION,Np);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ch(e).j().next(i=>this.rs(i,Pp).find(r=>{if(this.clientId!==r.clientId){const s=!this.networkEnabled&&r.networkEnabled,a=!this.inForeground&&r.inForeground,o=this.networkEnabled===r.networkEnabled;if(s||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&U(tr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.ci=!1,this.us(),this.Li&&(this.Li.cancel(),this.Li=null),this.cs(),this.ls(),await this.$i.runTransaction("shutdown","readwrite",[Dc,wo],e=>{const t=new $g(e,Yt.ue);return this.Yi(t).next(()=>this.es(t))}),this.$i.close(),this.hs()}rs(e,t){return e.filter(i=>this.ns(i.updateTimeMs,t)&&!this._s(i.clientId))}Ps(){return this.runTransaction("getActiveClients","readonly",e=>Ch(e).j().next(t=>this.rs(t,Dp).map(i=>i.clientId)))}get started(){return this.ci}getGlobalsCache(){return this.li}getMutationQueue(e,t){return Jf.yt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Z6(e,this.serializer.gt.databaseId)}getDocumentOverlayCache(e){return Xf.yt(this.serializer,e)}getBundleCache(){return this.Ti}runTransaction(e,t,i){U(tr,"Starting transaction:",e);const r=t==="readonly"?"readonly":"readwrite",s=function(u){return u===18?n6:u===17?N1:u===16?t6:u===15?iv:u===14?P1:u===13?D1:u===12?e6:u===11?C1:void G(60245)}(this.Oi);let a;return this.$i.runTransaction(e,r,s,o=>(a=new $g(o,this.ui?this.ui.next():Yt.ue),t==="readwrite-primary"?this.Ji(a).next(u=>!!u||this.Hi(a)).next(u=>{if(!u)throw We(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Fi.enqueueRetryable(()=>this.qi(!1)),new M(V.FAILED_PRECONDITION,y1);return i(a)}).next(u=>this.Zi(a).next(()=>u)):this.Ts(a).next(()=>i(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}Ts(e){return Nl(e).get(fa).next(t=>{if(t!==null&&this.ns(t.leaseTimestampMs,Pp)&&!this._s(t.ownerId)&&!this.Xi(t)&&!(this.xi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new M(V.FAILED_PRECONDITION,Np)})}Zi(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Nl(e).put(fa,t)}static C(){return si.C()}Yi(e){const t=Nl(e);return t.get(fa).next(i=>this.Xi(i)?(U(tr,"Releasing primary lease."),t.delete(fa)):C.resolve())}ns(e,t){const i=Date.now();return!(e<i-t)&&(!(e>i)||(We(`Detected an update time that is in the future: ${e} > ${i}`),!1))}Wi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Bi=()=>{this.Fi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Ki()))},this.document.addEventListener("visibilitychange",this.Bi),this.inForeground=this.document.visibilityState==="visible")}cs(){this.Bi&&(this.document.removeEventListener("visibilitychange",this.Bi),this.Bi=null)}Gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Ni=()=>{this.us();const t=/(?:Version|Mobile)\/1[456]/;HS()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Fi.enterRestrictedMode(!0),this.Fi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Ni))}ls(){this.Ni&&(this.window.removeEventListener("pagehide",this.Ni),this.Ni=null)}_s(e){var t;try{const i=((t=this.Ui)===null||t===void 0?void 0:t.getItem(this.ss(e)))!==null;return U(tr,`Client '${e}' ${i?"is":"is not"} zombied in LocalStorage`),i}catch(i){return We(tr,"Failed to get zombied client id.",i),!1}}us(){if(this.Ui)try{this.Ui.setItem(this.ss(this.clientId),String(Date.now()))}catch(e){We("Failed to set zombie client id.",e)}}hs(){if(this.Ui)try{this.Ui.removeItem(this.ss(this.clientId))}catch{}}ss(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Nl(n){return ut(n,Dc)}function Ch(n){return ut(n,wo)}function wv(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}/**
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
 */class Iv{constructor(e,t,i,r){this.targetId=e,this.fromCache=t,this.Is=i,this.ds=r}static Es(e,t){let i=ee(),r=ee();for(const s of t.docChanges)switch(s.type){case 0:i=i.add(s.doc.key);break;case 1:r=r.add(s.doc.key)}return new Iv(e,t.fromCache,i,r)}}/**
 * @license
 * Copyright 2023 Google LLC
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
 */class _3{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class zC{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return HS()?8:E1(Be())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,i,r){const s={result:null};return this.ps(e,t).next(a=>{s.result=a}).next(()=>{if(!s.result)return this.ys(e,t,r,i).next(a=>{s.result=a})}).next(()=>{if(s.result)return;const a=new _3;return this.ws(e,t,a).next(o=>{if(s.result=o,this.Rs)return this.Ss(e,t,a,o.size)})}).next(()=>s.result)}Ss(e,t,i,r){return i.documentReadCount<this.Vs?(Ia()<=re.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",Aa(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),C.resolve()):(Ia()<=re.DEBUG&&U("QueryEngine","Query:",Aa(t),"scans",i.documentReadCount,"local documents and returns",r,"documents as results."),i.documentReadCount>this.fs*r?(Ia()<=re.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",Aa(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,qt(t))):C.resolve())}ps(e,t){if(MI(t))return C.resolve(null);let i=qt(t);return this.indexManager.getIndexType(e,i).next(r=>r===0?null:(t.limit!==null&&r===1&&(t=Xd(t,null,"F"),i=qt(t)),this.indexManager.getDocumentsMatchingTarget(e,i).next(s=>{const a=ee(...s);return this.gs.getDocuments(e,a).next(o=>this.indexManager.getMinOffset(e,i).next(u=>{const c=this.bs(t,o);return this.Ds(t,c,a,u.readTime)?this.ps(e,Xd(t,null,"F")):this.vs(e,c,t,u)}))})))}ys(e,t,i,r){return MI(t)||r.isEqual($.min())?C.resolve(null):this.gs.getDocuments(e,i).next(s=>{const a=this.bs(t,s);return this.Ds(t,a,i,r)?C.resolve(null):(Ia()<=re.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Aa(t)),this.vs(e,a,t,g1(r,yo)).next(o=>o))})}bs(e,t){let i=new ve(J1(e));return t.forEach((r,s)=>{Oc(e,s)&&(i=i.add(s))}),i}Ds(e,t,i,r){if(e.limit===null)return!1;if(i.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(r)>0)}ws(e,t,i){return Ia()<=re.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",Aa(t)),this.gs.getDocumentsMatchingQuery(e,t,gn.min(),i)}vs(e,t,i,r){return this.gs.getDocumentsMatchingQuery(e,i,r).next(s=>(t.forEach(a=>{s=s.insert(a.key,a)}),s))}}/**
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
 */const Av="LocalStore",y3=3e8;class v3{constructor(e,t,i,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new Se(W),this.Ms=new Hi(s=>Fs(s),Pc),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(i)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new UC(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}}function FC(n,e,t,i){return new v3(n,e,t,i)}async function qC(n,e){const t=H(n);return await t.persistence.runTransaction("Handle user change","readonly",i=>{let r;return t.mutationQueue.getAllMutationBatches(i).next(s=>(r=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(i))).next(s=>{const a=[],o=[];let u=ee();for(const c of r){a.push(c.batchId);for(const d of c.mutations)u=u.add(d.key)}for(const c of s){o.push(c.batchId);for(const d of c.mutations)u=u.add(d.key)}return t.localDocuments.getDocuments(i,u).next(c=>({Bs:c,removedBatchIds:a,addedBatchIds:o}))})})}function E3(n,e){const t=H(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",i=>{const r=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(o,u,c,d){const f=c.batch,p=f.keys();let g=C.resolve();return p.forEach(R=>{g=g.next(()=>d.getEntry(u,R)).next(O=>{const k=c.docVersions.get(R);Q(k!==null,48541),O.version.compareTo(k)<0&&(f.applyToRemoteDocument(O,c),O.isValidDocument()&&(O.setReadTime(c.commitVersion),d.addEntry(O)))})}),g.next(()=>o.mutationQueue.removeMutationBatch(u,f))}(t,i,e,s).next(()=>s.apply(i)).next(()=>t.mutationQueue.performConsistencyCheck(i)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(i,r,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,function(o){let u=ee();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(u=u.add(o.batch.mutations[c].key));return u}(e))).next(()=>t.localDocuments.getDocuments(i,r))})}function jC(n){const e=H(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function T3(n,e){const t=H(n),i=e.snapshotVersion;let r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;const o=[];e.targetChanges.forEach((d,f)=>{const p=r.get(f);if(!p)return;o.push(t.hi.removeMatchingKeys(s,d.removedDocuments,f).next(()=>t.hi.addMatchingKeys(s,d.addedDocuments,f)));let g=p.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(f)!==null?g=g.withResumeToken(He.EMPTY_BYTE_STRING,$.min()).withLastLimboFreeSnapshotVersion($.min()):d.resumeToken.approximateByteSize()>0&&(g=g.withResumeToken(d.resumeToken,i)),r=r.insert(f,g),function(O,k,w){return O.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=y3?!0:w.addedDocuments.size+w.modifiedDocuments.size+w.removedDocuments.size>0}(p,g,d)&&o.push(t.hi.updateTargetData(s,g))});let u=Xt(),c=ee();if(e.documentUpdates.forEach(d=>{e.resolvedLimboDocuments.has(d)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(s,d))}),o.push(HC(s,a,e.documentUpdates).next(d=>{u=d.Ls,c=d.ks})),!i.isEqual($.min())){const d=t.hi.getLastRemoteSnapshotVersion(s).next(f=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,i));o.push(d)}return C.waitFor(o).next(()=>a.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,c)).next(()=>u)}).then(s=>(t.Fs=r,s))}function HC(n,e,t){let i=ee(),r=ee();return t.forEach(s=>i=i.add(s)),e.getEntries(n,i).next(s=>{let a=Xt();return t.forEach((o,u)=>{const c=s.get(o);u.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(o)),u.isNoDocument()&&u.version.isEqual($.min())?(e.removeEntry(o,u.readTime),a=a.insert(o,u)):!c.isValidDocument()||u.version.compareTo(c.version)>0||u.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(u),a=a.insert(o,u)):U(Av,"Ignoring outdated watch update for ",o,". Current version:",c.version," Watch version:",u.version)}),{Ls:a,ks:r}})}function w3(n,e){const t=H(n);return t.persistence.runTransaction("Get next mutation batch","readonly",i=>(e===void 0&&(e=Pr),t.mutationQueue.getNextMutationBatchAfterBatchId(i,e)))}function Do(n,e){const t=H(n);return t.persistence.runTransaction("Allocate target","readwrite",i=>{let r;return t.hi.getTargetData(i,e).next(s=>s?(r=s,C.resolve(r)):t.hi.allocateTargetId(i).next(a=>(r=new Ri(e,a,"TargetPurposeListen",i.currentSequenceNumber),t.hi.addTargetData(i,r).next(()=>r))))}).then(i=>{const r=t.Fs.get(i.targetId);return(r===null||i.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(i.targetId,i),t.Ms.set(e,i.targetId)),i})}async function Po(n,e,t){const i=H(n),r=i.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await i.persistence.runTransaction("Release target",s,a=>i.persistence.referenceDelegate.removeTarget(a,r))}catch(a){if(!Jr(a))throw a;U(Av,`Failed to update sequence numbers for target ${e}: ${a}`)}i.Fs=i.Fs.remove(e),i.Ms.delete(r.target)}function nf(n,e,t){const i=H(n);let r=$.min(),s=ee();return i.persistence.runTransaction("Execute query","readwrite",a=>function(u,c,d){const f=H(u),p=f.Ms.get(d);return p!==void 0?C.resolve(f.Fs.get(p)):f.hi.getTargetData(c,d)}(i,a,qt(e)).next(o=>{if(o)return r=o.lastLimboFreeSnapshotVersion,i.hi.getMatchingKeysForTargetId(a,o.targetId).next(u=>{s=u})}).next(()=>i.Cs.getDocumentsMatchingQuery(a,e,t?r:$.min(),t?s:ee())).next(o=>(QC(i,X1(e),o),{documents:o,qs:s})))}function GC(n,e){const t=H(n),i=H(t.hi),r=t.Fs.get(e);return r?Promise.resolve(r.target):t.persistence.runTransaction("Get target data","readonly",s=>i.Et(s,e).next(a=>a?a.target:null))}function KC(n,e){const t=H(n),i=t.xs.get(e)||$.min();return t.persistence.runTransaction("Get new document changes","readonly",r=>t.Os.getAllFromCollectionGroup(r,e,g1(i,yo),Number.MAX_SAFE_INTEGER)).then(r=>(QC(t,e,r),r))}function QC(n,e,t){let i=n.xs.get(e)||$.min();t.forEach((r,s)=>{s.readTime.compareTo(i)>0&&(i=s.readTime)}),n.xs.set(e,i)}async function I3(n,e,t,i){const r=H(n);let s=ee(),a=Xt();for(const c of t){const d=e.Qs(c.metadata.name);c.document&&(s=s.add(d));const f=e.$s(c);f.setReadTime(e.Us(c.metadata.readTime)),a=a.insert(d,f)}const o=r.Os.newChangeBuffer({trackRemovals:!0}),u=await Do(r,function(d){return qt(Yo(ae.fromString(`__bundle__/docs/${d}`)))}(i));return r.persistence.runTransaction("Apply bundle documents","readwrite",c=>HC(c,o,a).next(d=>(o.apply(c),d)).next(d=>r.hi.removeMatchingKeysForTargetId(c,u.targetId).next(()=>r.hi.addMatchingKeys(c,s,u.targetId)).next(()=>r.localDocuments.getLocalViewOfDocuments(c,d.Ls,d.ks)).next(()=>d.Ls)))}async function A3(n,e,t=ee()){const i=await Do(n,qt(gv(e.bundledQuery))),r=H(n);return r.persistence.runTransaction("Save named query","readwrite",s=>{const a=Xe(e.readTime);if(i.snapshotVersion.compareTo(a)>=0)return r.Ti.saveNamedQuery(s,e);const o=i.withResumeToken(He.EMPTY_BYTE_STRING,a);return r.Fs=r.Fs.insert(o.targetId,o),r.hi.updateTargetData(s,o).next(()=>r.hi.removeMatchingKeysForTargetId(s,i.targetId)).next(()=>r.hi.addMatchingKeys(s,t,i.targetId)).next(()=>r.Ti.saveNamedQuery(s,e))})}/**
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
 */const $C="firestore_clients";function fA(n,e){return`${$C}_${n}_${e}`}const YC="firestore_mutations";function mA(n,e,t){let i=`${YC}_${n}_${t}`;return e.isAuthenticated()&&(i+=`_${e.uid}`),i}const WC="firestore_targets";function Op(n,e){return`${WC}_${n}_${e}`}/**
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
 */const Kn="SharedClientState";class rf{constructor(e,t,i,r){this.user=e,this.batchId=t,this.state=i,this.error=r}static Ks(e,t,i){const r=JSON.parse(i);let s,a=typeof r=="object"&&["pending","acknowledged","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return a&&r.error&&(a=typeof r.error.message=="string"&&typeof r.error.code=="string",a&&(s=new M(r.error.code,r.error.message))),a?new rf(e,t,r.state,s):(We(Kn,`Failed to parse mutation state for ID '${t}': ${i}`),null)}Ws(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class yu{constructor(e,t,i){this.targetId=e,this.state=t,this.error=i}static Ks(e,t){const i=JSON.parse(t);let r,s=typeof i=="object"&&["not-current","current","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return s&&i.error&&(s=typeof i.error.message=="string"&&typeof i.error.code=="string",s&&(r=new M(i.error.code,i.error.message))),s?new yu(e,i.state,r):(We(Kn,`Failed to parse target state for ID '${e}': ${t}`),null)}Ws(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class sf{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ks(e,t){const i=JSON.parse(t);let r=typeof i=="object"&&i.activeTargetIds instanceof Array,s=lv();for(let a=0;r&&a<i.activeTargetIds.length;++a)r=T1(i.activeTargetIds[a]),s=s.add(i.activeTargetIds[a]);return r?new sf(e,s):(We(Kn,`Failed to parse client data for instance '${e}': ${t}`),null)}}class bv{constructor(e,t){this.clientId=e,this.onlineState=t}static Ks(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new bv(t.clientId,t.onlineState):(We(Kn,`Failed to parse online state: ${e}`),null)}}class u_{constructor(){this.activeTargetIds=lv()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Vp{constructor(e,t,i,r,s){this.window=e,this.Fi=t,this.persistenceKey=i,this.js=r,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Js=this.Hs.bind(this),this.Ys=new Se(W),this.started=!1,this.Zs=[];const a=i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Xs=fA(this.persistenceKey,this.js),this.eo=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ys=this.Ys.insert(this.js,new u_),this.no=new RegExp(`^${$C}_${a}_([^_]*)$`),this.ro=new RegExp(`^${YC}_${a}_(\\d+)(?:_(.*))?$`),this.io=new RegExp(`^${WC}_${a}_(\\d+)$`),this.so=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.oo=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.Js)}static C(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ps();for(const i of e){if(i===this.js)continue;const r=this.getItem(fA(this.persistenceKey,i));if(r){const s=sf.Ks(i,r);s&&(this.Ys=this.Ys.insert(s.clientId,s))}}this._o();const t=this.storage.getItem(this.so);if(t){const i=this.ao(t);i&&this.uo(i)}for(const i of this.Zs)this.Hs(i);this.Zs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.eo,JSON.stringify(e))}getAllActiveQueryTargets(){return this.co(this.Ys)}isActiveQueryTarget(e){let t=!1;return this.Ys.forEach((i,r)=>{r.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.lo(e,"pending")}updateMutationState(e,t,i){this.lo(e,t,i),this.ho(e)}addLocalQueryTarget(e,t=!0){let i="not-current";if(this.isActiveQueryTarget(e)){const r=this.storage.getItem(Op(this.persistenceKey,e));if(r){const s=yu.Ks(e,r);s&&(i=s.state)}}return t&&this.Po.Gs(e),this._o(),i}removeLocalQueryTarget(e){this.Po.zs(e),this._o()}isLocalQueryTarget(e){return this.Po.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Op(this.persistenceKey,e))}updateQueryState(e,t,i){this.To(e,t,i)}handleUserChange(e,t,i){t.forEach(r=>{this.ho(r)}),this.currentUser=e,i.forEach(r=>{this.addPendingMutation(r)})}setOnlineState(e){this.Io(e)}notifyBundleLoaded(e){this.Eo(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Js),this.removeItem(this.Xs),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return U(Kn,"READ",e,t),t}setItem(e,t){U(Kn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){U(Kn,"REMOVE",e),this.storage.removeItem(e)}Hs(e){const t=e;if(t.storageArea===this.storage){if(U(Kn,"EVENT",t.key,t.newValue),t.key===this.Xs)return void We("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Fi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.no.test(t.key)){if(t.newValue==null){const i=this.Ao(t.key);return this.Ro(i,null)}{const i=this.Vo(t.key,t.newValue);if(i)return this.Ro(i.clientId,i)}}else if(this.ro.test(t.key)){if(t.newValue!==null){const i=this.mo(t.key,t.newValue);if(i)return this.fo(i)}}else if(this.io.test(t.key)){if(t.newValue!==null){const i=this.po(t.key,t.newValue);if(i)return this.yo(i)}}else if(t.key===this.so){if(t.newValue!==null){const i=this.ao(t.newValue);if(i)return this.uo(i)}}else if(t.key===this.eo){const i=function(s){let a=Yt.ue;if(s!=null)try{const o=JSON.parse(s);Q(typeof o=="number",30636,{wo:s}),a=o}catch(o){We(Kn,"Failed to read sequence number from WebStorage",o)}return a}(t.newValue);i!==Yt.ue&&this.sequenceNumberHandler(i)}else if(t.key===this.oo){const i=this.So(t.newValue);await Promise.all(i.map(r=>this.syncEngine.bo(r)))}}}else this.Zs.push(t)})}}get Po(){return this.Ys.get(this.js)}_o(){this.setItem(this.Xs,this.Po.Ws())}lo(e,t,i){const r=new rf(this.currentUser,e,t,i),s=mA(this.persistenceKey,this.currentUser,e);this.setItem(s,r.Ws())}ho(e){const t=mA(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Io(e){const t={clientId:this.js,onlineState:e};this.storage.setItem(this.so,JSON.stringify(t))}To(e,t,i){const r=Op(this.persistenceKey,e),s=new yu(e,t,i);this.setItem(r,s.Ws())}Eo(e){const t=JSON.stringify(Array.from(e));this.setItem(this.oo,t)}Ao(e){const t=this.no.exec(e);return t?t[1]:null}Vo(e,t){const i=this.Ao(e);return sf.Ks(i,t)}mo(e,t){const i=this.ro.exec(e),r=Number(i[1]),s=i[2]!==void 0?i[2]:null;return rf.Ks(new dt(s),r,t)}po(e,t){const i=this.io.exec(e),r=Number(i[1]);return yu.Ks(r,t)}ao(e){return bv.Ks(e)}So(e){return JSON.parse(e)}async fo(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Do(e.batchId,e.state,e.error);U(Kn,`Ignoring mutation for non-active user ${e.user.uid}`)}yo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Ro(e,t){const i=t?this.Ys.insert(e,t):this.Ys.remove(e),r=this.co(this.Ys),s=this.co(i),a=[],o=[];return s.forEach(u=>{r.has(u)||a.push(u)}),r.forEach(u=>{s.has(u)||o.push(u)}),this.syncEngine.Co(a,o).then(()=>{this.Ys=i})}uo(e){this.Ys.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}co(e){let t=lv();return e.forEach((i,r)=>{t=t.unionWith(r.activeTargetIds)}),t}}class XC{constructor(){this.Fo=new u_,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,i){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,i){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new u_,Promise.resolve()}handleUserChange(e,t,i){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class b3{xo(e){}shutdown(){}}/**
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
 */const pA="ConnectivityMonitor";class gA{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){U(pA,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){U(pA,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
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
 */let Dh=null;function c_(){return Dh===null?Dh=function(){return 268435456+Math.round(2147483648*Math.random())}():Dh++,"0x"+Dh.toString(16)}/**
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
 */const kp="RestConnection",S3={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class R3{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${i}/databases/${r}`,this.Ko=this.databaseId.database===Yg?`project_id=${i}`:`project_id=${i}&database_id=${r}`}Wo(e,t,i,r,s){const a=c_(),o=this.Go(e,t.toUriEncodedString());U(kp,`Sending RPC '${e}' ${a}:`,o,i);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,s);const{host:c}=new URL(o),d=jo(c);return this.jo(e,o,u,i,d).then(f=>(U(kp,`Received RPC '${e}' ${a}: `,f),f),f=>{throw pn(kp,`RPC '${e}' ${a} failed with error: `,f,"url: ",o,"request:",i),f})}Jo(e,t,i,r,s,a){return this.Wo(e,t,i,r,s)}zo(e,t,i){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+$o}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,s)=>e[s]=r),i&&i.headers.forEach((r,s)=>e[s]=r)}Go(e,t){const i=S3[e];return`${this.$o}/v1/${t}:${i}`}terminate(){}}/**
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
 */class C3{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Ct="WebChannelConnection";class D3 extends R3{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,i,r,s){const a=c_();return new Promise((o,u)=>{const c=new s1;c.setWithCredentials(!0),c.listenOnce(a1.COMPLETE,()=>{try{switch(c.getLastErrorCode()){case Qh.NO_ERROR:const f=c.getResponseJson();U(Ct,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(f)),o(f);break;case Qh.TIMEOUT:U(Ct,`RPC '${e}' ${a} timed out`),u(new M(V.DEADLINE_EXCEEDED,"Request time out"));break;case Qh.HTTP_ERROR:const p=c.getStatus();if(U(Ct,`RPC '${e}' ${a} failed with status:`,p,"response text:",c.getResponseText()),p>0){let g=c.getResponseJson();Array.isArray(g)&&(g=g[0]);const R=g==null?void 0:g.error;if(R&&R.status&&R.message){const O=function(w){const v=w.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(v)>=0?v:V.UNKNOWN}(R.status);u(new M(O,R.message))}else u(new M(V.UNKNOWN,"Server responded with status "+c.getStatus()))}else u(new M(V.UNAVAILABLE,"Connection failed."));break;default:G(9055,{c_:e,streamId:a,l_:c.getLastErrorCode(),h_:c.getLastError()})}}finally{U(Ct,`RPC '${e}' ${a} completed.`)}});const d=JSON.stringify(r);U(Ct,`RPC '${e}' ${a} sending request:`,r),c.send(t,"POST",d,i,15)})}P_(e,t,i){const r=c_(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=u1(),o=l1(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,i),u.encodeInitMessageHeaders=!0;const d=s.join("");U(Ct,`Creating RPC '${e}' stream ${r}: ${d}`,u);const f=a.createWebChannel(d,u);this.T_(f);let p=!1,g=!1;const R=new C3({Ho:k=>{g?U(Ct,`Not sending because RPC '${e}' stream ${r} is closed:`,k):(p||(U(Ct,`Opening RPC '${e}' stream ${r} transport.`),f.open(),p=!0),U(Ct,`RPC '${e}' stream ${r} sending:`,k),f.send(k))},Yo:()=>f.close()}),O=(k,w,v)=>{k.listen(w,I=>{try{v(I)}catch(N){setTimeout(()=>{throw N},0)}})};return O(f,Bl.EventType.OPEN,()=>{g||(U(Ct,`RPC '${e}' stream ${r} transport opened.`),R.s_())}),O(f,Bl.EventType.CLOSE,()=>{g||(g=!0,U(Ct,`RPC '${e}' stream ${r} transport closed`),R.__(),this.I_(f))}),O(f,Bl.EventType.ERROR,k=>{g||(g=!0,pn(Ct,`RPC '${e}' stream ${r} transport errored. Name:`,k.name,"Message:",k.message),R.__(new M(V.UNAVAILABLE,"The operation could not be completed")))}),O(f,Bl.EventType.MESSAGE,k=>{var w;if(!g){const v=k.data[0];Q(!!v,16349);const I=v,N=(I==null?void 0:I.error)||((w=I[0])===null||w===void 0?void 0:w.error);if(N){U(Ct,`RPC '${e}' stream ${r} received error:`,N);const B=N.status;let F=function(T){const A=et[T];if(A!==void 0)return hC(A)}(B),E=N.message;F===void 0&&(F=V.INTERNAL,E="Unknown error status: "+B+" with message "+N.message),g=!0,R.__(new M(F,E)),f.close()}else U(Ct,`RPC '${e}' stream ${r} received:`,v),R.a_(v)}}),O(o,o1.STAT_EVENT,k=>{k.stat===qg.PROXY?U(Ct,`RPC '${e}' stream ${r} detected buffering proxy`):k.stat===qg.NOPROXY&&U(Ct,`RPC '${e}' stream ${r} detected no buffering proxy`)}),setTimeout(()=>{R.o_()},0),R}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}}/**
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
 */function JC(){return typeof window<"u"?window:null}function id(){return typeof document<"u"?document:null}/**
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
 */function Mc(n){return new k6(n,!0)}/**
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
 */class Sv{constructor(e,t,i=1e3,r=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=i,this.E_=r,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),i=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-i);r>0&&U("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${i} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const _A="PersistentStream";class ZC{constructor(e,t,i,r,s,a,o,u){this.Fi=e,this.w_=i,this.S_=r,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Sv(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(We(t.toString()),We("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([i,r])=>{this.b_===t&&this.W_(i,r)},i=>{e(()=>{const r=new M(V.UNKNOWN,"Fetching auth token failed: "+i.message);return this.G_(r)})})}W_(e,t){const i=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{i(()=>this.listener.Zo())}),this.stream.e_(()=>{i(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(r=>{i(()=>this.G_(r))}),this.stream.onMessage(r=>{i(()=>++this.C_==1?this.j_(r):this.onNext(r))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return U(_A,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(U(_A,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class P3 extends ZC{constructor(e,t,i,r,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,i,r,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=L6(this.serializer,e),i=function(s){if(!("targetChange"in s))return $.min();const a=s.targetChange;return a.targetIds&&a.targetIds.length?$.min():a.readTime?Xe(a.readTime):$.min()}(e);return this.listener.J_(t,i)}H_(e){const t={};t.database=r_(this.serializer),t.addTarget=function(s,a){let o;const u=a.target;if(o=Yd(u)?{documents:EC(s,u)}:{query:TC(s,u).Vt},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=mC(s,a.resumeToken);const c=n_(s,a.expectedCount);c!==null&&(o.expectedCount=c)}else if(a.snapshotVersion.compareTo($.min())>0){o.readTime=Co(s,a.snapshotVersion.toTimestamp());const c=n_(s,a.expectedCount);c!==null&&(o.expectedCount=c)}return o}(this.serializer,e);const i=B6(this.serializer,e);i&&(t.labels=i),this.k_(t)}Y_(e){const t={};t.database=r_(this.serializer),t.removeTarget=e,this.k_(t)}}class N3 extends ZC{constructor(e,t,i,r,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,i,r,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return Q(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Q(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){Q(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=U6(e.writeResults,e.commitTime),i=Xe(e.commitTime);return this.listener.ta(i,t)}na(){const e={};e.database=r_(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map(i=>Xu(this.serializer,i))};this.k_(t)}}/**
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
 */class O3{}class V3 extends O3{constructor(e,t,i,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new M(V.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,i,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,a])=>this.connection.Wo(e,i_(t,i),r,s,a)).catch(s=>{throw s.name==="FirebaseError"?(s.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new M(V.UNKNOWN,s.toString())})}Jo(e,t,i,r,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.Jo(e,i_(t,i),r,a,o,s)).catch(a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new M(V.UNKNOWN,a.toString())})}terminate(){this.ra=!0,this.connection.terminate()}}class k3{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(We(t),this._a=!1):U("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const Qs="RemoteStore";class x3{constructor(e,t,i,r,s){this.localStore=e,this.datastore=t,this.asyncQueue=i,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(a=>{i.enqueueAndForget(async()=>{es(this)&&(U(Qs,"Restarting streams for network reachability change."),await async function(u){const c=H(u);c.Ia.add(4),await Jo(c),c.Aa.set("Unknown"),c.Ia.delete(4),await Lc(c)}(this))})}),this.Aa=new k3(i,r)}}async function Lc(n){if(es(n))for(const e of n.da)await e(!0)}async function Jo(n){for(const e of n.da)await e(!1)}function em(n,e){const t=H(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Dv(t)?Cv(t):el(t).x_()&&Rv(t,e))}function No(n,e){const t=H(n),i=el(t);t.Ta.delete(e),i.x_()&&eD(t,e),t.Ta.size===0&&(i.x_()?i.B_():es(t)&&t.Aa.set("Unknown"))}function Rv(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo($.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}el(n).H_(e)}function eD(n,e){n.Ra.$e(e),el(n).Y_(e)}function Cv(n){n.Ra=new P6({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),el(n).start(),n.Aa.aa()}function Dv(n){return es(n)&&!el(n).M_()&&n.Ta.size>0}function es(n){return H(n).Ia.size===0}function tD(n){n.Ra=void 0}async function M3(n){n.Aa.set("Online")}async function L3(n){n.Ta.forEach((e,t)=>{Rv(n,e)})}async function U3(n,e){tD(n),Dv(n)?(n.Aa.la(e),Cv(n)):n.Aa.set("Unknown")}async function B3(n,e,t){if(n.Aa.set("Online"),e instanceof fC&&e.state===2&&e.cause)try{await async function(r,s){const a=s.cause;for(const o of s.targetIds)r.Ta.has(o)&&(await r.remoteSyncer.rejectListen(o,a),r.Ta.delete(o),r.Ra.removeTarget(o))}(n,e)}catch(i){U(Qs,"Failed to remove targets %s: %s ",e.targetIds.join(","),i),await af(n,i)}else if(e instanceof td?n.Ra.Ye(e):e instanceof dC?n.Ra.it(e):n.Ra.et(e),!t.isEqual($.min()))try{const i=await jC(n.localStore);t.compareTo(i)>=0&&await function(s,a){const o=s.Ra.Pt(a);return o.targetChanges.forEach((u,c)=>{if(u.resumeToken.approximateByteSize()>0){const d=s.Ta.get(c);d&&s.Ta.set(c,d.withResumeToken(u.resumeToken,a))}}),o.targetMismatches.forEach((u,c)=>{const d=s.Ta.get(u);if(!d)return;s.Ta.set(u,d.withResumeToken(He.EMPTY_BYTE_STRING,d.snapshotVersion)),eD(s,u);const f=new Ri(d.target,u,c,d.sequenceNumber);Rv(s,f)}),s.remoteSyncer.applyRemoteEvent(o)}(n,t)}catch(i){U(Qs,"Failed to raise snapshot:",i),await af(n,i)}}async function af(n,e,t){if(!Jr(e))throw e;n.Ia.add(1),await Jo(n),n.Aa.set("Offline"),t||(t=()=>jC(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{U(Qs,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Lc(n)})}function nD(n,e){return e().catch(t=>af(n,t,e))}async function Zo(n){const e=H(n),t=Hr(e);let i=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Pr;for(;z3(e);)try{const r=await w3(e.localStore,i);if(r===null){e.Pa.length===0&&t.B_();break}i=r.batchId,F3(e,r)}catch(r){await af(e,r)}iD(e)&&rD(e)}function z3(n){return es(n)&&n.Pa.length<10}function F3(n,e){n.Pa.push(e);const t=Hr(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function iD(n){return es(n)&&!Hr(n).M_()&&n.Pa.length>0}function rD(n){Hr(n).start()}async function q3(n){Hr(n).na()}async function j3(n){const e=Hr(n);for(const t of n.Pa)e.X_(t.mutations)}async function H3(n,e,t){const i=n.Pa.shift(),r=dv.from(i,e,t);await nD(n,()=>n.remoteSyncer.applySuccessfulWrite(r)),await Zo(n)}async function G3(n,e){e&&Hr(n).Z_&&await async function(i,r){if(function(a){return cC(a)&&a!==V.ABORTED}(r.code)){const s=i.Pa.shift();Hr(i).N_(),await nD(i,()=>i.remoteSyncer.rejectFailedWrite(s.batchId,r)),await Zo(i)}}(n,e),iD(n)&&rD(n)}async function yA(n,e){const t=H(n);t.asyncQueue.verifyOperationInProgress(),U(Qs,"RemoteStore received new credentials");const i=es(t);t.Ia.add(3),await Jo(t),i&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Lc(t)}async function h_(n,e){const t=H(n);e?(t.Ia.delete(2),await Lc(t)):e||(t.Ia.add(2),await Jo(t),t.Aa.set("Unknown"))}function el(n){return n.Va||(n.Va=function(t,i,r){const s=H(t);return s.ia(),new P3(i,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,r)}(n.datastore,n.asyncQueue,{Zo:M3.bind(null,n),e_:L3.bind(null,n),n_:U3.bind(null,n),J_:B3.bind(null,n)}),n.da.push(async e=>{e?(n.Va.N_(),Dv(n)?Cv(n):n.Aa.set("Unknown")):(await n.Va.stop(),tD(n))})),n.Va}function Hr(n){return n.ma||(n.ma=function(t,i,r){const s=H(t);return s.ia(),new N3(i,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,r)}(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:q3.bind(null,n),n_:G3.bind(null,n),ea:j3.bind(null,n),ta:H3.bind(null,n)}),n.da.push(async e=>{e?(n.ma.N_(),await Zo(n)):(await n.ma.stop(),n.Pa.length>0&&(U(Qs,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))})),n.ma}/**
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
 */class Pv{constructor(e,t,i,r,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=i,this.op=r,this.removalCallback=s,this.deferred=new It,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,i,r,s){const a=Date.now()+i,o=new Pv(e,t,a,r,s);return o.start(i),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new M(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function tl(n,e){if(We("AsyncQueue",`${e}: ${n}`),Jr(n))return new M(V.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class eo{static emptySet(e){return new eo(e.comparator)}constructor(e){this.comparator=e?(t,i)=>e(t,i)||q.comparator(t.key,i.key):(t,i)=>q.comparator(t.key,i.key),this.keyedMap=zl(),this.sortedSet=new Se(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,i)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof eo)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),i=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,s=i.getNext().key;if(!r.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const i=new eo;return i.comparator=this.comparator,i.keyedMap=e,i.sortedSet=t,i}}/**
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
 */class vA{constructor(){this.fa=new Se(q.comparator)}track(e){const t=e.doc.key,i=this.fa.get(t);i?e.type!==0&&i.type===3?this.fa=this.fa.insert(t,e):e.type===3&&i.type!==1?this.fa=this.fa.insert(t,{type:i.type,doc:e.doc}):e.type===2&&i.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&i.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&i.type===0?this.fa=this.fa.remove(t):e.type===1&&i.type===2?this.fa=this.fa.insert(t,{type:1,doc:i.doc}):e.type===0&&i.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):G(63341,{At:e,ga:i}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal((t,i)=>{e.push(i)}),e}}class Oo{constructor(e,t,i,r,s,a,o,u,c){this.query=e,this.docs=t,this.oldDocs=i,this.docChanges=r,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=u,this.hasCachedResults=c}static fromInitialDocuments(e,t,i,r,s){const a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new Oo(e,t,eo.emptySet(t),a,i,r,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Nc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,i=e.docChanges;if(t.length!==i.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==i[r].type||!t[r].doc.isEqual(i[r].doc))return!1;return!0}}/**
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
 */class K3{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}}class Q3{constructor(){this.queries=EA(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,i){const r=H(t),s=r.queries;r.queries=EA(),s.forEach((a,o)=>{for(const u of o.wa)u.onError(i)})})(this,new M(V.ABORTED,"Firestore shutting down"))}}function EA(){return new Hi(n=>W1(n),Nc)}async function Nv(n,e){const t=H(n);let i=3;const r=e.query;let s=t.queries.get(r);s?!s.Sa()&&e.ba()&&(i=2):(s=new K3,i=e.ba()?0:1);try{switch(i){case 0:s.ya=await t.onListen(r,!0);break;case 1:s.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){const o=tl(a,`Initialization of query '${Aa(e.query)}' failed`);return void e.onError(o)}t.queries.set(r,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&Vv(t)}async function Ov(n,e){const t=H(n),i=e.query;let r=3;const s=t.queries.get(i);if(s){const a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?r=e.ba()?0:1:!s.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(i),t.onUnlisten(i,!0);case 1:return t.queries.delete(i),t.onUnlisten(i,!1);case 2:return t.onLastRemoteStoreUnlisten(i);default:return}}function $3(n,e){const t=H(n);let i=!1;for(const r of e){const s=r.query,a=t.queries.get(s);if(a){for(const o of a.wa)o.Ca(r)&&(i=!0);a.ya=r}}i&&Vv(t)}function Y3(n,e,t){const i=H(n),r=i.queries.get(e);if(r)for(const s of r.wa)s.onError(t);i.queries.delete(e)}function Vv(n){n.Da.forEach(e=>{e.next()})}var d_,TA;(TA=d_||(d_={})).Fa="default",TA.Cache="cache";class kv{constructor(e,t,i){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=i||{}}Ca(e){if(!this.options.includeMetadataChanges){const i=[];for(const r of e.docChanges)r.type!==3&&i.push(r);e=new Oo(e.query,e.docs,e.oldDocs,i,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const i=t!=="Offline";return(!this.options.ka||!i)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Oo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==d_.Cache}}/**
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
 */class W3{constructor(e,t){this.qa=e,this.byteLength=t}Qa(){return"metadata"in this.qa}}/**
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
 */class wA{constructor(e){this.serializer=e}Qs(e){return ai(this.serializer,e)}$s(e){return e.metadata.exists?vC(this.serializer,e.document,!1):De.newNoDocument(this.Qs(e.metadata.name),this.Us(e.metadata.readTime))}Us(e){return Xe(e)}}class X3{constructor(e,t){this.$a=e,this.serializer=t,this.Ua=[],this.Ka=[],this.collectionGroups=new Set,this.progress=sD(e)}get queries(){return this.Ua}get documents(){return this.Ka}Wa(e){this.progress.bytesLoaded+=e.byteLength;let t=this.progress.documentsLoaded;if(e.qa.namedQuery)this.Ua.push(e.qa.namedQuery);else if(e.qa.documentMetadata){this.Ka.push({metadata:e.qa.documentMetadata}),e.qa.documentMetadata.exists||++t;const i=ae.fromString(e.qa.documentMetadata.name);this.collectionGroups.add(i.get(i.length-2))}else e.qa.document&&(this.Ka[this.Ka.length-1].document=e.qa.document,++t);return t!==this.progress.documentsLoaded?(this.progress.documentsLoaded=t,Object.assign({},this.progress)):null}Ga(e){const t=new Map,i=new wA(this.serializer);for(const r of e)if(r.metadata.queries){const s=i.Qs(r.metadata.name);for(const a of r.metadata.queries){const o=(t.get(a)||ee()).add(s);t.set(a,o)}}return t}async za(e){const t=await I3(e,new wA(this.serializer),this.Ka,this.$a.id),i=this.Ga(this.documents);for(const r of this.Ua)await A3(e,r,i.get(r.name));return this.progress.taskState="Success",{progress:this.progress,ja:this.collectionGroups,Ja:t}}}function sD(n){return{taskState:"Running",documentsLoaded:0,bytesLoaded:0,totalDocuments:n.totalDocuments,totalBytes:n.totalBytes}}/**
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
 */class aD{constructor(e){this.key=e}}class oD{constructor(e){this.key=e}}class lD{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ee(),this.mutatedKeys=ee(),this.Xa=J1(e),this.eu=new eo(this.Xa)}get tu(){return this.Ha}nu(e,t){const i=t?t.ru:new vA,r=t?t.eu:this.eu;let s=t?t.mutatedKeys:this.mutatedKeys,a=r,o=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,c=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal((d,f)=>{const p=r.get(d),g=Oc(this.query,f)?f:null,R=!!p&&this.mutatedKeys.has(p.key),O=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations);let k=!1;p&&g?p.data.isEqual(g.data)?R!==O&&(i.track({type:3,doc:g}),k=!0):this.iu(p,g)||(i.track({type:2,doc:g}),k=!0,(u&&this.Xa(g,u)>0||c&&this.Xa(g,c)<0)&&(o=!0)):!p&&g?(i.track({type:0,doc:g}),k=!0):p&&!g&&(i.track({type:1,doc:p}),k=!0,(u||c)&&(o=!0)),k&&(g?(a=a.add(g),s=O?s.add(d):s.delete(d)):(a=a.delete(d),s=s.delete(d)))}),this.query.limit!==null)for(;a.size>this.query.limit;){const d=this.query.limitType==="F"?a.last():a.first();a=a.delete(d.key),s=s.delete(d.key),i.track({type:1,doc:d})}return{eu:a,ru:i,Ds:o,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,i,r){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort((d,f)=>function(g,R){const O=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return G(20277,{At:k})}};return O(g)-O(R)}(d.type,f.type)||this.Xa(d.doc,f.doc)),this.su(i),r=r!=null&&r;const o=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,c=u!==this.Ya;return this.Ya=u,a.length!==0||c?{snapshot:new Oo(this.query,e.eu,s,a,e.mutatedKeys,u===0,c,!1,!!i&&i.resumeToken.approximateByteSize()>0),_u:o}:{_u:o}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new vA,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=ee(),this.eu.forEach(i=>{this.au(i.key)&&(this.Za=this.Za.add(i.key))});const t=[];return e.forEach(i=>{this.Za.has(i)||t.push(new oD(i))}),this.Za.forEach(i=>{e.has(i)||t.push(new aD(i))}),t}uu(e){this.Ha=e.qs,this.Za=ee();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Oo.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const ts="SyncEngine";class J3{constructor(e,t,i){this.query=e,this.targetId=t,this.view=i}}class Z3{constructor(e){this.key=e,this.lu=!1}}class e9{constructor(e,t,i,r,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=i,this.sharedClientState=r,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Hi(o=>W1(o),Nc),this.Tu=new Map,this.Iu=new Set,this.du=new Se(q.comparator),this.Eu=new Map,this.Au=new vv,this.Ru={},this.Vu=new Map,this.mu=Ks.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function t9(n,e,t=!0){const i=tm(n);let r;const s=i.Pu.get(e);return s?(i.sharedClientState.addLocalQueryTarget(s.targetId),r=s.view.cu()):r=await uD(i,e,t,!0),r}async function n9(n,e){const t=tm(n);await uD(t,e,!0,!1)}async function uD(n,e,t,i){const r=await Do(n.localStore,qt(e)),s=r.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t);let o;return i&&(o=await xv(n,e,s,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&em(n.remoteStore,r),o}async function xv(n,e,t,i,r){n.gu=(f,p,g)=>async function(O,k,w,v){let I=k.view.nu(w);I.Ds&&(I=await nf(O.localStore,k.query,!1).then(({documents:E})=>k.view.nu(E,I)));const N=v&&v.targetChanges.get(k.targetId),B=v&&v.targetMismatches.get(k.targetId)!=null,F=k.view.applyChanges(I,O.isPrimaryClient,N,B);return f_(O,k.targetId,F._u),F.snapshot}(n,f,p,g);const s=await nf(n.localStore,e,!0),a=new lD(e,s.qs),o=a.nu(s.documents),u=xc.createSynthesizedTargetChangeForCurrentChange(t,i&&n.onlineState!=="Offline",r),c=a.applyChanges(o,n.isPrimaryClient,u);f_(n,t,c._u);const d=new J3(e,t,a);return n.Pu.set(e,d),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),c.snapshot}async function i9(n,e,t){const i=H(n),r=i.Pu.get(e),s=i.Tu.get(r.targetId);if(s.length>1)return i.Tu.set(r.targetId,s.filter(a=>!Nc(a,e))),void i.Pu.delete(e);i.isPrimaryClient?(i.sharedClientState.removeLocalQueryTarget(r.targetId),i.sharedClientState.isActiveQueryTarget(r.targetId)||await Po(i.localStore,r.targetId,!1).then(()=>{i.sharedClientState.clearQueryState(r.targetId),t&&No(i.remoteStore,r.targetId),Vo(i,r.targetId)}).catch(Xr)):(Vo(i,r.targetId),await Po(i.localStore,r.targetId,!0))}async function r9(n,e){const t=H(n),i=t.Pu.get(e),r=t.Tu.get(i.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(i.targetId),No(t.remoteStore,i.targetId))}async function s9(n,e,t){const i=Bv(n);try{const r=await function(a,o){const u=H(a),c=pe.now(),d=o.reduce((g,R)=>g.add(R.key),ee());let f,p;return u.persistence.runTransaction("Locally write mutations","readwrite",g=>{let R=Xt(),O=ee();return u.Os.getEntries(g,d).next(k=>{R=k,R.forEach((w,v)=>{v.isValidDocument()||(O=O.add(w))})}).next(()=>u.localDocuments.getOverlayedDocuments(g,R)).next(k=>{f=k;const w=[];for(const v of o){const I=R6(v,f.get(v.key).overlayedDocument);I!=null&&w.push(new Gi(v.key,I,F1(I.value.mapValue),xe.exists(!0)))}return u.mutationQueue.addMutationBatch(g,c,w,o)}).next(k=>{p=k;const w=k.applyToLocalDocumentSet(f,O);return u.documentOverlayCache.saveOverlays(g,k.batchId,w)})}).then(()=>({batchId:p.batchId,changes:eC(f)}))}(i.localStore,e);i.sharedClientState.addPendingMutation(r.batchId),function(a,o,u){let c=a.Ru[a.currentUser.toKey()];c||(c=new Se(W)),c=c.insert(o,u),a.Ru[a.currentUser.toKey()]=c}(i,r.batchId,t),await Ki(i,r.changes),await Zo(i.remoteStore)}catch(r){const s=tl(r,"Failed to persist write");t.reject(s)}}async function cD(n,e){const t=H(n);try{const i=await T3(t.localStore,e);e.targetChanges.forEach((r,s)=>{const a=t.Eu.get(s);a&&(Q(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.lu=!0:r.modifiedDocuments.size>0?Q(a.lu,14607):r.removedDocuments.size>0&&(Q(a.lu,42227),a.lu=!1))}),await Ki(t,i,e)}catch(i){await Xr(i)}}function IA(n,e,t){const i=H(n);if(i.isPrimaryClient&&t===0||!i.isPrimaryClient&&t===1){const r=[];i.Pu.forEach((s,a)=>{const o=a.view.va(e);o.snapshot&&r.push(o.snapshot)}),function(a,o){const u=H(a);u.onlineState=o;let c=!1;u.queries.forEach((d,f)=>{for(const p of f.wa)p.va(o)&&(c=!0)}),c&&Vv(u)}(i.eventManager,e),r.length&&i.hu.J_(r),i.onlineState=e,i.isPrimaryClient&&i.sharedClientState.setOnlineState(e)}}async function a9(n,e,t){const i=H(n);i.sharedClientState.updateQueryState(e,"rejected",t);const r=i.Eu.get(e),s=r&&r.key;if(s){let a=new Se(q.comparator);a=a.insert(s,De.newNoDocument(s,$.min()));const o=ee().add(s),u=new kc($.min(),new Map,new Se(W),a,o);await cD(i,u),i.du=i.du.remove(s),i.Eu.delete(e),Uv(i)}else await Po(i.localStore,e,!1).then(()=>Vo(i,e,t)).catch(Xr)}async function o9(n,e){const t=H(n),i=e.batch.batchId;try{const r=await E3(t.localStore,e);Lv(t,i,null),Mv(t,i),t.sharedClientState.updateMutationState(i,"acknowledged"),await Ki(t,r)}catch(r){await Xr(r)}}async function l9(n,e,t){const i=H(n);try{const r=await function(a,o){const u=H(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",c=>{let d;return u.mutationQueue.lookupMutationBatch(c,o).next(f=>(Q(f!==null,37113),d=f.keys(),u.mutationQueue.removeMutationBatch(c,f))).next(()=>u.mutationQueue.performConsistencyCheck(c)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(c,d,o)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,d)).next(()=>u.localDocuments.getDocuments(c,d))})}(i.localStore,e);Lv(i,e,t),Mv(i,e),i.sharedClientState.updateMutationState(e,"rejected",t),await Ki(i,r)}catch(r){await Xr(r)}}async function u9(n,e){const t=H(n);es(t.remoteStore)||U(ts,"The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{const i=await function(a){const o=H(a);return o.persistence.runTransaction("Get highest unacknowledged batch id","readonly",u=>o.mutationQueue.getHighestUnacknowledgedBatchId(u))}(t.localStore);if(i===Pr)return void e.resolve();const r=t.Vu.get(i)||[];r.push(e),t.Vu.set(i,r)}catch(i){const r=tl(i,"Initialization of waitForPendingWrites() operation failed");e.reject(r)}}function Mv(n,e){(n.Vu.get(e)||[]).forEach(t=>{t.resolve()}),n.Vu.delete(e)}function Lv(n,e,t){const i=H(n);let r=i.Ru[i.currentUser.toKey()];if(r){const s=r.get(e);s&&(t?s.reject(t):s.resolve(),r=r.remove(e)),i.Ru[i.currentUser.toKey()]=r}}function Vo(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const i of n.Tu.get(e))n.Pu.delete(i),t&&n.hu.pu(i,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach(i=>{n.Au.containsKey(i)||hD(n,i)})}function hD(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(No(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Uv(n))}function f_(n,e,t){for(const i of t)i instanceof aD?(n.Au.addReference(i.key,e),c9(n,i)):i instanceof oD?(U(ts,"Document no longer in limbo: "+i.key),n.Au.removeReference(i.key,e),n.Au.containsKey(i.key)||hD(n,i.key)):G(19791,{yu:i})}function c9(n,e){const t=e.key,i=t.path.canonicalString();n.du.get(t)||n.Iu.has(i)||(U(ts,"New document in limbo: "+t),n.Iu.add(i),Uv(n))}function Uv(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new q(ae.fromString(e)),i=n.mu.next();n.Eu.set(i,new Z3(t)),n.du=n.du.insert(t,i),em(n.remoteStore,new Ri(qt(Yo(t.path)),i,"TargetPurposeLimboResolution",Yt.ue))}}async function Ki(n,e,t){const i=H(n),r=[],s=[],a=[];i.Pu.isEmpty()||(i.Pu.forEach((o,u)=>{a.push(i.gu(u,e,t).then(c=>{var d;if((c||t)&&i.isPrimaryClient){const f=c?!c.fromCache:(d=t==null?void 0:t.targetChanges.get(u.targetId))===null||d===void 0?void 0:d.current;i.sharedClientState.updateQueryState(u.targetId,f?"current":"not-current")}if(c){r.push(c);const f=Iv.Es(u.targetId,c);s.push(f)}}))}),await Promise.all(a),i.hu.J_(r),await async function(u,c){const d=H(u);try{await d.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>C.forEach(c,p=>C.forEach(p.Is,g=>d.persistence.referenceDelegate.addReference(f,p.targetId,g)).next(()=>C.forEach(p.ds,g=>d.persistence.referenceDelegate.removeReference(f,p.targetId,g)))))}catch(f){if(!Jr(f))throw f;U(Av,"Failed to update sequence numbers: "+f)}for(const f of c){const p=f.targetId;if(!f.fromCache){const g=d.Fs.get(p),R=g.snapshotVersion,O=g.withLastLimboFreeSnapshotVersion(R);d.Fs=d.Fs.insert(p,O)}}}(i.localStore,s))}async function h9(n,e){const t=H(n);if(!t.currentUser.isEqual(e)){U(ts,"User change. New user:",e.toKey());const i=await qC(t.localStore,e);t.currentUser=e,function(s,a){s.Vu.forEach(o=>{o.forEach(u=>{u.reject(new M(V.CANCELLED,a))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,i.removedBatchIds,i.addedBatchIds),await Ki(t,i.Bs)}}function d9(n,e){const t=H(n),i=t.Eu.get(e);if(i&&i.lu)return ee().add(i.key);{let r=ee();const s=t.Tu.get(e);if(!s)return r;for(const a of s){const o=t.Pu.get(a);r=r.unionWith(o.view.tu)}return r}}async function f9(n,e){const t=H(n),i=await nf(t.localStore,e.query,!0),r=e.view.uu(i);return t.isPrimaryClient&&f_(t,e.targetId,r._u),r}async function m9(n,e){const t=H(n);return KC(t.localStore,e).then(i=>Ki(t,i))}async function p9(n,e,t,i){const r=H(n),s=await function(o,u){const c=H(o),d=H(c.mutationQueue);return c.persistence.runTransaction("Lookup mutation documents","readonly",f=>d.Xn(f,u).next(p=>p?c.localDocuments.getDocuments(f,p):C.resolve(null)))}(r.localStore,e);s!==null?(t==="pending"?await Zo(r.remoteStore):t==="acknowledged"||t==="rejected"?(Lv(r,e,i||null),Mv(r,e),function(o,u){H(H(o).mutationQueue).rr(u)}(r.localStore,e)):G(6720,"Unknown batchState",{wu:t}),await Ki(r,s)):U(ts,"Cannot apply mutation batch with id: "+e)}async function g9(n,e){const t=H(n);if(tm(t),Bv(t),e===!0&&t.fu!==!0){const i=t.sharedClientState.getAllActiveQueryTargets(),r=await AA(t,i.toArray());t.fu=!0,await h_(t.remoteStore,!0);for(const s of r)em(t.remoteStore,s)}else if(e===!1&&t.fu!==!1){const i=[];let r=Promise.resolve();t.Tu.forEach((s,a)=>{t.sharedClientState.isLocalQueryTarget(a)?i.push(a):r=r.then(()=>(Vo(t,a),Po(t.localStore,a,!0))),No(t.remoteStore,a)}),await r,await AA(t,i),function(a){const o=H(a);o.Eu.forEach((u,c)=>{No(o.remoteStore,c)}),o.Au.jr(),o.Eu=new Map,o.du=new Se(q.comparator)}(t),t.fu=!1,await h_(t.remoteStore,!1)}}async function AA(n,e,t){const i=H(n),r=[],s=[];for(const a of e){let o;const u=i.Tu.get(a);if(u&&u.length!==0){o=await Do(i.localStore,qt(u[0]));for(const c of u){const d=i.Pu.get(c),f=await f9(i,d);f.snapshot&&s.push(f.snapshot)}}else{const c=await GC(i.localStore,a);o=await Do(i.localStore,c),await xv(i,dD(c),a,!1,o.resumeToken)}r.push(o)}return i.hu.J_(s),r}function dD(n){return Y1(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function _9(n){return function(t){return H(H(t).persistence).Ps()}(H(n).localStore)}async function y9(n,e,t,i){const r=H(n);if(r.fu)return void U(ts,"Ignoring unexpected query state notification.");const s=r.Tu.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{const a=await KC(r.localStore,X1(s[0])),o=kc.createSynthesizedRemoteEventForCurrentChange(e,t==="current",He.EMPTY_BYTE_STRING);await Ki(r,a,o);break}case"rejected":await Po(r.localStore,e,!0),Vo(r,e,i);break;default:G(64155,t)}}async function v9(n,e,t){const i=tm(n);if(i.fu){for(const r of e){if(i.Tu.has(r)&&i.sharedClientState.isActiveQueryTarget(r)){U(ts,"Adding an already active target "+r);continue}const s=await GC(i.localStore,r),a=await Do(i.localStore,s);await xv(i,dD(s),a.targetId,!1,a.resumeToken),em(i.remoteStore,a)}for(const r of t)i.Tu.has(r)&&await Po(i.localStore,r,!1).then(()=>{No(i.remoteStore,r),Vo(i,r)}).catch(Xr)}}function tm(n){const e=H(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=cD.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=d9.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=a9.bind(null,e),e.hu.J_=$3.bind(null,e.eventManager),e.hu.pu=Y3.bind(null,e.eventManager),e}function Bv(n){const e=H(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=o9.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=l9.bind(null,e),e}function E9(n,e,t){const i=H(n);(async function(s,a,o){try{const u=await a.getMetadata();if(await function(g,R){const O=H(g),k=Xe(R.createTime);return O.persistence.runTransaction("hasNewerBundle","readonly",w=>O.Ti.getBundleMetadata(w,R.id)).then(w=>!!w&&w.createTime.compareTo(k)>=0)}(s.localStore,u))return await a.close(),o._completeWith(function(g){return{taskState:"Success",documentsLoaded:g.totalDocuments,bytesLoaded:g.totalBytes,totalDocuments:g.totalDocuments,totalBytes:g.totalBytes}}(u)),Promise.resolve(new Set);o._updateProgress(sD(u));const c=new X3(u,a.serializer);let d=await a.Su();for(;d;){const p=await c.Wa(d);p&&o._updateProgress(p),d=await a.Su()}const f=await c.za(s.localStore);return await Ki(s,f.Ja,void 0),await function(g,R){const O=H(g);return O.persistence.runTransaction("Save bundle","readwrite",k=>O.Ti.saveBundleMetadata(k,R))}(s.localStore,u),o._completeWith(f.progress),Promise.resolve(f.ja)}catch(u){return pn(ts,`Loading bundle failed with ${u}`),o._failWith(u),Promise.resolve(new Set)}})(i,e,t).then(r=>{i.sharedClientState.notifyBundleLoaded(r)})}class Ju{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Mc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return FC(this.persistence,new zC,e.initialUser,this.serializer)}Du(e){return new Ev(Zf.Vi,this.serializer)}bu(e){return new XC}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ju.provider={build:()=>new Ju};class T9 extends Ju{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){Q(this.persistence.referenceDelegate instanceof tf,46915);const i=this.persistence.referenceDelegate.garbageCollector;return new kC(i,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?Dt.withCacheSize(this.cacheSizeBytes):Dt.DEFAULT;return new Ev(i=>tf.Vi(i,t),this.serializer)}}class fD extends Ju{constructor(e,t,i){super(),this.Mu=e,this.cacheSizeBytes=t,this.forceOwnership=i,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Mu.initialize(this,e),await Bv(this.Mu.syncEngine),await Zo(this.Mu.remoteStore),await this.persistence.ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return FC(this.persistence,new zC,e.initialUser,this.serializer)}Cu(e,t){const i=this.persistence.referenceDelegate.garbageCollector;return new kC(i,e.asyncQueue,t)}Fu(e,t){const i=new PU(t,this.persistence);return new DU(e.asyncQueue,i)}Du(e){const t=wv(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),i=this.cacheSizeBytes!==void 0?Dt.withCacheSize(this.cacheSizeBytes):Dt.DEFAULT;return new Tv(this.synchronizeTabs,t,e.clientId,i,e.asyncQueue,JC(),id(),this.serializer,this.sharedClientState,!!this.forceOwnership)}bu(e){return new XC}}class w9 extends fD{constructor(e,t){super(e,t,!1),this.Mu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.Mu.syncEngine;this.sharedClientState instanceof Vp&&(this.sharedClientState.syncEngine={Do:p9.bind(null,t),vo:y9.bind(null,t),Co:v9.bind(null,t),Ps:_9.bind(null,t),bo:m9.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ji(async i=>{await g9(this.Mu.syncEngine,i),this.gcScheduler&&(i&&!this.gcScheduler.started?this.gcScheduler.start():i||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(i&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():i||this.indexBackfillerScheduler.stop())})}bu(e){const t=JC();if(!Vp.C(t))throw new M(V.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const i=wv(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Vp(t,e.asyncQueue,i,e.clientId,e.initialUser)}}class Zu{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=i=>IA(this.syncEngine,i,1),this.remoteStore.remoteSyncer.handleCredentialChange=h9.bind(null,this.syncEngine),await h_(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Q3}()}createDatastore(e){const t=Mc(e.databaseInfo.databaseId),i=function(s){return new D3(s)}(e.databaseInfo);return function(s,a,o,u){return new V3(s,a,o,u)}(e.authCredentials,e.appCheckCredentials,i,t)}createRemoteStore(e){return function(i,r,s,a,o){return new x3(i,r,s,a,o)}(this.localStore,this.datastore,e.asyncQueue,t=>IA(this.syncEngine,t,0),function(){return gA.C()?new gA:new b3}())}createSyncEngine(e,t){return function(r,s,a,o,u,c,d){const f=new e9(r,s,a,o,u,c);return d&&(f.fu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(r){const s=H(r);U(Qs,"RemoteStore shutting down."),s.Ia.add(5),await Jo(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Zu.provider={build:()=>new Zu};function bA(n,e=10240){let t=0;return{async read(){if(t<n.byteLength){const i={value:n.slice(t,t+e),done:!1};return t+=e,i}return{done:!0}},async cancel(){},releaseLock(){},closed:Promise.resolve()}}/**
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
 */class nm{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):We("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */class I9{constructor(e,t){this.Nu=e,this.serializer=t,this.metadata=new It,this.buffer=new Uint8Array,this.Bu=function(){return new TextDecoder("utf-8")}(),this.Lu().then(i=>{i&&i.Qa()?this.metadata.resolve(i.qa.metadata):this.metadata.reject(new Error(`The first element of the bundle is not a metadata, it is
             ${JSON.stringify(i==null?void 0:i.qa)}`))},i=>this.metadata.reject(i))}close(){return this.Nu.cancel()}async getMetadata(){return this.metadata.promise}async Su(){return await this.getMetadata(),this.Lu()}async Lu(){const e=await this.ku();if(e===null)return null;const t=this.Bu.decode(e),i=Number(t);isNaN(i)&&this.qu(`length string (${t}) is not valid number`);const r=await this.Qu(i);return new W3(JSON.parse(r),e.length+i)}$u(){return this.buffer.findIndex(e=>e===123)}async ku(){for(;this.$u()<0&&!await this.Uu(););if(this.buffer.length===0)return null;const e=this.$u();e<0&&this.qu("Reached the end of bundle when a length string is expected.");const t=this.buffer.slice(0,e);return this.buffer=this.buffer.slice(e),t}async Qu(e){for(;this.buffer.length<e;)await this.Uu()&&this.qu("Reached the end of bundle when more is expected.");const t=this.Bu.decode(this.buffer.slice(0,e));return this.buffer=this.buffer.slice(e),t}qu(e){throw this.Nu.cancel(),new Error(`Invalid bundle format: ${e}`)}async Uu(){const e=await this.Nu.read();if(!e.done){const t=new Uint8Array(this.buffer.length+e.value.length);t.set(this.buffer),t.set(e.value,this.buffer.length),this.buffer=t}return e.done}}/**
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
 */class A9{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new M(V.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await async function(r,s){const a=H(r),o={documents:s.map(f=>Wu(a.serializer,f))},u=await a.Jo("BatchGetDocuments",a.serializer.databaseId,ae.emptyPath(),o,s.length),c=new Map;u.forEach(f=>{const p=M6(a.serializer,f);c.set(p.key.toString(),p)});const d=[];return s.forEach(f=>{const p=c.get(f.toString());Q(!!p,55234,{key:f}),d.push(p)}),d}(this.datastore,e);return t.forEach(i=>this.recordVersion(i)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(i){this.lastTransactionError=i}this.writtenDocs.add(e.toString())}delete(e){this.write(new Xo(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,i)=>{const r=q.fromPath(i);this.mutations.push(new cv(r,this.precondition(r)))}),await async function(i,r){const s=H(i),a={writes:r.map(o=>Xu(s.serializer,o))};await s.Wo("Commit",s.serializer.databaseId,ae.emptyPath(),a)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw G(50498,{Wu:e.constructor.name});t=$.min()}const i=this.readVersions.get(e.key.toString());if(i){if(!t.isEqual(i))throw new M(V.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual($.min())?xe.exists(!1):xe.updateTime(t):xe.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual($.min()))throw new M(V.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return xe.updateTime(t)}return xe.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class b9{constructor(e,t,i,r,s){this.asyncQueue=e,this.datastore=t,this.options=i,this.updateFunction=r,this.deferred=s,this.Gu=i.maxAttempts,this.F_=new Sv(this.asyncQueue,"transaction_retry")}zu(){this.Gu-=1,this.ju()}ju(){this.F_.g_(async()=>{const e=new A9(this.datastore),t=this.Ju(e);t&&t.then(i=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(i)}).catch(r=>{this.Hu(r)}))}).catch(i=>{this.Hu(i)})})}Ju(e){try{const t=this.updateFunction(e);return!Cc(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Hu(e){this.Gu>0&&this.Yu(e)?(this.Gu-=1,this.asyncQueue.enqueueAndForget(()=>(this.ju(),Promise.resolve()))):this.deferred.reject(e)}Yu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!cC(t)}return!1}}/**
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
 */const Gr="FirestoreClient";class S9{constructor(e,t,i,r,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=i,this.databaseInfo=r,this.user=dt.UNAUTHENTICATED,this.clientId=Wy.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(i,async a=>{U(Gr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(i,a=>(U(Gr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new It;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const i=tl(t,"Failed to shutdown persistence");e.reject(i)}}),e.promise}}async function xp(n,e){n.asyncQueue.verifyOperationInProgress(),U(Gr,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let i=t.initialUser;n.setCredentialChangeListener(async r=>{i.isEqual(r)||(await qC(e.localStore,r),i=r)}),e.persistence.setDatabaseDeletedListener(()=>{pn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{U("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(r=>{pn("Terminating Firestore due to IndexedDb database deletion failed",r)})}),n._offlineComponents=e}async function SA(n,e){n.asyncQueue.verifyOperationInProgress();const t=await zv(n);U(Gr,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(i=>yA(e.remoteStore,i)),n.setAppCheckTokenChangeListener((i,r)=>yA(e.remoteStore,r)),n._onlineComponents=e}async function zv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){U(Gr,"Using user provided OfflineComponentProvider");try{await xp(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(r){return r.name==="FirebaseError"?r.code===V.FAILED_PRECONDITION||r.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11}(t))throw t;pn("Error using user provided cache. Falling back to memory cache: "+t),await xp(n,new Ju)}}else U(Gr,"Using default OfflineComponentProvider"),await xp(n,new T9(void 0));return n._offlineComponents}async function im(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(U(Gr,"Using user provided OnlineComponentProvider"),await SA(n,n._uninitializedComponentsProvider._online)):(U(Gr,"Using default OnlineComponentProvider"),await SA(n,new Zu))),n._onlineComponents}function mD(n){return zv(n).then(e=>e.persistence)}function Fv(n){return zv(n).then(e=>e.localStore)}function pD(n){return im(n).then(e=>e.remoteStore)}function qv(n){return im(n).then(e=>e.syncEngine)}function R9(n){return im(n).then(e=>e.datastore)}async function ko(n){const e=await im(n),t=e.eventManager;return t.onListen=t9.bind(null,e.syncEngine),t.onUnlisten=i9.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=n9.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=r9.bind(null,e.syncEngine),t}function C9(n){return n.asyncQueue.enqueue(async()=>{const e=await mD(n),t=await pD(n);return e.setNetworkEnabled(!0),function(r){const s=H(r);return s.Ia.delete(0),Lc(s)}(t)})}function D9(n){return n.asyncQueue.enqueue(async()=>{const e=await mD(n),t=await pD(n);return e.setNetworkEnabled(!1),async function(r){const s=H(r);s.Ia.add(0),await Jo(s),s.Aa.set("Offline")}(t)})}function P9(n,e){const t=new It;return n.asyncQueue.enqueueAndForget(async()=>async function(r,s,a){try{const o=await function(c,d){const f=H(c);return f.persistence.runTransaction("read document","readonly",p=>f.localDocuments.getDocument(p,d))}(r,s);o.isFoundDocument()?a.resolve(o):o.isNoDocument()?a.resolve(null):a.reject(new M(V.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(o){const u=tl(o,`Failed to get document '${s} from cache`);a.reject(u)}}(await Fv(n),e,t)),t.promise}function gD(n,e,t={}){const i=new It;return n.asyncQueue.enqueueAndForget(async()=>function(s,a,o,u,c){const d=new nm({next:p=>{d.Ou(),a.enqueueAndForget(()=>Ov(s,f));const g=p.docs.has(o);!g&&p.fromCache?c.reject(new M(V.UNAVAILABLE,"Failed to get document because the client is offline.")):g&&p.fromCache&&u&&u.source==="server"?c.reject(new M(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(p)},error:p=>c.reject(p)}),f=new kv(Yo(o.path),d,{includeMetadataChanges:!0,ka:!0});return Nv(s,f)}(await ko(n),n.asyncQueue,e,t,i)),i.promise}function N9(n,e){const t=new It;return n.asyncQueue.enqueueAndForget(async()=>async function(r,s,a){try{const o=await nf(r,s,!0),u=new lD(s,o.qs),c=u.nu(o.documents),d=u.applyChanges(c,!1);a.resolve(d.snapshot)}catch(o){const u=tl(o,`Failed to execute query '${s} against cache`);a.reject(u)}}(await Fv(n),e,t)),t.promise}function _D(n,e,t={}){const i=new It;return n.asyncQueue.enqueueAndForget(async()=>function(s,a,o,u,c){const d=new nm({next:p=>{d.Ou(),a.enqueueAndForget(()=>Ov(s,f)),p.fromCache&&u.source==="server"?c.reject(new M(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):c.resolve(p)},error:p=>c.reject(p)}),f=new kv(o,d,{includeMetadataChanges:!0,ka:!0});return Nv(s,f)}(await ko(n),n.asyncQueue,e,t,i)),i.promise}function O9(n,e){const t=new nm(e);return n.asyncQueue.enqueueAndForget(async()=>function(r,s){H(r).Da.add(s),s.next()}(await ko(n),t)),()=>{t.Ou(),n.asyncQueue.enqueueAndForget(async()=>function(r,s){H(r).Da.delete(s)}(await ko(n),t))}}function V9(n,e,t,i){const r=function(a,o){let u;return u=typeof a=="string"?Yy().encode(a):a,function(d,f){return new I9(d,f)}(function(d,f){if(d instanceof Uint8Array)return bA(d,f);if(d instanceof ArrayBuffer)return bA(new Uint8Array(d),f);if(d instanceof ReadableStream)return d.getReader();throw new Error("Source of `toByteStreamReader` has to be a ArrayBuffer or ReadableStream")}(u),o)}(t,Mc(e));n.asyncQueue.enqueueAndForget(async()=>{E9(await qv(n),r,i)})}function k9(n,e){return n.asyncQueue.enqueue(async()=>function(i,r){const s=H(i);return s.persistence.runTransaction("Get named query","readonly",a=>s.Ti.getNamedQuery(a,r))}(await Fv(n),e))}/**
 * @license
 * Copyright 2023 Google LLC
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
 */function yD(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const RA=new Map;/**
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
 */const vD="firestore.googleapis.com",CA=!0;class DA{constructor(e){var t,i;if(e.host===void 0){if(e.ssl!==void 0)throw new M(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=vD,this.ssl=CA}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:CA;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=PC;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<t3)throw new M(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}f1("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=yD((i=e.experimentalLongPollingOptions)!==null&&i!==void 0?i:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new M(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new M(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new M(V.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(i,r){return i.timeoutSeconds===r.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Uc{constructor(e,t,i,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new DA({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new M(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new M(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new DA(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(i){if(!i)return new yU;switch(i.type){case"firstParty":return new wU(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new M(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const i=RA.get(t);i&&(U("ComponentProvider","Removing Datastore"),RA.delete(t),i.terminate())}(this),Promise.resolve()}}function x9(n,e,t,i={}){var r;n=de(n,Uc);const s=jo(e),a=n._getSettings(),o=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;s&&(BS(`https://${u}`),zS("Firestore",!0)),a.host!==vD&&a.host!==u&&pn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c=Object.assign(Object.assign({},a),{host:u,ssl:s,emulatorOptions:i});if(!xr(c,o)&&(n._setSettings(c),i.mockUserToken)){let d,f;if(typeof i.mockUserToken=="string")d=i.mockUserToken,f=dt.MOCK_USER;else{d=xV(i.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);const p=i.mockUserToken.sub||i.mockUserToken.user_id;if(!p)throw new M(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new dt(p)}n._authCredentials=new vU(new h1(d,f))}}/**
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
 */let jt=class ED{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new ED(this.firestore,e,this._query)}},be=class jl{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Nr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new jl(this.firestore,e,this._key)}toJSON(){return{type:jl._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(Rc(t,jl._jsonSchema))return new jl(e,i||null,new q(ae.fromString(t.referencePath)))}};be._jsonSchemaVersion="firestore/documentReference/1.0",be._jsonSchema={type:it("string",be._jsonSchemaVersion),referencePath:it("string")};let Nr=class TD extends jt{constructor(e,t,i){super(e,t,Yo(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new be(this.firestore,null,new q(e))}withConverter(e){return new TD(this.firestore,e,this._path)}};function wD(n,e,...t){if(n=Y(n),Xy("collection","path",e),n instanceof Uc){const i=ae.fromString(e,...t);return _I(i),new Nr(n,null,i)}{if(!(n instanceof be||n instanceof Nr))throw new M(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=n._path.child(ae.fromString(e,...t));return _I(i),new Nr(n.firestore,null,i)}}function M9(n,e){if(n=de(n,Uc),Xy("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new M(V.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new jt(n,null,function(i){return new ji(ae.emptyPath(),i)}(e))}function of(n,e,...t){if(n=Y(n),arguments.length===1&&(e=Wy.newId()),Xy("doc","path",e),n instanceof Uc){const i=ae.fromString(e,...t);return gI(i),new be(n,null,new q(i))}{if(!(n instanceof be||n instanceof Nr))throw new M(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=n._path.child(ae.fromString(e,...t));return gI(i),new be(n.firestore,n instanceof Nr?n.converter:null,new q(i))}}function ID(n,e){return n=Y(n),e=Y(e),(n instanceof be||n instanceof Nr)&&(e instanceof be||e instanceof Nr)&&n.firestore===e.firestore&&n.path===e.path&&n.converter===e.converter}function AD(n,e){return n=Y(n),e=Y(e),n instanceof jt&&e instanceof jt&&n.firestore===e.firestore&&Nc(n._query,e._query)&&n.converter===e.converter}/**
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
 */const PA="AsyncQueue";class NA{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Sv(this,"async_queue_retry"),this.oc=()=>{const i=id();i&&U(PA,"Visibility state changed to "+i.visibilityState),this.F_.y_()},this._c=e;const t=id();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=id();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});const t=new It;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Jr(e))throw e;U(PA,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){const t=this._c.then(()=>(this.nc=!0,e().catch(i=>{throw this.tc=i,this.nc=!1,We("INTERNAL UNHANDLED ERROR: ",OA(i)),i}).then(i=>(this.nc=!1,i))));return this._c=t,t}enqueueAfterDelay(e,t,i){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const r=Pv.createAndSchedule(this,e,t,i,s=>this.lc(s));return this.ec.push(r),r}ac(){this.tc&&G(47125,{hc:OA(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,i)=>t.targetTimeMs-i.targetTimeMs);for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function OA(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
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
 */function m_(n){return function(t,i){if(typeof t!="object"||t===null)return!1;const r=t;for(const s of i)if(s in r&&typeof r[s]=="function")return!0;return!1}(n,["next","error","complete"])}class L9{constructor(){this._progressObserver={},this._taskCompletionResolver=new It,this._lastProgress={taskState:"Running",totalBytes:0,totalDocuments:0,bytesLoaded:0,documentsLoaded:0}}onProgress(e,t,i){this._progressObserver={next:e,error:t,complete:i}}catch(e){return this._taskCompletionResolver.promise.catch(e)}then(e,t){return this._taskCompletionResolver.promise.then(e,t)}_completeWith(e){this._updateProgress(e),this._progressObserver.complete&&this._progressObserver.complete(),this._taskCompletionResolver.resolve(e)}_failWith(e){this._lastProgress.taskState="Error",this._progressObserver.next&&this._progressObserver.next(this._lastProgress),this._progressObserver.error&&this._progressObserver.error(e),this._taskCompletionResolver.reject(e)}_updateProgress(e){this._lastProgress=e,this._progressObserver.next&&this._progressObserver.next(e)}}/**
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
 */const U9=-1;let Je=class extends Uc{constructor(e,t,i,r){super(e,t,i,r),this.type="firestore",this._queue=new NA,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new NA(e),this._firestoreClient=void 0,await e}}};function kt(n){if(n._terminated)throw new M(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||bD(n),n._firestoreClient}function bD(n){var e,t,i;const r=n._freezeSettings(),s=function(o,u,c,d){return new s6(o,u,c,d.host,d.ssl,d.experimentalForceLongPolling,d.experimentalAutoDetectLongPolling,yD(d.experimentalLongPollingOptions),d.useFetchStreams,d.isUsingEmulator)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((i=r.localCache)===null||i===void 0)&&i._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new S9(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(o){const u=o==null?void 0:o._online.build();return{_offline:o==null?void 0:o._offline.build(u),_online:u}}(n._componentsProvider))}function B9(n,e){pn("enableIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const t=n._freezeSettings();return SD(n,Zu.provider,{build:i=>new fD(i,t.cacheSizeBytes,e==null?void 0:e.forceOwnership)}),Promise.resolve()}async function z9(n){pn("enableMultiTabIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const e=n._freezeSettings();SD(n,Zu.provider,{build:t=>new w9(t,e.cacheSizeBytes)})}function SD(n,e,t){if((n=de(n,Je))._firestoreClient||n._terminated)throw new M(V.FAILED_PRECONDITION,"Firestore has already been started and persistence can no longer be enabled. You can only enable persistence before calling any other methods on a Firestore object.");if(n._componentsProvider||n._getSettings().localCache)throw new M(V.FAILED_PRECONDITION,"SDK cache is already specified.");n._componentsProvider={_online:e,_offline:t},bD(n)}function F9(n){if(n._initialized&&!n._terminated)throw new M(V.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");const e=new It;return n._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await async function(i){if(!si.C())return Promise.resolve();const r=i+BC;await si.delete(r)}(wv(n._databaseId,n._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function q9(n){return function(t){const i=new It;return t.asyncQueue.enqueueAndForget(async()=>u9(await qv(t),i)),i.promise}(kt(n=de(n,Je)))}function j9(n){return C9(kt(n=de(n,Je)))}function H9(n){return D9(kt(n=de(n,Je)))}function G9(n,e){const t=kt(n=de(n,Je)),i=new L9;return V9(t,n._databaseId,e,i),i}function K9(n,e){return k9(kt(n=de(n,Je)),e).then(t=>t?new jt(n,null,t.query):null)}/**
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
 */class Pt{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Pt(He.fromBase64String(e))}catch(t){throw new M(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Pt(He.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Pt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Rc(e,Pt._jsonSchema))return Pt.fromBase64String(e.bytes)}}Pt._jsonSchemaVersion="firestore/bytes/1.0",Pt._jsonSchema={type:it("string",Pt._jsonSchemaVersion),bytes:it("string")};/**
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
 */let Kr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new M(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ke(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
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
 */let ta=class{constructor(e){this._methodName=e}};/**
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
 */class Bn{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new M(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new M(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return W(this._lat,e._lat)||W(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Bn._jsonSchemaVersion}}static fromJSON(e){if(Rc(e,Bn._jsonSchema))return new Bn(e.latitude,e.longitude)}}Bn._jsonSchemaVersion="firestore/geoPoint/1.0",Bn._jsonSchema={type:it("string",Bn._jsonSchemaVersion),latitude:it("number"),longitude:it("number")};/**
 * @license
 * Copyright 2024 Google LLC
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
 */class oi{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(i,r){if(i.length!==r.length)return!1;for(let s=0;s<i.length;++s)if(i[s]!==r[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:oi._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Rc(e,oi._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new oi(e.vectorValues);throw new M(V.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}oi._jsonSchemaVersion="firestore/vectorValue/1.0",oi._jsonSchema={type:it("string",oi._jsonSchemaVersion),vectorValues:it("object")};/**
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
 */const Q9=/^__.*__$/;class $9{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new Gi(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wo(e,this.data,t,this.fieldTransforms)}}class RD{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return new Gi(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function CD(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G(40011,{Ec:n})}}class rm{constructor(e,t,i,r,s,a){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=r,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new rm(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const i=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:i,mc:!1});return r.fc(e),r}gc(e){var t;const i=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:i,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return lf(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(CD(this.Ec)&&Q9.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class Y9{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||Mc(e)}Dc(e,t,i,r=!1){return new rm({Ec:e,methodName:t,bc:i,path:ke.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function na(n){const e=n._freezeSettings(),t=Mc(n._databaseId);return new Y9(n._databaseId,!!e.ignoreUndefinedProperties,t)}function sm(n,e,t,i,r,s={}){const a=n.Dc(s.merge||s.mergeFields?2:0,e,t,r);Yv("Data must be an object, but it was:",a,i);const o=ND(i,a);let u,c;if(s.merge)u=new Wt(a.fieldMask),c=a.fieldTransforms;else if(s.mergeFields){const d=[];for(const f of s.mergeFields){const p=p_(e,f,t);if(!a.contains(p))throw new M(V.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);VD(d,p)||d.push(p)}u=new Wt(d),c=a.fieldTransforms.filter(f=>u.covers(f.field))}else u=null,c=a.fieldTransforms;return new $9(new Tt(o),u,c)}class Bc extends ta{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Bc}}function DD(n,e,t){return new rm({Ec:3,bc:e.settings.bc,methodName:n._methodName,mc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class jv extends ta{_toFieldTransform(e){return new Vc(e.path,new So)}isEqual(e){return e instanceof jv}}class Hv extends ta{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=DD(this,e,!0),i=this.vc.map(s=>ia(s,t)),r=new qs(i);return new Vc(e.path,r)}isEqual(e){return e instanceof Hv&&xr(this.vc,e.vc)}}class Gv extends ta{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=DD(this,e,!0),i=this.vc.map(s=>ia(s,t)),r=new js(i);return new Vc(e.path,r)}isEqual(e){return e instanceof Gv&&xr(this.vc,e.vc)}}class Kv extends ta{constructor(e,t){super(e),this.Cc=t}_toFieldTransform(e){const t=new Ro(e.serializer,iC(e.serializer,this.Cc));return new Vc(e.path,t)}isEqual(e){return e instanceof Kv&&this.Cc===e.Cc}}function Qv(n,e,t,i){const r=n.Dc(1,e,t);Yv("Data must be an object, but it was:",r,i);const s=[],a=Tt.empty();Zr(i,(u,c)=>{const d=Wv(e,u,t);c=Y(c);const f=r.gc(d);if(c instanceof Bc)s.push(d);else{const p=ia(c,f);p!=null&&(s.push(d),a.set(d,p))}});const o=new Wt(s);return new RD(a,o,r.fieldTransforms)}function $v(n,e,t,i,r,s){const a=n.Dc(1,e,t),o=[p_(e,i,t)],u=[r];if(s.length%2!=0)throw new M(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<s.length;p+=2)o.push(p_(e,s[p])),u.push(s[p+1]);const c=[],d=Tt.empty();for(let p=o.length-1;p>=0;--p)if(!VD(c,o[p])){const g=o[p];let R=u[p];R=Y(R);const O=a.gc(g);if(R instanceof Bc)c.push(g);else{const k=ia(R,O);k!=null&&(c.push(g),d.set(g,k))}}const f=new Wt(c);return new RD(d,f,a.fieldTransforms)}function PD(n,e,t,i=!1){return ia(t,n.Dc(i?4:3,e))}function ia(n,e){if(OD(n=Y(n)))return Yv("Unsupported field value:",e,n),ND(n,e);if(n instanceof ta)return function(i,r){if(!CD(r.Ec))throw r.wc(`${i._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${i._methodName}() is not currently supported inside arrays`);const s=i._toFieldTransform(r);s&&r.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(i,r){const s=[];let a=0;for(const o of i){let u=ia(o,r.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}}(n,e)}return function(i,r){if((i=Y(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return iC(r.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const s=pe.fromDate(i);return{timestampValue:Co(r.serializer,s)}}if(i instanceof pe){const s=new pe(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:Co(r.serializer,s)}}if(i instanceof Bn)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof Pt)return{bytesValue:mC(r.serializer,i._byteString)};if(i instanceof be){const s=r.databaseId,a=i.firestore._databaseId;if(!a.isEqual(s))throw r.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:pv(i.firestore._databaseId||r.databaseId,i._key.path)}}if(i instanceof oi)return function(a,o){return{mapValue:{fields:{[rv]:{stringValue:sv},[Io]:{arrayValue:{values:a.toArray().map(c=>{if(typeof c!="number")throw o.wc("VectorValues must only contain numeric values.");return uv(o.serializer,c)})}}}}}}(i,r);throw r.wc(`Unsupported field value: ${Ff(i)}`)}(n,e)}function ND(n,e){const t={};return O1(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Zr(n,(i,r)=>{const s=ia(r,e.Vc(i));s!=null&&(t[i]=s)}),{mapValue:{fields:t}}}function OD(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof pe||n instanceof Bn||n instanceof Pt||n instanceof be||n instanceof ta||n instanceof oi)}function Yv(n,e,t){if(!OD(t)||!m1(t)){const i=Ff(t);throw i==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+i)}}function p_(n,e,t){if((e=Y(e))instanceof Kr)return e._internalPath;if(typeof e=="string")return Wv(n,e);throw lf("Field path arguments must be of type string or ",n,!1,void 0,t)}const W9=new RegExp("[~\\*/\\[\\]]");function Wv(n,e,t){if(e.search(W9)>=0)throw lf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Kr(...e.split("."))._internalPath}catch{throw lf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function lf(n,e,t,i,r){const s=i&&!i.isEmpty(),a=r!==void 0;let o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${i}`),a&&(u+=` in document ${r}`),u+=")"),new M(V.INVALID_ARGUMENT,o+n+u)}function VD(n,e){return n.some(t=>t.isEqual(e))}/**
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
 */class ec{constructor(e,t,i,r,s){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=r,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new be(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new X9(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(am("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class X9 extends ec{data(){return super.data()}}function am(n,e){return typeof e=="string"?Wv(n,e):e instanceof Kr?e._internalPath:e._delegate._internalPath}/**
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
 */function kD(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new M(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Xv{}class zc extends Xv{}function nr(n,e,...t){let i=[];e instanceof Xv&&i.push(e),i=i.concat(t),function(s){const a=s.filter(u=>u instanceof Jv).length,o=s.filter(u=>u instanceof om).length;if(a>1||a>0&&o>0)throw new M(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(i);for(const r of i)n=r._apply(n);return n}class om extends zc{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new om(e,t,i)}_apply(e){const t=this._parse(e);return MD(e._query,t),new jt(e.firestore,e.converter,t_(e._query,t))}_parse(e){const t=na(e.firestore);return function(s,a,o,u,c,d,f){let p;if(c.isKeyField()){if(d==="array-contains"||d==="array-contains-any")throw new M(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${d}' queries on documentId().`);if(d==="in"||d==="not-in"){kA(f,d);const R=[];for(const O of f)R.push(VA(u,s,O));p={arrayValue:{values:R}}}else p=VA(u,s,f)}else d!=="in"&&d!=="not-in"&&d!=="array-contains-any"||kA(f,d),p=PD(o,a,f,d==="in"||d==="not-in");return oe.create(c,d,p)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function J9(n,e,t){const i=e,r=am("where",n);return om._create(r,i,t)}class Jv extends Xv{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Jv(e,t)}_parse(e){const t=this._queryConstraints.map(i=>i._parse(e)).filter(i=>i.getFilters().length>0);return t.length===1?t[0]:ye.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(r,s){let a=r;const o=s.getFlattenedFilters();for(const u of o)MD(a,u),a=t_(a,u)}(e._query,t),new jt(e.firestore,e.converter,t_(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Zv extends zc{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Zv(e,t)}_apply(e){const t=function(r,s,a){if(r.startAt!==null)throw new M(V.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new M(V.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Yu(s,a)}(e._query,this._field,this._direction);return new jt(e.firestore,e.converter,function(r,s){const a=r.explicitOrderBy.concat([s]);return new ji(r.path,r.collectionGroup,a,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)}(e._query,t))}}function Z9(n,e="asc"){const t=e,i=am("orderBy",n);return Zv._create(i,t)}class lm extends zc{constructor(e,t,i){super(),this.type=e,this._limit=t,this._limitType=i}static _create(e,t,i){return new lm(e,t,i)}_apply(e){return new jt(e.firestore,e.converter,Xd(e._query,this._limit,this._limitType))}}function eB(n){return p1("limit",n),lm._create("limit",n,"F")}function tB(n){return p1("limitToLast",n),lm._create("limitToLast",n,"L")}class um extends zc{constructor(e,t,i){super(),this.type=e,this._docOrFields=t,this._inclusive=i}static _create(e,t,i){return new um(e,t,i)}_apply(e){const t=xD(e,this.type,this._docOrFields,this._inclusive);return new jt(e.firestore,e.converter,function(r,s){return new ji(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,s,r.endAt)}(e._query,t))}}function nB(...n){return um._create("startAt",n,!0)}function iB(...n){return um._create("startAfter",n,!1)}class cm extends zc{constructor(e,t,i){super(),this.type=e,this._docOrFields=t,this._inclusive=i}static _create(e,t,i){return new cm(e,t,i)}_apply(e){const t=xD(e,this.type,this._docOrFields,this._inclusive);return new jt(e.firestore,e.converter,function(r,s){return new ji(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,r.startAt,s)}(e._query,t))}}function rB(...n){return cm._create("endBefore",n,!1)}function sB(...n){return cm._create("endAt",n,!0)}function xD(n,e,t,i){if(t[0]=Y(t[0]),t[0]instanceof ec)return function(s,a,o,u,c){if(!u)throw new M(V.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${o}().`);const d=[];for(const f of Za(s))if(f.field.isKeyField())d.push(zs(a,u.key));else{const p=u.data.field(f.field);if(Kf(p))throw new M(V.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+f.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(p===null){const g=f.field.canonicalString();throw new M(V.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${g}' (used as the orderBy) does not exist.`)}d.push(p)}return new jr(d,c)}(n._query,n.firestore._databaseId,e,t[0]._document,i);{const r=na(n.firestore);return function(a,o,u,c,d,f){const p=a.explicitOrderBy;if(d.length>p.length)throw new M(V.INVALID_ARGUMENT,`Too many arguments provided to ${c}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const g=[];for(let R=0;R<d.length;R++){const O=d[R];if(p[R].field.isKeyField()){if(typeof O!="string")throw new M(V.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${c}(), but got a ${typeof O}`);if(!ov(a)&&O.indexOf("/")!==-1)throw new M(V.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${c}() must be a plain document ID, but '${O}' contains a slash.`);const k=a.path.child(ae.fromString(O));if(!q.isDocumentKey(k))throw new M(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${c}() must result in a valid document path, but '${k}' is not because it contains an odd number of segments.`);const w=new q(k);g.push(zs(o,w))}else{const k=PD(u,c,O);g.push(k)}}return new jr(g,f)}(n._query,n.firestore._databaseId,r,e,t,i)}}function VA(n,e,t){if(typeof(t=Y(t))=="string"){if(t==="")throw new M(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!ov(e)&&t.indexOf("/")!==-1)throw new M(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const i=e.path.child(ae.fromString(t));if(!q.isDocumentKey(i))throw new M(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return zs(n,new q(i))}if(t instanceof be)return zs(n,t._key);throw new M(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ff(t)}.`)}function kA(n,e){if(!Array.isArray(n)||n.length===0)throw new M(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function MD(n,e){const t=function(r,s){for(const a of r)for(const o of a.getFlattenedFilters())if(s.indexOf(o.op)>=0)return o.op;return null}(n.filters,function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new M(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new M(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class eE{convertValue(e,t="none"){switch(Fr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Bi(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw G(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const i={};return Zr(e,(r,s)=>{i[r]=this.convertValue(s,t)}),i}convertVectorValue(e){var t,i,r;const s=(r=(i=(t=e.fields)===null||t===void 0?void 0:t[Io].arrayValue)===null||i===void 0?void 0:i.values)===null||r===void 0?void 0:r.map(a=>Oe(a.doubleValue));return new oi(s)}convertGeoPoint(e){return new Bn(Oe(e.latitude),Oe(e.longitude))}convertArray(e,t){return(e.values||[]).map(i=>this.convertValue(i,t))}convertServerTimestamp(e,t){switch(t){case"previous":const i=Qf(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(Ku(e));default:return null}}convertTimestamp(e){const t=Ui(e);return new pe(t.seconds,t.nanos)}convertDocumentKey(e,t){const i=ae.fromString(e);Q(bC(i),9688,{name:e});const r=new zr(i.get(1),i.get(3)),s=new q(i.popFirst(5));return r.isEqual(t)||We(`Document ${s} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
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
 */function hm(n,e,t){let i;return i=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,i}class aB extends eE{constructor(e){super(),this.firestore=e}convertBytes(e){return new Pt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new be(this.firestore,null,t)}}class Ts{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}let Rn=class LD extends ec{constructor(e,t,i,r,s,a){super(e,t,i,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new vu(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const i=this._document.data.field(am("DocumentSnapshot.get",e));if(i!==null)return this._userDataWriter.convertValue(i,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new M(V.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=LD._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Rn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Rn._jsonSchema={type:it("string",Rn._jsonSchemaVersion),bundleSource:it("string","DocumentSnapshot"),bundleName:it("string"),bundle:it("string")};let vu=class extends Rn{data(e={}){return super.data(e)}},zn=class UD{constructor(e,t,i,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Ts(r.hasPendingWrites,r.fromCache),this.query=i}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(i=>{e.call(t,new vu(this._firestore,this._userDataWriter,i.key,i,new Ts(this._snapshot.mutatedKeys.has(i.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new M(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(r,s){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map(o=>{const u=new vu(r._firestore,r._userDataWriter,o.doc.key,o.doc,new Ts(r._snapshot.mutatedKeys.has(o.doc.key),r._snapshot.fromCache),r.query.converter);return o.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter(o=>s||o.type!==3).map(o=>{const u=new vu(r._firestore,r._userDataWriter,o.doc.key,o.doc,new Ts(r._snapshot.mutatedKeys.has(o.doc.key),r._snapshot.fromCache),r.query.converter);let c=-1,d=-1;return o.type!==0&&(c=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),d=a.indexOf(o.doc.key)),{type:oB(o.type),doc:u,oldIndex:c,newIndex:d}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new M(V.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=UD._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Wy.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],i=[],r=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),i.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),r.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function oB(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return G(61501,{type:n})}}function BD(n,e){return n instanceof Rn&&e instanceof Rn?n._firestore===e._firestore&&n._key.isEqual(e._key)&&(n._document===null?e._document===null:n._document.isEqual(e._document))&&n._converter===e._converter:n instanceof zn&&e instanceof zn&&n._firestore===e._firestore&&AD(n.query,e.query)&&n.metadata.isEqual(e.metadata)&&n._snapshot.isEqual(e._snapshot)}/**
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
 */function lB(n){n=de(n,be);const e=de(n.firestore,Je);return gD(kt(e),n._key).then(t=>tE(e,n,t))}zn._jsonSchemaVersion="firestore/querySnapshot/1.0",zn._jsonSchema={type:it("string",zn._jsonSchemaVersion),bundleSource:it("string","QuerySnapshot"),bundleName:it("string"),bundle:it("string")};class ra extends eE{constructor(e){super(),this.firestore=e}convertBytes(e){return new Pt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new be(this.firestore,null,t)}}function uB(n){n=de(n,be);const e=de(n.firestore,Je),t=kt(e),i=new ra(e);return P9(t,n._key).then(r=>new Rn(e,i,n._key,r,new Ts(r!==null&&r.hasLocalMutations,!0),n.converter))}function cB(n){n=de(n,be);const e=de(n.firestore,Je);return gD(kt(e),n._key,{source:"server"}).then(t=>tE(e,n,t))}function hB(n){n=de(n,jt);const e=de(n.firestore,Je),t=kt(e),i=new ra(e);return kD(n._query),_D(t,n._query).then(r=>new zn(e,i,n,r))}function dB(n){n=de(n,jt);const e=de(n.firestore,Je),t=kt(e),i=new ra(e);return N9(t,n._query).then(r=>new zn(e,i,n,r))}function fB(n){n=de(n,jt);const e=de(n.firestore,Je),t=kt(e),i=new ra(e);return _D(t,n._query,{source:"server"}).then(r=>new zn(e,i,n,r))}function xA(n,e,t){n=de(n,be);const i=de(n.firestore,Je),r=hm(n.converter,e,t);return Fc(i,[sm(na(i),"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,xe.none())])}function MA(n,e,t,...i){n=de(n,be);const r=de(n.firestore,Je),s=na(r);let a;return a=typeof(e=Y(e))=="string"||e instanceof Kr?$v(s,"updateDoc",n._key,e,t,i):Qv(s,"updateDoc",n._key,e),Fc(r,[a.toMutation(n._key,xe.exists(!0))])}function mB(n){return Fc(de(n.firestore,Je),[new Xo(n._key,xe.none())])}function pB(n,e){const t=de(n.firestore,Je),i=of(n),r=hm(n.converter,e);return Fc(t,[sm(na(n.firestore),"addDoc",i._key,r,n.converter!==null,{}).toMutation(i._key,xe.exists(!1))]).then(()=>i)}function zD(n,...e){var t,i,r;n=Y(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||m_(e[a])||(s=e[a++]);const o={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(m_(e[a])){const f=e[a];e[a]=(t=f.next)===null||t===void 0?void 0:t.bind(f),e[a+1]=(i=f.error)===null||i===void 0?void 0:i.bind(f),e[a+2]=(r=f.complete)===null||r===void 0?void 0:r.bind(f)}let u,c,d;if(n instanceof be)c=de(n.firestore,Je),d=Yo(n._key.path),u={next:f=>{e[a]&&e[a](tE(c,n,f))},error:e[a+1],complete:e[a+2]};else{const f=de(n,jt);c=de(f.firestore,Je),d=f._query;const p=new ra(c);u={next:g=>{e[a]&&e[a](new zn(c,p,f,g))},error:e[a+1],complete:e[a+2]},kD(n._query)}return function(p,g,R,O){const k=new nm(O),w=new kv(g,k,R);return p.asyncQueue.enqueueAndForget(async()=>Nv(await ko(p),w)),()=>{k.Ou(),p.asyncQueue.enqueueAndForget(async()=>Ov(await ko(p),w))}}(kt(c),d,o,u)}function gB(n,e){return O9(kt(n=de(n,Je)),m_(e)?e:{next:e})}function Fc(n,e){return function(i,r){const s=new It;return i.asyncQueue.enqueueAndForget(async()=>s9(await qv(i),r,s)),s.promise}(kt(n),e)}function tE(n,e,t){const i=t.docs.get(e._key),r=new ra(n);return new Rn(n,r,e._key,i,new Ts(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */const _B={maxAttempts:5};/**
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
 */let yB=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=na(e)}set(e,t,i){this._verifyNotCommitted();const r=yr(e,this._firestore),s=hm(r.converter,t,i),a=sm(this._dataReader,"WriteBatch.set",r._key,s,r.converter!==null,i);return this._mutations.push(a.toMutation(r._key,xe.none())),this}update(e,t,i,...r){this._verifyNotCommitted();const s=yr(e,this._firestore);let a;return a=typeof(t=Y(t))=="string"||t instanceof Kr?$v(this._dataReader,"WriteBatch.update",s._key,t,i,r):Qv(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,xe.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=yr(e,this._firestore);return this._mutations=this._mutations.concat(new Xo(t._key,xe.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new M(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function yr(n,e){if((n=Y(n)).firestore!==e)throw new M(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */class vB{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=na(e)}get(e){const t=yr(e,this._firestore),i=new aB(this._firestore);return this._transaction.lookup([t._key]).then(r=>{if(!r||r.length!==1)return G(24041);const s=r[0];if(s.isFoundDocument())return new ec(this._firestore,i,s.key,s,t.converter);if(s.isNoDocument())return new ec(this._firestore,i,t._key,null,t.converter);throw G(18433,{doc:s})})}set(e,t,i){const r=yr(e,this._firestore),s=hm(r.converter,t,i),a=sm(this._dataReader,"Transaction.set",r._key,s,r.converter!==null,i);return this._transaction.set(r._key,a),this}update(e,t,i,...r){const s=yr(e,this._firestore);let a;return a=typeof(t=Y(t))=="string"||t instanceof Kr?$v(this._dataReader,"Transaction.update",s._key,t,i,r):Qv(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){const t=yr(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */let EB=class extends vB{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=yr(e,this._firestore),i=new ra(this._firestore);return super.get(e).then(r=>new Rn(this._firestore,i,t._key,r._document,new Ts(!1,!1),t.converter))}};function TB(n,e,t){n=de(n,Je);const i=Object.assign(Object.assign({},_B),t);return function(s){if(s.maxAttempts<1)throw new M(V.INVALID_ARGUMENT,"Max attempts must be at least 1")}(i),function(s,a,o){const u=new It;return s.asyncQueue.enqueueAndForget(async()=>{const c=await R9(s);new b9(s.asyncQueue,c,o,a,u).zu()}),u.promise}(kt(n),r=>e(new EB(n,r)),i)}/**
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
 */function wB(){return new Bc("deleteField")}function IB(){return new jv("serverTimestamp")}function AB(...n){return new Hv("arrayUnion",n)}function bB(...n){return new Gv("arrayRemove",n)}function SB(n){return new Kv("increment",n)}(function(e,t=!0){(function(r){$o=r})(Yr),Ur(new li("firestore",(i,{instanceIdentifier:r,options:s})=>{const a=i.getProvider("app").getImmediate(),o=new Je(new EU(i.getProvider("auth-internal")),new IU(a,i.getProvider("app-check-internal")),function(c,d){if(!Object.prototype.hasOwnProperty.apply(c.options,["projectId"]))throw new M(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new zr(c.options.projectId,d)}(a,r),a);return s=Object.assign({useFetchStreams:t},s),o._setSettings(s),o},"PUBLIC").setMultipleInstances(!0)),Un(hI,dI,e),Un(hI,dI,"esm2017")})();const RB="@firebase/firestore-compat",CB="0.3.53";/**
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
 */function nE(n,e){if(e===void 0)return{merge:!1};if(e.mergeFields!==void 0&&e.merge!==void 0)throw new M("invalid-argument",`Invalid options passed to function ${n}(): You cannot specify both "merge" and "mergeFields".`);return e}/**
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
 */function LA(){if(typeof Uint8Array>"u")throw new M("unimplemented","Uint8Arrays are not available in this environment.")}function UA(){if(!i6())throw new M("unimplemented","Blobs are unavailable in Firestore in this environment.")}class tc{constructor(e){this._delegate=e}static fromBase64String(e){return UA(),new tc(Pt.fromBase64String(e))}static fromUint8Array(e){return LA(),new tc(Pt.fromUint8Array(e))}toBase64(){return UA(),this._delegate.toBase64()}toUint8Array(){return LA(),this._delegate.toUint8Array()}isEqual(e){return this._delegate.isEqual(e._delegate)}toString(){return"Blob(base64: "+this.toBase64()+")"}}/**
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
 */function g_(n){return DB(n,["next","error","complete"])}function DB(n,e){if(typeof n!="object"||n===null)return!1;const t=n;for(const i of e)if(i in t&&typeof t[i]=="function")return!0;return!1}/**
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
 */class PB{enableIndexedDbPersistence(e,t){return B9(e._delegate,{forceOwnership:t})}enableMultiTabIndexedDbPersistence(e){return z9(e._delegate)}clearIndexedDbPersistence(e){return F9(e._delegate)}}class FD{constructor(e,t,i){this._delegate=t,this._persistenceProvider=i,this.INTERNAL={delete:()=>this.terminate()},e instanceof zr||(this._appCompat=e)}get _databaseId(){return this._delegate._databaseId}settings(e){const t=this._delegate._getSettings();!e.merge&&t.host!==e.host&&pn("You are overriding the original host. If you did not intend to override your settings, use {merge: true}."),e.merge&&(e=Object.assign(Object.assign({},t),e),delete e.merge),this._delegate._setSettings(e)}useEmulator(e,t,i={}){x9(this._delegate,e,t,i)}enableNetwork(){return j9(this._delegate)}disableNetwork(){return H9(this._delegate)}enablePersistence(e){let t=!1,i=!1;return e&&(t=!!e.synchronizeTabs,i=!!e.experimentalForceOwningTab,f1("synchronizeTabs",t,"experimentalForceOwningTab",i)),t?this._persistenceProvider.enableMultiTabIndexedDbPersistence(this):this._persistenceProvider.enableIndexedDbPersistence(this,i)}clearPersistence(){return this._persistenceProvider.clearIndexedDbPersistence(this)}terminate(){return this._appCompat&&(this._appCompat._removeServiceInstance("firestore-compat"),this._appCompat._removeServiceInstance("firestore")),this._delegate._delete()}waitForPendingWrites(){return q9(this._delegate)}onSnapshotsInSync(e){return gB(this._delegate,e)}get app(){if(!this._appCompat)throw new M("failed-precondition","Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._appCompat}collection(e){try{return new xo(this,wD(this._delegate,e))}catch(t){throw Ut(t,"collection()","Firestore.collection()")}}doc(e){try{return new bn(this,of(this._delegate,e))}catch(t){throw Ut(t,"doc()","Firestore.doc()")}}collectionGroup(e){try{return new Lt(this,M9(this._delegate,e))}catch(t){throw Ut(t,"collectionGroup()","Firestore.collectionGroup()")}}runTransaction(e){return TB(this._delegate,t=>e(new qD(this,t)))}batch(){return kt(this._delegate),new jD(new yB(this._delegate,e=>Fc(this._delegate,e)))}loadBundle(e){return G9(this._delegate,e)}namedQuery(e){return K9(this._delegate,e).then(t=>t?new Lt(this,t):null)}}class dm extends eE{constructor(e){super(),this.firestore=e}convertBytes(e){return new tc(new Pt(e))}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return bn.forKey(t,this.firestore,null)}}function NB(n){gU(n)}class qD{constructor(e,t){this._firestore=e,this._delegate=t,this._userDataWriter=new dm(e)}get(e){const t=ws(e);return this._delegate.get(t).then(i=>new nc(this._firestore,new Rn(this._firestore._delegate,this._userDataWriter,i._key,i._document,i.metadata,t.converter)))}set(e,t,i){const r=ws(e);return i?(nE("Transaction.set",i),this._delegate.set(r,t,i)):this._delegate.set(r,t),this}update(e,t,i,...r){const s=ws(e);return arguments.length===2?this._delegate.update(s,t):this._delegate.update(s,t,i,...r),this}delete(e){const t=ws(e);return this._delegate.delete(t),this}}class jD{constructor(e){this._delegate=e}set(e,t,i){const r=ws(e);return i?(nE("WriteBatch.set",i),this._delegate.set(r,t,i)):this._delegate.set(r,t),this}update(e,t,i,...r){const s=ws(e);return arguments.length===2?this._delegate.update(s,t):this._delegate.update(s,t,i,...r),this}delete(e){const t=ws(e);return this._delegate.delete(t),this}commit(){return this._delegate.commit()}}class $s{constructor(e,t,i){this._firestore=e,this._userDataWriter=t,this._delegate=i}fromFirestore(e,t){const i=new vu(this._firestore._delegate,this._userDataWriter,e._key,e._document,e.metadata,null);return this._delegate.fromFirestore(new ic(this._firestore,i),t??{})}toFirestore(e,t){return t?this._delegate.toFirestore(e,t):this._delegate.toFirestore(e)}static getInstance(e,t){const i=$s.INSTANCES;let r=i.get(e);r||(r=new WeakMap,i.set(e,r));let s=r.get(t);return s||(s=new $s(e,new dm(e),t),r.set(t,s)),s}}$s.INSTANCES=new WeakMap;class bn{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new dm(e)}static forPath(e,t,i){if(e.length%2!==0)throw new M("invalid-argument",`Invalid document reference. Document references must have an even number of segments, but ${e.canonicalString()} has ${e.length}`);return new bn(t,new be(t._delegate,i,new q(e)))}static forKey(e,t,i){return new bn(t,new be(t._delegate,i,e))}get id(){return this._delegate.id}get parent(){return new xo(this.firestore,this._delegate.parent)}get path(){return this._delegate.path}collection(e){try{return new xo(this.firestore,wD(this._delegate,e))}catch(t){throw Ut(t,"collection()","DocumentReference.collection()")}}isEqual(e){return e=Y(e),e instanceof be?ID(this._delegate,e):!1}set(e,t){t=nE("DocumentReference.set",t);try{return t?xA(this._delegate,e,t):xA(this._delegate,e)}catch(i){throw Ut(i,"setDoc()","DocumentReference.set()")}}update(e,t,...i){try{return arguments.length===1?MA(this._delegate,e):MA(this._delegate,e,t,...i)}catch(r){throw Ut(r,"updateDoc()","DocumentReference.update()")}}delete(){return mB(this._delegate)}onSnapshot(...e){const t=HD(e),i=GD(e,r=>new nc(this.firestore,new Rn(this.firestore._delegate,this._userDataWriter,r._key,r._document,r.metadata,this._delegate.converter)));return zD(this._delegate,t,i)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=uB(this._delegate):(e==null?void 0:e.source)==="server"?t=cB(this._delegate):t=lB(this._delegate),t.then(i=>new nc(this.firestore,new Rn(this.firestore._delegate,this._userDataWriter,i._key,i._document,i.metadata,this._delegate.converter)))}withConverter(e){return new bn(this.firestore,e?this._delegate.withConverter($s.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function Ut(n,e,t){return n.message=n.message.replace(e,t),n}function HD(n){for(const e of n)if(typeof e=="object"&&!g_(e))return e;return{}}function GD(n,e){var t,i;let r;return g_(n[0])?r=n[0]:g_(n[1])?r=n[1]:typeof n[0]=="function"?r={next:n[0],error:n[1],complete:n[2]}:r={next:n[1],error:n[2],complete:n[3]},{next:s=>{r.next&&r.next(e(s))},error:(t=r.error)===null||t===void 0?void 0:t.bind(r),complete:(i=r.complete)===null||i===void 0?void 0:i.bind(r)}}class nc{constructor(e,t){this._firestore=e,this._delegate=t}get ref(){return new bn(this._firestore,this._delegate.ref)}get id(){return this._delegate.id}get metadata(){return this._delegate.metadata}get exists(){return this._delegate.exists()}data(e){return this._delegate.data(e)}get(e,t){return this._delegate.get(e,t)}isEqual(e){return BD(this._delegate,e._delegate)}}class ic extends nc{data(e){const t=this._delegate.data(e);return this._delegate._converter||_U(t!==void 0,"Document in a QueryDocumentSnapshot should exist"),t}}class Lt{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new dm(e)}where(e,t,i){try{return new Lt(this.firestore,nr(this._delegate,J9(e,t,i)))}catch(r){throw Ut(r,/(orderBy|where)\(\)/,"Query.$1()")}}orderBy(e,t){try{return new Lt(this.firestore,nr(this._delegate,Z9(e,t)))}catch(i){throw Ut(i,/(orderBy|where)\(\)/,"Query.$1()")}}limit(e){try{return new Lt(this.firestore,nr(this._delegate,eB(e)))}catch(t){throw Ut(t,"limit()","Query.limit()")}}limitToLast(e){try{return new Lt(this.firestore,nr(this._delegate,tB(e)))}catch(t){throw Ut(t,"limitToLast()","Query.limitToLast()")}}startAt(...e){try{return new Lt(this.firestore,nr(this._delegate,nB(...e)))}catch(t){throw Ut(t,"startAt()","Query.startAt()")}}startAfter(...e){try{return new Lt(this.firestore,nr(this._delegate,iB(...e)))}catch(t){throw Ut(t,"startAfter()","Query.startAfter()")}}endBefore(...e){try{return new Lt(this.firestore,nr(this._delegate,rB(...e)))}catch(t){throw Ut(t,"endBefore()","Query.endBefore()")}}endAt(...e){try{return new Lt(this.firestore,nr(this._delegate,sB(...e)))}catch(t){throw Ut(t,"endAt()","Query.endAt()")}}isEqual(e){return AD(this._delegate,e._delegate)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=dB(this._delegate):(e==null?void 0:e.source)==="server"?t=fB(this._delegate):t=hB(this._delegate),t.then(i=>new __(this.firestore,new zn(this.firestore._delegate,this._userDataWriter,this._delegate,i._snapshot)))}onSnapshot(...e){const t=HD(e),i=GD(e,r=>new __(this.firestore,new zn(this.firestore._delegate,this._userDataWriter,this._delegate,r._snapshot)));return zD(this._delegate,t,i)}withConverter(e){return new Lt(this.firestore,e?this._delegate.withConverter($s.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}class OB{constructor(e,t){this._firestore=e,this._delegate=t}get type(){return this._delegate.type}get doc(){return new ic(this._firestore,this._delegate.doc)}get oldIndex(){return this._delegate.oldIndex}get newIndex(){return this._delegate.newIndex}}class __{constructor(e,t){this._firestore=e,this._delegate=t}get query(){return new Lt(this._firestore,this._delegate.query)}get metadata(){return this._delegate.metadata}get size(){return this._delegate.size}get empty(){return this._delegate.empty}get docs(){return this._delegate.docs.map(e=>new ic(this._firestore,e))}docChanges(e){return this._delegate.docChanges(e).map(t=>new OB(this._firestore,t))}forEach(e,t){this._delegate.forEach(i=>{e.call(t,new ic(this._firestore,i))})}isEqual(e){return BD(this._delegate,e._delegate)}}class xo extends Lt{constructor(e,t){super(e,t),this.firestore=e,this._delegate=t}get id(){return this._delegate.id}get path(){return this._delegate.path}get parent(){const e=this._delegate.parent;return e?new bn(this.firestore,e):null}doc(e){try{return e===void 0?new bn(this.firestore,of(this._delegate)):new bn(this.firestore,of(this._delegate,e))}catch(t){throw Ut(t,"doc()","CollectionReference.doc()")}}add(e){return pB(this._delegate,e).then(t=>new bn(this.firestore,t))}isEqual(e){return ID(this._delegate,e._delegate)}withConverter(e){return new xo(this.firestore,e?this._delegate.withConverter($s.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function ws(n){return de(n,be)}/**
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
 */class iE{constructor(...e){this._delegate=new Kr(...e)}static documentId(){return new iE(ke.keyField().canonicalString())}isEqual(e){return e=Y(e),e instanceof Kr?this._delegate._internalPath.isEqual(e._internalPath):!1}}/**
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
 */class ys{static serverTimestamp(){const e=IB();return e._methodName="FieldValue.serverTimestamp",new ys(e)}static delete(){const e=wB();return e._methodName="FieldValue.delete",new ys(e)}static arrayUnion(...e){const t=AB(...e);return t._methodName="FieldValue.arrayUnion",new ys(t)}static arrayRemove(...e){const t=bB(...e);return t._methodName="FieldValue.arrayRemove",new ys(t)}static increment(e){const t=SB(e);return t._methodName="FieldValue.increment",new ys(t)}constructor(e){this._delegate=e}isEqual(e){return this._delegate.isEqual(e._delegate)}}/**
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
 */const VB={Firestore:FD,GeoPoint:Bn,Timestamp:pe,Blob:tc,Transaction:qD,WriteBatch:jD,DocumentReference:bn,DocumentSnapshot:nc,Query:Lt,QueryDocumentSnapshot:ic,QuerySnapshot:__,CollectionReference:xo,FieldPath:iE,FieldValue:ys,setLogLevel:NB,CACHE_SIZE_UNLIMITED:U9};function kB(n,e){n.INTERNAL.registerComponent(new li("firestore-compat",t=>{const i=t.getProvider("app-compat").getImmediate(),r=t.getProvider("firestore").getImmediate();return e(i,r)},"PUBLIC").setServiceProps(Object.assign({},VB)))}/**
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
 */function xB(n){kB(n,(e,t)=>new FD(e,t,new PB)),n.registerVersion(RB,CB)}xB(xn);function MB(){var r;const n=(r=xn.firestore.DocumentSnapshot)==null?void 0:r.prototype,e=n&&Object.getOwnPropertyDescriptor(n,"exists");if(!(e!=null&&e.get)||e.__sm)return;const t=e.get,i={configurable:!0,get(){const s=t.call(this);return()=>s}};i.__sm=!0,Object.defineProperty(n,"exists",i)}function LB(n){if(xn.apps.length)return;xn.initializeApp(n),MB();const e=xn.firestore();try{e.settings({ignoreUndefinedProperties:!0,merge:!0})}catch{}e.enablePersistence({synchronizeTabs:!0}).catch(()=>{}),xn.auth().setPersistence(xn.auth.Auth.Persistence.LOCAL).catch(()=>{})}const KD=document.getElementById("boot"),UB=n=>{const e=KD.querySelector("p");e&&(e.textContent=n)},BB=n=>n;async function zB(){const n=await FB();return n?BB(n):null}async function FB(){for(const n of["/__/firebase/init.json","/app/firebase-config.json"])try{const e=await fetch(n,{cache:"no-cache"});if(e.ok){const t=await e.json();if(t!=null&&t.apiKey){try{localStorage.setItem("sm.cfg",JSON.stringify(t))}catch{}return t}}}catch{}try{const n=JSON.parse(localStorage.getItem("sm.cfg")??"null");if(n!=null&&n.apiKey)return n}catch{}return null}let y_=null;document.addEventListener("touchend",n=>{y_={t:Date.now(),el:n.target}},!0);document.addEventListener("click",n=>{var r,s;const e=y_;if(!e||Date.now()-e.t>600)return;const t=e.el,i=n.target;t&&i&&(t===i||(r=t.contains)!=null&&r.call(t,i)||(s=i.contains)!=null&&s.call(i,t))||(n.stopPropagation(),n.preventDefault(),y_=null)},!0);let ar=null;const uf=new Set;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ar=n,uf.forEach(e=>e())});window.addEventListener("appinstalled",()=>{ar=null,uf.forEach(n=>n())});const rd=()=>{var n;return((n=window.matchMedia)==null?void 0:n.call(window,"(display-mode: standalone)").matches)||navigator.standalone===!0};function qB(){const[,n]=Ni.useState(0);Ni.useEffect(()=>{const t=()=>n(i=>i+1);return uf.add(t),()=>{uf.delete(t)}},[]);const e=/iPhone|iPad/.test(navigator.userAgent)&&!rd();return{can:!!ar&&!rd(),ios:e,manual:!ar&&!e&&!rd(),install:async()=>{ar&&(ar.prompt(),await ar.userChoice.catch(()=>null),ar=null,n(t=>t+1))}}}const yn={ink:"#1F2933",accent:"#1E7F55",muted:"#5B6470",bg:"#E8EFEB"},BA=({size:n=30})=>ue.jsx("img",{src:"/app/icon-192.png",alt:"",width:n,height:n,style:{borderRadius:n*.28}}),sd={border:0,borderRadius:12,padding:"9px 16px",fontSize:14,cursor:"pointer",fontFamily:"system-ui",fontWeight:800},v_=()=>rd()||window.matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<720;function jB(){const n=v_()&&window.innerWidth>screen.width*1.2?window.innerWidth/screen.width:1,e=document.getElementById("root");e&&(e.style.zoom=n===1?"":String(n),e.style.width=n===1?"":`${window.innerWidth/n}px`,e.style.height=n===1?"":`${window.innerHeight/n}px`)}function HB(){const n="(min-width: 720px)",[e,t]=Ni.useState(()=>window.matchMedia(n).matches&&!v_());return Ni.useEffect(()=>{const i=window.matchMedia(n),r=()=>{t(i.matches&&!v_()),jB()};return r(),i.addEventListener("change",r),window.addEventListener("resize",r),()=>{i.removeEventListener("change",r),window.removeEventListener("resize",r)}},[]),e}function GB({ios:n,onClose:e}){const t=n?[["Tap Share","The square with an arrow, at the bottom of Safari"],['Tap "Add to Home Screen"',"Scroll down the list if you don't see it"],['Tap "Add"',"The app icon comes on your Home screen"]]:[["Tap ⋮","At the top right of Chrome"],['Tap "Add to Home screen"','Or "Install app"'],['Tap "Install"',"The app icon comes on your Home screen"]];return ue.jsx("div",{role:"dialog","aria-label":"Install web app",style:{position:"fixed",inset:0,zIndex:100,display:"flex",flexDirection:"column",justifyContent:"flex-end",background:"rgba(31,41,51,.45)"},onClick:e,children:ue.jsxs("div",{onClick:i=>i.stopPropagation(),style:{background:"#fff",borderRadius:"22px 22px 0 0",padding:"18px 20px calc(22px + env(safe-area-inset-bottom))",display:"flex",flexDirection:"column",gap:14},children:[ue.jsx("div",{style:{width:40,height:4,borderRadius:2,background:"#D6D3CB",alignSelf:"center"}}),ue.jsx("b",{style:{fontSize:18,color:yn.ink,fontFamily:"system-ui",fontWeight:800},children:"Install web app"}),t.map(([i,r],s)=>ue.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[ue.jsx("span",{style:{width:34,height:34,flex:"none",borderRadius:17,background:yn.accent,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800},children:s+1}),ue.jsxs("div",{children:[ue.jsx("div",{style:{fontSize:15,color:yn.ink,fontFamily:"system-ui",fontWeight:700},children:i}),ue.jsx("div",{style:{fontSize:12.5,color:yn.muted},children:r})]})]},i)),ue.jsxs("div",{style:{fontSize:12.5,color:"#5C3300",background:"#FEF1DB",borderRadius:12,padding:10},children:["Doesn't work? Use a normal ",n?"Safari":"Chrome"," tab: not Incognito, and not inside WhatsApp or Instagram."]}),ue.jsx("button",{style:{...sd,background:yn.accent,color:"#fff",minHeight:48,fontSize:15},onClick:e,children:"OK"})]})})}function KB({App:n}){const e=HB(),t=qB(),[i,r]=Ni.useState(()=>{try{const c=Number(localStorage.getItem("sm-install-hidden-until")??0);return Date.now()<c}catch{return!1}}),[s,a]=Ni.useState(!1),o=ue.jsx(n,{}),u=ue.jsx("div",{id:"gx-modals",style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:50}});if(!e){const c=!i&&(t.can||t.ios||t.manual);return ue.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",background:"#F4F6F5"},children:[ue.jsxs("div",{style:{flex:1,minHeight:0,display:"flex",position:"relative",overflowY:"auto"},children:[o,u]}),c?ue.jsxs("div",{role:"region","aria-label":"Install web app",style:{display:"flex",alignItems:"center",gap:10,padding:"10px 12px calc(10px + env(safe-area-inset-bottom))",background:yn.ink},children:[ue.jsx(BA,{size:34}),ue.jsx("b",{style:{flex:1,minWidth:0,fontFamily:"system-ui",fontWeight:800,fontSize:15,color:"#fff"},children:"Install web app"}),ue.jsx("button",{style:{...sd,background:yn.accent,color:"#fff",minHeight:40,padding:"0 18px"},onClick:t.can?t.install:()=>a(!0),children:"Install"}),ue.jsx("button",{"aria-label":"Close",style:{...sd,background:"transparent",color:"#C7C4BC",padding:6,fontSize:20},onClick:()=>{r(!0);try{localStorage.setItem("sm-install-hidden-until",String(Date.now()+14*864e5))}catch{}},children:"×"})]}):null,s?ue.jsx(GB,{ios:t.ios,onClose:()=>a(!1)}):null]})}return ue.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",background:yn.bg},children:[ue.jsxs("header",{style:{position:"relative",display:"flex",alignItems:"center",gap:10,padding:"10px 22px",background:"#fff",borderBottom:"1px solid #E4E2DC"},children:[ue.jsxs("a",{href:"/",style:{display:"flex",alignItems:"center",gap:10,textDecoration:"none"},children:[ue.jsx(BA,{}),ue.jsxs("b",{style:{fontSize:17,color:yn.ink,fontFamily:"system-ui",fontWeight:800},children:["Split",ue.jsx("span",{style:{color:yn.accent},children:"Mitra"})]})]}),ue.jsx("span",{style:{flex:1}}),t.can||t.manual?ue.jsx("button",{style:{...sd,background:yn.ink,color:"#fff"},onClick:t.can?t.install:()=>a(c=>!c),children:"⤓ Install web app"}):null,s&&!t.can?ue.jsx("div",{role:"note",style:{position:"absolute",top:62,right:22,zIndex:60,maxWidth:300,background:"#fff",borderRadius:14,padding:"12px 14px",boxShadow:"0 10px 30px rgba(31,41,51,.18)",fontSize:13.5,color:yn.ink,lineHeight:1.45},children:'Click the install icon at the right end of the address bar, or open the browser menu ⋮ and choose "Install SplitMitra" (Chrome, Edge).'}):null]}),ue.jsx("main",{style:{flex:1,minHeight:0,display:"flex",justifyContent:"center",padding:"18px 0"},children:ue.jsxs("div",{style:{width:460,maxWidth:"100%",display:"flex",position:"relative",borderRadius:26,overflow:"hidden",boxShadow:"0 18px 50px rgba(31,41,51,.18)",background:"#F4F6F5"},children:[o,u]})})]})}(async()=>{const n=await zB();if(!n){UB("The web app is not switched on yet: register a Web app in the Firebase console (Project settings → Your apps → Add app → Web).");return}LB(n);const{default:e}=await RP(async()=>{const{default:t}=await import("./App-DoZuKM0y.js");return{default:t}},[]);AV.createRoot(document.getElementById("root")).render(ue.jsx(KB,{App:e})),setTimeout(()=>KD.remove(),50),"serviceWorker"in navigator&&location.hostname!=="localhost"&&navigator.serviceWorker.register("/app/sw.js",{scope:"/app"}).catch(()=>{})})();export{YB as R,$B as a,WP as b,AV as c,QB as d,xn as f,CP as g,ue as j,Ni as r};
