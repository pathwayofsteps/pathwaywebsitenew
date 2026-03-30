(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=r(a);fetch(a.href,i)}})();var no={exports:{}},ua={},ao={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tn=Symbol.for("react.element"),kc=Symbol.for("react.portal"),jc=Symbol.for("react.fragment"),Nc=Symbol.for("react.strict_mode"),Sc=Symbol.for("react.profiler"),Ec=Symbol.for("react.provider"),Cc=Symbol.for("react.context"),Pc=Symbol.for("react.forward_ref"),_c=Symbol.for("react.suspense"),Lc=Symbol.for("react.memo"),zc=Symbol.for("react.lazy"),Gl=Symbol.iterator;function Tc(e){return e===null||typeof e!="object"?null:(e=Gl&&e[Gl]||e["@@iterator"],typeof e=="function"?e:null)}var io={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lo=Object.assign,so={};function cr(e,t,r){this.props=e,this.context=t,this.refs=so,this.updater=r||io}cr.prototype.isReactComponent={};cr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};cr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function oo(){}oo.prototype=cr.prototype;function Ki(e,t,r){this.props=e,this.context=t,this.refs=so,this.updater=r||io}var Xi=Ki.prototype=new oo;Xi.constructor=Ki;lo(Xi,cr.prototype);Xi.isPureReactComponent=!0;var Yl=Array.isArray,uo=Object.prototype.hasOwnProperty,Zi={current:null},co={key:!0,ref:!0,__self:!0,__source:!0};function po(e,t,r){var n,a={},i=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)uo.call(t,n)&&!co.hasOwnProperty(n)&&(a[n]=t[n]);var o=arguments.length-2;if(o===1)a.children=r;else if(1<o){for(var u=Array(o),d=0;d<o;d++)u[d]=arguments[d+2];a.children=u}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)a[n]===void 0&&(a[n]=o[n]);return{$$typeof:tn,type:e,key:i,ref:s,props:a,_owner:Zi.current}}function Mc(e,t){return{$$typeof:tn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function qi(e){return typeof e=="object"&&e!==null&&e.$$typeof===tn}function Oc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Kl=/\/+/g;function _a(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Oc(""+e.key):t.toString(36)}function Cn(e,t,r,n,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case tn:case kc:s=!0}}if(s)return s=e,a=a(s),e=n===""?"."+_a(s,0):n,Yl(a)?(r="",e!=null&&(r=e.replace(Kl,"$&/")+"/"),Cn(a,t,r,"",function(d){return d})):a!=null&&(qi(a)&&(a=Mc(a,r+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(Kl,"$&/")+"/")+e)),t.push(a)),1;if(s=0,n=n===""?".":n+":",Yl(e))for(var o=0;o<e.length;o++){i=e[o];var u=n+_a(i,o);s+=Cn(i,t,r,u,a)}else if(u=Tc(e),typeof u=="function")for(e=u.call(e),o=0;!(i=e.next()).done;)i=i.value,u=n+_a(i,o++),s+=Cn(i,t,r,u,a);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function un(e,t,r){if(e==null)return e;var n=[],a=0;return Cn(e,n,"","",function(i){return t.call(r,i,a++)}),n}function Ic(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue={current:null},Pn={transition:null},Rc={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:Pn,ReactCurrentOwner:Zi};function ho(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:un,forEach:function(e,t,r){un(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return un(e,function(){t++}),t},toArray:function(e){return un(e,function(t){return t})||[]},only:function(e){if(!qi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=cr;z.Fragment=jc;z.Profiler=Sc;z.PureComponent=Ki;z.StrictMode=Nc;z.Suspense=_c;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rc;z.act=ho;z.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=lo({},e.props),a=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=Zi.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in t)uo.call(t,u)&&!co.hasOwnProperty(u)&&(n[u]=t[u]===void 0&&o!==void 0?o[u]:t[u])}var u=arguments.length-2;if(u===1)n.children=r;else if(1<u){o=Array(u);for(var d=0;d<u;d++)o[d]=arguments[d+2];n.children=o}return{$$typeof:tn,type:e.type,key:a,ref:i,props:n,_owner:s}};z.createContext=function(e){return e={$$typeof:Cc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ec,_context:e},e.Consumer=e};z.createElement=po;z.createFactory=function(e){var t=po.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:Pc,render:e}};z.isValidElement=qi;z.lazy=function(e){return{$$typeof:zc,_payload:{_status:-1,_result:e},_init:Ic}};z.memo=function(e,t){return{$$typeof:Lc,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=Pn.transition;Pn.transition={};try{e()}finally{Pn.transition=t}};z.unstable_act=ho;z.useCallback=function(e,t){return ue.current.useCallback(e,t)};z.useContext=function(e){return ue.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return ue.current.useDeferredValue(e)};z.useEffect=function(e,t){return ue.current.useEffect(e,t)};z.useId=function(){return ue.current.useId()};z.useImperativeHandle=function(e,t,r){return ue.current.useImperativeHandle(e,t,r)};z.useInsertionEffect=function(e,t){return ue.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return ue.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return ue.current.useMemo(e,t)};z.useReducer=function(e,t,r){return ue.current.useReducer(e,t,r)};z.useRef=function(e){return ue.current.useRef(e)};z.useState=function(e){return ue.current.useState(e)};z.useSyncExternalStore=function(e,t,r){return ue.current.useSyncExternalStore(e,t,r)};z.useTransition=function(){return ue.current.useTransition()};z.version="18.3.1";ao.exports=z;var Ue=ao.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fc=Ue,Dc=Symbol.for("react.element"),Hc=Symbol.for("react.fragment"),bc=Object.prototype.hasOwnProperty,Ac=Fc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Uc={key:!0,ref:!0,__self:!0,__source:!0};function fo(e,t,r){var n,a={},i=null,s=null;r!==void 0&&(i=""+r),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)bc.call(t,n)&&!Uc.hasOwnProperty(n)&&(a[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)a[n]===void 0&&(a[n]=t[n]);return{$$typeof:Dc,type:e,key:i,ref:s,props:a,_owner:Ac.current}}ua.Fragment=Hc;ua.jsx=fo;ua.jsxs=fo;no.exports=ua;var l=no.exports,mo={exports:{}},je={},go={exports:{}},yo={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(S,_){var L=S.length;S.push(_);e:for(;0<L;){var V=L-1>>>1,X=S[V];if(0<a(X,_))S[V]=_,S[L]=X,L=V;else break e}}function r(S){return S.length===0?null:S[0]}function n(S){if(S.length===0)return null;var _=S[0],L=S.pop();if(L!==_){S[0]=L;e:for(var V=0,X=S.length,sn=X>>>1;V<sn;){var xt=2*(V+1)-1,Pa=S[xt],kt=xt+1,on=S[kt];if(0>a(Pa,L))kt<X&&0>a(on,Pa)?(S[V]=on,S[kt]=L,V=kt):(S[V]=Pa,S[xt]=L,V=xt);else if(kt<X&&0>a(on,L))S[V]=on,S[kt]=L,V=kt;else break e}}return _}function a(S,_){var L=S.sortIndex-_.sortIndex;return L!==0?L:S.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var u=[],d=[],g=1,m=null,f=3,w=!1,x=!1,k=!1,H=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(S){for(var _=r(d);_!==null;){if(_.callback===null)n(d);else if(_.startTime<=S)n(d),_.sortIndex=_.expirationTime,t(u,_);else break;_=r(d)}}function y(S){if(k=!1,h(S),!x)if(r(u)!==null)x=!0,Ea(N);else{var _=r(d);_!==null&&Ca(y,_.startTime-S)}}function N(S,_){x=!1,k&&(k=!1,p(P),P=-1),w=!0;var L=f;try{for(h(_),m=r(u);m!==null&&(!(m.expirationTime>_)||S&&!ze());){var V=m.callback;if(typeof V=="function"){m.callback=null,f=m.priorityLevel;var X=V(m.expirationTime<=_);_=e.unstable_now(),typeof X=="function"?m.callback=X:m===r(u)&&n(u),h(_)}else n(u);m=r(u)}if(m!==null)var sn=!0;else{var xt=r(d);xt!==null&&Ca(y,xt.startTime-_),sn=!1}return sn}finally{m=null,f=L,w=!1}}var E=!1,C=null,P=-1,B=5,T=-1;function ze(){return!(e.unstable_now()-T<B)}function fr(){if(C!==null){var S=e.unstable_now();T=S;var _=!0;try{_=C(!0,S)}finally{_?mr():(E=!1,C=null)}}else E=!1}var mr;if(typeof c=="function")mr=function(){c(fr)};else if(typeof MessageChannel<"u"){var Ql=new MessageChannel,xc=Ql.port2;Ql.port1.onmessage=fr,mr=function(){xc.postMessage(null)}}else mr=function(){H(fr,0)};function Ea(S){C=S,E||(E=!0,mr())}function Ca(S,_){P=H(function(){S(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(S){S.callback=null},e.unstable_continueExecution=function(){x||w||(x=!0,Ea(N))},e.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<S?Math.floor(1e3/S):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return r(u)},e.unstable_next=function(S){switch(f){case 1:case 2:case 3:var _=3;break;default:_=f}var L=f;f=_;try{return S()}finally{f=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(S,_){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var L=f;f=S;try{return _()}finally{f=L}},e.unstable_scheduleCallback=function(S,_,L){var V=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?V+L:V):L=V,S){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=L+X,S={id:g++,callback:_,priorityLevel:S,startTime:L,expirationTime:X,sortIndex:-1},L>V?(S.sortIndex=L,t(d,S),r(u)===null&&S===r(d)&&(k?(p(P),P=-1):k=!0,Ca(y,L-V))):(S.sortIndex=X,t(u,S),x||w||(x=!0,Ea(N))),S},e.unstable_shouldYield=ze,e.unstable_wrapCallback=function(S){var _=f;return function(){var L=f;f=_;try{return S.apply(this,arguments)}finally{f=L}}}})(yo);go.exports=yo;var Wc=go.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $c=Ue,ke=Wc;function v(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var vo=new Set,Dr={};function It(e,t){nr(e,t),nr(e+"Capture",t)}function nr(e,t){for(Dr[e]=t,e=0;e<t.length;e++)vo.add(t[e])}var Ke=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ri=Object.prototype.hasOwnProperty,Bc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xl={},Zl={};function Vc(e){return ri.call(Zl,e)?!0:ri.call(Xl,e)?!1:Bc.test(e)?Zl[e]=!0:(Xl[e]=!0,!1)}function Qc(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gc(e,t,r,n){if(t===null||typeof t>"u"||Qc(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ce(e,t,r,n,a,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];re[t]=new ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){re[e]=new ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){re[e]=new ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){re[e]=new ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){re[e]=new ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ji=/[\-:]([a-z])/g;function el(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ji,el);re[t]=new ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ji,el);re[t]=new ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ji,el);re[t]=new ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){re[e]=new ce(e,1,!1,e.toLowerCase(),null,!1,!1)});re.xlinkHref=new ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){re[e]=new ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function tl(e,t,r,n){var a=re.hasOwnProperty(t)?re[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gc(t,r,a,n)&&(r=null),n||a===null?Vc(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):a.mustUseProperty?e[a.propertyName]=r===null?a.type===3?!1:"":r:(t=a.attributeName,n=a.attributeNamespace,r===null?e.removeAttribute(t):(a=a.type,r=a===3||a===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var Je=$c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,cn=Symbol.for("react.element"),Ht=Symbol.for("react.portal"),bt=Symbol.for("react.fragment"),rl=Symbol.for("react.strict_mode"),ni=Symbol.for("react.profiler"),wo=Symbol.for("react.provider"),xo=Symbol.for("react.context"),nl=Symbol.for("react.forward_ref"),ai=Symbol.for("react.suspense"),ii=Symbol.for("react.suspense_list"),al=Symbol.for("react.memo"),tt=Symbol.for("react.lazy"),ko=Symbol.for("react.offscreen"),ql=Symbol.iterator;function gr(e){return e===null||typeof e!="object"?null:(e=ql&&e[ql]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,La;function Sr(e){if(La===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);La=t&&t[1]||""}return`
`+La+e}var za=!1;function Ta(e,t){if(!e||za)return"";za=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var a=d.stack.split(`
`),i=n.stack.split(`
`),s=a.length-1,o=i.length-1;1<=s&&0<=o&&a[s]!==i[o];)o--;for(;1<=s&&0<=o;s--,o--)if(a[s]!==i[o]){if(s!==1||o!==1)do if(s--,o--,0>o||a[s]!==i[o]){var u=`
`+a[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=o);break}}}finally{za=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?Sr(e):""}function Yc(e){switch(e.tag){case 5:return Sr(e.type);case 16:return Sr("Lazy");case 13:return Sr("Suspense");case 19:return Sr("SuspenseList");case 0:case 2:case 15:return e=Ta(e.type,!1),e;case 11:return e=Ta(e.type.render,!1),e;case 1:return e=Ta(e.type,!0),e;default:return""}}function li(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case bt:return"Fragment";case Ht:return"Portal";case ni:return"Profiler";case rl:return"StrictMode";case ai:return"Suspense";case ii:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case xo:return(e.displayName||"Context")+".Consumer";case wo:return(e._context.displayName||"Context")+".Provider";case nl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case al:return t=e.displayName||null,t!==null?t:li(e.type)||"Memo";case tt:t=e._payload,e=e._init;try{return li(e(t))}catch{}}return null}function Kc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return li(t);case 8:return t===rl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jo(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xc(e){var t=jo(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,i=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dn(e){e._valueTracker||(e._valueTracker=Xc(e))}function No(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=jo(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Hn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function si(e,t){var r=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Jl(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=mt(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function So(e,t){t=t.checked,t!=null&&tl(e,"checked",t,!1)}function oi(e,t){So(e,t);var r=mt(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ui(e,t.type,r):t.hasOwnProperty("defaultValue")&&ui(e,t.type,mt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function es(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function ui(e,t,r){(t!=="number"||Hn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Er=Array.isArray;function Xt(e,t,r,n){if(e=e.options,t){t={};for(var a=0;a<r.length;a++)t["$"+r[a]]=!0;for(r=0;r<e.length;r++)a=t.hasOwnProperty("$"+e[r].value),e[r].selected!==a&&(e[r].selected=a),a&&n&&(e[r].defaultSelected=!0)}else{for(r=""+mt(r),t=null,a=0;a<e.length;a++){if(e[a].value===r){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function ci(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(v(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ts(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(v(92));if(Er(r)){if(1<r.length)throw Error(v(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:mt(r)}}function Eo(e,t){var r=mt(t.value),n=mt(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function rs(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Co(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function di(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Co(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var pn,Po=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(pn=pn||document.createElement("div"),pn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=pn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Hr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var _r={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zc=["Webkit","ms","Moz","O"];Object.keys(_r).forEach(function(e){Zc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_r[t]=_r[e]})});function _o(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||_r.hasOwnProperty(e)&&_r[e]?(""+t).trim():t+"px"}function Lo(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,a=_o(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,a):e[r]=a}}var qc=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pi(e,t){if(t){if(qc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(v(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(v(61))}if(t.style!=null&&typeof t.style!="object")throw Error(v(62))}}function hi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fi=null;function il(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mi=null,Zt=null,qt=null;function ns(e){if(e=an(e)){if(typeof mi!="function")throw Error(v(280));var t=e.stateNode;t&&(t=fa(t),mi(e.stateNode,e.type,t))}}function zo(e){Zt?qt?qt.push(e):qt=[e]:Zt=e}function To(){if(Zt){var e=Zt,t=qt;if(qt=Zt=null,ns(e),t)for(e=0;e<t.length;e++)ns(t[e])}}function Mo(e,t){return e(t)}function Oo(){}var Ma=!1;function Io(e,t,r){if(Ma)return e(t,r);Ma=!0;try{return Mo(e,t,r)}finally{Ma=!1,(Zt!==null||qt!==null)&&(Oo(),To())}}function br(e,t){var r=e.stateNode;if(r===null)return null;var n=fa(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(v(231,t,typeof r));return r}var gi=!1;if(Ke)try{var yr={};Object.defineProperty(yr,"passive",{get:function(){gi=!0}}),window.addEventListener("test",yr,yr),window.removeEventListener("test",yr,yr)}catch{gi=!1}function Jc(e,t,r,n,a,i,s,o,u){var d=Array.prototype.slice.call(arguments,3);try{t.apply(r,d)}catch(g){this.onError(g)}}var Lr=!1,bn=null,An=!1,yi=null,ed={onError:function(e){Lr=!0,bn=e}};function td(e,t,r,n,a,i,s,o,u){Lr=!1,bn=null,Jc.apply(ed,arguments)}function rd(e,t,r,n,a,i,s,o,u){if(td.apply(this,arguments),Lr){if(Lr){var d=bn;Lr=!1,bn=null}else throw Error(v(198));An||(An=!0,yi=d)}}function Rt(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Ro(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function as(e){if(Rt(e)!==e)throw Error(v(188))}function nd(e){var t=e.alternate;if(!t){if(t=Rt(e),t===null)throw Error(v(188));return t!==e?null:e}for(var r=e,n=t;;){var a=r.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){r=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===r)return as(a),e;if(i===n)return as(a),t;i=i.sibling}throw Error(v(188))}if(r.return!==n.return)r=a,n=i;else{for(var s=!1,o=a.child;o;){if(o===r){s=!0,r=a,n=i;break}if(o===n){s=!0,n=a,r=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===r){s=!0,r=i,n=a;break}if(o===n){s=!0,n=i,r=a;break}o=o.sibling}if(!s)throw Error(v(189))}}if(r.alternate!==n)throw Error(v(190))}if(r.tag!==3)throw Error(v(188));return r.stateNode.current===r?e:t}function Fo(e){return e=nd(e),e!==null?Do(e):null}function Do(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Do(e);if(t!==null)return t;e=e.sibling}return null}var Ho=ke.unstable_scheduleCallback,is=ke.unstable_cancelCallback,ad=ke.unstable_shouldYield,id=ke.unstable_requestPaint,Q=ke.unstable_now,ld=ke.unstable_getCurrentPriorityLevel,ll=ke.unstable_ImmediatePriority,bo=ke.unstable_UserBlockingPriority,Un=ke.unstable_NormalPriority,sd=ke.unstable_LowPriority,Ao=ke.unstable_IdlePriority,ca=null,We=null;function od(e){if(We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(ca,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:dd,ud=Math.log,cd=Math.LN2;function dd(e){return e>>>=0,e===0?32:31-(ud(e)/cd|0)|0}var hn=64,fn=4194304;function Cr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Wn(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~a;o!==0?n=Cr(o):(i&=s,i!==0&&(n=Cr(i)))}else s=r&~a,s!==0?n=Cr(s):i!==0&&(n=Cr(i));if(n===0)return 0;if(t!==0&&t!==n&&!(t&a)&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Re(t),a=1<<r,n|=e[r],t&=~a;return n}function pd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hd(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Re(i),o=1<<s,u=a[s];u===-1?(!(o&r)||o&n)&&(a[s]=pd(o,t)):u<=t&&(e.expiredLanes|=o),i&=~o}}function vi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Uo(){var e=hn;return hn<<=1,!(hn&4194240)&&(hn=64),e}function Oa(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function rn(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Re(t),e[t]=r}function fd(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var a=31-Re(r),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,r&=~i}}function sl(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Re(r),a=1<<n;a&t|e[n]&t&&(e[n]|=t),r&=~a}}var I=0;function Wo(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var $o,ol,Bo,Vo,Qo,wi=!1,mn=[],st=null,ot=null,ut=null,Ar=new Map,Ur=new Map,nt=[],md="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ls(e,t){switch(e){case"focusin":case"focusout":st=null;break;case"dragenter":case"dragleave":ot=null;break;case"mouseover":case"mouseout":ut=null;break;case"pointerover":case"pointerout":Ar.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ur.delete(t.pointerId)}}function vr(e,t,r,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=an(t),t!==null&&ol(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function gd(e,t,r,n,a){switch(t){case"focusin":return st=vr(st,e,t,r,n,a),!0;case"dragenter":return ot=vr(ot,e,t,r,n,a),!0;case"mouseover":return ut=vr(ut,e,t,r,n,a),!0;case"pointerover":var i=a.pointerId;return Ar.set(i,vr(Ar.get(i)||null,e,t,r,n,a)),!0;case"gotpointercapture":return i=a.pointerId,Ur.set(i,vr(Ur.get(i)||null,e,t,r,n,a)),!0}return!1}function Go(e){var t=St(e.target);if(t!==null){var r=Rt(t);if(r!==null){if(t=r.tag,t===13){if(t=Ro(r),t!==null){e.blockedOn=t,Qo(e.priority,function(){Bo(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _n(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=xi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);fi=n,r.target.dispatchEvent(n),fi=null}else return t=an(r),t!==null&&ol(t),e.blockedOn=r,!1;t.shift()}return!0}function ss(e,t,r){_n(e)&&r.delete(t)}function yd(){wi=!1,st!==null&&_n(st)&&(st=null),ot!==null&&_n(ot)&&(ot=null),ut!==null&&_n(ut)&&(ut=null),Ar.forEach(ss),Ur.forEach(ss)}function wr(e,t){e.blockedOn===t&&(e.blockedOn=null,wi||(wi=!0,ke.unstable_scheduleCallback(ke.unstable_NormalPriority,yd)))}function Wr(e){function t(a){return wr(a,e)}if(0<mn.length){wr(mn[0],e);for(var r=1;r<mn.length;r++){var n=mn[r];n.blockedOn===e&&(n.blockedOn=null)}}for(st!==null&&wr(st,e),ot!==null&&wr(ot,e),ut!==null&&wr(ut,e),Ar.forEach(t),Ur.forEach(t),r=0;r<nt.length;r++)n=nt[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<nt.length&&(r=nt[0],r.blockedOn===null);)Go(r),r.blockedOn===null&&nt.shift()}var Jt=Je.ReactCurrentBatchConfig,$n=!0;function vd(e,t,r,n){var a=I,i=Jt.transition;Jt.transition=null;try{I=1,ul(e,t,r,n)}finally{I=a,Jt.transition=i}}function wd(e,t,r,n){var a=I,i=Jt.transition;Jt.transition=null;try{I=4,ul(e,t,r,n)}finally{I=a,Jt.transition=i}}function ul(e,t,r,n){if($n){var a=xi(e,t,r,n);if(a===null)$a(e,t,n,Bn,r),ls(e,n);else if(gd(a,e,t,r,n))n.stopPropagation();else if(ls(e,n),t&4&&-1<md.indexOf(e)){for(;a!==null;){var i=an(a);if(i!==null&&$o(i),i=xi(e,t,r,n),i===null&&$a(e,t,n,Bn,r),i===a)break;a=i}a!==null&&n.stopPropagation()}else $a(e,t,n,null,r)}}var Bn=null;function xi(e,t,r,n){if(Bn=null,e=il(n),e=St(e),e!==null)if(t=Rt(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Ro(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Bn=e,null}function Yo(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ld()){case ll:return 1;case bo:return 4;case Un:case sd:return 16;case Ao:return 536870912;default:return 16}default:return 16}}var it=null,cl=null,Ln=null;function Ko(){if(Ln)return Ln;var e,t=cl,r=t.length,n,a="value"in it?it.value:it.textContent,i=a.length;for(e=0;e<r&&t[e]===a[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===a[i-n];n++);return Ln=a.slice(e,1<n?1-n:void 0)}function zn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gn(){return!0}function os(){return!1}function Ne(e){function t(r,n,a,i,s){this._reactName=r,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?gn:os,this.isPropagationStopped=os,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=gn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=gn)},persist:function(){},isPersistent:gn}),t}var dr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dl=Ne(dr),nn=W({},dr,{view:0,detail:0}),xd=Ne(nn),Ia,Ra,xr,da=W({},nn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xr&&(xr&&e.type==="mousemove"?(Ia=e.screenX-xr.screenX,Ra=e.screenY-xr.screenY):Ra=Ia=0,xr=e),Ia)},movementY:function(e){return"movementY"in e?e.movementY:Ra}}),us=Ne(da),kd=W({},da,{dataTransfer:0}),jd=Ne(kd),Nd=W({},nn,{relatedTarget:0}),Fa=Ne(Nd),Sd=W({},dr,{animationName:0,elapsedTime:0,pseudoElement:0}),Ed=Ne(Sd),Cd=W({},dr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Pd=Ne(Cd),_d=W({},dr,{data:0}),cs=Ne(_d),Ld={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Td={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Md(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Td[e])?!!t[e]:!1}function pl(){return Md}var Od=W({},nn,{key:function(e){if(e.key){var t=Ld[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pl,charCode:function(e){return e.type==="keypress"?zn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Id=Ne(Od),Rd=W({},da,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ds=Ne(Rd),Fd=W({},nn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pl}),Dd=Ne(Fd),Hd=W({},dr,{propertyName:0,elapsedTime:0,pseudoElement:0}),bd=Ne(Hd),Ad=W({},da,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ud=Ne(Ad),Wd=[9,13,27,32],hl=Ke&&"CompositionEvent"in window,zr=null;Ke&&"documentMode"in document&&(zr=document.documentMode);var $d=Ke&&"TextEvent"in window&&!zr,Xo=Ke&&(!hl||zr&&8<zr&&11>=zr),ps=" ",hs=!1;function Zo(e,t){switch(e){case"keyup":return Wd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qo(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var At=!1;function Bd(e,t){switch(e){case"compositionend":return qo(t);case"keypress":return t.which!==32?null:(hs=!0,ps);case"textInput":return e=t.data,e===ps&&hs?null:e;default:return null}}function Vd(e,t){if(At)return e==="compositionend"||!hl&&Zo(e,t)?(e=Ko(),Ln=cl=it=null,At=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xo&&t.locale!=="ko"?null:t.data;default:return null}}var Qd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Qd[e.type]:t==="textarea"}function Jo(e,t,r,n){zo(n),t=Vn(t,"onChange"),0<t.length&&(r=new dl("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Tr=null,$r=null;function Gd(e){cu(e,0)}function pa(e){var t=$t(e);if(No(t))return e}function Yd(e,t){if(e==="change")return t}var eu=!1;if(Ke){var Da;if(Ke){var Ha="oninput"in document;if(!Ha){var ms=document.createElement("div");ms.setAttribute("oninput","return;"),Ha=typeof ms.oninput=="function"}Da=Ha}else Da=!1;eu=Da&&(!document.documentMode||9<document.documentMode)}function gs(){Tr&&(Tr.detachEvent("onpropertychange",tu),$r=Tr=null)}function tu(e){if(e.propertyName==="value"&&pa($r)){var t=[];Jo(t,$r,e,il(e)),Io(Gd,t)}}function Kd(e,t,r){e==="focusin"?(gs(),Tr=t,$r=r,Tr.attachEvent("onpropertychange",tu)):e==="focusout"&&gs()}function Xd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pa($r)}function Zd(e,t){if(e==="click")return pa(t)}function qd(e,t){if(e==="input"||e==="change")return pa(t)}function Jd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var De=typeof Object.is=="function"?Object.is:Jd;function Br(e,t){if(De(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var a=r[n];if(!ri.call(t,a)||!De(e[a],t[a]))return!1}return!0}function ys(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vs(e,t){var r=ys(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=ys(r)}}function ru(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ru(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function nu(){for(var e=window,t=Hn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Hn(e.document)}return t}function fl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ep(e){var t=nu(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&ru(r.ownerDocument.documentElement,r)){if(n!==null&&fl(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=r.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=vs(r,i);var s=vs(r,n);a&&s&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tp=Ke&&"documentMode"in document&&11>=document.documentMode,Ut=null,ki=null,Mr=null,ji=!1;function ws(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ji||Ut==null||Ut!==Hn(n)||(n=Ut,"selectionStart"in n&&fl(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Mr&&Br(Mr,n)||(Mr=n,n=Vn(ki,"onSelect"),0<n.length&&(t=new dl("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Ut)))}function yn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Wt={animationend:yn("Animation","AnimationEnd"),animationiteration:yn("Animation","AnimationIteration"),animationstart:yn("Animation","AnimationStart"),transitionend:yn("Transition","TransitionEnd")},ba={},au={};Ke&&(au=document.createElement("div").style,"AnimationEvent"in window||(delete Wt.animationend.animation,delete Wt.animationiteration.animation,delete Wt.animationstart.animation),"TransitionEvent"in window||delete Wt.transitionend.transition);function ha(e){if(ba[e])return ba[e];if(!Wt[e])return e;var t=Wt[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in au)return ba[e]=t[r];return e}var iu=ha("animationend"),lu=ha("animationiteration"),su=ha("animationstart"),ou=ha("transitionend"),uu=new Map,xs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yt(e,t){uu.set(e,t),It(t,[e])}for(var Aa=0;Aa<xs.length;Aa++){var Ua=xs[Aa],rp=Ua.toLowerCase(),np=Ua[0].toUpperCase()+Ua.slice(1);yt(rp,"on"+np)}yt(iu,"onAnimationEnd");yt(lu,"onAnimationIteration");yt(su,"onAnimationStart");yt("dblclick","onDoubleClick");yt("focusin","onFocus");yt("focusout","onBlur");yt(ou,"onTransitionEnd");nr("onMouseEnter",["mouseout","mouseover"]);nr("onMouseLeave",["mouseout","mouseover"]);nr("onPointerEnter",["pointerout","pointerover"]);nr("onPointerLeave",["pointerout","pointerover"]);It("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));It("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));It("onBeforeInput",["compositionend","keypress","textInput","paste"]);It("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));It("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));It("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ap=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function ks(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,rd(n,t,void 0,e),e.currentTarget=null}function cu(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],u=o.instance,d=o.currentTarget;if(o=o.listener,u!==i&&a.isPropagationStopped())break e;ks(a,o,d),i=u}else for(s=0;s<n.length;s++){if(o=n[s],u=o.instance,d=o.currentTarget,o=o.listener,u!==i&&a.isPropagationStopped())break e;ks(a,o,d),i=u}}}if(An)throw e=yi,An=!1,yi=null,e}function F(e,t){var r=t[Pi];r===void 0&&(r=t[Pi]=new Set);var n=e+"__bubble";r.has(n)||(du(t,e,2,!1),r.add(n))}function Wa(e,t,r){var n=0;t&&(n|=4),du(r,e,n,t)}var vn="_reactListening"+Math.random().toString(36).slice(2);function Vr(e){if(!e[vn]){e[vn]=!0,vo.forEach(function(r){r!=="selectionchange"&&(ap.has(r)||Wa(r,!1,e),Wa(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[vn]||(t[vn]=!0,Wa("selectionchange",!1,t))}}function du(e,t,r,n){switch(Yo(t)){case 1:var a=vd;break;case 4:a=wd;break;default:a=ul}r=a.bind(null,t,r,e),a=void 0,!gi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,r,{capture:!0,passive:a}):e.addEventListener(t,r,!0):a!==void 0?e.addEventListener(t,r,{passive:a}):e.addEventListener(t,r,!1)}function $a(e,t,r,n,a){var i=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(s===4)for(s=n.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===a||u.nodeType===8&&u.parentNode===a))return;s=s.return}for(;o!==null;){if(s=St(o),s===null)return;if(u=s.tag,u===5||u===6){n=i=s;continue e}o=o.parentNode}}n=n.return}Io(function(){var d=i,g=il(r),m=[];e:{var f=uu.get(e);if(f!==void 0){var w=dl,x=e;switch(e){case"keypress":if(zn(r)===0)break e;case"keydown":case"keyup":w=Id;break;case"focusin":x="focus",w=Fa;break;case"focusout":x="blur",w=Fa;break;case"beforeblur":case"afterblur":w=Fa;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=us;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=jd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Dd;break;case iu:case lu:case su:w=Ed;break;case ou:w=bd;break;case"scroll":w=xd;break;case"wheel":w=Ud;break;case"copy":case"cut":case"paste":w=Pd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=ds}var k=(t&4)!==0,H=!k&&e==="scroll",p=k?f!==null?f+"Capture":null:f;k=[];for(var c=d,h;c!==null;){h=c;var y=h.stateNode;if(h.tag===5&&y!==null&&(h=y,p!==null&&(y=br(c,p),y!=null&&k.push(Qr(c,y,h)))),H)break;c=c.return}0<k.length&&(f=new w(f,x,null,r,g),m.push({event:f,listeners:k}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",f&&r!==fi&&(x=r.relatedTarget||r.fromElement)&&(St(x)||x[Xe]))break e;if((w||f)&&(f=g.window===g?g:(f=g.ownerDocument)?f.defaultView||f.parentWindow:window,w?(x=r.relatedTarget||r.toElement,w=d,x=x?St(x):null,x!==null&&(H=Rt(x),x!==H||x.tag!==5&&x.tag!==6)&&(x=null)):(w=null,x=d),w!==x)){if(k=us,y="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(k=ds,y="onPointerLeave",p="onPointerEnter",c="pointer"),H=w==null?f:$t(w),h=x==null?f:$t(x),f=new k(y,c+"leave",w,r,g),f.target=H,f.relatedTarget=h,y=null,St(g)===d&&(k=new k(p,c+"enter",x,r,g),k.target=h,k.relatedTarget=H,y=k),H=y,w&&x)t:{for(k=w,p=x,c=0,h=k;h;h=Dt(h))c++;for(h=0,y=p;y;y=Dt(y))h++;for(;0<c-h;)k=Dt(k),c--;for(;0<h-c;)p=Dt(p),h--;for(;c--;){if(k===p||p!==null&&k===p.alternate)break t;k=Dt(k),p=Dt(p)}k=null}else k=null;w!==null&&js(m,f,w,k,!1),x!==null&&H!==null&&js(m,H,x,k,!0)}}e:{if(f=d?$t(d):window,w=f.nodeName&&f.nodeName.toLowerCase(),w==="select"||w==="input"&&f.type==="file")var N=Yd;else if(fs(f))if(eu)N=qd;else{N=Xd;var E=Kd}else(w=f.nodeName)&&w.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(N=Zd);if(N&&(N=N(e,d))){Jo(m,N,r,g);break e}E&&E(e,f,d),e==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&ui(f,"number",f.value)}switch(E=d?$t(d):window,e){case"focusin":(fs(E)||E.contentEditable==="true")&&(Ut=E,ki=d,Mr=null);break;case"focusout":Mr=ki=Ut=null;break;case"mousedown":ji=!0;break;case"contextmenu":case"mouseup":case"dragend":ji=!1,ws(m,r,g);break;case"selectionchange":if(tp)break;case"keydown":case"keyup":ws(m,r,g)}var C;if(hl)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else At?Zo(e,r)&&(P="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(P="onCompositionStart");P&&(Xo&&r.locale!=="ko"&&(At||P!=="onCompositionStart"?P==="onCompositionEnd"&&At&&(C=Ko()):(it=g,cl="value"in it?it.value:it.textContent,At=!0)),E=Vn(d,P),0<E.length&&(P=new cs(P,e,null,r,g),m.push({event:P,listeners:E}),C?P.data=C:(C=qo(r),C!==null&&(P.data=C)))),(C=$d?Bd(e,r):Vd(e,r))&&(d=Vn(d,"onBeforeInput"),0<d.length&&(g=new cs("onBeforeInput","beforeinput",null,r,g),m.push({event:g,listeners:d}),g.data=C))}cu(m,t)})}function Qr(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Vn(e,t){for(var r=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=br(e,r),i!=null&&n.unshift(Qr(e,i,a)),i=br(e,t),i!=null&&n.push(Qr(e,i,a))),e=e.return}return n}function Dt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function js(e,t,r,n,a){for(var i=t._reactName,s=[];r!==null&&r!==n;){var o=r,u=o.alternate,d=o.stateNode;if(u!==null&&u===n)break;o.tag===5&&d!==null&&(o=d,a?(u=br(r,i),u!=null&&s.unshift(Qr(r,u,o))):a||(u=br(r,i),u!=null&&s.push(Qr(r,u,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var ip=/\r\n?/g,lp=/\u0000|\uFFFD/g;function Ns(e){return(typeof e=="string"?e:""+e).replace(ip,`
`).replace(lp,"")}function wn(e,t,r){if(t=Ns(t),Ns(e)!==t&&r)throw Error(v(425))}function Qn(){}var Ni=null,Si=null;function Ei(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ci=typeof setTimeout=="function"?setTimeout:void 0,sp=typeof clearTimeout=="function"?clearTimeout:void 0,Ss=typeof Promise=="function"?Promise:void 0,op=typeof queueMicrotask=="function"?queueMicrotask:typeof Ss<"u"?function(e){return Ss.resolve(null).then(e).catch(up)}:Ci;function up(e){setTimeout(function(){throw e})}function Ba(e,t){var r=t,n=0;do{var a=r.nextSibling;if(e.removeChild(r),a&&a.nodeType===8)if(r=a.data,r==="/$"){if(n===0){e.removeChild(a),Wr(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=a}while(r);Wr(t)}function ct(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Es(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var pr=Math.random().toString(36).slice(2),Ae="__reactFiber$"+pr,Gr="__reactProps$"+pr,Xe="__reactContainer$"+pr,Pi="__reactEvents$"+pr,cp="__reactListeners$"+pr,dp="__reactHandles$"+pr;function St(e){var t=e[Ae];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Xe]||r[Ae]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Es(e);e!==null;){if(r=e[Ae])return r;e=Es(e)}return t}e=r,r=e.parentNode}return null}function an(e){return e=e[Ae]||e[Xe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $t(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function fa(e){return e[Gr]||null}var _i=[],Bt=-1;function vt(e){return{current:e}}function D(e){0>Bt||(e.current=_i[Bt],_i[Bt]=null,Bt--)}function R(e,t){Bt++,_i[Bt]=e.current,e.current=t}var gt={},le=vt(gt),fe=vt(!1),Lt=gt;function ar(e,t){var r=e.type.contextTypes;if(!r)return gt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in r)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function me(e){return e=e.childContextTypes,e!=null}function Gn(){D(fe),D(le)}function Cs(e,t,r){if(le.current!==gt)throw Error(v(168));R(le,t),R(fe,r)}function pu(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(v(108,Kc(e)||"Unknown",a));return W({},r,n)}function Yn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gt,Lt=le.current,R(le,e),R(fe,fe.current),!0}function Ps(e,t,r){var n=e.stateNode;if(!n)throw Error(v(169));r?(e=pu(e,t,Lt),n.__reactInternalMemoizedMergedChildContext=e,D(fe),D(le),R(le,e)):D(fe),R(fe,r)}var Ve=null,ma=!1,Va=!1;function hu(e){Ve===null?Ve=[e]:Ve.push(e)}function pp(e){ma=!0,hu(e)}function wt(){if(!Va&&Ve!==null){Va=!0;var e=0,t=I;try{var r=Ve;for(I=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Ve=null,ma=!1}catch(a){throw Ve!==null&&(Ve=Ve.slice(e+1)),Ho(ll,wt),a}finally{I=t,Va=!1}}return null}var Vt=[],Qt=0,Kn=null,Xn=0,Se=[],Ee=0,zt=null,Qe=1,Ge="";function jt(e,t){Vt[Qt++]=Xn,Vt[Qt++]=Kn,Kn=e,Xn=t}function fu(e,t,r){Se[Ee++]=Qe,Se[Ee++]=Ge,Se[Ee++]=zt,zt=e;var n=Qe;e=Ge;var a=32-Re(n)-1;n&=~(1<<a),r+=1;var i=32-Re(t)+a;if(30<i){var s=a-a%5;i=(n&(1<<s)-1).toString(32),n>>=s,a-=s,Qe=1<<32-Re(t)+a|r<<a|n,Ge=i+e}else Qe=1<<i|r<<a|n,Ge=e}function ml(e){e.return!==null&&(jt(e,1),fu(e,1,0))}function gl(e){for(;e===Kn;)Kn=Vt[--Qt],Vt[Qt]=null,Xn=Vt[--Qt],Vt[Qt]=null;for(;e===zt;)zt=Se[--Ee],Se[Ee]=null,Ge=Se[--Ee],Se[Ee]=null,Qe=Se[--Ee],Se[Ee]=null}var xe=null,we=null,b=!1,Ie=null;function mu(e,t){var r=Ce(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function _s(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xe=e,we=ct(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xe=e,we=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=zt!==null?{id:Qe,overflow:Ge}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=Ce(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,xe=e,we=null,!0):!1;default:return!1}}function Li(e){return(e.mode&1)!==0&&(e.flags&128)===0}function zi(e){if(b){var t=we;if(t){var r=t;if(!_s(e,t)){if(Li(e))throw Error(v(418));t=ct(r.nextSibling);var n=xe;t&&_s(e,t)?mu(n,r):(e.flags=e.flags&-4097|2,b=!1,xe=e)}}else{if(Li(e))throw Error(v(418));e.flags=e.flags&-4097|2,b=!1,xe=e}}}function Ls(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function xn(e){if(e!==xe)return!1;if(!b)return Ls(e),b=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ei(e.type,e.memoizedProps)),t&&(t=we)){if(Li(e))throw gu(),Error(v(418));for(;t;)mu(e,t),t=ct(t.nextSibling)}if(Ls(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){we=ct(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}we=null}}else we=xe?ct(e.stateNode.nextSibling):null;return!0}function gu(){for(var e=we;e;)e=ct(e.nextSibling)}function ir(){we=xe=null,b=!1}function yl(e){Ie===null?Ie=[e]:Ie.push(e)}var hp=Je.ReactCurrentBatchConfig;function kr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(v(309));var n=r.stateNode}if(!n)throw Error(v(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var o=a.refs;s===null?delete o[i]:o[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(v(284));if(!r._owner)throw Error(v(290,e))}return e}function kn(e,t){throw e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zs(e){var t=e._init;return t(e._payload)}function yu(e){function t(p,c){if(e){var h=p.deletions;h===null?(p.deletions=[c],p.flags|=16):h.push(c)}}function r(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function n(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function a(p,c){return p=ft(p,c),p.index=0,p.sibling=null,p}function i(p,c,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<c?(p.flags|=2,c):h):(p.flags|=2,c)):(p.flags|=1048576,c)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function o(p,c,h,y){return c===null||c.tag!==6?(c=qa(h,p.mode,y),c.return=p,c):(c=a(c,h),c.return=p,c)}function u(p,c,h,y){var N=h.type;return N===bt?g(p,c,h.props.children,y,h.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===tt&&zs(N)===c.type)?(y=a(c,h.props),y.ref=kr(p,c,h),y.return=p,y):(y=Dn(h.type,h.key,h.props,null,p.mode,y),y.ref=kr(p,c,h),y.return=p,y)}function d(p,c,h,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=Ja(h,p.mode,y),c.return=p,c):(c=a(c,h.children||[]),c.return=p,c)}function g(p,c,h,y,N){return c===null||c.tag!==7?(c=_t(h,p.mode,y,N),c.return=p,c):(c=a(c,h),c.return=p,c)}function m(p,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=qa(""+c,p.mode,h),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case cn:return h=Dn(c.type,c.key,c.props,null,p.mode,h),h.ref=kr(p,null,c),h.return=p,h;case Ht:return c=Ja(c,p.mode,h),c.return=p,c;case tt:var y=c._init;return m(p,y(c._payload),h)}if(Er(c)||gr(c))return c=_t(c,p.mode,h,null),c.return=p,c;kn(p,c)}return null}function f(p,c,h,y){var N=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return N!==null?null:o(p,c,""+h,y);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case cn:return h.key===N?u(p,c,h,y):null;case Ht:return h.key===N?d(p,c,h,y):null;case tt:return N=h._init,f(p,c,N(h._payload),y)}if(Er(h)||gr(h))return N!==null?null:g(p,c,h,y,null);kn(p,h)}return null}function w(p,c,h,y,N){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(h)||null,o(c,p,""+y,N);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case cn:return p=p.get(y.key===null?h:y.key)||null,u(c,p,y,N);case Ht:return p=p.get(y.key===null?h:y.key)||null,d(c,p,y,N);case tt:var E=y._init;return w(p,c,h,E(y._payload),N)}if(Er(y)||gr(y))return p=p.get(h)||null,g(c,p,y,N,null);kn(c,y)}return null}function x(p,c,h,y){for(var N=null,E=null,C=c,P=c=0,B=null;C!==null&&P<h.length;P++){C.index>P?(B=C,C=null):B=C.sibling;var T=f(p,C,h[P],y);if(T===null){C===null&&(C=B);break}e&&C&&T.alternate===null&&t(p,C),c=i(T,c,P),E===null?N=T:E.sibling=T,E=T,C=B}if(P===h.length)return r(p,C),b&&jt(p,P),N;if(C===null){for(;P<h.length;P++)C=m(p,h[P],y),C!==null&&(c=i(C,c,P),E===null?N=C:E.sibling=C,E=C);return b&&jt(p,P),N}for(C=n(p,C);P<h.length;P++)B=w(C,p,P,h[P],y),B!==null&&(e&&B.alternate!==null&&C.delete(B.key===null?P:B.key),c=i(B,c,P),E===null?N=B:E.sibling=B,E=B);return e&&C.forEach(function(ze){return t(p,ze)}),b&&jt(p,P),N}function k(p,c,h,y){var N=gr(h);if(typeof N!="function")throw Error(v(150));if(h=N.call(h),h==null)throw Error(v(151));for(var E=N=null,C=c,P=c=0,B=null,T=h.next();C!==null&&!T.done;P++,T=h.next()){C.index>P?(B=C,C=null):B=C.sibling;var ze=f(p,C,T.value,y);if(ze===null){C===null&&(C=B);break}e&&C&&ze.alternate===null&&t(p,C),c=i(ze,c,P),E===null?N=ze:E.sibling=ze,E=ze,C=B}if(T.done)return r(p,C),b&&jt(p,P),N;if(C===null){for(;!T.done;P++,T=h.next())T=m(p,T.value,y),T!==null&&(c=i(T,c,P),E===null?N=T:E.sibling=T,E=T);return b&&jt(p,P),N}for(C=n(p,C);!T.done;P++,T=h.next())T=w(C,p,P,T.value,y),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?P:T.key),c=i(T,c,P),E===null?N=T:E.sibling=T,E=T);return e&&C.forEach(function(fr){return t(p,fr)}),b&&jt(p,P),N}function H(p,c,h,y){if(typeof h=="object"&&h!==null&&h.type===bt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case cn:e:{for(var N=h.key,E=c;E!==null;){if(E.key===N){if(N=h.type,N===bt){if(E.tag===7){r(p,E.sibling),c=a(E,h.props.children),c.return=p,p=c;break e}}else if(E.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===tt&&zs(N)===E.type){r(p,E.sibling),c=a(E,h.props),c.ref=kr(p,E,h),c.return=p,p=c;break e}r(p,E);break}else t(p,E);E=E.sibling}h.type===bt?(c=_t(h.props.children,p.mode,y,h.key),c.return=p,p=c):(y=Dn(h.type,h.key,h.props,null,p.mode,y),y.ref=kr(p,c,h),y.return=p,p=y)}return s(p);case Ht:e:{for(E=h.key;c!==null;){if(c.key===E)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){r(p,c.sibling),c=a(c,h.children||[]),c.return=p,p=c;break e}else{r(p,c);break}else t(p,c);c=c.sibling}c=Ja(h,p.mode,y),c.return=p,p=c}return s(p);case tt:return E=h._init,H(p,c,E(h._payload),y)}if(Er(h))return x(p,c,h,y);if(gr(h))return k(p,c,h,y);kn(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(r(p,c.sibling),c=a(c,h),c.return=p,p=c):(r(p,c),c=qa(h,p.mode,y),c.return=p,p=c),s(p)):r(p,c)}return H}var lr=yu(!0),vu=yu(!1),Zn=vt(null),qn=null,Gt=null,vl=null;function wl(){vl=Gt=qn=null}function xl(e){var t=Zn.current;D(Zn),e._currentValue=t}function Ti(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function er(e,t){qn=e,vl=Gt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(he=!0),e.firstContext=null)}function _e(e){var t=e._currentValue;if(vl!==e)if(e={context:e,memoizedValue:t,next:null},Gt===null){if(qn===null)throw Error(v(308));Gt=e,qn.dependencies={lanes:0,firstContext:e}}else Gt=Gt.next=e;return t}var Et=null;function kl(e){Et===null?Et=[e]:Et.push(e)}function wu(e,t,r,n){var a=t.interleaved;return a===null?(r.next=r,kl(t)):(r.next=a.next,a.next=r),t.interleaved=r,Ze(e,n)}function Ze(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var rt=!1;function jl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ye(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,M&2){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,Ze(e,r)}return a=n.interleaved,a===null?(t.next=t,kl(n)):(t.next=a.next,a.next=t),n.interleaved=t,Ze(e,r)}function Tn(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,sl(e,r)}}function Ts(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var a=null,i=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};i===null?a=i=s:i=i.next=s,r=r.next}while(r!==null);i===null?a=i=t:i=i.next=t}else a=i=t;r={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Jn(e,t,r,n){var a=e.updateQueue;rt=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var u=o,d=u.next;u.next=null,s===null?i=d:s.next=d,s=u;var g=e.alternate;g!==null&&(g=g.updateQueue,o=g.lastBaseUpdate,o!==s&&(o===null?g.firstBaseUpdate=d:o.next=d,g.lastBaseUpdate=u))}if(i!==null){var m=a.baseState;s=0,g=d=u=null,o=i;do{var f=o.lane,w=o.eventTime;if((n&f)===f){g!==null&&(g=g.next={eventTime:w,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=e,k=o;switch(f=t,w=r,k.tag){case 1:if(x=k.payload,typeof x=="function"){m=x.call(w,m,f);break e}m=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=k.payload,f=typeof x=="function"?x.call(w,m,f):x,f==null)break e;m=W({},m,f);break e;case 2:rt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,f=a.effects,f===null?a.effects=[o]:f.push(o))}else w={eventTime:w,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},g===null?(d=g=w,u=m):g=g.next=w,s|=f;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;f=o,o=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);if(g===null&&(u=m),a.baseState=u,a.firstBaseUpdate=d,a.lastBaseUpdate=g,t=a.shared.interleaved,t!==null){a=t;do s|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);Mt|=s,e.lanes=s,e.memoizedState=m}}function Ms(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=r,typeof a!="function")throw Error(v(191,a));a.call(n)}}}var ln={},$e=vt(ln),Yr=vt(ln),Kr=vt(ln);function Ct(e){if(e===ln)throw Error(v(174));return e}function Nl(e,t){switch(R(Kr,t),R(Yr,e),R($e,ln),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:di(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=di(t,e)}D($e),R($e,t)}function sr(){D($e),D(Yr),D(Kr)}function ku(e){Ct(Kr.current);var t=Ct($e.current),r=di(t,e.type);t!==r&&(R(Yr,e),R($e,r))}function Sl(e){Yr.current===e&&(D($e),D(Yr))}var A=vt(0);function ea(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Qa=[];function El(){for(var e=0;e<Qa.length;e++)Qa[e]._workInProgressVersionPrimary=null;Qa.length=0}var Mn=Je.ReactCurrentDispatcher,Ga=Je.ReactCurrentBatchConfig,Tt=0,U=null,Y=null,Z=null,ta=!1,Or=!1,Xr=0,fp=0;function ne(){throw Error(v(321))}function Cl(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!De(e[r],t[r]))return!1;return!0}function Pl(e,t,r,n,a,i){if(Tt=i,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Mn.current=e===null||e.memoizedState===null?vp:wp,e=r(n,a),Or){i=0;do{if(Or=!1,Xr=0,25<=i)throw Error(v(301));i+=1,Z=Y=null,t.updateQueue=null,Mn.current=xp,e=r(n,a)}while(Or)}if(Mn.current=ra,t=Y!==null&&Y.next!==null,Tt=0,Z=Y=U=null,ta=!1,t)throw Error(v(300));return e}function _l(){var e=Xr!==0;return Xr=0,e}function be(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?U.memoizedState=Z=e:Z=Z.next=e,Z}function Le(){if(Y===null){var e=U.alternate;e=e!==null?e.memoizedState:null}else e=Y.next;var t=Z===null?U.memoizedState:Z.next;if(t!==null)Z=t,Y=e;else{if(e===null)throw Error(v(310));Y=e,e={memoizedState:Y.memoizedState,baseState:Y.baseState,baseQueue:Y.baseQueue,queue:Y.queue,next:null},Z===null?U.memoizedState=Z=e:Z=Z.next=e}return Z}function Zr(e,t){return typeof t=="function"?t(e):t}function Ya(e){var t=Le(),r=t.queue;if(r===null)throw Error(v(311));r.lastRenderedReducer=e;var n=Y,a=n.baseQueue,i=r.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}n.baseQueue=a=i,r.pending=null}if(a!==null){i=a.next,n=n.baseState;var o=s=null,u=null,d=i;do{var g=d.lane;if((Tt&g)===g)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var m={lane:g,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(o=u=m,s=n):u=u.next=m,U.lanes|=g,Mt|=g}d=d.next}while(d!==null&&d!==i);u===null?s=n:u.next=o,De(n,t.memoizedState)||(he=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=u,r.lastRenderedState=n}if(e=r.interleaved,e!==null){a=e;do i=a.lane,U.lanes|=i,Mt|=i,a=a.next;while(a!==e)}else a===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Ka(e){var t=Le(),r=t.queue;if(r===null)throw Error(v(311));r.lastRenderedReducer=e;var n=r.dispatch,a=r.pending,i=t.memoizedState;if(a!==null){r.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);De(i,t.memoizedState)||(he=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),r.lastRenderedState=i}return[i,n]}function ju(){}function Nu(e,t){var r=U,n=Le(),a=t(),i=!De(n.memoizedState,a);if(i&&(n.memoizedState=a,he=!0),n=n.queue,Ll(Cu.bind(null,r,n,e),[e]),n.getSnapshot!==t||i||Z!==null&&Z.memoizedState.tag&1){if(r.flags|=2048,qr(9,Eu.bind(null,r,n,a,t),void 0,null),q===null)throw Error(v(349));Tt&30||Su(r,t,a)}return a}function Su(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Eu(e,t,r,n){t.value=r,t.getSnapshot=n,Pu(t)&&_u(e)}function Cu(e,t,r){return r(function(){Pu(t)&&_u(e)})}function Pu(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!De(e,r)}catch{return!0}}function _u(e){var t=Ze(e,1);t!==null&&Fe(t,e,1,-1)}function Os(e){var t=be();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Zr,lastRenderedState:e},t.queue=e,e=e.dispatch=yp.bind(null,U,e),[t.memoizedState,e]}function qr(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=U.updateQueue,t===null?(t={lastEffect:null,stores:null},U.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function Lu(){return Le().memoizedState}function On(e,t,r,n){var a=be();U.flags|=e,a.memoizedState=qr(1|t,r,void 0,n===void 0?null:n)}function ga(e,t,r,n){var a=Le();n=n===void 0?null:n;var i=void 0;if(Y!==null){var s=Y.memoizedState;if(i=s.destroy,n!==null&&Cl(n,s.deps)){a.memoizedState=qr(t,r,i,n);return}}U.flags|=e,a.memoizedState=qr(1|t,r,i,n)}function Is(e,t){return On(8390656,8,e,t)}function Ll(e,t){return ga(2048,8,e,t)}function zu(e,t){return ga(4,2,e,t)}function Tu(e,t){return ga(4,4,e,t)}function Mu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ou(e,t,r){return r=r!=null?r.concat([e]):null,ga(4,4,Mu.bind(null,t,e),r)}function zl(){}function Iu(e,t){var r=Le();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Cl(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function Ru(e,t){var r=Le();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Cl(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function Fu(e,t,r){return Tt&21?(De(r,t)||(r=Uo(),U.lanes|=r,Mt|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,he=!0),e.memoizedState=r)}function mp(e,t){var r=I;I=r!==0&&4>r?r:4,e(!0);var n=Ga.transition;Ga.transition={};try{e(!1),t()}finally{I=r,Ga.transition=n}}function Du(){return Le().memoizedState}function gp(e,t,r){var n=ht(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Hu(e))bu(t,r);else if(r=wu(e,t,r,n),r!==null){var a=oe();Fe(r,e,n,a),Au(r,t,n)}}function yp(e,t,r){var n=ht(e),a={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Hu(e))bu(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,o=i(s,r);if(a.hasEagerState=!0,a.eagerState=o,De(o,s)){var u=t.interleaved;u===null?(a.next=a,kl(t)):(a.next=u.next,u.next=a),t.interleaved=a;return}}catch{}finally{}r=wu(e,t,a,n),r!==null&&(a=oe(),Fe(r,e,n,a),Au(r,t,n))}}function Hu(e){var t=e.alternate;return e===U||t!==null&&t===U}function bu(e,t){Or=ta=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Au(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,sl(e,r)}}var ra={readContext:_e,useCallback:ne,useContext:ne,useEffect:ne,useImperativeHandle:ne,useInsertionEffect:ne,useLayoutEffect:ne,useMemo:ne,useReducer:ne,useRef:ne,useState:ne,useDebugValue:ne,useDeferredValue:ne,useTransition:ne,useMutableSource:ne,useSyncExternalStore:ne,useId:ne,unstable_isNewReconciler:!1},vp={readContext:_e,useCallback:function(e,t){return be().memoizedState=[e,t===void 0?null:t],e},useContext:_e,useEffect:Is,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,On(4194308,4,Mu.bind(null,t,e),r)},useLayoutEffect:function(e,t){return On(4194308,4,e,t)},useInsertionEffect:function(e,t){return On(4,2,e,t)},useMemo:function(e,t){var r=be();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=be();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=gp.bind(null,U,e),[n.memoizedState,e]},useRef:function(e){var t=be();return e={current:e},t.memoizedState=e},useState:Os,useDebugValue:zl,useDeferredValue:function(e){return be().memoizedState=e},useTransition:function(){var e=Os(!1),t=e[0];return e=mp.bind(null,e[1]),be().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=U,a=be();if(b){if(r===void 0)throw Error(v(407));r=r()}else{if(r=t(),q===null)throw Error(v(349));Tt&30||Su(n,t,r)}a.memoizedState=r;var i={value:r,getSnapshot:t};return a.queue=i,Is(Cu.bind(null,n,i,e),[e]),n.flags|=2048,qr(9,Eu.bind(null,n,i,r,t),void 0,null),r},useId:function(){var e=be(),t=q.identifierPrefix;if(b){var r=Ge,n=Qe;r=(n&~(1<<32-Re(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Xr++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=fp++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},wp={readContext:_e,useCallback:Iu,useContext:_e,useEffect:Ll,useImperativeHandle:Ou,useInsertionEffect:zu,useLayoutEffect:Tu,useMemo:Ru,useReducer:Ya,useRef:Lu,useState:function(){return Ya(Zr)},useDebugValue:zl,useDeferredValue:function(e){var t=Le();return Fu(t,Y.memoizedState,e)},useTransition:function(){var e=Ya(Zr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:ju,useSyncExternalStore:Nu,useId:Du,unstable_isNewReconciler:!1},xp={readContext:_e,useCallback:Iu,useContext:_e,useEffect:Ll,useImperativeHandle:Ou,useInsertionEffect:zu,useLayoutEffect:Tu,useMemo:Ru,useReducer:Ka,useRef:Lu,useState:function(){return Ka(Zr)},useDebugValue:zl,useDeferredValue:function(e){var t=Le();return Y===null?t.memoizedState=e:Fu(t,Y.memoizedState,e)},useTransition:function(){var e=Ka(Zr)[0],t=Le().memoizedState;return[e,t]},useMutableSource:ju,useSyncExternalStore:Nu,useId:Du,unstable_isNewReconciler:!1};function Me(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Mi(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:W({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ya={isMounted:function(e){return(e=e._reactInternals)?Rt(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=oe(),a=ht(e),i=Ye(n,a);i.payload=t,r!=null&&(i.callback=r),t=dt(e,i,a),t!==null&&(Fe(t,e,a,n),Tn(t,e,a))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=oe(),a=ht(e),i=Ye(n,a);i.tag=1,i.payload=t,r!=null&&(i.callback=r),t=dt(e,i,a),t!==null&&(Fe(t,e,a,n),Tn(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=oe(),n=ht(e),a=Ye(r,n);a.tag=2,t!=null&&(a.callback=t),t=dt(e,a,n),t!==null&&(Fe(t,e,n,r),Tn(t,e,n))}};function Rs(e,t,r,n,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!Br(r,n)||!Br(a,i):!0}function Uu(e,t,r){var n=!1,a=gt,i=t.contextType;return typeof i=="object"&&i!==null?i=_e(i):(a=me(t)?Lt:le.current,n=t.contextTypes,i=(n=n!=null)?ar(e,a):gt),t=new t(r,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ya,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function Fs(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ya.enqueueReplaceState(t,t.state,null)}function Oi(e,t,r,n){var a=e.stateNode;a.props=r,a.state=e.memoizedState,a.refs={},jl(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=_e(i):(i=me(t)?Lt:le.current,a.context=ar(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Mi(e,t,i,r),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&ya.enqueueReplaceState(a,a.state,null),Jn(e,r,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function or(e,t){try{var r="",n=t;do r+=Yc(n),n=n.return;while(n);var a=r}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function Xa(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function Ii(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var kp=typeof WeakMap=="function"?WeakMap:Map;function Wu(e,t,r){r=Ye(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){aa||(aa=!0,Bi=n),Ii(e,t)},r}function $u(e,t,r){r=Ye(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;r.payload=function(){return n(a)},r.callback=function(){Ii(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(r.callback=function(){Ii(e,t),typeof n!="function"&&(pt===null?pt=new Set([this]):pt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function Ds(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new kp;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(r)||(a.add(r),e=Rp.bind(null,e,t,r),t.then(e,e))}function Hs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function bs(e,t,r,n,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Ye(-1,1),t.tag=2,dt(r,t,1))),r.lanes|=1),e)}var jp=Je.ReactCurrentOwner,he=!1;function se(e,t,r,n){t.child=e===null?vu(t,null,r,n):lr(t,e.child,r,n)}function As(e,t,r,n,a){r=r.render;var i=t.ref;return er(t,a),n=Pl(e,t,r,n,i,a),r=_l(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qe(e,t,a)):(b&&r&&ml(t),t.flags|=1,se(e,t,n,a),t.child)}function Us(e,t,r,n,a){if(e===null){var i=r.type;return typeof i=="function"&&!Hl(i)&&i.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=i,Bu(e,t,i,n,a)):(e=Dn(r.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&a)){var s=i.memoizedProps;if(r=r.compare,r=r!==null?r:Br,r(s,n)&&e.ref===t.ref)return qe(e,t,a)}return t.flags|=1,e=ft(i,n),e.ref=t.ref,e.return=t,t.child=e}function Bu(e,t,r,n,a){if(e!==null){var i=e.memoizedProps;if(Br(i,n)&&e.ref===t.ref)if(he=!1,t.pendingProps=n=i,(e.lanes&a)!==0)e.flags&131072&&(he=!0);else return t.lanes=e.lanes,qe(e,t,a)}return Ri(e,t,r,n,a)}function Vu(e,t,r){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},R(Kt,ye),ye|=r;else{if(!(r&1073741824))return e=i!==null?i.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,R(Kt,ye),ye|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:r,R(Kt,ye),ye|=n}else i!==null?(n=i.baseLanes|r,t.memoizedState=null):n=r,R(Kt,ye),ye|=n;return se(e,t,a,r),t.child}function Qu(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Ri(e,t,r,n,a){var i=me(r)?Lt:le.current;return i=ar(t,i),er(t,a),r=Pl(e,t,r,n,i,a),n=_l(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,qe(e,t,a)):(b&&n&&ml(t),t.flags|=1,se(e,t,r,a),t.child)}function Ws(e,t,r,n,a){if(me(r)){var i=!0;Yn(t)}else i=!1;if(er(t,a),t.stateNode===null)In(e,t),Uu(t,r,n),Oi(t,r,n,a),n=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var u=s.context,d=r.contextType;typeof d=="object"&&d!==null?d=_e(d):(d=me(r)?Lt:le.current,d=ar(t,d));var g=r.getDerivedStateFromProps,m=typeof g=="function"||typeof s.getSnapshotBeforeUpdate=="function";m||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==n||u!==d)&&Fs(t,s,n,d),rt=!1;var f=t.memoizedState;s.state=f,Jn(t,n,s,a),u=t.memoizedState,o!==n||f!==u||fe.current||rt?(typeof g=="function"&&(Mi(t,r,g,n),u=t.memoizedState),(o=rt||Rs(t,r,o,n,f,u,d))?(m||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=u),s.props=n,s.state=u,s.context=d,n=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,xu(e,t),o=t.memoizedProps,d=t.type===t.elementType?o:Me(t.type,o),s.props=d,m=t.pendingProps,f=s.context,u=r.contextType,typeof u=="object"&&u!==null?u=_e(u):(u=me(r)?Lt:le.current,u=ar(t,u));var w=r.getDerivedStateFromProps;(g=typeof w=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==m||f!==u)&&Fs(t,s,n,u),rt=!1,f=t.memoizedState,s.state=f,Jn(t,n,s,a);var x=t.memoizedState;o!==m||f!==x||fe.current||rt?(typeof w=="function"&&(Mi(t,r,w,n),x=t.memoizedState),(d=rt||Rs(t,r,d,n,f,x,u)||!1)?(g||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,x,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,x,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=x),s.props=n,s.state=x,s.context=u,n=d):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return Fi(e,t,r,n,i,a)}function Fi(e,t,r,n,a,i){Qu(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return a&&Ps(t,r,!1),qe(e,t,i);n=t.stateNode,jp.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=lr(t,e.child,null,i),t.child=lr(t,null,o,i)):se(e,t,o,i),t.memoizedState=n.state,a&&Ps(t,r,!0),t.child}function Gu(e){var t=e.stateNode;t.pendingContext?Cs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cs(e,t.context,!1),Nl(e,t.containerInfo)}function $s(e,t,r,n,a){return ir(),yl(a),t.flags|=256,se(e,t,r,n),t.child}var Di={dehydrated:null,treeContext:null,retryLane:0};function Hi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Yu(e,t,r){var n=t.pendingProps,a=A.current,i=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(a&2)!==0),o?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),R(A,a&1),e===null)return zi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,i?(n=t.mode,i=t.child,s={mode:"hidden",children:s},!(n&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=xa(s,n,0,null),e=_t(e,n,r,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Hi(r),t.memoizedState=Di,e):Tl(t,s));if(a=e.memoizedState,a!==null&&(o=a.dehydrated,o!==null))return Np(e,t,s,n,o,a,r);if(i){i=n.fallback,s=t.mode,a=e.child,o=a.sibling;var u={mode:"hidden",children:n.children};return!(s&1)&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=u,t.deletions=null):(n=ft(a,u),n.subtreeFlags=a.subtreeFlags&14680064),o!==null?i=ft(o,i):(i=_t(i,s,r,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,s=e.child.memoizedState,s=s===null?Hi(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~r,t.memoizedState=Di,n}return i=e.child,e=i.sibling,n=ft(i,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function Tl(e,t){return t=xa({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function jn(e,t,r,n){return n!==null&&yl(n),lr(t,e.child,null,r),e=Tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Np(e,t,r,n,a,i,s){if(r)return t.flags&256?(t.flags&=-257,n=Xa(Error(v(422))),jn(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=xa({mode:"visible",children:n.children},a,0,null),i=_t(i,a,s,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,t.mode&1&&lr(t,e.child,null,s),t.child.memoizedState=Hi(s),t.memoizedState=Di,i);if(!(t.mode&1))return jn(e,t,s,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var o=n.dgst;return n=o,i=Error(v(419)),n=Xa(i,n,void 0),jn(e,t,s,n)}if(o=(s&e.childLanes)!==0,he||o){if(n=q,n!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(n.suspendedLanes|s)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Ze(e,a),Fe(n,e,a,-1))}return Dl(),n=Xa(Error(v(421))),jn(e,t,s,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Fp.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,we=ct(a.nextSibling),xe=t,b=!0,Ie=null,e!==null&&(Se[Ee++]=Qe,Se[Ee++]=Ge,Se[Ee++]=zt,Qe=e.id,Ge=e.overflow,zt=t),t=Tl(t,n.children),t.flags|=4096,t)}function Bs(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ti(e.return,t,r)}function Za(e,t,r,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=r,i.tailMode=a)}function Ku(e,t,r){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(se(e,t,n.children,r),n=A.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bs(e,r,t);else if(e.tag===19)Bs(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(R(A,n),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(r=t.child,a=null;r!==null;)e=r.alternate,e!==null&&ea(e)===null&&(a=r),r=r.sibling;r=a,r===null?(a=t.child,t.child=null):(a=r.sibling,r.sibling=null),Za(t,!1,a,r,i);break;case"backwards":for(r=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ea(e)===null){t.child=a;break}e=a.sibling,a.sibling=r,r=a,a=e}Za(t,!0,r,null,i);break;case"together":Za(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function In(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qe(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),Mt|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){for(e=t.child,r=ft(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=ft(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Sp(e,t,r){switch(t.tag){case 3:Gu(t),ir();break;case 5:ku(t);break;case 1:me(t.type)&&Yn(t);break;case 4:Nl(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;R(Zn,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(R(A,A.current&1),t.flags|=128,null):r&t.child.childLanes?Yu(e,t,r):(R(A,A.current&1),e=qe(e,t,r),e!==null?e.sibling:null);R(A,A.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Ku(e,t,r);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),R(A,A.current),n)break;return null;case 22:case 23:return t.lanes=0,Vu(e,t,r)}return qe(e,t,r)}var Xu,bi,Zu,qu;Xu=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};bi=function(){};Zu=function(e,t,r,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,Ct($e.current);var i=null;switch(r){case"input":a=si(e,a),n=si(e,n),i=[];break;case"select":a=W({},a,{value:void 0}),n=W({},n,{value:void 0}),i=[];break;case"textarea":a=ci(e,a),n=ci(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Qn)}pi(r,n);var s;r=null;for(d in a)if(!n.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null)if(d==="style"){var o=a[d];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Dr.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in n){var u=n[d];if(o=a!=null?a[d]:void 0,n.hasOwnProperty(d)&&u!==o&&(u!=null||o!=null))if(d==="style")if(o){for(s in o)!o.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in u)u.hasOwnProperty(s)&&o[s]!==u[s]&&(r||(r={}),r[s]=u[s])}else r||(i||(i=[]),i.push(d,r)),r=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Dr.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&F("scroll",e),i||o===u||(i=[])):(i=i||[]).push(d,u))}r&&(i=i||[]).push("style",r);var d=i;(t.updateQueue=d)&&(t.flags|=4)}};qu=function(e,t,r,n){r!==n&&(t.flags|=4)};function jr(e,t){if(!b)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var a=e.child;a!==null;)r|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)r|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function Ep(e,t,r){var n=t.pendingProps;switch(gl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ae(t),null;case 1:return me(t.type)&&Gn(),ae(t),null;case 3:return n=t.stateNode,sr(),D(fe),D(le),El(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(xn(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ie!==null&&(Gi(Ie),Ie=null))),bi(e,t),ae(t),null;case 5:Sl(t);var a=Ct(Kr.current);if(r=t.type,e!==null&&t.stateNode!=null)Zu(e,t,r,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(v(166));return ae(t),null}if(e=Ct($e.current),xn(t)){n=t.stateNode,r=t.type;var i=t.memoizedProps;switch(n[Ae]=t,n[Gr]=i,e=(t.mode&1)!==0,r){case"dialog":F("cancel",n),F("close",n);break;case"iframe":case"object":case"embed":F("load",n);break;case"video":case"audio":for(a=0;a<Pr.length;a++)F(Pr[a],n);break;case"source":F("error",n);break;case"img":case"image":case"link":F("error",n),F("load",n);break;case"details":F("toggle",n);break;case"input":Jl(n,i),F("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},F("invalid",n);break;case"textarea":ts(n,i),F("invalid",n)}pi(r,i),a=null;for(var s in i)if(i.hasOwnProperty(s)){var o=i[s];s==="children"?typeof o=="string"?n.textContent!==o&&(i.suppressHydrationWarning!==!0&&wn(n.textContent,o,e),a=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(i.suppressHydrationWarning!==!0&&wn(n.textContent,o,e),a=["children",""+o]):Dr.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&F("scroll",n)}switch(r){case"input":dn(n),es(n,i,!0);break;case"textarea":dn(n),rs(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=Qn)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Co(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[Ae]=t,e[Gr]=n,Xu(e,t,!1,!1),t.stateNode=e;e:{switch(s=hi(r,n),r){case"dialog":F("cancel",e),F("close",e),a=n;break;case"iframe":case"object":case"embed":F("load",e),a=n;break;case"video":case"audio":for(a=0;a<Pr.length;a++)F(Pr[a],e);a=n;break;case"source":F("error",e),a=n;break;case"img":case"image":case"link":F("error",e),F("load",e),a=n;break;case"details":F("toggle",e),a=n;break;case"input":Jl(e,n),a=si(e,n),F("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=W({},n,{value:void 0}),F("invalid",e);break;case"textarea":ts(e,n),a=ci(e,n),F("invalid",e);break;default:a=n}pi(r,a),o=a;for(i in o)if(o.hasOwnProperty(i)){var u=o[i];i==="style"?Lo(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Po(e,u)):i==="children"?typeof u=="string"?(r!=="textarea"||u!=="")&&Hr(e,u):typeof u=="number"&&Hr(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Dr.hasOwnProperty(i)?u!=null&&i==="onScroll"&&F("scroll",e):u!=null&&tl(e,i,u,s))}switch(r){case"input":dn(e),es(e,n,!1);break;case"textarea":dn(e),rs(e);break;case"option":n.value!=null&&e.setAttribute("value",""+mt(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?Xt(e,!!n.multiple,i,!1):n.defaultValue!=null&&Xt(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Qn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ae(t),null;case 6:if(e&&t.stateNode!=null)qu(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(v(166));if(r=Ct(Kr.current),Ct($e.current),xn(t)){if(n=t.stateNode,r=t.memoizedProps,n[Ae]=t,(i=n.nodeValue!==r)&&(e=xe,e!==null))switch(e.tag){case 3:wn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&wn(n.nodeValue,r,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[Ae]=t,t.stateNode=n}return ae(t),null;case 13:if(D(A),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(b&&we!==null&&t.mode&1&&!(t.flags&128))gu(),ir(),t.flags|=98560,i=!1;else if(i=xn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(v(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(v(317));i[Ae]=t}else ir(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ae(t),i=!1}else Ie!==null&&(Gi(Ie),Ie=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||A.current&1?K===0&&(K=3):Dl())),t.updateQueue!==null&&(t.flags|=4),ae(t),null);case 4:return sr(),bi(e,t),e===null&&Vr(t.stateNode.containerInfo),ae(t),null;case 10:return xl(t.type._context),ae(t),null;case 17:return me(t.type)&&Gn(),ae(t),null;case 19:if(D(A),i=t.memoizedState,i===null)return ae(t),null;if(n=(t.flags&128)!==0,s=i.rendering,s===null)if(n)jr(i,!1);else{if(K!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=ea(e),s!==null){for(t.flags|=128,jr(i,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)i=r,e=n,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return R(A,A.current&1|2),t.child}e=e.sibling}i.tail!==null&&Q()>ur&&(t.flags|=128,n=!0,jr(i,!1),t.lanes=4194304)}else{if(!n)if(e=ea(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),jr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!b)return ae(t),null}else 2*Q()-i.renderingStartTime>ur&&r!==1073741824&&(t.flags|=128,n=!0,jr(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(r=i.last,r!==null?r.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Q(),t.sibling=null,r=A.current,R(A,n?r&1|2:r&1),t):(ae(t),null);case 22:case 23:return Fl(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?ye&1073741824&&(ae(t),t.subtreeFlags&6&&(t.flags|=8192)):ae(t),null;case 24:return null;case 25:return null}throw Error(v(156,t.tag))}function Cp(e,t){switch(gl(t),t.tag){case 1:return me(t.type)&&Gn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return sr(),D(fe),D(le),El(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Sl(t),null;case 13:if(D(A),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));ir()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return D(A),null;case 4:return sr(),null;case 10:return xl(t.type._context),null;case 22:case 23:return Fl(),null;case 24:return null;default:return null}}var Nn=!1,ie=!1,Pp=typeof WeakSet=="function"?WeakSet:Set,j=null;function Yt(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){$(e,t,n)}else r.current=null}function Ai(e,t,r){try{r()}catch(n){$(e,t,n)}}var Vs=!1;function _p(e,t){if(Ni=$n,e=nu(),fl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var s=0,o=-1,u=-1,d=0,g=0,m=e,f=null;t:for(;;){for(var w;m!==r||a!==0&&m.nodeType!==3||(o=s+a),m!==i||n!==0&&m.nodeType!==3||(u=s+n),m.nodeType===3&&(s+=m.nodeValue.length),(w=m.firstChild)!==null;)f=m,m=w;for(;;){if(m===e)break t;if(f===r&&++d===a&&(o=s),f===i&&++g===n&&(u=s),(w=m.nextSibling)!==null)break;m=f,f=m.parentNode}m=w}r=o===-1||u===-1?null:{start:o,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(Si={focusedElem:e,selectionRange:r},$n=!1,j=t;j!==null;)if(t=j,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,j=e;else for(;j!==null;){t=j;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var k=x.memoizedProps,H=x.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?k:Me(t.type,k),H);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(y){$(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,j=e;break}j=t.return}return x=Vs,Vs=!1,x}function Ir(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ai(t,r,i)}a=a.next}while(a!==n)}}function va(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Ui(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Ju(e){var t=e.alternate;t!==null&&(e.alternate=null,Ju(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ae],delete t[Gr],delete t[Pi],delete t[cp],delete t[dp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ec(e){return e.tag===5||e.tag===3||e.tag===4}function Qs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ec(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Wi(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Qn));else if(n!==4&&(e=e.child,e!==null))for(Wi(e,t,r),e=e.sibling;e!==null;)Wi(e,t,r),e=e.sibling}function $i(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for($i(e,t,r),e=e.sibling;e!==null;)$i(e,t,r),e=e.sibling}var ee=null,Oe=!1;function et(e,t,r){for(r=r.child;r!==null;)tc(e,t,r),r=r.sibling}function tc(e,t,r){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(ca,r)}catch{}switch(r.tag){case 5:ie||Yt(r,t);case 6:var n=ee,a=Oe;ee=null,et(e,t,r),ee=n,Oe=a,ee!==null&&(Oe?(e=ee,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):ee.removeChild(r.stateNode));break;case 18:ee!==null&&(Oe?(e=ee,r=r.stateNode,e.nodeType===8?Ba(e.parentNode,r):e.nodeType===1&&Ba(e,r),Wr(e)):Ba(ee,r.stateNode));break;case 4:n=ee,a=Oe,ee=r.stateNode.containerInfo,Oe=!0,et(e,t,r),ee=n,Oe=a;break;case 0:case 11:case 14:case 15:if(!ie&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&Ai(r,t,s),a=a.next}while(a!==n)}et(e,t,r);break;case 1:if(!ie&&(Yt(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){$(r,t,o)}et(e,t,r);break;case 21:et(e,t,r);break;case 22:r.mode&1?(ie=(n=ie)||r.memoizedState!==null,et(e,t,r),ie=n):et(e,t,r);break;default:et(e,t,r)}}function Gs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Pp),t.forEach(function(n){var a=Dp.bind(null,e,n);r.has(n)||(r.add(n),n.then(a,a))})}}function Te(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var a=r[n];try{var i=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:ee=o.stateNode,Oe=!1;break e;case 3:ee=o.stateNode.containerInfo,Oe=!0;break e;case 4:ee=o.stateNode.containerInfo,Oe=!0;break e}o=o.return}if(ee===null)throw Error(v(160));tc(i,s,a),ee=null,Oe=!1;var u=a.alternate;u!==null&&(u.return=null),a.return=null}catch(d){$(a,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)rc(t,e),t=t.sibling}function rc(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Te(t,e),He(e),n&4){try{Ir(3,e,e.return),va(3,e)}catch(k){$(e,e.return,k)}try{Ir(5,e,e.return)}catch(k){$(e,e.return,k)}}break;case 1:Te(t,e),He(e),n&512&&r!==null&&Yt(r,r.return);break;case 5:if(Te(t,e),He(e),n&512&&r!==null&&Yt(r,r.return),e.flags&32){var a=e.stateNode;try{Hr(a,"")}catch(k){$(e,e.return,k)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,s=r!==null?r.memoizedProps:i,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&i.type==="radio"&&i.name!=null&&So(a,i),hi(o,s);var d=hi(o,i);for(s=0;s<u.length;s+=2){var g=u[s],m=u[s+1];g==="style"?Lo(a,m):g==="dangerouslySetInnerHTML"?Po(a,m):g==="children"?Hr(a,m):tl(a,g,m,d)}switch(o){case"input":oi(a,i);break;case"textarea":Eo(a,i);break;case"select":var f=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?Xt(a,!!i.multiple,w,!1):f!==!!i.multiple&&(i.defaultValue!=null?Xt(a,!!i.multiple,i.defaultValue,!0):Xt(a,!!i.multiple,i.multiple?[]:"",!1))}a[Gr]=i}catch(k){$(e,e.return,k)}}break;case 6:if(Te(t,e),He(e),n&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(k){$(e,e.return,k)}}break;case 3:if(Te(t,e),He(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Wr(t.containerInfo)}catch(k){$(e,e.return,k)}break;case 4:Te(t,e),He(e);break;case 13:Te(t,e),He(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Il=Q())),n&4&&Gs(e);break;case 22:if(g=r!==null&&r.memoizedState!==null,e.mode&1?(ie=(d=ie)||g,Te(t,e),ie=d):Te(t,e),He(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!g&&e.mode&1)for(j=e,g=e.child;g!==null;){for(m=j=g;j!==null;){switch(f=j,w=f.child,f.tag){case 0:case 11:case 14:case 15:Ir(4,f,f.return);break;case 1:Yt(f,f.return);var x=f.stateNode;if(typeof x.componentWillUnmount=="function"){n=f,r=f.return;try{t=n,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(k){$(n,r,k)}}break;case 5:Yt(f,f.return);break;case 22:if(f.memoizedState!==null){Ks(m);continue}}w!==null?(w.return=f,j=w):Ks(m)}g=g.sibling}e:for(g=null,m=e;;){if(m.tag===5){if(g===null){g=m;try{a=m.stateNode,d?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=m.stateNode,u=m.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=_o("display",s))}catch(k){$(e,e.return,k)}}}else if(m.tag===6){if(g===null)try{m.stateNode.nodeValue=d?"":m.memoizedProps}catch(k){$(e,e.return,k)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;g===m&&(g=null),m=m.return}g===m&&(g=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Te(t,e),He(e),n&4&&Gs(e);break;case 21:break;default:Te(t,e),He(e)}}function He(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(ec(r)){var n=r;break e}r=r.return}throw Error(v(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Hr(a,""),n.flags&=-33);var i=Qs(e);$i(e,i,a);break;case 3:case 4:var s=n.stateNode.containerInfo,o=Qs(e);Wi(e,o,s);break;default:throw Error(v(161))}}catch(u){$(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lp(e,t,r){j=e,nc(e)}function nc(e,t,r){for(var n=(e.mode&1)!==0;j!==null;){var a=j,i=a.child;if(a.tag===22&&n){var s=a.memoizedState!==null||Nn;if(!s){var o=a.alternate,u=o!==null&&o.memoizedState!==null||ie;o=Nn;var d=ie;if(Nn=s,(ie=u)&&!d)for(j=a;j!==null;)s=j,u=s.child,s.tag===22&&s.memoizedState!==null?Xs(a):u!==null?(u.return=s,j=u):Xs(a);for(;i!==null;)j=i,nc(i),i=i.sibling;j=a,Nn=o,ie=d}Ys(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,j=i):Ys(e)}}function Ys(e){for(;j!==null;){var t=j;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||va(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ie)if(r===null)n.componentDidMount();else{var a=t.elementType===t.type?r.memoizedProps:Me(t.type,r.memoizedProps);n.componentDidUpdate(a,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Ms(t,i,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Ms(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&r.focus();break;case"img":u.src&&(r.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var g=d.memoizedState;if(g!==null){var m=g.dehydrated;m!==null&&Wr(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}ie||t.flags&512&&Ui(t)}catch(f){$(t,t.return,f)}}if(t===e){j=null;break}if(r=t.sibling,r!==null){r.return=t.return,j=r;break}j=t.return}}function Ks(e){for(;j!==null;){var t=j;if(t===e){j=null;break}var r=t.sibling;if(r!==null){r.return=t.return,j=r;break}j=t.return}}function Xs(e){for(;j!==null;){var t=j;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{va(4,t)}catch(u){$(t,r,u)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(u){$(t,a,u)}}var i=t.return;try{Ui(t)}catch(u){$(t,i,u)}break;case 5:var s=t.return;try{Ui(t)}catch(u){$(t,s,u)}}}catch(u){$(t,t.return,u)}if(t===e){j=null;break}var o=t.sibling;if(o!==null){o.return=t.return,j=o;break}j=t.return}}var zp=Math.ceil,na=Je.ReactCurrentDispatcher,Ml=Je.ReactCurrentOwner,Pe=Je.ReactCurrentBatchConfig,M=0,q=null,G=null,te=0,ye=0,Kt=vt(0),K=0,Jr=null,Mt=0,wa=0,Ol=0,Rr=null,pe=null,Il=0,ur=1/0,Be=null,aa=!1,Bi=null,pt=null,Sn=!1,lt=null,ia=0,Fr=0,Vi=null,Rn=-1,Fn=0;function oe(){return M&6?Q():Rn!==-1?Rn:Rn=Q()}function ht(e){return e.mode&1?M&2&&te!==0?te&-te:hp.transition!==null?(Fn===0&&(Fn=Uo()),Fn):(e=I,e!==0||(e=window.event,e=e===void 0?16:Yo(e.type)),e):1}function Fe(e,t,r,n){if(50<Fr)throw Fr=0,Vi=null,Error(v(185));rn(e,r,n),(!(M&2)||e!==q)&&(e===q&&(!(M&2)&&(wa|=r),K===4&&at(e,te)),ge(e,n),r===1&&M===0&&!(t.mode&1)&&(ur=Q()+500,ma&&wt()))}function ge(e,t){var r=e.callbackNode;hd(e,t);var n=Wn(e,e===q?te:0);if(n===0)r!==null&&is(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&is(r),t===1)e.tag===0?pp(Zs.bind(null,e)):hu(Zs.bind(null,e)),op(function(){!(M&6)&&wt()}),r=null;else{switch(Wo(n)){case 1:r=ll;break;case 4:r=bo;break;case 16:r=Un;break;case 536870912:r=Ao;break;default:r=Un}r=dc(r,ac.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function ac(e,t){if(Rn=-1,Fn=0,M&6)throw Error(v(327));var r=e.callbackNode;if(tr()&&e.callbackNode!==r)return null;var n=Wn(e,e===q?te:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=la(e,n);else{t=n;var a=M;M|=2;var i=lc();(q!==e||te!==t)&&(Be=null,ur=Q()+500,Pt(e,t));do try{Op();break}catch(o){ic(e,o)}while(!0);wl(),na.current=i,M=a,G!==null?t=0:(q=null,te=0,t=K)}if(t!==0){if(t===2&&(a=vi(e),a!==0&&(n=a,t=Qi(e,a))),t===1)throw r=Jr,Pt(e,0),at(e,n),ge(e,Q()),r;if(t===6)at(e,n);else{if(a=e.current.alternate,!(n&30)&&!Tp(a)&&(t=la(e,n),t===2&&(i=vi(e),i!==0&&(n=i,t=Qi(e,i))),t===1))throw r=Jr,Pt(e,0),at(e,n),ge(e,Q()),r;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(v(345));case 2:Nt(e,pe,Be);break;case 3:if(at(e,n),(n&130023424)===n&&(t=Il+500-Q(),10<t)){if(Wn(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){oe(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ci(Nt.bind(null,e,pe,Be),t);break}Nt(e,pe,Be);break;case 4:if(at(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var s=31-Re(n);i=1<<s,s=t[s],s>a&&(a=s),n&=~i}if(n=a,n=Q()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*zp(n/1960))-n,10<n){e.timeoutHandle=Ci(Nt.bind(null,e,pe,Be),n);break}Nt(e,pe,Be);break;case 5:Nt(e,pe,Be);break;default:throw Error(v(329))}}}return ge(e,Q()),e.callbackNode===r?ac.bind(null,e):null}function Qi(e,t){var r=Rr;return e.current.memoizedState.isDehydrated&&(Pt(e,t).flags|=256),e=la(e,t),e!==2&&(t=pe,pe=r,t!==null&&Gi(t)),e}function Gi(e){pe===null?pe=e:pe.push.apply(pe,e)}function Tp(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var a=r[n],i=a.getSnapshot;a=a.value;try{if(!De(i(),a))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function at(e,t){for(t&=~Ol,t&=~wa,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Re(t),n=1<<r;e[r]=-1,t&=~n}}function Zs(e){if(M&6)throw Error(v(327));tr();var t=Wn(e,0);if(!(t&1))return ge(e,Q()),null;var r=la(e,t);if(e.tag!==0&&r===2){var n=vi(e);n!==0&&(t=n,r=Qi(e,n))}if(r===1)throw r=Jr,Pt(e,0),at(e,t),ge(e,Q()),r;if(r===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Nt(e,pe,Be),ge(e,Q()),null}function Rl(e,t){var r=M;M|=1;try{return e(t)}finally{M=r,M===0&&(ur=Q()+500,ma&&wt())}}function Ot(e){lt!==null&&lt.tag===0&&!(M&6)&&tr();var t=M;M|=1;var r=Pe.transition,n=I;try{if(Pe.transition=null,I=1,e)return e()}finally{I=n,Pe.transition=r,M=t,!(M&6)&&wt()}}function Fl(){ye=Kt.current,D(Kt)}function Pt(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,sp(r)),G!==null)for(r=G.return;r!==null;){var n=r;switch(gl(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Gn();break;case 3:sr(),D(fe),D(le),El();break;case 5:Sl(n);break;case 4:sr();break;case 13:D(A);break;case 19:D(A);break;case 10:xl(n.type._context);break;case 22:case 23:Fl()}r=r.return}if(q=e,G=e=ft(e.current,null),te=ye=t,K=0,Jr=null,Ol=wa=Mt=0,pe=Rr=null,Et!==null){for(t=0;t<Et.length;t++)if(r=Et[t],n=r.interleaved,n!==null){r.interleaved=null;var a=n.next,i=r.pending;if(i!==null){var s=i.next;i.next=a,n.next=s}r.pending=n}Et=null}return e}function ic(e,t){do{var r=G;try{if(wl(),Mn.current=ra,ta){for(var n=U.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}ta=!1}if(Tt=0,Z=Y=U=null,Or=!1,Xr=0,Ml.current=null,r===null||r.return===null){K=1,Jr=t,G=null;break}e:{var i=e,s=r.return,o=r,u=t;if(t=te,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,g=o,m=g.tag;if(!(g.mode&1)&&(m===0||m===11||m===15)){var f=g.alternate;f?(g.updateQueue=f.updateQueue,g.memoizedState=f.memoizedState,g.lanes=f.lanes):(g.updateQueue=null,g.memoizedState=null)}var w=Hs(s);if(w!==null){w.flags&=-257,bs(w,s,o,i,t),w.mode&1&&Ds(i,d,t),t=w,u=d;var x=t.updateQueue;if(x===null){var k=new Set;k.add(u),t.updateQueue=k}else x.add(u);break e}else{if(!(t&1)){Ds(i,d,t),Dl();break e}u=Error(v(426))}}else if(b&&o.mode&1){var H=Hs(s);if(H!==null){!(H.flags&65536)&&(H.flags|=256),bs(H,s,o,i,t),yl(or(u,o));break e}}i=u=or(u,o),K!==4&&(K=2),Rr===null?Rr=[i]:Rr.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=Wu(i,u,t);Ts(i,p);break e;case 1:o=u;var c=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(pt===null||!pt.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var y=$u(i,o,t);Ts(i,y);break e}}i=i.return}while(i!==null)}oc(r)}catch(N){t=N,G===r&&r!==null&&(G=r=r.return);continue}break}while(!0)}function lc(){var e=na.current;return na.current=ra,e===null?ra:e}function Dl(){(K===0||K===3||K===2)&&(K=4),q===null||!(Mt&268435455)&&!(wa&268435455)||at(q,te)}function la(e,t){var r=M;M|=2;var n=lc();(q!==e||te!==t)&&(Be=null,Pt(e,t));do try{Mp();break}catch(a){ic(e,a)}while(!0);if(wl(),M=r,na.current=n,G!==null)throw Error(v(261));return q=null,te=0,K}function Mp(){for(;G!==null;)sc(G)}function Op(){for(;G!==null&&!ad();)sc(G)}function sc(e){var t=cc(e.alternate,e,ye);e.memoizedProps=e.pendingProps,t===null?oc(e):G=t,Ml.current=null}function oc(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=Cp(r,t),r!==null){r.flags&=32767,G=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{K=6,G=null;return}}else if(r=Ep(r,t,ye),r!==null){G=r;return}if(t=t.sibling,t!==null){G=t;return}G=t=e}while(t!==null);K===0&&(K=5)}function Nt(e,t,r){var n=I,a=Pe.transition;try{Pe.transition=null,I=1,Ip(e,t,r,n)}finally{Pe.transition=a,I=n}return null}function Ip(e,t,r,n){do tr();while(lt!==null);if(M&6)throw Error(v(327));r=e.finishedWork;var a=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var i=r.lanes|r.childLanes;if(fd(e,i),e===q&&(G=q=null,te=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||Sn||(Sn=!0,dc(Un,function(){return tr(),null})),i=(r.flags&15990)!==0,r.subtreeFlags&15990||i){i=Pe.transition,Pe.transition=null;var s=I;I=1;var o=M;M|=4,Ml.current=null,_p(e,r),rc(r,e),ep(Si),$n=!!Ni,Si=Ni=null,e.current=r,Lp(r),id(),M=o,I=s,Pe.transition=i}else e.current=r;if(Sn&&(Sn=!1,lt=e,ia=a),i=e.pendingLanes,i===0&&(pt=null),od(r.stateNode),ge(e,Q()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)a=t[r],n(a.value,{componentStack:a.stack,digest:a.digest});if(aa)throw aa=!1,e=Bi,Bi=null,e;return ia&1&&e.tag!==0&&tr(),i=e.pendingLanes,i&1?e===Vi?Fr++:(Fr=0,Vi=e):Fr=0,wt(),null}function tr(){if(lt!==null){var e=Wo(ia),t=Pe.transition,r=I;try{if(Pe.transition=null,I=16>e?16:e,lt===null)var n=!1;else{if(e=lt,lt=null,ia=0,M&6)throw Error(v(331));var a=M;for(M|=4,j=e.current;j!==null;){var i=j,s=i.child;if(j.flags&16){var o=i.deletions;if(o!==null){for(var u=0;u<o.length;u++){var d=o[u];for(j=d;j!==null;){var g=j;switch(g.tag){case 0:case 11:case 15:Ir(8,g,i)}var m=g.child;if(m!==null)m.return=g,j=m;else for(;j!==null;){g=j;var f=g.sibling,w=g.return;if(Ju(g),g===d){j=null;break}if(f!==null){f.return=w,j=f;break}j=w}}}var x=i.alternate;if(x!==null){var k=x.child;if(k!==null){x.child=null;do{var H=k.sibling;k.sibling=null,k=H}while(k!==null)}}j=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,j=s;else e:for(;j!==null;){if(i=j,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ir(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,j=p;break e}j=i.return}}var c=e.current;for(j=c;j!==null;){s=j;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,j=h;else e:for(s=c;j!==null;){if(o=j,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:va(9,o)}}catch(N){$(o,o.return,N)}if(o===s){j=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,j=y;break e}j=o.return}}if(M=a,wt(),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(ca,e)}catch{}n=!0}return n}finally{I=r,Pe.transition=t}}return!1}function qs(e,t,r){t=or(r,t),t=Wu(e,t,1),e=dt(e,t,1),t=oe(),e!==null&&(rn(e,1,t),ge(e,t))}function $(e,t,r){if(e.tag===3)qs(e,e,r);else for(;t!==null;){if(t.tag===3){qs(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(pt===null||!pt.has(n))){e=or(r,e),e=$u(t,e,1),t=dt(t,e,1),e=oe(),t!==null&&(rn(t,1,e),ge(t,e));break}}t=t.return}}function Rp(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=oe(),e.pingedLanes|=e.suspendedLanes&r,q===e&&(te&r)===r&&(K===4||K===3&&(te&130023424)===te&&500>Q()-Il?Pt(e,0):Ol|=r),ge(e,t)}function uc(e,t){t===0&&(e.mode&1?(t=fn,fn<<=1,!(fn&130023424)&&(fn=4194304)):t=1);var r=oe();e=Ze(e,t),e!==null&&(rn(e,t,r),ge(e,r))}function Fp(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),uc(e,r)}function Dp(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(r=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(v(314))}n!==null&&n.delete(t),uc(e,r)}var cc;cc=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||fe.current)he=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return he=!1,Sp(e,t,r);he=!!(e.flags&131072)}else he=!1,b&&t.flags&1048576&&fu(t,Xn,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;In(e,t),e=t.pendingProps;var a=ar(t,le.current);er(t,r),a=Pl(null,t,n,e,a,r);var i=_l();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,me(n)?(i=!0,Yn(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,jl(t),a.updater=ya,t.stateNode=a,a._reactInternals=t,Oi(t,n,e,r),t=Fi(null,t,n,!0,i,r)):(t.tag=0,b&&i&&ml(t),se(null,t,a,r),t=t.child),t;case 16:n=t.elementType;e:{switch(In(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=bp(n),e=Me(n,e),a){case 0:t=Ri(null,t,n,e,r);break e;case 1:t=Ws(null,t,n,e,r);break e;case 11:t=As(null,t,n,e,r);break e;case 14:t=Us(null,t,n,Me(n.type,e),r);break e}throw Error(v(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Me(n,a),Ri(e,t,n,a,r);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Me(n,a),Ws(e,t,n,a,r);case 3:e:{if(Gu(t),e===null)throw Error(v(387));n=t.pendingProps,i=t.memoizedState,a=i.element,xu(e,t),Jn(t,n,null,r);var s=t.memoizedState;if(n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=or(Error(v(423)),t),t=$s(e,t,n,r,a);break e}else if(n!==a){a=or(Error(v(424)),t),t=$s(e,t,n,r,a);break e}else for(we=ct(t.stateNode.containerInfo.firstChild),xe=t,b=!0,Ie=null,r=vu(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(ir(),n===a){t=qe(e,t,r);break e}se(e,t,n,r)}t=t.child}return t;case 5:return ku(t),e===null&&zi(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,s=a.children,Ei(n,a)?s=null:i!==null&&Ei(n,i)&&(t.flags|=32),Qu(e,t),se(e,t,s,r),t.child;case 6:return e===null&&zi(t),null;case 13:return Yu(e,t,r);case 4:return Nl(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=lr(t,null,n,r):se(e,t,n,r),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Me(n,a),As(e,t,n,a,r);case 7:return se(e,t,t.pendingProps,r),t.child;case 8:return se(e,t,t.pendingProps.children,r),t.child;case 12:return se(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,s=a.value,R(Zn,n._currentValue),n._currentValue=s,i!==null)if(De(i.value,s)){if(i.children===a.children&&!fe.current){t=qe(e,t,r);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){s=i.child;for(var u=o.firstContext;u!==null;){if(u.context===n){if(i.tag===1){u=Ye(-1,r&-r),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var g=d.pending;g===null?u.next=u:(u.next=g.next,g.next=u),d.pending=u}}i.lanes|=r,u=i.alternate,u!==null&&(u.lanes|=r),Ti(i.return,r,t),o.lanes|=r;break}u=u.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(v(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),Ti(s,r,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}se(e,t,a.children,r),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,er(t,r),a=_e(a),n=n(a),t.flags|=1,se(e,t,n,r),t.child;case 14:return n=t.type,a=Me(n,t.pendingProps),a=Me(n.type,a),Us(e,t,n,a,r);case 15:return Bu(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Me(n,a),In(e,t),t.tag=1,me(n)?(e=!0,Yn(t)):e=!1,er(t,r),Uu(t,n,a),Oi(t,n,a,r),Fi(null,t,n,!0,e,r);case 19:return Ku(e,t,r);case 22:return Vu(e,t,r)}throw Error(v(156,t.tag))};function dc(e,t){return Ho(e,t)}function Hp(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ce(e,t,r,n){return new Hp(e,t,r,n)}function Hl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bp(e){if(typeof e=="function")return Hl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===nl)return 11;if(e===al)return 14}return 2}function ft(e,t){var r=e.alternate;return r===null?(r=Ce(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Dn(e,t,r,n,a,i){var s=2;if(n=e,typeof e=="function")Hl(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case bt:return _t(r.children,a,i,t);case rl:s=8,a|=8;break;case ni:return e=Ce(12,r,t,a|2),e.elementType=ni,e.lanes=i,e;case ai:return e=Ce(13,r,t,a),e.elementType=ai,e.lanes=i,e;case ii:return e=Ce(19,r,t,a),e.elementType=ii,e.lanes=i,e;case ko:return xa(r,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case wo:s=10;break e;case xo:s=9;break e;case nl:s=11;break e;case al:s=14;break e;case tt:s=16,n=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return t=Ce(s,r,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function _t(e,t,r,n){return e=Ce(7,e,n,t),e.lanes=r,e}function xa(e,t,r,n){return e=Ce(22,e,n,t),e.elementType=ko,e.lanes=r,e.stateNode={isHidden:!1},e}function qa(e,t,r){return e=Ce(6,e,null,t),e.lanes=r,e}function Ja(e,t,r){return t=Ce(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Ap(e,t,r,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oa(0),this.expirationTimes=Oa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oa(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function bl(e,t,r,n,a,i,s,o,u){return e=new Ap(e,t,r,o,u),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Ce(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},jl(i),e}function Up(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ht,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function pc(e){if(!e)return gt;e=e._reactInternals;e:{if(Rt(e)!==e||e.tag!==1)throw Error(v(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(v(171))}if(e.tag===1){var r=e.type;if(me(r))return pu(e,r,t)}return t}function hc(e,t,r,n,a,i,s,o,u){return e=bl(r,n,!0,e,a,i,s,o,u),e.context=pc(null),r=e.current,n=oe(),a=ht(r),i=Ye(n,a),i.callback=t??null,dt(r,i,a),e.current.lanes=a,rn(e,a,n),ge(e,n),e}function ka(e,t,r,n){var a=t.current,i=oe(),s=ht(a);return r=pc(r),t.context===null?t.context=r:t.pendingContext=r,t=Ye(i,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=dt(a,t,s),e!==null&&(Fe(e,a,s,i),Tn(e,a,s)),s}function sa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Js(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Al(e,t){Js(e,t),(e=e.alternate)&&Js(e,t)}function Wp(){return null}var fc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ul(e){this._internalRoot=e}ja.prototype.render=Ul.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));ka(e,t,null,null)};ja.prototype.unmount=Ul.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ot(function(){ka(null,e,null,null)}),t[Xe]=null}};function ja(e){this._internalRoot=e}ja.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vo();e={blockedOn:null,target:e,priority:t};for(var r=0;r<nt.length&&t!==0&&t<nt[r].priority;r++);nt.splice(r,0,e),r===0&&Go(e)}};function Wl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Na(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function eo(){}function $p(e,t,r,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var d=sa(s);i.call(d)}}var s=hc(t,n,e,0,null,!1,!1,"",eo);return e._reactRootContainer=s,e[Xe]=s.current,Vr(e.nodeType===8?e.parentNode:e),Ot(),s}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var o=n;n=function(){var d=sa(u);o.call(d)}}var u=bl(e,0,!1,null,null,!1,!1,"",eo);return e._reactRootContainer=u,e[Xe]=u.current,Vr(e.nodeType===8?e.parentNode:e),Ot(function(){ka(t,u,r,n)}),u}function Sa(e,t,r,n,a){var i=r._reactRootContainer;if(i){var s=i;if(typeof a=="function"){var o=a;a=function(){var u=sa(s);o.call(u)}}ka(t,s,e,a)}else s=$p(r,t,e,a,n);return sa(s)}$o=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Cr(t.pendingLanes);r!==0&&(sl(t,r|1),ge(t,Q()),!(M&6)&&(ur=Q()+500,wt()))}break;case 13:Ot(function(){var n=Ze(e,1);if(n!==null){var a=oe();Fe(n,e,1,a)}}),Al(e,1)}};ol=function(e){if(e.tag===13){var t=Ze(e,134217728);if(t!==null){var r=oe();Fe(t,e,134217728,r)}Al(e,134217728)}};Bo=function(e){if(e.tag===13){var t=ht(e),r=Ze(e,t);if(r!==null){var n=oe();Fe(r,e,t,n)}Al(e,t)}};Vo=function(){return I};Qo=function(e,t){var r=I;try{return I=e,t()}finally{I=r}};mi=function(e,t,r){switch(t){case"input":if(oi(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var a=fa(n);if(!a)throw Error(v(90));No(n),oi(n,a)}}}break;case"textarea":Eo(e,r);break;case"select":t=r.value,t!=null&&Xt(e,!!r.multiple,t,!1)}};Mo=Rl;Oo=Ot;var Bp={usingClientEntryPoint:!1,Events:[an,$t,fa,zo,To,Rl]},Nr={findFiberByHostInstance:St,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vp={bundleType:Nr.bundleType,version:Nr.version,rendererPackageName:Nr.rendererPackageName,rendererConfig:Nr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Je.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Fo(e),e===null?null:e.stateNode},findFiberByHostInstance:Nr.findFiberByHostInstance||Wp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var En=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!En.isDisabled&&En.supportsFiber)try{ca=En.inject(Vp),We=En}catch{}}je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bp;je.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wl(t))throw Error(v(200));return Up(e,t,null,r)};je.createRoot=function(e,t){if(!Wl(e))throw Error(v(299));var r=!1,n="",a=fc;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=bl(e,1,!1,null,null,r,!1,n,a),e[Xe]=t.current,Vr(e.nodeType===8?e.parentNode:e),new Ul(t)};je.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=Fo(t),e=e===null?null:e.stateNode,e};je.flushSync=function(e){return Ot(e)};je.hydrate=function(e,t,r){if(!Na(t))throw Error(v(200));return Sa(null,e,t,!0,r)};je.hydrateRoot=function(e,t,r){if(!Wl(e))throw Error(v(405));var n=r!=null&&r.hydratedSources||null,a=!1,i="",s=fc;if(r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(i=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=hc(t,null,e,1,r??null,a,!1,i,s),e[Xe]=t.current,Vr(e),n)for(e=0;e<n.length;e++)r=n[e],a=r._getVersion,a=a(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,a]:t.mutableSourceEagerHydrationData.push(r,a);return new ja(t)};je.render=function(e,t,r){if(!Na(t))throw Error(v(200));return Sa(null,e,t,!1,r)};je.unmountComponentAtNode=function(e){if(!Na(e))throw Error(v(40));return e._reactRootContainer?(Ot(function(){Sa(null,null,e,!1,function(){e._reactRootContainer=null,e[Xe]=null})}),!0):!1};je.unstable_batchedUpdates=Rl;je.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Na(r))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return Sa(e,t,r,!1,n)};je.version="18.3.1-next-f1338f8080-20240426";function mc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mc)}catch(e){console.error(e)}}mc(),mo.exports=je;var Qp=mo.exports,gc,to=Qp;gc=to.createRoot,to.hydrateRoot;const O={home:"/",startHere:"/start-here",resources:"/resources",howItWorks:"/how-it-works",programs:"/programs",getInvolved:"/get-involved",about:"/about"},ve={housing:`${O.resources}#housing-and-shelter`,mentalHealth:`${O.resources}#mental-health-support`,college:`${O.resources}#college-and-scholarships`,trade:`${O.resources}#trade-career-training`,military:`${O.resources}#military-guidance`},rr={volunteer:`${O.getInvolved}#volunteer`,partner:`${O.getInvolved}#partner`,donate:`${O.getInvolved}#donate`},Yi="pathway:navigate";function oa(e){return e?e.length>1&&e.endsWith("/")?e.slice(0,-1):e:O.home}function ro(){return typeof window>"u"?{pathname:O.home,hash:""}:{pathname:oa(window.location.pathname),hash:decodeURIComponent(window.location.hash.slice(1))}}function Gp(e){return typeof window>"u"?()=>{}:(window.addEventListener("popstate",e),window.addEventListener("hashchange",e),window.addEventListener(Yi,e),()=>{window.removeEventListener("popstate",e),window.removeEventListener("hashchange",e),window.removeEventListener(Yi,e)})}function yc(e){return e?e.startsWith("#")?!0:/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(e)?!1:e.startsWith("/"):!1}function Yp(e,t){if(typeof window>"u")return;if(!yc(e)){window.location.assign(e);return}const r=oa(window.location.pathname),n=`${window.location.origin}${r}`,a=new URL(e,n),i=oa(a.pathname),s=a.hash,o=`${i}${s}`,u=`${r}${window.location.hash}`;o!==u&&window.history["pushState"](null,"",o),window.dispatchEvent(new Event(Yi))}function $l(...e){return e.filter(Boolean).join(" ")}function Kp(e){return e.button===0&&!e.defaultPrevented&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&!e.shiftKey}function Xp({children:e}){return l.jsx("div",{className:"page-bg",children:l.jsx("div",{className:"site-shell stack-xl",children:e})})}function J({children:e,className:t,href:r,variant:n="primary",...a}){const i=$l("btn",n==="primary"?"btn-primary":"btn-secondary",t);if(r){const o=a;return l.jsx(hr,{className:i,href:r,...o,children:e})}const s=a;return l.jsx("button",{className:i,type:"button",...s,children:e})}function hr({children:e,href:t,onClick:r,target:n,download:a,...i}){const s=yc(t);return l.jsx("a",{href:t,target:n,download:a,onClick:o=>{r==null||r(o),!(!s||n==="_blank"||a)&&Kp(o)&&(o.preventDefault(),Yp(t))},...i,children:e})}function de({children:e,className:t,...r}){return l.jsx("span",{className:$l("badge",t),...r,children:e})}function ei({children:e,className:t,...r}){return l.jsx(hr,{className:$l("link-inline",t),...r,children:e})}const Bl=[{label:"Start Here",href:O.startHere},{label:"Resources",href:O.resources},{label:"How It Works",href:O.howItWorks},{label:"Programs",href:O.programs},{label:"Get Involved",href:O.getInvolved},{label:"About",href:O.about}];function en(...e){return e.filter(Boolean).join(" ")}function Zp(e){const t=()=>typeof window<"u"?window.matchMedia(e).matches:!1,[r,n]=Ue.useState(t);return Ue.useEffect(()=>{const a=window.matchMedia(e),i=s=>n(s.matches);return n(a.matches),typeof a.addEventListener=="function"?(a.addEventListener("change",i),()=>a.removeEventListener("change",i)):(a.addListener(i),()=>a.removeListener(i))},[e]),r}function Vl(){return typeof window<"u"?oa(window.location.pathname):O.home}function qp({children:e,className:t,style:r,...n}){return l.jsx("main",{id:"main-content",className:en("section-space page-container",t),style:r,...n,children:e})}function vc(){return l.jsxs(hr,{href:O.home,"aria-label":"Pathway home",className:"shell-wordmark",children:[l.jsx("span",{"aria-hidden":"true",className:"shell-wordmark-mark",children:"P"}),l.jsxs("span",{className:"shell-wordmark-copy",children:[l.jsx("span",{className:"heading-md shell-wordmark-title",children:"Pathway"}),l.jsx("span",{className:"body-sm shell-wordmark-tagline",children:"Steady support through life transitions"})]})]})}function Jp(){const e=Vl();return l.jsx("nav",{"aria-label":"Primary",children:l.jsx("ul",{className:"shell-nav-list",children:Bl.map(t=>l.jsx("li",{children:l.jsx(hr,{href:t.href,"aria-current":e===t.href?"page":void 0,className:en("shell-nav-link",e===t.href&&"shell-nav-link-active"),children:t.label})},t.label))})})}function eh({isOpen:e,onToggle:t,onNavigate:r}){const n=Vl();return l.jsxs("div",{className:"stack-md",children:[l.jsxs("div",{className:"shell-mobile-top",children:[l.jsx(vc,{}),l.jsx(J,{"aria-controls":"pathway-mobile-nav","aria-expanded":e,"aria-label":e?"Close navigation menu":"Open navigation menu",onClick:t,variant:"secondary",children:e?"Close":"Menu"})]}),e?l.jsx("nav",{id:"pathway-mobile-nav","aria-label":"Mobile primary",children:l.jsx("ul",{className:"shell-mobile-list",children:Bl.map(a=>l.jsx("li",{children:l.jsxs(hr,{href:a.href,onClick:r,"aria-current":n===a.href?"page":void 0,className:en("shell-mobile-link",n===a.href&&"shell-mobile-link-active"),children:[l.jsx("span",{children:a.label}),l.jsx("span",{"aria-hidden":"true",children:"+"})]})},a.label))})}):null]})}function th({isMobile:e}){const[t,r]=Ue.useState(!1);return Ue.useEffect(()=>{e||r(!1)},[e]),l.jsxs("header",{className:"section-space shell-header",children:[l.jsx("a",{href:"#main-content",className:"shell-skip-link",children:"Skip to main content"}),l.jsx("div",{className:"section-panel shell-header-bar",children:e?l.jsx(eh,{isOpen:t,onNavigate:()=>r(!1),onToggle:()=>r(n=>!n)}):l.jsxs("div",{className:"shell-header-desktop",children:[l.jsx(vc,{}),l.jsx(Jp,{})]})})]})}function rh({isMobile:e}){const t=Vl();return l.jsx("footer",{className:"section-space",children:l.jsx("div",{className:"section-panel shell-footer-panel",children:l.jsxs("div",{className:en("shell-footer-grid",e&&"shell-footer-grid-mobile"),children:[l.jsxs("div",{className:"shell-footer-group",children:[l.jsx("p",{className:"eyebrow",children:"Mission"}),l.jsx("h2",{className:"heading-md shell-footer-mission",children:"Clear steps, steady support, and practical guidance for change."}),l.jsx("p",{className:"body-md shell-footer-text",children:"Pathway helps people move through life transitions with career foundations, housing guidance, education access, and mentorship that feel calm, clear, and possible."})]}),l.jsxs("div",{className:"shell-footer-group",children:[l.jsx("p",{className:"eyebrow",children:"Contact"}),l.jsx(ei,{href:"mailto:duncancmacmillan999@gmail.com",children:"duncancmacmillan999@gmail.com"}),l.jsx(ei,{href:"https://instagram.com/pathwayofsteps",rel:"noreferrer",target:"_blank",children:"@pathwayofsteps"})]}),l.jsxs("div",{className:"shell-footer-group",children:[l.jsx("p",{className:"eyebrow",children:"Navigation"}),l.jsx("nav",{"aria-label":"Footer",children:l.jsx("ul",{className:"shell-footer-nav",children:Bl.map(r=>l.jsx("li",{children:l.jsx(ei,{href:r.href,"aria-current":t===r.href?"page":void 0,className:en(t===r.href&&"shell-footer-link-active"),children:r.label})},r.label))})})]})]})})})}function Ft({children:e,mainClassName:t,mainStyle:r}){const n=Zp("(max-width: 860px)");return l.jsxs(Xp,{children:[l.jsx(th,{isMobile:n}),l.jsx(qp,{className:t,style:r,children:e}),l.jsx(rh,{isMobile:n})]})}const nh=["Connect people to trusted resources","Help guide decisions","Support life transitions","Provide mentorship and ongoing support"],ah=`
  .pathway-about-intro {
    max-width: 64ch;
  }

  .pathway-about-title,
  .pathway-about-body,
  .pathway-about-section-title,
  .pathway-about-section-body,
  .pathway-about-item,
  .pathway-about-closing-text {
    margin: 0;
  }

  .pathway-about-split {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
    align-items: start;
  }

  .pathway-about-copy {
    max-width: 58ch;
  }

  .pathway-about-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-about-item {
    padding: 1rem 1.1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
    color: var(--color-heading);
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-about-approach {
    max-width: 60ch;
  }

  .pathway-about-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-about-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 900px) {
    .pathway-about-split {
      grid-template-columns: 1fr;
    }
  }
`;function ih(){return l.jsxs(Ft,{children:[l.jsx("style",{children:ah}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"section-panel hero-panel stack-lg",children:l.jsxs("div",{className:"stack-md pathway-about-intro",children:[l.jsx(de,{children:"About Pathway"}),l.jsx("h1",{className:"heading-display pathway-about-title",children:"About Pathway"}),l.jsx("p",{className:"body-lg pathway-about-body",children:"Pathway helps people find direction, access resources, and take their next step forward."})]})})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-why-exists-title",children:l.jsx("div",{className:"section-panel stack-lg",children:l.jsxs("div",{className:"pathway-about-split",children:[l.jsxs("div",{className:"stack-sm pathway-about-copy",children:[l.jsx("h2",{id:"pathway-why-exists-title",className:"heading-lg pathway-about-section-title",children:"Why Pathway exists"}),l.jsx("p",{className:"body-md pathway-about-section-body",children:"Many people feel lost or unsure about what to do next. It can be hard to know where to start when life feels uncertain."}),l.jsx("p",{className:"body-md pathway-about-section-body",children:"Pathway was created to bring clarity, support, and practical direction so people can move toward stability, opportunity, and independence."})]}),l.jsxs("div",{className:"stack-sm",children:[l.jsx("h2",{className:"heading-lg pathway-about-section-title",children:"What we do"}),l.jsx("div",{className:"pathway-about-list","aria-label":"What Pathway does",children:nh.map(e=>l.jsx("div",{className:"pathway-about-item",children:e},e))})]})]})})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-approach-title",children:l.jsx("div",{className:"section-panel stack-md",children:l.jsxs("div",{className:"pathway-about-approach stack-sm",children:[l.jsx("h2",{id:"pathway-approach-title",className:"heading-lg pathway-about-section-title",children:"Our approach"}),l.jsx("p",{className:"body-md pathway-about-section-body",children:"Pathway does not give one answer for everyone. We help people explore their options, understand what is available, and find the direction that works best for them."})]})})}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"pathway-about-closing",children:l.jsx("p",{className:"pathway-about-closing-text",children:"We help people move forward."})})})]})}const lh=[{id:"volunteer",title:"Volunteer",description:"Be part of someone’s journey by offering your time, guidance, or support.",buttonLabel:"Learn More",href:rr.volunteer},{id:"partner",title:"Partner",description:"Work with us to expand access to resources, opportunities, and support systems.",buttonLabel:"Learn More",href:rr.partner},{id:"donate",title:"Donate",description:"Help us reach more people and continue building pathways forward.",buttonLabel:"Support Pathway",href:rr.donate}],sh=["Housing","Education","Career Opportunities","Stability"],oh=`
  .pathway-involved-page-intro {
    max-width: 62ch;
  }

  .pathway-involved-page-title,
  .pathway-involved-page-body,
  .pathway-involved-page-card-title,
  .pathway-involved-page-card-body,
  .pathway-involved-page-impact-title,
  .pathway-involved-page-impact-body,
  .pathway-involved-page-impact-item,
  .pathway-involved-page-closing-text {
    margin: 0;
  }

  .pathway-involved-page-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-involved-page-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-involved-page-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-involved-page-card-body {
    max-width: 32ch;
  }

  .pathway-involved-page-card-action {
    margin-top: auto;
  }

  .pathway-involved-page-impact {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr);
    align-items: start;
  }

  .pathway-involved-page-impact-copy {
    max-width: 58ch;
  }

  .pathway-involved-page-impact-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-involved-page-impact-item {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5rem;
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
  }

  .pathway-involved-page-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-involved-page-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 980px) {
    .pathway-involved-page-grid,
    .pathway-involved-page-impact,
    .pathway-involved-page-impact-list {
      grid-template-columns: 1fr;
    }

    .pathway-involved-page-card {
      min-height: auto;
    }
  }
`;function uh(){return l.jsxs(Ft,{children:[l.jsx("style",{children:oh}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"section-panel hero-panel stack-lg",children:l.jsxs("div",{className:"stack-md pathway-involved-page-intro",children:[l.jsx(de,{children:"Support the mission"}),l.jsx("h1",{className:"heading-display pathway-involved-page-title",children:"Get involved"}),l.jsx("p",{className:"body-lg pathway-involved-page-body",children:"There are many ways to support someone’s next step."})]})})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-involvement-options-title",children:l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx("h2",{id:"pathway-involvement-options-title",className:"heading-lg",children:"Ways to get involved"}),l.jsx("p",{className:"body-md",children:"However you choose to help, your support can make it easier for someone to move forward."})]}),l.jsx("div",{className:"pathway-involved-page-grid",children:lh.map(e=>l.jsxs("article",{id:e.id,className:"pathway-involved-page-card",children:[l.jsxs("div",{className:"pathway-involved-page-card-copy",children:[l.jsx("h3",{className:"heading-md pathway-involved-page-card-title",children:e.title}),l.jsx("p",{className:"body-md pathway-involved-page-card-body",children:e.description})]}),l.jsx("div",{className:"pathway-involved-page-card-action",children:l.jsx(J,{href:e.href,variant:"secondary",children:e.buttonLabel})})]},e.title))})]})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-impact-title",children:l.jsx("div",{className:"section-panel stack-lg",children:l.jsxs("div",{className:"pathway-involved-page-impact",children:[l.jsxs("div",{className:"stack-sm pathway-involved-page-impact-copy",children:[l.jsx("h2",{id:"pathway-impact-title",className:"heading-lg pathway-involved-page-impact-title",children:"The impact of support"}),l.jsx("p",{className:"body-md pathway-involved-page-impact-body",children:"Support helps Pathway connect more people to housing, education, career opportunities, and the steady guidance that can lead to greater stability."})]}),l.jsx("div",{className:"pathway-involved-page-impact-list","aria-label":"Areas supported by Pathway",children:sh.map(e=>l.jsx("div",{className:"pathway-involved-page-impact-item",children:e},e))})]})})}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"pathway-involved-page-closing",children:l.jsx("p",{className:"pathway-involved-page-closing-text",children:"Every step forward starts with support."})})})]})}const ch=[{title:"Volunteer",description:"Be part of someone’s journey by offering your time and support.",buttonLabel:"Learn About Volunteering",href:rr.volunteer},{title:"Partner",description:"Work with us to expand access to tools, resources, and opportunities.",buttonLabel:"Explore Partnership Options",href:rr.partner},{title:"Donate",description:"Help us reach more people and continue building pathways forward.",buttonLabel:"Support Pathway",href:rr.donate}],dh=`
  .pathway-involved-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-involved-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-involved-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-involved-title,
  .pathway-involved-description {
    margin: 0;
  }

  .pathway-involved-description {
    max-width: 32ch;
  }

  .pathway-involved-action {
    margin-top: auto;
  }

  .pathway-involved-card .btn {
    width: 100%;
  }

  @media (max-width: 960px) {
    .pathway-involved-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-involved-grid {
      grid-template-columns: 1fr;
    }

    .pathway-involved-card {
      min-height: auto;
    }
  }
`;function ph(){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-get-involved-title",children:[l.jsx("style",{children:dh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Support the mission"}),l.jsx("h2",{id:"pathway-get-involved-title",className:"heading-lg",children:"Get involved"}),l.jsx("p",{className:"body-md",children:"There are many ways to support someone’s next step."})]}),l.jsx("div",{className:"pathway-involved-grid",children:ch.map(e=>l.jsxs("article",{className:"pathway-involved-card",children:[l.jsxs("div",{className:"pathway-involved-copy",children:[l.jsx("h3",{className:"heading-md pathway-involved-title",children:e.title}),l.jsx("p",{className:"body-md pathway-involved-description",children:e.description})]}),l.jsx("div",{className:"pathway-involved-action",children:l.jsx(J,{href:e.href,variant:"secondary",children:e.buttonLabel})})]},e.title))})]})]})}const hh={display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",gap:"clamp(1.5rem, 4vw, 3rem)",alignItems:"center"},fh={maxWidth:"60ch"},mh={maxWidth:"8ch"},gh={maxWidth:"58ch"},yh={position:"relative",minHeight:"clamp(18rem, 42vw, 26rem)",borderRadius:"var(--radius-lg)",border:"1px solid rgba(170, 191, 213, 0.4)",background:"radial-gradient(circle at top left, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.6) 28%, transparent 48%), linear-gradient(160deg, rgba(235, 242, 250, 0.95) 0%, rgba(220, 234, 251, 0.82) 52%, rgba(255, 255, 255, 0.92) 100%)",boxShadow:"var(--shadow-card)",overflow:"hidden"},vh={position:"absolute",inset:"auto auto -16% -8%",width:"68%",aspectRatio:"1 / 1",borderRadius:"999px",background:"radial-gradient(circle, rgba(31, 102, 191, 0.16), transparent 68%)"},ti={position:"absolute",padding:"1rem 1rem 0.95rem",borderRadius:"var(--radius-md)",border:"1px solid rgba(255, 255, 255, 0.78)",background:"rgba(255, 255, 255, 0.88)",boxShadow:"0 16px 32px rgba(16, 45, 74, 0.12)",backdropFilter:"blur(10px)"};function wh({startHereHref:e=O.startHere,exploreResourcesHref:t=O.resources}){return l.jsx("section",{className:"section-space","aria-labelledby":"pathway-hero-title",children:l.jsx("div",{className:"section-panel hero-panel",children:l.jsxs("div",{style:hh,children:[l.jsxs("div",{className:"stack-lg",children:[l.jsxs("div",{className:"stack-md",style:fh,children:[l.jsx(de,{children:"Support for housing, education, and stability"}),l.jsx("h1",{id:"pathway-hero-title",className:"heading-display",style:mh,children:"Find your next step."}),l.jsx("p",{className:"body-lg",style:gh,children:"Pathway connects people to trusted resources for housing guidance, education access, career direction, mentorship, and the steady support needed to move toward stability."})]}),l.jsxs("div",{className:"button-row",children:[l.jsx(J,{href:e,children:"Start Here"}),l.jsx(J,{href:t,variant:"secondary",children:"Explore Resources"})]})]}),l.jsxs("div",{"aria-hidden":"true",style:yh,children:[l.jsx("div",{style:vh}),l.jsxs("div",{style:{...ti,top:"11%",right:"10%",width:"min(15rem, 72%)"},children:[l.jsx("p",{className:"eyebrow",children:"Housing Guidance"}),l.jsx("p",{className:"body-sm",children:"Clear options and calm support when stability feels uncertain."})]}),l.jsxs("div",{style:{...ti,top:"40%",left:"9%",width:"min(13rem, 68%)"},children:[l.jsx("p",{className:"eyebrow",children:"Education Access"}),l.jsx("p",{className:"body-sm",children:"Practical next steps for learning, training, and opportunity."})]}),l.jsxs("div",{style:{...ti,right:"8%",bottom:"10%",width:"min(14rem, 70%)"},children:[l.jsx("p",{className:"eyebrow",children:"Career Pathways"}),l.jsx("p",{className:"body-sm",children:"Direction, mentorship, and resources for moving forward."})]})]})]})})})}const xh=[{title:"Connect",description:"Start by sharing where you are and what kind of support you need."},{title:"Assess",description:"We take time to understand your goals, challenges, and priorities."},{title:"Explore",description:"Together, we look at resources, options, and possible pathways."},{title:"Move Forward",description:"We help you take the next step toward stability, growth, and independence."}],kh=`
  .pathway-process-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-process-step {
    position: relative;
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(239, 245, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    overflow: hidden;
  }

  .pathway-process-step::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.64) 0%,
      rgba(99, 161, 234, 0.14) 100%
    );
  }

  .pathway-process-step:hover,
  .pathway-process-step:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(16, 45, 74, 0.12);
  }

  .pathway-process-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 999px;
    background: rgba(220, 234, 251, 0.96);
    border: 1px solid rgba(117, 156, 198, 0.46);
    color: var(--color-primary-hover);
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1;
  }

  .pathway-process-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-process-title,
  .pathway-process-description {
    margin: 0;
  }

  @media (max-width: 1100px) {
    .pathway-process-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-process-grid {
      grid-template-columns: 1fr;
    }

    .pathway-process-step {
      min-height: auto;
    }
  }
`;function jh(){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-how-it-works-title",children:[l.jsx("style",{children:kh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx("h2",{id:"pathway-how-it-works-title",className:"heading-lg",children:"How Pathway Works"}),l.jsx("p",{className:"body-md",children:"You do not need to have everything figured out. We help you take the next step, one step at a time."})]}),l.jsx("ol",{className:"pathway-process-grid",children:xh.map((e,t)=>l.jsxs("li",{className:"pathway-process-step",children:[l.jsx("span",{className:"pathway-process-number",children:String(t+1).padStart(2,"0")}),l.jsxs("div",{className:"pathway-process-copy",children:[l.jsx("h3",{className:"heading-md pathway-process-title",children:e.title}),l.jsx("p",{className:"body-md pathway-process-description",children:e.description})]})]},e.title))})]})]})}const Nh=["Guidance","Access","Stability","Opportunity"],Sh=`
  .pathway-mission-layout {
    display: grid;
    gap: clamp(1.5rem, 4vw, 3rem);
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: start;
  }

  .pathway-mission-side {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-mission-values {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mission-value {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5.5rem;
    padding: 1rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(235, 242, 250, 0.95) 100%
    );
    box-shadow: var(--shadow-card);
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
  }

  .pathway-mission-note {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.48);
    background: rgba(220, 234, 251, 0.42);
  }

  .pathway-mission-note-text {
    margin: 0;
    color: var(--color-heading);
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.5;
  }

  @media (max-width: 820px) {
    .pathway-mission-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    .pathway-mission-values {
      grid-template-columns: 1fr;
    }
  }
`;function Eh(){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-mission-title",children:[l.jsx("style",{children:Sh}),l.jsx("div",{className:"section-panel stack-lg",children:l.jsxs("div",{className:"pathway-mission-layout",children:[l.jsxs("div",{className:"stack-md max-readable",children:[l.jsx(de,{children:"Pathway mission"}),l.jsx("h2",{id:"pathway-mission-title",className:"heading-lg",children:"Our mission"}),l.jsx("p",{className:"body-md",children:"Pathway helps people find their next step by connecting them to housing support, education resources, career pathways, and mentorship. You do not need to have everything figured out before asking for help."})]}),l.jsxs("div",{className:"pathway-mission-side",children:[l.jsx("div",{className:"pathway-mission-values","aria-label":"Pathway values",children:Nh.map(e=>l.jsx("div",{className:"pathway-mission-value",children:e},e))}),l.jsx("div",{className:"pathway-mission-note",children:l.jsx("p",{className:"pathway-mission-note-text",children:"You do not have to figure everything out alone."})})]})]})})]})}const Ch=`
  .pathway-quick-links-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-quick-link-card {
    position: relative;
    display: block;
    min-height: 15.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(244, 248, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    color: inherit;
    text-decoration: none;
    overflow: hidden;
  }

  .pathway-quick-link-card::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.18) 0%,
      rgba(31, 102, 191, 0.04) 100%
    );
  }

  .pathway-quick-link-card:hover,
  .pathway-quick-link-card:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(16, 45, 74, 0.12);
  }

  .pathway-quick-link-card-featured {
    border-color: rgba(117, 156, 198, 0.56);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(232, 241, 251, 0.98) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.12);
  }

  .pathway-quick-link-card-featured::before {
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.78) 0%,
      rgba(99, 161, 234, 0.34) 100%
    );
  }

  .pathway-quick-link-stack {
    position: relative;
    z-index: 1;
    display: grid;
    height: 100%;
    align-content: start;
    gap: var(--space-5);
  }

  .pathway-quick-link-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .pathway-quick-link-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.25rem;
    height: 3.25rem;
    flex: 0 0 auto;
    border-radius: 1rem;
    border: 1px solid rgba(170, 191, 213, 0.42);
    background: rgba(235, 242, 250, 0.9);
    color: var(--color-primary-hover);
  }

  .pathway-quick-link-card-featured .pathway-quick-link-icon {
    background: rgba(220, 234, 251, 0.98);
    border-color: rgba(117, 156, 198, 0.58);
  }

  .pathway-quick-link-priority {
    display: inline-flex;
    align-items: center;
    min-height: 1.9rem;
    padding: 0.3rem 0.7rem;
    border-radius: var(--radius-pill);
    background: rgba(220, 234, 251, 0.95);
    color: var(--color-primary-hover);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }

  .pathway-quick-link-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-quick-link-title {
    margin: 0;
  }

  .pathway-quick-link-description {
    margin: 0;
  }

  .pathway-quick-link-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: auto;
    color: var(--color-link);
    font-size: 0.98rem;
    font-weight: 700;
  }

  .pathway-quick-link-cta::after {
    content: "→";
    font-size: 1rem;
  }

  @media (max-width: 960px) {
    .pathway-quick-links-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-quick-links-grid {
      grid-template-columns: 1fr;
    }

    .pathway-quick-link-card {
      min-height: 14rem;
    }
  }
`;function Ph({children:e}){return l.jsx("span",{className:"pathway-quick-link-icon",children:e})}function _h(){return l.jsxs("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M3.75 11.25L12 4.5l8.25 6.75"}),l.jsx("path",{d:"M6.75 10.5v8.25h10.5V10.5"}),l.jsx("path",{d:"M10.5 18.75v-4.5h3v4.5"})]})}function Lh(){return l.jsxs("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M12 20.25s-6.75-4.42-6.75-10.05A4.2 4.2 0 0 1 9.45 6a4.84 4.84 0 0 1 2.55.9 4.84 4.84 0 0 1 2.55-.9 4.2 4.2 0 0 1 4.2 4.2C18.75 15.83 12 20.25 12 20.25Z"}),l.jsx("path",{d:"M8.75 12h2l1.1-2.1L13.6 14l1.15-2H17"})]})}function zh(){return l.jsxs("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M3.75 9 12 4.5 20.25 9 12 13.5 3.75 9Z"}),l.jsx("path",{d:"M7.5 11.25v4.2c0 .97 2 2.55 4.5 2.55s4.5-1.58 4.5-2.55v-4.2"}),l.jsx("path",{d:"M20.25 9v5.25"})]})}function Th(){return l.jsxs("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M14.25 5.25a3 3 0 0 1 4.24 4.24l-7.2 7.2-4.65.96.96-4.65 7.2-7.2Z"}),l.jsx("path",{d:"M13.2 6.3 17.7 10.8"})]})}function Mh(){return l.jsx("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("path",{d:"M12 4.5 14.05 8.66l4.6.67-3.32 3.24.78 4.58L12 15l-4.11 2.16.78-4.58-3.32-3.24 4.6-.67L12 4.5Z"})})}function Oh(){return l.jsxs("svg",{"aria-hidden":"true",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("path",{d:"M5.25 18c4.1 0 4.1-12 8.2-12 2.39 0 3.62 1.65 5.3 4.5"}),l.jsx("path",{d:"M15.75 10.5h3v3"}),l.jsx("path",{d:"M18.75 10.5 15 14.25"})]})}const Ih=[{title:"Housing Help",description:"Find shelter, rental assistance, and housing support resources.",cta:"Open Resources",href:ve.housing,featured:!0,icon:l.jsx(_h,{})},{title:"Mental Health Support",description:"Access crisis lines, mental health tools, and support options.",cta:"Open Resources",href:ve.mentalHealth,featured:!0,icon:l.jsx(Lh,{})},{title:"College & Scholarships",description:"Explore college guidance, funding tools, and scholarship resources.",cta:"Explore",href:ve.college,icon:l.jsx(zh,{})},{title:"Trade School",description:"Find trade programs, career training, and apprenticeship pathways.",cta:"Explore",href:ve.trade,icon:l.jsx(Th,{})},{title:"Military Guidance",description:"Explore military branches, recruiting information, and benefits guidance.",cta:"Explore",href:ve.military,icon:l.jsx(Mh,{})},{title:"Life Transition Support",description:"Get help navigating your next step toward independence and stability.",cta:"Explore",href:O.startHere,icon:l.jsx(Oh,{})}];function wc(){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-quick-links-title",children:[l.jsx("style",{children:Ch}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Quick support options"}),l.jsx("h2",{id:"pathway-quick-links-title",className:"heading-lg",children:"How can we help?"}),l.jsx("p",{className:"body-md",children:"Choose the area where you need support most."})]}),l.jsx("div",{className:"pathway-quick-links-grid",children:Ih.map(e=>l.jsx(hr,{href:e.href,className:["pathway-quick-link-card",e.featured?"pathway-quick-link-card-featured":""].filter(Boolean).join(" "),children:l.jsxs("div",{className:"pathway-quick-link-stack",children:[l.jsxs("div",{className:"pathway-quick-link-head",children:[l.jsx(Ph,{children:e.icon}),e.featured?l.jsx("span",{className:"pathway-quick-link-priority",children:"Priority Support"}):null]}),l.jsxs("div",{className:"pathway-quick-link-copy",children:[l.jsx("h3",{className:"heading-md pathway-quick-link-title",children:e.title}),l.jsx("p",{className:"body-md pathway-quick-link-description",children:e.description})]}),l.jsx("span",{className:"pathway-quick-link-cta",children:e.cta})]})},e.title))})]})]})}function Rh(){return l.jsxs(Ft,{children:[l.jsx(wh,{}),l.jsx(wc,{}),l.jsx(jh,{}),l.jsx(Eh,{}),l.jsx(ph,{})]})}const Fh=[{title:"Connect",description:"Start by sharing where you are and what kind of support you need."},{title:"Interview",description:"We take time to understand your situation, goals, and challenges."},{title:"Assess",description:"We help identify your strengths, interests, and possible pathways."},{title:"Explore Options",description:"We guide you through resources, opportunities, and different paths."},{title:"Move Forward",description:"We support you as you take your next step toward stability and independence."}],Dh=[{title:"Mentorship",description:"You have someone in your corner as you work through decisions and next steps."},{title:"Check-ins",description:"We stay connected and make space to adjust when life changes."},{title:"Guidance Over Time",description:"Support does not end after one conversation or one referral."}],Hh=`
  .pathway-how-page-intro {
    max-width: 64ch;
  }

  .pathway-how-page-title,
  .pathway-how-page-body,
  .pathway-how-step-title,
  .pathway-how-step-body,
  .pathway-how-support-card-title,
  .pathway-how-support-card-body,
  .pathway-how-closing-text {
    margin: 0;
  }

  .pathway-how-steps {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-how-step {
    position: relative;
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 14.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
    overflow: hidden;
  }

  .pathway-how-step::before {
    content: "";
    position: absolute;
    inset: 0 auto auto 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      90deg,
      rgba(31, 102, 191, 0.72) 0%,
      rgba(99, 161, 234, 0.18) 100%
    );
  }

  .pathway-how-step-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    border-radius: 999px;
    background: rgba(220, 234, 251, 0.96);
    border: 1px solid rgba(117, 156, 198, 0.46);
    color: var(--color-primary-hover);
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 700;
    line-height: 1;
  }

  .pathway-how-step-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-how-support-layout {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
    align-items: start;
  }

  .pathway-how-support-copy {
    max-width: 56ch;
  }

  .pathway-how-support-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-how-support-card {
    display: grid;
    gap: var(--space-3);
    padding: 1.1rem;
    border-radius: calc(var(--radius-md) - 4px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
  }

  .pathway-how-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-how-closing-text {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 980px) {
    .pathway-how-support-layout,
    .pathway-how-support-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .pathway-how-step {
      min-height: auto;
    }
  }
`;function bh(){return l.jsxs(Ft,{children:[l.jsx("style",{children:Hh}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"section-panel hero-panel stack-lg",children:l.jsxs("div",{className:"stack-md pathway-how-page-intro",children:[l.jsx(de,{children:"Pathway process"}),l.jsx("h1",{className:"heading-display pathway-how-page-title",children:"How Pathway Works"}),l.jsx("p",{className:"body-lg pathway-how-page-body",children:"Pathway helps people move forward step by step, even if they are unsure where to begin. You do not need a full plan before you ask for support."})]})})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-process-title",children:l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx("h2",{id:"pathway-process-title",className:"heading-lg",children:"The process"}),l.jsx("p",{className:"body-md",children:"We break things into clear steps so the next move feels more manageable."})]}),l.jsx("ol",{className:"pathway-how-steps",children:Fh.map((e,t)=>l.jsxs("li",{className:"pathway-how-step",children:[l.jsx("span",{className:"pathway-how-step-number",children:String(t+1).padStart(2,"0")}),l.jsxs("div",{className:"pathway-how-step-copy",children:[l.jsx("h3",{className:"heading-md pathway-how-step-title",children:e.title}),l.jsx("p",{className:"body-md pathway-how-step-body",children:e.description})]})]},e.title))})]})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-ongoing-support-title",children:l.jsx("div",{className:"section-panel stack-lg",children:l.jsxs("div",{className:"pathway-how-support-layout",children:[l.jsxs("div",{className:"stack-sm pathway-how-support-copy",children:[l.jsx("h2",{id:"pathway-ongoing-support-title",className:"heading-lg",children:"Ongoing support"}),l.jsx("p",{className:"body-md",children:"Pathway stays involved over time through mentorship, check-ins, and guidance. Support can continue as your needs change and your next step becomes clearer."})]}),l.jsx("div",{className:"pathway-how-support-grid",children:Dh.map(e=>l.jsxs("article",{className:"pathway-how-support-card",children:[l.jsx("h3",{className:"heading-md pathway-how-support-card-title",children:e.title}),l.jsx("p",{className:"body-sm pathway-how-support-card-body",children:e.description})]},e.title))})]})})}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"pathway-how-closing",children:l.jsx("p",{className:"pathway-how-closing-text",children:"We stay with you as you move forward."})})})]})}const Ah=[{title:"College Pathway",description:"Explore college options, scholarships, and education opportunities.",buttonLabel:"Explore",href:ve.college},{title:"Trade School Pathway",description:"Discover hands-on training programs and career-focused education.",buttonLabel:"Explore",href:ve.trade},{title:"Military Pathway",description:"Learn about structured career paths, education benefits, and service opportunities.",buttonLabel:"Learn More",href:ve.military},{title:"Life Transition Support",description:"Get help navigating housing, employment, and your next steps.",buttonLabel:"Learn More",href:O.startHere}],Uh=`
  .pathway-programs-intro {
    max-width: 66ch;
  }

  .pathway-programs-title,
  .pathway-programs-body,
  .pathway-programs-card-title,
  .pathway-programs-card-body,
  .pathway-programs-closing-text {
    margin: 0;
  }

  .pathway-programs-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-programs-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15.5rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-programs-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-programs-card-body {
    max-width: 32ch;
  }

  .pathway-programs-card-action {
    margin-top: auto;
  }

  .pathway-programs-closing {
    padding: clamp(1.5rem, 4vw, 2.25rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-programs-closing-text {
    max-width: 38ch;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.8vw, 2rem);
    font-weight: 700;
    line-height: 1.2;
  }

  @media (max-width: 820px) {
    .pathway-programs-grid {
      grid-template-columns: 1fr;
    }

    .pathway-programs-card {
      min-height: auto;
    }
  }
`;function Wh(){return l.jsxs(Ft,{children:[l.jsx("style",{children:Uh}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"section-panel hero-panel stack-lg",children:l.jsxs("div",{className:"stack-md pathway-programs-intro",children:[l.jsx(de,{children:"Pathway directions"}),l.jsx("h1",{className:"heading-display pathway-programs-title",children:"Programs & Pathways"}),l.jsx("p",{className:"body-lg pathway-programs-body",children:"Pathway helps you explore different directions, whether that means education, career training, military service, or building stability in everyday life."})]})})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-program-options-title",children:l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx("h2",{id:"pathway-program-options-title",className:"heading-lg",children:"Main pathways"}),l.jsx("p",{className:"body-md",children:"Different people need different kinds of support. These pathways are here to help you explore what fits your goals and situation."})]}),l.jsx("div",{className:"pathway-programs-grid",children:Ah.map(e=>l.jsxs("article",{className:"pathway-programs-card",children:[l.jsxs("div",{className:"pathway-programs-card-copy",children:[l.jsx("h3",{className:"heading-md pathway-programs-card-title",children:e.title}),l.jsx("p",{className:"body-md pathway-programs-card-body",children:e.description})]}),l.jsx("div",{className:"pathway-programs-card-action",children:l.jsx(J,{href:e.href,variant:"secondary",children:e.buttonLabel})})]},e.title))})]})}),l.jsx("section",{className:"section-space",children:l.jsx("div",{className:"pathway-programs-closing",children:l.jsx("p",{className:"pathway-programs-closing-text",children:"There is no single right path. We help you find the one that works for you."})})})]})}const $h=[{title:"Start Here",resources:[{title:"College Board BigFuture",description:"Explore college planning tools, school search, and scholarships.",href:"https://bigfuture.collegeboard.org/"},{title:"Fastweb",description:"Search scholarships, internships, and education opportunities.",href:"https://www.fastweb.com/"},{title:"Scholarships.com",description:"Browse scholarship options by background, major, or need.",href:"https://www.scholarships.com/"}]},{title:"Funding Support",resources:[{title:"Pell Grant",description:"Learn about federal grant funding that does not need to be repaid.",href:"https://studentaid.gov/understand-aid/types/grants/pell"},{title:"Jack Kent Cooke Foundation",description:"Explore major scholarships for high-achieving students with financial need.",href:"https://www.jkcf.org/"},{title:"Horatio Alger Association",description:"Find scholarships for students who have overcome challenges.",href:"https://scholars.horatioalger.org/"}]},{title:"Additional Opportunities",resources:[{title:"Going Merry",description:"Search and apply for scholarships in one place.",href:"https://www.goingmerry.com/"},{title:"Bold.org",description:"Explore student-focused scholarship opportunities.",href:"https://bold.org/"},{title:"Benjamin A. Gilman Scholarship",description:"Find study abroad scholarship funding for eligible students.",href:"https://www.gilmanscholarship.org/"}]}],Bh=`
  .pathway-college-groups {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-college-group {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-college-group-title {
    margin: 0;
  }

  .pathway-college-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-college-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-college-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-college-resource-title,
  .pathway-college-resource-description {
    margin: 0;
  }

  .pathway-college-resource-description {
    min-height: 3.4rem;
  }

  .pathway-college-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-college-groups {
      grid-template-columns: 1fr;
    }
  }
`;function Vh(){return l.jsxs("section",{id:"college-and-scholarships",className:"section-space","aria-labelledby":"pathway-college-scholarships-title",children:[l.jsx("style",{children:Bh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Education resources"}),l.jsx("h2",{id:"pathway-college-scholarships-title",className:"heading-lg",children:"College & Scholarships"}),l.jsx("p",{className:"body-md",children:"Explore college pathways, scholarship tools, and funding resources to help you move forward."})]}),l.jsx("div",{className:"pathway-college-groups",children:$h.map(e=>l.jsxs("section",{className:"pathway-college-group",children:[l.jsx("h3",{className:"heading-md pathway-college-group-title",children:e.title}),l.jsx("div",{className:"pathway-college-resource-list",children:e.resources.map(t=>l.jsxs("article",{className:"pathway-college-resource-card",children:[l.jsxs("div",{className:"pathway-college-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-college-resource-title",children:t.title}),l.jsx("p",{className:"body-sm pathway-college-resource-description",children:t.description})]}),l.jsx("div",{className:"pathway-college-resource-action",children:l.jsx(J,{href:t.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},t.title))})]},e.title))})]})]})}const Qh=[{title:"Immediate Help",resources:[{title:"211",description:"Find local shelter, rental, food, and emergency support services.",href:"https://www.211.org/"},{title:"Salvation Army",description:"Access emergency shelter and basic support services.",href:"https://www.salvationarmyusa.org/"}]},{title:"Housing Support",resources:[{title:"Homeless Shelter Directory",description:"Search shelters and housing support by city or state.",href:"https://www.homelessshelterdirectory.org/"},{title:"Catholic Charities USA",description:"Connect with local housing and emergency support programs.",href:"https://www.catholiccharitiesusa.org/"}]},{title:"Long-Term Stability",resources:[{title:"HUD",description:"Explore federal housing programs and assistance options.",href:"https://www.hud.gov/"},{title:"Volunteers of America",description:"Find supportive housing and long-term assistance programs.",href:"https://www.voa.org/"}]}],Gh=`
  .pathway-housing-groups {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-housing-group {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-housing-group-title {
    margin: 0;
  }

  .pathway-housing-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-housing-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-housing-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-housing-resource-title,
  .pathway-housing-resource-description {
    margin: 0;
  }

  .pathway-housing-resource-description {
    min-height: 3.4rem;
  }

  .pathway-housing-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-housing-groups {
      grid-template-columns: 1fr;
    }
  }
`;function Yh(){return l.jsxs("section",{id:"housing-and-shelter",className:"section-space","aria-labelledby":"pathway-housing-shelter-title",children:[l.jsx("style",{children:Gh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Housing resources"}),l.jsx("h2",{id:"pathway-housing-shelter-title",className:"heading-lg",children:"Housing & Shelter"}),l.jsx("p",{className:"body-md",children:"Find housing support, shelter resources, rental assistance, and tools to help you move toward stability."})]}),l.jsx("div",{className:"pathway-housing-groups",children:Qh.map(e=>l.jsxs("section",{className:"pathway-housing-group",children:[l.jsx("h3",{className:"heading-md pathway-housing-group-title",children:e.title}),l.jsx("div",{className:"pathway-housing-resource-list",children:e.resources.map(t=>l.jsxs("article",{className:"pathway-housing-resource-card",children:[l.jsxs("div",{className:"pathway-housing-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-housing-resource-title",children:t.title}),l.jsx("p",{className:"body-sm pathway-housing-resource-description",children:t.description})]}),l.jsx("div",{className:"pathway-housing-resource-action",children:l.jsx(J,{href:t.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},t.title))})]},e.title))})]})]})}const Kh=[{title:"Immediate Support",featured:!0,resources:[{title:"988 Lifeline",description:"Call or text 988 for immediate, confidential support.",href:"https://988lifeline.org/"},{title:"Crisis Text Line",description:"Text HOME to 741741 to connect with a trained counselor.",href:"https://www.crisistextline.org/"}]},{title:"Talk to Someone",resources:[{title:"NAMI",description:"Access support, education, and community resources.",href:"https://www.nami.org/"},{title:"SAMHSA",description:"Find treatment services and mental health programs.",href:"https://www.samhsa.gov/"},{title:"Mental Health America",description:"Explore tools and mental health screenings.",href:"https://www.mhanational.org/"}]},{title:"Additional Support",resources:[{title:"The Trevor Project",description:"24/7 crisis support for LGBTQ+ youth.",href:"https://www.thetrevorproject.org/"},{title:"Veterans Crisis Line",description:"Support for veterans, service members, and families.",href:"https://www.veteranscrisisline.net/"}]}],Xh=`
  .pathway-mental-groups {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-mental-group {
    display: grid;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-mental-group-featured {
    border-color: rgba(117, 156, 198, 0.58);
    background: linear-gradient(
      180deg,
      rgba(237, 245, 253, 0.98) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.1);
  }

  .pathway-mental-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-mental-group-title,
  .pathway-mental-resource-title,
  .pathway-mental-resource-description,
  .pathway-mental-group-note {
    margin: 0;
  }

  .pathway-mental-group-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-mental-featured-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mental-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-mental-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-mental-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-mental-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-mental-resource-description {
    min-height: 3.2rem;
  }

  .pathway-mental-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-mental-featured-list,
    .pathway-mental-grid {
      grid-template-columns: 1fr;
    }
  }
`;function Zh(){const[e,...t]=Kh;return l.jsxs("section",{id:"mental-health-support",className:"section-space","aria-labelledby":"pathway-mental-health-support-title",children:[l.jsx("style",{children:Xh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Mental health resources"}),l.jsx("h2",{id:"pathway-mental-health-support-title",className:"heading-lg",children:"Mental Health & Support"}),l.jsx("p",{className:"body-md",children:"Find support for emotional well-being, stress, or crisis situations."})]}),l.jsxs("div",{className:"pathway-mental-groups",children:[l.jsxs("section",{className:"pathway-mental-group pathway-mental-group-featured",children:[l.jsxs("div",{className:"pathway-mental-group-head",children:[l.jsx("h3",{className:"heading-md pathway-mental-group-title",children:e.title}),l.jsx("p",{className:"pathway-mental-group-note",children:"If you need support right now, start here."})]}),l.jsx("div",{className:"pathway-mental-featured-list",children:e.resources.map(r=>l.jsxs("article",{className:"pathway-mental-resource-card",children:[l.jsxs("div",{className:"pathway-mental-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-mental-resource-title",children:r.title}),l.jsx("p",{className:"body-sm pathway-mental-resource-description",children:r.description})]}),l.jsx("div",{className:"pathway-mental-resource-action",children:l.jsx(J,{href:r.href,rel:"noreferrer",target:"_blank",children:"Get support"})})]},r.title))})]}),l.jsx("div",{className:"pathway-mental-grid",children:t.map(r=>l.jsxs("section",{className:"pathway-mental-group",children:[l.jsx("div",{className:"pathway-mental-group-head",children:l.jsx("h3",{className:"heading-md pathway-mental-group-title",children:r.title})}),l.jsx("div",{className:"pathway-mental-resource-list",children:r.resources.map(n=>l.jsxs("article",{className:"pathway-mental-resource-card",children:[l.jsxs("div",{className:"pathway-mental-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-mental-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-mental-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-mental-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},n.title))})]},r.title))})]})]})]})}const qh=[{title:"Start Here",featured:!0,resources:[{title:"Today’s Military",description:"Explore military careers, benefits, and pathways.",href:"https://www.todaysmilitary.com/"},{title:"ASVAB",description:"Learn about the entrance exam and career placement process.",href:"https://www.officialasvab.com/"}]},{title:"Explore Branches",resources:[{title:"Army",description:"Explore career paths, training, and service opportunities.",href:"https://www.goarmy.com/"},{title:"Navy",description:"Learn about technical and maritime careers.",href:"https://www.navy.com/"},{title:"Air Force",description:"Explore careers in aviation and technology.",href:"https://www.airforce.com/"},{title:"Marine Corps",description:"Learn about service, discipline, and leadership opportunities.",href:"https://www.marines.com/"},{title:"Coast Guard",description:"Explore maritime safety and security roles.",href:"https://www.gocoastguard.com/"},{title:"Space Force",description:"Learn about careers in space and advanced technology.",href:"https://www.spaceforce.com/"}]},{title:"Additional Paths",resources:[{title:"National Guard",description:"Serve part-time while maintaining a civilian career.",href:"https://www.nationalguard.com/"},{title:"Navy Reserve",description:"Explore part-time service options.",href:"https://www.navyreserve.navy.mil/"},{title:"ROTC Programs",description:"Train to become an officer while in college.",href:"https://www.todaysmilitary.com/education-training/rotc-programs"}]}],Jh=`
  .pathway-military-groups {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-military-group {
    display: grid;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-military-group-featured {
    border-color: rgba(117, 156, 198, 0.58);
    background: linear-gradient(
      180deg,
      rgba(237, 245, 253, 0.98) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.1);
  }

  .pathway-military-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-military-group-title,
  .pathway-military-group-note,
  .pathway-military-resource-title,
  .pathway-military-resource-description {
    margin: 0;
  }

  .pathway-military-group-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-military-featured-list {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-military-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  }

  .pathway-military-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-military-branch-grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pathway-military-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-military-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-military-resource-description {
    min-height: 3.2rem;
  }

  .pathway-military-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-military-featured-list,
    .pathway-military-grid,
    .pathway-military-branch-grid {
      grid-template-columns: 1fr;
    }
  }
`;function ef(){const[e,t,r]=qh;return l.jsxs("section",{id:"military-guidance",className:"section-space","aria-labelledby":"pathway-military-guidance-title",children:[l.jsx("style",{children:Jh}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Military resources"}),l.jsx("h2",{id:"pathway-military-guidance-title",className:"heading-lg",children:"Military Guidance"}),l.jsx("p",{className:"body-md",children:"Explore military pathways, career options, and education benefits."})]}),l.jsxs("div",{className:"pathway-military-groups",children:[l.jsxs("section",{className:"pathway-military-group pathway-military-group-featured",children:[l.jsxs("div",{className:"pathway-military-group-head",children:[l.jsx("h3",{className:"heading-md pathway-military-group-title",children:e.title}),l.jsx("p",{className:"pathway-military-group-note",children:"Start here for a neutral overview before comparing options."})]}),l.jsx("div",{className:"pathway-military-featured-list",children:e.resources.map(n=>l.jsxs("article",{className:"pathway-military-resource-card",children:[l.jsxs("div",{className:"pathway-military-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-military-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-military-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-military-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",children:"Open resource"})})]},n.title))})]}),l.jsxs("div",{className:"pathway-military-grid",children:[l.jsxs("section",{className:"pathway-military-group",children:[l.jsx("div",{className:"pathway-military-group-head",children:l.jsx("h3",{className:"heading-md pathway-military-group-title",children:t.title})}),l.jsx("div",{className:"pathway-military-branch-grid",children:t.resources.map(n=>l.jsxs("article",{className:"pathway-military-resource-card",children:[l.jsxs("div",{className:"pathway-military-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-military-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-military-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-military-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"View details"})})]},n.title))})]}),l.jsxs("section",{className:"pathway-military-group",children:[l.jsx("div",{className:"pathway-military-group-head",children:l.jsx("h3",{className:"heading-md pathway-military-group-title",children:r.title})}),l.jsx("div",{className:"pathway-military-resource-list",children:r.resources.map(n=>l.jsxs("article",{className:"pathway-military-resource-card",children:[l.jsxs("div",{className:"pathway-military-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-military-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-military-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-military-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},n.title))})]})]})]})]})]})}const tf=[{title:"Start Here",resources:[{title:"CareerOneStop",description:"Find training programs, certifications, and career tools.",href:"https://www.careeronestop.org/"},{title:"My Next Move",description:"Explore careers and the training needed to get started.",href:"https://www.mynextmove.org/"}]},{title:"Earn While You Learn",featured:!0,resources:[{title:"Apprenticeship.gov",description:"Find paid apprenticeships and gain real-world experience.",href:"https://www.apprenticeship.gov/"}]},{title:"Trade Schools",resources:[{title:"Trade-Schools.net",description:"Search trade programs by career and location.",href:"https://www.trade-schools.net/"},{title:"Universal Technical Institute",description:"Explore technical training programs for skilled careers.",href:"https://www.uti.edu/"},{title:"Lincoln Tech",description:"Find career-focused training in the skilled trades.",href:"https://www.lincolntech.edu/"},{title:"UEI College",description:"Explore short-term programs designed for job entry.",href:"https://www.uei.edu/"}]}],rf=`
  .pathway-training-layout {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-training-top {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  }

  .pathway-training-group {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-training-group-featured {
    border-color: rgba(117, 156, 198, 0.58);
    background: linear-gradient(
      180deg,
      rgba(236, 244, 252, 0.99) 0%,
      rgba(255, 255, 255, 0.99) 100%
    );
    box-shadow: 0 22px 42px rgba(31, 102, 191, 0.1);
  }

  .pathway-training-group-head {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-training-group-title,
  .pathway-training-resource-title,
  .pathway-training-resource-description,
  .pathway-training-featured-note {
    margin: 0;
  }

  .pathway-training-featured-note {
    color: var(--color-primary-hover);
    font-size: 0.95rem;
    font-weight: 700;
    line-height: 1.5;
  }

  .pathway-training-resource-list {
    display: grid;
    gap: 1rem;
  }

  .pathway-training-resource-card {
    display: grid;
    gap: var(--space-4);
    padding: 1rem;
    border-radius: calc(var(--radius-md) - 6px);
    border: 1px solid rgba(170, 191, 213, 0.44);
    background: rgba(255, 255, 255, 0.94);
  }

  .pathway-training-resource-copy {
    display: grid;
    gap: 0.45rem;
  }

  .pathway-training-resource-description {
    min-height: 3.2rem;
  }

  .pathway-training-resource-action .btn {
    width: 100%;
  }

  @media (max-width: 980px) {
    .pathway-training-top {
      grid-template-columns: 1fr;
    }
  }
`;function nf(){const[e,t,r]=tf;return l.jsxs("section",{id:"trade-career-training",className:"section-space","aria-labelledby":"pathway-trade-career-training-title",children:[l.jsx("style",{children:rf}),l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx(de,{children:"Career training resources"}),l.jsx("h2",{id:"pathway-trade-career-training-title",className:"heading-lg",children:"Trade School & Career Training"}),l.jsx("p",{className:"body-md",children:"Explore hands-on training programs, apprenticeships, and career-focused education."})]}),l.jsxs("div",{className:"pathway-training-layout",children:[l.jsxs("div",{className:"pathway-training-top",children:[l.jsxs("section",{className:"pathway-training-group",children:[l.jsx("div",{className:"pathway-training-group-head",children:l.jsx("h3",{className:"heading-md pathway-training-group-title",children:e.title})}),l.jsx("div",{className:"pathway-training-resource-list",children:e.resources.map(n=>l.jsxs("article",{className:"pathway-training-resource-card",children:[l.jsxs("div",{className:"pathway-training-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-training-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-training-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-training-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},n.title))})]}),l.jsxs("section",{className:"pathway-training-group pathway-training-group-featured",children:[l.jsxs("div",{className:"pathway-training-group-head",children:[l.jsx("h3",{className:"heading-md pathway-training-group-title",children:t.title}),l.jsx("p",{className:"pathway-training-featured-note",children:"A strong option if you want hands-on training with a paycheck."})]}),l.jsx("div",{className:"pathway-training-resource-list",children:t.resources.map(n=>l.jsxs("article",{className:"pathway-training-resource-card",children:[l.jsxs("div",{className:"pathway-training-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-training-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-training-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-training-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",children:"Explore apprenticeships"})})]},n.title))})]})]}),l.jsxs("section",{className:"pathway-training-group",children:[l.jsx("div",{className:"pathway-training-group-head",children:l.jsx("h3",{className:"heading-md pathway-training-group-title",children:r.title})}),l.jsx("div",{className:"pathway-training-resource-list",children:r.resources.map(n=>l.jsxs("article",{className:"pathway-training-resource-card",children:[l.jsxs("div",{className:"pathway-training-resource-copy",children:[l.jsx("h4",{className:"heading-md pathway-training-resource-title",children:n.title}),l.jsx("p",{className:"body-sm pathway-training-resource-description",children:n.description})]}),l.jsx("div",{className:"pathway-training-resource-action",children:l.jsx(J,{href:n.href,rel:"noreferrer",target:"_blank",variant:"secondary",children:"Open resource"})})]},n.title))})]})]})]})]})}const af=[{title:"Housing & Shelter",description:"Find housing directories, shelter options, rental help, and local support tools.",href:ve.housing},{title:"Mental Health & Crisis Support",description:"Access crisis lines, mental health support tools, and trusted immediate-help resources.",href:ve.mentalHealth},{title:"College & Scholarships",description:"Explore college planning, scholarship search tools, and education funding support.",href:ve.college},{title:"Trade School & Apprenticeships",description:"Find trade programs, apprenticeship pathways, and hands-on career training resources.",href:ve.trade},{title:"Military Guidance",description:"Review branches, benefits, recruiting information, and next-step guidance.",href:ve.military}],lf=`
  .pathway-resources-hero {
    text-align: center;
  }

  .pathway-resources-copy {
    max-width: 62ch;
    margin-inline: auto;
  }

  .pathway-resources-title,
  .pathway-resources-body {
    margin: 0;
  }

  .pathway-resources-search-wrap {
    width: min(100%, 48rem);
    margin-inline: auto;
  }

  .pathway-resources-search-form {
    display: grid;
  }

  .pathway-resources-search-label {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .pathway-resources-search-input {
    width: 100%;
    min-height: 3.9rem;
    padding: 1rem 1.25rem;
    border-radius: var(--radius-pill);
    border: 1px solid rgba(170, 191, 213, 0.58);
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 18px 36px rgba(16, 45, 74, 0.08);
    color: var(--color-heading);
    font: inherit;
    font-size: 1rem;
    line-height: 1.4;
  }

  .pathway-resources-search-input::placeholder {
    color: var(--color-text-muted);
    opacity: 1;
  }

  .pathway-resources-grid {
    display: grid;
    gap: var(--space-5);
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pathway-resources-card {
    display: grid;
    align-content: start;
    gap: var(--space-5);
    min-height: 15rem;
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid rgba(215, 227, 239, 0.95);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.99) 0%,
      rgba(240, 246, 252, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-resources-card-copy {
    display: grid;
    gap: var(--space-3);
  }

  .pathway-resources-card-title,
  .pathway-resources-card-body {
    margin: 0;
  }

  .pathway-resources-card-body {
    max-width: 32ch;
  }

  .pathway-resources-card-action {
    margin-top: auto;
  }

  @media (max-width: 960px) {
    .pathway-resources-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pathway-resources-grid {
      grid-template-columns: 1fr;
    }

    .pathway-resources-card {
      min-height: auto;
    }
  }
`;function sf(){return l.jsxs(Ft,{children:[l.jsx("style",{children:lf}),l.jsx("section",{className:"section-space pathway-resources-hero",children:l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-md pathway-resources-copy",children:[l.jsx(de,{children:"Pathway resource hub"}),l.jsx("h1",{className:"heading-display pathway-resources-title",children:"Resources"}),l.jsx("p",{className:"body-lg pathway-resources-body",children:"Pathway helps you find trusted resources and tools across housing, mental health, education, career pathways, and life transitions."})]}),l.jsx("div",{className:"pathway-resources-search-wrap",children:l.jsxs("form",{className:"pathway-resources-search-form",role:"search",children:[l.jsx("label",{className:"pathway-resources-search-label",htmlFor:"pathway-resources-search",children:"Search resources"}),l.jsx("input",{id:"pathway-resources-search",className:"pathway-resources-search-input",type:"search",placeholder:"Search for housing, mental health, scholarships, careers..."})]})})]})}),l.jsx("section",{className:"section-space","aria-labelledby":"pathway-resource-categories",children:l.jsxs("div",{className:"section-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm max-readable",children:[l.jsx("h2",{id:"pathway-resource-categories",className:"heading-lg",children:"Browse by category"}),l.jsx("p",{className:"body-md",children:"Start with the area where you need support most."})]}),l.jsx("div",{className:"pathway-resources-grid",children:af.map(e=>l.jsxs("article",{className:"pathway-resources-card",children:[l.jsxs("div",{className:"pathway-resources-card-copy",children:[l.jsx("h3",{className:"heading-md pathway-resources-card-title",children:e.title}),l.jsx("p",{className:"body-md pathway-resources-card-body",children:e.description})]}),l.jsx("div",{className:"pathway-resources-card-action",children:l.jsx(J,{href:e.href,variant:"secondary",children:"View resources"})})]},e.title))})]})}),l.jsx(Yh,{}),l.jsx(Zh,{}),l.jsx(Vh,{}),l.jsx(nf,{}),l.jsx(ef,{})]})}const of=`
  .pathway-reassurance-panel {
    padding: clamp(1.5rem, 4vw, 2.5rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.92) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-reassurance-copy {
    max-width: 56ch;
  }

  .pathway-reassurance-title,
  .pathway-reassurance-body {
    margin: 0;
  }

  .pathway-reassurance-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
  }
`;function uf({exploreResourcesHref:e=O.resources}){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-reassurance-heading",children:[l.jsx("style",{children:of}),l.jsxs("div",{className:"pathway-reassurance-panel stack-lg",children:[l.jsxs("div",{className:"stack-sm pathway-reassurance-copy",children:[l.jsx("h2",{id:"pathway-reassurance-heading",className:"heading-lg pathway-reassurance-title",children:"You do not have to have everything figured out."}),l.jsx("p",{className:"body-md pathway-reassurance-body",children:"You do not need a full plan to begin. One step is enough. Pathway is here to help you find clarity, understand your options, and move forward with support."})]}),l.jsx("div",{className:"pathway-reassurance-actions",children:l.jsx(J,{href:e,variant:"secondary",children:"Explore resources"})})]})]})}const cf=["Housing","Mental Health","Education","Career Pathways","Life Transitions"],df=`
  .pathway-start-here-layout {
    display: grid;
    gap: clamp(1.5rem, 4vw, 3rem);
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: center;
  }

  .pathway-start-here-copy {
    max-width: 60ch;
  }

  .pathway-start-here-title {
    margin: 0;
  }

  .pathway-start-here-body {
    margin: 0;
    max-width: 58ch;
  }

  .pathway-start-here-side {
    display: grid;
    gap: var(--space-5);
  }

  .pathway-start-here-supports {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .pathway-start-here-support {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.3rem;
    padding: 0.45rem 0.9rem;
    border-radius: var(--radius-pill);
    border: 1px solid rgba(170, 191, 213, 0.5);
    background: rgba(235, 242, 250, 0.84);
    color: var(--color-primary-hover);
    font-size: 0.92rem;
    font-weight: 700;
    line-height: 1.2;
  }

  .pathway-start-here-note {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.48);
    background: rgba(220, 234, 251, 0.42);
  }

  .pathway-start-here-note-text {
    margin: 0;
    color: var(--color-heading);
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.5;
  }

  @media (max-width: 820px) {
    .pathway-start-here-layout {
      grid-template-columns: 1fr;
    }
  }
`;function pf(){return l.jsxs("section",{className:"section-space","aria-labelledby":"pathway-start-here-heading",children:[l.jsx("style",{children:df}),l.jsx("div",{className:"section-panel hero-panel",children:l.jsxs("div",{className:"pathway-start-here-layout",children:[l.jsxs("div",{className:"stack-md pathway-start-here-copy",children:[l.jsx(de,{children:"Start here"}),l.jsx("h1",{id:"pathway-start-here-heading",className:"heading-display pathway-start-here-title",children:"We’ll help you find your next step."}),l.jsx("p",{className:"body-lg pathway-start-here-body",children:"Pathway connects people to support for housing, mental health, education, career pathways, and life transitions. You do not need to have everything figured out before you begin."})]}),l.jsxs("div",{className:"pathway-start-here-side",children:[l.jsx("div",{className:"pathway-start-here-supports","aria-label":"Support areas",children:cf.map(e=>l.jsx("span",{className:"pathway-start-here-support",children:e},e))}),l.jsx("div",{className:"pathway-start-here-note",children:l.jsx("p",{className:"pathway-start-here-note-text",children:"You do not need to have everything figured out to begin."})})]})]})})]})}const hf=[{label:"Call or text 988",detail:"Suicide & Crisis Lifeline",href:"tel:988"},{label:"Text HOME to 741741",detail:"Crisis Text Line",href:"sms:741741?body=HOME"},{label:"Call 911",detail:"If you are in immediate danger",href:"tel:911"}],ff=`
  .pathway-urgent-banner {
    display: grid;
    gap: var(--space-5);
    padding: clamp(1.25rem, 3vw, 1.75rem);
    border-radius: var(--radius-lg);
    border: 1px solid rgba(170, 191, 213, 0.56);
    background: linear-gradient(
      180deg,
      rgba(239, 246, 253, 0.96) 0%,
      rgba(255, 255, 255, 0.98) 100%
    );
    box-shadow: var(--shadow-card);
  }

  .pathway-urgent-copy {
    max-width: 62ch;
  }

  .pathway-urgent-title,
  .pathway-urgent-body {
    margin: 0;
  }

  .pathway-urgent-actions {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pathway-urgent-action {
    display: grid;
  }

  .pathway-urgent-link {
    display: grid;
    gap: 0.4rem;
    min-height: 100%;
    padding: 1rem 1rem 1.05rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(170, 191, 213, 0.48);
    background: rgba(255, 255, 255, 0.92);
    color: var(--color-heading);
    text-decoration: none;
    box-shadow: 0 14px 28px rgba(16, 45, 74, 0.06);
  }

  .pathway-urgent-link:hover,
  .pathway-urgent-link:focus-visible {
    transform: translateY(-1px);
    border-color: rgba(117, 156, 198, 0.7);
    background: rgba(255, 255, 255, 1);
  }

  .pathway-urgent-link-label,
  .pathway-urgent-link-detail {
    margin: 0;
  }

  .pathway-urgent-link-label {
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.35;
  }

  .pathway-urgent-link-detail {
    color: var(--color-text-muted);
    font-size: 0.94rem;
    line-height: 1.45;
  }

  @media (max-width: 900px) {
    .pathway-urgent-actions {
      grid-template-columns: 1fr;
    }
  }
`;function mf(){return l.jsxs("aside",{className:"section-space","aria-labelledby":"pathway-urgent-support-title",children:[l.jsx("style",{children:ff}),l.jsxs("div",{className:"pathway-urgent-banner",children:[l.jsxs("div",{className:"pathway-urgent-copy stack-sm",children:[l.jsx("p",{className:"eyebrow",children:"Urgent support"}),l.jsx("h2",{id:"pathway-urgent-support-title",className:"heading-md pathway-urgent-title",children:"If you need immediate support, you are not alone."}),l.jsx("p",{className:"body-md pathway-urgent-body",children:"If right now feels hard, these resources can help you reach someone quickly."})]}),l.jsx("ul",{className:"pathway-urgent-actions",children:hf.map(e=>l.jsx("li",{className:"pathway-urgent-action",children:l.jsxs("a",{href:e.href,className:"pathway-urgent-link",children:[l.jsx("p",{className:"pathway-urgent-link-label",children:e.label}),l.jsx("p",{className:"pathway-urgent-link-detail",children:e.detail})]})},e.label))})]})]})}function gf(){return l.jsxs(Ft,{children:[l.jsx(mf,{}),l.jsx(pf,{}),l.jsx(wc,{}),l.jsx(uf,{})]})}function yf(){const[e,t]=Ue.useState(ro);switch(Ue.useEffect(()=>Gp(()=>{t(ro())}),[]),Ue.useEffect(()=>{if(!e.hash){window.scrollTo({top:0,left:0,behavior:"auto"});return}requestAnimationFrame(()=>{const r=document.getElementById(e.hash);r==null||r.scrollIntoView({block:"start"})})},[e.hash,e.pathname]),e.pathname){case O.startHere:return l.jsx(gf,{});case O.resources:return l.jsx(sf,{});case O.howItWorks:return l.jsx(bh,{});case O.programs:return l.jsx(Wh,{});case O.getInvolved:return l.jsx(uh,{});case O.about:return l.jsx(ih,{});case O.home:default:return l.jsx(Rh,{})}}gc(document.getElementById("root")).render(l.jsx(Ue.StrictMode,{children:l.jsx(yf,{})}));
